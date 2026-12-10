# AI agent security vendor batch (2026-12-10)

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-10. **Next review:** 2027-01-10.

Records: [agent-security-vendor-batch-2026-12-10.ts](../../lib/data/agent-security-vendor-batch-2026-12-10.ts). Adds 40 vendors and 42 products in two passes, one of 16 vendors and one of 24 (see the Exa section below). Two of the products sit under vendors the catalog already had: Nightfall MCP Gateway and Legit VibeGuard 2.0. The batch also adds 60 sources and 60 claims. No new categories, capabilities or navigation.

## Zoom level and placement

- **Domain:** AI and agent security.
- **Scope:** vendors in Bay's classification that the catalog didn't have yet. Bay's product is placed in agentic runtime enforcement, with endpoint control, endpoint security and MCP security as adjacent categories. See the [Bay profile](bay-ghosteye-profiles-2026-11.md) and [deployment models](agentic-endpoint-deployment-models-2026-11.md).
- **Buyer question:** which tools can see agents and their tools, and decide on an action before it runs? Where does that decision happen: on the device, inside the agent, or in a gateway?
- **Zoom out:** [agentic runtime enforcement](https://security-market-map.vercel.app/categories/agentic-runtime) and [MCP and tool security](https://security-market-map.vercel.app/categories/mcp-security).

## Vendors

| Vendor | Product record | Primary category | Deployment (vendor-reported) | Blocks before run? | Funding (as reported) |
|---|---|---|---|---|---|
| Evoke Security | `evoke-platform` | Agentic runtime | Endpoint, gateway, SaaS API, browser | Yes (vendor claim) | Not stated |
| Metano | `metano-platform` | Agentic runtime | Endpoint agent, native hooks | Yes (vendor claim) | $12 million seed round, November 19, 2026 |
| Highflame (formerly Javelin) | `highflame-agent-control` | Agentic runtime | Gateway, endpoint agent | Yes (vendor claim) | Not stated |
| Legit Security | `legit-vibeguard` | Agentic runtime (coding agents) | Endpoint agent | Yes (vendor claim) | Not stated |
| Vijil | `vijil-dome` | Agentic runtime (built agents) | In-process hooks, gateway, open source | Yes (vendor claim) | $23 million total; latest $17 million Series A, November 25, 2025 |
| Radware | `radware-agentic-ai-protection` | Agentic runtime | Endpoint agent (per vendor) | Yes (vendor claim) | Not stated |
| Marquor | `marquor-decision-assurance` | Agentic runtime | SDK in the agent | Yes (vendor claim) | Not stated |
| BlueFlag Security | `blueflag-platform` | AI coding assistant security | SaaS API | Not stated | $28 million total; Series A in March 2026. |
| Rig Security | `rig-platform` | ITDR | Endpoint agent | Yes (vendor claim) | $12 million seed round (September 29, 2026) |
| Saf3AI | `saf3ai-platform` | AI governance | SaaS | Yes (vendor claim) | Not stated |
| Airia | `airia-platform` | AI governance | Gateway | Yes (vendor claim) | $100 million total; latest round/investment: $100 million from co-founder John Marshall (September 16, 2025) |
| Arcade.dev | `arcade-runtime` | Agent identity | Gateway / runtime | Yes (vendor claim) | $72 million total; latest round: $60 million Series A (June 15, 2026) |
| Permit.io | `permit-mcp-gateway` | MCP security | Gateway | Yes (vendor claim) | $14 million total; latest: $8 million Series A, February 2024. |
| Nightfall AI | `nightfall-mcp-gateway` | MCP security | Gateway | Yes (vendor claim) | $60.3 million total; latest: $40 million Series B, August 10, 2022. |
| NetFoundry | `netfoundry-mcp-gateway` | MCP security | Gateway, open source | Yes (vendor claim) | $12 million (April 28, 2025; latest and first disclosed venture round) |
| TrueFoundry | `truefoundry-mcp-gateway` | MCP security | Gateway | Yes (vendor claim) | $21 million total financing; latest round was a $19 million Series A (February 6, 2025) |
| Solo.io | `solo-agentgateway` | MCP security | Gateway, open source | Not stated | $135 million Series C (October 7, 2021) |
| Barndoor AI | `barndoor-gateway` | AI gateway | Gateway | Yes (vendor claim) | $13.6 million total; latest round: $13.6 million Series Seed (May 20, 2025) |

## Reading it (editorial)

- **Closest to Bay's on-device approach:** Evoke, Metano, Legit VibeGuard 2.0, and Radware as far as its pages describe it. Each says it discovers agents and their tools on devices and acts on risky actions. None is established as a direct substitute. That depends on the buyer scenario, and on coverage that nobody has tested.
- **Inside the agent or its build:** Vijil and Marquor work in code that the customer's own agents run. They fit agents a company builds, not tools employees install.
- **Gateways:** Permit, Nightfall, NetFoundry, TrueFoundry, Solo.io, Barndoor, Arcade and Airia control MCP or agent traffic in the network path. As the deployment note explains, gateways miss local actions such as stdio MCP servers and shell commands. That usually makes them a complement to an on-device tool, not a replacement.
- **Identity and developer-risk angles:** Rig separates agent activity from the human identity it runs under. BlueFlag records developer and coding-agent risk; the pages read don't say it blocks actions before they run.

## Evidence and limits

- Profiles come from each vendor's own pages plus one news or press source where one exists. A Firecrawl research agent read them. Metano and Evoke were spot-checked by hand. Every capability claim is vendor-reported and untested.
- Funding figures are as reported and may be out of date. Nightfall, Permit.io, Solo.io, TrueFoundry and NetFoundry show older company-level rounds.
- Radware's "endpoint agent" deployment and Saf3AI's prompt-injection blocking come from marketing pages only.
- Not added: TrueFoundry's LLM gateway, Docker MCP Gateway, and open-source-only projects. They need their own scoping.


## Exa discovery sweep (same day)

An Exa research run looked for companies in the same scope. The 180 vendors the catalog already holds in AI security categories were excluded from the search. It returned 26. **24 were added** as vendor and product records: 24 vendors, 24 products, 49 sources and 26 claims. Two were left out:
- **Reevus** has a contact-only page.
- **RAD Security**'s homepage describes an AI SOC product, not control of agents.

| Vendor | Product | Primary category | HQ (vendor-stated) | Funding (as reported) |
|---|---|---|---|---|
| Agent Sentinel | Agent Sentinel Runtime Authority / hosted MCP gateway | Agentic runtime | Singapore, Singapore | Not stated |
| Cortexa Labs | Paladin | Agentic runtime | Charlotte, North Carolina, United States | Angel investment from Fusen; amount and announcement date not publicly disclosed in the sources reviewed (official site says backed by Fusen). |
| Delphi Security | Delphi Core / xAIDR | Agentic runtime | Toronto, Ontario, Canada | Not stated |
| Denovo Security | Denovo AI Safety / Agent Action Control | Agentic runtime | Alexandria, Virginia, United States | Not stated |
| Ferentin | Ferentin AI Security / Service Edge | Agentic runtime | San Francisco, California, United States | Not stated |
| Harden | Harden Runtime Security / AI Firewall | Agentic runtime | Palo Alto, California, United States | Not stated |
| HikmaAI | HikmaAI Intelligent Gateway and HikmaEdge | Agentic runtime | Pula, Sardegna, Italy | €700,000+ angel investment reported by its co-founder in June 2026, following a €500,000 pre-seed SAFE announcement in September 2025. |
| Prismor | Prismor AI Agent Security Control Plane | Agentic runtime | San Francisco, California, United States | Undisclosed venture funding reported; Founders, Inc. is listed as its backer. |
| RuntimeAI | RuntimeAI Control Plane | Agentic runtime | San Francisco, California, United States | Pre-seed round, amount and investors undisclosed (reported date 2025-07-01). |
| Shrike Security | Shrike Runtime Guard / Action Governance | Agentic runtime | Dallas, Texas, United States | Not stated |
| Track Security | Track | Agentic runtime | Tel Aviv, Israel | Not stated |
| Waxell | Waxell Observe, Enforce, Runtime, MCP Gateway and Endpoints | Agentic runtime | Philadelphia, Pennsylvania, United States | Not stated |
| WhiteFin | WhiteFin Authority Layer / ToolGuard | Agentic runtime | Rishon LeZion, Central District, Israel | Not stated |
| Wingback Security | Wingback AI Detection & Response | Agentic runtime | Sunnyvale, California, United States | Not stated |
| HARBA | HARBA AI-SPM / Endpoint AI Proxy | Endpoint control | Not stated | Not stated |
| Identra | IDENTRA AI | Endpoint control | San Francisco, California, United States | Suraksha Catalyst identifies the company as a portfolio investment; amount and round undisclosed. |
| AgentBouncer | AgentBouncer MCP Protection SDK / Gateway | MCP security | Not publicly disclosed | Not stated |
| BlueRock | BlueRock Agentic Security Platform | MCP security | San Mateo, California, United States | $25 million Series A backed by Mayfield and Wing Venture Capital, reported by September 2026. |
| DeepintShield | DeepintShield AI Gateway, Runtime Guardrails, Agentic Security and MCP Gateway | MCP security | Bengaluru, Karnataka, India | Not stated |
| Gopher Security | Gopher Secure AI Control Plane | MCP security | Fremont, California, United States | Not stated |
| Impart | Impart Runtime Protection / MCP Protection / Agent Protection | MCP security | San Francisco, California, United States | $12 million Series A, announced June 5, 2025; led by Madrona. |
| KAiZAI | KAiZAI Enterprise MCP | MCP security | United States | Not stated |
| Qubra | Qubra MCP Security Gateway / Autonomous Guardrail | MCP security | Chappaqua, New York, United States | Not stated |
| Whiteswan | Whiteswan Agentic Gateway / Inline Authorization Engine | MCP security | Belmont, California, United States | $1.4 million pre-seed, July 2023, reported by Mandos; PitchBook instead reports a $1.5 million seed round in July 2023. |

**Reading it (editorial):** most of these are small and early, and few have independent coverage. BlueRock ($25M Series A) and Impart ($12M Series A) are the most established. Most are gateways or control planes in the network path. Only Identra, HARBA, HikmaAI (HikmaEdge) and Waxell describe software on employee devices, which is closest to Bay's approach.

**Evidence:** descriptions come from each vendor's own site, summarized by the research agent. I spot-checked BlueRock and Waxell by hand. Treat every capability as a vendor claim and every funding figure as unconfirmed.

## Zoom back out

- [Agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) · [AI agent security peers](ai-agent-security-peers-2026-12.md) · [Bay use cases and pricing](https://security-market-map.vercel.app/products/bay-platform)

## Source follow-up and Harba name disambiguation

| Record | Buyer question and evidence |
| --- | --- |
| Waxell | Who supplies the service? The August 24, 2026 agreement identifies CallSine LLC as the entity doing business as Waxell. The platform profile retains its separate product evidence. [Master Service Agreement, opening paragraph](https://waxell.dev/legal/msa) |
| HikmaAI | Where does enforcement happen? The vendor describes a customer-hosted gateway for supported traffic routed through it. Assessments run out of band. The platform page also describes air-gapped operation. Deployment sizing depends on the customer environment. [Platform architecture](https://hikmaai.io/en/platform/) |
| Harba (harba.ai) | Can an operations team approve a CRM change and inspect what its AI workflow did? Harba implements managed workflows across business systems. Its Pipelines can pause at configured approval steps and expose run details. The Atlas placement under AI governance and adjacent agent observability covers those in-product controls. Retention and export terms remain open. [Platform](https://harba.ai/) · [Execution and run history](https://harba.ai/technical) |
| HARBA (harba.net) | The existing endpoint-control record describes an AI security posture platform with an endpoint proxy. It retains vendor ID `harba`. The managed workforce platform uses `harba-ai`; its website terms identify Barley Digital Limited as the operator. [Endpoint platform](https://harba.net) · [Harba.ai website terms](https://harba.ai/terms) |

Reviewed pages were read on December 10, 2026 UTC. Capability statements are vendor-published. Each profile links back to its category in the landscape. The Stack Atlas maintainer owns the next source review on January 10, 2027, or earlier if the product scope, agreement or trading name changes.
