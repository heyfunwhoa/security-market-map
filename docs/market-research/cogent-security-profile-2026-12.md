# Cogent Security

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-11. **Next review:** 2027-01-15, or on a funding or product announcement. Vendor ID `cogent-security`; product `cogent-vulnerability-agents` (added in [the Dec 11 intake](exposure-management-intake-2026-12-11.md)). No direct-competitor edges proposed.

## Buyer decision and market placement

The team already knows what is vulnerable; the problem is getting fixes done. Who owns this asset, what is the right fix, will it break anything, and has it actually been fixed? Start at [IT vulnerability management](https://stack.kristenaing.com/categories/it-vulnerability-management), with [CTEM](https://stack.kristenaing.com/categories/ctem) adjacent. Cogent emphasizes remediation work more than compensating controls.

Likely stakeholders (editorial hypothesis): vulnerability management lead and CISO; IT and engineering teams who receive and close remediation work. MSSPs are a stated channel interest [S6].

## Company

| Field | What the sources say | Source |
| --- | --- | --- |
| Founded | Disagreement: 2024 (Dealroom, Preqin) vs 2025 (SiliconANGLE). Launched from stealth July 2025. | S1, S2 |
| Locations | Launch release datelined San Francisco; engineering in Silicon Valley. Founded at Greylock's San Francisco office per Greylock. Some coverage places it in Austin; not confirmed. | S1, S5 |
| Founders | Vineet Edupuganti (CEO; earlier product leader at Abnormal AI), Geng Sng (CTO; earlier technical lead at Abnormal AI), Thanos Baskous (VP Engineering; earlier led infrastructure at Coinbase, including large-scale vulnerability remediation, and Blackstone). | S1, S3, S4 |
| Customers | Named by the company: Alteryx (CISO Lucas Moody quoted at launch) and CSC Generation (case study). Greylock's post also names BILL, University of the Pacific and LangChain. The Series A post says dozens of Fortune 1000 companies. | S1, S2, S7, S5 |

## Funding timeline

| Date | Round | Amount | Leads | Others | Source |
| --- | --- | --- | --- | --- | --- |
| 2025-07-14 | Seed | $11M | Greylock (Edge program) | Lockstep; angels including from OpenAI | S1 |
| 2026-02-18 | Series A | $42M; $53M total | Bain Capital Ventures | Greylock, Definition; founders and executives from OpenAI, Abnormal and Datadog | S2, S3 |

Enrique Salem (Bain Capital Ventures partner, former Symantec CEO) led the Series A; Saam Motamedi (Greylock) led the seed [S3].

## Positioning timeline

| Period | Public message | Interpretation |
| --- | --- | --- |
| July 2025 launch | An "AI taskforce" for vulnerability management: agents gather context, prioritize, find the right fix, shepherd issues to resolution and package executive reporting. Agents start with knowledge of the customer's organization and workflows. [S1] | Remediation workflow first. |
| February 2026 | Agents investigate findings in context, determine ownership, assess risk, generate remediation steps and track fixes to verified completion behind configurable approval gates. Customers grant "slices of autonomy" over time, starting in safer environments. [S2, S3] | Autonomy framed as earned gradually. |
| May 2026 | Two new capabilities aimed at moving from disclosure to response in hours, citing Cogent's own analysis of 69,159 CVEs. [S8] | Speed after disclosure joins the remediation story. |
| Current site (checked 2026-12-11) | Four stages: Discover, Assess, Remediate (from assisted to fully autonomous), Report. Mentions a research lab. [S7] | — |

## Customer evidence

| Customer | What is published | Evidence boundary |
| --- | --- | --- |
| **CSC Generation** | Case study "Drives Toward VM Autonomy with Cogent". [S7] Coverage describes it as a commerce consolidator that acquired Backcountry.com and other brands. [S2] | Case study body not read. |
| **Alteryx** (Lucas Moody, CISO) | Quoted in the launch release. [S1] | Quote. Moody is also quoted on Averlon's site. |
| Site metrics | 3x team output; 97% reduction in exposure window for critical vulnerabilities; 3 hours from onboarding to full assessment. Each links to a case study. [S7] | No method or sample size on the page. |

## Product and architecture

| Stage | What Cogent says it does | Boundary to verify |
| --- | --- | --- |
| Discover | Finds vulnerable software soon after a new disclosure. [S7] | Whether it scans or relies on existing scanners. |
| Assess | Scores risk by business impact, with organizational context. [S1, S7] | Data sources. |
| Remediate | Finds fixes, assesses impact, assigns owners and tracks to verified completion; moves from assisted to fully autonomous behind approval gates. [S2, S7] | Which actions run without approval; rollback. |
| Report | Evidence-backed reporting of verified fixes. [S7] | — |

**Not published on pages read:** named integrations (an Integrations page exists but was not read), deployment model, pricing (a free risk assessment is offered), compliance details (a Trust Center link exists, contents not read), analyst coverage.

## Where Cogent enters a shortlist

Editorial hypotheses.

| Buyer already has | Why Cogent may enter | Decision that clarifies overlap |
| --- | --- | --- |
| A scanner and prioritization layer, but a slow fix rate | Focus is the remediation workflow and owner follow-through. | Is the bottleneck deciding what matters, or getting it fixed? |
| An exposure platform with agents ([Zafran](zafran-profile-2026-12.md), [Nagomi](nagomi-profile-2026-12.md)) | Overlaps on routing and verification. | Compare fix completion on the same backlog. |
| A developer-centric remediation tool ([Averlon](averlon-profile-2026-12.md)) | Both fix things; Cogent appears more IT and infrastructure oriented, Averlon more cloud and code. | Which teams own the fixes? |

## Pilot design

Pick one business unit's backlog. Measure owner attribution accuracy, time from finding to an accepted fix plan, how many fixes reach verified closure in 30 days, and any fix that caused breakage. Record exactly which steps ran with and without approval.

## Unknowns

Integrations; deployment; headquarters; founding year; case-study methods; pricing; compliance reports.

## Source and review record

All checked 2026-12-11. Paraphrases only.

| ID | Source | Type | Published | Scope |
| --- | --- | --- | --- | --- |
| S1 | [Launch release, Business Wire](https://www.businesswire.com/news/home/20250714138382/en) | Company release | 2025-07-14 | Seed, founders, product steps, Alteryx quote |
| S2 | [Series A post](https://cogent.com/blog/cogent-security-raises-42m-series-a); [FinTech Global](https://fintech.global/2026/02/19/security-ai-platform-cogent-bags-42m-series-a/) | Company post; coverage | 2026-02-18 | Series A, approval gates, customers |
| S3 | [Fortune exclusive](https://fortune.com/2026/02/18/exclusive-bain-and-greylock-bet-42-million-that-ai-agents-can-finally-fix-cybersecuritys-messiest-bottleneck/) | Coverage | 2026-02-18 | Investors' partners, founder backgrounds, autonomy approach |
| S4 | [Cogent about page](https://www.cogent.com/company/about) | Company page | Unknown | Founder titles and backgrounds |
| S5 | Greylock post introducing Cogent, seen in a LinkedIn repost by a Greylock partner | Investor post (secondary copy) | 2026 | Founding story, named customers |
| S6 | [MSSP Alert](https://www.msspalert.com/news/startup-cogent-comes-to-vulnerability-management-armed-with-ai-agents) | Coverage | 2025-07 | MSSP interest |
| S7 | [cogent.com home page](https://cogent.com/) | Company site | Unknown | Four stages, metrics, CSC Generation case |
| S8 | [SiliconANGLE: new autonomous response tools](https://siliconangle.com/?p=764841) | Coverage | 2026-05-27 | May 2026 capabilities, CVE analysis |
