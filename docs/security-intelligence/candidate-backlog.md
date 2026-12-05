# Incident candidate backlog

**Snapshot:** 2026-12-05, branch `data/promote-seven-candidates` (stacked on PR #316). Counts assume #316 and this PR are merged. This page is a status view only. The batch files in [`data/security-intelligence/candidates/`](../../data/security-intelligence/candidates/) and the dated review records stay authoritative. Nothing here promotes, rejects or changes a candidate.

**Method:** every `incidentId` in a candidate batch that is not in `incidents.seed.json` is listed. Its status comes from the latest review record that names it. "Not reviewed" means no review record mentions the ID.

**Totals:** 12 pending: 1 parked, 9 held for a primary source, 1 likely duplicate, 1 not reviewed.

## Not reviewed yet (1)

This has never appeared in a review record. Start here.

| Batch | Incident ID |
| --- | --- |
| 2026-12-03-autonomous-ai-credential-hunting | `incident:perplexity-autonomous-ai-credential-hunt-2026` |

## Held: needs a primary source (9)

| Incident ID | Last decision |
| --- | --- |
| `incident:credit-mutuel-arkea-2026` | [2026-11-17](review-2026-11-17.md): hold. The bank's 4 Nov releases still need capturing, and the loss figures disagree. |
| `incident:shai-hulud-second-coming-2025` | [2026-11-17](review-2026-11-17.md): no primary source verified yet |
| `incident:internet-archive-gitlab-token-2024` | [2026-11-17](review-2026-11-17.md): no primary source verified yet |
| `incident:nyt-github-token-2024` | [2026-11-17](review-2026-11-17.md): no primary source verified yet |
| `incident:redhat-cloud-services-npm-miasma-2026` | [2026-11-26](review-2026-11-26.md): still needs a primary source |
| `incident:rackspace-spot-leaked-credentials-2026` | [2026-11-26](review-2026-11-26.md): still needs a primary source |
| `incident:meta-ai-support-assistant-instagram-takeovers-2026` | [2026-11-26](review-2026-11-26.md): still needs a primary source |
| `incident:nvidia-brev-ssh-keys-2026` | [2026-12-05](review-2026-12-05.md): NVIDIA's only statement is a customer email quoted by the press |
| `incident:urban-vpn-ai-chat-harvesting-2025` | [2026-12-05](review-2026-12-05.md): Koi's original report no longer loads; Urban VPN disputes the core claims |

## Likely duplicate (1)

| Incident ID | Last decision |
| --- | --- |
| `incident:npm-ethereum-c2-stealer-enterprise-scopes-2026` | [2026-11-26](review-2026-11-26.md): likely the same incident as `incident:keyv-shai-hulud-npm-2026`. Decide: merge as an update or reject. |

## Parked (1)

| Incident ID | Last decision |
| --- | --- |
| `incident:samsung-chatgpt-code-upload-2023` | [2026-11-17](review-2026-11-17.md): parked. Secondary source only, no credentials, no confirmed compromise. |

## Suggested order

1. Review the unreviewed candidate.
2. Decide the likely duplicate.
3. Recheck the 9 held items for new primary sources. Reject any that still have none after a set time, such as 30 days from intake.
