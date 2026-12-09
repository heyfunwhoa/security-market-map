# Harmonic Security: vendor deep dive

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Owner:** repository maintainer. **Next review:** 2027-01-09, or sooner after a Harmonic funding, product or pricing change.

**Catalog records:** vendor `harmonic-security` and product `harmonic-platform` in [agentic-endpoint.ts](../../lib/data/agentic-endpoint.ts). This page adds three sources and four claims, updates the open questions, and rewrites the Harmonic steps in [product-profile.ts](../../lib/product-profile.ts) (one step had cited a superseded claim). No new vendor, product, category or capability.

Everything Harmonic does below is **vendor-published** unless marked otherwise. Nothing was tested hands-on. Pilot-check wording is editorial.

## Start broad: the buyer problem

Employees paste work data into AI tools, often through personal accounts, and now hand tasks to agents that call business systems. The buyer question is **what AI is our workforce using, for what, with which data, and can we steer it without blocking the tools?** This sits closer to data protection and AI governance budgets than to endpoint security. See the [industry and category foundation](industry-category-foundation.md).

## What Harmonic is

San Francisco and London company founded in August 2023. It calls its category AI Governance and Control: classify every AI task, find out why it is used, and control it in real time. Small language models it trained itself read each prompt in context.

| Piece | What Harmonic says | Source |
| --- | --- | --- |
| Browser extension | Prompt-level visibility across 1,000+ AI apps, personal versus corporate accounts | [Pricing](https://www.harmonic.security/pricing) |
| Endpoint agent | Desktop AI apps, IDEs and copilots; deployed by Intune, Jamf, Kandji or Group Policy | Pricing; [homepage FAQ](https://www.harmonic.security/) |
| MCP gateway | Local gateway on Windows, macOS and Linux that controls which tools an agent can call | Homepage FAQ |
| OpenTelemetry | Visibility into Claude Cowork and Codex without inline enforcement | [AWS listing](https://aws.amazon.com/marketplace/pp/prodview-rdb3b4ogktlu2) |
| Integrations | Claude Compliance API; Cisco Cloud Control Agent Builder; CrowdStrike Next-Gen SIEM | [Series B release](https://venturebeat.com/business/harmonic-security-raises-50-million-series-b-enabling-safe-ai-adoption-for-millions-more-employees); homepage |

Harmonic says it hosts in the EU by default with US options, excludes HR, finance, operations and founders from reporting by design, and can mask employee names.

## Zoom in: use cases and tiers

| Tier | Adds | Pilot check (editorial) |
| --- | --- | --- |
| Explore | AI tool discovery across 10,000+ apps, task-level use cases, ROI by department, sensitive-data and prompt-injection detection, app risk scores | Compare its tool list with your SaaS inventory after a week |
| Guide | Endpoint coverage for desktop apps and IDEs; warn, nudge or block in under 200 ms; policies by data type, app and role; SIEM and SOAR webhooks | Paste test customer data in a browser tool and a desktop app |
| Command | MCP client and server discovery; read, write and execute permissions for agents; data protection inside agent workflows; action controls through the local MCP gateway | Route a test agent through the gateway and try a forbidden write |

A full prompt audit log is an add-on on Guide and Command. Earlier catalog research found inline prompt controls on desktop apps limited to supported Windows apps.

## Pricing

Tiers are public; prices are not. Harmonic Explore is on [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-rdb3b4ogktlu2) with an upfront-commitment contract and private offers, and six reviews averaging 4.6.

## Customer proof

| Customer | Evidence | Source |
| --- | --- | --- |
| Monolithic Power Systems | Director of IT infrastructure and security quoted on finding risky AI apps | [About](https://www.harmonic.security/about) |
| Unnamed | "More than 100 companies, including some of the largest enterprises in the world" | Series B release |

## Company, funding and team

| Item | Detail | Source |
| --- | --- | --- |
| Founders | Alastair Paterson, CEO; Bryan Woolgar-O'Neil, CTO | About |
| Timeline | Seed Oct 2023; RSAC Innovation Sandbox finalist Apr 2024; Series A Oct 2024 ($17.5M led by Next47); MCP gateway Oct 2025; Series B Oct 2026 | About; Series A figure from Business Wire search excerpt, not read in full |
| Series B | $50M led by Crosspoint Capital Partners; total $76M | Series B release |
| Scale | More than 90 staff in the US and UK; distribution deals with Climb and Distology | Series B release |
| Board and advisors | Includes René Bonvanie (former Palo Alto Networks CMO), T.J. Rylander (N47), Grant Whiting (In-Q-Tel), Alex Doll (Ten Eleven) | About |

## Hiring and go-to-market signals

Harmonic's [job board](https://jobs.ashbyhq.com/harmonic-security-inc) lists 14 roles as of 2026-12-09:

| Signal | Detail |
| --- | --- |
| Sales | Four Enterprise AEs: Chicago, Denver/Rockies, Pacific Northwest, San Francisco; base $140–160K plus commission and equity |
| Customer success | CSMs in New York ($159–175K) and the UK |
| Engineering | Eight roles, mostly London, including a US deployment engineer ($135–186K) |

## Where Harmonic sits (editorial)

Harmonic starts from data and usage (what people do with AI) rather than from the device, and reaches agents through MCP. It overlaps with Bay on browser AI and personal-account controls, and with Bay, Glow and Knostic on MCP tool control. It does not describe controlling shell commands or file edits outside MCP. This is a scope note, not a feature comparison.

## What isn't public

- Prices.
- Whether the endpoint agent can block agent actions that do not go through MCP.
- Retention of the prompt audit log.

## Zoom back out

Return to the [industry and category foundation](industry-category-foundation.md) to place Harmonic in AI data security next to the endpoint vendors.

## Review metadata

| Field | Value |
| --- | --- |
| Pages read in full | harmonic.security home, pricing, about, careers; Ashby job board; Series B release (VentureBeat copy); AWS listing |
| Not checked | Product docs, trust center, solution pages, CrowdStrike announcement, Series A release |
| Reviewer | Pending |
