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

## What the customer stories establish

| Customer | Workflow and reported outcome | Limit |
| --- | --- | --- |
| Swimlane | Added runtime context to credential hunting and brought policy-based access into production after lab validation. Reported a triage example that took minutes instead of hours. | Single vendor-published customer example. Its Agent Gateway work was described as evaluation. [S7] |
| WRITER | Used runtime evidence to check legacy AWS and GCP credentials during standardization on Infisical. | Evidence for migration verification and coexistence. Ongoing enforcement scope is Unknown. [S8] |
| K Health | Used Hush for continuous NHI visibility and governance in a stack that included GitLab, Kubernetes, AWS, GCP, Akeyless and 1Password. | Implementation breadth varies by integration. Independently measured outcomes are Unknown. [S9] |

## Alternatives and pilot

- **Exposure scanning:** Keep existing repo and CI coverage in the evaluation. Compare finding location, runtime use and owner attribution as separate outputs. Source-level detector parity is Unknown.
- **Vaults and native workload identity:** Evaluate whether the existing vault or cloud federation can already issue scoped access for the target workflow. Hush may complement the vault during migration or replace standing access for supported paths. Required changes and costs remain workload-specific.
- **Agent access controls:** Compare native agent-platform identity and dedicated gateway approaches on delegated identity, policy enforcement and auditability across the same approved workflow.

For a pilot, choose one cloud workload and one agent workflow. Define the expected inventory and owners first. Measure time to identify an active credential and its owner, test a policy change and revocation using authorized test resources, and check that audit events identify the workload or agent and any delegating user. Confirm rollout and rollback ownership, supported regions, pricing and entitlements, audit retention, and behavior during control-plane unavailability. Hush’s Trust Center reports SOC 2 Type II, ISO/IEC 27001 and ISO/IEC 42001. Request applicable reports and service scope during diligence. [S10]

## Source and review record

Each source is primary, Hush-published, and checked on 2026-12-03. Confidence applies to the scoped statement in the identified section. Customer results are vendor-published. Implementation testing and independent corroboration are pending. Paraphrases only. Publication dates are Unknown where the source has no clear date.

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

**Catalog disposition.** The existing SACR inventory mentions Hush. Searches found no Hush vendor or product record in `lib/data` and no matching issue or PR title/body. Use the existing identity taxonomy for a future vendor/product review. The map profile, typed claims, standalone comparison and detector evidence are deferred pending their applicable reviews. A correction can update or revert this research document through a reviewed PR.
