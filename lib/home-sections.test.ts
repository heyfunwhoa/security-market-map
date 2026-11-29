import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { claimSubject, domainProductCounts, FEATURED_USE_CASE_IDS, featuredUseCases, recentlyChecked, SAMPLE_CLAIM_ID, trustBreakdown } from "./home-sections";

describe("home sections", () => {
  it("features six real use cases, each labelled with a different main category", () => {
    const featured = featuredUseCases(catalog);
    expect(featured).toHaveLength(FEATURED_USE_CASE_IDS.length);
    expect(new Set(featured.map((item) => item.category)).size).toBe(featured.length);
    for (const item of featured) expect(item.category).toBeTruthy();
  });

  it("uses a sample claim that exists and has a source", () => {
    const claim = catalog.claims.find((item) => item.id === SAMPLE_CLAIM_ID);
    expect(claim?.sourceUrl).toMatch(/^https:\/\//);
    expect(claim?.verificationStatus).not.toBe("superseded");
  });

  it("counts every current claim once in the trust breakdown", () => {
    const current = catalog.claims.filter((claim) => claim.verificationStatus !== "superseded");
    const total = trustBreakdown(catalog.claims).reduce((sum, item) => sum + item.count, 0);
    expect(total).toBe(current.length);
  });

  it("lists recently checked claims newest first", () => {
    const recent = recentlyChecked(catalog.claims, 4);
    expect(recent).toHaveLength(4);
    for (let index = 1; index < recent.length; index++) expect(recent[index - 1].lastCheckedAt >= recent[index].lastCheckedAt).toBe(true);
  });

  it("counts products per domain from primary categories", () => {
    const counts = domainProductCounts(catalog);
    expect(Object.keys(counts)).toHaveLength(catalog.domains.length);
    expect(Object.values(counts).some((count) => count > 0)).toBe(true);
  });

  it("names and links a claim's subject", () => {
    const vendorClaim = catalog.claims.find((claim) => claim.subjectType === "vendor")!;
    const subject = claimSubject(vendorClaim, catalog, () => undefined);
    expect(subject.href).toMatch(/^\/vendors\//);
  });
});
