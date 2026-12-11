# Identity platform claim backfill (Dec 2026)

Fills capability cells for widely deployed identity, PAM, secrets and certificate products that had no claims, so stack atlas's identity slice can support call prep. Every claim was matched on the full cited page on 7 Dec 2026.

## Research review record

- Topic / buyer decision: Which established identity and secrets platforms can a seller describe from a sourced page, not a category label.
- Owner: Kristen Aing
- Reviewer / review date / decision: Kristen Aing / pending / pending
- Changed vendor / product / claim IDs:
  - New claims: `claim-okta-workforce-sso-protocols`, `claim-okta-iga-certification`, `claim-delinea-session-recording`, `claim-doppler-dynamic-secrets`, `claim-keyfactor-command-lifecycle`
  - New sources: `src-okta-sso-options`, `src-okta-access-certifications`, `src-delinea-session-recording`, `src-doppler-dynamic-secrets`, `src-keyfactor-command`
  - Updated records: `okta-iga`, `delinea-secret-server`, `keyfactor` (positioning; Keyfactor open question)
- Primary / adjacent categories and rationale: no category changes. Claims attach to existing capabilities (`cap-sso`, `cap-certification`, `cap-session-control`, `cap-dynamic-secrets`, `cap-pki`).
- Original source URLs / source IDs / publisher:
  - Okta Help, Configure Single Sign-On options: https://help.okta.com/en-us/content/topics/apps/apps_overview_of_managing_apps_and_sso.htm
  - Okta Help, Access Certifications: https://help.okta.com/en-us/content/topics/identity-governance/access-certification/iga-access-cert.htm
  - Delinea Secret Server docs (12.3.x), Session Recording Overview: https://docs.delinea.com/online-help/secret-server/session-recording/index.htm
  - Doppler docs, Dynamic Secrets: https://docs.doppler.com/docs/dynamic-secrets
  - Keyfactor, Keyfactor Command: https://www.keyfactor.com/products/command/
- Source type / evidence status: official docs for Okta, Delinea and Doppler; vendor marketing for Keyfactor. All claims are `vendor_published`, confidence medium. None are independently tested.
- Published date (Unknown allowed) / observed date / last checked date: published Unknown; observed and last checked 7 Dec 2026.
- Next review date / reason for cadence: 7 Mar 2027.
- Rights / usage constraints: short paraphrases of vendor pages only.
- Unknowns / conflicting evidence:
  - Okta SSO: Secure Web Authentication is credential replay, not federation, and does not stop direct sign-in. Which apps support which method was not checked.
  - Okta IGA: service account, AI agent and unmanaged account reviews depend on add-ons or Early Access.
  - Delinea: session recording is licensed; manually used proxy credentials and tabbed SSH clients have stated recording gaps.
  - Doppler: dynamic secrets are Enterprise plan only; supported integrations beyond AWS IAM not checked.
  - Keyfactor: edition coverage and supported CAs not checked.
- Parent / product / historical names: not applicable.
- Acquisition, rename or discontinuation status: none found on the cited pages.
- Duplicate and alias search result: no existing claim covered these product and capability pairs.
- Not done: Saviynt Enterprise Identity Cloud. Its documentation portal is not public, and no public product page described certification specifically enough for a claim. Left Unknown.
- Consumer disposition: map: update. Index and other consumers: no change.

## Placement

Vendor and product evidence inside existing workforce identity, IGA, PAM, secrets management and NHI categories. Reused IDs only; no navigation change.

## Acceptance evidence

| Criterion | Pass / fail / not run | Evidence |
| --- | --- | --- |
| Source and classification review | Pass (author) | Each cited page loaded in full on 7 Dec 2026 and wording matched |
| No confidential data | Pass | Public vendor pages only |
| Catalog and research integrity checks | Pass | `npm run test:research-integrity` |
| Typecheck / lint / build | Run in pre-push hook; build not run | |
| Unit tests | Pass | `vitest run lib`: 1,067 of 1,067 |
| Human review | Not run | |
| Merge commit | Not run | |
| Published pages and citations verified | Not run | |

Correction / rollback plan: revert this commit. No IDs were renamed or removed.
