# Dux

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-11. **Next review:** 2027-01-15, or on a funding, product or customer announcement. Vendor ID `dux`; product `dux-agentic-exposure-management` (added in [the Dec 10 intake batch](ai-soc-mdr-intake-batch-2026-12.md)). No direct-competitor edges proposed.

## Buyer question and placement

A vulnerability team has more scanner findings than it can patch. Which ones can an attacker actually use here, which are already blocked by controls the company owns, and what is the fastest safe way to close the rest? Start at [IT vulnerability management](https://stack.kristenaing.com/categories/it-vulnerability-management), with [CTEM](https://stack.kristenaing.com/categories/ctem) as the program lens. Dux works on findings from tools a customer already runs; it is not described as a scanner.

Likely stakeholders (editorial hypothesis): vulnerability or exposure management lead, under the CISO; infrastructure and IT owners who carry out fixes. Budget owner and buying committee are Unknown.

## Company

| Field | What the sources say | Source |
| --- | --- | --- |
| Legal name | Dux Technologies Inc. per trade coverage; the site footer says Dux, Inc. | S2 (coverage), S1 |
| Founded / launched | Out of stealth 16 Dec 2025. Founding year not stated. | S2 |
| Locations | Release datelined Tel Aviv and New York; R&D in Tel Aviv, US go-to-market. | S2 |
| Founders | Or Latovitz (CEO), Amit Nir (CPO), Nadav Geva (CTO). All three are described as graduates of the IDF Talpiot program who led national-scale offensive and defensive cyber and AI work. | S2 |
| Headcount | Unknown. One data aggregator estimates about 40; not verified. | — |
| Customers | Release says Dux already supports "major U.S. enterprises", unnamed. No logos on the site. Customer count and win rates heard elsewhere are unverified and not recorded. | S2 |

## Funding timeline

| Date | Round | Amount | Leads | Others | Source |
| --- | --- | --- | --- | --- | --- |
| 2025-12-16 | Seed | $9M | Redpoint, TLV Partners, Maple Capital | Security executives from CrowdStrike, Okta and Armis (as individuals) | S2 |

A Series A has been described informally but not announced. Do not add it until the company or a lead investor announces it.

## Product

The site and launch release describe one platform in three stages [S1, S2]:

| Stage | What Dux says it does | Boundary |
| --- | --- | --- |
| Exploitability analysis | AI agents map how vulnerabilities, assets and controls connect to separate reachable findings from exploitable ones, and check whether existing controls already block an attack path. | Method, data sources and accuracy not published. |
| Lightweight mitigation | Suggests a missing control or configuration change the customer can deploy with its existing stack, as a stopgap or instead of a patch. | The site says customers deploy these themselves; whether Dux can execute any change is not stated. |
| Remediation acceleration | Correlates data sources, auto-tags assets and identifies who should remediate what. | Ticketing and ownership integrations not named. |

Integrations, deployment model (SaaS, agentless or otherwise), pricing, editions and data handling are all Unknown. No public documentation was found.

## Evaluation questions

1. Which scanners, asset inventories and security controls does Dux read, and does it need any agent or network access beyond API connections?
2. For three real findings, show the exploitability verdict, the evidence behind it and the suggested mitigation. Check the verdict against an independent test.
3. Can Dux apply a mitigation or open a change itself, and with what approval step?
4. Does it replace any existing tool, or only sit on top of the scanner? This decides whether the budget is new or a swap.

## Overlap notes

Other vendors in this category use similar language about exploitability and existing controls, including [Zafran](zafran-profile-2026-12.md) and Nagomi. That is a shared positioning theme from vendor pages, not tested parity. No public head-to-head or win/loss evidence was found.

## Original sources

- S1 [dux.io](https://dux.io/), loaded 2026-12-10 and 2026-12-11 — `src-asm-dux-home`. Single-page site; customer quotes from security leaders, no customer logos.
- S2 [Launch release, Business Wire, 2025-12-16](https://www.businesswire.com/news/home/20251216193951/en/Dux-Launches-from-Stealth-With-%249M-Seed-Round-to-Bring-Agentic-Exposure-Management-to-Modern-Cyber-Defense) — `src-emi-dux-seed-release`. Funding, founders, locations, use of funds, CTEM framing.

Trade coverage (SecurityWeek, SiliconANGLE, Calcalist, VentureBeat) repeats the release and adds nothing independent.
