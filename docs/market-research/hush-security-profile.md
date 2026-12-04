# Hush Security

**Status:** Candidate research for editorial review. **Owner:** Stack Atlas maintainer. **Sources observed and checked:** 2026-12-03. **Next review:** 2027-01-15 or before a buyer evaluation or catalog promotion, whichever comes first. **Human review:** Pending.

## Buyer decision and market placement

Can we tell which workloads and agents use sensitive access today, then remove standing access for a specific workflow without disrupting it? Start with [NHI and workload identity](https://security-market-map.vercel.app/categories/nhi). Workload identity management (`wim`) and agent identity (`agent-identity`) explain how credentials are issued or access is delegated. Secrets management (`secrets-management`) and detection and remediation (`secrets-detection`) cover adjacent steps in the same workflow. See the [secrets management decision guide](secrets-management-comparison.md) for the broader evaluation.

Security or IAM can sponsor the inventory and policy program. Platform and SRE need to own deployment and rollback. Application owners need to confirm that workloads still work after changes. Typical evaluation triggers include a vault migration, a credential with no accountable owner, or an AI rollout that delegates access to enterprise data. These are editorial buyer hypotheses.

## Company and product

Hush Security is the company. Its platform combines machine identity discovery and access management with AI agent identity. The founders listed by Hush are Micha Rave (CEO), Chen Nisnkorn (CCO), Shmulik Ladkani (CTO), and Alon Horowitz (VP R&D). Hush announced an $11M seed in September 2025 and a $30M Series A in July 2026, for $41M in announced capital. The Series A release names Akamai as a strategic investor alongside Battery Ventures and YL Ventures and identifies U.S. sales expansion as a use of funds. The company traces the founding team to Meta Networks, acquired by Proofpoint. [S1] [S2] [S3]

| Buyer need | What Hush describes | Output and handoff | Evaluate |
| --- | --- | --- | --- |
| Know which identities and credentials are in use | Integrations enumerate entities. The Swimlane case describes API integrations plus an eBPF sensor for runtime evidence. | Inventory, observed usage and owner context for security and application teams. | Confirm connector-only coverage, sensor support and owner attribution on representative workloads. [S4] [S7] |
| Reduce standing workload access | Hush describes policy-based identity access. Its Gemini connector documents on-demand issuance and expiry of a short-lived API key, with workload federation or a service account key as upstream authentication options. | A workload can request scoped access under policy. The deployment team owns integration and fallback. | Record credential lifetime, upstream credentials, revocation behavior and failure handling for each target. [S4] [S6] |
| Govern agents calling enterprise tools | Hush announced GA for Agent Identity Provider, with agent registration, scoped just-in-time access and enforcement on calls to MCP servers, APIs and enterprise resources. Hush’s platform page describes routing traffic through Hush. | Agent identity and policy evidence for approved actions, including delegated workflows. | Validate supported agents and resources, attribution across hops and whether every path is covered by enforcement. [S4] [S5] |

“Secretless” needs to be evaluated per hop. The Gemini documentation illustrates how a workload can avoid a stored long-lived credential and still receive a temporary API key. Hush’s platform FAQ describes operating alongside IAM and vaults. WRITER’s published case gives a concrete example of coexistence with Infisical. [S4] [S6] [S8]

## Positioning timeline

| Period | Public message | Commercial interpretation |
| --- | --- | --- |
| September 2025 baseline | Stealth launch led with replacing vault-managed static machine credentials with policy-based access. [S2] | The initial story centered on how workloads authenticate. |
| May 2026 | The Free-Forever launch framed the problem as secrets-based attacks and offered runtime discovery, posture and identity-based access for NHIs and AI agents. [S16] | Discovery and a free starting point made the broader access story easier to evaluate. |
| July 2026 | The Series A announcement led with the enterprise AI agent governance gap and explicitly kept existing NHIs and infrastructure in scope. [S3] | The headline moved toward an executive AI adoption problem. |
| September 2026 | Release notes named separate agent discovery, gateway and Universal Access Management improvements. [S11] | A buyer could evaluate agent inventory, policy enforcement and workload access separately. |
| November–December 2026 | Agent Identity Provider GA added registration, delegated access and audit. The homepage now leads with IAM for agents and organizes the platform around agents, NHIs and secretless access. [S5] [S17] | Agent identity is the current headline. Whether it is also the dominant paid entry point is Unknown. |

The May release carries different page and dateline dates, so the timeline uses the month. The same applies to July and the November Agent Identity Provider release. This is a reconstruction from dated sources and the current homepage.

## Customer profiles

Four named customers have public case evidence as of 2026-12-03. The filtered case-study archive lists three. A separate Hush resource links the Kiloverse case PDF. The speakers below are the publicly credited customer voices. Purchasing authority and commercial terms are Unknown. [S18] [S22] [S23]

| Customer / speaker | Trigger and environment | Hush deployment and published outcome | Evidence boundary |
| --- | --- | --- | --- |
| **Swimlane**, security automation. Michael Lyborg, CISO. | Custom credential hunting generated triage noise, ownership was scattered and rotation could disrupt workloads. | Used an eBPF sensor and API integrations for runtime evidence, then deployed policy-based access in production. One triage example went from hours to minutes. [S7] | Production workload access story. The Agent Gateway was being evaluated in the published case. |
| **WRITER**, enterprise AI. Eric Freeman, CISO. | Wanted proof that workloads had stopped relying on legacy AWS/GCP credentials after standardizing on Infisical. | Connected nine platforms and installed a Kubernetes sensor. The case reports about 2,600 NHIs mapped in a day, with 129 long-lived secrets and 103 stale identities surfaced for retirement. [S8] | Migration verification and vault coexistence. Actual retirement totals and production agent enforcement are Unknown. |
| **K Health**, virtual healthcare. Vincent Neiheisel, Director of Security. | Needed continuous visibility and accountable ownership in a regulated stack that included GitLab, Kubernetes, AWS, GCP and multiple secrets tools. | One engineer connected five named systems plus a Kubernetes sensor in about an hour. The case reports about 5,000 NHIs mapped after the initial 24-hour scan. [S9] | Discovery and prioritization at launch. Coverage percentages and time-to-value are vendor-reported for this deployment. |
| **Kiloverse**, cloud-native professional services. Arturas Kesleris, Head of Security. | AWS and Google Cloud workloads, CI/CD and AI services used credentials that the security team struggled to map and rotate. | Kiloverse used runtime and static discovery to identify dependencies, then replaced long-lived PostgreSQL credentials with just-in-time access. The case reports 60% fewer exposed and stale secrets and an approximately 90% reduction in blast radius. [S22] [S23] | The database is the concrete access example. The PDF gives no denominator or method for either percentage. Coverage of production agent-tool policy enforcement is Unknown. |

The homepage also quotes Moran Shalom (CISO) and Romantas Trumpa (DevSecOps Engineer). Treat these as testimonials. Employer and deployment scope were not established by the available text. The Series A announcement mentions additional unnamed Fortune 500 customers. [S3] [S17]

## Architecture and release coverage

Discovery can tell a team what it should govern. A workload access controller or agent gateway can enforce policy on a connected path. The September release notes describe each as a separate deployment concern. [S11]

| Layer | Documented coverage | Boundary to verify |
| --- | --- | --- |
| Agent and MCP discovery | The September release surfaced agent activity from AWS AgentCore, Bedrock and Google Vertex AI. Managed endpoint discovery via MDM was beta at that release. | Which integration supplies each observation? Confirm present endpoint support, refresh lag and coverage of unmanaged devices. |
| NHI discovery | September notes describe GA for Active Directory discovery, an Auth0 discovery source and phase-one Linear ticketing. | Check object-level coverage and privileges per connector. Ticketing does not establish discovery coverage inside Linear. |
| Agent registration and delegation | Hush describes using workforce sign-in for personal agents and existing runtime identity for hosted agents, including AWS IAM roles, Kubernetes service accounts, SPIFFE IDs and Entra Agent IDs. It describes OIDC and OAuth token exchange and says it can preserve identity across delegation hops. [S5] | Identify the initial trust anchor, the downstream identity and who can revoke access at each hop. Ask which combinations are implemented today. |
| Gateway enforcement | The September release describes a Kubernetes on-premises deployment option, application-level defaults for tool access, consent controls and Terraform support for gateway policy resources. | Verify how traffic is enrolled, whether direct access remains possible and how a deny, outage or rollback affects the workflow. |
| Workload access | The Gemini integration shows one target where federation can authenticate Hush upstream and the workload can receive a short-lived downstream key. [S6] | Ask how other connectors handle existing credentials, issuance, expiry and revocation. Treat this as a connector example. |

### What the current product pages add

The December 3 refresh checked the homepage and the three product pages it links. These are additions to this profile. The pages themselves give no original publication dates. [S17] [S19] [S20] [S21]

| Product page | What the team would do | What to establish in a pilot |
| --- | --- | --- |
| AI agents | Register the agent and owner. Apply policy when it calls a tool. Hush describes per-tool approval or denial, delegated access and an audit record linking the actor, user, resource and decision. It offers its own gateway and says customers can bring an existing gateway. [S19] | Which gateway integrations can require approval or deny a tool call? Trace one approved and one denied call to the audit record. |
| Non-human identities | Find the workloads that use a credential, see which services they reach and compare observed activity with granted permissions. The lifecycle workflow assigns a person or team and supports reassignment or revocation when an owner leaves. [S20] | Confirm how an owner was attributed and mark workloads without runtime coverage. Missing observations alone cannot establish inactivity. |
| Secretless access | Map the dependencies of a static credential. Hush describes generating a policy from usage, applying it through infrastructure as code and issuing short-lived access to a verified workload. It describes a deployment where the app keeps reading the same environment variable, with an optional backing vault and no proxy on this workload path. [S21] | Pick one database connector. Identify who issues the credential, what is still stored upstream and how long a credential issued before revocation remains usable. Agent gateway routing is a separate deployment choice. |

### Where Hush enters a shortlist

[A buyer’s guide to agent and workload identity alternatives](agent-workload-identity-shortlist.md) profiles eight competitors against the specific decisions they could satisfy. Aembit spans workload credentials and agent-to-tool policy. Keycard is a close comparison for delegated calls. Cyera Identity (formerly Oasis) combines NHI governance and agent access with an existing data security purchase. The guide also covers inventory-first and workload-first evaluations. These are editorial shortlist hypotheses.

| Buyer already has | Why Hush may enter | Decision that clarifies overlap |
| --- | --- | --- |
| GitGuardian | GitGuardian documents NHI inventory and owner attribution alongside its broader secrets detection motion. [S12] | On the same workload, compare inventory quality, runtime usage evidence, cleanup ownership and support for issuing and enforcing new access. |
| Vault or cloud-native federation | Vault's database engine can create leased database credentials. Hush may coexist with a vault during migration or add policy across more of the workflow. [S6] [S8] [S13] | Compare one workload on the same target. Measure credential lifetime, changes required, policy ownership and rollback. |
| Runlayer or a platform-native agent gateway | Runlayer publicly positions around enterprise agent connectivity and governance. The potential overlap is controlling access to tools. [S14] | Compare the same delegated action across the same agent, tool and downstream resource. Check identity attribution and policy decisions for each hop. |

Hush advertises up to 10,000 identities discovered and 50 policies on its public free-plan pages. The agent product page also lists 25 protected agents, while the signup page lists five apps. These are different units. The agent page lists shared-agent delegation and SIEM streaming under Enterprise, while signup includes agent identity and audit in Free. Confirm how both caps apply and which delegation and export functions a tenant can use. Enterprise pricing and paid conversion are Unknown. [S15] [S19] [S24] The sales hypothesis is that discovery can lead to a funded reduction in standing access, or an agent rollout can create a direct requirement for policy enforcement. The published customer cases show these are plausible paths. Their frequency and win rates are Unknown. [S7] [S8] [S9] [S15]

## Pilot design

- **Exposure scanning:** Keep existing repo and CI coverage in the evaluation. Compare finding location, runtime use and owner attribution as separate outputs. Source-level detector parity is Unknown.
- **Vaults and native workload identity:** Evaluate whether the existing vault or cloud federation can already issue scoped access for the target workflow. Hush may complement the vault during migration or replace standing access for supported paths. Required changes and costs remain workload-specific.
- **Agent access controls:** Compare native agent-platform identity and dedicated gateway approaches on delegated identity, policy enforcement and auditability across the same approved workflow.

For a pilot, choose one cloud workload and one agent workflow. Define the expected inventory and owners first. Measure time to identify an active credential and its owner, test a policy change and revocation using authorized test resources, and check that audit events identify the workload or agent and any delegating user. Confirm rollout and rollback ownership, supported regions, pricing and entitlements, audit retention, and behavior during control-plane unavailability. Hush’s Trust Center reports SOC 2 Type II, ISO/IEC 27001 and ISO/IEC 42001. Request applicable reports and service scope during diligence. [S10]

## Source and review record

Each source is primary, originally published by the named vendor, and checked on 2026-12-03. Confidence applies to the scoped statement in the identified section. Customer results are vendor-published. Implementation testing and independent corroboration are pending. Paraphrases only. Publication dates are Unknown where the source has no clear date.

| ID | Original source and section | Type | Publication date | Scope |
| --- | --- | --- | --- | --- |
| S1 | [About, Who We Are](https://www.hush.security/about/) | Company page | Unknown | Founder names and roles |
| S2 | [Stealth launch, opening announcement](https://www.hush.security/news/hush-security-emerges-from-stealth-with-secretless-machine-access-platform-ending-the-need-for-vaults/) | Press release | 2025-09-10 | Seed funding and initial positioning |
| S3 | [Series A, announcement and About Hush](https://www.hush.security/resources/hush-security-raises-30m-to-close-the-ai-agent-governance-gap-with-akamai-joining-as-strategic-investor/) | Press release | 2026-07-28 | Round, investors, U.S. expansion and founder background |
| S4 | [Platform, FAQ](https://www.hush.security/platform/) | Product page | Unknown | Discovery surfaces, traffic routing and coexistence positioning |
| S5 | [Agent Identity Provider, GA announcement](https://www.hush.security/news/hush-security-introduces-agent-identity-provider-aidp-to-secure-the-agentic-workforce-without-standing-secrets/) | Press release | 2026-11-30 (page date) | Registry, delegated workflows and enforcement claims |
| S6 | [Gemini connector, How It Works](https://docs.hush.security/knowledgebase/docs/access/connectors/gemini-ai-connector) | Technical documentation | Unknown | Connector-specific temporary credential and upstream authentication |
| S7 | [Swimlane, Solution and Secretless Access](https://www.hush.security/case-studies/how-swimlane-went-from-hunting-credentials-to-eliminating-them/) | Customer story | Unknown | Sensor, deployment, triage example and agent evaluation |
| S8 | [WRITER, Infisical migration case](https://www.hush.security/case-studies/provable-by-default-how-writer-closed-the-book-on-its-move-to-infisical/) | Customer story | Unknown | Runtime evidence supporting migration |
| S9 | [K Health, Architectural Challenge](https://www.hush.security/case-studies/establishing-complete-identity-governance-how-k-health-built-a-proactive-non-human-identity-program/) | Customer story | Unknown | Stack and NHI visibility and governance use case |
| S10 | [Trust Center, Security Overview](https://trust.hush.security/) | Trust center | Unknown | Vendor-reported certifications and examination scope |
| S11 | [September 2026 release notes, Agentic and NHI sections](https://docs.hush.security/knowledgebase/docs/release-notes/2026/09-2026) | Hush technical release notes | 2026-09 (month) | Connector changes, MDM beta, gateway deployment and policies |
| S12 | [GitGuardian, Discover your NHIs](https://docs.gitguardian.com/nhi-governance/discover-your-nhis) | GitGuardian technical documentation | Unknown | NHI inventory and owner attribution |
| S13 | [HashiCorp Vault, database dynamic secrets](https://developer.hashicorp.com/vault/tutorials/db-credentials/database-secrets) | HashiCorp technical documentation | Unknown | Dynamic leased database credentials |
| S14 | [Runlayer, product overview](https://www.runlayer.com/) | Runlayer product page | Unknown | Enterprise agent connectivity and governance positioning |
| S15 | [Hush Free Tier, Agent Gateway and Discovery](https://www.hush.security/free-tier/) | Hush product page | Unknown | Public free-tier entry points |
| S16 | [Free-Forever announcement, plan and launch](https://www.hush.security/news/hush-security-launches-free-forever-plan-to-help-teams-stop-secrets-based-attacks/) | Hush press release | 2026-05 (month) | Launch positioning and free access |
| S17 | [Hush homepage, positioning and customers](https://www.hush.security/) | Hush product page | Unknown | Current message hierarchy and testimonials |
| S18 | [Hush case study archive](https://www.hush.security/resources/?type=case_studies) | Hush resource index | Unknown | Three cases displayed by the filtered listing |
| S19 | [Hush for AI Agents, provider, gateway and audit sections](https://www.hush.security/hush-for-ai-agents/) | Hush product page | Unknown | Agent enrollment, gateway options, tool policy, free and enterprise descriptions |
| S20 | [Hush for Non-Human Identities, risk and lifecycle sections](https://www.hush.security/hush-for-non-human-identities/) | Hush product page | Unknown | Usage, reach, owners and offboarding |
| S21 | [Hush Secretless Access, access model and FAQ](https://www.hush.security/hush-secretless-access/) | Hush product page | Unknown | Workload path, policy suggestions, environment variable and vault options |
| S22 | [Kiloverse resource](https://www.hush.security/resources/kiloverse-extends-iam-for-machines-governing-all-agents-and-nhis-with-hush-security/) | Hush customer story landing page | Unknown | Named customer and link to case PDF |
| S23 | [Kiloverse case study, pp. 1–2](https://www.hush.security/wp-content/uploads/2026/02/Kilo-verse-case-study.pdf) | Hush customer case PDF | Unknown | Named security leader, environment, PostgreSQL deployment and reported results |
| S24 | [Free Forever, signup and plan comparison](https://www.hush.security/free-forever/) | Hush plan page | Unknown | Published limits in apps, identities and policies, plus audit and support descriptions |

**Catalog disposition.** The existing SACR inventory mentions Hush. The December 3 refresh extends the candidate profile in PR #344. The competitor guide reuses existing vendor entries. A Hush catalog record, typed relationships and detector evidence would each require their applicable review. A correction can update or revert this research document through a reviewed PR.
