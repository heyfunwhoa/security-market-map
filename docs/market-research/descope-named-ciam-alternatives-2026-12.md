# CIAM alternatives named by Descope and third-party directories (Dec 2026)

**Status:** research candidate. Retrieved 2026-12-04. No typed vendor records or claims are added here.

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

| Vendor                                   | Descope page                                             | In Stack Atlas `main`?                          | Note                                                                                                                                                               |
| ---------------------------------------- | -------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Auth0 (Okta)                             | https://www.descope.com/descope-vs-auth0                 | Yes (`ciam-profiles`, `ciam-sso`)               | —                                                                                                                                                                  |
| Ping Identity                            | https://www.descope.com/descope-vs-ping                  | Yes (PingOne CIAM in #341)                      | —                                                                                                                                                                  |
| Okta Customer Identity                   | https://www.descope.com/descope-vs-okta-cis              | Yes (in #341)                                   | —                                                                                                                                                                  |
| Amazon Cognito                           | https://www.descope.com/descope-vs-amazon-cognito        | Yes                                             | —                                                                                                                                                                  |
| Keycloak                                 | https://www.descope.com/descope-vs-keycloak              | **No**                                          | Open source. Descope argues it's free to license but costly to self-host and upgrade.                                                                              |
| Stytch                                   | https://www.descope.com/descope-vs-stytch                | Yes                                             | —                                                                                                                                                                  |
| WorkOS                                   | https://www.descope.com/descope-vs-workos                | Yes (more in draft #348)                        | —                                                                                                                                                                  |
| Frontegg                                 | https://www.descope.com/descope-vs-frontegg              | Yes                                             | —                                                                                                                                                                  |
| Akamai Identity Cloud (formerly Janrain) | https://www.descope.com/descope-vs-akamai-identity-cloud | **No** (Akamai is listed only for web security) | Descope's page says it is in maintenance mode: End of Sale 2024-03-07 and full sunset 2027-12-31. **Unverified:** confirm on Akamai's own notice before recording. |

## Alternatives listed by third-party directories

These are directory listings, not evidence of competition. Several are workforce IAM or MFA products rather than CIAM.

| Source                                      | Vendors listed                                                                                   | Type                                    |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------- |
| G2 (Descope alternatives and compare pages) | Auth0, Frontegg, FusionAuth, Kinde, Stytch                                                       | Review directory                        |
| CB Insights                                 | Secret Double Octopus, Secfense, OneLogin, Transmit Security, LoginRadius                        | Data provider listing                   |
| SSOJet comparison pages                     | Logto, Kinde, Corbado, Firebase Authentication (Google Identity Platform), Frontegg, Melody Auth | Competitor-authored (SSOJet sells CIAM) |
| Capterra                                    | Okta, Auth0, Cisco Duo, miniOrange, OneLogin, Ping Identity                                      | Review directory                        |

## Candidates to add to the CIAM research

Not in Stack Atlas `main`. Kinde, FusionAuth and Transmit Security are already added in open PR #341.

| Vendor                                             | Why it's a CIAM candidate                                                                          | Named by    | Next step                                                   |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------- | ----------------------------------------------------------- |
| Keycloak                                           | Open-source identity and access management widely self-hosted for customer login                   | Descope     | Inspect keycloak.org; record as open source and self-hosted |
| Akamai Identity Cloud                              | Legacy enterprise CIAM (Janrain) with a reported sunset; installed base is a migration opportunity | Descope     | Confirm end-of-life dates on Akamai's own page              |
| LoginRadius                                        | Customer identity platform                                                                         | CB Insights | Inspect the vendor site                                     |
| Logto                                              | Open-source CIAM for SaaS and AI apps                                                              | SSOJet      | Inspect the vendor site                                     |
| Corbado                                            | Passkey-first customer authentication                                                              | SSOJet      | Inspect the vendor site                                     |
| Firebase Authentication / Google Identity Platform | Developer customer auth from Google Cloud                                                          | SSOJet      | Inspect Google's product pages                              |
| SSOJet                                             | B2B SSO and CIAM (publishes the comparisons above)                                                 | Self        | Inspect the vendor site                                     |

**Likely out of scope for `ciam`:** OneLogin, Cisco Duo, miniOrange, Secret Double Octopus, Secfense. These read as workforce SSO or MFA products. Check workforce identity placement instead of adding them to CIAM.

## Sources

- Descope homepage: https://www.descope.com/ (inspected 2026-12-04)
- Descope comparison pages listed in the first table (two inspected in full: Keycloak and Akamai Identity Cloud)
- G2: https://www.g2.com/products/descope/competitors/alternatives/mid-market
- CB Insights: https://www.cbinsights.com/company/descope/alternatives-competitors
- SSOJet: https://ssojet.com/ciam-vendors/comparison/descope-vs-logto, https://ssojet.com/ciam-vendors/comparison/descope-vs-corbado
- Capterra: https://www.capterra.com/p/10012141/Descope/alternatives/
