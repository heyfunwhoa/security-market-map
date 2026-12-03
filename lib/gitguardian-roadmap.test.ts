import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { gitguardianRoadmap, roadmapStatuses } from "./data/gitguardian-roadmap";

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
      if (item.relatedClaimId) {
        expect(catalog.claims.some((c) => c.id === item.relatedClaimId && c.verificationStatus !== "superseded")).toBe(true);
      }
    }
  });
});
