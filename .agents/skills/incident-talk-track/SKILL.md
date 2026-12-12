---
name: "incident-talk-track"
description: "Draft a sourced talk track for a stack atlas incident (headline, ask, caveat, avoid, role notes) when an incident is added or lacks one."
---

# Incident talk track

Use this when an incident is added to Stack Atlas (heyfunwhoa/security-market-map), or when an incident on /incidents shows "No talk track yet." The output is a DRAFT entry in `data/security-intelligence/sales-notes.json`. Kristen reviews and approves it; never mark it reviewed yourself.

## 1. Find what's missing
- Compare `incidents.seed.json` with `sales-notes.json` by `incidentId`. The incidents with no note are the work list.
- Read each incident's `sourceIds` and look up the URLs in `sources.seed.json`. Use only the incident's own sources.

## 2. Read the source
- Open each source in full (WebFetch). If a site blocks fetching, find the same text elsewhere (for example the same press release on another wire) and note that in the PR.
- Write down: what happened, how they got in (or that it isn't stated), what was exposed, what the publisher says is NOT known or NOT confirmed.

## 3. Write the entry
Fields, in this order:
- `headline`: one sentence, under about 20 words, what happened in plain words. Use the publisher's own numbers only.
- `discoveryQuestion`: one question a seller can ask a buyer, about their own environment. Starts with Who/What/Which/Do/Are/If.
- `avoid`: what not to say, usually a claim the source does not support ("Don't say X. They haven't said.").
- `sellerCaveat`: the one limit the buyer should hear (unknown root cause, medium confidence, counts not published).
- `roleNotes`: 1 to 2 notes, roleId from `appsec`, `platform`, `ciso`, `cloud-sec`. One sentence each, a fact from the source that matters to that seat.
- `basedOnSourceIds`: the incident's own source IDs only.
- `status: "draft"`, `draftedOn: <today>`, `draftedBy: "agent-draft"`, `reviewedBy: null`, `reviewedOn: null`.

Writing rules (Kristen's voice): short sentences, plain words, contractions fine. No em dashes, no emoji, no "leverage/unlock/seamless/robust/delve". Don't open by characterizing the reader. Never call a vendor's claim proven; never fill gaps with guesses.

## 4. Add it without reformatting
- Append new entries before the closing `]` of `sales-notes.json`, 2-space indented, so the diff is additions only. Don't run prettier on the file. Check `git diff` shows 0 removed lines.

## 5. Check and hand off
- Run `npm test`, `npm run test:research-integrity`, `npx tsc --noEmit`, `npm run lint`. Run `npm run export:feed` (drafts don't enter the reviewed export; expect no diff).
- Open a draft PR, list each incident with its source and any fetch limitation, then mark it ready. Don't merge without Kristen's approval.
- Tell Kristen in two or three plain lines: how many drafts, the PR number, anything unverified.