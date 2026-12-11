# Dux

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-11. **Next review:** 2027-01-15, or on a funding, product or customer announcement. Vendor ID `dux`; product `dux-agentic-exposure-management` (added in [the Dec 10 intake batch](ai-soc-mdr-intake-batch-2026-12.md)). No direct-competitor edges proposed.

Dux has published very little: one single-page website and one launch release. Most of this profile is therefore open questions. Treat every product statement as the company describing itself.

## Buyer decision and market placement

A vulnerability team has more scanner findings than it can patch. Which ones can an attacker actually use here, which are already blocked by controls the company owns, and what is the fastest safe way to close the rest? Start at [IT vulnerability management](https://stack.kristenaing.com/categories/it-vulnerability-management), with [CTEM](https://stack.kristenaing.com/categories/ctem) as the program lens. Dux describes itself as aligned to Gartner's CTEM framework [S2]. It works on findings and context from tools a customer already runs; it is not described as a scanner.

Likely stakeholders (editorial hypothesis): vulnerability or exposure management lead, under the CISO; infrastructure and IT owners who carry out fixes; control owners (firewall, EDR) when a mitigation uses their tool. Budget owner and buying committee are Unknown.

## Company

| Field | What the sources say | Source |
| --- | --- | --- |
| Legal name | Dux Technologies Inc. per trade coverage; the site footer says Dux, Inc. | S3, S1 |
| Launched | Out of stealth 16 Dec 2025. Founding year not stated. | S2 |
| Locations | Release datelined Tel Aviv and New York. R&D in Tel Aviv; US go-to-market being built. | S2 |
| Founders | Or Latovitz (CEO), Amit Nir (CPO), Nadav Geva (CTO). All three are described as graduates of the IDF Talpiot program who led national-scale offensive and defensive cyber and AI programs. | S2 |
| Headcount | Unknown. | — |
| Customers | The release says Dux already supports major US enterprises, unnamed. The CTO is quoted saying customers spin up AI workers to investigate vulnerabilities across their environment within minutes. No logos on the site. No customer count, deal size or win rate is published. | S2 |

## Funding timeline

| Date | Round | Amount | Leads | Others | Source |
| --- | --- | --- | --- | --- | --- |
| 2025-12-16 | Seed | $9M | Redpoint, TLV Partners, Maple Capital | Security executives from CrowdStrike, Okta and Armis, as individuals | S2 |

A Series A has been described informally but not announced. Do not add it until the company or a lead investor announces it.

<details><summary>Investors</summary>

| Investor | Who they are | Role here |
| --- | --- | --- |
| Redpoint | US multi-stage VC; Erica Brescia, managing director, is quoted in the release | Seed co-lead |
| TLV Partners | Israeli early-stage VC; Rona Segev, co-founder and managing partner, is quoted | Seed co-lead |
| Maple Capital | Israeli early-stage VC | Seed co-lead |

</details>

## Positioning timeline

| Period | Public message | Interpretation |
| --- | --- | --- |
| December 2025 launch | Agentic exposure management for the speed of AI-driven attacks. AI workers analyze exploitability, check whether existing controls already block an attack path, suggest lightweight mitigations and route remediation only when needed. Cites Mandiant for time-to-exploit falling from 32 days to 5. [S2] | Positioned on top of existing scanners and controls, not as a new scanner. |
| Current site (checked 2026-12-11) | "Safety at machine speed": exploitability analysis, lightweight mitigations, remediation acceleration. [S1] | Same three-stage story; no new product names or launches since. |

## Customer and endorsement evidence

No named customer or case study. The site quotes four security leaders [S1]:

| Person, as labeled on the site | What they say | Evidence boundary |
| --- | --- | --- |
| Andrew Wilder, CSO at Vetcor, ex-Nestlé | Dux helps teams spend limited resources on exploits they are actually vulnerable to. | Endorsement. Whether Vetcor is a customer is not stated. |
| Rinki Sethi, CSO at Upwind, ex-BILL | Dux focuses on exploitability, context and the fastest path to safety. | Endorsement; employer relationship not stated. |
| Mille Gandelsman, CPO at Opti, ex-VP at Tenable | First approach she has seen that makes exploitability practical with modern AI. | Endorsement; relationship to Dux not stated. |
| Karl Mattson, Squared Circle, ex-PennyMac | Dux helps teams respond at the pace of modern threats. | Endorsement. |

## Product and architecture

Three stages, as described by Dux [S1, S2]:

| Stage | What Dux says it does | Boundary to verify |
| --- | --- | --- |
| Exploitability analysis | Maps how vulnerabilities, assets and controls connect, to separate reachable findings from exploitable ones, and checks whether existing controls already block an attack path. | Method, data sources and accuracy not published. |
| Lightweight mitigation | Suggests a missing control or configuration change the customer can deploy with its existing stack, as a stopgap or instead of a patch. | The site says customers deploy these themselves. Whether Dux can execute any change is not stated. |
| Remediation acceleration | Ties data sources together, auto-tags assets and identifies who should fix what. | Ticketing and ownership sources not named. |

Not published: integrations list, deployment model (SaaS, agentless or otherwise), data residency, pricing and editions, compliance reports, product documentation, analyst coverage.

## Where Dux enters a shortlist

Editorial hypotheses, not tested.

| Buyer already has | Why Dux may enter | Decision that clarifies overlap |
| --- | --- | --- |
| Tenable, Qualys or Rapid7 with a large backlog | Adds an exploitability verdict and control-based mitigations on top of scanner findings. | Does the buyer want a layer on the scanner, or a platform that replaces scanner prioritization? |
| A unified exposure platform under evaluation (for example [Zafran](zafran-profile-2026-12.md) or [Nagomi](nagomi-profile-2026-12.md)) | Same buyer question and similar existing-controls language. | Compare verdicts and mitigations on the same findings; compare integration depth and maturity. |
| A remediation-execution tool ([Cogent](cogent-security-profile-2026-12.md), [Averlon](averlon-profile-2026-12.md)) | Overlaps on routing work to owners. | Is the bottleneck deciding what matters, or getting fixes done? |

## Pilot design

Choose 50 to 100 findings from the existing scanner, including a few with known compensating controls and a few known to be exploitable. Measure: connection time; how many findings get a verdict; whether verdicts match known cases; whether each suggested mitigation is specific enough for the control owner to apply; and the evidence shown behind each verdict. Ask for the data the platform reads, where it is stored, and who can approve or execute a change.

## Unknowns

Integrations; deployment and data handling; whether any change is executed by Dux; pricing; compliance reports; named customers; headcount; any funding after the seed.

## Source and review record

All checked 2026-12-11. Paraphrases only.

| ID | Source | Type | Published | Scope |
| --- | --- | --- | --- | --- |
| S1 | [dux.io](https://dux.io/) — catalog `src-asm-dux-home` | Company site | Unknown | Product stages, endorsement quotes, footer name |
| S2 | [Launch release, Business Wire](https://www.businesswire.com/news/home/20251216193951/en/Dux-Launches-from-Stealth-With-%249M-Seed-Round-to-Bring-Agentic-Exposure-Management-to-Modern-Cyber-Defense) — catalog `src-emi-dux-seed-release` | Company release | 2025-12-16 | Funding, founders, locations, use of funds, CTEM framing, customer statement |
| S3 | [SiliconANGLE launch coverage](https://siliconangle.com/2025/12/16/dux-launches-9m-seed-round-tackle-ai-driven-cyber-exposure/) | Coverage | 2025-12-16 | Legal name only |

Other coverage (SecurityWeek, Ynet, VentureBeat) repeats the release.
