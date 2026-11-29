import { describe, expect, it } from "vitest";
import { catalog, claimsForSubject, productsForVendor, vendorBySlug } from "./catalog";
import { vendorBrief } from "./vendor-brief";

describe("vendor print brief", () => {
  const entro = vendorBySlug("entro")!;
  const products = productsForVendor(entro.id);
  const claims = [...claimsForSubject("vendor", entro.id), ...products.flatMap((product) => claimsForSubject("product", product.id))];
  const brief = vendorBrief(products.flatMap((product) => product.primaryCategoryIds), claims, catalog);

  it("lists claimed capabilities before Unknowns and keeps Unknown visible", () => {
    const firstUnknown = brief.rows.findIndex((row) => row.label === "Unknown");
    expect(firstUnknown).toBeGreaterThan(0);
    expect(brief.rows.slice(0, firstUnknown).every((row) => row.statement)).toBe(true);
    expect(brief.rows.find((row) => row.capability === "NHI inventory")?.label).toBe("Vendor said this");
  });

  it("stays short enough for one page", () => {
    expect(brief.rows.length).toBeLessThanOrEqual(10);
    expect(brief.sources.length).toBeLessThanOrEqual(6);
    expect(brief.sources.length).toBeGreaterThan(0);
  });
});
