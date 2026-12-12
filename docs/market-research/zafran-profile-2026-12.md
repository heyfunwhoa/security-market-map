# Zafran

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-11. **Next review:** 2027-01-15, or on a funding, acquisition or product announcement. Vendor ID `zafran`; product `zafran-platform` (added in the [SACR remaining batch](sacr-remaining-batch-2026-12.md)). No direct-competitor edges proposed.

## Buyer decision and market placement

Which findings are exploitable in this environment, which are already covered by controls the company owns, and how do we close the rest fastest? Start at [IT vulnerability management](https://stack.kristenaing.com/categories/it-vulnerability-management), with [CTEM](https://stack.kristenaing.com/categories/ctem) as the program lens. Zafran aggregates findings from existing scanners and, since 2025, also sells its own detection module, so it can be evaluated either as a layer on the scanner or as a scanner replacement [S3, S11].

Likely stakeholders (editorial hypothesis): vulnerability or exposure management lead and CISO; firewall, WAF and EDR owners when mitigations use their tools; IT and engineering owners who receive remediation tickets.

## Company

| Field | What the sources say | Source |
| --- | --- | --- |
| Founded | 2022, per trade coverage. | S13 |
| Headquarters | Release datelines read New York; R&D in Israel. | S1, S4 |
| Founders | Sanaz Yashar (CEO; earlier Israeli military intelligence and Mandiant, per coverage), Ben Seri (CTO), Snir Havdala (CPO). Calcalist reported in July 2026 that Havdala had recently left; not confirmed on Zafran's own pages. | S13, S14 |
| Traction | Series C release: ARR more than tripled and valuation doubled since the prior round; no figures. | S4 |
| Named customers | Logos on the home page: ABC Fitness, Chipotle, ConocoPhillips, Enpro, Kraft Heinz, Monolithic Power Systems, Sallie Mae, Schreiber Foods, SkyWest Airlines, Summit Utilities. | S7 |

## Funding timeline

| Date | Round | Amount | Leads | Others | Source |
| --- | --- | --- | --- | --- | --- |
| 2024-03-28 | Launch financing (seed + Series A) | "Over $30M" | Sequoia Capital, Cyberstarts | Cerca Partners, Penny Jar | S1 |
| 2024-09 | Series B | $40M (reported) | Sequoia Capital growth fund (reported) | Existing investors; David Fischer (reported) | S13 (coverage only) |
| 2025-12-02 | Series C | $60M; $130M total | Menlo Ventures | Sequoia Capital, Cyberstarts, PSP Growth, Vintage Investment Partners, Knollwood Investment | S4 |
| 2026, date not confirmed | Strategic | Undisclosed | Amex Ventures | — | S7, S6 |
| 2026-07-22 | Strategic | Undisclosed | Cisco Investments | — | S6 |

Disagreements kept: the March 2024 money is "over $30M" per the company, "$25M Series A plus $5M seed" per Calcalist at the time and "$30.5M seed" per Calcalist later. No company release for the September 2024 round was found. Calcalist expected Cisco's check to take total funding past $140M; the company says only that it extends the $130M. One SecurityWeek version of the Series C story calls Zafran Belgian and mentions a $60M Series B; both conflict with the company's releases and are treated as errors.

<details><summary>Investors</summary>

| Investor | Role here |
| --- | --- |
| Sequoia Capital | Launch co-lead; Series B lead (reported); Series C |
| Cyberstarts | Launch co-lead; Series C |
| Menlo Ventures | Series C lead |
| Amex Ventures, Cisco Investments | Strategic investors, 2026 |

</details>

## Positioning timeline

| Period | Public message | Interpretation |
| --- | --- | --- |
| March 2024 | "Risk and mitigation platform": mobilize existing security controls to defuse exploitation beyond patching. [S1] | Started from compensating controls, not scanning. |
| August 2025 | Zafran Detector: continuous vulnerability detection that uses existing endpoint agents, presented as completing an end-to-end threat exposure management platform. Patent US-12141297 cited. [S2] | Moved into detection, which puts it against scanners as well as prioritization tools. |
| December 2025 | Agentic Exposure Management on the AI-native Exposure Graph: agents find owners, assess patch impact and deploy fixes and mitigations with human-in-the-loop guardrails. [S4] | The agentic story arrives with the Series C. |
| April 2026 | Zafran AIR: rapid-response, agentless offering to stand up AI resilience in days. [S5] | A fast-start package aimed at buyers reacting to AI-driven exploitation. |
| July–August 2026 | Cisco strategic investment [S6]; Attack Chain Killswitch with Google Threat Intelligence, finding the single action that breaks the most attack paths [S8]. | Partnerships with large platforms; attack-path framing joins the exploitability story. |
| Late 2026 | Offensive Validation agents announced on the home page [S7]; named an Overall, Product and Innovation Leader in KuppingerCole's 2026 Attack Surface Management compass [S9]. | Now spans detect, prioritize, validate and mitigate. |

## Customer profiles

From Zafran's case-study pages. Results are vendor-published and mostly anonymized.

| Customer | Trigger | Published outcome | Evidence boundary |
| --- | --- | --- | --- |
| **Summit Utilities** (Aaron Baillio, Director of InfoSec) | Wanted to augment patch management without new agents. | 91% reduction in CVSS criticals; a casestudies.com summary adds that Summit dropped plans to buy additional scanners. [S10] | Reduction is in findings flagged critical, not measured breaches. |
| **Hospital Sisters Health System** | 3-week evaluation in September 2024 met all success criteria. | 87% fewer vulnerabilities needing urgent action. [S10] | Vendor-published. |
| **Sallie Mae** (Steve Lodin, VP InfoSec) | Quoted in the Series C release and case-study index. | AI assessment took work from days to minutes. [S4] | Quote, not a measured study. |
| Anonymous financial services firm | Cisco announced end-of-life for Kenna Security. | Replaced Kenna in weeks; CISO quoted on eliminating 90% of CVSS criticals. [S10] | A displacement story worth noting given Cisco's later investment. |
| Anonymous Fortune 500 pharma, insurers, Fortune 1000 manufacturer | Various | 95% fewer CVSS criticals (pharma); board-ready exposure maps (insurers). [S10] | Anonymized. |

## Product and architecture

| Component | What Zafran says it does | Boundary to verify |
| --- | --- | --- |
| Exposure Graph | Links each finding to asset, network path, runtime status and threat activity, and reads live control configurations to see what already protects the asset. [S7] | Agentless; API connections. Freshness of control data not stated. |
| Integrations | "100+"; examples include Tenable, Rapid7, Wiz, AWS, Snyk, ServiceNow, CrowdStrike Falcon, Akamai WAF and Palo Alto NGFW. [S7] | Depth per integration (read-only vs write) not reviewed. |
| Zafran Detector / Discover | Detects vulnerabilities continuously using existing endpoint agents; marketed with a "replace your scanner in 30 days" plan. Sold as Zafran Discover, an add-on, on AWS Marketplace. [S2, S11] | Coverage against an existing scanner on the same hosts. |
| Agentic Exposure Management | Agents discover assets, add context, assess exploitability, find owners, assess patch impact and deploy fixes and mitigations with human approval. [S4] | Which actions run without approval. |
| Mitigation | Uses existing firewall, WAF and EDR policies to block a threat before a patch. Zafran quotes Gartner saying it pushes mitigation policies to existing controls automatically. [S7, S12] | Which controls it writes to; rollback. |
| Attack Chain Killswitch | With Google Threat Intelligence, finds the action that disrupts the most attack chains. [S8] | Vendor claim. |
| Offensive Validation, Zero Day Agent | Agents test exposures like an attacker; matches new flaws to live software before a CVE exists. [S7] | Recently announced; availability not reviewed. |

**Packaging and pricing.** KuppingerCole describes three tiers (Core; Core with RemOps; Core with RemOps and Discover), priced per managed asset, endpoint or cloud workload annually [S9]. No public prices. Sold through AWS Marketplace; one marketplace reviewer describes running a private SaaS instance in their own cloud [S11].

**Trust.** The AWS Marketplace listing shows SOC 2 Type 2, ISO/IEC 27001:2022 and GDPR from Zafran's trust center data [S11]. A third-party directory also lists ISO 42001 and TX-RAMP; not confirmed at trust.zafran.io.

**Analyst mentions.** Two Gartner Emerging Tech reports in 2026 (vendor-selected quotes) [S7, S12]; KuppingerCole 2026 ASM Leadership Compass, Overall Leader [S9].

## Where Zafran enters a shortlist

Editorial hypotheses.

| Buyer already has | Why Zafran may enter | Decision that clarifies overlap |
| --- | --- | --- |
| Kenna (end-of-life) or another RBVM tool | Direct replacement story with a published case. [S10] | Keep a prioritization layer, or move to a platform that also mitigates and detects? |
| Tenable, Qualys or Rapid7 | Layer on top, or replace the scanner with Discover. [S11] | Run Discover against the existing scanner on the same asset sample. |
| Earlier-stage peers ([Dux](dux-profile-2026-12.md), [Nagomi](nagomi-profile-2026-12.md)) | Same existing-controls language; Zafran is further along on funding, named customers and analyst coverage. | Compare verdicts and mitigations on the same findings. |

## Pilot design

Connect two scanners and two controls (for example EDR and WAF). Pick findings with known compensating controls and known exploitable ones. Measure deduplication, the "already protected" verdict on known cases, time from connection to first verdict, and one mitigation from recommendation to applied change, including who approves it and how it is rolled back. If Discover is in scope, compare its findings with the incumbent scanner on the same hosts.

## Unknowns

Snir Havdala's status; September 2024 round details; Amex Ventures date and amount; Cisco amount and any product or channel commitment; per-integration write access; Offensive Validation availability; pricing.

## Source and review record

All checked 2026-12-11. Paraphrases only.

| ID | Source | Type | Published | Scope |
| --- | --- | --- | --- | --- |
| S1 | [Emerges from stealth with over $30M](https://www.zafran.io/resources/zafran-emerges-from-stealth-with-over-30m-as-the-first-risk-and-mitigation-platform-to-fight-threat-exploitation) | Company release | 2024-03-28 | Launch funding, original positioning |
| S2 | [Introduces the Zafran Detector](https://www.accessnewswire.com/newsroom/en/computers-technology-and-internet/zafran-security-introduces-the-%22zafran-detector%22-for-continuous-v-1054759) | Company release | 2025-08-05 | Detector, patent |
| S3 | [Exposure assessment and remediation page](https://www.zafran.io/exposure-assessment-remediation) | Company page | Unknown | Scanner-replacement claims |
| S4 | [Triples ARR in $60M round](https://www.zafran.io/resources/zafran-triples-arr-in-60m-round-to-reinvent-exposure-management-with-agentic-ai) | Company release | 2025-12-02 | Series C, agents, Sallie Mae quote |
| S5 | [Zafran AIR](https://www.accessnewswire.com/newsroom/en/computers-technology-and-internet/zafran-launches-zafran-air-a-rapid-response-offering-to-help-ente-1161903) | Company release | 2026-04-28 | Rapid-response offering |
| S6 | [Strategic investment from Cisco Investments](https://www.zafran.io/resources/zafran-announces-strategic-investment-from-cisco-investments) | Company release | 2026-07-22 | Cisco; lists Amex Ventures |
| S7 | [zafran.io home page](https://www.zafran.io/) | Company site | Unknown | Products, integrations, logos, analyst mentions |
| S8 | [Attack Chain Killswitch](https://www.zafran.io/resources/zafran-launches-attack-chain-killswitch-in-collaboration-with-google-threat-intelligence) | Company blog | 2026-08-03 | Google Threat Intelligence capability |
| S9 | [KuppingerCole 2026 ASM recognition](https://www.newswire.com/news/zafran-recognized-as-an-overall-product-and-innovation-leader-in-22884568); [KuppingerCole vendor page](https://www.kuppingercole.com/vendors/zafransecurity) | Company release; analyst page | 2026-11-05 | Compass placement; tiers and pricing model |
| S10 | [Case studies index](https://zafran.io/case-studies) and linked studies (Summit Utilities, HSHS, Kenna replacement, pharma, insurers) | Company case studies | Various | Customer outcomes |
| S11 | [AWS Marketplace: platform](https://aws.amazon.com/marketplace/pp/prodview-3fcfd4kifsf7k) and [Zafran Discover add-on](https://aws.amazon.com/marketplace/pp/prodview-37uyupx3zxui2); [Replace your scanner in 30 days](https://www.zafran.io/replace-your-scanner-in-30-days) | Marketplace listings; company page | Unknown | Discover, compliance badges, reviews |
| S12 | [Gartner reviewed 150 startups](https://zafran.io/resources/gartner-reviewed-150-startups-in-exposure-management-only-zafran-covers-the-full-lifecycle) | Company blog citing Gartner | 2026 | Vendor-selected Gartner quotes |
| S13 | [Calcalist: Zafran nets $40M](https://calcalistech.com/ctechnews/article/h1exmt92c) | Coverage | 2024-09 | Series B, founders, founding year |
| S14 | [Calcalist: after founder departure, Cisco invests](https://www.calcalistech.com/ctechnews/article/a6lm0ykz3) | Coverage | 2026-07 | Havdala departure; funding estimate |
