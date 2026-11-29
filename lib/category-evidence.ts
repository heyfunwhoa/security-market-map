import type { Claim, Product } from "./schema";

/**
 * True when a category lists products but neither the category nor any of its primary
 * products has a current (non-superseded) claim. The page then says so up front.
 */
export function categoryHasNoSourcedClaims(
  categoryId: string,
  products: Pick<Product, "id" | "primaryCategoryIds">[],
  claims: Pick<Claim, "subjectType" | "subjectId" | "verificationStatus">[],
): boolean {
  const productIds = new Set(products.filter((product) => product.primaryCategoryIds.includes(categoryId)).map((product) => product.id));
  if (productIds.size === 0) return false;
  return !claims.some(
    (claim) =>
      claim.verificationStatus !== "superseded" &&
      ((claim.subjectType === "category" && claim.subjectId === categoryId) || (claim.subjectType === "product" && productIds.has(claim.subjectId))),
  );
}
