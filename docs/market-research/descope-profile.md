# Descope

**Status:** Candidate research for editorial review. **Owner:** Stack Atlas maintainer. **Sources observed and checked:** 2026-12-05. **Next review:** 2027-01-15, or before a buyer evaluation or catalog promotion, whichever comes first. **Human review:** Pending.

Everything below is from Descope's own pages and press releases unless marked otherwise. Vendor statements are not independent product testing. Labels: **[E]** evidence from a cited source, **[R]** editorial recommendation, **[H]** hypothesis to verify.

## Buyer decisions and market placement

Descope sits in two places on the map, for two different buying decisions:

| Buyer decision                                                                                       | Category                                                                                            | Catalog record                 | Typical owner [H]                                                            |
| ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------ | ---------------------------------------------------------------------------- |
| How do customers, business customers' users and partners sign up and sign in to our product?         | [Customer identity (CIAM)](https://security-market-map.vercel.app/categories/ciam)                  | `descope`                      | Product or engineering; sometimes a dedicated CIAM owner                     |
| How do AI agents and MCP clients get scoped, auditable access to the APIs and tools we build or use? | [Agent identity](https://security-market-map.vercel.app/categories/agent-identity), adjacent to NHI | `descope-agentic-identity-hub` | Product engineering for external agents; security or IAM for internal agents |

It is **not** a workforce identity provider for employee sign-in [E: Descope describes itself as a "customer and agentic identity platform"; S1]. The exception is internal AI agents, added in Agentic Identity Hub 3.0, which reach into security and IAM teams' scope [E: S7]. See [workforce versus customer identity](industry-category-foundation.md#workforce-identity-versus-customer-identity).

## Company

| Item                       | Detail                                                                                                                                                                                                                                                       |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Founded                    | 1 Apr 2022 [E: Descope's 1 Apr 2026 blog post says it was founded exactly four years earlier]                                                                                                                                                                |
| Headquarters               | Los Altos, California [E: press release datelines]                                                                                                                                                                                                           |
| Founders listed by Descope | Slavik Markovich (CEO), Rishi Bhargava, Gilad Shriki, among others [E: S2]                                                                                                                                                                                   |
| Funding                    | $88M total, all seed-stage; no Series A announced as of 2026-12-05. See the funding timeline below.                                                                                                                                                          |
| Prior company              | Markovich and Bhargava previously built Demisto, acquired by Palo Alto Networks [secondary: press coverage; not checked against a primary source]                                                                                                            |
| Analyst placements         | Descope reports being the only Visionary in the 2026 Gartner Magic Quadrant for CIAM and a Leader in the 2025 Frost Radar for Non-Human Identity [E: vendor-reported; S1, S7]. Treat as vendor statements about analyst reports, not the reports themselves. |

## Funding timeline

| Date        | Round                        | Amount | Lead                                                                         | Other investors named                                                                                                                              | Total after | Source               |
| ----------- | ---------------------------- | ------ | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- | -------------------- |
| 15 Feb 2023 | Seed (stealth launch)        | $53M   | Lightspeed Venture Partners and GGV Capital                                  | Unusual Ventures, Dell Technologies Capital, Cerca Partners, Tech Aviv, J Ventures, Silicon Valley CISO Investments; angels including George Kurtz | $53M        | [E: F1, F2]          |
| 30 Sep 2025 | Seed extension, round closed | $35M   | Not stated by Descope; Lightspeed describes it as led by GGV/Notable Capital | Existing investors only: Notable Capital (formerly GGV), Lightspeed, Dell Technologies Capital, Unusual Ventures, Cerca Partners, Triventures      | $88M        | [E: F3; lead per F4] |

- **Stated use of the 2025 money:** R&D in agentic identity, expansion to new regions, and hiring across engineering, product and customer experience [E: F3]. Agentic Identity Hub 2.0, 2.5 and 3.0 followed within 13 months.
- **Advisory board:** announced with the extension, drawing on customers and partners including GoFundMe, Databricks, GoodRx, MongoDB and You.com [E: F3].
- **Valuation:** not disclosed. Caplight, a secondary-market data site, estimates about $500M [secondary estimate, not a reported figure].
- **Reading [H]:** $88M without a Series A is unusually large. An insider-only extension usually means existing backers chose to add capital before pricing an A. A future A would likely be pitched on agent identity.

<details>
<summary><strong>Investors at a glance (9)</strong>: open for who they are and what they did here</summary>

| Investor                                                                            | Who they are                         | Role in this company                                             |
| ----------------------------------------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------- |
| [Lightspeed Venture Partners](investors.md#lightspeed-venture-partners)             | Multi-stage VC                       | Seed co-lead (2023); extension (2025)                            |
| [Notable Capital (formerly GGV)](investors.md#notable-capital-formerly-ggv-capital) | Multi-stage VC                       | Seed co-lead as GGV (2023); extension lead per Lightspeed (2025) |
| [Dell Technologies Capital](investors.md#dell-technologies-capital)                 | Dell's venture arm                   | Seed; extension                                                  |
| [Unusual Ventures](investors.md#unusual-ventures)                                   | Early-stage VC                       | Seed; extension                                                  |
| [Cerca Partners](investors.md#cerca-partners)                                       | Co-investment fund, Israeli startups | Seed; extension                                                  |
| [Triventures](investors.md#triventures)                                             | Early-stage fund, US/Israel/Canada   | Extension (2025)                                                 |
| [Silicon Valley CISO Investments](investors.md#silicon-valley-ciso-investments)     | CISO angel syndicate                 | Seed                                                             |
| [Tech Aviv and J Ventures](investors.md#tech-aviv-and-j-ventures)                   | Named seed participants              | Seed                                                             |
| [George Kurtz](investors.md#individual-investors)                                   | CEO of CrowdStrike                   | Seed (angel)                                                     |

Full entries, cross-company patterns and sources: [investor overview](investors.md).

</details>

## Product map

### 1. CIAM platform (`descope`)

| Area                       | What Descope describes                                                                                                                  | Evidence                                    |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Flows                      | Drag-and-drop visual editor for sign-up, sign-in and other user journeys; SDKs and REST APIs for code-first teams                       | [E: S3]                                     |
| Authentication methods     | Magic links, passkeys, OTP, social login, SAML SSO, OIDC, MFA, biometrics/WebAuthn, authenticator apps, passwords                       | [E: S3]                                     |
| Fraud and account takeover | Risk-based MFA from device fingerprinting and external risk scores, bot detection, step-up authentication, third-party fraud connectors | [E: S3, S4]                                 |
| B2B readiness              | Tenants, SSO, SCIM provisioning, embeddable admin widgets and a hosted admin portal                                                     | [E: S3; draft PR #348 adds detailed claims] |
| Authorization              | RBAC plus relationship- and attribute-based access control through its FGA service                                                      | [E: S3; #348]                               |
| Identity federation        | Acts as a federation broker across custom, support, off-the-shelf and internal apps                                                     | [E: S5]                                     |
| Family Accounts            | Dependent profiles, guardianship and family-scoped roles for consumer apps (30 Sep 2026)                                                | [E: S8; catalog claim pending in #360]      |
| Developer surface          | Frontend, backend and mobile SDKs (React, Next.js, Python, Node, Go, Java, .NET, Swift, Kotlin, Flutter and more); WordPress plugin     | [E: S3]                                     |

### 2. Agentic Identity Hub (`descope-agentic-identity-hub`)

Descope's docs call it a control plane for AI agent identity: every agent that calls your APIs, every tool your agents use, and every credential those tools need [E: S6].

**Two audiences on one project** [E: S6]:

- **External agents:** your customers' agents reaching the APIs and MCP servers you build. This is the natural extension of CIAM.
- **Internal agents:** your employees' agents reaching company and third-party tools such as GitHub, Notion, Linear and Slack MCP servers. This is new territory since 3.0.

**Components** [E: S6]:

| Component        | Job                                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Agentic Identity | Records created when a user consents, a tenant is granted access, or an autonomous client is registered                                                    |
| Clients          | OAuth client registration: pre-registered, Dynamic Client Registration (DCR), Client ID Metadata Documents (CIMD), and JWT bearer for AWS or GCP workloads |
| MCP Servers      | OAuth 2.1, per-tool scopes and tenant isolation for MCP servers                                                                                            |
| Resources        | The APIs and MCP servers agents can reach, each with an audience and scopes; tokens are issued per resource                                                |
| Connections      | Vault for downstream OAuth tokens and API keys; the recommended pattern keeps them off the agent                                                           |
| Gateways         | Descope Agent Gateway: one URL with routes to downstream servers. **Early access**, enabled by Descope Support [E: S9]                                     |
| Policies         | Authorization rules evaluated at token issuance and exchange                                                                                               |

**How access works** [E: S6]: identify the agent → apply policy to requested or consented scopes → resource validates the Descope token → exchange for a narrower or third-party credential when a tool needs one (RFC 8693 token exchange).

**Guides listed in the docs** [E: S6]: Agent Login (a front door for customers' agents with user approval), Agent Governance (employee requests, approve/deny/auto-approve), Agent Auth SDK, and Enterprise-Managed Authorization using Cross App Access (XAA).

#### Release timeline

| Date        | Release                     | What changed [E]                                                                                                                                                                                                               | Reading [H]                                                              |
| ----------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| 22 Apr 2025 | Agentic Identity Hub launch | Authentication and authorization for AI agents, systems and workflows [S10]                                                                                                                                                    | Agent auth framed as an extension of external IAM                        |
| 26 Jan 2026 | 2.0                         | Agents as first-class identities, OAuth 2.1 and tool-level scopes for MCP servers, policy-based governance [S11]                                                                                                               | MCP server builders become the core audience                             |
| 9 Jun 2026  | 2.5 (AI Launch Week)        | Access policies, autonomous agents, CIBA human-in-the-loop step-up, standalone MCP auth beside an existing user system, Descope MCP server [S12]                                                                               | Lowers the bar to adopt without migrating CIAM                           |
| 1 Sep 2026  | Cross App Access support    | SSO-like access for agents through the customer's own IdP (XAA / ID-JAG) [catalog claim `claim-descope-agent-authorization`]                                                                                                   | Enterprise customers' IdPs govern which agents reach your app            |
| 15 Oct 2026 | 3.0                         | Agentic Governance Suite (request/approval, owner, least privilege), MCP gateway integrations including agentgateway, private_key_jwt / mTLS / SPIFFE / workload identity federation, ID-JAG issuance for internal agents [S7] | Moves from product teams toward security teams governing internal agents |

Descope reports the Hub handles auth for 1,000+ MCP servers and millions of monthly agentic transactions [E: vendor-reported, S7]. Named Hub users include You.com, WisdomAI, Cequence Security, Token Security and Daylight Security [E: vendor-reported, S7]. Deployment scope at each is unknown.

### 3. Descope MCP server

Lets developers use AI agents to run authentication, management, analytics and migration operations on their own Descope projects (June 2026) [E: S12]. This is a developer tool, not a security control.

### Not a product

"PromptAuth" (1 Apr 2026) is an April Fools' post [E: descope.com/blog/post/promptauth]. Do not record it.

## Where Descope overlaps other categories

Brief overlap notes, not a competitive comparison. Shared labels do not establish direct competition or parity [R]. Names come from existing catalog records; their agent features were not rechecked for this profile.

| Area                                  | Who else shows up                                                                                  | Nature of overlap [H]                                                                                                                |
| ------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| CIAM                                  | Auth0 (Okta), WorkOS, Stytch, Ping, others in the CIAM category                                    | Same buyer and decision; see existing CIAM shortlists                                                                                |
| External agent and MCP auth           | WorkOS AuthKit, Stytch, Auth0 for AI agents                                                        | Same product-team buyer adding MCP auth to an app                                                                                    |
| Internal agent governance (since 3.0) | Astrix (now Cisco Identity Intelligence), Hush Security, Aembit, Keycard, Microsoft Entra Agent ID | Partial: Descope starts from authorization and approval; discovery-first NHI tools start from finding identities already in use      |
| Secrets exposure                      | Secrets detection and management vendors                                                           | Complementary: the Connections vault and short-lived tokens reduce long-lived keys on agents, but do not find secrets already leaked |

## Unknowns to verify

- Which Agentic Identity Hub features are in which pricing tier, and whether internal agent governance is priced separately [H].
- How many 3.0 governance customers are security-team buyers versus product teams extending CIAM [H].
- Whether policies can deny an individual tool call after a token is issued without the early-access gateway or a third-party gateway [H; S6 says policies run at issuance and exchange].
- Discovery: Descope governs agents that register or request access. Whether it finds agents and credentials that never came through it is not described [H].

## Catalog records

- `descope` (vendor and CIAM product): existing.
- `descope-agentic-identity-hub` (product): added with this profile, plus seven claims and five sources in `lib/data/descope-agentic-identity-hub.ts`.
- Related open PRs: #348 (admin, tenants, authorization, pricing), #360 (Agentic Identity Hub 3.0 and Family Accounts claims).

## Sources

| ID  | Source                                                                                                 | Type                       | Checked                     |
| --- | ------------------------------------------------------------------------------------------------------ | -------------------------- | --------------------------- |
| S1  | [Descope homepage](https://www.descope.com/)                                                           | Vendor marketing           | 2026-12-05                  |
| S2  | [Descope about page](https://www.descope.com/about)                                                    | Vendor marketing           | 2026-12-05 (search excerpt) |
| S3  | [Descope product page](https://www.descope.com/product)                                                | Vendor marketing           | 2026-12-05                  |
| S4  | [Fraud and ATO prevention](https://www.descope.com/use-cases/fraud-prevention)                         | Vendor marketing           | 2026-12-05                  |
| S5  | [Identity federation](https://www.descope.com/use-cases/identity-federation)                           | Vendor marketing           | 2026-12-05                  |
| S6  | [Agentic Identity Hub docs](https://docs.descope.com/agentic-identity-hub)                             | Official docs              | 2026-12-05                  |
| S7  | [Agentic Identity Hub 3.0 press release](https://www.descope.com/press-release/agentic-identity-hub-3) | Press release, 15 Oct 2026 | 2026-12-05                  |
| S8  | [Family Accounts press release](https://www.descope.com/press-release/family-accounts)                 | Press release, 30 Sep 2026 | 2026-12-05                  |
| S9  | [Agent Gateways docs](https://docs.descope.com/agentic-identity-hub/core-components/gateways)          | Official docs              | 2026-12-05                  |
| S10 | [Agentic Identity Hub launch](https://www.descope.com/press-release/agentic-identity-hub)              | Press release, 22 Apr 2025 | 2026-12-05 (search excerpt) |
| S11 | [Agentic Identity Hub 2.0](https://www.descope.com/press-release/agentic-identity-hub-2.0)             | Press release, 26 Jan 2026 | 2026-12-05 (search excerpt) |
| S12 | [Agentic Identity Hub 2.5](https://www.descope.com/press-release/agentic-identity-hub-2.5)             | Press release, 9 Jun 2026  | 2026-12-05                  |

Funding sources:

| ID  | Source                                                                                                                                                           | Type          |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| F1  | [TechCrunch, 15 Feb 2023: Descope lands $53M seed](https://techcrunch.com/2023/02/15/passwordless-authentication-startup-descope-lands-whopping-53m-seed-round/) | Press         |
| F2  | [citybiz: Descope raises $53M seed (investor list)](https://www.citybiz.co/?p=382860)                                                                            | Press         |
| F3  | [Descope press release, 30 Sep 2025: seed extension and advisory board](https://www.descope.com/press-release/seed-funding-advisory-board)                       | Press release |
| F4  | [Lightspeed: investment in Descope's seed extension](https://lsvp.com/?p=16596)                                                                                  | Investor post |

Rights: short factual paraphrases of public vendor pages; nothing reproduced at length.
