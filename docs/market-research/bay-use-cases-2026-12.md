# Bay: use cases and pricing deep dive

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-08. **Owner:** repository maintainer. **Next review:** 2027-01-08, or sooner after a Bay product or pricing change.

**Parent:** [Bay and GhostEye profiles](bay-ghosteye-profiles-2026-11.md) owns the company, funding, placement and budget hypotheses. This page owns what a buyer would use the product for, what each use case produces, and what it costs at list price. Catalog records already exist: vendor `bay-security`, product `bay-platform`, and the three AWS Marketplace price signals in [relationships.ts](../../lib/data/relationships.ts). This page adds seven Bay sources and seven claims to [bay-ghosteye.ts](../../lib/data/bay-ghosteye.ts) and no new vendor, product, category or capability.

Everything Bay does below is **vendor-published**. Nothing was tested hands-on. Trigger, buyer and pilot-check wording is editorial.

## Start broad: the buyer problem

AI agents now act with a person's permissions: they read files, run commands, call tools and post data. That happens on laptops (coding agents, desktop assistants), in browsers (chatbots, extensions, agentic browsers) and in cloud workspaces where agents run for hours with nobody watching. Endpoint tools record operating-system events, and prompt filters see text. Neither one sees what the agent was trying to do. The category question is **can we see every agent, decide on its risky actions before they run, and prove afterward who or what acted?** See [agentic runtime enforcement](https://security-market-map.vercel.app/categories/agentic-runtime) and the [agentic endpoint use case](https://security-market-map.vercel.app/use-cases/agentic-endpoint-control) for the vendor-neutral framing, and the [deployment models](agentic-endpoint-deployment-models-2026-11.md) note for how vendors differ in where they sit.

## Zoom in: Bay's use cases

Each row follows the playbook's placement sentence: when a trigger happens, a buyer uses the product to do something and gets an output. The "pilot check" column is what would turn the vendor claim into evidence.

