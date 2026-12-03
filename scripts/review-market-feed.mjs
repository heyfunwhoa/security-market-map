// Read-only worksheet for the candidate branch. The catalog supplies the current wording.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { createServer } from "vite";

const [feedId, releaseUrl] = process.argv.slice(2);
const directory = resolve("data/market-feeds");
const feeds = JSON.parse(readFileSync(resolve(directory, "feeds.json"), "utf8"));
const feed = feeds.find((item) => item.id === feedId);
if (!feed) {
  console.error("Choose a registered feed:", feeds.map((item) => item.id).join(", "));
  process.exit(1);
}
const file = JSON.parse(readFileSync(resolve(directory, "candidates", feed.id + ".json"), "utf8"));
const reviewPath = resolve(directory, "reviews", feed.id + ".json");
const drafts = existsSync(reviewPath) ? JSON.parse(readFileSync(reviewPath, "utf8")) : {};
const candidates = file.candidates.filter((item) => releaseUrl ? item.url === releaseUrl : item.status === "new");
if (!candidates.length) {
  console.log(releaseUrl ? "Release URL absent from this candidate file." : "No pending releases in this checkout.");
  process.exit(releaseUrl ? 1 : 0);
}

const server = await createServer({
  configFile: false, logLevel: "error", appType: "custom",
  resolve: { alias: { "@": resolve(".") } },
  server: { middlewareMode: true, hmr: false, watch: null, ws: false },
});
try {
  const { catalog } = await server.ssrLoadModule("/lib/catalog.ts");
  const vendor = catalog.vendors.find((item) => item.id === feed.vendorId);
  if (!vendor) throw new Error("Feed has no matching catalog vendor: " + feed.vendorId);
  const products = new Set(catalog.products.filter((item) => item.vendorId === vendor.id).map((item) => item.id));
  const claims = catalog.claims.filter((claim) => claim.verificationStatus !== "superseded" &&
    ((claim.subjectType === "product" && products.has(claim.subjectId)) || (claim.subjectType === "vendor" && claim.subjectId === vendor.id)));

  console.log("# Release review for " + vendor.name);
  console.log("\n## Current profile in this checkout\n\n" + vendor.positioning);
  const pricing = catalog.pricing.filter((price) => products.has(price.productId));
  const records = [...claims, ...pricing];
  const ignored = new Set("the for with and you your from now add new release support supports available gitguardian can this secret secrets scan scanning".split(" "));
  function tokens(text) {
    return new Set(text.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length >= 3 && !ignored.has(word)));
  }
  function nearby(title) {
    const query = tokens(title);
    return records.map((record) => {
      const words = tokens(record.statement);
      const overlap = [...query].filter((word) => words.has(word)).length;
      return { record, overlap };
    }).filter((item) => item.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap || a.record.id.localeCompare(b.record.id)).slice(0, 3).map((item) => item.record);
  }

  if (feed.vendorId === "gitguardian") console.log("\nReview scan-operation changes in [Secret Scanning Atlas](https://detector-coverage-atlas.vercel.app/connectors/compare). Review packaging and identity inventory in the company profile.");
  for (const item of candidates) {
    // Feed text is external. Keep markup, mentions and line breaks out of headings.
    const title = item.title.replace(/\s+/g, " ").replace(/[&<>@]/g, (char) => `&#${char.charCodeAt(0)};`).replace(/([\\`*_{}[\]()#!|])/g, "\\$1");
    console.log("\n## " + item.date + " · " + title + "\n\n<" + new URL(item.url).href.replace(/>/g, "%3E") + ">");
    const recorded = catalog.events.filter((event) => event.vendorId === vendor.id &&
      catalog.sources.some((source) => source.id === event.sourceId && source.url === item.url));
    if (recorded.length) console.log("\nAlready in the timeline: " + recorded.map((event) => event.id + " · " + event.title).join(", "));
    const draft = drafts[item.url];
    const relevant = draft ? draft.currentIds.map((id) => {
      const row = records.find((record) => record.id === id);
      if (!row) throw new Error("Editorial draft references missing profile record " + id);
      return row;
    }) : nearby(item.title);
    console.log("\n**Saved candidate status** " + item.status);
    console.log("\n### " + (draft?.section ?? "Possible profile matches to verify"));
    if (!relevant.length) console.log("\nNo matching profile wording found. Check for a coverage gap.");
    for (const record of relevant) {
      const source = record.sourceUrl ?? catalog.sources.find((source) => source.id === record.sourceId)?.url;
      console.log("\n- \`" + record.id + "\` " + record.statement + (source ? " <" + source + ">" : ""));
    }
    if (draft) {
      console.log("\n**Proposed edit for review** " + draft.proposed);
      console.log("\n**Operating guide** <" + draft.guide + ">");
      console.log("\n**Scope and limits** " + draft.scope);
      console.log("\n**Buyer impact** " + draft.impact);
    } else {
      console.log("\nOpen the release and verify the affected source guide, plan, deployment and limits before drafting new wording.");
    }
    console.log(recorded.length ? "\nTimeline entry exists. Review current wording and keep the existing event." :
      "\nNo timeline entry cites this release. Consider a dated event if the change affects what a buyer can use or buy.");
    console.log("\nReviewer decision: profile and timeline / profile only / dismiss / keep pending.");

  }
} finally {
  await server.close();
}
