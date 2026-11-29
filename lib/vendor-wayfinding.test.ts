import { describe, expect, it } from "vitest";
import { catalog, claimsForSubject, productsForVendor, vendorBySlug } from "./catalog";
import { capabilitiesWithoutClaims, relationshipGroups, vendorTrail } from "./vendor-wayfinding";
import type { Relationship } from "./schema";

describe("vendor breadcrumb trail", () => {
  it("steps out through the domain and category of the first primary category", () => {
    const entro = vendorBySlug("entro")!;
    const trail = vendorTrail(entro, catalog.categories, catalog.domains);
    expect(trail.map((crumb) => crumb.label)).toEqual(["Identity security", "NHI and workload identity"]);
    expect(trail[1].href).toBe("/categories/nhi");
  });

  it("returns nothing when the company has no mapped category", () => {
    expect(vendorTrail({ primaryCategoryIds: [] }, catalog.categories, catalog.domains)).toEqual([]);
  });
});

describe("capabilities without a claim", () => {
  it("lists NHI capabilities Entro has no claim for, as Unknown", () => {
    const entro = vendorBySlug("entro")!;
    const products = productsForVendor(entro.id);
    const claims = [...claimsForSubject("vendor", entro.id), ...products.flatMap((product) => claimsForSubject("product", product.id))];
    const names = capabilitiesWithoutClaims(products, claims, catalog.capabilities).map((capability) => capability.name);
    expect(names).toContain("Workload identity federation");
    expect(names).not.toContain("NHI inventory");
  });

  it("does not count a superseded claim as coverage", () => {
    const capability = catalog.capabilities[0];
    const product = { id: "p", primaryCategoryIds: [capability.categoryId] };
    const claim = { ...catalog.claims[0], capabilityId: capability.id, verificationStatus: "superseded" as const };
    expect(capabilitiesWithoutClaims([product], [claim], catalog.capabilities).map((item) => item.id)).toContain(capability.id);
  });
});

describe("relationship groups", () => {
  const edge = (id: string, type: Relationship["type"]): Relationship => ({ id, type, fromProductId: "a", toProductId: "b", useCaseId: "u", rationale: "r", sourceId: null });

  it("puts alternatives before tools that work alongside, and drops empty groups", () => {
    const groups = relationshipGroups([edge("c", "complement"), edge("d", "direct_competitor"), edge("b", "bundled_alternative")]);
    expect(groups.map((group) => group.heading)).toEqual(["Also on the shortlist", "Works alongside"]);
    expect(groups[0].edges.map((item) => item.id)).toEqual(["d", "b"]);
  });
});
