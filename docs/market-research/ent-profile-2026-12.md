# Ent: vendor deep dive

**Status:** research candidate. Human review is pending. **Observed:** 2026-12-09. **Owner:** repository maintainer. **Next review:** 2027-01-09, or sooner after an Ent funding, product or pricing change.

**Catalog records:** vendor `ent`, product `ent-platform` in [agentic-endpoint.ts](../../lib/data/agentic-endpoint.ts), and directory claims in [agentic-endpoint-directory-batch-2026-12.ts](../../lib/data/agentic-endpoint-directory-batch-2026-12.ts). This page adds five Ent sources and six claims to `agentic-endpoint.ts`, and updates the Ent steps in [product-profile.ts](../../lib/product-profile.ts). It adds no new vendor, product, category or capability.

Everything Ent does below is **vendor-published** unless marked otherwise. Nothing was tested hands-on. Trigger, buyer, pilot-check and "reading it" wording is editorial.

## Start broad: the buyer problem

Most of what people do at work is legitimate, and the same action can be routine or risky depending on who does it and why. Copying a file, pasting code into an AI tool or granting remote control in a meeting app all look the same to tools that record operating-system events. AI agents add a second actor that uses the same access. The buyer question is **can we tell normal work from a mistake, a malicious insider, a tricked user or a drifting agent, and step in before the damage is done?** That cuts across insider risk, DLP and endpoint security budgets. See the [industry and category foundation](industry-category-foundation.md) and the [agentic endpoint deployment models](agentic-endpoint-deployment-models-2026-11.md) note for the vendor-neutral framing.

## What Ent is

Ent calls itself an intent-aware AI endpoint security platform for human and agentic work. It started as "workspace security" at launch and now leads with "AI endpoint." It watches people, AI agents and apps on the device, reads the intent behind a sequence of actions, and intervenes before a risky action completes.

