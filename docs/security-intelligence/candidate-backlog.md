# Incident candidate backlog

**Snapshot:** 2026-12-05, branch `intake/2026-12-03-late-november` (stacked on #364, #363, #362 and #316). This page is a status view only. The batch files in [`data/security-intelligence/candidates/`](../../data/security-intelligence/candidates/) and the dated review records stay authoritative. Nothing here promotes, rejects or changes a candidate.

**Method:** every `incidentId` in a candidate batch that is not in `incidents.seed.json` is listed. Its status comes from the latest review record that names it. "Not reviewed" means no review record mentions the ID.

**Totals:** 8 pending: 3 parked, 5 held for a primary source, 0 likely duplicates, 0 not reviewed. Counts assume #316, #362, #363, #364 and #339 are merged.

## Held: needs a primary source (5)

| Incident ID                                                   | Last decision                                                                                                                                     |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `incident:rackspace-spot-leaked-credentials-2026`             | [2026-12-05](review-2026-12-05.md): rechecked; customer notice quoted by the press, no Rackspace page found                                       |
| `incident:meta-ai-support-assistant-instagram-takeovers-2026` | [2026-12-05](review-2026-12-05.md): rechecked; Meta's statement given to the press, no Meta page found                                            |
| `incident:nvidia-brev-ssh-keys-2026`                          | [2026-12-05](review-2026-12-05.md): NVIDIA's only statement is a customer email quoted by the press                                               |
| `incident:sap-employee-github-tokens-source-code-2026`        | [2026-12-05](review-2026-12-05.md): SAP confirmed only suspicious GitHub activity, via the press; token and code claims come from unnamed sources |
| `incident:urban-vpn-ai-chat-harvesting-2025`                  | [2026-12-05](review-2026-12-05.md): Koi's original report no longer loads; Urban VPN disputes the core claims                                     |

## Parked (3)

Kept on file, not published. Revisit only if the organization publishes its own account.

| Incident ID                                   | Last decision                                                                                               |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `incident:samsung-chatgpt-code-upload-2023`   | [2026-11-17](review-2026-11-17.md): parked. Secondary source only, no credentials, no confirmed compromise. |
| `incident:nyt-github-token-2024`              | [2026-12-05](review-2026-12-05.md): parked. Root cause comes only from press coverage.                      |
| `incident:internet-archive-gitlab-token-2024` | [2026-12-05](review-2026-12-05.md): parked. Root cause comes only from the attacker via the press.          |

## Suggested order

1. Recheck the five held items for new primary sources. Reject any that still have none 30 days after intake.
2. Review new candidate batches as they arrive.
