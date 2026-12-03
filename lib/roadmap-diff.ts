/**
 * Compares two saved roadmap snapshots of one vendor.
 *
 * Snapshots live in data/vendor-roadmaps/<vendorId>/<YYYY-MM-DD>.json and keep only each
 * item's title, stage, vendor status, target and area. Items are matched by title, with
 * case and punctuation ignored, so a renamed item shows as one removal and one addition.
 * Only type imports: scripts/roadmap-diff.mjs loads this file directly.
 */
import type { RoadmapStage } from "./vendor-roadmaps";

export type SnapshotItem = {
  title: string;
  stage: RoadmapStage;
  vendorStatus: string;
  target: string | null;
  area: string | null;
};

export type RoadmapSnapshot = {
  vendorId: string;
  sourceUrl: string;
  capturedAt: string;
  method: string;
  items: SnapshotItem[];
};

export type TimingChange = "slipped" | "pulled_in" | "now_dated" | "now_undated" | "changed";

export type RoadmapDiff = {
  from: string;
  to: string;
  added: SnapshotItem[];
  removed: SnapshotItem[];
  moved: { item: SnapshotItem; fromStatus: string; toStatus: string }[];
  retimed: { item: SnapshotItem; fromTarget: string | null; toTarget: string | null; change: TimingChange }[];
};

export const titleKey = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Sort key for a target like "Q4 2026"; null when the target isn't a single quarter. */
function quarterRank(target: string | null): number | null {
  const match = target?.match(/^Q([1-4]) (\d{4})$/);
  return match ? Number(match[2]) * 4 + Number(match[1]) : null;
}

function timing(from: string | null, to: string | null): TimingChange {
  if (from === null) return "now_dated";
  if (to === null) return "now_undated";
  const a = quarterRank(from);
  const b = quarterRank(to);
  if (a === null || b === null) return "changed";
  return b > a ? "slipped" : "pulled_in";
}

export function diffRoadmaps(previous: RoadmapSnapshot, next: RoadmapSnapshot): RoadmapDiff {
  const before = new Map(previous.items.map((i) => [titleKey(i.title), i]));
  const after = new Map(next.items.map((i) => [titleKey(i.title), i]));
  const diff: RoadmapDiff = { from: previous.capturedAt, to: next.capturedAt, added: [], removed: [], moved: [], retimed: [] };
  for (const [key, item] of after) {
    const old = before.get(key);
    if (!old) {
      diff.added.push(item);
      continue;
    }
    if (old.vendorStatus !== item.vendorStatus) diff.moved.push({ item, fromStatus: old.vendorStatus, toStatus: item.vendorStatus });
    // A released item's quarter is its ship date, not a plan, so it isn't a timing change.
    if (old.target !== item.target && item.stage !== "released") {
      diff.retimed.push({ item, fromTarget: old.target, toTarget: item.target, change: timing(old.target, item.target) });
    }
  }
  for (const [key, item] of before) if (!after.has(key)) diff.removed.push(item);
  return diff;
}

export function diffIsEmpty(diff: RoadmapDiff): boolean {
  return !diff.added.length && !diff.removed.length && !diff.moved.length && !diff.retimed.length;
}

const timingWords: Record<TimingChange, string> = {
  slipped: "slipped",
  pulled_in: "pulled in",
  now_dated: "now dated",
  now_undated: "date removed",
  changed: "target changed",
};

export function describeTiming(change: TimingChange): string {
  return timingWords[change];
}

/** Markdown summary for a pull request body. */
export function diffMarkdown(vendorName: string, diff: RoadmapDiff): string {
  if (diffIsEmpty(diff)) return `No changes to the ${vendorName} roadmap between ${diff.from} and ${diff.to}.`;
  const lines = [`### ${vendorName} roadmap: ${diff.from} → ${diff.to}`, ""];
  const section = (title: string, rows: string[]) => {
    if (!rows.length) return;
    lines.push(`**${title} (${rows.length})**`, "", ...rows.map((r) => `- ${r}`), "");
  };
  const where = (i: SnapshotItem) => [i.area, i.target].filter(Boolean).join(", ");
  section("Moved", diff.moved.map(({ item, fromStatus, toStatus }) => `${item.title}: ${fromStatus} → ${toStatus}`));
  section("Timing", diff.retimed.map(({ item, fromTarget, toTarget, change }) => `${item.title}: ${fromTarget ?? "no date"} → ${toTarget ?? "no date"} (${describeTiming(change)})`));
  section("New", diff.added.map((i) => `${i.title} (${i.vendorStatus}${where(i) ? `; ${where(i)}` : ""})`));
  section("No longer listed", diff.removed.map((i) => `${i.title} (was ${i.vendorStatus})`));
  return lines.join("\n").trimEnd();
}
