# Follow-up checks on open incidents

Many incidents are published while the affected organization is still investigating. `data/security-intelligence/incident-follow-ups.json` lists the open questions so they get rechecked instead of going stale.

Each entry names the incident, the question, why the answer matters to the record, the sources to recheck (`watchSourceIds`, always the incident's own sources; empty means search for a new primary source), and `nextCheckOn`.

## Running a check

1. `npm run followups:due` lists what is due today (`-- --on YYYY-MM-DD` for another date, `-- --json` for tooling).
2. Recheck each watched source. Use only primary sources (the affected organization, or a researcher who analyzed its own evidence), read in full.
3. Update the entry:
   - Nothing new: set `lastCheckedOn` to today and move `nextCheckOn` out (one week for incidents under 45 days old, otherwise a month).
   - Answered: set `status: "answered"` and fill `answer` with a one-line note, the source id and the date. Put the change to the incident itself through the normal review: a new source in `sources.seed.json`, the incident update recorded in that day's review record, and any tag changes as `proposed` entries.
   - No longer worth checking (for example, after three quiet monthly checks): set `status: "closed"` with an `answer` note saying why.
4. Open a pull request. Don't merge without review.

Entries are opened when an incident's uncertainty notes say a root cause, post-mortem, count or report is still to come, or when a record is missing the affected organization's own source.
