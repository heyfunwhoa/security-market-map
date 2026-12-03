import data from "./data/gitguardian-source-guides.json";
import type { Claim, Source } from "./schema";

export type GitGuardianGuide = {
  slug: string;
  name: string;
  group: string;
  scope: string;
  mode: string;
  access: string;
  limit: string;
  question: string;
  url: string;
  reviewedAt: string;
  documentTitle: string;
  edition?: string;
  also?: string;
};

export const guideIndex = "/vendors/gitguardian/sources";
export const gitguardianGuides: GitGuardianGuide[] = data;

const sourcesByUrl = new Map<string, Source>();
export const guideClaims: Claim[] = gitguardianGuides.map((guide) => {
  let source = sourcesByUrl.get(guide.url);
  if (!source) {
    source = {
      id: "src-gg-source-" + guide.slug, title: "GitGuardian · " + guide.documentTitle,
      url: guide.url, canonicalUrl: guide.url, publisher: "GitGuardian", sourceType: "official_docs",
      publishedAt: null, retrievedAt: guide.reviewedAt, volatility: "fast", excerpt: guide.scope,
    };
    sourcesByUrl.set(guide.url, source);
  }
  const inventory = guide.group === "NHI inventory and identity context";
  // Vault and CI collectors can enumerate keys without identifying any non-human principals.
  const identities = inventory && guide.url.includes("/nhi-governance/");
  const endpoint = guide.slug === "workstation" || guide.slug.startsWith("ai-");
  const cli = guide.slug.startsWith("cli-") || guide.slug.startsWith("ci-") || guide.slug.startsWith("editor-");
  return {
    id: "claim-gg-source-" + guide.slug, statement: guide.name + " · " + guide.scope + " " + guide.mode + ".",
    subjectType: "product", subjectId: endpoint ? "gitguardian-developer-endpoint" : cli ? "ggshield" : "gitguardian",
    capabilityId: inventory ? (identities ? "cap-nhi-inventory" : null) : "cap-secret-discovery",
    polarity: "asserts", sourceId: source.id, sourceUrl: source.url, sourceType: "official_docs",
    observedAt: guide.reviewedAt, lastCheckedAt: guide.reviewedAt, publishedAt: null, effectiveFrom: null, effectiveTo: null,
    confidence: "medium", verificationStatus: "vendor_published", conflictsWith: [], notes: guide.limit,
  };
});
export const guideSources = [...sourcesByUrl.values()];
