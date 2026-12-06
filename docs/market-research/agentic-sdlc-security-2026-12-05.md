# Agentic SDLC security evolution: GitGuardian and Kiro

Status: candidate research, reviewed 2026-12-05; not a published catalog claim or independent product test.
Owner: Stack Atlas. Delivery: [KRU-408](https://linear.app/krusty/issue/KRU-408/stack-atlas-agentic-sdlc-security-evolution-gitguardian-kiro-evidence).
Technical evidence: [Secret Scanning Atlas companion](https://github.com/heyfunwhoa/secret-scanning-atlas/blob/docs/agentic-secrets-research-2026-12-05/docs/agentic-secrets-comparison-pilot.md) (review branch; use merged permalink after approval).

## Plain-language model

An AI coding agent can both create code and operate tools. A scanner can help the agent find secrets, but a separate control must constrain the agent's own exposure of secrets. MCP provides a tool interface, not a security boundary. CLI executes a tool; a skill provides instructions; a hook intercepts a supported event; a policy determines whether an operation is allowed. A credential broker can authorize a request without returning a credential to the model. Existing repository and CI controls remain relevant.

## Evidence and interpretation

AWS APN's [2026-11-17 article](https://aws.amazon.com/blogs/apn/detect-secrets-before-they-ship-with-the-gitguardian-power-for-amazon-kiro/) documents an integration combining ggshield scans and GitGuardian incident access through MCP in Kiro. AWS recommends its managed secrets service for applicable replacement credentials and IAM roles for AWS access keys. The examples are illustrative, not customer deployment evidence. The article is coauthored by partner representatives and is promotional, not independent validation.

GitGuardian's [AI Hooks documentation](https://docs.gitguardian.com/endpoint-protection/ai-hooks) separately describes checks on prompts, tool requests and responses with assistant-dependent intervention. Its [2026-09-25 release](https://docs.gitguardian.com/releases/saas/2026/09/25/changelog) documents different local-transcript behavior. This supports distinguishing agent-invoked security from interception of agent interactions. Neither source proves coverage of arbitrary applications or every egress path.

Interpretation: software creation and tool execution increasingly coexist in the same environment. The exposure window can start before a Git commit, and the buyer may need application security, endpoint security, identity and data governance together. This is a hypothesis about buyer needs, not a measured TAM, universal trend, competitive ranking or proof of budget ownership.

## Cross-cutting classification proposal

Use existing domain/category/capability and product relationships, not a new mutually exclusive market.

| Layer | Buyer question | Candidate existing domain |
| --- | --- | --- |
| Secret detection and validation | What leaked, where, and is it usable? | Secrets security / AppSec |
| Preventive controls | Can a covered action be blocked? | AppSec / endpoint security |
| Interaction protection | Can sensitive prompts, tool requests or responses be intercepted? | AI security / DLP |
| Identity and authorization | Which principal may act and with what scope? | IAM / NHI |
| Credential brokering and rotation | Can access be short-lived without revealing a secret? | Secrets management / identity |
| Runtime constraints | What can the agent execute or transmit? | Infrastructure / AI runtime security |
| Assurance | Can we demonstrate enforcement, audit and recovery? | Governance |

Separate capability, protected surface/artifact, integration mechanism, enforcement, edition, deployment and data boundary. A CLI made callable by an agent is not a new detector. A hook is not a guarantee of blocking. An MCP server is not necessarily an enforcement point.

## Buyer decision and discovery

Scenario: a coding agent reads configuration while debugging a service and a credential appears in the returned output. Which controls would prevent the value reaching the model, another tool, local logs, or the repository? Ask AppSec, platform engineering, IAM and endpoint security who owns each control, who can approve configuration, and who can revoke a credential. Ask for a synthetic redacted trace, negative tests, failure policy and actual deployment scope. Budget owner remains unknown until discovery. Compare against local scanning and independent repository controls, not just competing products.

## Partner and commercial context

AWS APN identifies GitGuardian as an AWS partner and links its Marketplace offering. Record a documented technology/distribution relationship; no claim about co-sell eligibility, deal registration, revenue, adoption or customer wins. Partner Atlas owns commercial alliance intelligence, cloud ecosystem programs and joint GTM motions as well as territory/account alignment. Link the AWS–GitGuardian relationship to the Partner Atlas alliance workstream (KRU-337); Stack Atlas remains the owner of technical integration claims and product identities. Do not duplicate mutable facts or infer enrollment or co-sell eligibility.

## Evidence governance and next steps

Sources above were read 2026-12-05. Confidence: high for the stated vendor documentation, unknown for real-world enforcement, deployment/entitlements and outcomes. Link/paraphrase only; reproduction rights unreviewed. Recheck on source change or within 90 days. Do not import vendor performance numbers without their definitions and methodology. Maintain the existing catalog review gate and source verification standard.

Reuse the coding-agent attack-path walkthrough and GitLab SDLC pilot (KRU-407); extend the existing market catalog only after schema and evidence review. Technical Docs Platform KRU-137 owns shared agent security requirements; Builder Academy owns synthetic labs; Content Studio KRU-405 owns an editorial candidate. Use the existing research engine for monitoring releases, hook compatibility, MCP/skills, identity and prevention; no new scheduler or infrastructure in this change.
