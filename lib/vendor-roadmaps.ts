/**
 * Vendor roadmaps: shared types and layout for any vendor that publishes a roadmap.
 *
 * A roadmap item is a vendor-stated plan, never a capability claim. Vendors use their
 * own status words, so each roadmap maps them onto four shared stages and keeps the
 * vendor's wording for display. No imports: scripts load this file directly.
 */

export const roadmapStages = ["released", "in_progress", "planned", "exploring"] as const;
export type RoadmapStage = (typeof roadmapStages)[number];

export type Quarter = `${number}-Q${1 | 2 | 3 | 4}`;

export type RoadmapItem = {
  id: string;
  /** The vendor's own item name. */
  title: string;
  stage: RoadmapStage;
  /** Target as the vendor shows it, or null when it shows none. */
  target: string | null;
  /** Quarter that places the item on the timeline; the first quarter for a range. Null when undated. */
  quarter: Quarter | null;
  /** Product area as the vendor shows it, or null. */
  area: string | null;
  summary: string;
  buyerNote: string;
  /** Where this plan is tracked when another project owns it. */
  handoff?: { label: string; href: string };
  /** Current claim this item may change once it ships. */
  relatedClaimId?: string;
  /** Snapshot titles this item stands for, when it groups several vendor items. Defaults to [title]. */
  snapshotTitles?: string[];
};

export type VendorRoadmap = {
  vendorId: string;
  sourceId: string;
  checkedAt: string;
  /** The vendor's word for each stage it uses. */
  stageLabels: Partial<Record<RoadmapStage, string>>;
  /** Item counts by stage on the page when checked. */
  totals: Partial<Record<RoadmapStage, number>>;
  /** Short note shown under the heading, such as where related plans are tracked. */
  note?: string;
  items: RoadmapItem[];
};

export type RoadmapLane = {
  key: string;
  label: string;
  state: "past" | "current" | "future" | "undated";
  items: RoadmapItem[];
};

const stageOrder: Record<RoadmapStage, number> = { released: 0, in_progress: 1, planned: 2, exploring: 3 };

/** Quarter label like "2026-Q4" for an ISO date. */
export function quarterOf(isoDate: string): Quarter {
  const [year, month] = isoDate.split("-").map(Number);
  return `${year}-Q${Math.ceil(month / 3) as 1 | 2 | 3 | 4}`;
}

/** Turns "Q4 2026" (the form vendors usually show) into "2026-Q4"; null when it isn't one. */
export function parseQuarter(target: string | null): Quarter | null {
  const match = target?.match(/^Q([1-4]) (\d{4})$/);
  return match ? (`${match[2]}-Q${match[1]}` as Quarter) : null;
}

/** Groups items into quarter lanes in time order, with undated items last. */
export function roadmapLanes(items: RoadmapItem[], asOf: string): RoadmapLane[] {
  const now = quarterOf(asOf);
  const quarters = [...new Set(items.map((i) => i.quarter).filter((q): q is Quarter => q !== null))].sort();
  const sortItems = (list: RoadmapItem[]) => [...list].sort((a, b) => stageOrder[a.stage] - stageOrder[b.stage]);
  const lanes: RoadmapLane[] = quarters.map((q) => {
    const [year, part] = q.split("-");
    return {
      key: q,
      label: `${part} ${year}`,
      state: q < now ? "past" : q === now ? "current" : "future",
      items: sortItems(items.filter((i) => i.quarter === q)),
    };
  });
  const undated = items.filter((i) => i.quarter === null);
  if (undated.length) lanes.push({ key: "undated", label: "No date", state: "undated", items: sortItems(undated) });
  return lanes;
}
