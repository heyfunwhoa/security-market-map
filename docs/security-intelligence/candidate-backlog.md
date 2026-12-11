# Incident candidate backlog

**Snapshot:** 2026-12-06, branch `promote/2026-12-06`. This page is a status view only. The batch files in [`data/security-intelligence/candidates/`](../../data/security-intelligence/candidates/) and the dated review records stay authoritative. Nothing here promotes, rejects or changes a candidate.

**Method:** every `incidentId` in a candidate batch that is not in `incidents.seed.json` is listed. Its status comes from the latest review record that names it. "Not reviewed" means no review record mentions the ID.

**Totals:** 20 pending: 3 parked, 10 held for a primary source, 0 likely duplicates, 7 not reviewed.

## Not reviewed yet (7)

| Incident ID                                                | Batch                                                                                                                                                                 |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `incident:sysdig-llmjacking-stolen-cloud-credentials-2024` | [2026-12-05-cloud-keys-and-mobile-apps](../../data/security-intelligence/candidates/2026-12-05-cloud-keys-and-mobile-apps.json) (added after the 2026-12-06 snapshot) |
| `incident:amazon-q-vscode-extension-malicious-code-2025`   | [2026-12-10-agent-story-evidence](../../data/security-intelligence/candidates/2026-12-10-agent-story-evidence.json)                                                   |
| `incident:hugging-face-spaces-secrets-access-2024`         | [2026-12-10-agent-story-evidence](../../data/security-intelligence/candidates/2026-12-10-agent-story-evidence.json)                                                   |
| `incident:replit-agent-deleted-saastr-database-2025`       | [2026-12-10-agent-story-evidence](../../data/security-intelligence/candidates/2026-12-10-agent-story-evidence.json) (primary source needed)                           |
| `incident:sysdig-scarleteel-terraform-state-aws-2023`      | [2026-12-11-state-files-and-backups](../../data/security-intelligence/candidates/2026-12-11-state-files-and-backups.json)                                             |
| `incident:ey-sql-server-backup-exposed-azure-2025`         | [2026-12-11-state-files-and-backups](../../data/security-intelligence/candidates/2026-12-11-state-files-and-backups.json)                                             |
| `incident:apisec-elasticsearch-exposed-credentials-2025`   | [2026-12-11-state-files-and-backups](../../data/security-intelligence/candidates/2026-12-11-state-files-and-backups.json)                                             |

## Held: needs a primary source (10)

| Incident ID                                                    | Last decision                                                                                                                                     |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `incident:rackspace-spot-leaked-credentials-2026`              | [2026-12-05](review-2026-12-05.md): rechecked; customer notice quoted by the press, no Rackspace page found                                       |
| `incident:meta-ai-support-assistant-instagram-takeovers-2026`  | [2026-12-05](review-2026-12-05.md): rechecked; Meta's statement given to the press, no Meta page found                                            |
| `incident:nvidia-brev-ssh-keys-2026`                           | [2026-12-05](review-2026-12-05.md): NVIDIA's only statement is a customer email quoted by the press                                               |
| `incident:sap-employee-github-tokens-source-code-2026`         | [2026-12-05](review-2026-12-05.md): SAP confirmed only suspicious GitHub activity, via the press; token and code claims come from unnamed sources |
| `incident:urban-vpn-ai-chat-harvesting-2025`                   | [2026-12-05](review-2026-12-05.md): Koi's original report no longer loads; Urban VPN disputes the core claims                                     |
| `incident:azure-apim-classic-secrets-exploitation-2026`        | [2026-12-06](review-2026-12-06.md): CISA confirms exploitation only; load the KEV entry or a victim statement for the secrets claim               |
| `incident:radware-cloud-waf-api-customer-keys-2026`            | [2026-12-06](review-2026-12-06.md): no Radware statement found; details come from a leaked report via the press                                   |
| `incident:microsoft-entra-connect-health-tenant-metadata-2026` | [2026-12-06](review-2026-12-06.md): Microsoft's notice went only to tenants; no public page found                                                 |
| `incident:college-board-account-financial-aid-2026`            | [2026-12-06](review-2026-12-06.md): statements only via the press                                                                                 |
| `incident:bazaarvoice-review-platform-retailer-data-2026`      | [2026-12-06](review-2026-12-06.md): neither company's notice loaded                                                                               |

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
