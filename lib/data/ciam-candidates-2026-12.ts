import type { Claim, Product, Source, Vendor } from "../schema";

// CIAM research candidates found from Descope-named alternatives and directory lists (2026-12-04).
// Each vendor's own page was inspected; one publisher-reported claim each. Research candidates only.
// Being named on a comparison page or directory is not proof of direct competition or parity.
// See docs/market-research/descope-named-ciam-alternatives-2026-12.md.

const CHECKED = "2026-12-04";

export const ciamCandidateVendors: Vendor[] = [
  {
    id: "keycloak",
    slug: "keycloak",
    name: "Keycloak",
    formerNames: [],
    website: "https://www.keycloak.org/",
    positioning:
      "Keycloak is an open-source identity and access management project, a Cloud Native Computing Foundation incubation project, used for single sign-on and identity brokering.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: ["workforce-identity"],
    identityScopes: ["human"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Self-hosted operating cost, upgrade effort and commercial support options are not assessed here.",
      "Which customer-identity features (consent, progressive profiling, B2B tenancy) need extensions?",
    ],
  },
  {
    id: "loginradius",
    slug: "loginradius",
    name: "LoginRadius",
    formerNames: [],
    website: "https://www.loginradius.com/",
    positioning:
      "LoginRadius sells a customer identity and access management (CIAM) identity-as-a-service platform for mid-market and growth-stage companies.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: [],
    identityScopes: ["human"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Scale and uptime figures are vendor-reported; named customers were not shown on the homepage.",
    ],
  },
  {
    id: "logto",
    slug: "logto",
    name: "Logto",
    formerNames: [],
    website: "https://logto.io/",
    positioning:
      "Logto is open-source authentication infrastructure for multi-tenant SaaS and AI agents, available as Logto Cloud or self-hosted.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: ["agent-identity"],
    identityScopes: ["human", "agent"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "How mature are the MCP and AI agent authorization features compared with core login?",
    ],
  },
  {
    id: "corbado",
    slug: "corbado",
    name: "Corbado",
    formerNames: [],
    website: "https://www.corbado.com/",
    positioning:
      "Corbado sells managed passkeys and authentication observability for large CIAM teams, working alongside an existing identity provider.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: [],
    identityScopes: ["human"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "Corbado layers on an existing identity provider; it is a complement to a CIAM platform, not a replacement.",
    ],
  },
  {
    id: "ssojet",
    slug: "ssojet",
    name: "SSOJet",
    formerNames: [],
    website: "https://ssojet.com/",
    positioning:
      "SSOJet sells enterprise single sign-on (SAML and OIDC) and SCIM directory sync for B2B SaaS teams adding SSO to an existing auth system.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: ["workforce-identity"],
    identityScopes: ["human"],
    verificationStatus: "research_candidate",
    openQuestions: [
      "SSOJet publishes CIAM vendor comparisons; treat its comparisons of others as competitor-authored.",
    ],
  },
];

