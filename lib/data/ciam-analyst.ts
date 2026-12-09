import type { CatalogEvent, Claim, Product, Source, Vendor } from "../schema";

// CIAM market build-out from Gartner's 2026 CIAM research, 2026-11-30. Gartner's vendor list (as
// summarized by Descope, a placed vendor) is used as a coverage list: vendors it names that were
// missing are added as research candidates. Placements are NOT recorded as claims (see the
// "does not record an analyst rank" test in lib/catalog.test.ts); the attributed placement lens
// lives in docs/market-research/ciam-gartner-2026-11.md. New vendors and products were checked
// against each vendor's own pages: search excerpts first, then full page loads on 2026-12-01.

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
    positioning: "Sells Mosaic, a platform that combines identity management, fraud prevention and identity verification across customer, business and workforce contexts. Teams design journeys with drag-and-drop tools and natural-language prompts.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["fraud-ato"],
    openQuestions: [
      "Which Mosaic services (identity, fraud, verification, orchestration) are in scope, and are they licensed separately?",
      "Funding, ownership and headquarters were not checked in this batch.",
    ],
  }),
  vendor({
    id: "strivacity", slug: "strivacity", name: "Strivacity", website: "https://www.strivacity.com/",
    positioning: "Herndon, Virginia CIAM vendor that puts customer, partner and AI agent identity in one product, with orchestration, bot and fraud detection, consent and data residency. Sells dedicated single-instance SaaS rather than shared infrastructure.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["agent-identity"], identityScopes: ["human", "agent"],
    openQuestions: [
      "What does single-instance mean in practice for upgrades, isolation and cost?",
      "Its comparison table rates other CIAM types; treat it as competitor-authored.",
    ],
  }),
  vendor({
    id: "choreo-labs", slug: "choreo-labs", name: "Choreo Labs", formerNames: ["WSO2"], website: "https://choreolabs.com/",
    positioning: "Open-source company, renamed from WSO2 on 17 November 2026. Sells identity as open-source WSO2 Identity Server and as Asgardeo, offered as multitenant or private SaaS, for B2C and B2B customer identity. Its newer agent identity product is Choreo Agent ID.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["workforce-identity"],
    openQuestions: [
      "Which form is proposed, and who runs upgrades and patching for self-hosted Identity Server?",
      "The rename release does not mention Identity Server or Asgardeo; watch for product renames. Analyst reports dated before the rename still say WSO2.",
    ],
  }),
  vendor({
    id: "widas", slug: "widas", name: "Widas", website: "https://www.cidaas.com/",
    positioning: "German company (cidaas by Widas ID GmbH, Wimsheim; part of the Widas Group) that makes the cidaas CIAM platform, which it says is made and hosted in Germany. Analyst reports list it under the company name Widas rather than the product name.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [],
    openQuestions: [
      "The homepage says \"made and hosted in Germany\" but names no data center, cloud provider or region; confirm for non-EU buyers.",
      "Company structure (Widas ID GmbH within Widas Group) comes from cidaas pages only.",
    ],
  }),
  vendor({
    id: "monokee", slug: "monokee", name: "Monokee", website: "https://www.monokee.com/",
    positioning: "Padova, Italy company with a converged identity platform combining access management, identity governance and visual journey orchestration for workforce and customer identities. Journeys are drawn on a canvas rather than coded.",
    primaryCategoryIds: ["ciam", "workforce-identity"], adjacentCategoryIds: ["iga"],
    openQuestions: [
      "Monokee's own 2024 documentation says some standard IGA functions were not implemented; confirm current governance depth.",
      "Funding and customer count were not checked in this batch.",
    ],
  }),
];

