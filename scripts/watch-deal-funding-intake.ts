/**
 * Weekly deal and funding intake. Pulls the last week's cybersecurity funding rounds (Fireround),
 * M&A records (Benzinga) and acquisition news, and adds unseen items to data/intake/leads.json.
 * Leads are unverified pointers; see data/intake/README.md for how a reviewer turns them into candidates.
 *
 * Usage: FIRECRAWL_API_KEY=... node --experimental-strip-types scripts/watch-deal-funding-intake.ts
 * Optional: INTAKE_VENDOR_NAMES=<path to a JSON array of vendor names> (written by
 * lib/intake-vendor-names.test.ts) to also keep M&A records that name a vendor on the map.
 * Prints INTAKE_LEADS_ADDED=<n> and INTAKE_FAILURES=<n> for the workflow.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import type { Lead, LeadsFile } from "../lib/intake-leads";

// Node's type stripping needs the .ts extension at runtime; tsc type-checks via the type-only import above.
const { daysBefore, fundingFlags, isSecurityDeal, mergeLeads, normalizeUrl }: typeof import("../lib/intake-leads") =
  await import("../lib/intake-leads" + ".ts");

type NewLead = Omit<Lead, "firstSeen" | "status">;

const API = "https://api.firecrawl.dev/v2";
const LOOKBACK_DAYS = 8;
const NEWS_QUERIES = [
  "cybersecurity company acquires",
  "acquisition security startup",
  "agrees to acquire cybersecurity",
];

const key = process.env.FIRECRAWL_API_KEY;
const today = new Date().toISOString().slice(0, 10);
const since = daysBefore(today, LOOKBACK_DAYS);
const path = join(process.cwd(), "data/intake/leads.json");

if (!key) {
  console.log("FIRECRAWL_API_KEY is not set; skipping the intake. Add it as a repository secret to turn this on.");
  console.log("INTAKE_LEADS_ADDED=0");
  console.log("INTAKE_FAILURES=0");
  console.log("INTAKE_SKIPPED=1");
  process.exit(0);
}

async function post(endpoint: string, body: unknown): Promise<unknown> {
  const send = () =>
    fetch(`${API}/${endpoint}`, {
      method: "POST",
      headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(90_000),
    });
  let response = await send();
  if (response.status === 429 || response.status >= 500) {
    await new Promise((resolve) => setTimeout(resolve, 15_000));
    response = await send();
  }
  // Never echo the response body on failure: it can repeat request headers.
  if (!response.ok) throw new Error(`${endpoint}: HTTP ${response.status}`);
  return response.json();
}

type AlexandriaResult = { data?: unknown; error?: { code?: string; message?: string } };
async function alexandria(provider: string, capability: string, options: Record<string, unknown>): Promise<unknown> {
  const json = (await post("scrape", { alexandria: { provider, capability, options } })) as {
    data?: { alexandria?: AlexandriaResult[] };
  };
  const result = json.data?.alexandria?.[0];
  if (!result || result.error) throw new Error(`${provider}/${capability}: ${result?.error?.code ?? "no result"}`);
  return result.data;
}

const str = (value: unknown): string | null => (typeof value === "string" && value.trim() ? value.trim() : null);
const isoDate = (value: unknown): string | null => {
  const text = str(value);
  return text && /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0, 10) : null;
};

async function fundingLeads(): Promise<NewLead[]> {
  const leads: NewLead[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < 5; page += 1) {
    const data = (await alexandria("fireround", "rounds/search", {
      sector: "cybersecurity",
      since,
      limit: 50,
      ...(cursor ? { cursor } : {}),
    })) as { data?: Record<string, unknown>[]; next_cursor?: string | null };
    for (const row of data.data ?? []) {
      const company = (row.company ?? {}) as Record<string, unknown>;
      const amount = (row.amount ?? {}) as Record<string, unknown>;
      const primary = (row.primary_source ?? null) as { url?: string } | null;
      const url = str(primary?.url) ?? str(row.url);
      const id = str(row.id);
      if (!url || !id) continue;
      leads.push({
        key: `fireround:${id}`,
        kind: "funding",
        source: "fireround",
        title: `${str(company.name) ?? "Unknown company"}: ${str(amount.as_written) ?? "amount undisclosed"} ${str(row.stage_as_written) ?? str(row.stage) ?? ""}`.trim(),
        url,
        date: isoDate(row.announced_on),
        flags: fundingFlags(str(row.evidence), typeof row.verified === "boolean" ? row.verified : null),
        feed: {
          company: str(company.name),
          domain: str(company.domain),
          stage: str(row.stage),
          amountAsWritten: str(amount.as_written),
          certainty: str(row.certainty),
          leadInvestors: Array.isArray(row.lead_investors) ? row.lead_investors.filter((item): item is string => typeof item === "string") : [],
          fireroundUrl: str(row.url),
        },
      });
    }
    cursor = data.next_cursor ?? undefined;
    if (!cursor) break;
  }
  return leads;
}

async function benzingaLeads(vendorNames: string[]): Promise<NewLead[]> {
  const data = (await alexandria("benzinga", "calendar/mergers-acquisitions", {
    "parameters[date_from]": since,
    "parameters[date_to]": today,
    "parameters[date_sort]": "announced",
    pagesize: 1000,
  })) as { ma?: Record<string, string>[] };
  return (data.ma ?? [])
    .filter((record) => isSecurityDeal(record, vendorNames))
    .map((record) => ({
      key: `benzinga:${record.id}`,
      kind: "deal" as const,
      source: "benzinga" as const,
      title: `${record.acquirer_name} → ${record.target_name} (${record.deal_status || "status not given"})`,
      // Benzinga records carry no article link; the reviewer searches for the parties' release.
      url: record.target_ticker || record.acquirer_ticker
        ? `https://www.benzinga.com/quote/${encodeURIComponent(record.target_ticker || record.acquirer_ticker)}`
        : "https://www.benzinga.com/",
      date: isoDate(record.date),
      flags: ["Benzinga gives no source link: find the buyer's, target's or seller's release or filing."],
      feed: {
        acquirer: str(record.acquirer_name),
        target: str(record.target_name),
        dealStatus: str(record.deal_status),
        dealType: str(record.deal_type),
        dealSize: str(record.deal_size),
        dateExpected: str(record.date_expected),
        dateCompleted: str(record.date_completed),
      },
    }));
}

async function newsLeads(): Promise<NewLead[]> {
  const leads: NewLead[] = [];
  for (const query of NEWS_QUERIES) {
    const json = (await post("search", { query, sources: ["news"], tbs: "qdr:w", limit: 20 })) as {
      data?: { news?: { title?: string; url?: string; date?: string }[] };
    };
    for (const item of json.data?.news ?? []) {
      const title = str(item.title);
      const url = str(item.url);
      if (!title || !url || !url.startsWith("https://")) continue;
      // News search mixes in funding, earnings and policy stories; keep only acquisition headlines.
      if (!/\b(acquir|acquisition|to buy|buys|merger|merge)/i.test(title)) continue;
      leads.push({
        key: `news:${normalizeUrl(url)}`,
        kind: "deal",
        source: "news",
        title,
        url,
        date: null,
        flags: ["News headline only: find the primary release before writing a candidate."],
        feed: { query, ageAsReported: str(item.date) },
      });
    }
  }
  return leads;
}

const vendorNamesPath = process.env.INTAKE_VENDOR_NAMES;
const vendorNames: string[] = vendorNamesPath && existsSync(vendorNamesPath) ? JSON.parse(readFileSync(vendorNamesPath, "utf8")) : [];
if (!vendorNames.length) console.log("No vendor names file; M&A records are kept on security wording only.");

const incoming: NewLead[] = [];
let failed = 0;
const sources: [string, () => Promise<NewLead[]>][] = [
  ["fireround funding", fundingLeads],
  ["benzinga M&A", () => benzingaLeads(vendorNames)],
  ["acquisition news", newsLeads],
];
for (const [label, run] of sources) {
  try {
    const leads = await run();
    console.log(`${label}: ${leads.length} leads since ${since}`);
    incoming.push(...leads);
  } catch (error) {
    failed += 1;
    console.error(`${label}: failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}

const stored = existsSync(path) ? (JSON.parse(readFileSync(path, "utf8")) as LeadsFile) : null;
const { file, added } = mergeLeads(stored, incoming, today);
if (failed < sources.length) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(file, null, 2)}\n`);
}
for (const lead of added) console.log(`  + [${lead.kind}] ${lead.title}  ${lead.url}${lead.flags.length ? `  (${lead.flags.length} flag)` : ""}`);
console.log(`INTAKE_LEADS_ADDED=${failed < sources.length ? added.length : 0}`);
console.log(`INTAKE_FAILURES=${failed}`);
if (failed === sources.length) process.exitCode = 1;
