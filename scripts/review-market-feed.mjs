// Read-only worksheet for the candidate branch. The catalog supplies the current wording.
import { readFileSync } from "node:fs";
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
  for (const claim of claims) {
    console.log("\n- " + claim.id + " · " + claim.statement + " (" + claim.sourceUrl + ")");
  }
  for (const price of catalog.pricing.filter((item) => products.has(item.productId))) {
    console.log("\n- " + price.id + " · " + price.statement + " " + price.caveats);
  }

  for (const item of candidates) {
    // Feed text is external. Keep markup, mentions and line breaks out of headings.
    const title = item.title.replace(/\s+/g, " ").replace(/[&<>@]/g, (char) => `&#${char.charCodeAt(0)};`).replace(/([\\`*_{}[\]()#!|])/g, "\\$1");
    console.log("\n## " + item.date + " · " + title + "\n\n<" + new URL(item.url).href.replace(/>/g, "%3E") + ">");
    const recorded = catalog.events.filter((event) => event.vendorId === vendor.id &&
      catalog.sources.some((source) => source.id === event.sourceId && source.url === item.url));
    if (recorded.length) console.log("\nAlready in the timeline: " + recorded.map((event) => event.id + " · " + event.title).join(", "));
    console.log("\n| Review field | Editorial decision |\n| --- | --- |");
    for (const field of [
      "Profile section and current claim ID or gap",
      "Proposed replacement or addition",
      "Release and operating guide",
      "Plan, deployment, version, default and limits",
      "What changes for the buyer",
      "Disposition: profile and timeline / profile only / dismiss / pending",
    ]) console.log("| " + field + " | |");
  }
} finally {
  await server.close();
}
