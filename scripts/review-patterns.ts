#!/usr/bin/env node
/**
 * Review proposed incident pattern entries one at a time.
 * For each entry: a = approve, r = reject, n = leave a note and skip, s = skip, q = stop.
 * Decisions are saved as you go; notes go to docs/security-intelligence/pattern-review-notes.md.
 * At the end, the themes doc and export are regenerated so the branch stays consistent.
 *
 * Usage: npm run patterns:review [-- --limit 5] [-- --reviewer "Kristen"]
 */
import {
  appendFileSync,
  existsSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import type {
  IncidentPatternEntry,
  Vocabulary,
} from "../lib/incident-patterns";
// Node's type stripping needs the .ts extension at runtime; tsc checks the type-only import above.
const {
  applyDecision,
  pendingEntries,
  reviewCard,
}: typeof import("../lib/incident-pattern-review") = await import(
  "../lib/incident-pattern-review" + ".ts"
);

const dir = "data/security-intelligence";
const entriesPath = `${dir}/incident-patterns.json`;
const notesPath = "docs/security-intelligence/pattern-review-notes.md";

const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const limit = Number(flag("limit") ?? 5);
const reviewer =
  flag("reviewer") ??
  spawnSync("git", ["config", "user.name"], { encoding: "utf8" }).stdout.trim();
if (!reviewer) {
  console.error(
    'Set a reviewer: npm run patterns:review -- --reviewer "Your name"',
  );
  process.exit(2);
}
const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time

const read = (p: string) => JSON.parse(readFileSync(p, "utf8"));
const entries: IncidentPatternEntry[] = read(entriesPath);
const vocab: Vocabulary = read(`${dir}/incident-pattern-vocabulary.json`);
const incidents: { id: string; title: string; disclosedOn?: string }[] = read(
  `${dir}/incidents.seed.json`,
);
const sources: { id: string; publisher?: string; url: string }[] = read(
  `${dir}/sources.seed.json`,
);

const queue = pendingEntries(entries).slice(0, limit);
if (!queue.length) {
  console.log("Nothing waiting for review.");
  process.exit(0);
}
console.log(
  `${pendingEntries(entries).length} waiting. Reviewing ${queue.length} as ${reviewer}.\n`,
);

const rl = createInterface({ input: process.stdin });
// Read lines through one iterator so answers piped in ahead of time aren't dropped.
const lines = rl[Symbol.asyncIterator]();
const ask = async (prompt: string) => {
  process.stdout.write(prompt);
  const next = await lines.next();
  if (next.done) return "q";
  if (!process.stdin.isTTY) process.stdout.write(next.value + "\n");
  return next.value;
};
const save = () => {
  writeFileSync(entriesPath, JSON.stringify(entries, null, 2) + "\n");
  spawnSync("npx", ["prettier", "--write", entriesPath], { stdio: "ignore" });
};
let changed = 0;
for (const [n, entry] of queue.entries()) {
  console.log(`\n── ${n + 1} of ${queue.length} ─────────────────────────`);
  console.log(
    reviewCard(entry, {
      incident: incidents.find((i) => i.id === entry.incidentId),
      patterns: vocab.patterns,
      controls: vocab.controls,
      sources,
    }),
  );
  const answer = (await ask("\n[a]pprove  [r]eject  [n]ote  [s]kip  [q]uit > "))
    .trim()
    .toLowerCase();
  if (answer === "q") break;
  if (answer === "a" || answer === "r") {
    const checked = ["verified", "partially_verified"].includes(
      entry.verification.status,
    );
    let confirmed = false;
    if (answer === "a" && checked) {
      const yes = (
        await ask(
          "Did you open the sources and confirm the claims above? [y/n] > ",
        )
      )
        .trim()
        .toLowerCase();
      if (yes !== "y") {
        console.log("Not approved. Open the sources first; left as proposed.");
        continue;
      }
      confirmed = true;
    }
    const i = entries.findIndex((e) => e.id === entry.id);
    entries[i] = applyDecision(
      entry,
      answer === "a" ? "approve" : "reject",
      reviewer,
      today,
      confirmed,
    );
    save();
    changed++;
    console.log(answer === "a" ? "Approved." : "Rejected.");
  } else if (answer === "n") {
    const note = (await ask("What needs fixing? > ")).trim();
    if (note) {
      if (!existsSync(notesPath))
        writeFileSync(
          notesPath,
          "# Pattern review notes\n\nFixes the owner asked for during review. Clear each line once it's fixed.\n\n",
        );
      appendFileSync(
        notesPath,
        `- ${today} \`${entry.id}\`: ${note.replace(/\s+/g, " ")}\n`,
      );
      console.log("Noted. Left as proposed.");
    }
  }
}
rl.close();

if (changed) {
  console.log("\nRegenerating themes and export…");
  const run = spawnSync("npm", ["run", "docs:pattern-themes"], {
    stdio: "inherit",
  });
  if (run.status !== 0) process.exit(run.status ?? 1);
}
console.log(
  `\nDone: ${changed} decided. Commit the changes on a branch and open a PR as usual.`,
);
