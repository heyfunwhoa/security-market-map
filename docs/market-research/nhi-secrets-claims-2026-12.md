# NHI and secrets claim backfill (Dec 2026)

Fills capability cells for NHI and secrets vendors that had zero or one claim, so stack atlas's identity, NHI and secrets slice can support call prep. Every claim was matched on the full cited page on 7 Dec 2026.

## Research review record

- Topic / buyer decision: Which NHI, workload identity and secrets vendors can a seller describe from a sourced page, not a category label.
- Owner: Kristen Aing
- Reviewer / review date / decision: Kristen Aing / pending / pending
- Changed vendor / product / claim IDs:
  - New claims: `claim-akeyless-dynamic-secrets`, `claim-aembit-credential-providers`, `claim-aembit-cloud-federation`, `claim-keycard-issuance-policy`, `claim-clutch-lifecycle`, `claim-corsha-machine-lifecycle`
  - New sources: `src-akeyless-dynamic-secrets`, `src-aembit-credential-providers`, `src-keycard-act-as-user`, `src-clutch-lifecycle`, `src-corsha-machine-identities`, `src-checkpoint-cyata-acquisition`
  - Updated vendor records: `aembit`, `corsha`, `keycard`, `cyata` (positioning and open questions)
- Primary / adjacent categories and rationale: no category changes. Claims attach to existing capabilities (`cap-dynamic-secrets`, `cap-wim-credential-brokering`, `cap-workload-federation`, `cap-agent-decision`, `cap-nhi-lifecycle`).
- Original source URLs / source IDs / publisher:
  - Akeyless docs, Dynamic Secrets: https://docs.akeyless.io/docs/how-to-create-dynamic-secret
  - Aembit docs, About Credential Providers: https://docs.aembit.io/get-started/concepts/credential-providers/
  - Keycard docs, Act as the user who asked: https://docs.keycard.ai/use-cases/act-as-the-requesting-user/
  - Clutch, Lifecycle Management: https://www.clutch.security/nhi/lifecycle-management
  - Corsha docs v1.26.0, Managing Machine Identities: https://docs.corsha.com/v1.26.0/guide/getting-started/managing-machine-identities/
  - Check Point blog, 12 Feb 2026: https://blog.checkpoint.com/innovation/securing-your-ai-transformation-how-check-point-is-helping-security-teams-keep-control-in-an-ai-first-world/
- Source type / evidence status: official docs for Akeyless, Aembit, Keycard and Corsha; vendor marketing for Clutch; vendor press post for Check Point. All claims are `vendor_published`, confidence medium. None are independently tested.
- Published date (Unknown allowed) / observed date / last checked date: published Unknown except the Check Point post (12 Feb 2026); observed and last checked 7 Dec 2026.
- Next review date / reason for cadence: 7 Mar 2027, or sooner if Check Point announces the Cyata close or a product name.
- Rights / usage constraints: short paraphrases of vendor pages only; no excerpts beyond one sentence.
- Unknowns / conflicting evidence:
  - Clutch: the page does not say which systems it can decommission in, or whether decommissioning is automatic.
  - Aembit: local Credential Providers still store a static secret, held by Aembit rather than the workload.
  - Keycard: revoking access stops new issuance but does not cancel credentials already issued.
  - Akeyless: edition limits and TTL defaults not checked.
  - Corsha: machine discovery page not checked.
- Parent / product / historical names: Cyata, now redirecting to Check Point.
- Acquisition, rename or discontinuation status / effective date / original evidence: Check Point's 12 Feb 2026 post says it "is acquiring" Cyata. As of 7 Dec 2026, cyata.ai redirects to https://www.checkpoint.com/ai-security/. No close date was found on a primary page, so no deal event is added. Replaces the earlier note that relied on SACR.
- Duplicate and alias search result: searched `lib/data` for each vendor ID and source URL; no existing claim covered these cells.
- Consumer disposition: map: update. Index and other consumers: no change.

## Test changes for review

`lib/catalog.test.ts` locked two NHI cells as Unknown. The new sources fill them, so the expectations change:

- `clutch` / `cap-nhi-lifecycle`: unknown → evidenced (`claim-clutch-lifecycle`)
- `aembit` / `cap-workload-federation`: unknown → evidenced (`claim-aembit-cloud-federation`)

Please confirm these two before merging. If the Clutch marketing page is not enough for a lifecycle cell, drop `claim-clutch-lifecycle` and revert that expectation.

## Acceptance evidence

| Criterion | Pass / fail / not run | Evidence |
| --- | --- | --- |
| Source and classification review | Pass (author) | Each cited page loaded in full on 7 Dec 2026 and wording matched |
| No confidential data | Pass | Public vendor pages only |
| Catalog and research integrity checks | Pass | `npm run test:research-integrity`: 7 of 7 |
| Typecheck / lint / build | Typecheck and lint pass; build not run | `npm run typecheck`; eslint on changed files |
| Unit tests | Pass | `vitest run lib`: 1,065 of 1,065 |
| Human review | Not run | |
| Merge commit | Not run | |
| Published pages and citations verified | Not run | |

Correction / rollback plan: revert this commit. No IDs were renamed or removed.
