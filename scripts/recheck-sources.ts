#!/usr/bin/env node
/**
 * Weekly source recheck (docs/source-recheck.md). Read-only: it never edits data.
 * Usage: node --experimental-strip-types scripts/recheck-sources.ts <sources.json> [report.md] [full-report.md]
 * The sources list comes from `SOURCE_LIST_OUT=… npx vitest run lib/source-recheck.test.ts`.
 */
import { readFileSync, writeFileSync } from "node:fs";
import type { CheckResult, Row, SourceToCheck } from "../lib/source-recheck";
// Node's type stripping needs the .ts extension at runtime; tsc type-checks via the type-only import above.
const { buildReport, classifyStatus, pageText, toRow }: typeof import("../lib/source-recheck") = await import("../lib/source-recheck" + ".ts");

const [listPath, reportPath = "source-recheck.md", fullPath = "source-recheck-full.md"] = process.argv.slice(2);
if (!listPath) {
  console.error("Usage: recheck-sources.ts <sources.json> [report.md] [full-report.md]");
  process.exit(2);
}
const sources: SourceToCheck[] = JSON.parse(readFileSync(listPath, "utf8"));
const limit = Number(process.env.RECHECK_LIMIT ?? 0);
const queue = limit > 0 ? sources.slice(0, limit) : sources;

const GLOBAL = 12;
const PER_HOST = 2;
const MAX_TEXT_BYTES = 3_000_000;
const HEADERS = {
  "user-agent": "stack-atlas-source-recheck/1.0 (+https://stack.kristenaing.com/methodology)",
  accept: "text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8",
};

async function check(url: string): Promise<CheckResult> {
  for (const method of ["HEAD", "GET"] as const) {
    try {
      const response = await fetch(url, { method, redirect: "follow", signal: AbortSignal.timeout(25_000), headers: HEADERS });
      const kind = classifyStatus(response.status);
      // Many servers answer HEAD badly; retry with GET before deciding.
      if (method === "HEAD" && kind !== "ok") continue;
      if (kind !== "ok") return { result: kind, status: response.status };
      const contentType = response.headers.get("content-type") ?? "";
      if (method === "HEAD") {
        if (!/html/i.test(contentType)) return { result: "ok", status: response.status, finalUrl: response.url, contentType, text: null };
        continue; // HTML: fetch the body with GET to compare figures.
      }
      const length = Number(response.headers.get("content-length") ?? 0);
      const text = /html/i.test(contentType) && length < MAX_TEXT_BYTES ? pageText(await response.text()) : null;
      return { result: "ok", status: response.status, finalUrl: response.url, contentType, text };
    } catch (error) {
      if (method === "HEAD") continue;
      const cause = (error as { cause?: { code?: string }; name?: string }).cause?.code ?? (error as { name?: string }).name ?? "error";
      // Timeouts are inconclusive; DNS and TLS failures mean the page is gone.
      return { result: cause === "TimeoutError" || cause === "UND_ERR_CONNECT_TIMEOUT" ? "unchecked" : "broken", status: cause };
    }
  }
  return { result: "unchecked", status: "no response" };
}

// A pool of GLOBAL workers; each site gets at most PER_HOST requests at a time, to be polite.
const hostOf = (url: string) => { try { return new URL(url).hostname; } catch { return url; } };
const inFlight = new Map<string, number>();
const waiters = new Map<string, (() => void)[]>();
async function acquire(host: string) {
  while ((inFlight.get(host) ?? 0) >= PER_HOST) await new Promise<void>((resolve) => waiters.set(host, [...(waiters.get(host) ?? []), resolve]));
  inFlight.set(host, (inFlight.get(host) ?? 0) + 1);
}
function release(host: string) {
  inFlight.set(host, (inFlight.get(host) ?? 1) - 1);
  const queued = waiters.get(host) ?? [];
  waiters.set(host, queued.slice(1));
  queued[0]?.();
}

const rows: Row[] = new Array(queue.length);
let cursor = 0;
await Promise.all(
  Array.from({ length: GLOBAL }, async () => {
    while (cursor < queue.length) {
      const index = cursor++;
      const host = hostOf(queue[index].url);
      await acquire(host);
      try {
        rows[index] = toRow(queue[index], await check(queue[index].url));
      } finally {
        release(host);
      }
    }
  }),
);

const date = new Date().toISOString().slice(0, 10);
const staleCount = queue.filter((source) => source.stale).length;
writeFileSync(reportPath, buildReport(rows, { date, staleCount }));
writeFileSync(fullPath, buildReport(rows, { date, staleCount, cap: Number.MAX_SAFE_INTEGER }));
const count = (result: Row["result"]) => rows.filter((row) => row.result === result).length;
console.log(`Checked ${rows.length}: ${count("ok")} loaded, ${count("broken")} broken, ${count("unchecked")} unchecked, ${rows.filter((row) => row.missing.length).length} with missing figures.`);
