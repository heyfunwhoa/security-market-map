# Research intake and template index

Status: documented authoring workflow; human review pending. Owner: Security Market Map maintainer.
Version: 0.1. Updated: 2026-11-06. Next review: 2026-12-04.
This guide routes research through existing templates. It adds no automated enforcement, runtime schema, UI or cross-repository writes.

## Choose the record before the template

Start with the buyer problem and broad context, then choose the smallest change that answers it. Search existing catalog IDs, aliases, source records, issues and open PRs before adding anything. Enrichment and corrections preserve stable IDs.

| Addition | Use this foundation | Required distinction |
| --- | --- | --- |
| Market, domain or segment lens | [Market/domain template](market-domain-template.md) | A market groups demand and alternatives; a domain groups technical work; a segment identifies a buyer population. These are not automatically new catalog types. |
| Category or category enrichment | [Category explanation contract, proposed in PR #137](https://github.com/heyfunwhoa/security-market-map/blob/abe0380789afda0f500448fd55a3c999984d5c7d/docs/product/category-explanation-system.md) | Taxonomy review is separate from product onboarding. Explain job, workflow, boundaries, dependencies, ownership, economics and evaluation before vendors. |
| Vendor or vendor lifecycle change | [Product onboarding intake](product-research-page-template-v1.md) and [review record](../market-research/review-template.md) | Company, product, parent and historical brand are distinct. Vendor-only research need not invent a product record. |
| New product or product enrichment | [Product Research Page Template v1](product-research-page-template-v1.md) | Reuse the vendor; qualify edition/version, deployment, capabilities, limitations and evidence. |
| Executive priority or buyer decision | [Decision-brief template](decision-briefs/template.md) | A public priority is not an approved customer project, budget or buying signal. |
| Source, claim, relationship or correction | [Research review record](../market-research/review-template.md) and [playbook](../market-research/competitive-intelligence-playbook.md) | Attribute each scoped assertion; preserve Unknown, contradictions, source rights and dates. |
| Technical detector evidence | [Product-to-Atlas handoff](product-research-page-template-v1.md#research-to-atlas-evidence-handoff) | Rule-level implementations belong in Secret Scanning Atlas; category membership does not establish coverage. |

The product template has implemented baseline examples, not automatic adoption for every page. The category contract remains an independently reviewed proposal. Decision briefs and this router are editorial documents. A linked template does not mean its schema or UI is shipped.

## One intake, independent reviews

1. **Identify:** record the buyer question, addition type, public/private classification, existing IDs and duplicate-search result.
2. **Route:** complete the relevant template and a research review record. Use multiple templates only when distinct records genuinely change.
3. **Connect:** reference existing records and document a scoped relationship using the fields below.
4. **Review locally:** review sources, meaning, taxonomy, rights and Unknowns. Run the checks required by [Contributing research](../../CONTRIBUTING.md). UI changes additionally require browser evidence.
5. **Offer downstream:** give each affected consumer a pinned reference and proposed action. Record update, no change, defer or blocked with owner and reason.
6. **Maintain:** schedule the next local review; retain superseded evidence and correction history. Follow the separate researched, reviewed, checks-passed, merged and published stages.

Do not create new production IDs or a parallel source registry through these documents. Propose schema changes separately against existing catalog contracts.

## UI intake pilot and incremental profile enrichment (2026-12-09)

Status: implementation proposal in [draft PR #451](https://github.com/heyfunwhoa/security-market-map/pull/451); tests and human review pending. Builds on the completed editorial intake exercise [KRU-218](https://linear.app/krusty/issue/KRU-218) under [KRU-211](https://linear.app/krusty/issue/KRU-211), not a replacement for it. Keep existing implementation/release gates.

### Reuse map

| Existing surface | Purpose in this workflow | Boundary |
| --- | --- | --- |
| Landscape search and `searchLandscape` | Match company, product and former names; broaden filtered matches before offering intake | Default catalog only; not a pending-request resolver |
| Vendor profile and `vendorCoverage` / `CompanyResearchGaps` | Show existing public profile and evidence counts or scoped questions | Counts are evidence presence, not completeness or efficacy |
| Shared GitHub vendor-addition form | New company/product or existing profile enrichment; canonical vendor ID on existing profile | Public request, not automated research or publication |
| `/sources?view=review`, `SourceIntake`, `reviewQueue`, `conflictingClaims`, `staleSources` | Inspect sources and review evidence; manual local preview | Preview queue is browser-local; not a durable intake queue |
| Research Hub and the accepted Research Evidence Boundary ADR | Collect and review approved public evidence; hand off versioned packages | Stack Atlas is read-only consumer; no new collection service or shared writable DB |
| Typed catalog and reviewed pull request | Canonical public records, claims, categories and publication | Human approval and exact-head checks before release |

### Route an intake request

1. Check the existing landscape without filters; identify vendor, product, parent and former names. A hidden result should broaden the view, not create a new vendor.
2. Existing vendor: open its profile and use Suggest profile research. The shared form receives its canonical public identity, not the visitor's search. New vendor: use the empty-state intake link; manually enter public company name and official source.
3. Before research, the maintainer checks official domains and aliases against current catalog, open GitHub issues/PRs and relevant Linear tasks. Reuse any existing pending work. This check is manual for now; do not claim the UI resolves pending requests.
4. Classify as new vendor/product, enrichment, lifecycle change, category, source or correction using the existing template table. A correction uses the existing correction form. Other research types continue through existing editorial templates, not a new generic record type.
5. Inspect the existing profile, its linked products, sources, current claims and research questions. Compare each candidate change against current evidence: add, amend, supersede, retain, defer, or reject. Preserve identifiers and prior decisions. Never auto-create a missing field or infer a feature, outcome, direct competitor or customer relationship.
6. Prepare a reviewed change in the existing catalog and source registry. Use public evidence only. Separate facts, publisher claims, editorial hypotheses and Unknowns. Reuse the source review view, track pending work in GitHub/Linear, and hand off only accepted revisions.
7. Verify exact-head integrity/tests, typecheck, lint, build and browser flows, then obtain human release approval. Publication and deployment verification are separate.

### Next bounded slices (not yet implemented)

- Finish PR #451 with source re-review, catalog integrity, keyboard, small viewport, 200% zoom, focus and privacy checks. Exercise both new-company and existing-profile paths. Sondera is the new-company candidate; [Intezer](../market-research/intezer-profile.md) (vendor `intezer`, product `intezer-ai-soc`) is the existing-profile enrichment candidate. Candidate changes are reviewed separately; no duplicate vendor or product is created. Both draft intake cases now have typed candidate records; generated context, exact-head checks and browser review remain release gates.
- Extend the resolver with normalized exact domain matches and pending-request lookup using reviewed public-safe metadata, after defining ambiguity and failure behavior. Never make a live privileged lookup from the public browser. A collision or unavailable lookup remains unresolved; no automatic merge. Do not duplicate the catalog or Linear queue.
- Extend the existing coverage helpers and research-gaps presentation only after mapping actual schema-backed fields. For company facts, products, capabilities, deployment, sources, customers and pricing, distinguish no recorded evidence, present, needs review, conflicting and stale. Do not generate a universal percentage or claim that a present field is complete. Use existing volatility windows and claim status; do not guess missing structured facts from prose.
- Add a proposed-change preview using existing source and claim IDs, previous/current statement, scope, source date, status and reviewer disposition. Reconcile the existing `/sources?view=review` experience before adding a maintainer-only queue. Durable/authenticated integration is a separate reviewed slice; no auto-publish, cross-repo writes or additional storage until necessary.
- Prove one offline accepted Research Hub package and correction/retraction flow using the existing evidence contract and KRU-211/KRU-54 work before proposing live collection. Do not repeat already completed template pilots or start parallel migration writers.

Acceptance: a missing vendor request cannot directly create catalog records; a filtered match retains query/shortlist and offers broader search; an existing-company request pre-fills the stable vendor ID; duplicate/ambiguous/pending requests are resolved or explicitly held by maintainer; every promoted statement retains scope and source; existing search and correction behavior remain intact. Public GitHub links do not forward raw query or private notes. Test the actual external issue form and review state before release.

## Connection record

Copy this table into the topic brief or review record when a connection needs explanation. It is editorial metadata, not a new database.

| Field | Fill in |
| --- | --- |
| From and to | Existing IDs or document paths; proposed records explicitly labeled |
| Relationship and rationale | For example, category supports a portion of a decision; product belongs to category; product complements another in a stated scenario |
| Scope and exclusions | Buyer segment, environment, product version and what is not established |
| Evidence | Existing source/claim IDs and exact supporting statement; inference explicitly labeled |
| Revision | Source document commit or version, plus observed/reviewed dates |
| Status | Proposed, reviewed, needs review, superseded or rejected; reviewer and decision |
| Maintenance | Owner, next review, change triggers |
| Consumer disposition | Consumer, update/no change/defer/blocked, rationale and local issue/PR |
| Correction | Superseded connection, affected consumers and recovery action |

Category membership never proves a product feature. A feature never proves a business outcome. A priority never proves available budget. Analyst terminology is not a control standard or regulatory obligation.

## Independence and correction

Each record and each connection has its own review status. A vendor refresh does not require rewriting a domain explanation unless its meaning changes. A stale source triggers review of dependent claims and connections, not unrelated records.

Consumers pin accepted revisions and retain their own notes, release cadence and acceptance criteria. A material correction marks affected references as needing review; consumers decide whether to withdraw, replace or defer their local use and record that choice. There is no automatic synchronization in this change.

Collection ownership remains governed by the [Research Evidence Boundary ADR](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/architecture/ADR-001-research-evidence-boundary.md): ASE Research Hub produces approved evidence packages; Market Map consumes them. Referencing a public Market Map interpretation in private account discovery does not reverse that collection contract or authorize database writes.

## Worked routing examples

| Request | Route and checks | Optional connection |
| --- | --- | --- |
| Add an email-security vendor | Search vendor/parent/aliases; use product intake if a distinct offering is documented; qualify claims with official sources | Category to a decision about email fraud, with outcome unproven until evaluated |
| Add a new AI security category | Check aliases and overlap first; use category contract; request taxonomy review | Secure AI adoption brief, explaining only the portion addressed |
| Map MSSP/MDR demand | Use market template as a segment/service lens; reference existing technical domains and categories | Operating capacity and service economics as hypotheses requiring buyer evidence |
| Record CIO consolidation interest | Use decision template and dated source notes; separate intent, forecast and actual spend | Relevant categories are examples, not interchangeable tools |
| Correct a product capability | Update scoped claim evidence and review record; identify affected connections | Consumers independently re-review accepted revisions |

## Acceptance and next implementation boundary

- Every addition can be routed without inventing a duplicate record.
- Market, domain, segment, category, vendor, product and decision remain distinguishable.
- Existing templates remain canonical for their respective work.
- Relationships have a rationale, evidence limits and maintenance owner.
- Review states and downstream acceptance remain independent.
- No document status is described as automated validation.

Before implementing a form or schema, manually exercise one product enrichment, one category proposal and one market lens. Record ambiguous fields and review outcomes. Reconcile PR #137 and the decision pilot before introducing typed fields or consumer adapters.

## Pilot and delivery tracking

See the [three completed editorial intake records](research-intake-pilot.md), tracked in [KRU-218](https://linear.app/krusty/issue/KRU-218) under [KRU-211](https://linear.app/krusty/issue/KRU-211). They reuse existing research and document gaps; current external-source review and independent reader validation remain pending. Linear owns status and dependencies; this repository owns templates and evidence.
