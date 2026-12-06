import type { Claim, Product, Source, Vendor } from "../schema";

// Workforce identity research candidates surfaced during the Descope-named CIAM review (2026-12-04).
// Each vendor's own page was inspected; one publisher-reported claim each. Research candidates only.
// Cisco Duo is already recorded as cisco-duo-passwordless in workforce-guide.ts and is not duplicated.
// OneLogin is attached to the existing one-identity vendor (onelogin.com footer: © 2026 One Identity LLC).
// See docs/market-research/descope-named-ciam-alternatives-2026-12.md.

const CHECKED = "2026-12-04";

export const workforceCandidateVendors: Vendor[] = [
  {
    id: "miniorange",
    slug: "miniorange",
    name: "miniOrange",
    formerNames: [],
    website: "https://www.miniorange.com/",
    positioning:
      "miniOrange sells a broad identity and security portfolio (SSO, MFA, PAM, IGA, lifecycle management, endpoint management, DLP and privacy services) plus SSO plugins for platforms such as Atlassian, WordPress and Drupal.",
    primaryCategoryIds: ["workforce-identity"],
    adjacentCategoryIds: ["ciam", "pam", "iga"],
    identityScopes: ["human"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "The portfolio is very broad; which products are core and which are plugins or services is not assessed.",
      "Customer logos and award claims on the homepage are vendor-reported and not recorded.",
    ],
  },
  {
    id: "secret-double-octopus",
    slug: "secret-double-octopus",
    name: "Secret Double Octopus",
    formerNames: [],
    website: "https://doubleoctopus.com/",
    positioning:
      "Secret Double Octopus sells workforce passwordless authentication (ZeroPassword) aimed at desktops, legacy and on-premises apps, remote access and hybrid identity.",
    primaryCategoryIds: ["workforce-identity"],
    adjacentCategoryIds: [],
    identityScopes: ["human"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "The vendor's comparison table against generic passwordless MFA is vendor-authored and not recorded as fact.",
    ],
  },
  {
    id: "secfense",
    slug: "secfense",
    name: "Secfense",
    formerNames: [],
    website: "https://secfense.com/",
    positioning:
      "Secfense sells an on-premises User Access Security Broker that adds passkeys and phishing-resistant MFA to existing applications without code changes, and Ghost, which hides VPN and access gateways from unverified traffic.",
    primaryCategoryIds: ["workforce-identity"],
    adjacentCategoryIds: ["ciam"],
    identityScopes: ["human"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "The homepage now leads with Ghost (pre-authentication gateway hiding), which is a network-access control rather than identity; category placement of Ghost is not settled here.",
    ],
  },
];

