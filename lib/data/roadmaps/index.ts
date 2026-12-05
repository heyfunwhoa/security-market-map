/**
 * Registry of vendor roadmaps and their saved snapshots.
 *
 * To add a vendor: write its curated items in this folder, add a source record, save a
 * first snapshot under data/vendor-roadmaps/<vendorId>/, and register both below.
 * The vendor page shows the roadmap section for any vendor listed here.
 */
import type { VendorRoadmap } from "@/lib/vendor-roadmaps";
import { describeTiming, diffRoadmaps, titleKey, type RoadmapDiff, type RoadmapSnapshot } from "@/lib/roadmap-diff";
import { gitguardianRoadmap } from "./gitguardian";
import gitguardian20261203 from "@/data/vendor-roadmaps/gitguardian/2026-12-03.json";

export const vendorRoadmaps: VendorRoadmap[] = [gitguardianRoadmap];

/** Saved snapshots per vendor, oldest first. Add each new snapshot file here. */
export const roadmapSnapshots: Record<string, RoadmapSnapshot[]> = {
  gitguardian: [gitguardian20261203 as RoadmapSnapshot],
};

export function getVendorRoadmap(vendorId: string): VendorRoadmap | undefined {
  return vendorRoadmaps.find((roadmap) => roadmap.vendorId === vendorId);
}

/** Changes between the two most recent snapshots, or null with fewer than two. */
export function latestRoadmapDiff(vendorId: string): RoadmapDiff | null {
  const snapshots = roadmapSnapshots[vendorId] ?? [];
  if (snapshots.length < 2) return null;
  return diffRoadmaps(snapshots[snapshots.length - 2], snapshots[snapshots.length - 1]);
}

/** One short line per curated item that moved or changed timing in the latest diff. */
export function roadmapItemChanges(roadmap: VendorRoadmap, diff: RoadmapDiff | null): Record<string, string> {
  if (!diff) return {};
  const changes: Record<string, string> = {};
  for (const item of roadmap.items) {
    const keys = new Set((item.snapshotTitles ?? [item.title]).map(titleKey));
    const notes = [
      ...diff.moved.filter((m) => keys.has(titleKey(m.item.title))).map((m) => `Moved from ${m.fromStatus} to ${m.toStatus}`),
      ...diff.retimed
        .filter((r) => keys.has(titleKey(r.item.title)))
        .map((r) => `Target ${describeTiming(r.change)}: ${r.fromTarget ?? "no date"} → ${r.toTarget ?? "no date"}`),
    ];
    if (notes.length) changes[item.id] = `${[...new Set(notes)].join("; ")}.`;
  }
  return changes;
}
