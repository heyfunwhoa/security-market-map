import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    since: { type: "string" },
    until: { type: "string" },
    team: { type: "string" },
    help: { type: "boolean" },
  },
});

if (values.help) {
  console.log("node scripts/page-engagement-report.mjs --team TEAM [--since DATE] [--until DATE] PROJECT [PROJECT...]");
  process.exit(0);
}

const until = new Date(values.until ?? Date.now());
const since = values.since ? new Date(values.since) : new Date(until.getTime() - 7 * 86400000);
const token = process.env.VERCEL_TOKEN;
if (!token || !values.team || !positionals.length || !(since < until)) {
  throw new Error("Set VERCEL_TOKEN and supply --team, a project and a valid date range. See --help.");
}

async function aggregate(projectId, resource, filter, limit) {
  const url = new URL("https://api.vercel.com/v1/query/web-analytics/" + resource + "/aggregate");
  url.search = new URLSearchParams({
    slug: values.team, projectId, since: since.toISOString(), until: until.toISOString(),
    by: "requestPath", filter, limit: String(limit),
  });
  const response = await fetch(url, { headers: { Authorization: "Bearer " + token } });
  if (!response.ok) throw new Error(projectId + " " + resource + " returned HTTP " + response.status);
  const { result } = await response.json();
  if (!Array.isArray(result?.data)) throw new Error("Unrecognized analytics response for " + projectId);
  return result.data;
}

const production = "environment eq 'production'";
for (const project of positionals) {
  const visits = await aggregate(project, "visits", production, 30);
  const pages = visits.filter((row) => row.requestPath?.startsWith("/") && row.pageviews > 0);
  const rows = [];
  for (let start = 0; start < pages.length; start += 10) {
    const batch = pages.slice(start, start + 10);
    const paths = batch.map(({ requestPath }) => "'" + requestPath.replaceAll("'", "''") + "'").join(",");
    // The filter has at most ten distinct paths. Each event query can return the entire batch.
    const counts = await Promise.all([30, 60].map(async (seconds) => {
      const filter = production + " and eventName eq 'page_visible_" + seconds + "s' and requestPath in (" + paths + ")";
      const events = await aggregate(project, "events", filter, batch.length);
      return new Map(events.map((row) => [row.requestPath, row.count]));
    }));
    for (const { requestPath, pageviews } of batch) {
      const [at30, at60] = counts.map((events) => events.get(requestPath) ?? 0);
      const rate = (count) => (100 * count / pageviews).toFixed(1) + "%";
      rows.push({ page: requestPath, views: pageviews, "30s": at30, "30s rate": rate(at30), "60s": at60, "60s rate": rate(at60) });
    }
  }
  console.log(project, since.toISOString(), "to", until.toISOString(), "(UTC), up to 30 production pages");
  console.table(rows);
}
