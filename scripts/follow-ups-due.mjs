#!/usr/bin/env node
// Lists open incident follow-ups that are due for a recheck.
// Usage: npm run followups:due [-- --on YYYY-MM-DD] [-- --json]
import { readFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(`../data/security-intelligence/${path}`, import.meta.url), "utf8"));
const args = process.argv.slice(2);
const onIndex = args.indexOf("--on");
const today = onIndex >= 0 ? args[onIndex + 1] : new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(today ?? "")) {
  console.error("--on needs a date like 2026-12-12");
  process.exit(2);
}

const sources = new Map(read("sources.seed.json").map((source) => [source.id, source]));
const due = read("incident-follow-ups.json")
  .filter((item) => item.status === "open" && item.nextCheckOn <= today)
  .sort((a, b) => a.nextCheckOn.localeCompare(b.nextCheckOn));

if (args.includes("--json")) {
  console.log(JSON.stringify(due.map((item) => ({ ...item, watchUrls: item.watchSourceIds.map((id) => sources.get(id)?.url) })), null, 2));
} else if (!due.length) {
  console.log(`No follow-ups due on ${today}.`);
} else {
  console.log(`${due.length} follow-up(s) due on ${today}:\n`);
  for (const item of due) {
    console.log(`- ${item.id} (due ${item.nextCheckOn})\n  ${item.question}`);
    for (const id of item.watchSourceIds) console.log(`  recheck: ${sources.get(id)?.url ?? id}`);
    if (!item.watchSourceIds.length) console.log("  recheck: search for the affected organization's own post");
  }
}
