# Sitewide research provenance and attribution

Status: proposed local implementation contract; owner: Stack Atlas maintainer; review pending. Created 2026-12-07. Applies to future research and staged backfill of existing public pages. Not a claim of shipped UI or enforced coverage.

## Purpose and boundaries

Make third-party intellectual contributions visible where readers use them, while retaining Stack Atlas's independent editorial judgment. Extend the existing [research intake](research-intake.md), [contribution rules](../../CONTRIBUTING.md), [review record](../market-research/review-template.md) and linked canonical [claim verification standard](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/standards/source-verification-v1.md). Do not duplicate the source registry or change the shared standard. No private account or interview data.

## Page coverage contract

| Surface | Required contextual provenance | Existing pattern to reuse |
| --- | --- | --- |
| Landscape / market / domain | Research that informed inclusion, market framing and taxonomy; original vs adapted interpretation | Sources ledger, category claims, contextual references |
| Category / use case | Definitions, workflow claims, standards and analyst framing; editorial boundaries and assumptions | ClaimList and source details |
| Vendor / company | Discovery provenance, company history, parent and lifecycle events, dated company positioning | Vendor claims, events and source links |
| Product | Scoped technical claims, edition/version, constraints, deployment and prerequisites | ClaimList, source badges, Unknown |
| Comparison / worksheet | Source and status at each material comparison cell; shared methodology and scope | Existing comparison evidence and source links |
| Buyer persona / glossary | Research supporting sourced descriptions; distinguish practitioner observations and hypotheses | Persona and glossary evidence fields |
| Architecture / scenario / learning | References supporting technical mechanisms, original editorial diagram labels, hypothetical assumptions | Contextual references; existing scenario/category links |
| Trend / funding / market sizing / field note | Dated underlying reports, denominators, sample/region and definitions; separate fact, forecast, estimate and opinion | Source ledger and attributed claim cards |
| Methodology / changes | Evidence policy, correction and supersession history, material editorial changes | Existing methodology, correction links, change surfaces |
| Export / print / share | Retain enough source IDs, original URLs, dates and evidence context for a reader outside the site | Existing export contracts; audit before changes |

Use nearby footnotes or named source links and optional expandable details, not a generic footer as the only citation. Do not attach an irrelevant citation merely to satisfy a page quota. Pure navigation and administrative chrome do not need sources. Unsourced material must be labeled editorial, illustrative, hypothesis or Unknown as appropriate.

## Distinct purposes (not new trust statuses)

- Market discovery: why an entity entered research.
- Category framing: who defined or discussed a concept; distinguish analyst lens from neutral taxonomy.
- Technical evidence: what a product does, under which conditions; vendor-reported is not independently reproduced.
- Independent testing / standards: what was tested or specified; standards do not prove vendor compliance.
- Editorial synthesis: Stack Atlas's inference, interpretation, buyer guidance or original diagram; name its inputs, assumptions and uncertainty.

Source purpose is distinct from source type, confidence, claim status and freshness. Reuse canonical Source and Claim IDs. Inspect current schemas and routes before any typed changes. For discovery-only provenance not represented by the existing schema, propose a minimal typed source-to-record association (record ID, source ID, purpose, scoped attribution, dates/section); do not fabricate a capability claim or duplicate source data. Stable IDs and deduplicated canonical URLs; preserve historical aliases and source revisions. No automatic public promotion.

## Research transparency and maintenance

- Source details: author/publisher, original title/URL, type, publication/updated dates if known, actually observed and checked dates, scoped section or anchor, evidence basis, limitations, rights, review cadence. Unknown dates stay unknown. Use current registry and claim fields; document gaps rather than pretend new fields exist.
- Evidence traceability: reader can navigate from a claim to its source and from the ledger to affected records; consider reverse references after checking existing coverage. Citation corrections should identify all dependent records.
- Conflicts and freshness: retain competing sources, distinguish current from superseded, expose last checked and recheck-needed separately. Do not mark a source verified merely because a link resolves. No fabricated percentages or grades of truth.
- Research coverage: track eligible records with contextual provenance, material claims with valid source IDs, unresolved identities, missing evidence, stale claims and broken original links. Report denominators, as-of date and exclusions; distinguish coverage from correctness. Start with an inventory before setting targets.
- Editorial integrity: disclose sponsorship/affiliate or employment relationships when relevant; respect report/paywall/graphics rights, paraphrase rather than reproduce, avoid endorsement claims. Preserve source title and author accurately. Do not treat publicly accessible as permission to reuse.
- Corrections: retain existing correction link and record what changed, when, why, and affected sources/claims. Keep unknown and disagreement visible.
- Research lifecycle: discovery -> evidence collection -> editorial classification -> human review -> checks -> merge -> publication verification -> scheduled review/correction. Follow existing intake and release gates, no automatic merge/deploy or cross-repo writes.

## Implementation plan and acceptance

1. Inventory existing routes, evidence components (including components/claims.tsx, source-badge, comparison-evidence, methodology and /sources), existing source-to-record links, export behavior and pending PRs. Record each surface as present / partial / absent / not applicable with evidence and reason.
2. Pilot the SACR offensive/exposure intake (PR #383) using one canonical source record and visible scoped attribution on relevant pages. Link original and ledger; distinguish discovery-only references from product facts. Resolve the remaining identities and review sources separately.
3. Add a reusable contextual references presentation only where existing components do not suffice. No new global navigation or registry. Preserve progressive exploration and accessible native disclosure; readable on mobile, keyboard, print and both themes.
4. Backfill by risk and value: analyst-derived landscapes/categories first, then vendor/product and comparisons, personas/glossary/learning and exports. Work in reviewable batches. Maintain a gap register and explicit unknowns; never mass-assign sources.
5. Add data-integrity checks for valid canonical references, duplicate sources, purpose/subject compatibility and evidence requirements where representable; route/component tests for source visibility, correct original and ledger links, empty/Unknown and conflicting/stale states. Do not assert link health or claim semantics from schema checks alone.
6. Run contribution checks and actual browser review, document acceptance evidence, get human approval and verify deployment. Do not claim complete sitewide coverage until route inventory, tests and live evidence establish it.

Pilot example: [SACR landscape intake](../market-research/autonomous-offensive-exposure-intake-2026-12-07.md). The SACR report informs discovery, not capability parity or ranking.

No UI, schema, automated audit, scheduled job or deployment is implemented by this document. Owner review and local checks pending.