export const ciamAnalystProducts: Product[] = [
  product({
    id: "transmit-mosaic", slug: "transmit-mosaic", vendorId: "transmit-security", name: "Mosaic",
    positioning: "Identity platform for B2C and B2B use cases with MFA, passkeys and social login, AI-based fraud prevention and government-ID document verification, plus a risk engine that adapts journeys in real time.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], deployment: ["saas"],
    availabilityNote: "The platform page does not mention SSO or federation; confirm them for B2B use. Confirm which Mosaic services the quote includes.",
    officialUrl: "https://transmitsecurity.com/platform",
  }),
  product({
    id: "strivacity-platform", slug: "strivacity-platform", vendorId: "strivacity", name: "Strivacity",
    positioning: "CIAM product for customers, partners and AI agents. Each B2B customer organization gets its own branding, identity-provider federation and delegated admin portal. AI agents register as OAuth clients tied to a real person.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["agent-identity"], identityScopes: ["human", "agent"], deployment: ["saas"],
    availabilityNote: "Agentic features were announced June 2026; confirm which are generally available.",
    officialUrl: "https://www.strivacity.com/products/our-platform",
  }),
  product({
    id: "thales-onewelcome", slug: "thales-onewelcome", vendorId: "thales", name: "OneWelcome Identity Platform",
    positioning: "Thales's CIAM platform for external users: customers, citizens, business partners, contractors and gig workers. Includes delegated user management, consent and preference management and KYC identity verification. Thales says it helps with GDPR compliance.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["workforce-identity"], deployment: ["saas"],
    availabilityNote: "The platform page also covers workforce access; confirm which modules are proposed.",
    officialUrl: "https://cpl.thalesgroup.com/access-management/onewelcome-identity-platform",
  }),
  product({
    id: "asgardeo", slug: "asgardeo", vendorId: "choreo-labs", name: "Asgardeo",
    positioning: "Identity-as-a-service for developers, with drop-in login components and SDKs, B2C login and B2B organizations, team invites and enterprise SSO. Offered as multitenant or private SaaS.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], deployment: ["saas"],
    availabilityNote: "Same feature line as WSO2 Identity Server; check feature differences between the two.",
    officialUrl: "https://choreolabs.com/identity-and-access-management/developer/",
  }),
  product({
    id: "wso2-identity-server", slug: "wso2-identity-server", vendorId: "choreo-labs", name: "WSO2 Identity Server",
    positioning: "Open-source, standards-based identity server for building CIAM, deployed on premises or in a private cloud.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: ["workforce-identity"], deployment: ["open_source", "self_hosted"],
    availabilityNote: "Enterprise support is sold separately from the open-source software. wso2.com product pages now redirect to choreolabs.com; this URL was not re-checked.",
    officialUrl: "https://wso2.com/identity-server/",
  }),
  product({
    id: "cidaas", slug: "cidaas", vendorId: "widas", name: "cidaas",
    positioning: "Multitenant CIAM SaaS for human, machine and agent identities, with social login, adaptive MFA, passwordless, consent management and ID Validator, an AI-based identity verification service.",
    primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], deployment: ["saas"],
    availabilityNote: "Vendor says it is hosted in Germany; confirm regions and provider.",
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
    id: "src-choreo-labs-rename", title: "WSO2 is now Choreo Labs", url: "https://www.globenewswire.com/news-release/2026/11/17/3404361/0/en/wso2-is-now-choreo-labs.html",
    publisher: "Choreo Labs", sourceType: "press_release", publishedAt: "2026-11-17", volatility: "stable",
    excerpt: "WSO2 announced its new name, Choreo Labs. Existing customers need take no action; products, contracts, support and open-source licenses continue. Renames agent products (Choreo Agent ID, formerly WSO2 Agent ID); does not mention Identity Server or Asgardeo.",
  }),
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
    id: "src-wso2-iam-20251028", title: "WSO2 expands AI and B2B capabilities across identity and access management product family", url: "https://choreolabs.com/news/wso2-expands-ai-and-b2b-capabilities-across-iam-product-family/",
    publisher: "WSO2 (now Choreo Labs)", sourceType: "press_release", publishedAt: "2025-10-28", volatility: "stable",
    excerpt: "Release covering open-source WSO2 Identity Server and the Asgardeo IDaaS, with agent identity, MCP authorization and B2B CIAM features. Says Asgardeo comes in multitenant and private SaaS versions. The original wso2.com URL now redirects here.",
  }),
  src({
    id: "src-cidaas-forrester-2026", title: "cidaas in Forrester's CIAM Landscape 2026", url: "https://www.cidaas.com/news/cidaas-forresters-2026-ciam-landscape/",
    publisher: "Widas ID", sourceType: "vendor_marketing", publishedAt: "2026-08-24",
    excerpt: "Says Forrester's CIAM landscape (dated 10 August 2026) lists the vendor under the company name Widas and records cidaas with an EMEA focus and a multitenant SaaS deployment model.",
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
    notes: "The same page says data residency works by running a separate, isolated instance per region, so it is not a per-organization setting. Confirm what a delegated admin can change.",
  }),
  claim({
    id: "claim-thales-onewelcome-external", subjectType: "product", subjectId: "thales-onewelcome", sourceId: "src-thales-onewelcome-docs", capabilityId: "cap-ciam", verificationStatus: "vendor_published",
    statement: "Thales documents OneWelcome as identity for external users, such as customers, citizens, partners, contractors and gig workers, with delegated user management.",
    notes: "Confirm hosting region and which identity apps are licensed.",
  }),
  claim({
    id: "claim-wso2-identity-forms", subjectType: "vendor", subjectId: "choreo-labs", sourceId: "src-wso2-iam-20251028", verificationStatus: "vendor_published",
    statement: "WSO2 (now Choreo Labs) ships identity as open-source WSO2 Identity Server and as the Asgardeo identity-as-a-service, offered in multitenant and private SaaS versions, and adds B2B CIAM and agent identity features to both.",
    notes: "Release dated 2025-10-28, before the rename to Choreo Labs.",
  }),
  claim({
    id: "claim-widas-forrester-landscape", subjectType: "product", subjectId: "cidaas", sourceId: "src-cidaas-forrester-2026", confidence: "low",
    statement: "Widas says Forrester's August 2026 CIAM landscape lists cidaas under the company name Widas, with an EMEA focus and a multitenant SaaS deployment model.",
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
    id: "evt-wso2-choreo-labs", vendorId: "choreo-labs", date: "2026-11-17", kind: "rename",
    title: "WSO2 is now Choreo Labs",
    summary: "WSO2 announced its new name, Choreo Labs, from Austin, Texas. It says products, contracts, support and open-source licenses continue as they are.",
    sourceId: "src-choreo-labs-rename",
  },
  {
    id: "evt-thales-onewelcome", vendorId: "thales", date: "2022-07-12", kind: "acquisition",
    title: "Thales agrees to acquire OneWelcome",
    summary: "Thales announced an agreement to acquire Netherlands-based CIAM vendor OneWelcome for €100 million. OneWelcome is now Thales's CIAM platform.",
    sourceId: "src-thales-acquires-onewelcome",
  },
];
