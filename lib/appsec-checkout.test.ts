import { describe, expect, it } from "vitest";
import { claimsForSubject, productById, searchHits, searchIndex, sourceById } from "./catalog";
import { checkoutComparisons, checkoutCoverage, checkoutPilotOffers, checkoutReleasePath, checkoutSteps } from "./data/appsec-checkout";
import { appsecLibraryExamples } from "./data/appsec-examples";

describe("AppSec checkout release", () => {
  it("resolves walkthrough examples, coverage examples and comparison sources", () => {
    for (const { example } of [...checkoutSteps, ...checkoutCoverage]) {
      expect(appsecLibraryExamples.find((entry) => entry.id === example), example).toBeDefined();
    }
    for (const { sourceIds } of checkoutComparisons) {
      for (const id of sourceIds) expect(sourceById(id)?.canonicalUrl, id).toMatch(/^https:\/\//);
    }
  });

  it("uses dated publisher evidence from the same named product", () => {
    for (const { productId, claimId } of checkoutPilotOffers) {
      expect(productById(productId)?.primaryCategoryIds).toContain("client-side-web-security");
      const claim = claimsForSubject("product", productId).find((item) => item.id === claimId);
      expect(claim?.verificationStatus).toBe("vendor_published");
      expect(claim?.lastCheckedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(sourceById(claim!.sourceId)?.canonicalUrl).toBe(claim?.sourceUrl);
    }
  });

  it("includes the journey in domain-scoped search", () => {
    const index = searchIndex().filter((hit) => hit.domainIds?.includes("appsec"));
    expect(searchHits("secure a checkout release", index).some((hit) => hit.href === checkoutReleasePath)).toBe(true);
  });
});
