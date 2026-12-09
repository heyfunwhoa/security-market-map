# AWS re:Invent 2026: cloud, security and agentic AI product map

**Status:** draft candidate research and proposed typed catalog additions; human editorial review pending. **Event:** November 30–December 4, 2026. **Source inspection:** 2026-12-09 UTC (December 8 US Central). **Owner:** Stack Atlas maintainer. **Review trigger:** 2027-01-08 or earlier on GA, region, pricing, packaging or product-name changes. AWS-published claims, not independent tests. No cloud resources provisioned.

## Start with the buyer problem

An organization deploying an AI-enabled application must manage identities and secrets, software dependencies, network exposure, tool calls, data access, findings, incident response and audit evidence. These are distinct control boundaries. Discovering an agent is not authenticating it; authenticating it is not authorizing each action; authorization is not prompt protection; a finding is not proof of an incident; evidence collection is not certification.

Continue the [AWS ecosystem reference](aws-security-ecosystem-2026-11.md), [Security Hub + AI roadmap](aws-security-hub-ai-curriculum-roadmap-2026-11.md), [AWS curriculum](aws-security-learning-curriculum-2026-11.md) and [Cedar Ridge scenario](aws-security-learning-scenario-2026-11.md). Existing [AWS vendor profile](https://security-market-map.vercel.app/vendors/amazon-web-services), [landscape](https://security-market-map.vercel.app/landscape) and [comparison workbench](https://security-market-map.vercel.app/compare) remain the navigation; no new route or registry.

## First catalog slice

Seven proposed records use the existing vendor ID `amazon-web-services`, existing categories, and the shared market/source/claim files. Continuum entries represent named capabilities of one suite, not independent vendors or necessarily independent purchasable SKUs. IAM agent and workload identity is a feature of IAM, not a new company. The availability field represents the cited capability's scope at release, not the entire portfolio. Each entry has one scoped vendor-published claim; no comparison cells or direct-competitor relationships are asserted.

| Product / capability | Existing category placement | Buyer / decision | Availability at cited release | Evidence / validation |
| --- | --- | --- | --- | --- |
| `aws-continuum-penetration-testing` | autonomous-pentesting; threat-modeling; dast | AppSec: identify exploitable weaknesses and design risks | GA for continuous pentesting and threat modeling | Pipeline findings, design threat model; validate permitted targets, safety, reproducibility and fix confirmation. [Dec 1 release](https://aws.amazon.com/about-aws/whats-new/2026/12/continuum-continuous-pentest-ga/) |
| `aws-continuum-software-supply-chain` | software-supply-chain; mcp-security | AppSec/platform: evaluate dependencies before installation | Public preview for package/MCP blocking; gated preview for runtime images | Block decision and package identity; test supported registries, false positives and exception path. [Dec 1 release](https://aws.amazon.com/about-aws/whats-new/2026/12/continuum-software-supply-chain-preview/) |
| `aws-continuum-threats` | ai-soc-investigation; cloud-detection; soar | SOC: investigate findings and authorize containment | Gated preview | Correlated investigation report, permitted response; test approvals, rollback, coverage and audit. [Dec 1 release](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-continuum-for-threats-gated-preview/) |
| `aws-continuum-agents` | shadow-ai-discovery; agent-identity; ai-governance | AI security: inventory agents and inspect permissions | Gated preview | Inventory with identity, model, tools and permission context; verify discovered vs known agents; not inline enforcement. [Dec 1 release](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-continuum-for-agents-gated-preview/) |
| `aws-iam-agent-workload-identity` | wim; agent-identity; nhi | IAM/platform: give each supported workload attributable short-lived identity | Preview | STS attestation, identity-linked sessions and CloudTrail; verify trust, expiry and relying-party validation; private CA prerequisite for X.509. [Dec 4 technical article](https://aws.amazon.com/blogs/security/aws-iam-now-gives-each-ai-agent-and-workload-its-own-identity-preview/) |
| `aws-greenlight` | agentic-runtime; ai-governance; mcp-security | AI/platform: constrain tool actions by approved policy | Preview | Deterministic pre-action allow/deny on supported surfaces; verify policy limits and bypass paths. [Dec 1 release](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/) |
| `aws-assurance` | grc-controls | GRC: evidence collection and framework mapping | GA in selected Regions | Technical-control evidence, resource and assessment; validate manual controls and auditor requirements. [Dec 1 release](https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/) |

## Additional research queue (not new typed records)

| Layer | AWS services / feature | Research task |
| --- | --- | --- |
| Cloud architecture | Organizations, Control Tower, VPC, EC2, ECS, EKS, Lambda, S3, API Gateway | Treat as architecture primitives, not security competitors. Identify trust boundaries and ownership. |
| Cloud posture and exposure | Security Hub, Security Hub CSPM, Config, Inspector, GuardDuty, Macie, IAM Access Analyzer | Reuse existing records for Hub/CSPM and Access Analyzer for S3; inspect current catalog for remaining IDs, service-specific docs, plan and Region. AWS added Azure July 7 and GCP November 17; [Azure release](https://aws.amazon.com/about-aws/whats-new/2026/06/aws-security-hub-supports-monitoring-microsoft-azure/), [GCP release](https://aws.amazon.com/about-aws/whats-new/2026/11/security-hub-gcp/). Do not infer coverage parity. |
| Identity | IAM, STS, IAM Identity Center, IAM Roles Anywhere, Credential Broker, KMS, Secrets Manager, Certificate Manager | Preserve existing IDs; distinguish identity issuance, authorization, secret storage/rotation and certificate lifecycle. Validate Credential Broker preview scope in its primary launch and docs before promotion. |
| SOC | CloudTrail, Security Lake, Detective, EventBridge, Security Incident Response | Separate logging, normalized data, detection, investigation, response ownership and containment. |
| AppSec / edge | AWS WAF AI Security managed rule group, AWS Shield, Network Firewall, Continuum for code vulnerabilities | AWS's Dec 1 security announcement describes AI endpoint discovery and WAF rule-group protection for supported endpoints and Daybreak integration; inspect individual release docs and availability, then map WAF features to one existing product ID or one new AWS WAF record. |
| AI platform | Bedrock, AgentCore Runtime, Gateway, Identity, Memory, Registry, Guardrails, Bedrock Gateway | Distinguish model gateway from tool gateway, agent orchestration from identity, guardrails from authorization. Bedrock Gateway limited preview per Dec 1 AI announcement. Other release statuses must be individually checked. |
| AI engineering | Kiro, Strands Agents, MCP, A2A, AWS Context | Distinguish development tool, framework, protocol and context service. Do not put protocols in product registry as vendors. |
| Observability and AI infrastructure | CloudWatch Omni, CloudWatch, Trainium, Graviton, Nitro | Place in reliability or infrastructure context; no new domain creation. Separate roadmap claims from available hardware. |
| Commercial ecosystem | Security Hub Extended, AWS Marketplace, partners | Reuse existing `aws-security-hub` and program evidence. Aug 4 launch described 23 curated partners and ten categories; re-check current roster before treating counts as current. [Aug 4 release](https://aws.amazon.com/about-aws/whats-new/2026/08/aws-security-hub-extended-adds-supply-chain-security/). |

## Public source boundary

[AWS security strategy (Dec 1)](https://aws.amazon.com/blogs/aws/aws-is-making-a-higher-standard-of-security-possible/) and [AWS agent strategy (Dec 1)](https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/) were opened and relevant sections inspected. These are primary vendor sources. Use short paraphrases and links only; no page copies, images, or assumed redistribution license. Rights for reproducing source content not established. Release-source wording for the seven first-slice rows was matched on the actual pages. Confidence medium for scoped vendor descriptions; no independent performance evidence, quota, customer outcomes, pricing guarantees or product parity established. Reviewer: maintainer pending. Each product should be discoverable from the AWS vendor profile and its relevant category; browse back to the landscape.

## Acceptance and next slice

- [x] Existing vendor/category IDs inspected; seven proposed offerings added on research branch with source and claim records.
- [x] Primary release wording inspected; preview vs GA distinguished.
- [ ] Reconcile against all existing/open product changes, review classification and the former AWS Security Agent name; resolve any duplicates before merge.
- [ ] Check catalog integrity, regenerated context if required, typegen, tests, lint, build and relevant profile/category/source routes at PR head. No runtime, local hooks or hosted tests executed by this connector session.
- [ ] Human editorial approval; only then merge through normal governance. No deployment authorized.
- [ ] Next: service-level research on WAF, GuardDuty, Inspector, Security Lake, AgentCore, Guardrails and Credential Broker, using the same existing records, source ledger and claims. Check release availability, billing boundaries, control coverage and explicit Unknowns before typed promotion.
- [ ] Extend the existing guided lesson in a separately reviewed slice; no new learner progress store in the public map.

## Practice exercise

Use a fictional agent that reads a report and submits a refund request. Trace model input, tool selection, workload identity, resource permission, business-rule authorization, logging and a containment decision. Draw which control can block which action and which only provides evidence. Test five synthetic cases (allowed request; excessive refund; expired credential; unregistered agent; missing log). Mark expected outcomes as hypotheses, never tested AWS behavior. Compare specialist alternatives only after identifying a buyer requirement.
