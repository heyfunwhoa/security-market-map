# Funding candidates

Venture funding rounds found during research wait here for review. Nothing in `candidates/` is published. The rules are enforced by [`lib/funding-candidates.ts`](../../lib/funding-candidates.ts) and its test.

Each batch is one JSON file named `YYYY-MM-DD-<topic>.json`, with `status: "candidate_only"` and `publishable: false`.

## Lifecycle

Funding is simpler than an acquisition: there is no close and no integration.

1. `watching`: reported or still being raised. Not published.
2. `announced`: the company or its lead investor said it. Needs a `primary` source.
3. Reviewed: reflected on the company's vendor profile (a follow-up; the catalog has no funding field yet).

## Sources

- `primary`: the company's or lead investor's own announcement, including its newswire release.
- `coverage`: a named outlet.
- `aggregator`: a data feed such as Fireround. Useful for finding rounds, never enough on its own.

Every field follows the primary source. Where the aggregator disagreed (leads, names, dates, totals), record it under `corrections`. List as leads only the investors the primary source says led.

## Not a funding round

A feed sometimes lists a sale as a "growth investment". If the primary source says the company agreed to be acquired, add it under `rerouted` and put it in [`data/deals/candidates`](../deals/README.md) instead.

## Intake

The first batch came from Fireround's `rounds/search` (sector `cybersecurity`, certainty `announced`). Fireround only covers rounds announced from 2026 onward and marks most rows unverified, so every row is checked against the company's announcement before it lands here. The weekly pull runs through [`data/intake`](../intake/README.md), which collects leads for a reviewer to check before anything lands here.
