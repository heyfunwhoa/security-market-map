# Incident candidate backlog

**Snapshot:** 2026-11-30, `main` at `ad6a212`. This page is a status view only. The batch files in [`data/security-intelligence/candidates/`](../../data/security-intelligence/candidates/) and the dated review records stay authoritative. Nothing here promotes, rejects or changes a candidate.

**Method:** every `incidentId` in a candidate batch that is not in `incidents.seed.json` is listed. Its status comes from the latest review record that names it. "Not reviewed" means no review record mentions the ID.

**Totals:** 22 pending: 1 parked, 7 held for a primary source, 1 likely duplicate, 13 not reviewed.

## Not reviewed yet (13)

These have never appeared in a review record. Start here.

| Batch | Incident ID |
| --- | --- |
| 2026-11-20-ai-platform-secrets | `incident:trigger-dev-env-vars-2026` |
| 2026-11-20-broader-breaches | `incident:iris-plaza-cloud-service-2026` |
| 2026-11-20-oct-nov-sweep | `incident:opencode-console-provider-keys-2026` |
| 2026-11-20-oct-nov-sweep | `incident:warp-vendor-agent-logs-2026` |
| 2026-11-20-oct-nov-sweep | `incident:andromeda-credential-exposure-2026` |
| 2026-11-20-oct-nov-sweep | `incident:wellington-it-credit-unions-2026` |
| 2026-11-20-oct-nov-sweep | `incident:opsshield-cpguard-update-channel-2026` |
| 2026-11-21-november-followups | `incident:near-ai-sglang-rce-2026` |
| 2026-11-21-november-followups | `incident:nvidia-brev-ssh-keys-2026` |
| 2026-11-21-supply-chain-and-campaigns | `incident:south-korea-banks-artex-2026` |
| 2026-11-25-agentic-endpoint-supply-chain | `incident:postmark-mcp-malicious-npm-2025` |
| 2026-11-25-agentic-endpoint-supply-chain | `incident:clawhavoc-clawhub-skills-2026` |
| 2026-11-26-ai-browser-extension-harvesting | `incident:urban-vpn-ai-chat-harvesting-2025` |

## Held: needs a primary source (7)

| Incident ID | Last decision |
| --- | --- |
| `incident:credit-mutuel-arkea-2026` | [2026-11-17](review-2026-11-17.md): hold. The bank's 4 Nov releases still need capturing, and the loss figures disagree. |
| `incident:shai-hulud-second-coming-2025` | [2026-11-17](review-2026-11-17.md): no primary source verified yet |
| `incident:internet-archive-gitlab-token-2024` | [2026-11-17](review-2026-11-17.md): no primary source verified yet |
| `incident:nyt-github-token-2024` | [2026-11-17](review-2026-11-17.md): no primary source verified yet |
| `incident:redhat-cloud-services-npm-miasma-2026` | [2026-11-26](review-2026-11-26.md): still needs a primary source |
| `incident:rackspace-spot-leaked-credentials-2026` | [2026-11-26](review-2026-11-26.md): still needs a primary source |
| `incident:meta-ai-support-assistant-instagram-takeovers-2026` | [2026-11-26](review-2026-11-26.md): still needs a primary source |

## Likely duplicate (1)

| Incident ID | Last decision |
| --- | --- |
| `incident:npm-ethereum-c2-stealer-enterprise-scopes-2026` | [2026-11-26](review-2026-11-26.md): likely the same incident as `incident:keyv-shai-hulud-npm-2026`. Decide: merge as an update or reject. |

## Parked (1)

| Incident ID | Last decision |
| --- | --- |
| `incident:samsung-chatgpt-code-upload-2023` | [2026-11-17](review-2026-11-17.md): parked. Secondary source only, no credentials, no confirmed compromise. |

## Suggested order

1. Review the 13 unreviewed candidates. Most are from Oct–Nov 2026, so primary sources are most likely to still be online.
2. Decide the likely duplicate.
3. Recheck the 7 held items for new primary sources. Reject any that still have none after a set time, such as 30 days from intake.
