# CIAM alternatives named by Descope and third-party directories (Dec 2026)

**Status:** research candidates. Retrieved 2026-12-04.

**Typed records:** `lib/data/ciam-candidates-2026-12.ts` adds 7 products with one publisher-reported claim each, after each vendor's own page was inspected. That's 5 new vendors plus products under the existing `akamai` and `google` vendors. All are `research_candidate` or `vendor_published`.

**Zoom-level placement:** Identity → `ciam` (customer identity and access management). This is a list of vendors to inspect, not a competitor matrix. A vendor appearing on Descope's comparison pages or in a directory is **not** proof of direct competition or feature parity.

## What Descope says it sells

Descope's homepage describes a customer and agentic identity (CIAM) platform. Its parts:

- **Flows:** drag-and-drop builder for signup, login, MFA, SSO and step-up.
- **User management:** fine-grained authorization (RBAC, ReBAC, ABAC).
- **Adaptive security:** adaptive MFA and bot/account-takeover protection.
- **Developer tools:** SDKs and a REST API.

Use cases it lists: B2C and B2B CIAM, account takeover prevention, identity orchestration, federation, partner IAM, and agentic identity for AI agents and MCP servers.

## Alternatives Descope names (competitor-authored comparison pages)

Each row is Descope's own "Descope vs X" page, so it's **competitor-authored** and the claims are Descope's view.

| Vendor                                   | Descope page                                             | In Stack Atlas `main`?                          | Note                                                                                                                                                                                                     |
| ---------------------------------------- | -------------------------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Auth0 (Okta)                             | https://www.descope.com/descope-vs-auth0                 | Yes (`ciam-profiles`, `ciam-sso`)               | —                                                                                                                                                                                                        |
| Ping Identity                            | https://www.descope.com/descope-vs-ping                  | Yes (PingOne CIAM in #341)                      | —                                                                                                                                                                                                        |
| Okta Customer Identity                   | https://www.descope.com/descope-vs-okta-cis              | Yes (in #341)                                   | —                                                                                                                                                                                                        |
| Amazon Cognito                           | https://www.descope.com/descope-vs-amazon-cognito        | Yes                                             | —                                                                                                                                                                                                        |
| Keycloak                                 | https://www.descope.com/descope-vs-keycloak              | **No**                                          | Open source. Descope argues it's free to license but costly to self-host and upgrade.                                                                                                                    |
| Stytch                                   | https://www.descope.com/descope-vs-stytch                | Yes                                             | —                                                                                                                                                                                                        |
| WorkOS                                   | https://www.descope.com/descope-vs-workos                | Yes (more in draft #348)                        | —                                                                                                                                                                                                        |
| Frontegg                                 | https://www.descope.com/descope-vs-frontegg              | Yes                                             | —                                                                                                                                                                                                        |
| Akamai Identity Cloud (formerly Janrain) | https://www.descope.com/descope-vs-akamai-identity-cloud | **No** (Akamai is listed only for web security) | **Confirmed on Akamai's own product-status page:** End of Sale 2024-03-07; end-of-life announced 2024-10-31; Social Login Dashboard decommissioned 2026-03-31; all customers must migrate by 2027-12-31. |

## Alternatives listed by third-party directories

These are directory listings, not evidence of competition. Several are workforce IAM or MFA products rather than CIAM.

| Source                                      | Vendors listed                                                                                   | Type                                    |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------- |
| G2 (Descope alternatives and compare pages) | Auth0, Frontegg, FusionAuth, Kinde, Stytch                                                       | Review directory                        |
| CB Insights                                 | Secret Double Octopus, Secfense, OneLogin, Transmit Security, LoginRadius                        | Data provider listing                   |
| SSOJet comparison pages                     | Logto, Kinde, Corbado, Firebase Authentication (Google Identity Platform), Frontegg, Melody Auth | Competitor-authored (SSOJet sells CIAM) |
| Capterra                                    | Okta, Auth0, Cisco Duo, miniOrange, OneLogin, Ping Identity                                      | Review directory                        |

## Candidates added to the CIAM research

Not in Stack Atlas `main` before this change. Kinde, FusionAuth and Transmit Security are already added in open PR #341.

| Vendor                                      | Why it's a CIAM candidate                                                                                         | Named by    | Record                                                             |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------- | ------------------------------------------------------------------ |
| Keycloak                                    | Open-source identity and access management (CNCF incubation project) for SSO, identity brokering and social login | Descope     | `keycloak-iam` (open source, self-hosted)                          |
| Akamai Identity Cloud                       | Legacy enterprise CIAM (formerly Janrain), end of life 2027-12-31; the installed base must migrate                | Descope     | `akamai-identity-cloud` (availability: limited; dates from Akamai) |
| LoginRadius                                 | CIAM identity-as-a-service for mid-market and growth-stage companies                                              | CB Insights | `loginradius-ciam`                                                 |
| Logto                                       | Open-source auth for multi-tenant SaaS and AI agents, cloud or self-hosted                                        | SSOJet      | `logto-auth`                                                       |
| Corbado                                     | Managed passkeys and auth observability on top of an existing IdP (a complement, not a replacement)               | SSOJet      | `corbado-passkeys`                                                 |
| Firebase Authentication / Identity Platform | Google's developer sign-in; Identity Platform adds MFA, SAML, OIDC and multi-tenancy                              | SSOJet      | `firebase-authentication` (under `google`)                         |
| SSOJet                                      | Enterprise SSO and SCIM for B2B SaaS (also publishes the comparisons above)                                       | Self        | `ssojet-sso`                                                       |

**Placed under workforce identity instead of `ciam`:** these read as workforce SSO, MFA or passwordless products. Each vendor's own page was checked on 2026-12-04; one vendor-published claim each, research candidates only (`lib/data/workforce-identity-candidates-2026-12.ts`).

| Product               | Record                                       | Note                                                                                                                    |
| --------------------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| OneLogin              | `onelogin` (vendor `one-identity`)           | onelogin.com footer shows One Identity LLC; also lists customer and B2B identity offerings                              |
| Cisco Duo             | existing `cisco-duo-passwordless`            | Already recorded in `workforce-guide.ts`; not duplicated                                                                |
| miniOrange            | `miniorange` / `miniorange-iam`              | Very broad portfolio (SSO, MFA, PAM, IGA, endpoint, DLP, privacy); core vs plugin not assessed                          |
| Secret Double Octopus | `secret-double-octopus` / `sdo-zeropassword` | Workforce passwordless for desktops, legacy and on-prem apps                                                            |
| Secfense              | `secfense` / `secfense-uasb`                 | On-prem broker adding passkeys and MFA without code changes; homepage now leads with Ghost (gateway hiding), not placed |

## Sources

- Akamai Identity Cloud End of Life & FAQ: https://techdocs.akamai.com/identity-cloud/docs/product-status
- Vendor pages inspected: keycloak.org, loginradius.com, logto.io, corbado.com, firebase.google.com/docs/auth, ssojet.com

- Descope homepage: https://www.descope.com/ (inspected 2026-12-04)
- Descope comparison pages listed in the first table (two inspected in full: Keycloak and Akamai Identity Cloud)
- G2: https://www.g2.com/products/descope/competitors/alternatives/mid-market
- CB Insights: https://www.cbinsights.com/company/descope/alternatives-competitors
- SSOJet: https://ssojet.com/ciam-vendors/comparison/descope-vs-logto, https://ssojet.com/ciam-vendors/comparison/descope-vs-corbado
- Capterra: https://www.capterra.com/p/10012141/Descope/alternatives/
