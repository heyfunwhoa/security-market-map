# Glow: vendor deep dive

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Owner:** repository maintainer. **Next review:** 2027-01-09, or sooner after a Glow funding, product or pricing change.

**Catalog records:** vendor `glow` and product `glow-platform` in [agentic-endpoint.ts](../../lib/data/agentic-endpoint.ts). This page adds five Glow sources and nine claims there, rewrites the stale vendor open questions and product positioning, and replaces the Glow steps in [product-profile.ts](../../lib/product-profile.ts). It adds no new vendor, product, category or capability.

Everything Glow does below is **vendor-published** unless marked otherwise. Nothing was tested hands-on. Trigger, pilot-check and "reading it" wording is editorial.

## Start broad: the buyer problem

AI arrived on the laptop. Employees install coding agents, desktop AI apps, browser AI, MCP servers, skills and packages faster than security can review them, and the agents act with the employee's own access. The buyer question is **what AI and software is running on our devices, what is it allowed to do, and can we stop a bad action or install before it happens?** That spans endpoint control, AI governance and software supply chain budgets. See the [industry and category foundation](industry-category-foundation.md) and the [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) note for the vendor-neutral framing.

## What Glow is

Glow now says it controls how AI agents and people do work. At launch it led with "the Endpoint AI company" and three modules (Asset Intelligence, Software Control, Safe AI Adoption); since about 1 December 2026 the site names Agent Runtime Control, AI Tools Governance and Software Risk Prevention.

