import type { Catalog } from "./catalog";
import { verificationLabel } from "./format";
import type { Claim } from "./schema";

export type BriefRow = { capability: string; statement: string | undefined; label: string };
export type VendorBrief = {
  rows: BriefRow[];
  /** Claims not tied to a capability, shown as a count so the page stays one sheet. */
  otherClaims: number;
  /** Capability rows left off the sheet (always the last Unknowns, never a claim first). */
  hiddenRows: number;
  sources: string[];
};

const MAX_ROWS = 10;
const MAX_SOURCES = 6;

/**
 * The one-page print summary of a company: one row per capability in its products'
 * primary categories, with the first current claim or Unknown, and the sources cited.
 */
export function vendorBrief(
  productCategoryIds: string[],
  claims: Claim[],
  catalog: Pick<Catalog, "capabilities" | "sources">,
): VendorBrief {
  const current = claims.filter((claim) => claim.verificationStatus !== "superseded");
  const capabilities = catalog.capabilities.filter((capability) => productCategoryIds.includes(capability.categoryId));
  const rows = capabilities.map((capability) => {
    const claim = current.find((item) => item.capabilityId === capability.id);
    return { capability: capability.name, statement: claim?.statement, label: claim ? verificationLabel(claim.verificationStatus) : "Unknown" };
  });
  // Claimed rows first so evidence survives the row cap; Unknowns follow.
  rows.sort((a, b) => Number(!a.statement) - Number(!b.statement));
  const covered = new Set(capabilities.map((capability) => capability.id));
  const sources = [
    ...new Set(
      current.flatMap((claim) => {
        const source = catalog.sources.find((item) => item.id === claim.sourceId);
        return source ? [`${source.publisher}: ${source.title}`] : [];
      }),
    ),
  ];
  return {
    rows: rows.slice(0, MAX_ROWS),
    hiddenRows: Math.max(0, rows.length - MAX_ROWS),
    otherClaims: current.filter((claim) => !claim.capabilityId || !covered.has(claim.capabilityId)).length,
    sources: sources.slice(0, MAX_SOURCES),
  };
}
