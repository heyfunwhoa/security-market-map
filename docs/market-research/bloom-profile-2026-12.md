# Bloom Security: vendor deep dive

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Owner:** repository maintainer. **Next review:** 2027-01-09, or sooner after a Bloom funding, product or pricing change.

**Catalog records:** vendor `bloom-security` and product `bloom-platform` in [agentic-endpoint.ts](../../lib/data/agentic-endpoint.ts). This page adds three sources and four claims, confirms the website (an open question before), and rewrites the Bloom steps in [product-profile.ts](../../lib/product-profile.ts). No new vendor, product, category or capability.

Everything Bloom does below is **vendor-published** unless marked otherwise. Nothing was tested hands-on. Pilot-check wording is editorial.

## Start broad: the buyer problem

Every app on a laptop now has its own store: browsers, IDEs, AI agents, package managers. Employees and agents install faster than security can review. The buyer question is **what is running on our endpoints, which of it is risky for this particular person, and can we remove or block it without slowing anyone down?** See the [industry and category foundation](industry-category-foundation.md) and [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md).

## What Bloom is

Tel Aviv company that came out of stealth on 30 July 2026 (a funding directory gives 2025 as the founding year; not confirmed by Bloom). It calls itself security for the AI-native endpoint.

| Capability | What Bloom says | Source |
| --- | --- | --- |
| Live inventory | Software, extensions, AI and everything running on endpoints; who built it, what it can access, where it came from; changes tracked in real time | [Homepage](https://bloom.security/) |
| Contextual risk | Marketplace intelligence, static analysis and behavioral sandboxing; risk weighed by user role, data access and other tools on the device | Homepage; [Ynet](https://www.ynetnews.com/business/article/byi71r00sze) |
| Remediation | Removes tools, revokes permissions, fixes configurations, with a preview of who is affected and messages to employees | Homepage |
| Supply chain prevention | Blocks malicious, vulnerable or policy-violating packages and skills across npm, Chrome Web Store and Open VSX | Homepage |
| AI guardrails | Defines what agents may access, execute and transmit; scales over-permissioned MCP servers back to safe defaults | Homepage |

Bloom does not describe its endpoint component on the pages checked. Its [AWS listing](https://aws.amazon.com/marketplace/pp/prodview-lx4vnpwouv3pk) says it integrates with identity, endpoint, MDM, EDR and gateway tools. A HackerNoon headline (not read in full) reports a Cyera integration that ranks AI risk by data sensitivity.

## Zoom in: use cases

| Use case | Pilot check (editorial) |
| --- | --- |
| Find unapproved extensions, plugins and AI tools | Install an unapproved browser extension and an MCP server |
| Rank risk by who uses a tool | Ask for the reasoning on one tool used by two roles |
| Block risky installs | Install a known-malicious npm test package |
| Reduce MCP permissions | Give an MCP server broad scopes and see if Bloom narrows them |
| Clean up the fleet | Run a removal on a pilot group |

Per-action blocking of a running agent's tool calls is not described.

## Pricing

No public price. Bloom is on AWS Marketplace with an upfront-commitment contract and no reviews as of 2026-12-09.

## Customer proof

| Customer | Evidence | Source |
| --- | --- | --- |
| Elevate Textiles | CISO quote on tool behavior varying by user and configuration | Homepage |
| Unnamed HCM company | VP and CISO quote | Homepage |
| Unnamed Fortune 1000 | CISO quote on EDR missing MCP servers and extensions | Homepage |
| Unnamed | Deployed at dozens of large enterprises in the US and Europe at launch | Ynet, from the company |

## Company, funding and team

| Item | Detail | Source |
| --- | --- | --- |
| Founders | Itay Keren, CEO (Palo Alto Networks, Dig Security, Demisto); Ofir Balassiano, CPO (led Cortex cloud posture research at Palo Alto Networks; Dig Security, XM Cyber); Itay Frishman, CTO (built AISPM and DSPM at Palo Alto Networks and Dig Security) | [About](https://bloom.security/about) |
| Funding | $20M seed led by Glilot Capital and Ten Eleven Ventures, with Okta Ventures, Runtime Ventures and founders of Dig, Demisto, Talon and Snyk | Ynet |
| Team | 30 staff at launch, many from Dig Security | Ynet |

## Hiring and go-to-market signals

Search shows open product manager and security researcher roles on bloom.security; the About page points applicants to a jobs inbox. No sales roles were found.

## Where Bloom sits (editorial)

Bloom is closest to Glow: both start from everything installed on the endpoint and add AI controls, remediation and supply chain prevention, which reaches an endpoint-control budget. Bloom leans on per-user context for risk. Neither Bloom page checked describes deciding individual agent actions before they run the way Bay, Glow, Knostic and Backslash do. This is a scope note, not a feature comparison.

## What isn't public

- The endpoint component and how it deploys.
- Which agents it controls at runtime.
- Price and pricing unit.
- Audit trail and retention.

## Zoom back out

Return to [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) to compare inventory-led platforms with in-agent enforcement.

## Review metadata

| Field | Value |
| --- | --- |
| Pages read in full | bloom.security home and about; AWS listing; Ynet launch article |
| Not checked | Careers postings, Cyera announcement, Okta blog (already in catalog), docs |
| Reviewer | Pending |
