import type { Product, Vendor } from "../schema";

// B2B SaaS auth vendors added 2026-12-01 as Descope alternatives for one buyer decision: a SaaS
// app letting each business customer set up its own enterprise SSO. Comparison rows and their
// sources live in ciam-sso.ts. Positioning here is limited to what the cited docs pages show;
// funding, headquarters and pricing were not checked.

const vendor = (v: Omit<Vendor, "formerNames" | "identityScopes" | "verificationStatus" | "adjacentCategoryIds" | "primaryCategoryIds">): Vendor => ({
  formerNames: [], identityScopes: ["human"], verificationStatus: "research_candidate", primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], ...v,
});
const product = (p: Omit<Product, "identityScopes" | "useCaseIds" | "availability" | "primaryCategoryIds" | "adjacentCategoryIds">): Product => ({
  identityScopes: ["human"], useCaseIds: ["uc-ciam"], availability: "generally_available", primaryCategoryIds: ["ciam"], adjacentCategoryIds: [], ...p,
});

export const ciamB2bVendors: Vendor[] = [
  vendor({
    id: "kinde", slug: "kinde", name: "Kinde", website: "https://kinde.com/",
    positioning: "Auth and user-management platform for SaaS apps, built around organizations for B2B customers, with a self-serve portal where customers manage their own account settings.",
    openQuestions: ["Funding, headquarters and plan pricing were not checked in this batch."],
  }),
  vendor({
    id: "scalekit", slug: "scalekit", name: "Scalekit", website: "https://www.scalekit.com/",
    positioning: "Auth for B2B apps, focused on enterprise SSO and SCIM directory sync per customer organization, with an admin portal customers' IT admins use to set up their own connections.",
    openQuestions: ["Funding, headquarters and pricing were not checked in this batch."],
  }),
  vendor({
    id: "fusionauth", slug: "fusionauth", name: "FusionAuth", website: "https://fusionauth.io/",
    positioning: "Customer identity platform that runs as a single-tenant instance per customer, with tenants that isolate users, applications and configuration inside that instance.",
    openQuestions: ["Hosting options and pricing were not checked on a loaded page."],
  }),
  vendor({
    id: "zitadel", slug: "zitadel", name: "ZITADEL", website: "https://zitadel.com/",
    positioning: "Identity platform built around an instance that holds many organizations. Identity providers can be set for the whole instance or for one organization.",
    openQuestions: ["License, hosting options and pricing were not checked on a loaded page."],
  }),
];

export const ciamB2bProducts: Product[] = [
  product({
    id: "kinde-auth", slug: "kinde-auth", vendorId: "kinde", name: "Kinde",
    positioning: "B2B customers get their own Kinde organization, with organization-level enterprise connections (SAML, Entra ID, Okta, Google Workspace) and an optional self-serve portal for SSO setup.",
    deployment: ["saas"],
    availabilityNote: "Customer self-serve SSO is on the Kinde Scale plan only.",
    officialUrl: "https://docs.kinde.com/authenticate/self-serve-sso/add-sso-self-serve/",
  }),
  product({
    id: "scalekit-auth", slug: "scalekit-auth", vendorId: "scalekit", name: "Scalekit",
    positioning: "Enterprise SSO and SCIM for B2B apps. Each customer organization's IT admin configures connections in an admin portal, shared as a link or embedded in the app.",
    deployment: ["saas"],
    availabilityNote: "Plan requirements for the admin portal were not checked.",
    officialUrl: "https://docs.scalekit.com/guides/admin-portal/",
  }),
  product({
    id: "fusionauth-platform", slug: "fusionauth-platform", vendorId: "fusionauth", name: "FusionAuth",
    positioning: "Customer identity with tenant-scoped identity providers. Its Tenant Manager app lets a customer's admins manage users and SSO for their own tenant only.",
    deployment: ["saas", "self_hosted"],
    availabilityNote: "Tenant Manager needs an Enterprise plan; its SSO view arrived in version 1.65.0. Hosting options were not checked on a loaded page.",
    officialUrl: "https://fusionauth.io/docs/lifecycle/manage-users/tenant-manager",
  }),
  product({
    id: "zitadel-platform", slug: "zitadel-platform", vendorId: "zitadel", name: "ZITADEL",
    positioning: "Multi-organization identity platform. External identity providers can be the instance default or connected to a single organization, which ZITADEL lists as a way to delegate IdP management.",
    deployment: ["saas", "self_hosted"],
    availabilityNote: "Hosting options and how to grant organization admins IdP rights were not confirmed on a loaded page.",
    officialUrl: "https://zitadel.com/docs/guides/integrate/identity-providers/introduction",
  }),
];
