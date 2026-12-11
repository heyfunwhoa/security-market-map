# Funding candidates

Venture funding rounds found during research wait here for review. Nothing in `candidates/` is published. The rules are enforced by [`lib/funding-candidates.ts`](../../lib/funding-candidates.ts) and its test.

Each batch is one JSON file named `YYYY-MM-DD-<topic>.json`, with `status: "candidate_only"` and `publishable: false`.

## Lifecycle

Funding is simpler than an acquisition: there is no close and no integration.

1. `watching`: reported or still being raised. Not published.
2. `announced`: the company or its lead investor said it. Needs a `primary` source.
3. Reviewed: reflected on the company's vendor profile (a follow-up; the catalog has no funding field yet).

## Updating a company after another round

1. Check the issuer or lead investor announcement against the existing timeline. Match the company, round and announcement before adding a row. A second article about the same financing is another source. If the issuer corrects an amount, revise the existing row and retain the earlier figure as superseded.
2. In the same Atlas pull request, update the company's dated funding timeline and its sourced catalog claim. Record the round amount and currency, the disclosed total raised, lead and participating investors, the announcement date and the primary URL. Leave undisclosed values unknown. Update the [investor comparison](../../docs/market-research/investors.md) if it covers the company and an investor's role changes.
3. After the change merges, update the funding section of any linked private company brief. Include the reviewed Atlas timeline, primary announcement and date checked. Compare the round amount, cumulative total and investor roles side by side. Private interview notes stay in the brief. This handoff is manual.

The [Bay funding timeline](../../docs/market-research/bay-ghosteye-profiles-2026-11.md#funding-timeline) shows how an earlier seed and a new Series A can be disclosed on the same day.

## Sources

- `primary`: the company's or lead investor's own announcement, including its newswire release.
- `coverage`: a named outlet.
- `aggregator`: a data feed such as Fireround. Useful for finding rounds, never enough on its own.

Every field follows the primary source. Where the aggregator disagreed (leads, names, dates, totals), record it under `corrections`. List as leads only the investors the primary source says led.

## Not a funding round

A feed sometimes lists a sale as a "growth investment". If the primary source says the company agreed to be acquired, add it under `rerouted` and put it in [`data/deals/candidates`](../deals/README.md) instead.

## Intake

The first batch came from Fireround's `rounds/search` (sector `cybersecurity`, certainty `announced`). Fireround only covers rounds announced from 2026 onward and marks most rows unverified, so every row is checked against the company's announcement before it lands here. The weekly pull runs through [`data/intake`](../intake/README.md), which collects leads for a reviewer to check before anything lands here.
