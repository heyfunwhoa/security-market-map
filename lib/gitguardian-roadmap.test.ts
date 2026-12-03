import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { gitguardianRoadmap, quarterOf, roadmapLanes, roadmapStatuses } from "./data/gitguardian-roadmap";

describe("GitGuardian roadmap watch", () => {
  it("cites the roadmap source and keeps plans out of the claim catalog", () => {
    const source = catalog.sources.find((s) => s.id === gitguardianRoadmap.sourceId);
    expect(source?.url).toBe("https://docs.gitguardian.com/roadmap");
    expect(catalog.claims.some((c) => c.sourceId === gitguardianRoadmap.sourceId)).toBe(false);
    expect(gitguardianRoadmap.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("gives every item a distinct id, a known status and live links to current claims", () => {
    const { items } = gitguardianRoadmap;
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
    for (const item of items) {
      expect(roadmapStatuses).toContain(item.status);
      expect([item.title, item.summary, item.buyerNote].every(Boolean)).toBe(true);
      if (item.status === "Under consideration") expect(item.target).toBeNull();
      expect(item.quarter === null || /^\d{4}-Q[1-4]$/.test(item.quarter)).toBe(true);
      if (item.relatedClaimId) {
        expect(catalog.claims.some((c) => c.id === item.relatedClaimId && c.verificationStatus !== "superseded")).toBe(true);
      }
    }
  });

  it("lays items on the timeline in time order with undated items last", () => {
    const lanes = roadmapLanes(gitguardianRoadmap.items, "2026-12-03");
    expect(lanes.map((l) => l.label)).toEqual(["Q4 2026", "Q1 2027", "No date"]);
    expect(lanes.map((l) => l.state)).toEqual(["current", "future", "undated"]);
    expect(lanes.flatMap((l) => l.items)).toHaveLength(gitguardianRoadmap.items.length);
    expect(lanes[0].items[0].status).toBe("Released");
    expect(roadmapLanes(gitguardianRoadmap.items, "2027-04-01")[0].state).toBe("past");
    expect(quarterOf("2026-12-03")).toBe("2026-Q4");
  });
});
