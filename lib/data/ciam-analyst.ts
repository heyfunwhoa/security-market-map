import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// CIAM market build-out from Gartner's 2026 CIAM research, 2026-11-30. Gartner's vendor list (as
// summarized by Descope, a placed vendor) is used as a coverage list: vendors it names that were
// missing are added as research candidates. Placements are NOT recorded as claims (see the
// "does not record an analyst rank" test in lib/catalog.test.ts); the attributed placement lens
// lives in docs/market-research/ciam-gartner-2026-11.md. New vendors and products were checked
// against search excerpts of each vendor's own pages, not full page loads.

const CHECKED = "2026-11-30";
const MQ = "src-descope-gartner-mq-ciam-2026";
const MQ_URL = "https://www.descope.com/blog/post/2026-gartner-magic-quadrant-ciam";

type V = Omit<Vendor, "verificationStatus" | "formerNames" | "identityScopes"> & { formerNames?: string[]; identityScopes?: Vendor["identityScopes"] };
const vendor = (v: V): Vendor => ({ formerNames: [], identityScopes: ["human"], verificationStatus: "research_candidate", ...v });

type P = Omit<Product, "identityScopes" | "useCaseIds" | "availability"> & Partial<Pick<Product, "identityScopes" | "useCaseIds" | "availability">>;
const product = (p: P): Product => ({ identityScopes: ["human"], useCaseIds: ["uc-ciam"], availability: "generally_available", ...p });

export const ciamAnalystVendors: Vendor[] = [
  vendor({
    id: "transmit-security", slug: "transmit-security", name: "Transmit Security", website: "https://transmitsecurity.com/",
    positioning: "Sells Mosaic, a customer identity platform that combines identity management, fraud prevention and identity verification, with no-code journey orchestration across customer, business and workforce contexts.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [],
    openQuestions: [
      "Which Mosaic services (identity, fraud, verification, orchestration) are in scope, and are they licensed separately?",
      "Funding, ownership and headquarters were not checked in this batch.",
    ],
  }),
  vendor({
    id: "strivacity", slug: "strivacity", name: "Strivacity", website: "https://www.strivacity.com/",
    positioning: "Herndon, Virginia CIAM vendor that puts customer, partner and AI agent identity in one product, with orchestration, fraud prevention, consent and data residency. Describes its SaaS as single-instance rather than shared-tenant.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["agent-identity"], identityScopes: ["human", "agent"],
    openQuestions: [
      "What does single-instance mean in practice for upgrades, isolation and cost?",
      "Its comparison table rates other CIAM types; treat it as competitor-authored.",
    ],
  }),
  vendor({
    id: "wso2", slug: "wso2", name: "WSO2", website: "https://wso2.com/",
    positioning: "Sells identity and access management in three forms: open-source WSO2 Identity Server, the Asgardeo identity-as-a-service, and WSO2 Private Identity Cloud. Positions all three for B2B and B2C customer identity.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["workforce-identity"],
    openQuestions: ["Which form is proposed, and who runs upgrades and patching for self-hosted Identity Server?"],
  }),
  vendor({
    id: "widas", slug: "widas", name: "Widas", formerNames: ["WidasConcepts"], website: "https://www.cidaas.com/",
    positioning: "German company (Widas ID GmbH, Widas Group) that develops and hosts the cidaas CIAM service in Germany. Analyst reports list it under the company name Widas rather than the product name.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [],
    openQuestions: [
      "German hosting in WidasCloud data centers comes from a 2019 factsheet; confirm current hosting and regions.",
      "Company structure (Widas ID GmbH within Widas Group) comes from cidaas pages only.",
    ],
  }),
  vendor({
    id: "monokee", slug: "monokee", name: "Monokee", website: "https://www.monokee.com/",
    positioning: "Converged identity platform combining access management, identity governance and visual journey orchestration for workforce and customer identities. Journeys are drawn on a canvas rather than coded.",
    primaryCategoryIds: ["ciam", "workforce-identity"], adjacentCategoryIds: ["iga"],
    openQuestions: [
      "Monokee's own 2024 documentation says some standard IGA functions were not implemented; confirm current governance depth.",
      "Headquarters, funding and customer count were not checked in this batch.",
    ],
  }),
];

