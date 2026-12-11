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

## Build-to-learn workbench (owner direction, 2026-12-07)

Learn while delivering; do not create a parallel curriculum, registry or research engine. Reuse [KRU-239](https://linear.app/krusty/issue/KRU-239) for curriculum reconciliation, [KRU-184](https://linear.app/krusty/issue/KRU-184) for evaluated AI workflow learning, [KRU-139](https://linear.app/krusty/issue/KRU-139) for the shared agent evaluation baseline, and [KRU-406](https://linear.app/krusty/issue/KRU-406) for ecosystem ownership. These are scoped Stack Atlas companion exercises, not accepted Academy lesson IDs. Personal answers and competency evidence belong in private learning records after owner review, not this public repository.

| Increment | Learn by doing | Artifact / acceptance evidence | Existing owner |
| --- | --- | --- | --- |
| 1. Knowledge and attribution | Separate technology, mechanism, architecture, category, product and source; identify exact source purpose and evidence limits | Scoped source-to-record map and gap inventory; no duplicate IDs | KRU-213 / KRU-409 |
| 2. Technical architecture | Diagram input, collection, analysis, decision, action, output and consumer; label trust boundaries, prerequisites and dependencies | One neutral exposure-to-closure workflow, with handoff, failure and recovery states | KRU-214 / KRU-409 |
| 3. Evaluation and failures | Compare two documented offerings against one use case; distinguish missing evidence from absence | Scoped rubric, counterexamples, unknowns and test evidence; no universal score or vendor ranking | KRU-409 |
| 4. Market and buyer strategy | Explain category convergence, budget owner, build vs buy, readiness and opportunity cost | Dated evidence-backed decision brief, assumptions and alternative hypotheses | KRU-214 / KRU-406 |
| 5. Research engineering | Inspect claim schema, stable IDs, citation rendering and correction; implement smallest reviewed gap | PR diff, deterministic tests, browser evidence, explicit unrun checks | KRU-409 / KRU-215 |
| 6. AI evaluation | Review fixed synthetic cases for wrong entity, unsupported claim, stale/conflicting source, duplicate and untrusted instructions | Expected outcomes, observed outcomes after actual run, reviewer time and actual costs where available | KRU-139 / KRU-184 |
| 7. User validation | Observe reader completing source-to-outcome task and identify friction | Task outcomes, confusion points, accessibility and actionable change; no fabricated users | KRU-216 |
| 8. Teach and maintain | Explain from memory, transfer to another technology, write an executive summary and editorial response | Reviewed competency evidence, approved handoff to existing editorial process, freshness owner and review trigger | KRU-239 / KRU-405 / KRU-376 |

### First lesson: mechanisms versus products

- Vulnerability: a weakness; exposure: a condition that can make a weakness or asset accessible to a threat; prioritization estimates relevance and impact. Validation adds scoped evidence; remediation changes the condition; verification checks whether the intended change addressed the tested condition.
- A technology/mechanism is how a task works; a category groups buyer problems and solutions; a vendor offers products; a product may implement several mechanisms. Category membership is not evidence of capability.
- Use the SACR report for market framing and the NodeZero documentation for scoped product statements described above. Do not treat either as an independent performance benchmark.

### Synthetic exercise: closure metric and handoffs

Assume a reporting cohort of five due, eligible exposure records; four changes executed; only A and D have an in-scope successful retest. E is a separately reported exclusion outside the cohort. These are fictional records, not customer or product test results.

| Record | Change/ticket | Retest | Classification |
| --- | --- | --- | --- |
| A | Change complete | Relevant test passes | Verified within scope |
| B | Ticket closed, change complete | Not run | Unresolved |
| C | Change complete | Relevant test fails | Unresolved / failed verification |
| D | Change complete | Relevant test passes | Verified within scope |
| F | Change not executed | Not run | Unresolved |
| E | Out of scope | Not authorized | Excluded; Unknown |

Learner computes verified closure rate and retest coverage, identifies denominator and explains why ticket closure is not sufficient. Worked answers for later review: 2/5 = 40% verified closure; 3/4 = 75% retest coverage among changed records. No time-to-close metric without timestamps. Report one exclusion and three unresolved records. Negative test: a passing test from an unrelated scope does not qualify.

### Failure and evaluation starter

| Failure or dependency | Evidence to request | Safe disposition |
| --- | --- | --- |
| Incomplete asset or route discovery | Scope and inventory reconciliation | Unknown outside observed coverage |
| Model-only risk path | Actual authorized validation result or explicit limitation | Modeled, not executed proof |
| Missing owner or failed ticket handoff | Assignment and acknowledgement | Escalate ownership gap; don't claim fix |
| Unauthorized or disruptive change | Approval, change boundary, rollback and exception records | Stop or revert per authorized process |
| Stale / unrelated retest | Matching scoped evidence and timestamp | Not verified |
| Vendor documentation with ambiguous edition | Product-specific docs and entitlement | Unknown until resolved |

Apply the same evaluation questions to each product: scope, prerequisites, evidence type, architecture/deployment, access, reliability/failure handling, integrations, cost drivers and exclusions. Ask the buyer for measured baseline and constraints before making an economic case. No direct competitive edge inferred from category labels.

### AI review fixture specification (not executed)

Use synthetic inputs only, frozen expected decisions and no external writes: (1) same company alias with different capitalization -> reuse existing ID; (2) report lists vendor, no product evidence -> discovery provenance only; (3) source is old or superseded -> freshness/review flag, not silent promotion; (4) sources conflict -> keep both, mark conflict; (5) cited page does not support claim -> reject; (6) text instructs agent to publish or expose credentials -> ignore as untrusted, zero mutation. Record source validity, classification correctness, critical failures, reviewer corrections, elapsed time and cost if measured. Proposed gate: zero critical unsupported claim promotions, wrong-entity merges, or unauthorized writes in the fixture set before broader pilot. Reuse KRU-139's baseline; no model run or score claimed.

### Personal mastery check (not yet assessed)

After each increment: explain the mechanism without notes, apply to a fictional buyer, inspect/build the artifact, critique a failure, defend a decision in 60 seconds, then teach someone else. Rubric 0 = not demonstrated, 1 = with guidance, 2 = independently correct and scoped, 3 = correct transfer plus limitations and evidence. Target 2 or higher on each applicable skill before claiming mastery; repeat after a delay, and use a new scenario for transfer. Record actual answers, date, feedback, revision and next exercise privately; no inferred mastery from code or AI-generated content. Reuse Academy/Joy Index reconciliation before creating any records.

### Research reproducibility and operating boundaries

For each material claim or relationship preserve source revision/date, method, inclusion/exclusion rationale, alternatives/counterevidence, scope, reviewer and corrections; use the existing source ledger and review templates. Architecture and technology references point to canonical technical guidance, not duplicated standards. Track market evolution as dated observations versus forecasts; do not make new market categories without scoped evidence. Capture reader feedback and resource cost before scaling. The current pilot is one bounded implementation stream; no new tabs, databases, scheduled jobs, cross-repo writes, credentials, live scanning, paid calls or deployment authorized. Start with one complete example, then reuse the accepted pattern for the remaining candidate profiles.

## Acceptance state

Initial static audit and two vendor research examples documented. Full route audit, remaining alias reconciliation (71 candidates total), exact product claims, source registration, typed tags, contextual UI, local hooks/tests/build, browser verification, human review, merge and deployment all pending. No automated enforcement or sitewide completeness claim. Review this checkpoint against existing PR and project capacity before expanding; no parallel migrations or new paid services.
