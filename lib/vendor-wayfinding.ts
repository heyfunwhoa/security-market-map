import type { Capability, Category, Claim, Domain, Product, Relationship, Vendor } from "./schema";

export type Crumb = { href: string; label: string };

/**
 * Breadcrumb levels above a company page: the domain and category of its first primary
 * category, so a reader can step back out to the broader market.
 */
export function vendorTrail(vendor: Pick<Vendor, "primaryCategoryIds">, categories: Category[], domains: Domain[]): Crumb[] {
  const category = categories.find((item) => vendor.primaryCategoryIds.includes(item.id));
  if (!category) return [];
  const domain = domains.find((item) => category.domainIds.includes(item.id));
  return [
    ...(domain ? [{ href: `/domains/${domain.slug}`, label: domain.name }] : []),
    { href: `/categories/${category.slug}`, label: category.name },
  ];
}

/**
 * Capabilities in the products' primary categories with no current claim about any of
 * the given products or the company. These are Unknown, not unsupported.
 */
export function capabilitiesWithoutClaims(products: Pick<Product, "id" | "primaryCategoryIds">[], claims: Claim[], capabilities: Capability[]): Capability[] {
  const categoryIds = new Set(products.flatMap((product) => product.primaryCategoryIds));
  const covered = new Set(
    claims.filter((claim) => claim.verificationStatus !== "superseded" && claim.capabilityId).map((claim) => claim.capabilityId),
  );
  return capabilities.filter((capability) => categoryIds.has(capability.categoryId) && !covered.has(capability.id));
}

export type RelationshipGroup = { heading: string; note: string; edges: Relationship[] };

const GROUPS: { heading: string; note: string; types: Relationship["type"][] }[] = [
  { heading: "Also on the shortlist", note: "Alternatives in the same buyer scenario. A shortlist, not proof the products match.", types: ["direct_competitor", "bundled_alternative"] },
  { heading: "Works alongside", note: "Bought or run next to this product in the same scenario.", types: ["complement"] },
  { heading: "Often a separate budget", note: "Related work that a different team usually pays for.", types: ["adjacent_budget"] },
];

/** Groups recorded relationships by what they mean for a buyer. Types without a group are kept last. */
export function relationshipGroups(edges: Relationship[]): RelationshipGroup[] {
  const known = new Set(GROUPS.flatMap((group) => group.types));
  const grouped = GROUPS.map((group) => ({ heading: group.heading, note: group.note, edges: edges.filter((edge) => group.types.includes(edge.type)) }));
  const rest = edges.filter((edge) => !known.has(edge.type));
  if (rest.length) grouped.push({ heading: "Other recorded links", note: "", edges: rest });
  return grouped.filter((group) => group.edges.length > 0);
}
