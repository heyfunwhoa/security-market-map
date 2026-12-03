import { describe, expect, it } from "vitest";
import { gitguardianGuides, guideClaims, guideSources } from "./gitguardian-source-guides";

describe("GitGuardian source guide evidence", () => {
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
  it("distinguishes Slack content from inventory and preserves disputed scan cadences", () => {
    const guide = (slug: string) => gitguardianGuides.find((g) => g.slug === slug)!;
    expect(guide("slack-messages").group).not.toBe(guide("inventory-slack").group);
    for (const slug of ["jira-cloud", "public-docker-hub"]) {
      expect(guide(slug).also).toContain("/overview");
      expect(guide(slug).limit.toLowerCase()).toContain("overview");
    }
    expect(guideClaims.find((c) => c.id.endsWith("-inventory-aws-secrets-manager"))?.capabilityId).toBeNull();
  });
});
