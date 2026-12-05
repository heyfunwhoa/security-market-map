# Vendor roadmap snapshots

Dated copies of public vendor roadmaps, used to show what moved between checks. Each vendor has a folder named after its catalog id, with one file per check: `<vendorId>/<YYYY-MM-DD>.json`.

Roadmap pages usually have no feed and no last-updated date, so a saved copy is the only way to see change over time. A roadmap item is a vendor-stated plan. It never becomes a claim on its own. When a released item matters to a buyer, confirm it in the vendor's changelog and follow the [release review](../market-feeds/README.md).

## What a snapshot keeps

Only each item's title, status, target and product area. Descriptions are not stored because their reuse rights are unknown.

```json
{
  "vendorId": "gitguardian",
  "sourceUrl": "https://docs.gitguardian.com/roadmap",
  "capturedAt": "2026-12-03",
  "method": "How the page was read",
  "items": [
    { "title": "Vendor's item name", "stage": "planned", "vendorStatus": "Next", "target": "Q1 2027", "area": "Honeytoken" }
  ]
}
```

- `stage` is one of `released`, `in_progress`, `planned` or `exploring`. Map the vendor's own words in that vendor's file in `lib/data/roadmaps/` (for GitGuardian: Released, Ongoing, Next, Under Consideration).
- `vendorStatus`, `target` and `area` are copied exactly as shown. Use `null` when the page shows none. Don't infer a quarter.
- Keep the vendor's item titles exactly as written, so items match across checks.

## Taking a new snapshot

1. Read the roadmap page and write `<vendorId>/<today>.json` with every item.
2. Register the file in `roadmapSnapshots` in `lib/data/roadmaps/index.ts`, oldest first.
3. Run `npm run roadmap:diff -- <vendorId> "<Vendor name>"` and paste the output into the PR.
4. Update `checkedAt` and `totals` in the vendor's file in `lib/data/roadmaps/`. Then update or remove any curated item that moved, slipped or is no longer listed. `npm test` fails if a curated item's title or stage no longer matches the latest snapshot.
5. Open a draft PR for review. Don't merge it yourself.

The vendor page shows a "Since <date>" summary once two snapshots exist, and notes the change on each affected item.
