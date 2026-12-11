import type { LandscapeEdge, LandscapeRow } from "@/components/landscape-browser";
import { frameworkTopics } from "./data/persona-frameworks";

/** `domains` holds registrable hostnames from the vendor's recorded website, without `www.`. */
export type CompanySearchEntry = { slug: string; name: string; formerNames: string[]; domains?: string[] };

/** Hostname of a recorded website, lowercased and without a leading `www.`; null if it isn't a URL. */
export function websiteDomain(website: string): string | null {
  try {
    const host = new URL(website).hostname.toLowerCase().replace(/^www\./, "");
    return host.includes(".") ? host : null;
  } catch {
    return null;
  }
}

/**
 * Search entries for the landscape. A website domain is searchable only when exactly one vendor
 * records it, so shared hosts (github.com, press-release or news sites) never match many companies.
 */
export function companySearchEntries(
  vendors: { slug: string; name: string; formerNames: string[]; website: string }[],
): CompanySearchEntry[] {
  const owners = new Map<string, number>();
  const domainOf = new Map(vendors.map((vendor) => [vendor.slug, websiteDomain(vendor.website)]));
  for (const domain of domainOf.values()) if (domain) owners.set(domain, (owners.get(domain) ?? 0) + 1);
  return vendors
    .map(({ slug, name, formerNames }) => {
      const domain = domainOf.get(slug);
      return { slug, name, formerNames, domains: domain && owners.get(domain) === 1 ? [domain] : [] };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Hostname for a search that looks like a web address (no spaces and a dot), such as
 * `intezer.com`, `https://www.intezer.com/pricing` or `docs.sondera.ai`. Anything else returns null.
 */
export function queryHostname(query: string): string | null {
  const raw = query.trim().toLowerCase();
  if (!raw || /\s/.test(raw) || !raw.includes(".")) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//.test(raw) ? raw : `https://${raw}`;
  const host = websiteDomain(withScheme);
  return host && /^[a-z0-9.-]+$/.test(host) && !host.startsWith(".") && !host.endsWith(".") ? host : null;
}

/** Exact domain or a subdomain of it. `sondera.ai` matches `docs.sondera.ai`, never `notsondera.ai`. */
function hostMatches(host: string, domain: string) {
  return host === domain || host.endsWith(`.${domain}`);
}

export function searchLandscape(
  rows: LandscapeRow[], companies: CompanySearchEntry[], query: string, restrictCompanies: boolean,
) {
  const term = query.trim().toLowerCase();
  if (!term) return { products: rows, companies: [] };
  const host = queryHostname(term);
  const eligible = restrictCompanies ? new Set(rows.map((row) => row.vendorSlug)) : null;
  const matches = companies.filter((company) =>
    (!eligible || eligible.has(company.slug)) && (
      [company.name, ...company.formerNames].some((name) => name.toLowerCase().includes(term)) ||
      (host !== null && (company.domains ?? []).some((domain) => hostMatches(host, domain)))
    ),
  );
  const matchingSlugs = new Set(matches.map((company) => company.slug));
  const products = rows.filter((row) =>
    matchingSlugs.has(row.vendorSlug) || `${row.productName} ${row.vendorName}`.toLowerCase().includes(term),
  );
  return { products, companies: matches };
}

/** Distinguish a missing catalog entry from a result hidden by the current filters. */
export function landscapeEmptyAction(
  allRows: LandscapeRow[], companies: CompanySearchEntry[], query: string, hasVisibleMatch: boolean,
): "none" | "broaden" | "suggest" {
  if (!query.trim() || hasVisibleMatch) return "none";
  const global = searchLandscape(allRows, companies, query, false);
  return global.products.length || global.companies.length ? "broaden" : "suggest";
}

export const initialLandscapeFilters = {
  domain: "all", category: "all", useCase: "all", persona: "all", framework: "all",
  deployment: "all", scope: "all", relation: "all", focusedProduct: "all",
};
export type LandscapeFilters = typeof initialLandscapeFilters;
type FilterAction = { type: "reset" } | { type: "select"; key: keyof LandscapeFilters; value: string };

export function landscapeFilterReducer(state: LandscapeFilters, action: FilterAction): LandscapeFilters {
  if (action.type === "reset") return { ...initialLandscapeFilters };
  return {
    ...state,
    ...(action.key !== "focusedProduct" ? { focusedProduct: "all" } : {}),
    ...((action.key === "domain" || action.key === "framework") ? { category: "all" } : {}),
    [action.key]: action.value,
  };
}

export function filterLandscapeRows(
  rows: LandscapeRow[], edges: LandscapeEdge[],
  personas: { id: string; categoryIds: string[] }[], filters: LandscapeFilters,
) {
  const { domain, category, useCase, persona, framework, deployment, scope, relation, focusedProduct } = filters;
  const personaCategories = personas.find((item) => item.id === persona)?.categoryIds ?? [];
  const frameworkCategories = frameworkTopics.find((item) => item.id === framework)?.categoryIds ?? [];
  return rows
    .filter((row) => domain === "all" || row.domainIds.includes(domain))
    .filter((row) => category === "all" || row.categoryIds.includes(category))
    .filter((row) => focusedProduct === "all" || row.productId === focusedProduct)
    .filter((row) => useCase === "all" || row.useCaseIds.includes(useCase))
    .filter((row) => persona === "all" || row.categoryIds.some((id) => personaCategories.includes(id)))
    .filter((row) => framework === "all" || row.categoryIds.some((id) => frameworkCategories.includes(id)))
    .filter((row) => deployment === "all" || row.deployment.includes(deployment))
    .filter((row) => scope === "all" || row.scopes.includes(scope))
    .filter((row) => relation === "all" || edges.some((edge) =>
      edge.productId === row.productId && edge.type === relation &&
      (useCase === "all" || edge.useCaseId === useCase)))
    .sort((a, b) => a.productName.localeCompare(b.productName));
}

const filterParams: Record<keyof LandscapeFilters, string> = {
  domain: "domain", category: "category", useCase: "useCase", persona: "buyer", framework: "framework",
  deployment: "deployment", scope: "scope", relation: "relation", focusedProduct: "product",
};
export type LandscapeFilterOptions = Record<keyof LandscapeFilters, readonly string[]>;

export function readLandscapeFilters(params: Pick<URLSearchParams, "get">, options: LandscapeFilterOptions): LandscapeFilters {
  const filters = { ...initialLandscapeFilters };
  for (const key of Object.keys(filterParams) as (keyof LandscapeFilters)[]) {
    const value = params.get(filterParams[key]);
    if (value && options[key].includes(value)) filters[key] = value;
  }
  return filters;
}

export function landscapeFilterUrl(filters: LandscapeFilters, query = "", shortlist: readonly string[] = []): string {
  const params = new URLSearchParams();
  for (const key of Object.keys(filterParams) as (keyof LandscapeFilters)[]) {
    if (filters[key] !== "all") params.set(filterParams[key], filters[key]);
  }
  if (query) params.set("q", query);
  if (shortlist.length) params.set("shortlist", shortlist.join(","));
  return `/landscape${params.size ? `?${params.toString()}` : ""}`;
}

/** Return links may restore only a catalog view and its supported parameters. */
export function readCatalogReturn(value: string | null): string | null {
  if (!value || value.includes("#")) return null;
  if (value === "/landscape") return value;
  if (!value.startsWith("/landscape?")) return null;
  const input = new URLSearchParams(value.slice("/landscape?".length));
  const params = new URLSearchParams();
  for (const key of [...Object.values(filterParams), "q", "shortlist"]) {
    const entry = input.get(key);
    if (entry) params.set(key, entry);
  }
  return params.size ? `/landscape?${params}` : "/landscape";
}

export function withCatalogReturn(href: string, catalogUrl: string): string {
  const url = new URL(href, "https://catalog.invalid");
  url.searchParams.set("from", catalogUrl);
  return url.pathname + url.search + url.hash;
}

export function productSectionId(productId: string): string {
  return `product-${productId}`;
}

export function productDetailUrl(vendorSlug: string, productId: string): string {
  return `/vendors/${encodeURIComponent(vendorSlug)}#${encodeURIComponent(productSectionId(productId))}`;
}