| Piece | What Ent says | Source |
| --- | --- | --- |
| Endpoint agent | Lightweight user-space agent for Windows, macOS and Linux, without kernel hooks. Generally available since June 2026. | [Microsoft Marketplace](https://marketplace.microsoft.com/en-gb/product/athenaformationinc1786135953462.ent_saas) · [Launch release](https://ent.ai/press/ent-raises-100m-seed/) |
| Browser extension | Deployed alongside the agent for browser activity | [Launch release](https://ent.ai/press/ent-raises-100m-seed/) |
| On-device models | **EntSense** reads sequences of clicks, focus changes, dialogs and clipboard activity and matches them to behavior patterns ("archetypes") that teams can define in plain language. **EntLM** is a compact language model that classifies sensitive content on the device. **Fluid AI** decides when to run which model. | [Ent blog](https://ent.ai/blog/why-we-train-models-for-the-endpoint/) |
| Vendor benchmarks | EntSense scored 95% of 1,000 real activity sequences in under 80 ms on an Apple M4, CPU only. EntLM classified 92% of 110,000+ documents correctly. | [Ent blog](https://ent.ai/blog/why-we-train-models-for-the-endpoint/) |
| Footprint | 2–3% CPU and about 150 MB of memory in base mode, rising when local AI reasoning runs | [Ent's own tools roundup](https://ent.ai/blog/endpoint-security-tools/) (Ent-authored) |
| Hosting | SaaS hosted by Ent, or self-hosted in the customer's cloud with data kept in the customer's environment | [July release](https://ent.ai/press/ent-extends-intent-aware-prevention/) |
| Responses | Warning, justification prompt, redaction, guided action, policy action or SOC escalation, up to a block | [Microsoft Marketplace](https://marketplace.microsoft.com/en-gb/product/athenaformationinc1786135953462.ent_saas) |
| Microsoft stack | Integrations with Defender XDR, Sentinel, Purview, Entra ID, Intune and Security Copilot. Adds activity sequences and intent assessments to Microsoft investigations. | [Pegasus release](https://ent.ai/press/ent-joins-microsoft-for-startups-pegasus-program/) |

## Zoom in: Ent's use cases

Ent's solutions brief and Marketplace listing name four main use cases, with investigation as a fifth.

| # | Use case | Trigger and buyer | What Ent says it does | Output | Pilot check | Source |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Insider risk** | Data is leaving with a departing employee, or a trusted user does something that looks normal until it isn't. Insider risk or security operations lead. | Separates malicious insiders from honest mistakes using behavior in sequence. The brief says one customer built an insider-risk program from scratch with more than $5M in net impact in nine months. | A plain-language timeline of what happened and why, plus an intervention or escalation | Replay a known departing-employee pattern and an ordinary one, and compare verdicts and timelines | [Solutions brief](https://sales.ent.ai/hubfs/Marketing/Ent%20Solutions%20Brief%202026.pdf?hsLang=en) · [Marketplace](https://marketplace.microsoft.com/en-gb/product/athenaformationinc1786135953462.ent_saas) |
| 2 | **AI and application usage control** | Employees use personal AI accounts or unapproved AI tools, and coding agents spread across developer laptops. CISO, AI governance, IT. | Live view of AI tools such as Codex, Claude Code, Claude Cowork, GitHub Copilot and Cursor: who uses them and what data goes in. Steers users to approved tools, flags sensitive content before it reaches an AI app, and blocks risky agent behavior. The same policy covers people and agents. | Per-user AI usage view and interventions | List which AI tools it recognizes, and whether it inventories MCP servers, skills or plugins. No source says it does. | [July release](https://ent.ai/press/ent-extends-intent-aware-prevention/) |
| 3 | **Endpoint data protection** | Legacy DLP misses copy-paste, chat apps and shadow AI. Data security team. | EntLM classifies sensitive data where it's used, tracks how it moves, and applies the same policy to people and agents. Example: a person can read a sensitive file while their AI assistant is blocked from pulling it into a prompt. | Labels on data, movement history, interventions | Use an unlabelled sensitive document and check it gets classified and controlled | [July release](https://ent.ai/press/ent-extends-intent-aware-prevention/) · [Ent blog](https://ent.ai/blog/why-we-train-models-for-the-endpoint/) |
| 4 | **Last-mile threat prevention** | Social engineering such as ClickFix tricks a user into running a script, or a remote-control grant in a meeting app starts a compromise. SOC or endpoint team. | Catches the sequence before the script runs, blocks the payload and explains the alert in plain language. Application control covers shadow AI, remote management tools, living-off-the-land binaries and vulnerable drivers. | A block or an explained alert | Run a harmless ClickFix-style test and check the timing and explanation | [Homepage](https://ent.ai/) · [July release](https://ent.ai/press/ent-extends-intent-aware-prevention/) |
| 5 | **Investigation** | An analyst needs to know what a user or agent did and why. SOC. | Plain-language timelines, and intent context added to Defender XDR, Sentinel and Security Copilot investigations | Timeline and SIEM context | Confirm event fields, retention and the self-hosted data path | [Pegasus release](https://ent.ai/press/ent-joins-microsoft-for-startups-pegasus-program/) |

**Ent's own example (vendor anecdote):** at one organization, an HR employee opened Meta AI inside a sanctioned WhatsApp and tried to summarize patient records. No rule covered it, and EntSense flagged it as unauthorized AI use. ([Ent blog](https://ent.ai/blog/why-we-train-models-for-the-endpoint/))

**Complementary, not replaced (editorial).** Ent positions itself next to EDR and XDR rather than replacing them today, and Ent's own roundup says it is best for teams that already run EDR or XDR. Its brief says it can help consolidate selected legacy DLP and insider-risk tools alongside application control.

## Pricing

**Not public.** Ent's own tools roundup lists its pricing as quote-only. The Microsoft Marketplace listing says to email sales for pricing. ([Ent roundup](https://ent.ai/blog/endpoint-security-tools/), [Marketplace](https://marketplace.microsoft.com/en-gb/product/athenaformationinc1786135953462.ent_saas))

- **How to buy:** through Microsoft Marketplace, where eligible purchases may count toward a customer's Azure consumption commitment ([Pegasus release](https://ent.ai/press/ent-joins-microsoft-for-startups-pegasus-program/)), or through partners such as GuidePoint Security (see hiring).
- **No AWS Marketplace listing** was found (search on 2026-12-09).
- **Budget line (editorial):** the use cases map to insider risk, DLP and endpoint budgets, not a new AI security line item. For public list prices of adjacent products, see the peer pricing table in the Bay deep dive (PR #414).

## Customer proof

**No customer logos and one named customer. Most proof is anonymous quotes (checked 2026-12-09).**

| Evidence | What it says | Strength | Source |
| --- | --- | --- | --- |
| Named customer | WestCap's CISO, Andrew Cal, says WestCap uses Ent to understand intent behind user and agent actions, track sensitive data and step in first | Named customer, vendor-published | [July release](https://ent.ai/press/ent-extends-intent-aware-prevention/) |
| Homepage quotes | Unnamed CISO at a Fortune 500 hospitality company: Ent caught what EDR and UEBA missed, and an investigation closed in five days instead of five months. Unnamed security leader at a major US bank: an HR user is blocked from the command line while a DevOps user gets temporary shell access. Unnamed financial-services CISO: several exfiltration attempts through human and agent workflows were stopped in the first week. | Anonymous, vendor-published | [ent.ai](https://ent.ai/) |
| Customer base | "Global 2000 customers" in hospitality, financial services and defense | Vendor claim, no names | [Launch release](https://ent.ai/press/ent-raises-100m-seed/) |
| Outcome | One customer built an insider-risk program from scratch with more than $5M net impact in nine months | Vendor claim, customer unnamed | [Solutions brief](https://sales.ent.ai/hubfs/Marketing/Ent%20Solutions%20Brief%202026.pdf?hsLang=en) |
| Recognition | 2026–27 Fortune Cyber 60. Lightspeed says it ranked 300+ startups on ARR, growth and operations, and Fortune validated the list. Also a 2026 CyberSecurity Breakthrough Award and a Prove IT Pitch finalist. | Third-party list, Ent's category not stated in the release | [Fortune Cyber 60 release](https://ent.ai/press/ent-named-fortune-cyber-60/) |
| Momentum | Mandos ranks Ent first in Endpoint Security in its Q3 2026 Pacesetters ranking (score 83) | Directory momentum score, not a product evaluation | Already in the catalog (`claim-ed-ent-pacesetter`) |

## Company, funding and team

| Item | Detail | Source |
| --- | --- | --- |
| Founders | Elias (Lou) Manousos, CEO, co-founded RiskIQ (acquired by Microsoft in 2021) and was Microsoft CVP over threat intelligence and Security Copilot development. Brandon Dixon, CTO, co-founded PassiveTotal (acquired by RiskIQ) and helped launch Microsoft Security Copilot. | [Company page](https://ent.ai/company/) |
| Funding | $100M seed, June 2026, led by Decibel with Sequoia, Crosspoint Capital, Craft Ventures, Shield Capital, Felicis and In-Q-Tel | [Launch release](https://ent.ai/press/ent-raises-100m-seed/) |
| Advisors | Bharat Shah (ex-Microsoft Azure security CVP), Gerhard Eschelbeck (ex-Google CISO), Jim Routh (ex-CISO at Amex, Aetna, MassMutual), Joe Sullivan (ex-CISO at Cloudflare, Uber, Meta), Matt Devost (OODA), Rob Joyce (former NSA cyber director) | [Company page](https://ent.ai/company/) |
| Headcount | About 147 employees, Sep 2026 | Directory estimate, already in the catalog (`claim-ed-ent-headcount`) |
| HQ | San Francisco | Launch release |
| Security | SOC 2 Type 2 (site footer) | [ent.ai/legal](https://ent.ai/legal/) (not opened) |

## Hiring and go-to-market signals

Checked on [Ent's careers page](https://ent.ai/joinus/) (Ashby board `ent-security`) on 2026-12-09. Postings show intent, not results. No posting listed pay.

| Signal | Detail |
| --- | --- |
| Open roles | 16: R&D 8 (endpoint engineering 5), GTM 8. All remote, some San Francisco hybrid. |
| Sales roles | Commercial AE; Enterprise AE East and West; Strategic AE; Customer Security Officer (CISO advisory); Sales Engineers East and West; Forward Deployed Engineer East |
| [Enterprise AE, East](https://jobs.ashbyhq.com/ent-security/0d253162-6e83-4181-a1f5-9a7598eaaf85) | Organizations with 5,000+ employees, named accounts, opened through the rep's own current CISO relationships. Full cycle with a technical proof of value and business case. 5+ years selling security; endpoint experience preferred. |
| [Strategic AE](https://jobs.ashbyhq.com/ent-security/1d478d18-95be-4e34-848b-c11fea4b4a67) | Largest accounts, with the channel as core. Names GuidePoint Security as a key partner. 7+ years carrying quota. |
| Engineering build-out | Senior Endpoint Engineer roles for EDR on macOS and Linux, data security, and browser extensions, plus an AI engineer and a test engineer |
| Sales leadership | Kevin Arsenault named CRO on 8 Oct 2026. He was on CrowdStrike's early sales team, later VP of sales for North America, and before that at Proofpoint. ([Release](https://ent.ai/press/ent-appoints-kevin-arsenault-cro/)) |
| Channel | Sam Hahm named VP of Global Channel Sales on 10 Nov 2026, from Oasis Security and Armorblox. GuidePoint's Chief Business Officer is quoted in the announcement. ([Release](https://ent.ai/press/ent-appoints-sam-hahm-vp-global-channel-sales/)) |

**Reading it (editorial).** Ent is building a classic enterprise endpoint sales motion: a CRO from CrowdStrike, named accounts above 5,000 employees, a GuidePoint-led channel and Microsoft co-sell. The EDR engineering roles, the CEO's line in the CRO announcement about helping customers "simplify their legacy security stack", and blog posts titled as CrowdStrike and SentinelOne alternatives suggest it may move from sitting next to EDR to competing with it. That is an inference from signals, not something Ent has announced.

## News timeline

| Date | Item | Source |
| --- | --- | --- |
| 2026-06-16 | Out of stealth with a $100M seed. Generally available on Windows, macOS, Linux and browsers. | [Ent](https://ent.ai/press/ent-raises-100m-seed/) · [SecurityWeek](https://securityweek.com/endpoint-security-startup-ent-emerges-from-stealth-with-100-million-seed-round) |
| 2026-07-30 | AI visibility and control, endpoint data protection with an on-device model, and threat-aware application control. Shown at Black Hat USA. | [Ent](https://ent.ai/press/ent-extends-intent-aware-prevention/) |
| 2026-10-08 | Kevin Arsenault named CRO. CyberSecurity Breakthrough Award for endpoint security innovation. | [Ent](https://ent.ai/press/ent-appoints-kevin-arsenault-cro/) |
| 2026-10-29 | Named to the 2026–27 Fortune Cyber 60 | [Ent](https://ent.ai/press/ent-named-fortune-cyber-60/) |
| 2026-11-10 | Sam Hahm named VP of Global Channel Sales | [Ent](https://ent.ai/press/ent-appoints-sam-hahm-vp-global-channel-sales/) |
| 2026-11-17 | Joins the Microsoft for Startups Pegasus Program. Microsoft integrations and a Microsoft Marketplace listing. | [Ent](https://ent.ai/press/ent-joins-microsoft-for-startups-pegasus-program/) |
| 2026-12-03 | Blog explaining EntSense and EntLM with vendor benchmarks | [Ent](https://ent.ai/blog/why-we-train-models-for-the-endpoint/) |

## Where Ent meets AI agent security vendors (editorial)

Ent covers AI agents as one actor among people and apps. It is not built around agent tooling.

- **Overlap with agent-first vendors such as Bay:** both claim to tell work accounts from personal AI use, keep sensitive data out of AI tools, and intervene on coding-agent actions on the laptop. A buyer whose trigger is "employees are pasting company data into AI" could shortlist both.
- **Where Ent goes further:** human insider risk, last-mile social engineering, data classification and application control. Agent-first vendors don't claim these.
- **Where no source shows Ent:** inventory of MCP servers, skills and plugins; policy on individual MCP tool calls; agents running in cloud workspaces.
- See the existing Ent–Bold relationship (intent-based DLP scope) in the [deployment models note](agentic-endpoint-deployment-models-2026-11.md). No new relationship is recorded here, because a comparison needs a specific buyer decision first.

## What isn't public

- **Pricing.** Quote-only.
- **Customer names** beyond WestCap.
- **Agent coverage detail.** Which agent actions it can stop mid-action, and whether it inventories MCP servers, skills or plugins.
- **Audit trail.** Event fields, retention and the self-hosted data path.
- **Benchmarks.** EntSense and EntLM figures are Ent's own and haven't been tested independently.

## Zoom back out

- Categories: endpoint security, insider risk, DLP, agentic runtime (adjacent) · Use case: [see and control AI agents on devices](https://security-market-map.vercel.app/use-cases/agentic-endpoint-control)
- Product page: [Ent](https://security-market-map.vercel.app/products/ent-platform) · Peers: [deployment models](agentic-endpoint-deployment-models-2026-11.md) · [AI agent security startups](ai-agent-security-startups-2026-12.md)

## Review metadata

| Field | Value |
| --- | --- |
| Sources inspected in full on 2026-12-09 | ent.ai home, company, careers; launch, July, CRO, channel VP, Fortune Cyber 60 and Pegasus releases; solutions brief PDF; "Why we train models for the endpoint" blog; Ent section of Ent's endpoint tools roundup; Microsoft Marketplace listing; Enterprise AE East and Strategic AE postings |
| Not opened | ent.ai/legal (SOC 2 noted from site footer in search results), Ent's competitor-alternative blog posts (titles only), the one-pager PDF (unreadable in extraction) |
| Typed changes | Sources `src-ent-seed-pr`, `src-ent-july-pr`, `src-ent-ms-marketplace`, `src-ent-pegasus-pr`, `src-ent-models-blog`. Claims `claim-ent-deploy`, `claim-ent-ai-tools`, `claim-ent-interventions`, `claim-ent-models`, `claim-ent-microsoft`, `claim-ent-customers`. Ent steps in `product-profile.ts` now cite them. |
| Evidence status | Vendor-published. Not tested. |
| Rights | Short paraphrases with links. No copied page text beyond names and figures. |
| Downstream | No private stores updated. Interview or sales use is the owner's call. |
