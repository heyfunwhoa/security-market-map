# Autonomous offensive security and agentic exposure management — SACR intake

Status: **candidate research, not published catalog**. Owner: Stack Atlas maintainer. Reviewer: pending. Observed and checked: 2026-12-07. Next review: 2027-01-07 or earlier upon identity resolution/product release. Source: [SACR, Sean Sosnowski, Agentic Exposure Management](https://softwareanalyst.io/reports/agentic-exposure-management-the-changing-economics-of-cyber-offense-and-defense), published 2026-12-03, updated 2026-12-07; original header landscape image inspected. Source type: analyst; category placements are attributed observations, not independent capability verification. The uncropped original includes frontier labs. The 72 logo placements include OpenAI twice; 71 distinct candidate entities/labels, including one unresolved logo. No logos or copyrighted graphic reproduced.

## Vendor-neutral foundation

Buyer question: How do we turn an exposure into evidence of reduced risk? Distinguish inventory/discovery, contextual assessment, authorized validation, remediation execution, and retesting. Modeled reachability is not executed proof. A closed ticket is not independently verified closure. Require authorized scope, change approval, rollback and traceable evidence. Likely owners: exposure/VM lead, AppSec, offensive security, infrastructure/endpoint operations and service owners. Success metrics: evidence grade, time from finding to confirmed fix, residual exposures, rollback and exceptions. These are editorial evaluation criteria, not vendor assertions or benchmarks.

## Taxonomy reconciliation

| SACR label | Existing Stack Atlas placement | Proposed extension (not a shipped category) |
| --- | --- | --- |
| Frontier labs | Cross-domain research lens; no automatic security product claim | Model-provider role tag |
| Autonomous pentesting | `autonomous-pentesting`, `pentest-program`, `breach-simulation`, `dast`, `api-security` | App/API versus enterprise infrastructure validation scope tags |
| Exposure assessment & prioritization | `ctem`, `it-vulnerability-management`, `external-attack-surface`, `asset-intelligence`, `security-asset-management`, `aspm`, `cnapp` | Exposure graph, exploitability, reachability and compensating-control evidence tags |
| Remediation specialists | `ctem`, `soar`, `cloud-vulnerability` | Candidate `remediation-orchestration` category: assign/coordinate/approve fixes; distinguish actual execution |
| ITSM / patch & config | `it-vulnerability-management` (adjacent), `endpoint-control` (adjacent) | Candidate `it-service-management`, `patch-management`, `configuration-management`; verify gaps against full catalog before adding |

Zoom out: Security validation / Corporate & IT security / AppSec / Cloud / SecOps domains. Zoom in: existing /landscape category filters and /vendors/[slug] profiles; no new navigation. Proposed tags are research metadata until reviewed; no new runtime schema. Never infer direct competitors from a shared analyst grouping.

## Profile intake records

Each row preserves SACR's placement and a scoped research question. Existing IDs below are confirmed from ecosystem.ts, market.ts and category-gaps-batch2.ts. A dash means **ID not reconciled**, not that the vendor is absent. Reuse aliases, parent entities, existing product and source IDs. No new live IDs, products, availability, funding or capability assertions are implied. All rows need direct vendor/official documentation and scoped claim review prior to typed publication. Unknown: current ownership/availability/deployment, licensing and capability boundaries unless specifically sourced below.

### Frontier AI labs (3 placements)

Candidate mapping: Research lens only; no automatic pentest category assignment.

| Entity / label | Confirmed existing vendor ID | Profile research focus (not a capability assertion) |
| --- | --- | --- |
| Anthropic | — | Model provider; investigate authorized security research/model access, not a standalone pentest platform. |
| OpenAI | — | Model provider; also appears in the pentesting band; evaluate specific cyber/security offerings rather than duplicating vendor. |
| Google | google | Model provider and cloud portfolio; reuse parent, distinguish products and research. |

### Autonomous pentesting (24 placements)

Candidate mapping: autonomous-pentesting; pentest-program; appsec/dast or breach-simulation only with scoped evidence.

| Entity / label | Confirmed existing vendor ID | Profile research focus (not a capability assertion) |
| --- | --- | --- |
| A Security | — | Investigate attack-path validation and enterprise scope. |
| Aikido Security | aikido | Verify Attack offering, app/API versus external network scope. |
| Aptori | — | Investigate API/application testing and proof of exploitability. |
| Armadin | — | Investigate enterprise attack-path validation and rules of engagement. |
| AWS | — | Identify specific AWS security testing offering and availability; retain cloud parent. |
| Cracken | — | Confirm identity and offensive testing scope. |
| Equixly | — | Investigate API testing and authorization coverage. |
| Escape | — | Investigate API discovery versus active testing. |
| Ethiack | — | Investigate autonomous and human-supervised testing. |
| FireCompass | — | Investigate external discovery versus continuous testing. |
| Fleuret | — | Confirm official spelling, entity and test scope. |
| Horizon3.ai | horizon3-ai | Reuse NodeZero (horizon3-nodezero); distinguish enterprise and web application coverage. |
| Shannon / Keygraph | — | Open-source product, not a separate company; identify parent Keygraph and edition-specific coverage. |
| MindFort | — | Investigate application testing and remediation boundaries. |
| Novee | — | Investigate live application and API testing. |
| OpenAI | same as frontier | Identify specific security offering and eligibility, not the general model alone. |
| Pentera | pentera | Distinguish automated validation from autonomous reasoning and application offering. |
| ProjectDiscovery | — | Distinguish open-source scanning tools from commercial platform and evidence. |
| R logo (possible Ridge Security) | unresolved | Confirm visual identity from publisher before creating any vendor. |
| RunSybil | — | Investigate continuous application testing, fix recommendations and retest. |
| Snyk | snyk | Identify relevant specific offensive testing product and availability; do not reclassify whole suite. |
| Tenzai | tenzai | Reuse tenzai-platform; inspect evidence and supported application scope. |
| Wiz | wiz | Identify specific offensive capability distinct from cloud posture and exposure graph. |
| XBOW | — | Investigate autonomous application/API testing and proof. |

### Exposure assessment and prioritization (28 placements)

Candidate mapping: ctem; it-vulnerability-management; external-attack-surface; asset-intelligence; aspm/cnapp where supported.

| Entity / label | Confirmed existing vendor ID | Profile research focus (not a capability assertion) |
| --- | --- | --- |
| Aisy | — | Resolve identity and exposure-ranking approach. |
| Arctic Wolf | arctic-wolf | Identify exposure product distinct from MDR. |
| ArmorCode | armorcode | Investigate ASPM and aggregation/prioritization workflow. |
| Astelia | — | Investigate reachability and compensating-control context. |
| Bitdefender | — | Identify relevant exposure product within broader suite. |
| Brinqa | — | Investigate risk-based aggregation and remediation workflows. |
| Check Point | — | Identify specific exposure offering and platform boundary. |
| CrowdStrike | crowdstrike | Distinguish Falcon exposure management from endpoint and identity offerings. |
| Dux | — | Resolve identity and risk prioritization scope. |
| Hackuity | — | Investigate vulnerability aggregation and risk-based prioritization. |
| Maze | — | Resolve identity and investigate agentic exposure analysis. |
| Microsoft | microsoft | Identify Defender exposure management product scope. |
| NopSec | — | Investigate vulnerability risk prioritization and orchestration. |
| Northstar | — | Resolve exact company and product. |
| Nucleus Security | — | Investigate vulnerability management and prioritization workflow. |
| Outpost24 | — | Investigate attack-surface and exposure management offerings. |
| Palo Alto Networks | palo-alto-networks | Identify relevant exposure product and avoid suite-wide claims. |
| Phoenix Security | — | Investigate application/cloud vulnerability prioritization. |
| Qualys | qualys | Distinguish VM, risk management and patch products. |
| Rapid7 | rapid7 | Distinguish vulnerability management, exposure and offensive products. |
| SAFE | — | Resolve SAFE Security identity; investigate cyber-risk quantification versus CTEM. |
| Spektion | — | Confirm entity and exposure assessment mechanism. |
| Strobes Security | — | Investigate exposure and vulnerability management workflow. |
| Tenable | tenable | Distinguish exposure graph, scanning, and remediation integrations. |
| Tonic Security | — | Investigate business context and exposure prioritization. |
| Trend Micro | — | Identify specific exposure-management offering. |
| Zafran | — | Investigate mitigating-control context and risk prioritization. |
| Zscaler | zscaler | Identify specific exposure capability distinct from network security. |

### Remediation specialists (10 placements)

Candidate mapping: ctem; soar when response orchestration supported; proposed remediation-orchestration.

| Entity / label | Confirmed existing vendor ID | Profile research focus (not a capability assertion) |
| --- | --- | --- |
| Averlon | — | Investigate cloud-risk remediation and approval model. |
| Cogent | — | Investigate vulnerability remediation agents and approval/closure evidence. |
| Onit | — | Confirm Onit Security identity; investigate remediation scope. |
| Seemplicity | — | Investigate remediation workflow, ownership and handoffs. |
| Sevii | — | Confirm identity and remediation action scope. |
| Surf AI | — | Investigate asset intelligence versus remediation placement; report prose differs from graphic. |
| Swimlane | — | Investigate SOAR and remediation playbook scope. |
| Tamnoon | — | Investigate cloud remediation service/automation split. |
| Vicarius | — | Investigate patch, mitigation and verification. |
| Zest | — | Investigate cloud remediation and change controls. |

### ITSM / patch & config (7 placements)

Candidate mapping: it-vulnerability-management as adjacent only; proposed patch-management, it-service-management and configuration-management.

| Entity / label | Confirmed existing vendor ID | Profile research focus (not a capability assertion) |
| --- | --- | --- |
| Action1 | — | Investigate endpoint patch execution and verification. |
| Adaptiva | — | Investigate endpoint patching, distribution and control. |
| Automox | — | Investigate patch and configuration automation. |
| Ivanti | — | Identify specific ITSM, endpoint and patch products. |
| Remedio | — | Investigate configuration remediation and evidence. |
| ServiceNow | servicenow | Distinguish ITSM, vulnerability response and external execution. |
| Tanium | — | Investigate endpoint management, patch execution and verification. |

## Additional evidence leads

- [Keygraph Shannon official documentation](https://keygraph.io/docs/): identifies Shannon as Keygraph's open-source product and distinguishes commercial editions. Full-page verification and source registry reconciliation pending; use one parent, separate product.
- [RunSybil company](https://www.runsybil.com/company) and [platform](https://runsybil.com/platform): candidate first-party sources for continuous testing, remediation guidance and retest; full-page claim verification pending.
- [PwC announcement, 2026-12-01](https://www.pwc.com/us/en/about-us/newsroom/press-releases/pwc-armadin-collaboration.html): candidate partner evidence for Armadin, not a substitute for product documentation.
- [SACR report](https://softwareanalyst.io/reports/agentic-exposure-management-the-changing-economics-of-cyber-offense-and-defense) prose describes Surf AI as asset intelligence; the header puts it in remediation. Preserve both and verify first-party scope; no automatic category change.

## Public attribution and source-ledger handoff (proposed)

Suggested visible note for the landscape and affected category pages:

> Market discovery informed by Sean Sosnowski, [Agentic Exposure Management: The Changing Economics of Cyber Offense and Defense](https://softwareanalyst.io/reports/agentic-exposure-management-the-changing-economics-of-cyber-offense-and-defense), Software Analyst Cyber Research (SACR), December 3, 2026; updated December 7, 2026. Stack Atlas independently organizes categories and evaluates product evidence. Inclusion does not imply ranking, endorsement or independently verified capability.

The original report's executive summary, market-map section and methodology were checked on December 7, 2026. SACR explicitly describes overlapping segments and non-ranking placements. The report distinguishes pre-fix exposure validation from post-fix verification. Use those scoped statements as attributed market context; do not transfer analyst vendor placements to capability claims.

Reuse the existing typed Sources registry and category claim pattern (see lib/data/appsec-analyst.ts and lib/data/secops-data-analyst.ts), not a parallel citations registry. Candidate source ID: `src-sacr-agentic-exposure-management-20261203` (check for URL/ID reuse before implementation). Publisher: Software Analyst Cyber Research; author: Sean Sosnowski; type: analyst; publishedAt: 2026-12-03; retrievedAt: 2026-12-07; volatility: fast. Original URL is linked above. Use source-ledger permalink `/sources?source=<resolved-source-id>` after actual registration.

- Category/domain: a visible, contextual “Market research sources” note near the relevant landscape or category explanation; identify which framing the publication informed.
- Vendor/product: distinguish discovery provenance (identified in the SACR landscape) from technical capability evidence; attach direct first-party or independent evidence to specific claims. Existing products must not receive unsupported capability tags.
- Global source ledger: register the report once and link back to it from all relevant records; show publisher, author, dates and source type.
- Sitewide practice: apply this attribution pattern to future third-party market-map imports. Do not reproduce graphics or extensive text without rights; do not imply endorsement or sponsorship.

Acceptance: visible local citation and clickable original source; canonical ledger entry linked from applicable pages; market discovery distinguishable from product evidence; no duplicated source record; mobile/keyboard accessibility and link verification. Existing routes/components first; no global footer as the only attribution. Implementation and checks pending, not live.

## Promotion and acceptance

- [x] Inspect original analyst report and full image; account for cropped frontier lab column and repeated OpenAI.
- [x] Confirm existing category IDs and a subset of vendor IDs in canonical files. Open PR keyword search returned no matching open PR; broad alias/PR sweep remains pending.
- [ ] Reconcile every remaining vendor/product alias across full lib/data, pending PRs and acquisitions; resolve R logo before creation.
- [ ] Load original product pages, map specific actions and outputs, record dates and source/claim IDs, distinguish modeling, execution, handoff and verification. Mark unavailable as Unknown.
- [ ] Review candidate category gaps, domain ownership and relationships; add only missing categories or appropriate multi-category product assignments. Add vendor/product/source/claim records using existing schemas; no duplicate IDs and no competitor inference.
- [ ] Run research integrity, full tests, typecheck, lint, build and hooks in a local checkout; then request human review. Local checkout unavailable in this session, so checks not run. Draft PR only; no merge/deployment.

No confidential information or customer data included. Rights: link to analyst and vendor material; original editorial questions, no graphic reproduction. Consumer: Stack Atlas only, no external repository writes. Rollback: revert reviewed PR if needed. Published verification: N/A for this docs-only intake; required for eventual catalog update.
