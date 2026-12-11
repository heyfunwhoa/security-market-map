# Averlon

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-11. **Next review:** 2027-01-15, or on a funding or product announcement. Vendor ID `averlon`; product `averlon-remediation-operations` (added in [the Dec 11 intake](exposure-management-intake-2026-12-11.md)). No direct-competitor edges proposed.

## Buyer decision and market placement

Which cloud and code findings can an attacker actually chain together to reach something important, and what is the safest fix a developer can apply now? Averlon also checks proposed changes before merge. Start at [IT vulnerability management](https://stack.kristenaing.com/categories/it-vulnerability-management), with [CTEM](https://stack.kristenaing.com/categories/ctem) adjacent; the product lists coverage across cloud posture and application security categories too [S4]. Averlon calls its approach Remediation Operations, or RemOps [S2].

Likely stakeholders (editorial hypothesis): cloud security or product security lead and CISO; platform and application engineers who receive fixes in their own tools.

## Company

| Field | What the sources say | Source |
| --- | --- | --- |
| Founded | 2022, per CB Insights. | S6 |
| Headquarters | Redmond, Washington. | S1 |
| Founders | Sunil Gottumukkala (CEO; five years as SVP of cybersecurity at Salesforce, 16 years at Microsoft before that), Vishal Agarwal (CTO; led engineering teams at Salesforce). | S1 |
| Named customers and endorsers | Quotes on the site from Scott Roberts (CISO, UiPath), Vaseem MV (Ziply Fiber), Daven Combs (Zylo), Mark Carter (CISO, Vimeo), Lucas Moody (CISO, Alteryx) and Rinki Sethi (employer shown only through a logo). | S4 |

## Funding timeline

| Date | Round | Amount | Leads | Others | Source |
| --- | --- | --- | --- | --- | --- |
| 2024-05-23 | Seed | $8M; $10.5M total | Voyager Capital | Salesforce Ventures, Outpost Ventures, security executives | S1 |
| 2026-01 (reported) | Accelerator | Undisclosed | AWS & CrowdStrike Cybersecurity Accelerator | — | S6 (aggregator; not confirmed) |

Coverage headlines vary between $8M, $10M and $10.5M because some count earlier money. The company's own release was seen only through syndicated copies.

## Positioning timeline

| Period | Public message | Interpretation |
| --- | --- | --- |
| May 2024 launch | AI-powered cloud security that helps companies understand, predict and prevent attacks by finding the attack chains that matter. [S1] | Cloud-security framing. |
| 2025–2026 | "Agentic Remediation Operations": decide what is exploitable, then deliver fixes in developer workflows. [S3, S4] | Shift from attack analysis to remediation. |
| May 2026 | Precog: checks proposed code and infrastructure changes in CI (including GitHub) for exploitable risk before merge and delivers the fix with the alert. [S2] | Extends left into the pipeline. |
| June 2026 | Joined Anthropic's Cyber Verification Program, framed around the coming surge in AI-found vulnerabilities. [S5] | Positions RemOps as the answer to faster discovery. |

## Customer evidence

| Speaker | What they say | Evidence boundary |
| --- | --- | --- |
| Scott Roberts, CISO, UiPath | Averlon saved critical time in a zero-day response (libwebp, CVE-2023-4863). Also expects it to save hundreds of hours a month. [S4] | The hours figure is an expectation, not a measurement. |
| Vaseem MV, Ziply Fiber; Daven Combs, Zylo; Mark Carter, Vimeo | Exploitability visibility and attack-chain discovery. [S4] | Quotes. |
| Company metrics | Up to 90% faster remediation and up to 95% less alert noise. [S2, S3] | No method published. |

## Product and architecture

| Capability | What Averlon says it does | Boundary to verify |
| --- | --- | --- |
| Discovery | Ingests findings from posture, identity, runtime, vulnerability scanners and code. [S4] | — |
| Applicability and reachability | Checks CVEs against network configuration, IAM policies and Kubernetes RBAC. [S4] | Coverage outside cloud and Kubernetes. |
| Attack chain analysis | Models how issues combine toward critical assets; MITRE-mapped, with blast radius. [S4] | — |
| Remediation | Context-aware fixes delivered into developer workflows, accounting for breaking changes; Mitigation Agents and Remediation Agents named. [S4] | Which fixes apply automatically. |
| Precog | Pre-merge check in CI, with the fix delivered in the developer workflow. [S2] | Which CI systems besides GitHub. |
| Integrations | Named: Wiz, Tenable, Upwind, Qualys, Snyk; GitHub; Terraform pull requests shown. [S4] | Clouds and ticketing not named. |
| Deployment | Agentless; read-only APIs; onboarding in minutes to hours; can run alongside a stack or standalone. Listed on AWS Marketplace. [S4] | SaaS vs self-hosted not stated. |

**Not published on pages read:** pricing, compliance reports, analyst recognition.

## Where Averlon enters a shortlist

Editorial hypotheses.

| Buyer already has | Why Averlon may enter | Decision that clarifies overlap |
| --- | --- | --- |
| Wiz or another CNAPP with a large backlog | Adds exploitability and attack-chain context and pushes fixes to developers. | Does the CNAPP's own prioritization already cover this? |
| An IT-centric exposure platform ([Zafran](zafran-profile-2026-12.md), [Dux](dux-profile-2026-12.md)) | Same exploitability question, aimed at cloud and code. | Where do most critical findings live: cloud and code, or endpoints and network? |
| A remediation-workflow tool ([Cogent](cogent-security-profile-2026-12.md)) | Both drive fixes. | Who owns fixes: developers in code, or IT teams through tickets? |

## Pilot design

Connect one cloud account, the CNAPP and the code repository. Pick findings with a known attack chain and check whether Averlon finds it. Measure fixes accepted by developers without rework, any breakage, and Precog results on a sample of real pull requests.

## Unknowns

Funding after the seed; accelerator details; pricing; compliance reports; on-prem coverage; ticketing integrations.

## Source and review record

All checked 2026-12-11. Paraphrases only.

| ID | Source | Type | Published | Scope |
| --- | --- | --- | --- | --- |
| S1 | [GeekWire](https://www.geekwire.com/2024/salesforce-microsoft-vets-raise-8m-for-new-ai-cybersecurity-startup/); [SecurityWeek](https://www.securityweek.com/averlon-emerges-from-stealth-mode-with-8-million-in-funding/); [syndicated company release](https://webdisclosure.com/article/averlon-nasdaq-averlon-secures-10m-in-funding-to-enhance-ai-powered-cloud-security-ARB7ohF6yqx) | Coverage; syndicated release | 2024-05-23 | Seed, founders, HQ |
| S2 | [Precog release, Business Wire](https://www.businesswire.com/news/home/20260520822537/en/); [Precog blog](https://averlon.ai/blog/averlon-precog-preventing-exposure-before-backlog) | Company release; blog | 2026-05-20 | Precog, RemOps, metrics |
| S3 | [averlon.ai home page](https://averlon.ai/) | Company site | Unknown | Positioning, metrics |
| S4 | [Platform page](https://www.averlon.ai/platform) | Company page | Unknown | Capabilities, integrations, deployment, quotes |
| S5 | [Joins Anthropic's Cyber Verification Program](https://www.averlon.ai/blog/averlon-joins-anthropics-cyber-verification-program) | Company blog | 2026-06-08 | Program membership |
| S6 | [CB Insights profile](https://www.cbinsights.com/company/averlon) | Aggregator | Unknown | Founding year, accelerator (unconfirmed) |
