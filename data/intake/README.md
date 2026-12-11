# Weekly deal and funding intake

Every Monday, [`watch-deal-funding-intake.yml`](../../.github/workflows/watch-deal-funding-intake.yml) adds new leads to `leads.json` and opens or updates the `bot/deal-funding-leads` pull request. You can also run it by hand from the Actions tab.

It needs a `FIRECRAWL_API_KEY` repository secret (Settings → Secrets and variables → Actions). Without it the job skips and says so in the run summary. Each run costs a few Firecrawl credits.

## What it reads (last 8 days)

| Source | What | Kept |
| --- | --- | --- |
| Fireround `rounds/search` | Funding rounds, sector `cybersecurity` | All rows |
| Benzinga M&A calendar | Deals by announcement date | Records with security wording, or that name a vendor on the map |
| Firecrawl news search | Three acquisition queries | Headlines that mention acquiring, buying or merging |

## A lead is not a candidate

A lead is a title, link, date and the feed's own fields. Nothing in it has been checked, and no article text is copied. Feeds get things wrong: on the first run, Fireround had wrong leads, names, dates or totals on 6 of 8 rows, and listed a sale as a funding round. The intake adds `flags` for the common cases: rows the feed marks unverified, funding rows whose wording says the company was sold, and Benzinga records with no source link.

## Reviewing the PR

For each `new` lead:

1. Open the primary source: the company's, buyer's or seller's release, or a filing.
2. If it holds up, write a candidate in [`data/deals/candidates`](../deals/README.md) or [`data/funding/candidates`](../funding/README.md), from the primary source, not the feed.
3. Set the lead's `status` to `checked`, or `dismissed` if it isn't relevant or doesn't hold up.

Leave a lead `new` to come back to it; the next run keeps it and adds only unseen ones. Merging the PR saves the statuses, so dismissed leads never come back.