export const ciamAnalystProducts: Product[] = [
  product({
    id: "transmit-mosaic", slug: "transmit-mosaic", vendorId: "transmit-security", name: "Mosaic",
    positioning: "Customer identity platform with B2C and B2B identity, SSO and federation, fraud prevention and document-based identity verification, plus a risk engine that adapts journeys in real time.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], deployment: ["saas"],
    availabilityNote: "Confirm which Mosaic services the quote includes.",
    officialUrl: "https://transmitsecurity.com/platform",
  }),
  product({
    id: "strivacity-platform", slug: "strivacity-platform", vendorId: "strivacity", name: "Strivacity",
    positioning: "CIAM product for customers, partners and AI agents. B2B customers get their own branding, federation, delegated administration and data residency.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["agent-identity"], identityScopes: ["human", "agent"], deployment: ["saas"],
    availabilityNote: "Agentic features were announced June 2026; confirm which are generally available.",
    officialUrl: "https://www.strivacity.com/products/our-platform",
  }),
  product({
    id: "thales-onewelcome", slug: "thales-onewelcome", vendorId: "thales", name: "OneWelcome Identity Platform",
    positioning: "Thales's CIAM platform for external users: consumers, citizens, business partners, contractors and gig workers. Includes delegated user management, consent and identity verification, built for regulated industries and GDPR.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["workforce-identity"], deployment: ["saas"],
    availabilityNote: "Thales also places its workforce identity and IdCloud services under the OneWelcome name; confirm which modules are proposed.",
    officialUrl: "https://cpl.thalesgroup.com/access-management/onewelcome-identity-platform",
  }),
  product({
    id: "wso2-asgardeo", slug: "wso2-asgardeo", vendorId: "wso2", name: "Asgardeo",
    positioning: "WSO2's multi-tenant identity-as-a-service for B2C and B2B customer identity, aimed at developers.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], deployment: ["saas"],
    availabilityNote: "Same feature line as WSO2 Identity Server; check feature differences between the two.",
    officialUrl: "https://wso2.com/asgardeo/",
  }),
  product({
    id: "wso2-identity-server", slug: "wso2-identity-server", vendorId: "wso2", name: "WSO2 Identity Server",
    positioning: "Open-source, standards-based identity server for building CIAM, deployed on premises or in a private cloud.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["workforce-identity"], deployment: ["open_source", "self_hosted"],
    availabilityNote: "Enterprise support is sold separately from the open-source software.",
    officialUrl: "https://wso2.com/identity-server/",
  }),
  product({
    id: "cidaas", slug: "cidaas", vendorId: "widas", name: "cidaas",
    positioning: "Multi-tenant CIAM SaaS with registration, social login, MFA, passwordless, consent management and an ID Validator component for identity verification.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], deployment: ["saas"],
    availabilityNote: "Confirm hosting regions; older pages describe German-only hosting.",
    officialUrl: "https://www.cidaas.com/",
  }),
  product({
    id: "monokee-platform", slug: "monokee-platform", vendorId: "monokee", name: "Monokee",
    positioning: "One platform for access management, MFA and passwordless, governance and verifiable credentials, with a Visual Identity Orchestrator for drawing authentication and approval journeys.",
    primaryCategoryIds: ["ciam", "workforce-identity"], adjacentCategoryIds: ["iga"], deployment: ["saas"],
    availabilityNote: "Deployment options beyond SaaS were not checked.",
    officialUrl: "https://www.monokee.com/why-monokee/",
  }),
];

type S = Omit<Source, "canonicalUrl" | "retrievedAt" | "volatility"> & Partial<Pick<Source, "volatility">>;
const src = (s: S): Source => ({ canonicalUrl: s.url, retrievedAt: CHECKED, volatility: "moderate", ...s });

