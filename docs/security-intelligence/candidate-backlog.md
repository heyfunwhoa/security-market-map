# Incident candidate backlog

**Snapshot:** 2026-12-04, `main` at `467ad68` plus the 2026-12-04 promotion PR. This page is a status view only. The batch files in [`data/security-intelligence/candidates/`](../../data/security-intelligence/candidates/) and the dated review records stay authoritative. Nothing here promotes, rejects or changes a candidate.

**Method:** every `incidentId` in a candidate batch that is not in `incidents.seed.json` is listed. Its status comes from the latest review record that names it.

**Totals:** 14 pending: 4 promoted in open PR #316, 9 held for a primary source, 1 likely duplicate, 1 parked. None are unreviewed.

## Promoted in open PR #316 (4)

`incident:andromeda-credential-exposure-2026`, `incident:trigger-dev-env-vars-2026`, `incident:opsshield-cpguard-update-channel-2026`, `incident:near-ai-sglang-rce-2026` ([review 2026-11-30](review-2026-11-30.md)). They leave this list when #316 merges.

## Held: needs a primary source (9)

| Incident ID | Last decision |
| --- | --- |
| `incident:opencode-console-provider-keys-2026` | [2026-12-04](review-2026-12-04.md): statement only on X and in a user email |
| `incident:warp-vendor-agent-logs-2026` | [2026-12-04](review-2026-12-04.md): statement only on X |
| `incident:meta-ai-support-assistant-instagram-takeovers-2026` | [2026-12-04](review-2026-12-04.md): statement only on X |
| `incident:nvidia-brev-ssh-keys-2026` | [2026-12-04](review-2026-12-04.md): customer notice only, quoted by press |
| `incident:rackspace-spot-leaked-credentials-2026` | [2026-12-04](review-2026-12-04.md): customer notice only; press reports Spot is being wound down (unchecked) |
| `incident:wellington-it-credit-unions-2026` | [2026-12-04](review-2026-12-04.md): letters to credit unions only, quoted by press |
| `incident:internet-archive-gitlab-token-2024` | [2026-12-04](review-2026-12-04.md): statements known only through press |
| `incident:nyt-github-token-2024` | [2026-12-04](review-2026-12-04.md): statements known only through press |
| `incident:urban-vpn-ai-chat-harvesting-2025` | [2026-12-04](review-2026-12-04.md): Koi's original post redirects; no republication found |

## Likely duplicate (1)

| Incident ID | Last decision |
| --- | --- |
| `incident:npm-ethereum-c2-stealer-enterprise-scopes-2026` | [2026-12-04](review-2026-12-04.md): Netskope (read in full) confirms the same payload as the keyv family. Decide: add to `incident:keyv-shai-hulud-npm-2026` as a source, or reject. |

## Parked (1)

| Incident ID | Last decision |
| --- | --- |
| `incident:samsung-chatgpt-code-upload-2023` | [2026-12-04](review-2026-12-04.md): suggested drop. Secondary source only, no credentials, no confirmed compromise. |

## Suggested order

1. Decide the likely duplicate.
2. Recheck the 9 held items for new primary sources. Reject any that still have none after a set time, such as 30 days from intake.
