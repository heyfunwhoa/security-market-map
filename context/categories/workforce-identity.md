---
id: "workforce-identity"
type: "category"
name: "Workforce identity"
layer: "core"
vendors: 30
---

# Workforce identity

The directory, identity provider, single sign-on, MFA or passwordless, and provisioning path employees and contractors use to get into company systems. Customer and partner sign-in to your own product is customer identity (CIAM), a different buyer and budget.

**Buyer question:** How does a person prove who they are, and how does that account get created and removed?

**Usual owner:** Identity architect or workforce IAM owner, often with IT operations.

**Budget source:** Workforce IAM or IT infrastructure, sometimes bundled with a Microsoft or Okta agreement.

## Owning seats

- Security architect (`security-architect`)
- Identity security lead (`identity-security`)
- IGA program owner (`iga-owner`)
- SaaS security (`saas-security`)

## Who vendors sell to

From 4 vendors' own pages, mapped to seats editorially. Vendor audience, not proof of who buys.

- IT operations / systems administrator (`it-operations`): 4 of 4 vendors
- Identity security lead (`identity-security`): 3 of 4 vendors
- Security architect (`security-architect`): 1 of 4 vendors

## Vendors (primary)

- Microsoft: Entra ID is the workforce directory for many accounts. ID Governance, PIM, Workload ID, and Agent ID are separate documented capabilities. Do not treat a single Entra logo as IGA, PAM, NHI, and agent authorization at once. Microsoft documents Purview DSPM for discovering, protecting and investigating sensitive-data risks; some non-Microsoft coverage depends on partner integrations. Vendor-reported DSPM scope reviewed 2026-10-13. Completed the Protect AI acquisition; Guardian model scanning is sold under Prisma AIRS (reviewed 2026-11-09).
- Okta: Workforce identity provider with an identity governance offer. Okta sells customer identity two ways: the developer-focused Auth0 Platform and Okta Customer Identity, which Okta builds on the same platform as its workforce product. This seed does not assert Okta Identity Governance feature parity with C1, Opal, SailPoint, or Entra ID Governance.
- IBM: IBM Verify is a workforce identity stack. IBM closed the HashiCorp acquisition in February 2025. Keep Vault as a separate product and a separate evaluation from Verify.
- ManageEngine: Mid-market Active Directory administration and privileged access products. Confirm which SKU is installed before comparing it to an enterprise IGA suite.
- Ping Identity: Workforce and customer identity vendor owned by Thoma Bravo, which combined ForgeRock into Ping in August 2023. For customer identity Ping offers PingOne for Customers and PingOne Advanced Identity Cloud, which Ping deploys as dedicated-tenant SaaS. Not assumed to be an IGA or NHI governance suite in this seed.
- Cisco: Cisco provides Duo for workforce authentication and Secure Endpoint for endpoint investigation.
- miniOrange: miniOrange sells a broad identity and security portfolio (SSO, MFA, PAM, IGA, lifecycle management, endpoint management, DLP and privacy services) plus SSO plugins for platforms such as Atlassian, WordPress and Drupal.
- Secret Double Octopus: Secret Double Octopus sells workforce passwordless authentication (ZeroPassword) aimed at desktops, legacy and on-premises apps, remote access and hybrid identity.
- Secfense: Secfense sells an on-premises User Access Security Broker that adds passkeys and phishing-resistant MFA to existing applications without code changes, and Ghost, which hides VPN and access gateways from unverified traffic.
- Monokee: Padova, Italy company with a converged identity platform combining access management, identity governance and visual journey orchestration for workforce and customer identities. Journeys are drawn on a canvas rather than coded.

## Vendors (adjacent)

- One Identity
- Lumos
- Oracle
- WorkOS
- CrowdStrike
- Silverfort
- Semperis
- Zscaler
- Island
- Persona
- Strata Identity
- NewCore
- JumpCloud
- Iru
- ObserveID
- Ory
- Pomerium
- Keycloak
- SSOJet
- Choreo Labs

## What buyers do instead

- Directory plus per-app local accounts. Good enough when: A handful of SaaS apps and one office directory. Breaks when: Dozens of apps, contractors, and MFA or offboarding gaps an auditor or insurer asks about. — hypothesis
- Identity features bundled in the productivity suite. Good enough when: Most apps already sign in through the suite and policies are simple. Breaks when: Conditional access, non-suite apps, or lifecycle automation become requirements. — hypothesis

## Objections

- "HR data isn't clean enough to drive access." — hypothesis
- "Stronger caller checks will slow every ticket." — hypothesis

## Triggers

- IdP consolidation
- MFA or phishing-resistant rollout
- HR-to-directory provisioning gaps
- A caller impersonating an employee gets, or nearly gets, a password or MFA reset from the help desk.

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
