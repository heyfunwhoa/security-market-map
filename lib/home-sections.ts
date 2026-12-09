import type { Catalog } from "./catalog";
import { trustLabel, type TrustLabel } from "./evidence-labels";
import type { Claim, UseCase } from "./schema";

/** Use cases featured on the home page, picked to cover different parts of the market. */
export const FEATURED_USE_CASE_IDS = [
  "uc-detect",
  "uc-ciem",
  "uc-product-release",
  "uc-sensitive-data",
  "uc-itdr",
  "uc-developer-endpoint",
] as const;

/** The claim shown under the home search as an example of what every claim carries. */
export const SAMPLE_CLAIM_ID = "claim-descope-tenant-sso";

/** A featured use case with the name of its first (main) category, for the card label. */
export type FeaturedUseCase = { useCase: UseCase; category: string | undefined };

export function featuredUseCases(catalog: Pick<Catalog, "useCases" | "categories">): FeaturedUseCase[] {
  return FEATURED_USE_CASE_IDS.flatMap((id) => {
    const useCase = catalog.useCases.find((item) => item.id === id);
    if (!useCase) return [];
    const category = catalog.categories.find((item) => item.id === useCase.categoryIds[0]);
    return [{ useCase, category: category?.name }];
  });
}

/** Products whose primary category sits in each domain. */
export function domainProductCounts(catalog: Pick<Catalog, "domains" | "products">): Record<string, number> {
  return Object.fromEntries(
    catalog.domains.map((domain) => [
      domain.id,
      catalog.products.filter((product) => product.primaryCategoryIds.some((id) => domain.categoryIds.includes(id))).length,
    ]),
  );
}

const ORDER: TrustLabel[] = ["Verified", "Sourced", "Vendor said this", "Analyst said this", "Needs review", "Lead", "Conflicting", "Outdated", "Unknown"];

/** Current (non-superseded) claims counted by trust label, in a fixed order, zeros dropped. */
export function trustBreakdown(claims: Claim[]): { label: TrustLabel; count: number }[] {
  const counts = new Map<TrustLabel, number>();
  for (const claim of claims) {
    if (claim.verificationStatus === "superseded") continue;
    const label = trustLabel(claim.verificationStatus) ?? "Unknown";
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
  return ORDER.filter((label) => counts.get(label)).map((label) => ({ label, count: counts.get(label)! }));
}

/** The claims checked most recently, newest first, ties broken by id for a stable order. */
export function recentlyChecked(claims: Claim[], count: number): Claim[] {
  return claims
    .filter((claim) => claim.verificationStatus !== "superseded")
    .sort((a, b) => b.lastCheckedAt.localeCompare(a.lastCheckedAt) || a.id.localeCompare(b.id))
    .slice(0, count);
}

/** The record a claim is about, as a name and a link, for compact claim rows. */
export function claimSubject(
  claim: Pick<Claim, "subjectType" | "subjectId">,
  catalog: Pick<Catalog, "vendors" | "products" | "categories" | "capabilities">,
  productHref: (productId: string) => string | undefined,
): { name: string; href: string | undefined } {
  if (claim.subjectType === "vendor") {
    const vendor = catalog.vendors.find((item) => item.id === claim.subjectId);
    return { name: vendor?.name ?? claim.subjectId, href: vendor ? `/vendors/${vendor.slug}` : undefined };
  }
  if (claim.subjectType === "product") {
    const product = catalog.products.find((item) => item.id === claim.subjectId);
    return { name: product?.name ?? claim.subjectId, href: productHref(claim.subjectId) };
  }
  if (claim.subjectType === "category") {
    const category = catalog.categories.find((item) => item.id === claim.subjectId);
    return { name: category?.name ?? claim.subjectId, href: category ? `/categories/${category.slug}` : undefined };
  }
  const capability = catalog.capabilities.find((item) => item.id === claim.subjectId);
  return { name: capability?.name ?? claim.subjectId, href: undefined };
}
