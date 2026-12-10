# AI agent security vendor batch (2026-12-10)

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-10. **Next review:** 2027-01-10.

Records: [agent-security-vendor-batch-2026-12-10.ts](../../lib/data/agent-security-vendor-batch-2026-12-10.ts). Adds 16 vendors and 18 products. Two of the products sit under vendors the catalog already had: Nightfall MCP Gateway and Legit VibeGuard 2.0. The batch also adds 60 sources and 60 claims. No new categories, capabilities or navigation.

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

## Zoom back out

- [Agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) · [AI agent security peers](ai-agent-security-peers-2026-12.md) · [Bay use cases and pricing](https://security-market-map.vercel.app/products/bay-platform)
