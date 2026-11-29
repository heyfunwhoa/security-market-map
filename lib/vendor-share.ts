import type { Catalog } from "./catalog";
import { evidenceSummary } from "./evidence-summary";

export type VendorShareCard = {
  name: string;
  trail: string[];
  claims: number;
  labelCounts: [label: string, count: number][];
  lastChecked: string | undefined;
};

/** What a company's link preview shows: where it sits, how many claims, and their labels. */
export function vendorShareCard(slug: string, catalog: Pick<Catalog, "vendors" | "products" | "claims" | "capabilities" | "categories" | "domains">): VendorShareCard | undefined {
  const vendor = catalog.vendors.find((item) => item.slug === slug);
  if (!vendor) return undefined;
  const productIds = new Set(catalog.products.filter((product) => product.vendorId === vendor.id).map((product) => product.id));
  const claims = catalog.claims.filter(
    (claim) => (claim.subjectType === "vendor" && claim.subjectId === vendor.id) || (claim.subjectType === "product" && productIds.has(claim.subjectId)),
  );
  const summary = evidenceSummary(claims, catalog.capabilities);
  const category = catalog.categories.find((item) => vendor.primaryCategoryIds.includes(item.id));
  const domain = category && catalog.domains.find((item) => category.domainIds.includes(item.id));
  return {
    name: vendor.name,
    trail: [domain?.name, category?.name].filter((item): item is string => Boolean(item)),
    claims: summary.total,
    labelCounts: summary.labelCounts,
    lastChecked: summary.lastChecked,
  };
}
