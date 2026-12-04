import { catalog } from "@/lib/catalog";
import { industryLabel } from "@/lib/incident-feed";
import references from "@/data/customer-references/references.json";

/**
 * Consumer export of reviewed, public customer references (a vendor naming a customer,
 * a case study or a customer quote). Account Signal Engine reads it as a pinned snapshot
 * to seed lookalike research. Consumers never write back; new references arrive as
 * candidates in data/customer-references/candidates/ and are published by a reviewed PR.
 * See docs/market-research/customer-references-export.md.
 */

export const CUSTOMER_REFERENCE_EXPORT_PATH = "data/customer-references/exports/customer-references.v1.json";

export type CustomerReference = {
  id: string;
  vendorId: string;
  productId: string | null;
  customerName: string;
  relationship: "vendor_named_customer" | "customer_case_study" | "customer_quote";
  statement: string;
  basisClaimIds: string[];
  sourceIds: string[];
  publishedOn: string | null;
  customerIndustry: string;
  customerSegment: string;
  segmentBasis: "source" | "editorial";
  caveats: string;
  reviewStatus: "reviewed" | "candidate";
  reviewedOn: string | null;
};

export const customerReferences = references as CustomerReference[];

export function buildCustomerReferenceExport(refs: readonly CustomerReference[] = customerReferences) {
  const vendor = new Map(catalog.vendors.map((v) => [v.id, v]));
  const product = new Map(catalog.products.map((p) => [p.id, p]));
  const source = new Map(catalog.sources.map((s) => [s.id, s]));
  const reviewed = refs.filter((r) => r.reviewStatus === "reviewed");
  const asOf = reviewed.map((r) => r.reviewedOn ?? "").sort().at(-1) || null;
  return {
    schemaVersion: "1",
    asOf,
    usageRules: [
      "Every reference comes from the listed public sources; cite the source when you use it.",
      "A vendor naming a customer is the vendor's claim. Scope, size and outcomes are not independently confirmed unless a caveat says otherwise.",
      "A customer reference is context for research. It is not evidence that a similar company has buying intent or is in market.",
      "customerSegment with segmentBasis 'editorial' is the editor's classification of the named company, not a statement from the source.",
      "Don't add private account, deal, pricing or interview facts to anything derived from this file.",
    ],
    references: reviewed.map((r) => ({
      id: r.id,
      vendorId: r.vendorId,
      vendorName: vendor.get(r.vendorId)?.name ?? null,
      productId: r.productId,
      productName: r.productId ? (product.get(r.productId)?.name ?? null) : null,
      customerName: r.customerName,
      relationship: r.relationship,
      statement: r.statement,
      publishedOn: r.publishedOn,
      customerIndustry: { id: r.customerIndustry, name: industryLabel(r.customerIndustry) },
      customerSegment: r.customerSegment,
      segmentBasis: r.segmentBasis,
      caveats: r.caveats,
      basisClaimIds: r.basisClaimIds,
      sources: r.sourceIds.map((id) => {
        const s = source.get(id);
        return { id, publisher: s?.publisher ?? null, url: s?.url ?? null, publishedOn: s?.publishedAt ?? null, sourceType: s?.sourceType ?? null };
      }),
      reviewedOn: r.reviewedOn,
    })),
  };
}

export type CustomerReferenceExport = ReturnType<typeof buildCustomerReferenceExport>;

export const renderCustomerReferenceExport = () => JSON.stringify(buildCustomerReferenceExport(), null, 2) + "\n";
