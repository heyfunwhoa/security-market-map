import { describe, expect, it } from "vitest";
import { gitguardianGuides, guideClaims, guideSources } from "./gitguardian-source-guides";
import { gitguardianBuyerQuestions } from "./data/gitguardian-profile";
import { catalog, sourceById } from "./catalog";

describe("GitGuardian source guide evidence", () => {
  it("links pilot questions to current GitGuardian claims and available inventory guides", () => {
    const ids = gitguardianBuyerQuestions.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const item of gitguardianBuyerQuestions) {
      expect(item.claimIds.length).toBeGreaterThan(0);
      for (const id of item.claimIds) {
        const claim = catalog.claims.find((entry) => entry.id === id);
        expect(claim, id).toMatchObject({ subjectId: "gitguardian", verificationStatus: "vendor_published" });
        expect(sourceById(claim!.sourceId)?.url).toBe(claim!.sourceUrl);
      }
      if (item.guideSlug) expect(gitguardianGuides.some((guide) => guide.slug === item.guideSlug)).toBe(true);
    }
  });
  it("gives every guide a distinct route, usable evidence and an evaluation question", () => {
    expect(new Set(gitguardianGuides.map((g) => g.slug)).size).toEqual(gitguardianGuides.length);
    for (const g of gitguardianGuides) {
      expect(g.slug).toMatch(/^[a-z0-9-]+$/);
      expect(g.url).toMatch(/^https:\/\/docs\.gitguardian\.com\//);
      expect(g.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(g.question).toMatch(/\?$/);
      expect([g.scope, g.access, g.mode, g.limit, g.documentTitle].every(Boolean)).toBe(true);
      const claim = guideClaims.find((c) => c.id === "claim-gg-source-" + g.slug);
      expect(claim?.lastCheckedAt).toBe(g.reviewedAt);
      expect(guideSources.find((s) => s.id === claim?.sourceId)?.url).toBe(g.url);
    }
  });
  it("keeps the platform inventory guides in this profile", () => {
    expect(gitguardianGuides.every((guide) => guide.group === "NHI inventory and identity context")).toBe(true);
    expect(gitguardianGuides.some((guide) => guide.slug === "inventory-slack")).toBe(true);
    expect(guideClaims.find((c) => c.id.endsWith("-inventory-aws-secrets-manager"))?.capabilityId).toBeNull();
  });
});
