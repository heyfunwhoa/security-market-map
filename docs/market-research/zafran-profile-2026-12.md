# Zafran

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-11. **Next review:** 2027-01-15, or on a funding, acquisition or product announcement. Vendor ID `zafran`; product `zafran-platform` (added in the [SACR remaining batch](sacr-remaining-batch-2026-12.md)). No direct-competitor edges proposed.

## Buyer question and placement

Same buyer question as the rest of the category: which findings are exploitable in this environment, which are already covered by controls the company owns, and how do we close the rest fastest? Start at [IT vulnerability management](https://stack.kristenaing.com/categories/it-vulnerability-management), with [CTEM](https://stack.kristenaing.com/categories/ctem) as the program lens. Zafran aggregates findings from existing scanners and also sells its own discovery module.

Likely stakeholders (editorial hypothesis): vulnerability or exposure management lead and CISO; firewall, WAF and endpoint owners when mitigations use their tools.

## Company

| Field | What the sources say | Source |
| --- | --- | --- |
| Founded | 2022, per trade coverage. | S5 |
| Headquarters | Release datelines read New York, NY; R&D in Israel. | S1, S2 |
| Founders | Sanaz Yashar (CEO), Ben Seri (CTO), Snir Havdala (CPO). Calcalist reported in July 2026 that Havdala had recently left; the company's own pages were not checked for this. | S5, S6 |
| Customers named on the site | ABC Fitness, Chipotle, ConocoPhillips, Enpro, Kraft Heinz, Monolithic Power Systems, Sallie Mae, Schreiber Foods, SkyWest Airlines, Summit Utilities (logos). Sallie Mae's VP of InfoSec is quoted in the Series C release. | S4, S2 |
| Traction | Series C release says ARR more than tripled and valuation doubled since the prior round; no dollar figures. | S2 |

## Funding timeline

| Date | Round | Amount | Leads | Others | Source |
| --- | --- | --- | --- | --- | --- |
| 2024-03-28 | Launch financing (seed + Series A) | "Over $30M" | Sequoia Capital, Cyberstarts | Cerca Partners, Penny Jar | S1 |
| 2024-09 | Series B | $40M (reported) | Sequoia Capital growth fund (reported) | Existing investors; David Fischer (reported) | S5 (coverage only) |
| 2025-12-02 | Series C | $60M; $130M total | Menlo Ventures | Sequoia Capital, Cyberstarts, PSP Growth, Vintage Investment Partners, Knollwood Investment | S2 |
| 2026 (date not confirmed) | Strategic | Undisclosed | Amex Ventures | — | S4 |
| 2026-07-22 | Strategic | Undisclosed | Cisco Investments | — | S3 |

Disagreements to keep: the March 2024 money is called "over $30M" by the company, "$25M Series A plus $5M seed" by Calcalist at the time, and "$30.5M seed" by Calcalist later. No company release for the September 2024 round was found; its amount and lead come from Calcalist. Calcalist expected Cisco's check to take total funding past $140M; the company says only that it extends the $130M. One SecurityWeek version of the Series C story calls Zafran Belgian and refers to a $60M Series B; both conflict with the company's releases and are treated as errors.

## Product

Built on what Zafran calls an AI-native Exposure Graph [S2, S4]:

| Component | What Zafran says it does | Boundary |
| --- | --- | --- |
| Exposure Graph | Links each finding to its asset, network path, runtime status and threat activity, and reads live control configurations to see what already protects the asset. | Agentless; works through API connections to existing tools. |
| Integrations | "100+"; examples on the site include Tenable, Rapid7, Wiz, AWS, Snyk, ServiceNow, CrowdStrike Falcon, Akamai WAF and Palo Alto NGFW, plus its own Zafran Discover. | Full list and depth per integration not reviewed. |
| Agentic Exposure Management | Agents discover assets, add risk context, assess exploitability, find owners, assess patch impact and deploy fixes and mitigations with human-in-the-loop guardrails. | Which actions run without approval is not stated. |
| Mitigation | Uses existing firewall, WAF and EDR policies to block a threat before a patch. | Which controls it can change directly versus ticket remains an open question in the catalog. |
| Offensive Validation | AI agents test the environment like an attacker to prove which exposures are real. | Newly announced; scope and availability not reviewed. |
| Zero Day Agent | Matches newly disclosed flaws to live software inventory before a CVE exists. | Vendor claim only. |
| Attack Chain Killswitch | With Google Threat Intelligence, finds the single action that removes the most risk. | Vendor claim only. |

Analyst mentions on the site: two 2026 Gartner Emerging Tech reports (unified exposure management platforms; autonomous exposure remediation). These are vendor-selected mentions, not rankings.

## Evaluation questions

1. Connect two scanners and one control (for example a WAF). Check deduplication and the "already protected" verdict on known cases.
2. Walk one mitigation from recommendation to applied change. Who approves it, and how is it rolled back?
3. How much of the value depends on Zafran Discover versus the customer's existing scanners?
4. What changes for the buyer now that Cisco is an investor: any product integration or channel commitment? Nothing beyond the investment is announced.

## Overlap notes

Dux, Nagomi, Cogent Security and Averlon all use exploitability language. Zafran is the most funded of these and names the most customers. Zafran and Dux both stress using existing controls as mitigations; that is shared positioning from vendor pages, not tested parity. No public head-to-head evidence was found.

## Original sources

- S1 [Zafran — emerges from stealth with over $30M](https://www.zafran.io/resources/zafran-emerges-from-stealth-with-over-30m-as-the-first-risk-and-mitigation-platform-to-fight-threat-exploitation), 2024-03-28. Company release.
- S2 [Zafran — triples ARR in $60M round](https://www.zafran.io/resources/zafran-triples-arr-in-60m-round-to-reinvent-exposure-management-with-agentic-ai), 2025-12-02. Company release.
- S3 [Zafran — strategic investment from Cisco Investments](https://www.zafran.io/resources/zafran-announces-strategic-investment-from-cisco-investments), 2026-07-22. Company release; also lists Amex Ventures among existing investors.
- S4 [zafran.io home page](https://www.zafran.io/), loaded 2026-12-11. Products, integrations, customer logos, Amex Ventures announcement link, analyst mentions.
- S5 [Calcalist — Zafran nets $40M](https://calcalistech.com/ctechnews/article/h1exmt92c), 2024-09. Coverage; Series B amount, lead, founders, founding year.
- S6 [Calcalist — after founder departure, Cisco invests](https://www.calcalistech.com/ctechnews/article/a6lm0ykz3), 2026-07. Coverage; Havdala departure, total funding estimate.
