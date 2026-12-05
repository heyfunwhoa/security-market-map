# Incident candidate backlog

**Snapshot:** 2026-12-05, branch `data/recheck-held-candidates` (stacked on #362, which is stacked on #316). This page is a status view only. The batch files in [`data/security-intelligence/candidates/`](../../data/security-intelligence/candidates/) and the dated review records stay authoritative. Nothing here promotes, rejects or changes a candidate.

**Method:** every `incidentId` in a candidate batch that is not in `incidents.seed.json` is listed. Its status comes from the latest review record that names it. "Not reviewed" means no review record mentions the ID.

**Totals:** 8 pending: 1 parked, 6 held for a primary source, 1 likely duplicate, 0 not reviewed. Counts assume #316, #362 and the recheck PR are merged.

## Held: needs a primary source (6)

| Incident ID | Last decision |
| --- | --- |
| `incident:nyt-github-token-2024` | [2026-12-05](review-2026-12-05.md): rechecked; the Times' statements were given to the press, no Times page found |
| `incident:internet-archive-gitlab-token-2024` | [2026-12-05](review-2026-12-05.md): rechecked; the token root cause comes only from the attacker via the press |
| `incident:rackspace-spot-leaked-credentials-2026` | [2026-12-05](review-2026-12-05.md): rechecked; customer notice quoted by the press, no Rackspace page found |
| `incident:meta-ai-support-assistant-instagram-takeovers-2026` | [2026-12-05](review-2026-12-05.md): rechecked; Meta's statement given to the press, no Meta page found |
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

1. Decide the likely duplicate.
2. Decide the two 2024 holds (NYT, Internet Archive): reject or park, since a new primary source is unlikely.
3. Recheck the other held items for new primary sources. Reject any that still have none after a set time, such as 30 days from intake.
