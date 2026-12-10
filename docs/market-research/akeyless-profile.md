# Akeyless — secrets management, identity intelligence and runtime authority

**Status:** Candidate product research, human editorial review pending. **Observed / checked:** 2026-12-08. **Owner:** Stack Atlas maintainer. **Next review:** 2027-01-08 or material release. **Existing vendor:** `akeyless`; existing core product `akeyless`; existing scanner product `akeyless-github-scanner`. Reuse IDs; no duplicate company or scanner. [Existing vendor page](https://security-market-map.vercel.app/vendors/akeyless). Public vendor documentation only; paraphrases and links, no private data or independent testing.

## Positioning evolution

| Date | Event | Meaning |
| --- | --- | --- |
| September 2026 | Agentic Runtime Authority GA announced on the September 9 press-release page; news index lists September 10. | Vendor describes SecretlessAI as credential protection and Runtime Authority as intent-based action enforcement. Distinguish release date representations; no independent deployment verification. [A1] |
| December 2, 2026 | Identity & Secrets Intelligence (ISI) GA announcement. | Expands secrets and runtime identity platform into discovery, graph-based risk prioritization, ownership, and remediation guidance. [A2] |

## Product architecture and buyer jobs

| Offering / mechanism | Published behavior | Buyer/evaluation question |
| --- | --- | --- |
| Secrets management (existing product `akeyless`) | Static, rotated and dynamically generated credentials; documented temporary target access. Existing `claim-akeyless-dynamic-secrets` and `src-akeyless-dynamic-secrets`. | What remains upstream? Test issuance, TTL, renewal, revocation and session behavior for a representative target. |
| Identity & Secrets Intelligence (ISI; proposed distinct offering under existing vendor) | Discover connected identities, secrets and certificates; evaluate policies; link affected objects in graph; provide remediation guidance. [A2,A3] | Which sources, object types and relationships are supported by the purchased license? Do not equate guidance with automated enforcement. |
| Existing GitHub Scanner `akeyless-github-scanner` | Source and Git-history discovery, identity inventory, gateway prerequisites. [A4] | Test coverage, incremental cadence, missing scopes and code-secret validation. Do not add a second scanner record. |
| SecretlessAI | Vendor describes keeping credential material out of AI agents while brokering access. [A1,A2] | Verify the actual trust/credential path, whether static upstream credentials remain, and resource-specific enforcement. |
| Agentic Runtime Authority | Vendor describes checking agent actions against intent and authority at runtime. [A1] | Test allowed and denied calls, identity attribution, bypass, action coverage and latency. |

## ISI technical evidence

- **Discovery:** current overview lists AWS, Azure, GCP, GitHub, GitLab, Kubernetes, Claude and Akeyless. The launch announcement names additional AI platforms; record connector/edition evidence independently instead of assuming identical coverage. [A2,A3]
- **Risk:** built-in policies evaluate secret hygiene, identity privilege and certificate lifecycle. Graph links identities, roles and resources to findings. Remediation supplies recommendations and scripts for existing workflows. [A3]
- **Code secrets:** policies distinguish working code credentials, revoked/rotated credentials in Git history and unvalidated candidate patterns. The docs do not establish detector count, provider-by-provider validation methods, recheck cadence, or accuracy parity with other scanners. [A5]
- **Data handling:** vendor says vault discovery through customer-hosted gateways reads metadata rather than stored vault secret values. Source-code scanning and validity determination are separate; request exact processing boundaries. [A2,A4,A5]
- **Prerequisites:** ISI feature entitlement and appropriate administrative rule; GitHub scanner guide specifies Gateway 5.1.0+ for general scanning and 5.3.0+ for the Code object type, AI Insights, source target and permissions. Its early authentication table lists PAT access, while its later required-permissions section says PATs are not supported; clarify the supported configuration. Codespaces secret metadata enumeration may require read/write permission despite the general read-only description. Missing permissions can produce warnings and incomplete coverage. Enterprise audit-log features have separate prerequisites. [A3,A4]

## Market placement (editorial)

Primary existing categories: `secrets-management`, `nhi`, `secrets-detection`; related: `wim`, `pam`, `agent-identity`, `agentic-runtime`. Product placement is scoped to each offering, not a universal feature claim. See [standing-access foundation](standing-access-reduction-foundation.md), [secrets management guide](secrets-management-comparison.md), [agent/workload identity shortlist](agent-workload-identity-shortlist.md).

Akeyless and Hush overlap in inventory, credential risk and JIT access; compare actual issuance and workload visibility against the customer's required paths. Hush documents eBPF runtime workload observation and UAM; ISI's graph/inventory does not itself establish equivalent sensor-level evidence. Akeyless also overlaps with agent runtime vendors via Runtime Authority; compare intent policy versus delegated identity or credential issuance. Existing vaults and native workload federation may solve some jobs without either platform. No verified head-to-head win, pricing, tenant implementation or direct substitute assertion.

## Source register and review

| Ref | Original source | Publication / checked | Supports |
| --- | --- | --- | --- |
| A1 | [Agentic Runtime Authority GA](https://www.akeyless.io/press-release/akeyless-announces-general-availability-of-agentic-runtime-authority-for-real-time-intent-based-access-control-of-ai-agents/) | 2026-09-09 page date / 2026-12-08 | GA, separate credential and action controls; news index date differs |
| A2 | [ISI GA announcement](https://www.akeyless.io/press-release/akeyless-announces-general-availability-of-identity-secrets-intelligence-to-unify-identity-risk-discovery-and-remediation/) | 2026-12-02 / 2026-12-08 | Launch, coverage claims, graph, remediation, data handling |
| A3 | [ISI documentation](https://docs.akeyless.io/docs/identity-and-secrets-intelligence) | Unknown / 2026-12-08 | Workflow, listed environments and access |
| A4 | [GitHub Scanner](https://docs.akeyless.io/docs/github-scanner) | Unknown / 2026-12-08 | Source, scope and deployment requirements |
| A5 | [Secret Policies](https://docs.akeyless.io/docs/secret-policies) | Unknown / 2026-12-08 | Live/revoked/unvalidated code-secret policy distinctions |
| A6 | [ISI product page](https://www.akeyless.io/identity-secrets-intelligence/) | Unknown / 2026-12-08 | Scope, graph, agent visibility and coexistence |

All evidence vendor-published; rights limited to short paraphrases and links. No independently verified outcomes. Unknown: SKU/pricing, release availability per region, scanner engine, provider-validation matrix, permission graph completeness, response automation and runtime bypass coverage. Review prior to promotion.

## Typed catalog handoff

Existing `lib/data/market.ts` vendor and product, `lib/data/secrets-sweep.ts` scanner, `lib/data/claims.ts` and `lib/data/sources.ts` inspected. Current Akeyless positioning does not describe ISI. Proposed vendor summary: secrets management and runtime identity security platform; December 2 GA adds policy-driven discovery and graph-based remediation guidance across connected identities, secrets and certificates. Preserve existing core and scanner product IDs; propose a separately reviewed ISI offering, with evidence linked to existing `cap-nhi-inventory` and `cap-secret-discovery`; verification remains bounded to policy descriptions until methods are documented. Reuse existing claims/sources; assign source IDs only after duplicate and URL reconciliation. Proposed market launch event dated 2026-12-02, source A2. Do not promote reviewed typed claims or add unsupported direct-competitor edges in this docs-only submission. Catalog tests, human review, publication and deployment pending.

## Draft typed-catalog slice (2026-12-08)

PR #406 now proposes product `akeyless-isi`, launch event `evt-akeyless-isi-ga-20261202` and registered sources `src-akeyless-isi-ga-20261202`, `src-akeyless-isi-docs`, and `src-akeyless-isi-secret-policies`. Proposed claims: `claim-akeyless-isi-inventory` and `claim-akeyless-isi-code-secret-status`. The latter is scoped to the existing GitHub scanner as a descriptive claim, **not** a positive issuer-verification cell: the documented status rules do not explain the mechanism. No new scanner, no capability inheritance from the existing Akeyless vault record, no direct competitor edge. Availability is publisher-reported. Catalog integrity tests, human approval and deployment remain pending.
