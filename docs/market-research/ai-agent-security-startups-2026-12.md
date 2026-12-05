# AI agent security startups: catalog gaps filled (2026-12-03)

Research candidates only. Data: `lib/data/ai-agent-security-startups-2026-12.ts`.

## Why

A sweep of 2026 launch and funding coverage for AI agent security found seven companies with no vendor record. Most others in the sweep were already recorded: AIR Security, Bay, Capsule, Asymptote Labs, Geordie AI, Runlayer, Cyata, Ent, Straiker, Zenity, Noma, WitnessAI and Astrix. They were not changed.

## Placement (zoom out → zoom in)

Domain: AI and agent security. Buyer problem: enterprises are giving agents real access and need to see and control what they do. Each vendor sits in an existing category; no new category or navigation was added.

| Vendor | Primary category | Adjacent | What coverage says it does |
| --- | --- | --- | --- |
| Onyx Security | `ai-governance` | `agentic-runtime` | "Secure AI control plane": agent discovery and unified control for security, governance and infrastructure teams |
| Tenet Security | `agentic-runtime` | `endpoint-security` | Runtime sensor watching OS, network/API calls and agent reasoning to block harmful actions before they run |
| Ultra Security | `mcp-security` | `agentic-runtime`, `ai-governance` | Sits between agents and MCP servers/connectors: policy, access, logging, anomaly detection |
| Helmet Security | `mcp-security` | `ai-governance` | Finds, monitors and controls agent connections to software and data, focused on MCP |
| Trent AI | `ai-application-security` | `agentic-runtime` | Agents scan an agent's code, dependencies, infra and runtime behavior, then patch and validate |
| Ciphero | `ai-governance` | `ai-data-security` | Monitors and validates AI interactions by people and agents, including shadow AI |
| NewCore | `agent-identity` | `workforce-identity`, `nhi` | Identity platform for humans, machines and agents under one architecture |

Shared categories do not mean direct competition. No capability claims or comparison cells were added; every claim is a vendor-level funding or positioning statement.

## Evidence and uncertainty

- All sources are funding coverage or press releases. News claims are `needs_review`; the Onyx press release is `vendor_published`.
- SecurityWeek AMP pages for Tenet, Helmet, Trent AI and Ciphero show no publication date; `publishedAt` is null.
- No company website was confirmed from a first-party page. Website fields point to the source used, and each record says so in `openQuestions`.
- NewCore round structure conflicts: a single $66M seed (TechCrunch, SecurityWeek) versus $16M seed plus $50M Series A (Globes, unnamed sources). Both are recorded.
- Onyx valuation ($640M) and agent/session counts were seen only in secondary coverage and are not adopted as claims.

## Not added

Older AI security companies that were acquired (Aim Security, Prompt Security, Lakera) were not re-checked in this batch. Prompt Security already appears under SentinelOne in `agentic-endpoint.ts`.

## Open questions

- Onyx: which control points (endpoint, gateway, SaaS API) does it use?
- Tenet: supported agents and operating systems; US headquarters city.
- Ultra and Helmet: gateway or proxy deployment model; overlap with existing MCP security records.
- Trent AI: how much is runtime protection versus build-time scanning and remediation?

## Product records and profiles (added 2026-12-04)

Each of the seven vendors now has one product record (`onyx-platform`, `tenet-runtime`, `ultra-platform`, `helmet-platform`, `trent-platform`, `ciphero-platform`, `newcore-identity`), with low-confidence product claims that reuse the sources above and a step profile in `lib/product-profile.ts`.

- No product name was confirmed on a first-party page, so names are descriptive ("<vendor> platform").
- Deployment and availability are `unknown` for all seven. Where coverage states neither, the record says so.
- Product claims restate the vendor descriptions in funding coverage. They are not capability verification.
