// Compare the two most recent saved roadmap snapshots for a vendor and print Markdown.
// Usage: npm run roadmap:diff -- <vendorId> [vendor name]
// Snapshots live in data/vendor-roadmaps/<vendorId>/<YYYY-MM-DD>.json. Reads files only.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { diffMarkdown, diffRoadmaps } from "../lib/roadmap-diff.ts";

const [vendorId, vendorName = vendorId] = process.argv.slice(2);
if (!vendorId) {
  console.error("Usage: npm run roadmap:diff -- <vendorId> [vendor name]");
  process.exit(1);
}
const dir = join("data", "vendor-roadmaps", vendorId);
const files = readdirSync(dir).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
if (files.length < 2) {
  console.log(`Only ${files.length} snapshot saved for ${vendorId}; nothing to compare yet.`);
  process.exit(0);
}
const load = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
console.log(diffMarkdown(vendorName, diffRoadmaps(load(files.at(-2)), load(files.at(-1)))));
