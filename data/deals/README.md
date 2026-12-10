# Deal candidates

Acquisitions found during research wait here until a reviewer promotes them to the published [deals page](../../app/deals/page.tsx). Nothing in `candidates/` is published. The rules are enforced by [`lib/deal-candidates.ts`](../../lib/deal-candidates.ts) and its test.

Each batch is one JSON file named `YYYY-MM-DD-<topic>.json`, with `status: "candidate_only"` and `publishable: false`.

## Two tracks

A deal has two separate stories: whether it happened, and what the buyer does with it afterward.

### 1. Deal stage

| Stage | Meaning | What moves it here | Published as |
| --- | --- | --- | --- |
| `watching` | Talks, rumours or unnamed sources | Any dated report, kept in `signals` | Not published |
| `announced` | Signed agreement or stated intent | The buyer's, target's or seller's release, or a filing | Announced, not closed |
| `pending_approval` | Waiting on regulators or a shareholder vote | Each approval step, dated and sourced | Announced, not closed |
| `closed` | Completed | A closing release, 8-K Item 2.01 or 10-Q | Closed |
| `ended` | Called off or blocked | The reason, dated and sourced | Not yet (the page needs a state for it) |

A deal announced as already done (`announcedAsCompleted: true`) skips straight to `closed`.

A stage counts only with a **primary source**: a party's own announcement or a regulatory filing. Press coverage of what a party said is `coverage`; press citing unnamed sources is `reported`. When a stage rests on coverage alone, `openQuestions` must say `Primary source needed`.

### 2. After the close

| Integration | Meaning |
| --- | --- |
| `standalone` | Still sold under its own name |
| `rebranded` | Renamed into the buyer's line (record a `rename` event) |
| `folded_in` | Now a feature or module of a buyer's product |
| `retired` | End of sale or end of life announced (record an `availability_note`) |
| `unknown` | Not yet stated by a source |

Integration is set only after a close, and each change needs its own dated, sourced event.

## Deal type

`whole_company`, `carve_out` (product lines or a unit; name the `seller` and the `scope`), `acqui_hire` (mostly a team; usually no products move), `take_private`, `merger` or `unknown`.

## Price

`value.basis` is `stated` when a party or filing gives it, `reported` when an outlet estimates it. A reported value must be flagged in `openQuestions`, and is published as undisclosed unless a party confirms it.

## Promoting a candidate

`STAGE_ACTIONS` in `lib/deal-candidates.ts` lists the steps for each stage. In short:

- **Announced:** add a dated `acquisition` event citing the primary source and a seed in `lib/deals.ts`. The target stays an independent vendor.
- **Closed:** add the close event, mark the target's vendor record as acquired by the buyer with the close date (keep its history), list its products under the buyer with where each came from, and add it to What's new.
- **After that:** track integration as above.

## Not built yet

- Scheduled intake. The plan is a weekly job that pulls M&A from Benzinga's calendar and SEC 8-K filings (Items 1.01 and 2.01) into a candidates PR, like [`data/market-feeds`](../market-feeds/README.md). It needs a Firecrawl API key stored as a repository secret.
- A notification when a reviewed deal reaches `closed`.
- An `ended` state and deal-type labels on the deals page.
