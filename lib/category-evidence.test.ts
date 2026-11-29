import { describe, expect, it } from "vitest";
import { catalog } from "./catalog";
import { categoryHasNoSourcedClaims } from "./category-evidence";

describe("categories with no sourced claims", () => {
  it("flags DAST, which lists products but has no claim yet", () => {
    expect(categoryHasNoSourcedClaims("dast", catalog.products, catalog.claims)).toBe(true);
  });

  it("does not flag a category with claims, or one with no products", () => {
    expect(categoryHasNoSourcedClaims("nhi", catalog.products, catalog.claims)).toBe(false);
    expect(categoryHasNoSourcedClaims("no-such-category", catalog.products, catalog.claims)).toBe(false);
  });

  it("ignores superseded claims", () => {
    const product = { id: "p1", primaryCategoryIds: ["x"] };
    const claim = { subjectType: "product" as const, subjectId: "p1", verificationStatus: "superseded" as const };
    expect(categoryHasNoSourcedClaims("x", [product], [claim])).toBe(true);
  });
});
