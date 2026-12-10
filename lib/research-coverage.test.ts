import { describe, expect, it } from "vitest";
import { categoryCoverage, coverageLabel, vendorCoverage } from "@/lib/research-coverage";

describe("coverage line", () => {
  it("marks a vendor with no cited claims as not yet researched", () => {
    expect(coverageLabel(vendorCoverage("saviynt"), "vendor")).toBe("Not yet researched");
  });
  it("marks a category with no products and no claims as not yet researched", () => {
    // Every catalog category has coverage as of 2026-12-09, so check the label with an empty count.
    expect(coverageLabel({ products: 0, claims: 0 }, "category")).toBe("Not yet researched");
  });
  it("counts products and claims for a researched category and vendor", () => {
    const nhi = categoryCoverage("nhi");
    expect(nhi.products).toBeGreaterThan(0);
    expect(nhi.claims).toBeGreaterThan(0);
    expect(coverageLabel(nhi, "category")).toMatch(/^\d+ products · \d+ sourced claims$/);
    expect(coverageLabel(vendorCoverage("aembit"), "vendor")).toMatch(/^\d+ sourced claims?$/);
  });
  it("uses singular wording for one", () => {
    expect(coverageLabel({ products: 1, claims: 1 }, "category")).toBe("1 product · 1 sourced claim");
  });
});
