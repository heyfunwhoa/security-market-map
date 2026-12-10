# API, AI usage and credential security: seven vendor profiles

Research candidate, 2026-12-09. Owner: Kristen Aing; human review pending. Suggested recheck: 2027-01-09 or on product/ownership/packaging changes. Public-source synthesis only; no customer evaluation, private scoring, or procurement details reproduced. Category and buyer placements are editorial hypotheses, not product parity or performance rankings.

## Buyer decision

Where is the control point for an API, workforce AI session, developer agent, SaaS application or exposed credential? What does the control observe, what can it change, and what evidence reaches the next owner?

| Existing vendor / product | Control point and public-source action | Buyer / category (editorial) | Evidence to request and boundary |
| --- | --- | --- | --- |
| [Cloudflare](https://stack.kristenaing.com/vendors/cloudflare) / API Shield API Discovery; Cloudflare One DLP | DLP documentation describes inspection of web traffic, SaaS files and AI prompts for sensitive data ([official docs](https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/)). | Network security, data security; DLP, AI data security, API security | Policy match and inspected path; confirm add-on, TLS inspection, connected apps and bypass coverage. No assertion of repository-wide credential verification. |
| [Kong](https://stack.kristenaing.com/vendors/kong) / Kong Gateway, Kong AI Gateway | Kong Gateway routes requests as an extensible reverse proxy ([gateway docs](https://developer.konghq.com/gateway/)). | Platform engineering, API infrastructure; API security adjacent to AI gateway | Route and policy configuration; confirm ingress/egress placement and plugins. Routing is not proof of dedicated API attack detection. |
| [Wallarm](https://stack.kristenaing.com/vendors/wallarm) / API Security, API Attack Surface Management | Filtering node analyzes traffic and applies rules; cloud component builds inventory and processes metrics ([API Security docs](https://docs.wallarm.com/about-wallarm/api-security-overview/)). | AppSec, API security; API security, WAAP | Discovered endpoint, attack event and mitigation mode; verify traffic actually traverses the control. External discovery is not inline protection. |
| [SentinelOne](https://stack.kristenaing.com/vendors/sentinelone) / Prompt Security | Product page describes AI usage inventory, sensitive-data redaction and agent/MCP governance ([AI Usage Control; Agentic AI Security](https://www.sentinelone.com/platform/securing-ai-prompt/)). | AI governance, data security, AppSec; AI data security, shadow AI | Policy action and supported client; establish scope separately for browser, IDE, CLI and custom AI apps. |
| [Palo Alto Networks](https://stack.kristenaing.com/vendors/palo-alto-networks) / Cortex AES (formerly Koi) | Product page describes discovery of models, MCP servers and extensions and policy-based removal of risky software ([Cortex AES](https://www.paloaltonetworks.com/cortex/agentic-endpoint-security)). | Endpoint security, developer security; agentic endpoint and supply chain | Endpoint inventory, policy enforcement and sensor deployment; confirm separate AIRS entitlement and supported platforms. Preserve existing product ID palo-alto-koi. |
| [Grip Security](https://stack.kristenaing.com/vendors/grip) | Homepage describes linking an app inventory to identities ([Grip homepage](https://www.grip.security/)). | SaaS security, IAM, AI governance; SSPM and shadow AI | App-to-identity attribution and remediation handoff; confirm agent inventory and enforcement granularity. Inventory does not establish credential verification or NHI decommissioning. |
| [Truffle Security](https://stack.kristenaing.com/vendors/truffle-security) / TruffleHog | OSS README describes searching for credentials in supported sources and classifying verification results ([TruffleHog repository](https://github.com/trufflesecurity/trufflehog), Quick Start and Usage). | AppSec, DevSecOps; secrets detection | Finding provenance and verification state; remediation requires issuer/application owner handoff. Do not generalize OSS coverage to enterprise entitlements, or discovery to inline DLP. |

## Cross-market discovery questions

- Inbound API protection: which published or internal routes need discovery, authentication policy and abuse mitigation?
- Outbound APIs: which clients make third-party calls and which gateway, proxy or endpoint sees them? Can traffic bypass it?
- Workforce and developer AI: which chat, IDE, CLI, local model and agent sessions are in scope? What controls operate before data leaves the workstation?
- DLP: what data types, channels, actions and exceptions are required? How is enforcement demonstrated?
- SaaS and AI inventory: how are app instances, users, service identities, agent owners and permissions linked?
- Agent execution: can the control discover an agent, govern a tool call, enforce authorization or stop an action? Test separately.
- Secret discovery: which sources can be scanned, which credential types can be verified and who owns revocation/rotation?

These questions are editorial evaluation prompts. Unknowns remain unknown; no product receives a numeric coverage score. The controls may complement one another or overlap on a specific path, without constituting direct competitors.

## Catalog and evidence boundary

All seven names resolve to existing vendor records. Add only the distinct missing products Cloudflare One DLP, Kong Gateway and Wallarm API Security, and a new public-source claim on the existing Prompt Security record. Keep Koi, Grip and TruffleHog stable. Source entries for the three new products and Prompt Security are in `lib/data/api-ai-controls-2026-12.ts`; existing products and claim IDs are not duplicated. Official sources above were inspected on 2026-12-09; no hands-on tests were run. Public documentation and vendor marketing establish vendor-published descriptions, not independent validation. No publication dates assumed where unknown. Links and paraphrases only; respect original licenses and terms. Human review and repository checks required before merge. For detector-level coverage, defer to [Secret Scanning Atlas](https://secrets.kristenaing.com/) rather than duplicating the detector catalog.
