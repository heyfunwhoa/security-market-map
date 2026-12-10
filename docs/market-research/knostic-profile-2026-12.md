# Knostic: vendor deep dive

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Owner:** repository maintainer. **Next review:** 2027-01-09, or sooner after a Knostic funding, product or pricing change.

**Catalog records:** vendor `knostic` and product `knostic-kirin` in [agentic-endpoint.ts](../../lib/data/agentic-endpoint.ts). This page adds three sources and four claims, marks the earlier third-party deployment claim as superseded, records a conflict between Knostic's own pages, and rewrites the Knostic steps in [product-profile.ts](../../lib/product-profile.ts). No new vendor, product, category or capability.

Everything Knostic does below is **vendor-published** unless marked otherwise. Nothing was tested hands-on. Pilot-check wording is editorial.

## Start broad: the buyer problem

Developers run coding agents that install skills, MCP servers and extensions and then act with the developer's access. The buyer question is **which agent components are on our developers' machines, are any of them malicious, and can we stop a risky agent action before it runs?** See the [industry and category foundation](industry-category-foundation.md) and [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md).

## What Knostic is

Herndon, Virginia company founded in 2023 by Gadi Evron (CEO) and Sounil Yu (CTO). It started with "need-to-know" access controls for Microsoft 365 Copilot and Glean, and now calls itself the control plane for agentic AI on the endpoint. Two products:

| Product | What Knostic says | Source |
| --- | --- | --- |
| Kirin | Runs alongside the agent and checks each action against policy before it runs; blocks prompt injection, destructive commands, secrets in prompts, unapproved MCP servers and malicious packages | [Kirin](https://www.knostic.ai/kirin) |
| AgentMesh | Scans skills, MCP servers and VS Code extensions and gives each a dangerous, risky or clean verdict; lookup by SHA-256 and a REST API | [Homepage](https://www.knostic.ai/) |

**How it deploys** ([pricing FAQ](https://www.knostic.ai/pricing)): a user-space client (no admin rights) for Claude Code and Claude Cowork that works with agent hooks, and an IDE extension for Cursor and VS Code that needs the client for shadow AI visibility. Pushed through MDM or installed by developers. Starts in Monitor mode. macOS and Windows; Linux in beta. The client watches network traffic to find shadow AI (browser chatbots, local models, unsanctioned APIs); that discovery is visibility-only.

**Conflict to raise:** the pricing FAQ lists Claude Code, Claude Desktop and Cowork, Cursor, Windsurf and VS Code with Copilot as supported and puts Codex and Gemini CLI on the roadmap. The Kirin page lists Codex, JetBrains, Devin Desktop and Gemini CLI as supported. The catalog records both claims as conflicting.

## Zoom in: use cases

| Use case | What Knostic says | Pilot check (editorial) |
| --- | --- | --- |
| Shadow AI discovery | Finds AI tools, local models and MCP servers by watching network traffic to AI services | Install Ollama and an unapproved MCP server on a test laptop |
| Detection and response | Blocks, downgrades or sends risky agent actions to a person | Run `DROP TABLE` through Claude Code in Monitor, then Enforce |
| Posture management | One policy across Claude Code, Cursor and Copilot settings; flags auto-approve and config drift | Turn on auto-approve and see if it is flagged |
| Agentic supply chain | AgentMesh verdicts; Kirin blocks dangerous items before install | Install a skill with a hidden instruction |
| AI SDLC | Flags hallucinated and vulnerable packages; secure-coding rules and automatic threat modeling | Ask the agent to install a known-malicious npm package |

## Pricing

Public, per user per month ([pricing](https://www.knostic.ai/pricing)):

| Plan | Price | Notes |
| --- | --- | --- |
| Kirin Free | $0 | 1–5 users; scanning, policies, MCP and extension scanning |
| Kirin Team | $15 per user | Dashboard, org policy, RBAC, audit logs; advanced detection is an add-on |
| Kirin Enterprise | Contact sales | Policy groups, SSO, SIEM and Slack, compliance reporting |
| AgentMesh Premium | $15 per user | Full catalog, 300 API calls a month, Kirin included |
| AgentMesh Pro | $850 per user | Unlimited API, Kirin included |

Team and Enterprise come with a 14-day trial. Knostic's [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-getagmcc7jdbo) is for its earlier Copilot readiness product, not Kirin.

## Customer proof

No named Kirin customer was found on the pages checked. The homepage shows awards: RSAC Launch Pad (2024), Black Hat Startup Spotlight (2024), a "Cool Vendor" award in AI cybersecurity (2025; the awarding firm is not named on the page), RSAC Innovation Sandbox top 10 (2025) and SINET16 (2025).

## Company, funding and team

| Item | Detail | Source |
| --- | --- | --- |
| Founders | Gadi Evron, CEO (founded Cymmetria, led PwC's Cyber Security Center, CISO of Israel's National Digital Authority); Sounil Yu, CTO (created the Cyber Defense Matrix; former Bank of America chief security scientist and JupiterOne CISO) | [About](https://www.knostic.ai/about) |
| Seed | $11M led by Bright Pixel Capital with SVCI, DNX Ventures and Seedcamp, March 2025; $14M total at that point | [CTech](https://www.calcalistech.com/ctechnews/article/hym223soyg) |
| Sandbox SAFE | $5M as a 2025 RSAC Innovation Sandbox finalist; about $19M total and about 30 staff by June 2025 | [Virginia Business](https://virginiabusiness.com/knostic-raises-16m-to-secure-generative-ai-data/) |
| Research | Steady blog of malicious MCP packages, skills and Hugging Face models (e.g. an MCP "config doctor" that drops an infostealer, Nov 2026) | [About](https://www.knostic.ai/about) |

Later funding was not found.

## Hiring and go-to-market signals

No careers page was found on knostic.ai. A free tier and $15 per-user pricing point to a bottom-up, developer-led motion alongside enterprise sales.

## Where Knostic sits (editorial)

Knostic is a coding-agent and agent-supply-chain tool sold per developer. It overlaps with Bay and Glow on pre-run decisions and MCP and skill vetting, but does not describe browser AI controls, cloud workspaces or software allowlisting beyond agent components. Its published per-user price is the lowest of the vendors profiled so far. This is a scope note, not a feature comparison.

## What isn't public

- Which agents are supported today, given the conflicting pages.
- Customer names and counts for Kirin.
- Funding after mid-2025, and headcount now.
- Log retention.

## Zoom back out

Return to [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) to compare in-agent enforcement with other approaches.

## Review metadata

| Field | Value |
| --- | --- |
| Pages read in full | knostic.ai home, Kirin, pricing, about; AWS listing; CTech; Virginia Business |
| Not checked | AgentMesh page, docs, trust center, LinkedIn, blog posts |
| Reviewer | Pending |
