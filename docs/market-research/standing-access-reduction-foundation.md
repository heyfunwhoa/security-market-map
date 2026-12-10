# Reducing standing access: secrets, workloads and agent identity

**Status:** Candidate editorial category enrichment. **Owner:** Stack Atlas maintainer. **Checked:** 2026-12-08 for the Akeyless refresh; prior source observations retained in linked research. **Next review:** 2027-01-08 or material change. **Human review:** pending. No new catalog, navigation, generated context edits or public claims promotion.

## The vendor-neutral foundation

Finding exposed credentials, protecting their storage, governing identities and changing how access is granted solve different problems. Reducing standing access means reducing persistent credential copies, validity periods and persistent privilege grants, not claiming that all credential material disappears. A short-lived token is still a credential. A vault can issue temporary credentials. A broker can keep a static secret out of an application while still retaining that secret upstream. Runtime observation does not prove revocation or complete coverage.

Zoom from [landscape](https://security-market-map.vercel.app/landscape) through existing category IDs to specific product records and cited capability evidence. Broaden using the existing neighboring categories. This extends the [industry foundation](industry-category-foundation.md), [WIM adoption record](ispm-wim-categories-2026-11.md) and [category explanation contract](../product/category-explanation-system.md), not a competing taxonomy.

| Existing category | Buyer job / workflow | Owner hypothesis | Boundary |
| --- | --- | --- | --- |
| [secrets-detection](https://security-market-map.vercel.app/categories/secrets-detection) | Scan sources, classify candidates, verify when supported, prioritize, prevent exposure and route remediation. | AppSec / DevSecOps | Source != detector != verifier. A valid unused key is still risk. |
| [secrets-management](https://security-market-map.vercel.app/categories/secrets-management) | Authenticate consumer, authorize retrieval or issue credential, deliver, rotate/expire/revoke. | Platform / SRE / PAM | Stored and dynamically issued credentials differ; issuer-side change and cutover are separate. |
| [nhi](https://security-market-map.vercel.app/categories/nhi) | Discover principals, owners, credentials and usage; evaluate entitlements and lifecycle. | IAM / cloud security | Inventory does not itself enforce access. |
| [wim](https://security-market-map.vercel.app/categories/wim) | Attest workload, issue identity, evaluate policy, federate or broker access, validate at target. | Platform / SRE / IAM | WIAM is alternate/expanded language; not new category. Native controls may solve the hop. |
| [pam](https://security-market-map.vercel.app/categories/pam) | Authorize temporary elevation, monitor and withdraw privilege. | PAM / infrastructure security | Short TTL alone is not zero standing privilege. |
| [agent-identity](https://security-market-map.vercel.app/categories/agent-identity) | Register/authenticate agent, determine autonomous/delegated authority, issue scoped access, audit. | IAM / AI platform | Identity registry, discovery and proxy are distinct. |
| [identity-orchestration](https://security-market-map.vercel.app/categories/identity-orchestration) | Resolve principal, resource, action and context, decide policy, enforce. | Identity architecture / engineering | Authentication != authorization; decision != enforcement. |
| [agentic-runtime](https://security-market-map.vercel.app/categories/agentic-runtime) | Observe context/action, evaluate guardrail, permit/consent/deny, audit. | AI security / AppSec | Action control is distinct from credential issuance. |

## Glossary expansion and placement

Reuse current `lib/data/learn.ts` IDs: identity, secret, entitlement, nhi, workload-identity, federation, wim, workload-attestation, dynamic-secret, vault, standing, jit, mcp, agent. The following proposed terms supplement those definitions. Do not create duplicate categories or duplicate glossary entries; check IDs and aliases before implementation.

| Term | Kind | Existing category / meaning |
| --- | --- | --- |
| Machine identity security / NHIM | Market/program | nhi: inventory, ownership, lifecycle and risk |
| WIAM (workload identity and access management) | Market | wim: establish workload identity and determine resource access |
| Secretless / keyless authentication | Architecture | wim: no persistent shared credential at a specified hop |
| Standing credential | Credential lifecycle | secrets-management: remains available/valid between uses |
| Dynamic secrets / ephemeral credentials | Capability | secrets-management: temporarily issued credential material |
| Credential lease / TTL | Mechanism | secrets-management: bounds grant lifetime; validate actual expiration and session behavior |
| Rotation vs revocation | Mechanism | secrets-management: replace vs invalidate; writing a vault value isn't proof of issuer change |
| Exposure prevention / push protection | Capability | secrets-detection: prevent exposure, distinct from eliminating credential dependency |
| Active provider verification | Capability | secrets-detection: check validity with supported issuer; distinguish failed/unknown |
| Runtime credential observability | Capability candidate | nhi / wim: observe which workload used what credential, when |
| Identity lineage / access graph | Capability candidate | nhi: relate principals, grants, consumers and resources; label inferred edges |
| Workload attestation | Mechanism | wim: verify workload properties before issuing identity |
| SPIFFE / SPIRE | Standard / implementation | wim: portable identity interface / reference implementation |
| SVID; trust domain; trust bundle; mTLS | Mechanisms | wim: verifiable workload identity, trust boundary, trusted keys, mutual authentication |
| WIF (workload identity federation) | Mechanism | wim: trust an external issuer's assertion and exchange/accept it |
| Credential broker / injection | Architecture | wim: obtain/deliver credentials on behalf of approved workload; upstream secret may persist |
| JIT / JEA (just-enough access) | Practice | pam: bound when access exists and what it permits |
| ZSP (zero standing privilege) | Objective | pam: minimize persistent grants; measure actual entitlement and privilege duration |
| AIdP (agent identity provider) | Emerging market term | agent-identity: registration/authentication/token issuance; vendor framing, not a universal standard |
| Agentic access management | Emerging market term | agent-identity: govern access and delegation; compare mechanisms |
| Autonomous / service-agent identity | Access mode | agent-identity: agent acts as itself |
| OBO / delegated authorization | Access mode | agent-identity: preserve human and agent authority chain |
| A2A delegation | Access mode | agent-identity: one agent delegates to another; not proof of specific A2A protocol implementation |
| OAuth token exchange / OIDC | Standards | agent-identity, identity-orchestration, wim: exchange tokens / identity layer on OAuth |
| Audience, resource indicator, scope, STS | Mechanisms | identity-orchestration: target and permissions, issuance/exchange service |
| PDP / PEP | Architecture | identity-orchestration: policy decision / policy enforcement |
| MCP gateway | Architecture | agent-identity / mcp-security: mediate tool calls; direct routes may bypass |
| Intent-aware runtime enforcement | Capability candidate | agentic-runtime: constrain actual proposed action in context |

**Source anchors:** [existing WIM evidence](ispm-wim-categories-2026-11.md), [secrets management guide](secrets-management-comparison.md), [TruffleHog verification](https://github.com/trufflesecurity/trufflehog#what-is-credential-verification), [SPIFFE overview](https://spiffe.io/docs/latest/spiffe-about/overview/), [SPIRE concepts](https://spiffe.io/docs/latest/spire-about/spire-concepts/), [NIST SP 800-207](https://www.nist.gov/publications/zero-trust-architecture), [RFC 8693](https://www.rfc-editor.org/info/rfc8693/), [RFC 8707](https://www.rfc-editor.org/info/rfc8707/), [OIDC Core](https://openid.net/specs/openid-connect-core-1_0.html). Standards links are references to validate before typed glossary promotion, not newly inspected product claims. Existing catalog source IDs remain authoritative.

## Competitor and incumbent enrichment queue

The existing [agent/workload shortlist](agent-workload-identity-shortlist.md), [Hush profile](hush-security-profile.md), [Akeyless profile](akeyless-profile.md), [December NHI/secrets claim backfill](nhi-secrets-claims-2026-12.md), and [secrets management decision guide](secrets-management-comparison.md) are canonical research anchors. Reuse existing company and product IDs, acquisition lineage and claims. New typed claims remain subject to review.

| Vendor / project | Decision where relevant | Evidence / next question |
| --- | --- | --- |
| Hush | Runtime usage → governed identity → dynamic workload/agent access | Existing Hush candidate profile; validate Kubernetes UAM, actual issuer checks, AIdP and gateway boundaries. Hush typed product admission not established by inspected catalog. |
| Aembit (`aembit`) | Workload and agent credential brokering | Existing claim-aembit-credential-providers and claim-aembit-cloud-federation; compare injected requests, local static providers, remote federation. |
| Defakto (`defakto`, `defakto-platform`) | SPIFFE workload identity | Existing claim-wim-defakto; Mint and token exchange example in shortlist; former SPIRL name not adopted without source. |
| Teleport (`teleport`, `teleport-machine-workload-identity`) | Short-lived infrastructure identity | Existing claim-wim-teleport-mwi; validate identity type and target protocol. |
| Keycard (`keycard`) | Delegated agent authorization and scoped issuance | Existing claim-keycard-issuance-policy; test expiry versus revocation and per-tool enforcement. |
| Akeyless (`akeyless`, existing GitHub scanner) | Vault + ISI + runtime identity | New dated profile; reuse claim-akeyless-dynamic-secrets; distinguish discovery guidance and actual enforcement. |
| Infisical (`infisical`) | Developer secrets lifecycle, dynamic issuance and agent access | Existing secrets guide; validate supported dynamic targets and agent proxy scope. |
| HashiCorp Vault (`hashicorp`, `vault`) | Leased credentials, workload authentication | claim-vault-dynamic, claim-wim-vault-k8s-auth and claim-wim-vault-spiffe-auth. |
| CyberArk lineage / Idira | PAM and machine access | Existing Palo Alto Networks record; confirm orderable product and edition. No duplicate independent vendor. |
| Clutch (`clutch`) | Identity lineage/lifecycle and credential transition | claim-clutch-inventory, claim-clutch-lifecycle; validate ephemeral migration and automatic decommissioning. |
| Cyera Identity / Oasis (`oasis`) | NHI lifecycle and agent access | Existing shortlist and acquisition record; separate closing from integrated enforcement. |
| Token Security (`token-security`) | Identity inventory, owner and lifecycle | claim-token-inventory/owner/lifecycle; verify supported systems and access enforcement. |
| Cisco / Astrix (`astrix`) | Suite identity discovery and lifecycle | Existing acquisition evidence; preserve historical record, validate current SKU. |
| SailPoint / Entro (`entro`) | Machine and agent governance | Existing inventory, owner, lifecycle and agent claims; verify native integration. |
| TruffleHog / GitGuardian | Exposure detection, verification and NHI context | Existing detection category and product profiles; do not infer inability to prevent exposure or assume exact parity. |
| Bay | Contextual agent-action guardrails | Existing Bay profile; compare session enforcement to identity issuance. |
| AWS EKS Pod Identity / IAM Roles Anywhere | Native workload-to-cloud temporary access | Existing aws-iam-roles-anywhere; [EKS docs](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html) candidate for product review. |
| GCP WIF / Entra Workload ID | Federated cloud access | Existing gcp-workload-identity-federation, entra-workload-id; inspect scope by target. |
| GitHub Actions OIDC | CI pipeline identity | [GitHub OIDC docs](https://docs.github.com/en/actions/concepts/security/openid-connect) candidate; verify trust conditions. |
| SPIFFE / SPIRE (CNCF) | Open standard and reference implementation | Existing spiffe-project / spire; not a separate commercial vendor. |

## Evaluation and economics

Measure persistent credential count and copies, active privileges, median/max TTL, target and runtime coverage, issuer-side revocation and application cutover, access policy ownership, deployment/maintenance cost, latency, outage behavior, audit completeness. Compare one authorized synthetic workload against a native federation option, dynamic vault option and broker option. Test unrelated workload, expired token, wrong audience, disallowed scope and resource enforcement. Then evaluate a shared agent with two different user permissions and an agent-to-agent handoff. No production tests performed, no synthetic results claimed. Reduced credentials and reduced standing privilege are distinct outcomes.

## Review and handoff

Existing catalog and glossary inspected; generated context is derived via `lib/context-md.ts` and not edited. Existing shortlist and source registries reused. Akeyless fresh source evidence recorded in its standalone profile; other entries consolidate existing evidence and explicit gaps, not newly verified feature claims. No new crawler, duplicate registry, UI or direct competitor edges. Candidate research only; authoritative typed source/claim/alias/relationship changes need reconciliation, human review and local integrity/type/lint/build tests. Next: first Akeyless ISI product/market event, then vendor-by-vendor evidence refresh using the same contract. No private interview/account data. Correction: revise or revert reviewed PR.

## Draft typed enrichment checkpoint (2026-12-08)

Reuse existing category IDs and capabilities. Proposed in PR #406: 18 glossary terms, WIAM search alias, clearer existing category definitions, separate ISI product and launch event, five scoped claims and seven sources. Source and claim IDs are in the Akeyless profile and [shortlist](agent-workload-identity-shortlist.md). Added regression coverage for product ownership, category, event linkage, known capabilities, Unknown verification/issuance and glossary references. No new category, capability, competitor edge or generated Markdown edits. Source inspection complete for these scoped statements; local checkout and tests unavailable in this session (GitHub DNS resolution blocked); draft only. Human review and generated context refresh required before publication.
