import { catalog } from "@/lib/catalog";
import { claimsForDomain } from "@/lib/domain-study";

/** How much of a page is backed by research: placed products and the claims behind them. */
export type Coverage = { products: number; claims: number };

/** Products with this category as a primary placement, and the claims about the category, those products or their vendors. */
export function categoryCoverage(categoryId: string): Coverage {
  const products = catalog.products.filter((product) => product.primaryCategoryIds.includes(categoryId)).length;
  const claims = claimsForDomain([categoryId], catalog.claims, catalog.products, catalog.vendors).length;
  return { products, claims };
}

/** The vendor's products, and claims about the vendor or any of its products. */
export function vendorCoverage(vendorId: string): Coverage {
  const productIds = new Set(catalog.products.filter((product) => product.vendorId === vendorId).map((product) => product.id));
  const claims = catalog.claims.filter(
    (claim) => (claim.subjectType === "vendor" && claim.subjectId === vendorId) || (claim.subjectType === "product" && productIds.has(claim.subjectId)),
  ).length;
  return { products: productIds.size, claims };
}

/** "Not yet researched" when nothing is placed or cited; otherwise the counts. */
export function coverageLabel({ products, claims }: Coverage, kind: "category" | "vendor"): string {
  if (claims === 0 && (kind === "vendor" || products === 0)) return "Not yet researched";
  const parts = [];
  if (kind === "category") parts.push(`${products} ${products === 1 ? "product" : "products"}`);
  parts.push(`${claims} sourced ${claims === 1 ? "claim" : "claims"}`);
  return parts.join(" · ");
}
