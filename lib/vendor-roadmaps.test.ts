import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { parseQuarter, quarterOf, roadmapLanes, roadmapStages } from "./vendor-roadmaps";
import { diffIsEmpty, diffMarkdown, diffRoadmaps, titleKey, type RoadmapSnapshot } from "./roadmap-diff";
import { getVendorRoadmap, roadmapItemChanges, roadmapSnapshots, vendorRoadmaps } from "./data/roadmaps";

describe("vendor roadmaps", () => {
  it("cite a source, belong to a catalog vendor and stay out of the claim catalog", () => {
    for (const roadmap of vendorRoadmaps) {
      expect(catalog.vendors.some((v) => v.id === roadmap.vendorId)).toBe(true);
      expect(catalog.sources.some((s) => s.id === roadmap.sourceId)).toBe(true);
      expect(catalog.claims.some((c) => c.sourceId === roadmap.sourceId)).toBe(false);
      expect(roadmap.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("give every item a distinct id, a labelled stage and live links to current claims", () => {
    for (const roadmap of vendorRoadmaps) {
      expect(new Set(roadmap.items.map((i) => i.id)).size).toBe(roadmap.items.length);
      for (const item of roadmap.items) {
        expect(roadmapStages).toContain(item.stage);
        expect(roadmap.stageLabels[item.stage]).toBeTruthy();
        expect([item.title, item.summary, item.buyerNote].every(Boolean)).toBe(true);
        expect(item.quarter === null || /^\d{4}-Q[1-4]$/.test(item.quarter)).toBe(true);
        if (item.stage === "exploring") expect(item.target).toBeNull();
        if (item.relatedClaimId) {
          expect(catalog.claims.some((c) => c.id === item.relatedClaimId && c.verificationStatus !== "superseded")).toBe(true);
        }
      }
    }
  });

  it("match every curated item to the vendor's latest snapshot", () => {
    for (const roadmap of vendorRoadmaps) {
      const snapshots = roadmapSnapshots[roadmap.vendorId] ?? [];
      expect(snapshots.length).toBeGreaterThan(0);
      const latest = snapshots[snapshots.length - 1];
      expect(latest.capturedAt).toBe(roadmap.checkedAt);
      const titles = new Map(latest.items.map((i) => [titleKey(i.title), i]));
      for (const item of roadmap.items) {
        for (const title of item.snapshotTitles ?? [item.title]) {
          const listed = titles.get(titleKey(title));
          expect(listed, `${roadmap.vendorId}: "${title}" is not in the ${latest.capturedAt} snapshot`).toBeDefined();
          expect(listed?.stage).toBe(item.stage);
        }
      }
    }
  });

  it("keep snapshots in date order and match the stage counts shown", () => {
    for (const [vendorId, snapshots] of Object.entries(roadmapSnapshots)) {
      const dates = snapshots.map((s) => s.capturedAt);
      expect([...dates].sort()).toEqual(dates);
      const roadmap = getVendorRoadmap(vendorId);
      const latest = snapshots[snapshots.length - 1];
      for (const stage of roadmapStages) {
        if (roadmap?.totals[stage] !== undefined) expect(latest.items.filter((i) => i.stage === stage)).toHaveLength(roadmap.totals[stage]!);
      }
    }
  });

  it("lay items on the timeline in time order with undated items last", () => {
    const roadmap = getVendorRoadmap("gitguardian")!;
    const lanes = roadmapLanes(roadmap.items, "2026-12-03");
    expect(lanes.map((l) => l.label)).toEqual(["Q4 2026", "Q1 2027", "No date"]);
    expect(lanes.map((l) => l.state)).toEqual(["current", "future", "undated"]);
    expect(lanes.flatMap((l) => l.items)).toHaveLength(roadmap.items.length);
    expect(lanes[0].items[0].stage).toBe("released");
    expect(roadmapLanes(roadmap.items, "2027-04-01")[0].state).toBe("past");
    expect(quarterOf("2026-12-03")).toBe("2026-Q4");
    expect(parseQuarter("Q1 2027")).toBe("2027-Q1");
    expect(parseQuarter("Q4 2026 to Q2 2027")).toBeNull();
  });
});

describe("roadmap diff", () => {
  const base: RoadmapSnapshot = {
    vendorId: "example",
    sourceUrl: "https://example.com/roadmap",
    capturedAt: "2026-12-03",
    method: "fixture",
    items: [
      { title: "Alpha", stage: "planned", vendorStatus: "Next", target: "Q4 2026", area: "A" },
      { title: "Beta", stage: "planned", vendorStatus: "Next", target: "Q1 2027", area: "B" },
      { title: "Gamma", stage: "exploring", vendorStatus: "Under Consideration", target: null, area: "C" },
      { title: "Delta", stage: "in_progress", vendorStatus: "Ongoing", target: "Q4 2026", area: "D" },
      { title: "Shipped", stage: "released", vendorStatus: "Released", target: "Q3 2026", area: null },
    ],
  };
  const next: RoadmapSnapshot = {
    ...base,
    capturedAt: "2027-01-05",
    items: [
      { title: "Alpha", stage: "in_progress", vendorStatus: "Ongoing", target: "Q4 2026", area: "A" },
      { title: "beta", stage: "planned", vendorStatus: "Next", target: "Q2 2027", area: "B" },
      { title: "Gamma", stage: "planned", vendorStatus: "Next", target: "Q2 2027", area: "C" },
      { title: "Delta", stage: "released", vendorStatus: "Released", target: "Q4 2026", area: "D" },
      { title: "Epsilon", stage: "exploring", vendorStatus: "Under Consideration", target: null, area: "E" },
    ],
  };

  it("finds moves, slips, new dates, additions and removals", () => {
    const diff = diffRoadmaps(base, next);
    expect(diff.moved.map((m) => [m.item.title, m.fromStatus, m.toStatus])).toEqual([
      ["Alpha", "Next", "Ongoing"],
      ["Gamma", "Under Consideration", "Next"],
      ["Delta", "Ongoing", "Released"],
    ]);
    expect(diff.retimed.map((r) => [r.item.title, r.change])).toEqual([
      ["beta", "slipped"],
      ["Gamma", "now_dated"],
    ]);
    expect(diff.added.map((i) => i.title)).toEqual(["Epsilon"]);
    expect(diff.removed.map((i) => i.title)).toEqual(["Shipped"]);
    expect(diffMarkdown("Example", diff)).toContain("beta: Q1 2027 → Q2 2027 (slipped)");
  });

  it("reports no change for identical snapshots", () => {
    const diff = diffRoadmaps(base, { ...base, capturedAt: "2027-01-05" });
    expect(diffIsEmpty(diff)).toBe(true);
    expect(diffMarkdown("Example", diff)).toMatch(/^No changes/);
  });

  it("notes changes on the curated items they affect", () => {
    const roadmap = getVendorRoadmap("gitguardian")!;
    const latest = roadmapSnapshots.gitguardian.at(-1)!;
    const moved: RoadmapSnapshot = {
      ...latest,
      capturedAt: "2027-01-05",
      items: latest.items.map((i) => (i.title === "Splunk alerting for public monitoring" ? { ...i, target: "Q2 2027" } : i)),
    };
    const changes = roadmapItemChanges(roadmap, diffRoadmaps(latest, moved));
    expect(changes["public-alerting"]).toBe("Target slipped: Q1 2027 → Q2 2027.");
    expect(Object.keys(changes)).toEqual(["public-alerting"]);
  });
});
