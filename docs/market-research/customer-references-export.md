# Customer references export (`customer-references.v1`)

Reviewed, public customer references: a vendor naming a customer, a customer case study or a customer quote. Each reference is backed by a published claim and its sources in the catalog.

- Data: `data/customer-references/references.json` (reviewed records only)
- Export: `data/customer-references/exports/customer-references.v1.json`
- Builder and tests: `lib/customer-reference-export.ts`, `lib/customer-reference-export.test.ts`
- Regenerate: `npm run export:customer-references`

## Zoom-level placement

Vendor and product detail level. Each reference hangs off an existing vendor and product record and an existing claim; it adds no taxonomy, category or navigation. No UI change in this version.

## Lifecycle (one direction for data, reviewed loop back)

1. **Publish here.** References are published only through a reviewed PR in this repo.
2. **Consumers read.** Account Signal Engine reads the export as a pinned snapshot (contract `security-market-map.customer-references.v1`) and uses it to seed lookalike research. It never writes back.
3. **Loop back as candidates.** When a consumer finds a new public reference, it proposes it as a candidate batch in `data/customer-references/candidates/`. The owner reviews it, adds the source and claim, moves it into `references.json`, and regenerates the export.

## Rules

- Public sources only. No private account, deal, pricing or interview facts.
- A vendor naming a customer is the vendor's claim; scope and outcomes stay caveated unless independently confirmed.
- A customer reference is research context. It is not evidence of buying intent at the customer or at any similar company.
- `customerSegment` is labelled `segmentBasis: "editorial"` when it is the editor's classification rather than a statement in the source.
- `customerIndustry` reuses the incident feed's industry IDs.

## Current contents (2026-12-03)

Bay: Micron Technology, Wix, ClickUp and Peloton, all vendor-named at the November 2026 launch (`claim-bay-customers`). Micron also carries the vendor-reported 150,000-endpoint rollout (`claim-bay-micron-rollout`).