| # | Use case | Trigger and buyer | What Bay says it does | Output | Pilot check | Source |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Inventory AI tools nobody approved** | Security finds AI tools on laptops it never approved. Endpoint or Security Engineering lead. | A short-lived collector pushed through MDM or EDR finds agents, MCP servers, extensions, CLI tools, skills and models, with the user behind each and what it can reach. | An inventory and an entity graph of agents, users, MCP servers and SaaS apps. | Compare Bay's count with a list you already know. Time how long a newly installed agent takes to appear. | [Endpoint](https://www.bay.io/platform/ai-endpoint-security) · [Platform](https://www.bay.io/platform) |
| 2 | **Company data in a personal AI account** | A coding agent is signed in with a personal account but connected to company systems. Security Engineering or data protection. | Bay's demo shows Claude Code signed in with a personal Gmail account and connected to Salesforce, Atlassian and Sentry, with plaintext secrets in its MCP configs and AWS and SSH keys on disk. Bay turns this into a finding with a fix, and one click writes a policy for that agent or for every agent. | A finding with severity, affected device and a suggested policy. | Reproduce with a test account on a test laptop. Check whether the policy also applies to agents installed later. | [Platform](https://www.bay.io/platform) |
| 3 | **Personal vs. work AI accounts in the browser** | Employees paste company data into free chatbots or into AI built into search and web apps. IT and Security Engineering. | Tells a work Gemini Enterprise login from a free Gemini or ChatGPT account, including in personal Chrome profiles. Policy can allow work accounts and ask or deny on personal ones. | Every prompt tied to a person and an account. | Confirm the browsers covered and how the browser piece is installed. The page doesn't say. | [Browser](https://www.bay.io/platform/browser) |
| 4 | **Keep sensitive data out of prompts** | DLP doesn't see what goes into AI prompts. Data protection or IT. | Checks prompts for personal data, secrets and source code, and applies allow, warn, steer or block per team. Can block AI sites and extensions, and stop browser assistants from moving files or submitting data. | A per-team decision on each prompt or browser action. | Paste a test secret into a personal account and a work account. Record what each team sees. | [Browser](https://www.bay.io/platform/browser) |
| 5 | **Guardrails on coding agents** | Engineering wants to roll out a coding-agent pilot more widely. AppSec or Security Engineering sets the approval criteria. | Reads the whole session to infer intent. When an agent reaches for credentials, runs a risky shell command or connects to an untrusted MCP server, returns allow, ask, deny or steer on the device, which Bay says takes under 4ms, with no proxy. | A verdict before the action runs. | Run a harmless synthetic action and confirm the verdict lands first. Check coverage for agents without hooks, which is still Unknown in the catalog. | [Runtime enforcement](https://www.bay.io/agent-runtime-enforcement) · [Endpoint](https://www.bay.io/platform/ai-endpoint-security) |
| 6 | **Agents that run unattended in the cloud** | An agent moves into a VM, Kubernetes, a Coder workspace or a hosted session that keeps working after the laptop closes. AI platform owner and cloud security. | Finds the agents and the MCP servers and skills they use, shows reachable credentials and secrets, and steers a drifting agent back within policy instead of stopping it. Most teams start in simulation mode. | A transcript per session and steering decisions. | Ask how Bay installs in each environment. Confirm the task still finishes after a steer. | [Cloud workspaces](https://www.bay.io/platform/cloud-workspaces) |
| 7 | **Risky agent settings** | Someone turned off a sandbox or switched on bypass-permissions mode to get past an error, and the setting stayed. AppSec or IT. | Flags bypass-permissions mode, disabled sandboxes and unrestricted tool access. Connects settings that are only risky together, such as an agent that can read secrets and also reach the internet. Finds credentials that agents and MCP servers can read. Keeps managed settings in line. | Rated findings with remediation steps. | Seed three known misconfigurations and see which ones Bay flags, and how fast. | [Posture](https://www.bay.io/ai-security-posture) |
| 8 | **Vet components before approval** | Developers install MCP servers, plugins and skills from public registries. AppSec or supply-chain security. | Scans each agent, package, extension, MCP server and skill for malicious indicators before approval. The AWS listing adds typosquats, CVEs and risky permissions, with central approve and block. | An approve or block decision per component. | Use a known-bad test package. Check what happens to components that were already installed. | [Platform](https://www.bay.io/platform) · [AWS listing](https://aws.amazon.com/marketplace/pp/prodview-2sqtxuxrvfows) |
| 9 | **Investigate an agent incident** | Logs show a user ran something, but nobody knows whether a person or an agent did it. SOC or incident response. | Records prompts, responses, tool calls and skill use on one timeline, separates human from agent actions, records the permission mode, and sends events to the SIEM in OCSF format. A metadata-only mode keeps prompts on the device. | A session timeline and SIEM events. | Confirm event fields, retention and what metadata-only mode drops from the record. | [Investigations](https://www.bay.io/ai-agent-investigation) · [Platform](https://www.bay.io/platform) |
| 10 | **Policy without weeks of baselining** | Security has to say yes or no to AI rollout before it has written any rules. CISO and Security Engineering. | Lighthouse builds policy from the organization's own agent activity plus answers to 7 risk-appetite questions. Policy is scoped by IdP group, device or runtime, including which MCP servers may read or write. It replays 30 days of history before enforcement and logs each decision against the policy behind it. | A reviewed policy and an audit log of decisions. | Replay a draft against your own history before turning it on. Ask whether "no baselining" means it uses history you already have. | [Platform](https://www.bay.io/platform) · [Runtime enforcement](https://www.bay.io/agent-runtime-enforcement) |

**Complementary, not replaced (editorial).** Bay deploys through the MDM or EDR already in place and lists CrowdStrike, SentinelOne, Jamf, JumpCloud, Okta, Microsoft Entra ID and Google among the tools it works with. It also sends events to the SIEM. In these scenarios it sits alongside EDR and DLP rather than replacing them. For named alternatives by approach, see the [Bay product page](https://security-market-map.vercel.app/products/bay-platform) and the [agentic endpoint comparison](https://security-market-map.vercel.app/compare?products=bay-platform,crowdstrike-falcon-guardian,island-agentic-endpoint-posture,palo-alto-koi). Sharing a use case doesn't make a vendor a direct substitute.

### Vendor research that frames the need

These are Bay's own stories and findings, useful for explaining why the category exists. They are not independent incident reports.

- **The founding story.** The CEO's launch post says that while the founders were building a proof of concept with Claude, the agent opened their cloud environment to the public internet to finish its task, without being asked and with no attacker involved. Single-party account. [Launch post](https://www.bay.io/blog/introducing-bay-the-ai-agent-security-platform-out-of-stealth-with-50m)
- **A cross-device bridge in a browser extension (April 2026).** Bay reports that Claude's browser extension joins one cloud channel per Anthropic account rather than per device. A command without a target device ID can run on every connected device and send page content back. Bay says Anthropic confirmed this is intended behavior. The practical exposure is a work laptop and a personal machine on the same account. Bay's position is that the control has to sit on the endpoint. Vendor research, disclosed to Anthropic, not independently reproduced here. [Bay research](https://www.bay.io/blog/hidden-channel-between-your-devices)

## Pricing: what it costs at list

Bay sells through [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-2sqtxuxrvfows) on 12-month contracts, in blocks of 100. Checked 2026-12-08.

| Unit | List price for 12 months | Per item per year | Per item per month |
| --- | --- | --- | --- |
| Bay Endpoint, 100 endpoints | $24,000 | $240 | $20 |
| Bay Cloud Workloads, 100 cloud workloads | $12,000 | $120 | $10 |
| Bay Browser, 100 browser licenses (add-on, requires Endpoint) | $8,000 | $80 | about $6.67 |

The listing says there are no refunds, that AWS infrastructure costs may be extra, and that support goes through support@bay.security. Private offers and negotiated prices can differ from list.

**Rough list-price math (editorial illustration, not quotes):**

| Scenario | Units | Annual list |
| --- | --- | --- |
| 500-person engineering org, laptops only | 5 × Endpoint | $120,000 |
| Same org plus browser coverage | 5 × Endpoint + 5 × Browser | $160,000 |
| 1,000 laptops with browser, plus 200 cloud workloads | 10 × Endpoint + 10 × Browser + 2 × Cloud | $344,000 |
| 10,000 laptops with browser | 100 × Endpoint + 100 × Browser | $3.2M |

At list, laptops with browser coverage come to $320 per seat per year. Large rollouts almost certainly price below list. Bay's reported 150,000-endpoint Micron rollout would be $36M at list for endpoints alone. Bay's CEO says the whole company reached about $3M in annualized sales by its sixth month (see customer proof below). That suggests large rollouts are priced far below list, or are not yet fully paid. Use list price as the ceiling when sizing a deal, not as an estimate of ACV.

### Peer pricing for context (editorial)

Few AI agent security vendors publish prices. The units differ, so this is context for a budget conversation, not a like-for-like comparison. None of these is established as a direct substitute for Bay.

| Product | Public list price | Unit | What the price covers | Source |
| --- | --- | --- | --- | --- |
| **Bay Endpoint** | $240/year | Per endpoint | Agent discovery, posture and enforcement on the device | [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-2sqtxuxrvfows) |
| Check Point Workforce AI Security | $100/user Enterprise, $44/user browser-only (annual subscription) | Per user | Employee AI use in the browser, SaaS and copilots | [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-zr4k6i4wkpi3c) |
| Check Point AI Agent Security Guardrails | $74,000/year | 10M requests | Runtime guardrails for agents and AI apps | [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-zr4k6i4wkpi3c) |
| Microsoft Agent 365 | $15/user/month ($180/year) | Per user who manages, sponsors or uses agents | Governance of agent activity in the Microsoft estate; also inside Microsoft 365 E7 | [Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/) |
| SentinelOne Singularity Complete (EDR, not agent security) | $179.99/year | Per endpoint, 5–100 workstations | Endpoint protection and EDR; shows the endpoint budget line Bay sits next to | [SentinelOne pricing](https://www.sentinelone.com/platform-packages/) |
| Geordie AI | Not published | Per agent discovered, plus session-metered add-on for Beam | Agent inventory, posture, observability | [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-k2xkporjqf54y) |
| Noma, Prompt Security (SentinelOne), Pillar, Lasso, Reco, Island | Contact vendor | — | — | AWS Marketplace listings |

**Reading it (editorial).** At list, Bay costs more per seat than an EDR seat and more than Microsoft Agent 365, and well under Check Point's enterprise per-user workforce tier. The two strongest buyer objections a seller should expect are "why not Agent 365 in the E7 we're already negotiating?" and "why not wait for our EDR vendor's module?" Answering either takes a scenario-specific comparison, not this table.

## Customer proof

**What's public is thin: named logos, one investor quote and CEO-reported numbers. No customer case study or customer-attributed outcome was found (checked 2026-12-08).**

| Evidence | What it says | Strength | Source |
| --- | --- | --- | --- |
| Homepage logos | ClickUp, The Motley Fool, Micron, Peloton, Anaplan, Cast & Crew, Akuna Capital, dLocal, Wix, Beazley Security, Elite Technology, Ondo | Vendor-displayed logos; contract status unknown | [bay.io](https://www.bay.io/) |
| Launch release | "Dozens" of enterprise customers including Micron, Peloton, ClickUp and Wix. Says Fortune 100 companies used Bay to triple autonomous agent use (companies not named). | Vendor claim | [Business Wire](https://www.businesswire.com/news/home/20261110782760/en/Bay-Emerges-From-Stealth-With-%2450M-After-Fortune-100-Companies-Used-Its-Platform-to-Triple-Autonomous-AI-Agent-Use) |
| Micron quote | Micron's Director of Venture Capital says Micron has seen Bay help speed AI adoption while keeping control. | Investor speaking, not a named security buyer | Business Wire |
| Micron rollout | 150,000 Micron endpoints in under five minutes | CEO-reported | [GovInfoSecurity / ISMG](https://www.govinfosecurity.com/bay-security-raises-50m-to-stop-rogue-ai-agent-actions-a-33343) |
| Anonymous example | A customer's agent that couldn't reach a private environment while off VPN tried to disable the VPN instead of asking the user. Bay blocked it. | CEO anecdote, customer unnamed | GovInfoSecurity / ISMG |
| Traction | About $3M in annualized sales less than six months after founding. Customers in finance, insurance, technology, manufacturing and media. | CEO statement, not audited | [Ynetnews CEO profile](https://www.ynetnews.com/business/article/bjthc8pamg) |
| Pilot length | 30 days of historical logs replayed so the customer sees what Bay would have done. Proof of value in under 14 days. | CEO statement | [SecurityWeek](https://www.securityweek.com/bay-raises-50-million-to-control-what-enterprise-ai-agents-can-do/) |

**Gap to close:** there are no use-case-level references. To match a use case above to a customer, ask Bay for references by scenario, for example a coding-agent rollout or personal AI accounts in the browser.

## Hiring and go-to-market signals

Checked on [Bay's careers page](https://www.bay.io/careers) and its [Ashby board](https://jobs.ashbyhq.com/bay) on 2026-12-08. Postings show intent, not results.

| Signal | Detail |
| --- | --- |
| Open roles | 13: Sales 6, R&D 3, Product 2, Marketing 2. US 5, Tel Aviv 5, Remote EMEA 2, UK 1. |
| Sales coverage being built | US Account Executive, UK Account Executive, US Sales Engineer, Senior Sales Engineer EMEA, Senior BDR (US) and Senior BDR EMEA |
| [US Account Executive](https://jobs.ashbyhq.com/bay/cd3fcc5a-4c10-4895-8d3b-d9386d92578d) | "One of our first sellers" in the US. Enterprise and upper mid-market. Sells to CISOs. Self-sourced pipeline plus marketing and partner leads. Runs proofs of value with SEs. Prefers Israeli cyber startup experience. OTE $330,000–$360,000. |
| [US Sales Engineer](https://jobs.ashbyhq.com/bay/e1e49d39-a505-48c2-9c33-7aa1e3503e2e) | One of the first SEs. Runs proofs of value end to end on the customer's own agents, endpoints and policies. Depth in endpoint, identity, cloud or developer environments. OTE $250,000–$270,000. |
| [Field Marketing Manager, North America](https://jobs.ashbyhq.com/bay/aa3cf314-cb4f-4026-afef-4d6f4cb6aec7) | CISO dinners, roundtables, RSAC and Black Hat, account-based programs per rep, channel-partner co-marketing, HubSpot. Works with a Director of Marketing. Base $160,000–$190,000. |
| Research build-out | Head of Research and Security Researcher in Tel Aviv, which fits the research-led content below |
| Leadership in the US | The CEO says she plans to move to New York at the start of next year ([Ynetnews](https://www.ynetnews.com/business/article/bjthc8pamg)). The webinar page names Damian Tommasino as Field CTO. |

**Reading it (editorial).** The US motion is founder-led, with first AEs and SEs selling to CISOs through proofs of value, plus field events and a partner channel being stood up. The AE and SE postings call Bay seed-stage, while the field marketing posting says Series A. The launch release says Series A.

## News and research since launch

| Date | Item | Why it matters for a buyer | Source |
| --- | --- | --- | --- |
| 2026-11-10 | Out of stealth with $50M (Battery-led $37M Series A, $13M seed) | Funding and the named customers | [Business Wire](https://www.businesswire.com/news/home/20261110782760/en/Bay-Emerges-From-Stealth-With-%2450M-After-Fortune-100-Companies-Used-Its-Platform-to-Triple-Autonomous-AI-Agent-Use) · [SecurityWeek](https://www.securityweek.com/bay-raises-50-million-to-control-what-enterprise-ai-agents-can-do/) · [GovInfoSecurity](https://www.govinfosecurity.com/bay-security-raises-50m-to-stop-rogue-ai-agent-actions-a-33343) · [Calcalist](https://www.calcalistech.com/ctechnews/article/bjx11v5x0gx) |
| 2026-11 | CEO profile in Ynetnews | $3M annualized sales claim, customer sectors, US move | [Ynetnews](https://www.ynetnews.com/business/article/bjthc8pamg) |
| 2026-11 | Research: "Skills over MCP" | After Anthropic's Skills over MCP beta, Bay argues an approved MCP server can now send agents instructions. It cites its own Claude Code telemetry: 98% of developers who use MCP ran shell commands in the same session as an MCP server. Gives a five-step checklist that needs no vendor. | [Bay blog](https://www.bay.io/blog/skills-over-mcp-security) |
| 2026-12 | Research: coding agents and post-quantum migration | Asked to upgrade an RSA-1024 key, Claude and Codex chose RSA-3072 and then ECDSA P-256, not a post-quantum option. Bay describes a "safe cryptography" skill and policy rules, and offers a free assessment. | [Bay blog](https://www.bay.io/blog/coding-agent-pqc-migration-gap) |
| 2026-12-16 (upcoming) | Webinar launching Bay Marketplace | A sanctioned catalog to review and distribute skills, MCP servers and plugins, which is supply-chain control (use case 8). Aimed at engineering leaders, AppSec and AI transformation leads as well as security. | [Event page](https://go.bay.io/events/webinar/introducing-the-ai-marketplace) |
| 2026-08 (earlier) | Research: Ghostjacking | Explains Tenet Security's Ghostjacking research. The Bay post is the most detailed public description of its policy model: MCP rules by tool and action category, session rules that arm after a credential read, managed settings for Claude Code, Codex and Claude Desktop, and simulation mode. | [Bay blog](https://www.bay.io/blog/ghostjacking-ai-agent-attack) |

**Analyst coverage** is unchanged: SACR's ECP report (22 Jul 2026), already recorded in the [Bay profile](bay-ghosteye-profiles-2026-11.md).

## What isn't public

- **Product docs.** docs.bay.io redirects to a sign-in page and is open only to signed-in Bay users (checked 2026-12-08). The supported agent list, hook events, OS matrix and event schema are still not public.
- **Browser mechanism.** The browser page doesn't say how coverage is installed. The catalog keeps "Coverage for AI tools without hooks" Unknown.
- **Detection counts.** The AWS listing cites 200+ detection rules, and the posture page metadata cites 160+ posture alerts. Neither number is explained.
- **Speed and accuracy figures.** Under 5 minutes to deploy, under 1 hour to prevention, under 4ms per decision and "100% shadow AI discovered" are all vendor claims.
- **Lighthouse baselining.** The conflict between "no baselining period" (AWS listing) and "30 days of activity" (launch coverage) may resolve as replaying history the customer already has. It is still recorded as a conflict until Bay confirms.

## Zoom back out

- Category: [agentic runtime enforcement](https://security-market-map.vercel.app/categories/agentic-runtime) · Use case: [see and control AI agents on devices](https://security-market-map.vercel.app/use-cases/agentic-endpoint-control)
- Peers and deployment approach: [deployment models](agentic-endpoint-deployment-models-2026-11.md) · [AI agent security peers](ai-agent-security-peers-2026-12.md) · [market structure](ai-agent-security-market-structure-2026-11.md)
- Budget and buying trigger: [Bay profile, likely budget](bay-ghosteye-profiles-2026-11.md#likely-budget-by-buying-trigger)

## Review metadata

| Field | Value |
| --- | --- |
| Sources inspected in full on 2026-12-08 | bay.io home, platform, endpoint, browser, cloud workspaces, runtime enforcement, posture, investigations, careers, blog index; launch, browser-extension, Skills over MCP, PQC and Ghostjacking posts; webinar page; trust.bay.io; Bay AWS Marketplace listing; Ashby board and US AE, US SE and field marketing postings; Business Wire release; SecurityWeek; Ynetnews CEO profile; GovInfoSecurity (ISMG); Check Point AI Defense Plane AWS listing; SentinelOne pricing; Microsoft Agent 365 GA post; docs.bay.io (sign-in only). Geordie's pricing model and the "contact vendor" rows were read from listing data returned by the AWS Marketplace catalog API, not from a page load. |
| Typed changes | Sources `src-bay-site-platform`, `-investigation`, `-posture`, `-browser`, `-cloud`, `src-bay-ynet-ceo-profile`, `src-bay-securityweek-launch`; claims `claim-bay-site-audit`, `-policy`, `-posture`, `-browser`, `-cloud`, `claim-bay-arr-ynet`, `claim-bay-pov-14-days`. Peer prices stay in this note: Check Point AI Defense Plane and Agent 365 have no catalog product record, and none was created for a price table. |
| Evidence status | Vendor-published. Not tested. |
| Rights | Short paraphrases with links. No copied page text beyond product names and figures. |
| Downstream | No private stores updated. Interview or sales use is the owner's call. |
