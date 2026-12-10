---
id: "ciam"
type: "category"
name: "Customer identity (CIAM)"
layer: "core"
vendors: 29
---

# Customer identity (CIAM)

Authentication and account experience for customers, partners, or developers using your product. This is a different buyer and budget from workforce identity, which covers employee sign-in to company systems.

**Buyer question:** How do customers or developers sign up, sign in, and consent without becoming an employee identity?

**Usual owner:** Product, developer-experience, or a dedicated CIAM owner.

**Budget source:** Product engineering or digital, not the IGA program.

## Owning seats

- Identity security lead (`identity-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Ping Identity: Workforce and customer identity vendor owned by Thoma Bravo, which combined ForgeRock into Ping in August 2023. For customer identity Ping offers PingOne for Customers and PingOne Advanced Identity Cloud, which Ping deploys as dedicated-tenant SaaS. Not assumed to be an IGA or NHI governance suite in this seed.
- WorkOS: WorkOS helps application teams offer enterprise sign-in and keep user and group memberships in sync with a customer’s directory.
- Clerk: Clerk helps application teams manage customer sign-in and membership in business customer organizations.
- Descope: Descope helps product and engineering teams manage how customers and partners sign in to their applications. Its Agentic Identity Hub also lets a customer's identity provider govern which agents can access an application on a user's behalf.
- Stytch: Stytch, acquired by Twilio in November 2025, provides authentication for customer applications. Its B2B offering organizes users into customer workspaces.
- Frontegg: Frontegg gives B2B software teams a customer identity service with a portal where tenant administrators can manage their own SSO setup.
- Ory: API-first, open-source-rooted identity and access management for customers, business customers and AI agents: Customer Identity (CIAM), B2B Identity, and AI Agent Identity, deployable as open source, a supported enterprise build (OEL) or the managed Ory Network.
- Keycloak: Keycloak is an open-source identity and access management project, a Cloud Native Computing Foundation incubation project, used for single sign-on and identity brokering.
- LoginRadius: LoginRadius sells a customer identity and access management (CIAM) identity-as-a-service platform for mid-market and growth-stage companies.
- Logto: Logto is open-source authentication infrastructure for multi-tenant SaaS and AI agents, available as Logto Cloud or self-hosted.
- Corbado: Corbado sells managed passkeys and authentication observability for large CIAM teams, working alongside an existing identity provider.
- SSOJet: SSOJet sells enterprise single sign-on (SAML and OIDC) and SCIM directory sync for B2B SaaS teams adding SSO to an existing auth system.
- Transmit Security: Sells Mosaic, a platform that combines identity management, fraud prevention and identity verification across customer, business and workforce contexts. Teams design journeys with drag-and-drop tools and natural-language prompts.
- Strivacity: Herndon, Virginia CIAM vendor that puts customer, partner and AI agent identity in one product, with orchestration, bot and fraud detection, consent and data residency. Sells dedicated single-instance SaaS rather than shared infrastructure.
- Choreo Labs: Open-source company, renamed from WSO2 on 17 November 2026. Sells identity as open-source WSO2 Identity Server and as Asgardeo, offered as multitenant or private SaaS, for B2C and B2B customer identity. Its newer agent identity product is Choreo Agent ID.
- Widas: German company (cidaas by Widas ID GmbH, Wimsheim; part of the Widas Group) that makes the cidaas CIAM platform, which it says is made and hosted in Germany. Analyst reports list it under the company name Widas rather than the product name.
- Monokee: Padova, Italy company with a converged identity platform combining access management, identity governance and visual journey orchestration for workforce and customer identities. Journeys are drawn on a canvas rather than coded.
- Kinde: Auth and user-management platform for SaaS apps, built around organizations for B2B customers, with a self-serve portal where customers manage their own account settings.
- Scalekit: Auth for B2B apps, focused on enterprise SSO and SCIM directory sync per customer organization, with an admin portal customers' IT admins use to set up their own connections.
- FusionAuth: Customer identity platform that runs as a single-tenant instance per customer, with tenants that isolate users, applications and configuration inside that instance.
- ZITADEL: Identity platform built around an instance that holds many organizations. Identity providers can be set for the whole instance or for one organization.

## Vendors (adjacent)

- Okta
- Amazon Web Services
- SlashID
- Thales
- AuthZed
- Permit.io
- miniOrange
- Secfense

## What buyers do instead

- Homegrown login and user store. Good enough when: An early product with one sign-in flow and a small user base. Breaks when: Social login, B2B tenants, MFA, fraud, or regional data rules pile onto the team. — hypothesis
- Open-source auth library or self-hosted identity server. Good enough when: A strong platform team that wants control and can run it. Breaks when: Uptime, upgrades, and compliance evidence for the identity service become a full-time job. — hypothesis

## Objections

- "It will add friction to sign-up and sign-in." — sourced

## Triggers

- New customer-facing product
- Auth0 or homegrown auth replacement
- Partner portal
- An enterprise prospect asks for SSO, SCIM provisioning or audit logs before signing.
- Account takeover or sign-up fraud against customers rises sharply.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
