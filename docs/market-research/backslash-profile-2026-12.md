# Backslash Security: vendor deep dive

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Owner:** repository maintainer. **Next review:** 2027-01-09, or sooner after a Backslash funding, product or pricing change.

**Catalog records:** vendor `backslash-security` and product `backslash-agentic-endpoint` in [agentic-endpoint.ts](../../lib/data/agentic-endpoint.ts). This page adds three sources and four claims and rewrites the Backslash steps in [product-profile.ts](../../lib/product-profile.ts). No new vendor, product, category or capability.

Everything Backslash does below is **vendor-published** unless marked otherwise. Nothing was tested hands-on. Pilot-check wording is editorial. Backslash also publishes comparisons of competitors; treat those as competitor-authored.

## Start broad: the buyer problem

An AI agent on a laptop is never one thing: it is a model plus MCP servers, skills, hooks, plugins and the credentials of the person who started it. The buyer question is **what agentic components run on our endpoints, which combinations open an attack path, and can we stop a drifting agent before it acts?** See the [industry and category foundation](industry-category-foundation.md) and [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md).

## What Backslash is

Tel Aviv company founded in 2022 that started in AppSec and "vibe coding" security and now calls itself the agentic AI endpoint security platform.

| Piece | What Backslash says | Source |
| --- | --- | --- |
| Agentless discovery | Script pushed through MDM that runs, reports and exits | Existing catalog claim (Backslash explainer) |
| On-host sensor | Optional; needed for inline prevention | Existing catalog claim |
| Agentic Fabric Graph | Maps agents, MCP servers, models, skills, hooks and connectors, and finds attack paths across them | [Homepage](https://www.backslash.security/) |
| Policies | Hundreds of built-in rules plus AI-drafted and custom ones, scoped by user, team, endpoint, component and action | Homepage |
| Runtime protection | Blocks risky actions inline before execution; flags drift from the agent's original intent | Homepage |
| Forensics | Traces prompt → agent → tool call → outcome; evidence for EU AI Act, NIS2, DORA and SOC 2 | Homepage |

Agents shown on the homepage: Claude Code, Cursor, Codex, Devin and Antigravity. Homepage demo panels show an 8 ms average decision and 400-day trace retention; those are illustrations, not published figures.

## Zoom in: use cases

| Use case | What Backslash says | Pilot check (editorial) |
| --- | --- | --- |
| Discover | Every endpoint, agent, model, MCP server, hook, plugin and skill, plus identities, permissions and network paths | Compare its count with your MDM software inventory |
| Vet | Vulnerable components, excessive permissions, local network access, personal accounts, shadow IT | Connect an agent with a personal account |
| Govern | Built-in, AI-drafted and custom policies scoped to user, team or action | Draft one rule with AI and review what it blocks |
| Protect | Inline blocking of code execution, credential access, privilege escalation and data destruction | Plant a hidden instruction in a test GitHub issue |
| Investigate | Full trace per session with compliance evidence | Export one blocked session |

## Pricing

No public price and no AWS Marketplace listing found. The homepage offers a free "AI endpoint exposure assessment" (read-only, nothing to install, no data retained).

## Customer proof

| Customer | Evidence | Source |
| --- | --- | --- |
| Happy Returns (a UPS company) | Deployed across all Mac and Windows endpoints in under 30 days; blocks unapproved models; head of security named | [Case study](https://www.backslash.security/case-studies/happy-returns) |
| Watershed | Head of security quoted on vulnerability triage and AI coding governance | [Series A release](https://www.backslash.security/press-releases/backslash-security-raises-19m-series-a-to-secure-vibe-coding-boom-in-the-enterprise-bolsters-board-with-cybersecurity-industry-leader) |

## Company, funding and team

| Item | Detail | Source |
| --- | --- | --- |
| CEO | Shahar Man, co-founder | Series A release |
| Funding | $8M seed, then $19M Series A (Feb 2026) led by KOMPAS VC with Maniv, Artofin, StageOne and First Rays; $27M total per SecurityWeek (one directory says $29M) | Series A release; existing catalog claim |
| Board | Ron Zoran, former CyberArk CRO, joined as an independent director | Series A release |
| Field CTO | Gil Friedman spoke at Black Hat USA 2026 | Backslash video page (title only) |

## Hiring and go-to-market signals

The [careers page](https://www.backslash.security/careers) lists three R&D roles (applied data science, head of research, senior full-stack engineer), on-site in Tel Aviv. No sales roles were listed; the Series A release says the money goes to US and European go-to-market. Backslash is at Black Hat Europe 2026 (booth 1423).

## Where Backslash sits (editorial)

Backslash overlaps with Bay, Glow and Knostic on agent inventory and pre-run blocking. Its distinct angle is the attack-path graph across agent components and compliance evidence for EU regulations. Like Glow, it splits a scan-and-exit discovery mode from an optional sensor that enforces. This is a scope note, not a feature comparison.

## What isn't public

- Price and pricing unit.
- Sensor footprint, OS support and latency.
- Default retention.
- Customer count.

## Zoom back out

Return to [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) to compare scan-and-exit discovery with permanent agents.

## Review metadata

| Field | Value |
| --- | --- |
| Pages read in full | backslash.security home, careers, Happy Returns case study, Series A release |
| Not checked | Docs, trust center, competitor comparison pages, Black Hat video |
| Reviewer | Pending |
