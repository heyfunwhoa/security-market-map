# Identity platform claim backfill, batch 3 (Dec 2026)

Adds sourced capability claims for SailPoint, BeyondTrust, CrowdStrike identity and Snyk Secrets, and updates Venafi's ownership status. Every claim was matched on the full cited page on 7 Dec 2026.

## Research review record

- Topic / buyer decision: Which established identity, PAM, ITDR and secrets products can a seller describe from a sourced page.
- Owner: Kristen Aing
- Reviewer / review date / decision: Kristen Aing / pending / pending
- Changed vendor / product / claim IDs:
  - New claims: `claim-sailpoint-certification-campaigns`, `claim-beyondtrust-password-safe-sessions`, `claim-crowdstrike-identity-itdr`, `claim-snyk-secrets-no-validation` (polarity `denies`)
  - New sources: `src-sailpoint-certifications`, `src-beyondtrust-password-safe`, `src-crowdstrike-itdr`, `src-snyk-no-validation`
  - Updated records: `crowdstrike-identity`, `beyondtrust-pam`, `venafi` (positioning; Venafi open question)
- Primary / adjacent categories and rationale: no category changes. Claims attach to `cap-certification`, `cap-session-control`, `cap-itdr` and `cap-secret-verification`.
- Original source URLs / publisher:
  - SailPoint docs, Certifications Overview: https://documentation.sailpoint.com/saas/help/certs/index.html
  - BeyondTrust docs, Welcome to Password Safe: https://docs.beyondtrust.com/bips/docs/welcome-to-password-safe
  - CrowdStrike, ITDR (Falcon Identity Protection): https://www.crowdstrike.com/en-us/platform/next-gen-identity-security/itdr/
  - Snyk blog, 7 Dec 2026: https://snyk.io/blog/secret-validation-credential-leak/
  - Venafi docs redirect, observed: https://docs.venafi.com/ → https://docs.paloaltonetworks.com/trust-protection-foundation/
- Source type / evidence status: official docs for SailPoint and BeyondTrust; vendor marketing for CrowdStrike and the Snyk blog. All `vendor_published`, confidence medium.
- Published date / observed date / last checked date: Snyk 7 Dec 2026, others Unknown; observed and last checked 7 Dec 2026.
- Next review date: 7 Mar 2027. The Snyk position may change sooner; Snyk says it is researching an in-environment live-key signal.
- Rights / usage constraints: short paraphrases of vendor pages only.
- Unknowns / conflicting evidence:
  - SailPoint: next generation certification is in phased availability to select customers.
  - BeyondTrust: the catalog's product record is generic PAM; the claim is specifically Password Safe.
  - CrowdStrike: marketing page; SKU on the order form still to confirm.
  - Snyk: the claim is a "does not do" (`denies`). Snyk's statements about other scanners are not recorded as claims.
- Parent / product / historical names: SailPoint certifications docs are now branded SailPoint Human Fabric (claim is on `sailpoint-human-fabric`). Venafi's self-hosted platform now appears as Trust Protection Foundation on Palo Alto Networks docs.
- Acquisition status: Venafi sits under CyberArk, which Palo Alto Networks completed acquiring on 11 Feb 2026 (existing `src-panw-close`). CyberArk's own Venafi close announcement was not re-checked on a primary page.
- Not done: Okta Customer Identity (no CIAM-specific docs page found; realms docs require Okta Identity Governance) and Wiz secrets (docs not public).
- Consumer disposition: map: update. Index and other consumers: no change.

## Test change for review

`lib/catalog.test.ts` guarded `crowdstrike-identity` / `cap-itdr` as Unknown so it would not be filled from the company name. It is now filled from CrowdStrike's own ITDR page, so the expectation changes to evidenced. Revert this line and drop `claim-crowdstrike-identity-itdr` if a marketing page is not enough.

## Acceptance evidence

| Criterion | Pass / fail / not run | Evidence |
| --- | --- | --- |
| Source and classification review | Pass (author) | Each cited page loaded in full on 7 Dec 2026 |
| No confidential data | Pass | Public vendor pages only |
| Catalog and research integrity checks | Pass | `npm run test:research-integrity` |
| Unit tests | Pass | `vitest run lib`: 1,067 of 1,067 |
| Typecheck / lint | Run in pre-push hook | |
| Build | Not run | |
| Human review | Not run | |

Correction / rollback plan: revert this commit. No IDs were renamed or removed.
