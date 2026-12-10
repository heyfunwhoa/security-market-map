# Weekly source recheck

Every Monday a GitHub Actions job (`.github/workflows/source-recheck.yml`) loads every catalog source and updates one open issue labelled **source-recheck**. It is read-only: it never edits data or opens pull requests. It runs free on standard runners because the repository is public.

## What it checks

| Section in the issue | Meaning | What to do |
|---|---|---|
| Broken | 404/410, or DNS/TLS failure | Replace the source or remove the claims that rely on it |
| Cited figures not found | The page loads, but a percentage, money amount or large count from the source's excerpt is not in the page text | Re-read the page. It may have changed, or it may word the figure differently |
| Redirected | The URL now lands on a different page | Update the URL if the new page is the same document |
| Could not check | 401/403/429/5xx or a timeout. Many analyst and vendor sites block automated visits | Check by hand when the source matters |

| Internet Archive copies | How many sources have a Wayback Machine copy within a year of when we retrieved them, and which ones the job asked the archive to save this week | Nothing, unless the archive keeps refusing a source you rely on; then save a copy by hand or with Perma.cc |

Lists put the most-cited sources first. A flag means a person should re-read the page; it never means a claim is wrong, and nothing changes status automatically.

## Archived copies

Every cited source shows an **Archived copy** link (in a claim's Source details and on the Sources page). It opens the Internet Archive's saved copy **nearest to the date we retrieved the source**. Nothing is stored in the catalog; the Wayback Machine resolves the date. The nearest copy can be before or after that date, so it may differ slightly from the page we read.

Each week, after the issue is updated, the job looks up the 300 most-cited sources and asks the archive to save up to 20 that have no copy within a year of their retrieval date, then adds the results to the issue as a comment. This step has its own 30-minute limit, so it can never stop the weekly list. Anonymous saves are rate-limited, so the backlog clears over several weeks. Some sites refuse archiving; those are listed in the issue.

## What it cannot tell

- Wording changes that involve no numbers.
- Anything inside PDFs. They are checked only for loading.
- Whether a claim is still true. It checks that the page still contains the cited figures, not that the claim is correct.

## Run it

- From GitHub: **Actions → Weekly source recheck → Run workflow**.
- Locally (needs open internet):
  ```
  SOURCE_LIST_OUT=/tmp/sources.json npx vitest run lib/source-recheck.test.ts
  node --experimental-strip-types scripts/recheck-sources.ts /tmp/sources.json /tmp/report.md /tmp/full.md
  ```
  Set `RECHECK_LIMIT=50` to check only the first 50 links.

The older monthly **Source link check** (`source-link-check.yml`) still covers the incident feed's own sources, which live in `data/security-intelligence/` rather than the catalog.
