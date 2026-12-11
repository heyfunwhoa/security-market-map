# SACR Substack archive: sources and category mapping (Dec 2026)

**Status.** Candidate research, read 2026-12-10. This adds 60 SACR source records (27 reports and 33 vendor profiles) in [`lib/data/sacr-substack-2026-12.ts`](../../lib/data/sacr-substack-2026-12.ts) and maps them to existing category and vendor IDs here. It also adds the four UADP-profiled vendors that were missing (Sun Security, Mint Security, JumpCloud, Cato Networks) as research-candidate vendor records backed by their own pages. It publishes **no typed claims or new categories**; those wait for editorial review. The Stack Atlas maintainer owns review.

**How to read it.** SACR is one analyst firm. Its category names (UADP, ARMCF, agentic ISPM, MSAM, ARISE) are attributed lenses, not the map's taxonomy ([vendor-agnostic foundation rule](../../AGENTS.md)). A SACR vendor profile is analyst characterisation that draws partly on vendor briefings. It is not capability evidence until checked against first-party sources. Sharing a SACR category does not make vendors direct competitors.

## Method

- **Source.** [softwareanalyst.substack.com](https://softwareanalyst.substack.com), all 101 archive posts plus the 33 UADP vendor profiles listed only in the sitemap, pulled through Firecrawl's Substack provider on 2026-12-10. Every post was free: full text was available, nothing came from paywall previews.
- **Scope.** Posts from 2025-01 onward on security topics. Skipped: 2020–2024 posts, old investing write-ups, admin pages, a promotional bootcamp post and newsletter digests (cite the reports they point to instead).
- **Reading.** Each post's description, full heading outline and opening, a vendor-mention count against the catalog's vendor names, and a search for sponsorship disclosures. Vendor profiles: overview, use cases, SACR takeaway and any validation caveats.
- **Dedupe.** 31 in-scope posts are already cited, mostly under their softwareanalyst.io report URL. They are listed at the end and got no new records.
- **Excerpts.** Our paraphrase, under the 420-character limit. No SACR text is copied. Figures SACR reports (deal values, ARR, funding) are attributed to SACR and flagged below for first-party checks.

## Reports added as sources

| Published | Report | Source ID | SACR term | Maps to existing categories | Sponsor / co-author | Verify before citing |
|---|---|---|---|---|---|---|
| 2026-12-10 | [Unified Agentic Defense Platforms (UADP): Enterprise AI Security Best Practices for 2027](https://softwareanalyst.substack.com/p/agentic-ai-security-report-sacr-unified) | `src-sacr-uadp-2027-20261210` | Unified Agentic Defense Platforms (UADP) | `ai-governance`, `agent-identity`, `agentic-runtime`, `ai-data-security`, `shadow-ai-discovery` | — | — |
| 2026-12-03 | [Agentic Exposure Management: The Changing Economics of Cyber Offense and Defense](https://softwareanalyst.substack.com/p/agentic-exposure-management-the-changing) | `src-sacr-agentic-exposure-20261203` | Agentic exposure management | `ctem`, `breach-simulation`, `autonomous-pentesting`, `it-vulnerability-management` | — | — |
| 2026-12-01 | [CrowdStrike x Zscaler: The Next Phase of Cybersecurity Platform Consolidation](https://softwareanalyst.substack.com/p/crowdstrike-x-zscaler-the-next-phase) | `src-sacr-crowdstrike-zscaler-20261201` | platform consolidation | `endpoint-security`, `network-edge`, `xdr` | — | Deal terms ($43.9B) are SACR's report; verify against a CrowdStrike or Zscaler release before citing figures. |
| 2026-10-15 | [The SIEM Problem Has Become an Architecture Problem](https://softwareanalyst.substack.com/p/the-siem-problem-has-become-an-architecture) | `src-sacr-siem-architecture-20261015` | Modern SIEM Architecture Models (MSAM) | `siem`, `security-data-pipelines`, `log-management`, `detection-engineering` | Datadog and Scanner | — |
| 2026-10-01 | [The Three Platform Shifts Reshaping Cybersecurity: Lessons From CrowdStrike & OpenAI](https://softwareanalyst.substack.com/p/the-three-platform-shifts-reshaping) | `src-sacr-three-platform-shifts-20261001` | enterprise agent security; agentic SOC | `agent-identity`, `endpoint-control`, `ctem`, `ai-soc-investigation` | — | — |
| 2026-07-20 | [The Next Evolution of Cyber Deception in SecOps](https://softwareanalyst.substack.com/p/the-next-evolution-of-cyber-deception) | `src-sacr-agentic-deception-20260720` | agentic deception | `deception` | Acalvio (commissioned) | — |
| 2026-07-13 | [ARMCF: A Practitioner Control Framework for AI and Agentic Risk Management](https://softwareanalyst.substack.com/p/armcf-introducing-a-practitioner) | `src-sacr-armcf-20260713` | AI and Agentic Risk Management and Control Framework (ARMCF) | `ai-governance`, `grc-controls` | — | — |
| 2026-06-12 | [Why CISOs Must Re-Think Identity Posture Management for AI Agents](https://softwareanalyst.substack.com/p/why-cisos-must-re-think-identity) | `src-sacr-agentic-ispm-20260612` | Agentic ISPM | `itdr`, `iga`, `nhi`, `agent-identity` | — | — |
| 2026-05-19 | [Closing the Operational Gap In Modern SecOps](https://softwareanalyst.substack.com/p/closing-the-operational-gap-in-modern) | `src-sacr-secops-operational-gap-20260519` | decision-grade cases; storyline assembly | `ai-soc-investigation`, `detection-engineering`, `siem` | none stated (Artemis case study) | — |
| 2026-05-11 | [The Cybersecurity Implications of Claude Mythos and OpenAI Cyber](https://softwareanalyst.substack.com/p/the-cybersecurity-implications-of) | `src-sacr-mythos-implications-20260511` | AI-compressed exploit timelines | `it-vulnerability-management`, `ctem`, `software-supply-chain` | — | — |
| 2026-04-28 | [CyberMadness: Motion & Tailwinds Report 2025-2026](https://softwareanalyst.substack.com/p/cybermadness-motion-and-tailwinds) | `src-sacr-cybermadness-2026-20260428` | annual trends review | `shadow-ai-discovery`, `ai-soc-investigation`, `cyber-recovery` | co-authored with Deutsch & Co. (investment bank) | — |
| 2026-01-19 | [Case Study: Closing the State Gap in Cloud Detection and Response with Cloud Twin Architecture](https://softwareanalyst.substack.com/p/case-study-closing-the-state-gap) | `src-sacr-cloud-twin-20260119` | Cloud Twin | `cloud-detection`, `cspm`, `cwpp` | none stated (Stream Security case study) | — |
| 2026-01-16 | [Inside 1Password's Enterprise Identity Transformation](https://softwareanalyst.substack.com/p/inside-1passwords-enterprise-identity) | `src-sacr-1password-20260116` | Extended Access Management (XAM); Agentic AI Access Management (AAM) | `secrets-management`, `workforce-identity`, `agent-identity`, `nhi` | none stated (single-vendor report) | — |
| 2025-11-19 | [Defending the Modern Identity Stack: Scattered Spider and the New Era of Identity Warfare](https://softwareanalyst.substack.com/p/defending-the-modern-identity-stack) | `src-sacr-scattered-spider-20251119` | threat-actor report | `itdr`, `workforce-identity`, `sspm` | — | — |
| 2025-10-28 | [The Rise of Agentic Data & AI Security Platforms](https://softwareanalyst.substack.com/p/the-rise-of-agentic-data-and-ai-security) | `src-sacr-agentic-data-ai-20251028` | agentic data and AI security platforms | `dspm`, `dlp`, `ai-data-security` | — | — |
| 2025-10-23 | [How Palo Alto and CyberArk Will Reshape The Future of Identity Security](https://softwareanalyst.substack.com/p/how-palo-alto-and-cyberark-will-reshape) | `src-sacr-panw-cyberark-20251023` | identity as the second platform pillar | `pam`, `workforce-identity`, `iga` | — | — |
| 2025-10-21 | [What's Next For Netskope](https://softwareanalyst.substack.com/p/whats-next-for-netskope) | `src-sacr-netskope-20251021` | single-vendor report | `network-edge`, `dlp`, `ai-gateway` | — | — |
| 2025-10-02 | [SentinelOne AI SIEM: The EDR Advantage in SIEM and the Road to an AI-Driven SOC](https://softwareanalyst.substack.com/p/sentinelone-ai-siem-the-edr-advantage) | `src-sacr-sentinelone-ai-siem-20251002` | EDR-led SIEM | `siem`, `xdr`, `security-data-pipelines` | SentinelOne (commissioned) | — |
| 2025-09-24 | [The Convergence of SIEMs and Data Lakes: Market Evolution, Key Players and What's Next](https://softwareanalyst.substack.com/p/the-convergence-of-siems-and-data) | `src-sacr-siem-data-lakes-20250924` | SIEM and data lake convergence | `siem`, `security-data-pipelines`, `log-management` | — | — |
| 2025-08-26 | [Agentic Browsers and the New Last Mile in Cybersecurity: Browser Security In 2025](https://softwareanalyst.substack.com/p/agentic-browsers-and-the-new-last) | `src-sacr-agentic-browsers-20250826` | Browser Security Maturity Model | `enterprise-browser`, `shadow-ai-discovery`, `dlp` | — | — |
| 2025-07-28 | [The Future of the SOC: How Microsoft Sentinel Is Converging SIEM and Data Lake Architectures](https://softwareanalyst.substack.com/p/the-future-of-the-soc-how-microsoft) | `src-sacr-sentinel-data-lake-20250728` | SIEM and data lake convergence | `siem`, `log-management` | — | — |
| 2025-06-24 | [From Pipeline to Platform: The Cribl Success Story & the New Frontier of Security Data](https://softwareanalyst.substack.com/p/from-pipeline-to-platform-the-cribl) | `src-sacr-cribl-20250624` | single-vendor report | `security-data-pipelines`, `log-management` | — | — |
| 2025-06-05 | [Building the Intelligence Layer for the Next Wave of DLP](https://softwareanalyst.substack.com/p/building-the-intelligence-layer-for) | `src-sacr-dlp-intelligence-20250605` | DLP as an intelligence layer | `dlp`, `dspm`, `ai-data-security` | none stated (Cyera profiled) | — |
| 2025-05-27 | [From Complexity to Control: Using AI and Automation to Transform Enterprise Identity Security](https://softwareanalyst.substack.com/p/from-complexity-to-control-using) | `src-sacr-autonomous-iga-20250527` | Autonomous Identity Governance | `iga` | — | — |
| 2025-04-23 | [Runtime Security In 2025: How Wiz Defend Signals The Future of Cloud Security Operations](https://softwareanalyst.substack.com/p/runtime-security-in-2025-how-wiz) | `src-sacr-wiz-defend-20250423` | single-vendor report | `cloud-detection`, `cwpp`, `cnapp` | — | — |
| 2025-04-08 | [The Future of Cloud & Security Operations: Analyzing PANW's Cortex Cloud Bet](https://softwareanalyst.substack.com/p/the-future-of-cloud-and-security) | `src-sacr-cortex-cloud-20250408` | cloud security and SOC convergence | `cnapp`, `cloud-detection`, `siem` | — | — |
| 2025-03-21 | [Looking Beyond The Google & Wiz Acquisition: The Future Of Cloud Security](https://softwareanalyst.substack.com/p/looking-beyond-the-google-and-wiz) | `src-sacr-google-wiz-20250321` | market event analysis | `cnapp`, `cspm` | — | — |

## UADP vendor profiles (Q4 2026)

These accompany SACR's [UADP report](https://softwareanalyst.substack.com/p/agentic-ai-security-report-sacr-unified) (directory: [unified-agentic-defense-platforms](https://softwareanalyst.substack.com/p/unified-agentic-defense-platforms)). SACR says it assessed 34 vendors. Its directory and sitemap list 33 profiles, and all 33 are here.

| Vendor | Catalog vendor | Maps to existing categories | Source ID | SACR caveat |
|---|---|---|---|---|
| Hush Security | `hush-security` | `agent-identity`, `nhi`, `secrets-management` | `src-sacr-uadp-hush-security` | SACR asks buyers to verify that protected resources reject direct access, that the gateway fails closed during outages, coverage of unmanaged environments, and full audit linkage. The published text also contains an editorial leftover ('Suggested closing line'). |
| Cyberhaven | `cyberhaven` | `dlp`, `insider-risk`, `dspm`, `ai-data-security` | `src-sacr-uadp-cyberhaven` | |
| Noma | `noma` | `agentic-runtime`, `ai-governance`, `mcp-security` | `src-sacr-uadp-noma` | |
| Nightfall AI | `nightfall` | `dlp`, `insider-risk`, `ai-data-security`, `mcp-security` | `src-sacr-uadp-nightfall-ai` | |
| Cyera | `cyera` | `dspm`, `ai-data-security`, `data-access-governance` | `src-sacr-uadp-cyera` | |
| AIR Security | `air-security` | `software-supply-chain`, `agentic-runtime`, `mcp-security` | `src-sacr-uadp-air-security` | |
| Abnormal AI | `abnormal` | `shadow-ai-discovery`, `ai-governance`, `email-security` | `src-sacr-uadp-abnormal-ai` | |
| Okta | `okta` | `agent-identity`, `workforce-identity`, `mcp-security` | `src-sacr-uadp-okta` | |
| Reco | `reco` | `sspm`, `shadow-ai-discovery`, `agent-identity` | `src-sacr-uadp-reco-labs-inc` | |
| Sun Security | `sun-security` (added) | `agentic-runtime`, `endpoint-control`, `enterprise-browser` | `src-sacr-uadp-sun-security` | |
| Wiz | `wiz` | `cnapp`, `ai-application-security`, `agentic-runtime` | `src-sacr-uadp-wiz` | |
| Zenity | `zenity` | `agentic-runtime`, `ai-governance`, `shadow-ai-discovery` | `src-sacr-uadp-zenity` | |
| Geordie AI | `geordie-ai` | `agent-observability`, `agentic-runtime` | `src-sacr-uadp-geordie-ai` | |
| aizome | `aizome` | `agent-identity`, `agentic-runtime` | `src-sacr-uadp-aizome` | |
| WitnessAI | `witnessai` | `ai-gateway`, `shadow-ai-discovery`, `mcp-security` | `src-sacr-uadp-witnessai` | |
| NeuralTrust | `neuraltrust` | `ai-gateway`, `agentic-runtime`, `ai-red-teaming` | `src-sacr-uadp-neuraltrust` | |
| Zscaler | `zscaler` | `ai-gateway`, `network-edge`, `dlp`, `agentic-runtime` | `src-sacr-uadp-zscaler` | |
| WhiteMatter (formerly QuilrAI) | `whitematter` | `ai-governance`, `mcp-security`, `agentic-runtime` | `src-sacr-uadp-whitematter` | |
| Upwind | `upwind` | `cwpp`, `cloud-detection`, `ai-application-security` | `src-sacr-uadp-upwind-security` | |
| Silverfort | `silverfort` | `agent-identity`, `itdr`, `nhi` | `src-sacr-uadp-silverfort` | |
| SentinelOne | `sentinelone` | `endpoint-security`, `endpoint-control`, `agentic-runtime` | `src-sacr-uadp-sentinelone` | |
| Pluto Security | `pluto-security` | `shadow-ai-discovery`, `endpoint-control`, `software-supply-chain` | `src-sacr-uadp-pluto-security` | |
| Palo Alto Networks | `palo-alto-networks` | `ai-application-security`, `ai-red-teaming`, `ai-gateway`, `endpoint-control` | `src-sacr-uadp-palo-alto-networks` | |
| Onyx Security | `onyx-security` | `agentic-runtime`, `ai-red-teaming`, `shadow-ai-discovery` | `src-sacr-uadp-onyx-security` | |
| Neo Security | `neo-security` | `endpoint-control`, `agentic-runtime` | `src-sacr-uadp-neo-security` | |
| Mint Security | `mint-security` (added) | `agentic-runtime`, `agent-observability` | `src-sacr-uadp-mint-security` | |
| JumpCloud | `jumpcloud` (added) | `agent-identity`, `workforce-identity` | `src-sacr-uadp-jumpcloud` | |
| Island | `island` | `enterprise-browser`, `agentic-runtime`, `dlp` | `src-sacr-uadp-island` | |
| Glow | `glow` | `endpoint-control`, `software-supply-chain`, `sspm` | `src-sacr-uadp-glow` | |
| Formal | `formal` | `pam`, `database-security`, `agentic-runtime` | `src-sacr-uadp-formal` | |
| Britive | `britive` | `pam`, `ciem`, `agent-identity` | `src-sacr-uadp-britive` | |
| Cato Networks | `cato-networks` (added) | `network-edge`, `ai-gateway`, `dlp` | `src-sacr-uadp-cato-networks` | |
| Sysdig | `sysdig` | `cwpp`, `cloud-detection`, `agentic-runtime` | `src-sacr-uadp-sysdig` | |

## SACR terms and where they land

None of these needs a new category now. Each maps onto existing IDs; the right move is a Learn note or a lens on an existing category if one keeps recurring.

| SACR term | Closest existing categories | Suggested handling |
|---|---|---|
| Unified Agentic Defense Platforms (UADP) | `agent-identity`, `agentic-runtime`, `ai-data-security`, `ai-governance`, `shadow-ai-discovery` | Analyst lens across several categories. Possible `research/sacr-market-groups.json` entry once SACR's landscape figure (not the alphabetical directory) is reviewed. |
| Agentic exposure management | `ctem`, `autonomous-pentesting`, `breach-simulation` | Learn note on SACR's "validated is not verified" distinction. |
| Agentic ISPM | `itdr` (posture half), `iga` | Already covered by the ISPM/ITDR distinction in Learn. |
| ARMCF | `ai-governance`, `grc-controls` | Framework, not a category. Candidate for the compliance-frameworks layer as an analyst framework. |
| Modern SIEM Architecture Models (MSAM) | `siem`, `security-data-pipelines`, `log-management` | Candidate Learn distinction: data-plane control and composable vs converged. The report is sponsored by Datadog and Scanner. |
| Agentic deception | `deception` | Commissioned by Acalvio; use as definition context only. |
| Cloud twin | `cloud-detection` | Architecture pattern, not a category. |
| Browser Security Maturity Model | `enterprise-browser` | Buyer-guide material. |
| Autonomous identity governance | `iga` | Buyer-guide material. |
| XAM, AAM, AICB (1Password report) | `workforce-identity`, `agent-identity`, `secrets-management` | Vendor-specific terms. Do not adopt. |

## Candidate vendors not in the catalog

- **Added from UADP profiles** (research candidates, first-party sources in the same data file): `sun-security`, `mint-security`, `jumpcloud`, `cato-networks`. Sun Security's site gives no founding date or headquarters, so those come only from SACR and are left as open questions.
- **Added from reports** (research candidates, sources in the same data file): `artemis-security`, `cimento-ai`, `stream-security` (formerly Lightlytics), `vega`, `scanner`, `sola-security`, `anomali`, `exabeam` (merged with LogRhythm, 2024). Artemis's own domain is not confirmed, so its website field points to the launch release.
- **Acquired, added with their parent:** `observo-ai` (SentinelOne; announced 8 Sep 2025, closed 22 Sep 2025, per SentinelOne's release and 10-Q) and `layerx` (Akamai; announced 14 May 2026, closed 2 Jul 2026, per Akamai's release). Each has an ownership fact and acquisition events, and its current product sits under the parent: `akamai-workforce-protector` (Akamai) and `sentinelone-observo-pipeline` (SentinelOne; current name not confirmed).
- **Already tracked another way:** CyberArk appears through Palo Alto Networks acquisition claims (`lib/data/claims.ts`).

## Items to verify before citing

- **CrowdStrike and Zscaler deal.** Confirmed: already in the catalog as deal `crowdstrike-zscaler` (about $43.9B, all stock), sourced to CrowdStrike's investor release of 23 Nov 2026.
- **Agent sandbox-escape incident (OpenAI and Hugging Face, July 2026).** SACR's UADP and Black Hat reports describe it. It is already in the incident feed as `incident:openai-models-hugging-face-intrusion-2026`, sourced to both companies' disclosures. Cite the feed entry, not SACR.
- **Company figures quoted by SACR, checked 2026-12-10 against first-party releases:**
  - 1Password: SACR's $400M ARR matches 1Password's Nov 2025 release (`src-1password-400m-arr`); it has since passed $500M (`src-1password-500m-arr`, 22 Oct 2026).
  - Netskope: latest ARR is $960M as of 31 Oct 2026 (`src-netskope-q3-fy27`; Q2 $899M in `src-netskope-q2-fy27`).
  - Glow: $180M at a $1.2B valuation confirmed by Glow's release (`src-glow-launch-release`, now a funding fact on `glow`); round structure differs across coverage.
  - Sysdig AI Defense: generally available, announced 4-5 Nov 2026 (`src-sysdig-ai-defense-launch`, launch event on `sysdig`).
  - Google–Wiz: $32B all-cash agreement (18 Mar 2025) and close (11 Mar 2026) confirmed by Google's releases; added as deal `google-wiz` with an ownership fact on `wiz`.
- **Model capability claims** (Claude Mythos, GPT cyber models). Attribute to SACR, or check the model provider's own release.
- **Hush Security profile.** The published text contains an editorial leftover ("Suggested closing line"). The capability description is unaffected, but quote it carefully.

## Placement (zoom out, zoom in)

Sources sit at the category and vendor level and are reached from this note. No navigation, UI or taxonomy changes. A reader can go from a category (for example `agentic-runtime`) to the SACR report that frames it, then to the profiled vendors' existing catalog records, then back out through the category. Promoting any profile statement into a typed claim needs its own review and a first-party source.

## Already cited (no new record)

| Published | Post | Existing source URL |
|---|---|---|
| 2026-09-03 | [ARISE: Agentic Runtime Identity Security Enforcement for Agents](https://softwareanalyst.substack.com/p/arise-agentic-runtime-identity-security) | https://softwareanalyst.io/reports/arise-agentic-runtime-identity-security-enforcement-for-agents |
| 2026-08-21 | [Black Hat USA 2026: Key Insights We're Observing For H2 2026](https://softwareanalyst.substack.com/p/black-hat-usa-2026-key-insights-were) | https://softwareanalyst.io/reports/black-hat-usa-2026-the-agentic-security-shift |
| 2026-07-31 | [Fast Take: Cyera's Acquisition of Oasis Security](https://softwareanalyst.substack.com/p/fast-take-cyeras-acquisition-of-oasis) | https://softwareanalyst.substack.com/p/fast-take-cyeras-acquisition-of-oasis |
| 2026-07-30 | [AI SOC Technoscope Series: The AI SOC Market, 2026 (Part 2)](https://softwareanalyst.substack.com/p/ai-soc-technoscope-series-the-ai) | https://softwareanalyst.io/reports/ai-soc-technoscope-series-building-the-trusted-soc-part-1 |
| 2026-07-29 | [The Future of Digital Risk Protection (DRP) Is External Trust Operations](https://softwareanalyst.substack.com/p/the-future-of-digital-risk-protection) | https://softwareanalyst.io/reports/the-future-of-digital-risk-protection |
| 2026-07-27 | [AI SOC Technoscope Series: Building the Trusted SOC (Part 1)](https://softwareanalyst.substack.com/p/ai-soc-technoscope-series-building) | https://softwareanalyst.io/reports/ai-soc-technoscope-series-building-the-trusted-soc-part-1 |
| 2026-07-22 | [The CISO Guide to Endpoint Control and Prevention (ECP)](https://softwareanalyst.substack.com/p/the-ciso-guide-to-endpoint-control) | https://softwareanalyst.io/reports/the-ciso-guide-to-endpoint-control-and-prevention-ecp-the-next-architecture-for-endpoint-security |
| 2026-06-29 | [From Perimeter to Proof: The New Architecture of Email Security](https://softwareanalyst.substack.com/p/from-perimeter-to-proof-the-new-architecture) | https://softwareanalyst.io/reports/from-perimeter-to-proof-the-new-architecture |
| 2026-06-11 | [Introducing a New Cloud Security Category: Agentic Cloud Security Platforms (ACSP)](https://softwareanalyst.substack.com/p/introducing-a-new-cloud-security) | https://softwareanalyst.io/reports/introducing-a-new-cloud-security |
| 2026-05-21 | [The Evolution of Human Risk Management (HRM) Across Cybersecurity](https://softwareanalyst.substack.com/p/the-evolution-of-human-risk-management) | https://softwareanalyst.io/reports/human-risk-management-in-the-age-of-ai |
| 2026-05-05 | [Introducing Social Engineering Identity Defense (SEID)](https://softwareanalyst.substack.com/p/introducing-social-engineering-identity) | https://softwareanalyst.io/reports/introducing-social-engineering-identity |
| 2026-04-23 | [The Great DLP Reset: Securing Data in the Age of SaaS, Cloud, and AI](https://softwareanalyst.substack.com/p/the-great-dlp-reset-securing-data) | https://softwareanalyst.io/reports/the-great-dlp-reset-securing-data |
| 2026-04-13 | [The Rise of UADP: Market Share, Growth, and the Consolidation of Security Platforms](https://softwareanalyst.substack.com/p/the-rise-of-uadp-market-share-growth) | https://softwareanalyst.io/reports/the-rise-of-uadp-market-share-growth |
| 2026-03-18 | [Runtime Security for AI Agents: An Identity Governance Perspective](https://softwareanalyst.substack.com/p/runtime-security-for-ai-agents-an) | https://softwareanalyst.substack.com/p/runtime-security-for-ai-agents-an |
| 2026-03-17 | [The Future of Detection Engineering in Security Operations](https://softwareanalyst.substack.com/p/the-future-of-detection-engineering) | https://softwareanalyst.io/reports/the-future-of-detection-engineering-in-security-operations |
| 2026-02-18 | [The Convergence of AI and Data Security: Technoscope of Unified Agentic Defense Platforms](https://softwareanalyst.substack.com/p/the-convergence-of-ai-and-data-security) | https://softwareanalyst.io/reports/the-convergence-of-ai-and-data-security-an-industry-wide-majestic-technoscope-of-unified-agentic-defense-platforms |
| 2026-02-10 | [Emerging Agentic Identity Access Platforms (AIAP)](https://softwareanalyst.substack.com/p/emerging-agentic-identity-access) | https://softwareanalyst.io/reports/emerging-agentic-identity-access-platforms-aiap |
| 2026-02-06 | [The Future of Just-in-Time Trust (JIT-TRUST) for AI Users and Agents](https://softwareanalyst.substack.com/p/the-future-of-just-in-time-trust) | https://softwareanalyst.io/reports/the-future-of-just-in-time-trust-jit-trust-for-ai-users-and-agents |
| 2026-01-27 | [The Evolution of the PAM Market & The New Competitive Landscape](https://softwareanalyst.substack.com/p/the-evolution-of-the-privileged-access) | https://softwareanalyst.io/reports/the-evolution-of-the-privileged-access-management-pam-market-the-new-competitive-landscape |
| 2026-01-22 | [AISOC for MDR: The Structural Evolution of Managed Detection and Response](https://softwareanalyst.substack.com/p/aisoc-for-mdr-the-structural-evolution) | https://softwareanalyst.io/reports/aisoc-for-mdr-the-structural-evolution-of-managed-detection-and-response |
| 2026-01-21 | [Identity Security Dark Matter: How the Traditional IAM Model Is Collapsing](https://softwareanalyst.substack.com/p/identity-security-dark-matter-how) | https://softwareanalyst.io/reports/identity-security-dark-matter-how-the-traditional-iam-model-is-collapsing |
| 2026-01-14 | [SACR Cybersecurity 2026 Outlook](https://softwareanalyst.substack.com/p/sacr-cybersecurity-2026-outlook) | https://softwareanalyst.io/reports/sacr-cybersecurity-2026-outlook |
| 2025-12-11 | [The Convergence of Cloud Security and the SOC Into 2026](https://softwareanalyst.substack.com/p/the-convergence-of-cloud-security) | https://softwareanalyst.io/reports/the-convergence-of-cloud-security-and-the-soc-into-2026 |
| 2025-12-02 | [Modernizing the Identity Stack: From Visibility to Governance through Entitlement Intelligence](https://softwareanalyst.substack.com/p/modernizing-the-identity-stack-from) | https://softwareanalyst.io/reports/modernizing-the-identity-stack-from-visibility-to-governance-through-entitlement-intelligence |
| 2025-11-26 | [Agentic Remediation: The New Control Layer for AI-Generated Code](https://softwareanalyst.substack.com/p/agentic-remediation-the-new-control) | https://softwareanalyst.io/reports/agentic-remediation-the-new-control-layer-for-ai-generated-code |
| 2025-11-20 | [The Rise of Security Data Pipeline Platforms as a Control Plane for the SOC](https://softwareanalyst.substack.com/p/the-rise-of-security-data-pipeline) | https://softwareanalyst.io/reports/market-guide-2025-the-rise-of-security-data-pipelines-how-siems-must-evolve |
| 2025-10-09 | [Market Guide 2025: Evolution of Modern Risk and Exposure Management Platforms](https://softwareanalyst.substack.com/p/market-guide-2025-evolution-of-modern) | https://softwareanalyst.io/reports/market-guide-2025-evolution-of-modern-risk-and-exposure-management-platforms |
| 2025-08-04 | [SACR AI SOC Market Landscape For 2025](https://softwareanalyst.substack.com/p/sacr-ai-soc-market-landscape-for) | https://softwareanalyst.io/reports/sacr-ai-soc-market-landscape-for-2025 |
| 2025-04-21 | [Market Guide 2025: The Rise of Security Data Pipelines & How SIEMs Must Evolve](https://softwareanalyst.substack.com/p/market-guide-2025-the-rise-of-security) | https://softwareanalyst.io/reports/market-guide-2025-the-rise-of-security-data-pipelines-how-siems-must-evolve |
| 2025-03-10 | [Securing AI/LLMs in 2025: A Practical Guide To Securing & Deploying AI](https://softwareanalyst.substack.com/p/securing-aillms-in-2025-a-practical) | https://softwareanalyst.io/reports/securing-ai-llms-in-2025-a-practical-guide-to-securing-deploying-ai-2 |
| 2025-02-11 | [Securing the Identity Attack Surface: The New Battlefield of Identity Security](https://softwareanalyst.substack.com/p/securing-the-identity-attack-surface) | https://softwareanalyst.io/reports/securing-the-identity-attack-surface-a-deep-dive-into-the-new-battlefield-of-identity-security |
