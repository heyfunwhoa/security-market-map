# Contributing research

Use this checklist for a vendor addition, category change or factual correction. The [competitive intelligence playbook](docs/market-research/competitive-intelligence-playbook.md) owns research methods; [operations and integrity](docs/security-intelligence/operations-and-integrity.md) describes the future ingestion boundary.

Start with the [research intake and template index](docs/product/research-intake.md) to route market/domain, category, vendor/product, decision and evidence changes. Each template retains its own review and maintenance requirements; the router is documentation, not automated enforcement.

For public research surfaces, follow the proposed [sitewide research provenance and attribution contract](docs/product/research-provenance-and-attribution.md): credit discovery and category framing near the content, keep technical claims separately sourced, reuse the source ledger, and document coverage gaps. This is an editorial requirement proposal pending review; sitewide implementation and automated enforcement are not established.

## Minimum submission

- Search existing IDs, aliases and open PRs. Reuse records; distinguish the parent company from its products.
- Record the buyer decision, primary/adjacent categories and why the placement fits.
- For each new or revised product profile, name the action the product performs in each proposed category, the evidence or output a buyer gets, and any prerequisite or handoff. When backfilling, take one buyer question at a time and compare the steps each product covers.
- Add original source URL, publisher, source type, observation date, last check date and evidence status. Leave unknown publication dates null.
- For every vendor added or explained in a category guide, link the catalog product to a claim for each material capability and its original source in the shared Sources registry. Reuse existing IDs and URLs. Render those same claims in the guide so source corrections reach both views. Mark unsupported coverage as unknown and identify buyer guidance as editorial.
- Keep vendor statements vendor-published. A human review does not make marketing independently verified.
- Put owner, next review date, uncertainty and rights/usage notes in the [research review template](docs/market-research/review-template.md). This is submission metadata, not a claim these fields are enforced in the current catalog schema.
- For renamed/acquired/discontinued vendors, record parent, historical name, status, source and effective date (or Unknown). Distinguish an acquisition announcement from closing and from integrated product availability. Preserve stable IDs and history; do not count a historical brand as another independent option.
- No private interview, employer, customer or credential information.

## Delivery states

| State | Required evidence |
| --- | --- |
| Researched | Original sources inspected on the full cited page (see below); draft and unknowns recorded |
| Reviewed | Named human reviewer/owner and decision recorded in PR |
| Checks passed | Results on the current PR commit; failures and not-run checks explicit |
| Merged | Merge commit recorded |
| Published and verified | Deployment commit/URL plus affected vendor/category/source pages inspected; citations and Unknown states visible |

### Full-page source check

"Inspected" means the cited URL itself was loaded and the claim's wording was matched on that page. These do not count:

- Search-result excerpts or snippets
- A localized or regional variant when a different URL is cited (cite the page you actually read)
- A third-party page standing in for the vendor's own page

If the cited page can't be loaded, mark the claim **unverified** in the PR. A PR with unverified claims stays in **Researched** and can't be marked **Checks passed** until someone loads the page and confirms the wording. (Example: PR #311 listed a "Premium" package from search excerpts that the cited Ping FAQ did not name.)

A PR is a proposal. A merge is not deployment evidence. For docs-only changes, deployment verification is not applicable; verify the merged document instead. Revert the change through a reviewed PR if incorrect; keep corrections and superseded evidence attributable.

## Checks and limits

Run `npm run test:research-integrity`, `npm test`, `npx next typegen`, `npm run typecheck`, `npm run lint` and `npm run build`. Existing CI keeps its current checks and adds the dependency-free research integrity suite in the same job.

Automated: unique IDs within each catalog collection, existing reference/category/source-URL checks, matching claim/source evidence types, capability subjects, and local file targets in this checklist/template. Existing catalog tests cover mapped application links.

Human: source meaning, classification quality, ownership/acquisition history, rights, publication approval, external URL freshness and deployed behavior. No online link crawler or scheduled job is added. CI presence does not prove branch protection or prevent an administrator bypass.

## Shared policy reference

The previously proposed `governance/research-intelligence-lifecycle.md` path is absent from the shared repo as checked 2026-10-13. Use the accepted [Research Evidence Boundary ADR](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/architecture/ADR-001-research-evidence-boundary.md) and [Engineering Baseline](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/engineering/baseline-v1.md), alongside the local playbook. This does not claim that the missing lifecycle document was adopted.


## Portfolio claim-level verification contract

For each material new or edited claim, apply the [canonical claim/source verification standard](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/standards/source-verification-v1.md) (draft [Technical Docs PR #75](https://github.com/heyfunwhoa/technical-docs-platform/pull/75)) in addition to the existing research review template. A URL alone is insufficient: capture the exact source-supported assertion and section, primary/secondary classification, true date checked or null, confidence, caveats/counterevidence, license/rights restrictions and review trigger. Keep vendor claims distinct from independently reproduced evidence. Do not treat a contributor's last check date as verification of every claim; existing uninspected sources remain unverified. Original licenses/terms determine allowed reuse; source accessibility is not permission to redistribute or reproduce. This is documented adoption, not automated schema enforcement.