export const ciamCandidateProducts: Product[] = [
  {
    id: "keycloak-iam",
    slug: "keycloak-iam",
    vendorId: "keycloak",
    name: "Keycloak",
    positioning:
      "Open-source single sign-on, identity brokering and social login through OpenID Connect or SAML 2.0, with LDAP and Active Directory user federation.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: ["workforce-identity"],
    deployment: ["open_source", "self_hosted"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote:
      "Open source; commercial support options not verified here.",
    officialUrl: "https://www.keycloak.org/",
    useCaseIds: [],
  },
  {
    id: "akamai-identity-cloud",
    slug: "akamai-identity-cloud",
    vendorId: "akamai",
    name: "Akamai Identity Cloud",
    positioning:
      "Akamai's customer identity (CIAM) service, formerly Janrain. Akamai says existing customers must migrate to another CIAM provider by December 31, 2027.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: [],
    deployment: ["saas"],
    identityScopes: ["human"],
    availability: "limited",
    availabilityNote:
      "End of Sale March 7, 2024; end-of-life announced October 31, 2024; all services transition to other CIAM providers by December 31, 2027 (Akamai product-status page).",
    officialUrl:
      "https://techdocs.akamai.com/identity-cloud/docs/product-status",
    useCaseIds: [],
  },
  {
    id: "loginradius-ciam",
    slug: "loginradius-ciam",
    vendorId: "loginradius",
    name: "LoginRadius CIAM",
    positioning:
      "Customer identity platform with passwords, OTPs, social login, SSO, passkeys, adaptive MFA and authorization.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: [],
    deployment: ["saas"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote: "Editions and pricing not verified here.",
    officialUrl: "https://www.loginradius.com/",
    useCaseIds: [],
  },
  {
    id: "logto-auth",
    slug: "logto-auth",
    vendorId: "logto",
    name: "Logto",
    positioning:
      "Consumer and enterprise sign-in built on OIDC, OAuth 2.1 and SAML, with multi-tenancy, RBAC and MCP auth for AI agents.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: ["agent-identity"],
    deployment: ["saas", "open_source", "self_hosted"],
    identityScopes: ["human", "agent"],
    availability: "generally_available",
    availabilityNote: "Logto Cloud and self-hosted open source.",
    officialUrl: "https://logto.io/",
    useCaseIds: [],
  },
  {
    id: "corbado-passkeys",
    slug: "corbado-passkeys",
    vendorId: "corbado",
    name: "Corbado Connect and Observe",
    positioning:
      "Managed passkeys (Connect) and authentication observability (Observe) added to an existing identity provider.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: [],
    deployment: ["saas"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote: "Deployment and pricing not verified here.",
    officialUrl: "https://www.corbado.com/",
    useCaseIds: [],
  },
  {
    id: "firebase-authentication",
    slug: "firebase-authentication",
    vendorId: "google",
    name: "Firebase Authentication (with Identity Platform)",
    positioning:
      "Developer sign-in with SDKs and ready-made UI; upgrading to Identity Platform adds MFA, blocking functions, audit logging, SAML, generic OIDC and multi-tenancy.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: [],
    deployment: ["saas"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote:
      "Feature split between Firebase Authentication and Identity Platform per Google's docs.",
    officialUrl: "https://firebase.google.com/docs/auth",
    useCaseIds: [],
  },
  {
    id: "ssojet-sso",
    slug: "ssojet-sso",
    vendorId: "ssojet",
    name: "SSOJet",
    positioning:
      "Enterprise SSO (SAML 2.0, OIDC), SCIM directory sync, audit logs, MFA and passkeys for B2B SaaS.",
    primaryCategoryIds: ["ciam"],
    adjacentCategoryIds: ["workforce-identity"],
    deployment: ["saas"],
    identityScopes: ["human"],
    availability: "generally_available",
    availabilityNote:
      "Vendor lists a free plan and paid Business tier; pricing is volatile.",
    officialUrl: "https://ssojet.com/",
    useCaseIds: [],
  },
];

type SourceSeed = {
  id: string;
  title: string;
  url: string;
  publisher: string;
  sourceType: Source["sourceType"];
  excerpt: string;
};
const seeds: SourceSeed[] = [
  {
    id: "src-ciamc-keycloak",
    title: "Keycloak — homepage",
    url: "https://www.keycloak.org/",
    publisher: "Keycloak (CNCF)",
    sourceType: "official_docs",
    excerpt:
      "Open source identity and access management; a CNCF incubation project. Single sign-on, identity brokering and social login via OIDC or SAML 2.0, and LDAP/Active Directory user federation.",
  },
  {
    id: "src-ciamc-akamai-eol",
    title: "Akamai TechDocs — Identity Cloud End of Life & FAQ",
    url: "https://techdocs.akamai.com/identity-cloud/docs/product-status",
    publisher: "Akamai",
    sourceType: "official_docs",
    excerpt:
      "End of Sale March 7, 2024; end-of-life plans announced October 31, 2024; Social Login Dashboard decommissioned March 31, 2026; all customers must migrate to an alternative CIAM solution by December 31, 2027.",
  },
  {
    id: "src-ciamc-loginradius",
    title: "LoginRadius — homepage",
    url: "https://www.loginradius.com/",
    publisher: "LoginRadius",
    sourceType: "vendor_marketing",
    excerpt:
      "CIAM identity-as-a-service for mid-market and growth-stage enterprises: passwords, OTPs, social login, SSO, passkeys, adaptive MFA and authorization.",
  },
  {
    id: "src-ciamc-logto",
    title: "Logto — homepage",
    url: "https://logto.io/",
    publisher: "Logto",
    sourceType: "vendor_marketing",
    excerpt:
      "Open-source auth for multi-tenant SaaS and AI agents, on Logto Cloud or self-hosted; OIDC, OAuth 2.1, SAML, multi-tenancy, RBAC and MCP auth.",
  },
  {
    id: "src-ciamc-corbado",
    title: "Corbado — homepage",
    url: "https://www.corbado.com/",
    publisher: "Corbado",
    sourceType: "vendor_marketing",
    excerpt:
      "Passkey intelligence platform for large CIAM teams: Corbado Connect (managed passkeys) and Corbado Observe (authentication observability), without replacing the existing identity provider.",
  },
  {
    id: "src-ciamc-firebase-auth",
    title: "Firebase — Authentication documentation",
    url: "https://firebase.google.com/docs/auth",
    publisher: "Google (Firebase)",
    sourceType: "official_docs",
    excerpt:
      "Backend services, SDKs and UI libraries for sign-in with email/password, phone and federated providers; Identity Platform upgrade adds MFA, blocking functions, audit logging, SAML, generic OIDC and multi-tenancy.",
  },
  {
    id: "src-ciamc-ssojet",
    title: "SSOJet — homepage",
    url: "https://ssojet.com/",
    publisher: "SSOJet",
    sourceType: "vendor_marketing",
    excerpt:
      "Enterprise SSO for B2B SaaS: SAML 2.0 and OIDC, SCIM directory sync, audit logs, MFA and passkeys, for teams adding SSO to an existing auth system.",
  },
];

export const ciamCandidateSources: Source[] = seeds.map((seed) => ({
  id: seed.id,
  title: seed.title,
  url: seed.url,
  canonicalUrl: seed.url,
  publisher: seed.publisher,
  sourceType: seed.sourceType,
  publishedAt: null,
  retrievedAt: CHECKED,
  volatility: "fast",
  excerpt: seed.excerpt,
}));

type ClaimSeed = {
  subjectId: string;
  sourceId: string;
  statement: string;
  confidence: Claim["confidence"];
  status: Claim["verificationStatus"];
  notes: string;
};
const claimSeeds: ClaimSeed[] = [
  {
    subjectId: "keycloak-iam",
    sourceId: "src-ciamc-keycloak",
    statement:
      "Keycloak describes itself as open-source identity and access management offering single sign-on, identity brokering and social login via OpenID Connect or SAML 2.0, and LDAP or Active Directory user federation.",
    confidence: "high",
    status: "vendor_published",
    notes:
      "Project homepage. Descope names Keycloak on a competitor-authored comparison page; not proof of direct competition.",
  },
  {
    subjectId: "akamai-identity-cloud",
    sourceId: "src-ciamc-akamai-eol",
    statement:
      "Akamai says Identity Cloud went to End of Sale on March 7, 2024 and that all existing customers must migrate to an alternative CIAM solution by December 31, 2027.",
    confidence: "high",
    status: "vendor_published",
    notes:
      "Akamai's own product-status page. The installed base is a migration opportunity for CIAM vendors.",
  },
  {
    subjectId: "loginradius-ciam",
    sourceId: "src-ciamc-loginradius",
    statement:
      "LoginRadius says it sells CIAM as an identity-as-a-service platform with passwords, OTPs, social login, SSO, passkeys, adaptive MFA and authorization.",
    confidence: "medium",
    status: "vendor_published",
    notes:
      "Vendor homepage. Scale and uptime figures on the page are vendor claims and are not recorded.",
  },
  {
    subjectId: "logto-auth",
    sourceId: "src-ciamc-logto",
    statement:
      "Logto says it is open-source authentication for multi-tenant SaaS and AI agents, on Logto Cloud or self-hosted, with OIDC, OAuth 2.1, SAML, multi-tenancy, RBAC and MCP auth.",
    confidence: "medium",
    status: "vendor_published",
    notes:
      "Vendor homepage. Found via SSOJet's competitor-authored comparisons.",
  },
  {
    subjectId: "corbado-passkeys",
    sourceId: "src-ciamc-corbado",
    statement:
      "Corbado says it provides managed passkeys and authentication observability for large CIAM teams without replacing the existing identity provider.",
    confidence: "medium",
    status: "vendor_published",
    notes:
      "Vendor homepage. Complements a CIAM platform; usage figures on the page are vendor claims and are not recorded.",
  },
  {
    subjectId: "firebase-authentication",
    sourceId: "src-ciamc-firebase-auth",
    statement:
      "Google's Firebase docs say Firebase Authentication provides sign-in SDKs and UI, and that upgrading to Identity Platform adds MFA, blocking functions, audit logging, SAML, generic OIDC and multi-tenancy.",
    confidence: "high",
    status: "vendor_published",
    notes: "Official documentation.",
  },
  {
    subjectId: "ssojet-sso",
    sourceId: "src-ciamc-ssojet",
    statement:
      "SSOJet says it sells enterprise SSO for B2B SaaS with SAML 2.0 and OIDC, SCIM directory sync, audit logs, MFA and passkeys.",
    confidence: "medium",
    status: "vendor_published",
    notes:
      "Vendor homepage. SSOJet also publishes CIAM vendor comparisons; treat those as competitor-authored.",
  },
];

const sourceById = Object.fromEntries(
  ciamCandidateSources.map((source) => [source.id, source]),
);

export const ciamCandidateClaims: Claim[] = claimSeeds.map((seed) => ({
  id: `claim-ciamc-${seed.subjectId}`,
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
  confidence: seed.confidence,
  verificationStatus: seed.status,
  lastCheckedAt: CHECKED,
  conflictsWith: [],
  notes: `${seed.notes} See docs/market-research/descope-named-ciam-alternatives-2026-12.md.`,
}));