| Piece | What Glow says | Source |
| --- | --- | --- |
| API connectors | Reads users, software and AI activity from existing identity, device management, security and AI tools, and enforces through them | [Platform](https://www.glow.io/platform) |
| Collector | Lightweight scan scheduled through MDM; finds installed software, AI tools, extensions, packages and MCP servers; nothing left running between scans | [Platform](https://www.glow.io/platform) |
| Browser extension | Blocks personal AI accounts, asks for justification on unapproved tools, stops sensitive data being shared | [Platform](https://www.glow.io/platform) |
| AI runtime hooks | Decide each coding-agent action before it runs in Claude Code, Cursor and Codex: allow, block, steer or ask a person. Decided on the device, so rules hold offline | [Platform](https://www.glow.io/platform) |
| Gateways | Enforces download and AI-traffic rules through the customer's LLM, MCP and SASE gateways | [Platform](https://www.glow.io/platform) |
| Optional Glow Agent | For when the customer wants Glow to decide what software can install and run | [Platform FAQ](https://www.glow.io/platform) |
| Agentic core | Teams of AI agents for risk analysis, policy, enforcement and unblocking; an assistant called Glowy answers questions about the environment | [Platform](https://www.glow.io/platform) |

Glow says deployment takes under ten minutes, that it does not replace EDR, SASE or an AI gateway, that every admin action (including opening an AI transcript) is logged, and that it runs on AWS with customer data in the US and secrets stripped on the device. TechCrunch reports it uses Anthropic and Google Gemini models through Amazon Bedrock.

**One inconsistency to raise:** the [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-bhwh423jw6bts) calls Glow agentless with an API-based collector, while the platform FAQ offers an optional Glow Agent and Glow is hiring a Senior Software Engineer for its endpoint agent. Which controls need that agent is not stated.

## Zoom in: Glow's use cases

Glow's [capability index](https://www.glow.io/use-cases) lists 89 capabilities. The ones that define its shape:

| Area | Use case | What Glow says it does | Pilot check (editorial) |
| --- | --- | --- | --- |
| Agent Runtime Control | Block risky actions | Stops destructive shell, database and Git commands; holds production changes; decides each MCP call by server, tool and argument | Run a `git push --force` and an MCP write through a hooked agent |
| Agent Runtime Control | Session-aware DLP | Masks or blocks PII, PHI, PCI data and secrets in prompts, responses and tool output; blocks a web request or push that follows a sensitive read | Read a fake secret, then try to send it out |
| Agent Runtime Control | Respond | Kill switch at session, user or tenant level; tamper-resistant hooks restored if edited; session timeline; rollback | Delete the hook as local admin and time the restore |
| Agent Runtime Control | Audit | Records every prompt, response and tool call with secrets masked, tied to a named user; alerts to SIEM or SOAR; maps rules to NIST AI RMF and MITRE ATLAS | Check transcript retention and SIEM payload |
| Agent Runtime Control | Plain-English rules | Glowy writes a scoped rule, backtests it on past sessions, starts it in audit mode | Measure false positives before turning on blocking |
| AI Tools Governance | Shadow AI | Analyzes every app, extension and package to find AI, including local models and AI inside SaaS; risk-rates each tool with an approval workflow | Install an unlisted local model and see if it is found |
| AI Tools Governance | Accounts and gateways | Blocks personal AI accounts, pins Claude Code to the corporate org, routes model and MCP traffic through the approved gateway | Sign in with a personal account in browser and CLI |
| AI Tools Governance | Peripherals | Blocks unwanted MCP servers, skills and plugins and points to the approved one | Add a deprecated MCP server to a config |
| Software Risk Prevention | Supply chain | Vets packages, plugins, skills and MCP servers before install; blocks untrusted downloads | Install a known-malicious npm test package |
| Software Risk Prevention | Allowlisting and cleanup | AI-assisted default-deny; remediation agents remove risky software across the fleet with a person approving the plan and rollback | Ask which actions need the optional Glow Agent |

**SPARC.** On 30 November 2026 Glow published [SPARC](https://www.glow.io/sparc), a framework of 52 risky actions an agent can take with an employee's legitimate access, grouped into 8 categories (agent, host, access, data, build, run, egress, outside) with stable IDs, plus a list of public agent incidents. It is vendor-authored and open for contributions; independent adoption is not established.

## Pricing

No public price. Glow is on [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-bhwh423jw6bts) as a SaaS product with an upfront-commitment contract ("contact vendor"), no free trial and no reviews as of 2026-12-09. The pricing unit (endpoint, user or agent) is not stated. AE postings mention six- and seven-figure deals, which says something about target deal size but is not a price.

## Customer proof

| Customer | Evidence | Who said it |
| --- | --- | --- |
| Fanatics | Video quote from its SVP and CISO on taking manual ticket-chasing off security operations | Glow homepage |
| Antares Capital | Video quote from its CISO on getting clean and seeing what runs | Glow homepage |
| CAVA | Video quote from a CISO on natural-language policy and autonomous enforcement | Glow homepage |
| BMC Software | Video quote from its SVP and CIO | Glow homepage |
| Logos | Xactly, Qualtrics, Hospital Sisters Health System, plus Netfast, Winn.ai, WestCap, Arrive, Awardco | Glow homepage |
| Unnamed | Paying customers in healthcare, retail and financial services at launch; typical deployments of tens of thousands of devices | TechCrunch, from the CEO |

Some homepage carousel panels repeat one quote under a second executive's name, so check attribution against the videos before using a quote. WestCap also appears as Ent's named customer; a logo on two vendor sites does not say how each is used.

## Company, funding and team

| Item | Detail | Source |
| --- | --- | --- |
| Founded | 2025; headquartered in Palo Alto; nearly 100 staff at launch, about 70% in Israel | [TechCrunch](https://techcrunch.com/2026/07/22/glow-emerges-from-stealth-at-1-2b-valuation-to-challenge-endpoint-security-in-the-ai-era/) |
| Funding | $180M all-equity Series A at $1.2B led by Sequoia, Cyberstarts, Greenoaks and Redpoint; Index, Swish, Lux, Operator Collective and Holly Ventures participated | TechCrunch; [SecurityWeek](https://www.securityweek.com/endpoint-security-firm-glow-launches-with-180m-in-funding-at-1-2b-valuation/) |
| Co-founders | Roi Tiger, CEO (former Meta VP of engineering); Omer Singer, CTO (former head of cybersecurity strategy at Snowflake); Ophir Arie, VP R&D (former Claroty VP R&D); TechCrunch also names Arnon Joseph (former Meta engineering leader) as a co-founder | TechCrunch; [About](https://www.glow.io/about) |
| Executives | Arnon Joseph, CPO; Emily Heath, COO (former CISO at United Airlines and DocuSign, former Wiz board member and Cyberstarts partner); Patti Degnan, CISO (appointed August 2026); Alex Patman, CRO | About; TechCrunch |
| Research | Glow Labs publishes agent-risk research (PixelLeak, MCPhantom) | [Newsroom](https://www.glow.io/news) |

The About page lists Arnon Joseph as CPO rather than co-founder; TechCrunch calls him a co-founder.

## Hiring and go-to-market signals

As of 2026-12-09 the [careers page](https://www.glow.io/careers) lists 29 open roles:

| Signal | Detail |
| --- | --- |
| Sales-heavy build | 22 of 29 roles are in sales: 18 territory-based Enterprise AEs, a Mid-Enterprise AE, two Technical Account Managers and a Channel Account Director (East) |
| US territory coverage | AE territories include Arizona, Boston, Chicago, Cincinnati, Colorado, Dallas, DC Metro, Florida, Minnesota, Missouri, North Carolina, NYC, Philadelphia, San Francisco, Seattle and Wisconsin, plus Toronto and Montreal |
| AE profile | Remote but must live in the metro; hunter; 5–10+ years of enterprise or security sales; sells to CISOs, CIOs and CTOs; proof-of-value cycles with SEs; MEDDICC or Command of the Message; six- and seven-figure deals (Philadelphia posting) |
| Pay | No pay range on the posting checked |
| Engineering | Six roles in Tel Aviv, including a Security Researcher and a Senior Software Engineer for the endpoint agent |
| Channel | A channel director and a field and channel marketing manager point to partner-led selling |

## News timeline

| Date | Event | Source |
| --- | --- | --- |
| 2026-07-22 | Launches from stealth with $180M at $1.2B | TechCrunch, SecurityWeek |
| 2026-08-31 | Patti Degnan named CISO | Glow newsroom |
| 2026-09-17 | Hands out a Gartner report on the agentic endpoint opportunity | Glow homepage |
| 2026-09-29 | PixelLeak: 13,000+ internal images posted to public GitHub by coding agents at 300+ organizations | [Glow Labs](https://www.glow.io/blogs/how-ai-agents-exposed-developer-screenshots-from-leading-tech-companies), [Help Net Security](https://www.helpnetsecurity.com/2026/09/30/ai-coding-agents-github-screenshot-leak/) |
| 2026-11-02 | MCPhantom: coding agents installing archived, unpatched MCP reference servers from training data | [Glow Labs](https://www.glow.io/blogs/mcphantom-ai-coding-agents-are-installing-vulnerable-deprecated-mcp-servers-from-training-data), [CSA note](https://labs.cloudsecurityalliance.org/research/csa-research-note-mcphantom-model-knowledge-supply-chain-mon/) |
| 2026-11-30 | SPARC framework launched at AWS re:Invent | [Business Wire](https://www.businesswire.com/news/home/20261130164677/en/Glow-Introduces-SPARC-a-New-Framework-for-Identifying-Agentic-AI-Risk) |

PixelLeak and MCPhantom are filed as incident candidates in `data/security-intelligence/candidates/2026-12-09-glow-labs-agent-research.json`.

## Where Glow meets other agentic endpoint vendors (editorial)

Glow overlaps most with vendors that hook coding agents and govern MCP servers and skills on the device, such as Bay, Knostic, Backslash and Koi. Against Bay specifically: both decide coding-agent actions before they run with allow, block, steer or ask; both inventory MCP servers and skills; both deploy without a permanent agent by default. Glow adds software allowlisting, fleet remediation and gateway enforcement, which reach into an endpoint-control budget. Bay publishes a price on AWS and describes cloud workspaces and long-running agents more explicitly. This is a scope note, not a feature-parity finding; a comparison needs a named buyer decision.

## What isn't public

- Price and pricing unit.
- Which controls need the optional Glow Agent versus the Collector, hooks and extension.
- Hook latency, and coverage for agents that expose no hooks.
- Transcript retention.
- Customer counts, revenue and named reference deployments beyond homepage quotes.
- Product docs: docs.glow.io now redirects to a login page.

## Zoom back out

Glow is one application of the agentic endpoint category, not its definition. To compare deployment models across vendors, return to [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) and the [AI agent security market structure](ai-agent-security-market-structure-2026-11.md) note.

## Review metadata

| Field | Value |
| --- | --- |
| Pages read in full | glow.io home, platform, use-cases, about, careers, newsroom, SPARC; AWS listing; TechCrunch; Business Wire SPARC release; one AE posting; PixelLeak and MCPhantom posts; Help Net Security and CSA coverage |
| Not checked | Glow's videos, Gartner report, trust center, LinkedIn |
| Reviewer | Pending |