export const ciamAnalystSources: Source[] = [
  src({
    id: MQ, title: "Descope blog post on Gartner's 2026 CIAM research", url: MQ_URL,
    publisher: "Descope", author: "Rishi Bhargava", sourceType: "vendor_marketing", publishedAt: "2026-11-02", volatility: "stable",
    excerpt: "Descope's post on Gartner's 2026 CIAM research (Gartner authors Steve Wessels, Brian Guthrie, Michael Kelley, Gautham Mudra) names the vendors Gartner evaluated and describes the report's scope. Includes Gartner's no-endorsement disclaimer.",
  }),
  src({
    id: "src-transmit-mosaic-docs", title: "Mosaic documentation", url: "https://developer.transmitsecurity.com/",
    publisher: "Transmit Security", sourceType: "official_docs", publishedAt: null,
    excerpt: "Documentation describes Mosaic across customer, business and workforce contexts, with a risk engine and orchestrated services that adapt flows in real time.",
  }),
  src({
    id: "src-strivacity-b2b", title: "Strivacity: B2B identity management", url: "https://www.strivacity.com/b2b-identity",
    publisher: "Strivacity", sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Describes per-organization branding, federation, delegated administration and data residency for B2B customers.",
  }),
  src({
    id: "src-thales-onewelcome-docs", title: "Getting started with the OneWelcome Identity Platform", url: "https://www.thalesdocs.com/oip/idaas-core/getting-started/index.html",
    publisher: "Thales", sourceType: "official_docs", publishedAt: null,
    excerpt: "Describes OneWelcome as IAM focused on external users (customers, citizens, partners, contractors, gig workers), more precisely classified as CIAM, with delegated user management.",
  }),
  src({
    id: "src-thales-acquires-onewelcome", title: "Thales Acquires OneWelcome, a Leader in Customer Identity and Access Management", url: "https://cpl.thalesgroup.com/about-us/newsroom/thales-acquires-ciam-leader-onewelcome",
    publisher: "Thales", sourceType: "press_release", publishedAt: "2022-07-12", volatility: "stable",
    excerpt: "Thales announced an agreement to acquire Netherlands-based OneWelcome for a total consideration of €100 million.",
  }),
  src({
    id: "src-wso2-iam-20251028", title: "WSO2 Expands AI and B2B Capabilities Across Identity and Access Management Product Family", url: "https://wso2.com/about/news/wso2-expands-ai-and-b2b-capabilities-across-iam-product-family/",
    publisher: "WSO2", sourceType: "press_release", publishedAt: "2025-10-28", volatility: "stable",
    excerpt: "Release covering new versions of open-source WSO2 Identity Server and the Asgardeo IDaaS, with agentic IAM and B2B CIAM features.",
  }),
  src({
    id: "src-cidaas-forrester-2026", title: "cidaas in Forrester's CIAM Landscape 2026", url: "https://www.cidaas.com/news/cidaas-forresters-2026-ciam-landscape/",
    publisher: "Widas ID", sourceType: "vendor_marketing", publishedAt: null,
    excerpt: "Says Forrester's Q3 2026 CIAM landscape lists cidaas under the company name Widas, with an EMEA focus and a multitenant SaaS deployment model.",
  }),
  src({
    id: "src-monokee-why", title: "Why Monokee", url: "https://www.monokee.com/why-monokee/",
    publisher: "Monokee", sourceType: "vendor_marketing", publishedAt: null, volatility: "fast",
    excerpt: "Describes access management, MFA and passwordless, governance, multi-domain and verifiable credentials on one platform and data model, with journeys drawn on a canvas.",
  }),
];

const srcById = new Map(ciamAnalystSources.map((s) => [s.id, s]));

type C = Pick<Claim, "id" | "subjectType" | "subjectId" | "statement" | "sourceId" | "notes"> & Partial<Pick<Claim, "capabilityId" | "polarity" | "confidence" | "verificationStatus">>;
const claim = (c: C): Claim => {
  const s = srcById.get(c.sourceId)!;
  return {
    capabilityId: null, polarity: "asserts", confidence: "medium", verificationStatus: "needs_review",
    sourceUrl: s.url, sourceType: s.sourceType, publishedAt: s.publishedAt,
    observedAt: CHECKED, lastCheckedAt: CHECKED, effectiveFrom: null, effectiveTo: null, conflictsWith: [],
    ...c,
  };
};

