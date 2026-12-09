#!/usr/bin/env node
/**
 * Weekly Internet Archive pass (docs/source-recheck.md). Read-only for the repository.
 * 1. Ask the Wayback availability API, for every source, for its saved copy nearest the date we retrieved it.
 * 2. For sources with no copy within a year of that date, request a new capture with Save Page Now,
 *    most-cited first, up to ARCHIVE_LIMIT per run (anonymous saves are rate-limited).
 * 3. Append a short section to the weekly report.
 * Usage: node --experimental-strip-types scripts/archive-sources.ts <sources.json> <report.md>
 */
import { appendFileSync, readFileSync } from "node:fs";
import type { Availability } from "../lib/source-archive";
import type { SourceToCheck } from "../lib/source-recheck";
// Node's type stripping needs the .ts extension at runtime; tsc type-checks via the type-only imports above.
const { availabilityApiUrl, needsCapture, parseAvailability, savePageNowUrl }: typeof import("../lib/source-archive") = await import("../lib/source-archive" + ".ts");

const [listPath, reportPath] = process.argv.slice(2);
if (!listPath || !reportPath) {
  console.error("Usage: archive-sources.ts <sources.json> <report.md>");
  process.exit(2);
}
const LIMIT = Number(process.env.ARCHIVE_LIMIT ?? 20);
/** Look up only the most-cited sources each run; the rest are covered in later weeks. */
const LOOKUPS = Number(process.env.ARCHIVE_LOOKUPS ?? 300);
const SAVE_GAP_MS = Number(process.env.ARCHIVE_GAP_MS ?? 15_000);
const HEADERS = { "user-agent": "stack-atlas-source-recheck/1.0 (+https://stack.kristenaing.com/methodology)" };
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const all: SourceToCheck[] = JSON.parse(readFileSync(listPath, "utf8"));
const sources = [...all].sort((a, b) => b.claimCount - a.claimCount || a.id.localeCompare(b.id)).slice(0, LOOKUPS);
const today = new Date().toISOString().slice(0, 10);

async function lookup(source: SourceToCheck): Promise<Availability | null> {
  try {
    const response = await fetch(availabilityApiUrl(source.url, source.retrievedAt ?? today), { headers: HEADERS, signal: AbortSignal.timeout(10_000) });
    if (!response.ok) return null;
    return parseAvailability(await response.json());
  } catch {
    return null;
  }
}

// 1. Availability for the most-cited sources, six at a time.
const results: { source: SourceToCheck; availability: Availability | null }[] = [];
let cursor = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (cursor < sources.length) {
      const source = sources[cursor++];
      results.push({ source, availability: await lookup(source) });
    }
  }),
);

const unknown = results.filter((row) => row.availability === null);
const needing = results
  .filter((row) => row.availability !== null && needsCapture(row.availability, row.source.retrievedAt ?? today))
  .sort((a, b) => b.source.claimCount - a.source.claimCount || a.source.id.localeCompare(b.source.id));
const covered = results.length - unknown.length - needing.length;

// 2. Save Page Now, one at a time with a gap, most-cited first.
const saved: SourceToCheck[] = [];
const failed: { source: SourceToCheck; status: string }[] = [];
for (const row of needing.slice(0, LIMIT)) {
  try {
    const response = await fetch(savePageNowUrl(row.source.url), { headers: HEADERS, redirect: "follow", signal: AbortSignal.timeout(45_000) });
    if (response.ok) saved.push(row.source);
    else failed.push({ source: row.source, status: String(response.status) });
  } catch (error) {
    failed.push({ source: row.source, status: (error as { name?: string }).name ?? "error" });
  }
  await sleep(SAVE_GAP_MS);
}

// 3. Report.
const remaining = needing.length - saved.length;
const line = (source: SourceToCheck) => `- \`${source.id}\` (${source.publisher}${source.claimCount ? `, cited by ${source.claimCount}` : ""}): ${source.url}`;
const section = [
  "",
  `### Internet Archive copies`,
  `Looked up the ${results.length} most-cited of ${all.length} sources this week. ${covered} have a saved copy within a year of when we retrieved them. ` +
    `Requested ${needing.slice(0, LIMIT).length} new captures this week: ${saved.length} saved, ${failed.length} refused or timed out. ` +
    `${remaining} still need one${unknown.length ? `; ${unknown.length} could not be looked up` : ""}.`,
  saved.length ? `\nSaved this week:\n${saved.slice(0, 30).map(line).join("\n")}` : null,
  failed.length ? `\nThe archive refused or timed out (often a site that blocks archiving):\n${failed.slice(0, 20).map((row) => `${line(row.source)} (${row.status})`).join("\n")}` : null,
]
  .filter((part) => part !== null)
  .join("\n");
appendFileSync(reportPath, `${section}\n`);
console.log(`Archive: ${covered}/${results.length} covered, ${saved.length} saved, ${failed.length} failed, ${remaining} remaining, ${unknown.length} unknown.`);
