# Nagomi Security

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-11. **Next review:** 2027-01-15, or on a funding or product announcement. Vendor ID `nagomi`; product `nagomi-platform` (added in the [SACR remaining batch](sacr-remaining-batch-2026-12.md)). No direct-competitor edges proposed.

## Buyer decision and market placement

Nagomi starts from a slightly different question than most of its peers: are the security tools a company already owns configured to stop the threats that matter, and where are the gaps? It now extends that into exposure management with agents that investigate, route and verify fixes. Start at [CTEM](https://stack.kristenaing.com/categories/ctem) and [IT vulnerability management](https://stack.kristenaing.com/categories/it-vulnerability-management); control coverage and posture are as central here as scanner findings.

Likely stakeholders (editorial hypothesis): CISO and security operations or exposure management lead; owners of EDR, identity, email and cloud security tools whose settings Nagomi assesses.

## Company

| Field | What the sources say | Source |
| --- | --- | --- |
| Founded | January 2023, under the name Vena Security. | S2 |
| Locations | New York and Tel Aviv. | S2, S4 |
| Founders | Emanuel Salmona (CEO; earlier GM EMEA at Claroty), Jonathan Meler (CPO; early employee at Demisto, acquired by Palo Alto Networks), Shai Mendel (CTO; earlier Director of Engineering at Snyk). | S3 |
| Board | Morgan Gerlak (TCV) joined alongside the founders and Team8's Liran Grinberg and Nadav Zafrir. | S2 |
| Early traction | At launch the CEO said Nagomi had its first 10 customers and $1M ARR in its first year, with founder-led sales and no sales team. | S4 |
| Named customers | Home page logos: Applied Industrial Technologies, KAYAK, BHP, Hard Rock, The Home Depot, Topsoe, Children's National Hospital, Priceline, Jackson, Alarm.com, Mercury Insurance, PriceSmart. | S6 |

## Funding timeline

| Date | Round | Amount | Leads | Others | Source |
| --- | --- | --- | --- | --- | --- |
| Unannounced until April 2024 | Seed | $7M | Team8 | — | S3 |
| 2024-04-24 | Series A | $23M; $30M total | TCV | CrowdStrike Falcon Fund, Okta Ventures, Team8, angels | S2, S3 |

No later round found. Aggregator headcount estimates are about 70; not verified.

## Positioning timeline

| Period | Public message | Interpretation |
| --- | --- | --- |
| April 2024 launch | "Proactive security and threat exposure management": map real threats to existing tools and show the level of protection plus a plan of action. The CEO cited over 80% of breaches happening at organizations that already had a tool that could have prevented them. [S2] | Started from tool effectiveness, not vulnerability backlogs. |
| 2025 | CrowdStrike partnership: Nagomi ingests Falcon Adversary Intelligence and maps attacker techniques to the customer's current controls. [S5] | Threat-informed control assessment, with a strategic investor as partner. |
| March 2026 | Agentic Exposure Ops: a continuous loop of investigate, remediate and verify, with evidence at each step. Security teams set priorities and approvals; agents handle validation and coordination. [S1] | Moves from visibility to driving fixes, matching the category's agentic shift. |
| Current site (checked 2026-12-11) | Modules for Attack Surface Management, Exposure Management and Exposure Governance; agents branded AI Exposure Eliminators. [S6] | Broader module list than the 2024 launch. |

## Customer evidence

| Customer / speaker | What they say | Evidence boundary |
| --- | --- | --- |
| Iain Paterson, CISO, WELL Health Technologies | Nagomi turned scattered exposure data into operational context; not another visibility tool. Describes agents investigating exposures, assessing compensating controls and asset criticality, and producing a verdict with tickets routed to teams. [S1] | Quote in the launch release. |
| Home page quotes: Redis, Optus, HomeServe, Applied, Topsoe | Named individuals (CISOs and others) quoted on the site. [S6] | Testimonials; deployment scope not stated. |
| Twelve logos on the home page | See Company. [S6] | Logos only; no case studies read. |

## Product and architecture

Described in a May 2026 company blog as two layers [S7]:

| Layer | What Nagomi says it does | Boundary to verify |
| --- | --- | --- |
| Exposure Lens | Normalized context layer built from read-only API integrations; one resolved view per asset, deciding whether conditions create real exploitable exposure. | Read-only, so it cannot change settings itself. |
| Integrations | Named: Tenable, Rapid7, Qualys (scanners); Wiz, Palo Alto (cloud); CrowdStrike, SentinelOne (EDR); ServiceNow, Jira (ticketing). Also identity, email security, device management, network security, asset inventories, CMDBs and threat feeds without named vendors. One aggregator says 40+ integrations; not confirmed. | Full list not reviewed. |
| Agentic Engine | Agents fire on new CVEs, configuration drift, degraded controls or new privileged identities; they investigate, filter out non-exposures with documented reasoning, create cases and route tickets. | Analysts review outcomes and approve actions. |
| Verification | After a fix, agents recheck the asset and the compensating controls; the case closes as verified and reopens automatically if a setting drifts. | Recheck frequency not stated. |

**Conflicting sources on fix execution.** The home page says agents apply one-click fixes such as hardening configs, deploying controls or patching after user authorization [S6]. The May 2026 blog lists agents executing fixes through governed workflows as roadmap, not current [S7]. Keep both until a demo or documentation settles it.

**Not published:** deployment details beyond a customer mentioning "the SaaS", pricing, compliance reports, analyst recognition.

## Where Nagomi enters a shortlist

Editorial hypotheses.

| Buyer already has | Why Nagomi may enter | Decision that clarifies overlap |
| --- | --- | --- |
| CrowdStrike, Microsoft or other large tool investments with doubts about configuration | Control-effectiveness assessment against current threat techniques is Nagomi's original wedge. [S2, S5] | Is the problem tool configuration, or the vulnerability backlog? |
| A scanner-centric RBVM or exposure platform ([Zafran](zafran-profile-2026-12.md)) | Both use existing controls in the verdict. | Compare on the same assets: control coverage findings vs vulnerability verdicts. |
| Breach and attack simulation | Both claim to show whether defenses would hold. | Nagomi reads configurations; BAS runs simulated attacks. Decide which evidence the buyer needs. |

## Pilot design

Connect EDR, identity and one scanner. Pick a current threat campaign and check whether Nagomi's control-coverage verdict matches what the control owners believe. Then follow two cases from detection to a routed ticket to verified closure, and change one setting deliberately to see if the case reopens. Ask what, if anything, agents can change directly today.

## Unknowns

Fix execution today vs roadmap; integration count; pricing; compliance reports; any funding after April 2024; current headcount.

## Source and review record

All checked 2026-12-11. Paraphrases only.

| ID | Source | Type | Published | Scope |
| --- | --- | --- | --- | --- |
| S1 | [Agentic Exposure Ops release](https://www.businesswire.com/news/home/20260319529984/en/Nagomi-Security-Expands-Its-Platform-With-Agentic-Exposure-Ops); [Help Net Security coverage](https://www.helpnetsecurity.com/2026/03/19/nagomi-security-agentic-exposure-ops/) | Company release; coverage | 2026-03-19 | Agentic Exposure Ops, WELL Health quote |
| S2 | [Launch release, Business Wire](https://www.businesswire.com/news/home/20240424304602/en/Nagomi-Security-Emerges-from-Stealth-with-$30-Million-in-Funding-to-Help-Security-Teams-Minimize-Threat-Exposure-Using-Existing-Tools); [SecurityWeek](https://www.securityweek.com/nagomi-security-emerges-from-stealth-with-30-million-in-funding/); [Help Net Security](https://www.helpnetsecurity.com/2024/04/25/nagomi-security-funding-30-million/) | Company release; coverage | 2024-04-24 | Funding, former name, board, original positioning |
| S3 | [Team8: why we invested](https://team8.vc/?p=1054710); [Calcalist](https://www.calcalistech.com/ctechnews/article/rj2nf00uza) | Lead investor post; coverage | 2024-04-24 | Seed and Series A split, founder backgrounds |
| S4 | [BankInfoSecurity interview](https://www.bankinfosecurity.com/nagomi-exits-stealth-30m-to-help-manage-security-risks-a-24941) | Coverage | 2024-04 | Early customers and ARR, sales model |
| S5 | [CrowdStrike joint solution brief](https://marketplace.crowdstrike.com/content/dam/crowdstrike/marketplace/en-us/documents/Nagomi%20Crowdstrike%20Joint%20Solution%20Brief-051925_v4.pdf); [Nagomi partnership post](https://nagomisecurity.com/resources/transforming-threat-intelligence-nagomi-security-and-crowdstrike-unite-for-next-level-defense) | Partner brief; company blog | 2025 | CrowdStrike integration |
| S6 | [nagomisecurity.com home page](https://nagomisecurity.com/) | Company site | Unknown | Modules, agents, logos, quotes |
| S7 | [Why we launched Agentic Exposure Ops](https://nagomisecurity.com/resources/you-are-already-exposed) | Company blog | 2026-05-06 | Architecture, integrations, autonomy, roadmap |
