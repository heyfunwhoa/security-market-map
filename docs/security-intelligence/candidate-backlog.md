# Incident candidate backlog

**Snapshot:** 2026-12-06, branch `intake/2026-12-06`. This page is a status view only. The batch files in [`data/security-intelligence/candidates/`](../../data/security-intelligence/candidates/) and the dated review records stay authoritative. Nothing here promotes, rejects or changes a candidate.

**Method:** every `incidentId` in a candidate batch that is not in `incidents.seed.json` is listed. Its status comes from the latest review record that names it. "Not reviewed" means no review record mentions the ID.

**Totals:** 22 pending: 3 parked, 5 held for a primary source, 0 likely duplicates, 14 not reviewed.

## Not reviewed yet (14)

From the first intake run under the [intake runbook](intake-runbook.md).

| Batch | Incident ID | Primary source loaded? |
| --- | --- | --- |
| 2026-12-06-intake | `incident:openrouter-inference-provider-prompt-leaks-2026` | Yes (OpenRouter) |
| 2026-12-06-intake | `incident:cyberstrikeai-isp-linux-intrusion-2026` | Yes (Microsoft) |
| 2026-12-06-intake | `incident:trojanpony-fake-agent-skills-2026` | Yes (AIR Security) |
| 2026-12-06-intake | `incident:ai-agents-payment-processor-card-theft-2026` | Yes (SOCRadar) |
| 2026-12-06-intake | `incident:azure-apim-classic-secrets-exploitation-2026` | Yes (CISA, Microsoft) |
| 2026-12-06-intake | `incident:radware-cloud-waf-api-customer-keys-2026` | No: no Radware statement found |
| 2026-12-06-intake | `incident:doordash-ai-tools-user-data-2026` | Yes (DoorDash) |
| 2026-12-06-intake | `incident:cleverbridge-payment-card-data-2026` | Yes (Cleverbridge) |
| 2026-12-06-intake | `incident:softwareok-tampered-installers-2026` | Yes (Microsoft) |
| 2026-12-06-intake | `incident:m365-device-code-phishing-rogue-devices-2026` | Yes (Huntress) |
| 2026-12-06-intake | `incident:lifestance-vendor-data-access-2026` | Yes (LifeStance press release) |
| 2026-12-06-intake | `incident:microsoft-entra-connect-health-tenant-metadata-2026` | No: notice sent only to tenants |
| 2026-12-06-intake | `incident:college-board-account-financial-aid-2026` | No: statements only via press |
| 2026-12-06-intake | `incident:bazaarvoice-review-platform-retailer-data-2026` | No: neither company notice loaded |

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