export const ciamAnalystClaims: Claim[] = [
  claim({
    id: "claim-gartner-ciam-2026-scope", subjectType: "category", subjectId: "ciam", sourceId: MQ, confidence: "low",
    statement: "Descope's summary of Gartner's 2026 CIAM research says it covers customer, partner and machine identity, including AI agents, and leaves workforce use cases to separate research.",
    notes: "Descope's paraphrase, not Gartner text. Use as a lens on how the category is drawn, not as the map's definition of CIAM.",
  }),
  claim({
    id: "claim-transmit-mosaic-fusion", subjectType: "product", subjectId: "transmit-mosaic", sourceId: "src-transmit-mosaic-docs", capabilityId: "cap-ciam", verificationStatus: "vendor_published",
    statement: "Transmit says Mosaic delivers identity management, fraud prevention and identity verification on one platform, with a risk engine that adapts flows in real time.",
    notes: "In a pilot, check which fraud and verification signals are in the base license and how a risky sign-on changes the flow.",
  }),
  claim({
    id: "claim-strivacity-b2b-delegated", subjectType: "product", subjectId: "strivacity-platform", sourceId: "src-strivacity-b2b", capabilityId: "cap-ciam", verificationStatus: "vendor_published",
    statement: "Strivacity says each B2B customer organization can get its own branding, federation, delegated administration and data residency.",
    notes: "Confirm whether data residency is set per organization or per instance, and what a delegated admin can change.",
  }),
  claim({
    id: "claim-thales-onewelcome-external", subjectType: "product", subjectId: "thales-onewelcome", sourceId: "src-thales-onewelcome-docs", capabilityId: "cap-ciam", verificationStatus: "vendor_published",
    statement: "Thales documents OneWelcome as identity for external users, such as customers, citizens, partners, contractors and gig workers, with delegated user management.",
    notes: "Thales positions it for regulated industries and GDPR; confirm hosting region and which identity apps are licensed.",
  }),
  claim({
    id: "claim-wso2-three-forms", subjectType: "vendor", subjectId: "wso2", sourceId: "src-wso2-iam-20251028", verificationStatus: "vendor_published",
    statement: "WSO2 ships its identity product as open-source Identity Server and as the Asgardeo identity-as-a-service, and adds B2B CIAM and agent identity features to both.",
    notes: "An earlier WSO2 release also names WSO2 Private Identity Cloud as a third option; that release was not added as a source.",
  }),
  claim({
    id: "claim-widas-forrester-landscape", subjectType: "product", subjectId: "cidaas", sourceId: "src-cidaas-forrester-2026", confidence: "low",
    statement: "Widas says Forrester's Q3 2026 CIAM landscape lists cidaas under the name Widas, with an EMEA focus and a multitenant SaaS deployment model.",
    notes: "Vendor's own summary of an analyst landscape. Explains why analyst reports say Widas rather than cidaas.",
  }),
  claim({
    id: "claim-monokee-converged", subjectType: "product", subjectId: "monokee-platform", sourceId: "src-monokee-why", capabilityId: "cap-ciam", verificationStatus: "vendor_published",
    statement: "Monokee says access management, MFA, passwordless, governance and verifiable credentials share one platform and data model, with journeys drawn on a visual canvas.",
    notes: "Converged workforce and customer scope; confirm which identity population a buyer is evaluating it for.",
  }),
];

export const ciamAnalystEvents: CatalogEvent[] = [
  {
    id: "evt-thales-onewelcome", vendorId: "thales", date: "2022-07-12", kind: "acquisition",
    title: "Thales agrees to acquire OneWelcome",
    summary: "Thales announced an agreement to acquire Netherlands-based CIAM vendor OneWelcome for €100 million. OneWelcome is now Thales's CIAM platform.",
    sourceId: "src-thales-acquires-onewelcome",
  },
];
