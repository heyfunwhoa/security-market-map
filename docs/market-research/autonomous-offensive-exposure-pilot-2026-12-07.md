# SACR exposure-to-outcome pilot: execution checkpoint

Status: candidate research and partial static audit, December 7, 2026. Tracking: [KRU-409](https://linear.app/krusty/issue/KRU-409), child of [KRU-211](https://linear.app/krusty/issue/KRU-211). Draft [PR #383](https://github.com/heyfunwhoa/security-market-map/pull/383), inspected head 4faa6ed859b848effa31f231981d4a903a3240bc before this checkpoint. Read [intake](autonomous-offensive-exposure-intake-2026-12-07.md) and [sitewide attribution proposal](../product/research-provenance-and-attribution.md). Maintainer review pending. Not published or independently product-tested.

## Initial reuse and gap audit

| Surface or capability | Static evidence inspected | Disposition |
| --- | --- | --- |
| Source and claim records | lib/schema.ts blob 198916789d25c26b1947773b84b871f5e914f595 | Existing typed source/claim fields; discovery-specific associations and edition semantics need review under KRU-213, no schema change here |
| Claim-level citations | components/claims.tsx blob 916a2db9086e71fdd2ae98aca0bfe692c72956e2 | Present in component: named original link, source details, check dates, correction, freshness; route coverage not established |
| Source ledger | app/sources/page.tsx blob 4c8de1ca2057e5eda9df7be71760f50e7b0d9558 | Present in code: search/type/claim/source filtering; reverse record coverage remains unverified |
| Methodology | app/methodology/page.tsx blob ef46acacc9ed9b6010e19d69f86413de566e3cbe | Present in code: non-ranking and evidence/Unknown guidance; add scoped attribution only if needed |
| Research intake and progressive exploration | docs/product/research-intake.md and progressive-exploration.md | Reuse; no duplicate workflow or navigation |
| Market economics | docs/market-research/cio-ciso-budget-agenda.md | Existing candidate editorial research, reuse not duplicate |
| Public landscape, domain, category, vendor, product, compare, persona, glossary, learning, print/export | Not comprehensively inspected this turn | Unknown for sitewide attribution, enumerate routes and verify separately; no coverage percentage claimed |
| Sitewide attribution proposal | PR #383 | Draft only, no implementation or deployed claim |

Linear checkpoints: KRU-212/215/218/373/370/377/378/398 recorded Done; KRU-213/214/216/217/376/406/405/407 remain Backlog at inspection. KRU-368 In Review. Status is not proof of current production behavior. Existing roadmap [knowledge-model-delivery-plan](../product/knowledge-model-delivery-plan.md) is authoritative for sequence; no new ecosystem architecture. Keep the existing three outcome pilots and GitLab expansion separate. One catalog implementation writer; next action reconcile source identity and current branches under KRU-213 then smallest attribution slice.

## First source-to-claim research sample

Source 1: Sean Sosnowski, [Agentic Exposure Management: The Changing Economics of Cyber Offense and Defense](https://softwareanalyst.io/reports/agentic-exposure-management-the-changing-economics-of-cyber-offense-and-defense), SACR, published 2026-12-03, updated and checked 2026-12-07. Analyst source, sections Executive Summary, Market Map, Key Findings and Methodology. SACR distinguishes modeled exposure from executed validation and calls for evidence of risk reduction after remediation. Analyst interpretation, not a technical standard, independent product test or ranking. Confidence high that this is the report's stated framing; no generalized empirical claim adopted. GitHub exact URL code search returned no results, but full canonical duplicate/edition audit still required. Rights: short paraphrase/link only, no graphic reuse.

Source 2: Horizon3 official docs, [WebApp Findings and Results](https://docs.horizon3.ai/portal/test_types/webapp/results/), sections Routes Tab, Weaknesses and Remediation, Fix Verification and Export Options. Published/updated date unknown, observed and checked 2026-12-07. Vendor-published, high confidence in documentation wording, not independent performance validation. Existing IDs horizon3-ai and horizon3-nodezero confirmed in lib/data/category-gaps-batch2.ts. Documented statements (candidate, reuse existing claim/source IDs after reconciliation):
- Web application test results identify discovered route coverage and gaps; absent routes were not discovered by the test. Output: scoped route inventory. Prerequisite: authorized test and configured scope. Not proof of exhaustive app coverage.
- Results offer a Jira ticket handoff with suggested fixes; does not establish automatic production fix execution.
- WebApp fix verification reruns the relevant test on demand or by schedule. Output: fresh test result; does not prove universal closure beyond tested scope.
Unknowns: edition/entitlements, actual buyer coverage, performance and integration configuration. No universal autonomy or compliance claims. Candidate category review: existing pentest-program, autonomous-pentesting and possible adjacent dast/api-security only against scoped evidence; do not reclassify suite wholesale.

Source 3: Pentera [Automated Threat-Led Penetration Testing](https://pentera.io/solution/threat-led-penetration-testing/), vendor marketing; and [Automated Pentesting](https://pentera.io/solution/automated-pentesting/), vendor marketing. Published/updated dates unknown; pages loaded and checked 2026-12-07. Existing vendor ID pentera confirmed in lib/data/ecosystem.ts; product IDs and exact editions not fully reconciled. Navigation distinguishes Core, Apps, Surface, Cloud and Resolve; no assumption every edition includes all capabilities. Candidate research: vendor describes validation and remediation workflow, with Resolve separately named for orchestration. Verify precise section, integration prerequisites, retest entitlement and product identifiers before typed publication. No direct competitor or performance inference, no numbers adopted. Unknown: specific SKU, actual production execution/approval and coverage; product-level claim promotion deferred until full section check and review.

Rights for all sources: original paraphrases and links, no copied diagrams or long passages. Review 2027-01-07 or earlier if release/availability changes; named human reviewer pending.

## Worked buyer problem (synthetic, vendor neutral)

Question: Can we demonstrate that a material exposure is actually addressed, not merely that its ticket is closed? A security team receives an application exposure finding, confirms scope and authorized validation, routes a fix to the service owner, obtains change approval, then retests the same relevant scope. Capture exceptions and limitations. No actual live testing, real customer data or offensive instructions.

| Stage | Input → output | Accountable role (illustrative) | Acceptance evidence |
| --- | --- | --- | --- |
| Discover | finding → scoped exposure record | VM/AppSec | asset/service owner, finding timestamp, source |
| Prioritize | context → reviewed priority | exposure lead | business impact assumption and rationale |
| Validate | authorized evaluation → scoped proof or unresolved status | security validation | test ID, authorized scope, evidence grade |
| Remediate | approved work → documented change | service owner | approval, change ID, rollback/exception |
| Verify | relevant retest → verified or unresolved | security + service owner | test result, coverage limits, check date |

Proposed metric definitions (not measured):
- Verified closure rate = eligible exposures with documented successful scoped retest / eligible exposures due for verification in period; report excluded and unknown cases.
- Time to verified closure = elapsed time from first accepted exposure record to successful relevant retest; report median and percentiles for closed cohort plus open age to avoid survivorship bias.
- Retest coverage = eligible changed exposures retested / eligible changed exposures; disclose scope limitations.
- Recurrence = previously verified exposures reopened / previously verified exposures in defined cohort and window; report exception age separately.
Measurement source: authorized finding/change/retest records, weekly reporting window proposed. Counter-metrics: reopened findings, unsafe changes, incomplete coverage, overdue exceptions; no target claimed without baseline. Owners and SLA hypotheses require discovery.

## Build-to-learn and editorial handoffs (proposed only)

- Learning exercise: use three fictional records (ticket closed without retest, retest succeeds in scope, scope excluded) and classify closure state with rationale; expected: unresolved, verified within scope, unknown. Explain distinction in plain language.
- Executive brief: problem = backlog and unverified closure; decision = instrument owner/change/retest workflow before buying more discovery; proof = verified closure and time, with exceptions. Ask who owns change approval and validation; no claimed ROI.
- Editorial candidate: “A closed ticket is not a verified fix: what exposure management needs to measure.” Attribute SACR's framing, distinguish first-party product examples, explain limits and include original reflection only after actual learning/build evidence; route via KRU-405 existing editorial process. No public post created.
- Cross-project handoffs: KRU-406 owns ecosystem reconciliation; KRU-217 owns independent consumer acceptance. Academy learning, Technical Docs standards, Account Signal Engine evidence collection, Revenue OS commercial scenarios, Partner Atlas partnership data and Joy Index private reflection remain separately owned; reference pinned accepted revisions only. No automatic sync or new repository.

## Acceptance state

Initial static audit and two vendor research examples documented. Full route audit, remaining alias reconciliation (71 candidates total), exact product claims, source registration, typed tags, contextual UI, local hooks/tests/build, browser verification, human review, merge and deployment all pending. No automated enforcement or sitewide completeness claim. Review this checkpoint against existing PR and project capacity before expanding; no parallel migrations or new paid services.
