# Key numbers: how stats are added, shown and retired

Key numbers live in [`lib/data/stats.ts`](../../lib/data/stats.ts). Prep pages show up to three per seat under "Numbers to bring". These rules keep every number quotable on a call.

## What qualifies

- **It's printed in a source we already hold.** Add the source record first (with the figure in its excerpt), then the stat. Never compute, round, combine or convert a number. Quote it as the source states it.
- **It says what it measures.** `measures` describes the figure in the source's terms. If the source doesn't say what a percentage is a share of, the stat doesn't either.
- **Who produced it is named.** `by` is the organization behind the research. That can differ from the source publisher when we read it in news coverage.
- **Vendor research is labelled.** Set `vendorRun: true` when the research was run, sponsored or commissioned by a company that sells security, cloud or developer products or services. It shows as "Vendor research" on the page. When in doubt, label it.
- **It belongs to a seat.** Tag only seats the number is clearly about. A stat with no clear seat can stay in the file without showing on prep pages.

## Verification status

Each stat records a check, following the [source verification standard](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/standards/source-verification-v1.md). A link, a saved excerpt or a passing test is not verification.

- **verified**: someone read the figure in the linked source. `checkedAt` is that date.
- **partially_verified**: the figure was read in other coverage of the same report, not the linked source. Add a note saying where.
- **unverified**: only the saved excerpt has been checked. Prep pages say "Not yet checked against the source". `checkedAt` stays null.
- **disputed**: the source contradicts the figure, or contradicts itself. Add a note. Prep pages never show it. Fix it from the original report, or delete it.

Never set a check date without reading the page. When a source changes, recheck the stats that use it.

## How a stat gets reviewed

- Stats are added in a pull request, like any catalog change. The PR lists each new figure with its source. The editorial owner (Kristen) reviews before merge.
- Before quoting a number outside the site, open the source link. The test checks the figure against our recorded excerpt, not against the live page.

## Freshness

- `year` is the report's publication year. When the source has a publication date, the test requires the two to match.
- **Shown for two years.** Prep pages hide a stat two years after its report year (`PREP_STAT_MAX_AGE_YEARS`).
- **Refresh or delete in the third.** A year after that, the test fails. Replace the stat with the same figure from a newer edition, or delete it. Don't keep stale numbers around.
- **Source rechecks.** A stat whose source is past its recheck window (the same window used for claims, set by the source's volatility) shows "Source due for a recheck". Recheck the source and update `retrievedAt`, or fix the stat.

## Ordering on prep pages

Independent research first, vendor research after, then file order. To change which three show for a seat, reorder the file or adjust seat tags.

## Automatic checks (`lib/stats.test.ts`, `lib/prep.test.ts`)

- Every stat points at a real source, and the figure appears word for word in its excerpt.
- A stat must be marked `vendorRun` if its source excerpt says vendor-run, vendor survey, vendor analysis, vendor report, sponsored or commissioned.
- `year` matches the source's publication year when there is one. No stat is past the refresh deadline.
- Checked stats have a check date, unchecked ones don't, and disputed or partly checked ones say why.
- Seat and category tags exist. IDs are unique.
- Prep pages show at most three, independent research first, and never a disputed one.