export const workforceCandidateProducts: Product[] = [
  {
    id: "onelogin",
    slug: "onelogin",
    vendorId: "one-identity",
    name: "OneLogin",
    positioning:
      "Workforce single sign-on, adaptive MFA and identity lifecycle management, with separate customer identity and B2B identity offerings.",
    primaryCategoryIds: ["workforce-identity"],
    adjacentCategoryIds: ["ciam"],
    deployment: ["saas"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote:
      "Homepage lists per-user monthly workforce tiers; pricing is volatile and not recorded.",
    officialUrl: "https://www.onelogin.com/",
    useCaseIds: [],
  },
  {
    id: "miniorange-iam",
    slug: "miniorange-iam",
    vendorId: "miniorange",
    name: "miniOrange Identity Security",
    positioning:
      "SSO, MFA, user lifecycle management, PAM, IGA and ITDR products, plus SSO plugins across major application marketplaces.",
    primaryCategoryIds: ["workforce-identity"],
    adjacentCategoryIds: ["pam", "iga"],
    deployment: ["unknown"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote: "Deployment options per product were not checked.",
    officialUrl: "https://www.miniorange.com/",
    useCaseIds: [],
  },
  {
    id: "sdo-zeropassword",
    slug: "sdo-zeropassword",
    vendorId: "secret-double-octopus",
    name: "Secret Double Octopus ZeroPassword",
    positioning:
      "Removes user-managed passwords across Windows and macOS desktops, legacy and on-premises apps, remote access, shared accounts and hybrid identity.",
    primaryCategoryIds: ["workforce-identity"],
    adjacentCategoryIds: [],
    deployment: ["unknown"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote: "Deployment model not checked.",
    officialUrl: "https://doubleoctopus.com/",
    useCaseIds: [],
  },
  {
    id: "secfense-uasb",
    slug: "secfense-uasb",
    vendorId: "secfense",
    name: "Secfense User Access Security Broker",
    positioning:
      "On-premises broker that adds passkeys and phishing-resistant MFA to existing applications and VPNs without application code changes.",
    primaryCategoryIds: ["workforce-identity"],
    adjacentCategoryIds: ["ciam"],
    deployment: ["self_hosted"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote:
      "Vendor describes on-premises operation; user groups include employees, agents, partners and customers.",
    officialUrl: "https://secfense.com/identity",
    useCaseIds: [],
  },
];

type SourceSeed = {
  id: string;
  title: string;
  url: string;
  publisher: string;
  excerpt: string;
};
const seeds: SourceSeed[] = [
  {
    id: "src-wfc-onelogin",
    title: "OneLogin — homepage",
    url: "https://www.onelogin.com/",
    publisher: "One Identity (OneLogin)",
    excerpt:
      "SSO, MFA and identity lifecycle management for workforce, customers and partners; workforce pricing tiers; footer © 2026 One Identity LLC.",
  },
  {
    id: "src-wfc-miniorange",
    title: "miniOrange — homepage",
    url: "https://www.miniorange.com/",
    publisher: "miniOrange",
    excerpt:
      "Identity security products including IAM, PAM, IGA and ITDR; unified endpoint management; marketplace SSO plugins; privacy and AI security offerings.",
  },
  {
    id: "src-wfc-sdo",
    title: "Secret Double Octopus — homepage",
    url: "https://doubleoctopus.com/",
    publisher: "Secret Double Octopus",
    excerpt:
      "ZeroPassword eliminates user-managed passwords across Windows and macOS, legacy and on-prem applications, remote access, shared accounts and hybrid identity.",
  },
  {
    id: "src-wfc-secfense",
    title: "Secfense — Identity Protection",
    url: "https://secfense.com/identity",
    publisher: "Secfense",
    excerpt:
      "Secfense UASB adds phishing-resistant authentication and passkeys to applications without changing application code, operating on-premises.",
  },
];

export const workforceCandidateSources: Source[] = seeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  url: seed.url,
  canonicalUrl: seed.url,
  publisher: seed.publisher,
  sourceType: "vendor_marketing",
  publishedAt: null,
  retrievedAt: CHECKED,
  volatility: "fast",
  excerpt: seed.excerpt,
}));

type ClaimSeed = {
  subjectId: string;
  sourceId: string;
  statement: string;
  notes: string;
};
const claimSeeds: ClaimSeed[] = [
  {
    subjectId: "onelogin",
    sourceId: "src-wfc-onelogin",
    statement:
      "OneLogin says it provides workforce SSO, adaptive MFA and identity lifecycle management, with separate customer identity and B2B identity offerings.",
    notes:
      "Vendor homepage. Helpdesk and onboarding percentages on the page are vendor claims and are not recorded.",
  },
  {
    subjectId: "miniorange-iam",
    sourceId: "src-wfc-miniorange",
    statement:
      "miniOrange says it sells identity security products including SSO, MFA, PAM, IGA and ITDR, plus SSO plugins for platforms such as Atlassian, WordPress and Drupal.",
    notes:
      "Vendor homepage. Customer counts and logos are vendor claims and are not recorded.",
  },
  {
    subjectId: "sdo-zeropassword",
    sourceId: "src-wfc-sdo",
    statement:
      "Secret Double Octopus says ZeroPassword removes user-managed passwords across desktops, legacy and on-premises apps, remote access and hybrid identity.",
    notes: "Vendor homepage. Its comparison table is vendor-authored.",
  },
  {
    subjectId: "secfense-uasb",
    sourceId: "src-wfc-secfense",
    statement:
      "Secfense says its User Access Security Broker adds passkeys and phishing-resistant MFA to existing applications without code changes, running on-premises.",
    notes:
      "Vendor product page. Case-study figures are vendor claims and are not recorded.",
  },
];

const sourceById = Object.fromEntries(
  workforceCandidateSources.map((s) => [s.id, s]),
);

export const workforceCandidateClaims: Claim[] = claimSeeds.map((seed) => ({
  id: `claim-wfc-${seed.subjectId}`,
  statement: seed.statement,
  subjectType: "product",
  subjectId: seed.subjectId,
  capabilityId: null,
  polarity: "asserts",
  sourceId: seed.sourceId,
  sourceUrl: sourceById[seed.sourceId].url,
  sourceType: sourceById[seed.sourceId].sourceType,
  publishedAt: null,
  observedAt: CHECKED,
  effectiveFrom: null,
  effectiveTo: null,
  confidence: "medium",
  verificationStatus: "vendor_published",
  lastCheckedAt: CHECKED,
  conflictsWith: [],
  notes: `${seed.notes} See docs/market-research/descope-named-ciam-alternatives-2026-12.md.`,
}));
