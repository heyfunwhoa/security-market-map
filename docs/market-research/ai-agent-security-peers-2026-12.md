# Bay's peers and the EDR alternative: what was added (2026-12-01)

Research candidates only. Data: `lib/data/ai-agent-security-peers.ts`.

## Why

Bay competes with AI-native agent security platforms and with "we'll wait for our EDR vendor's AI module." Noma and WitnessAI had vendor records but no product records, so they did not appear in the agentic endpoint comparison. The EDR side (CrowdStrike Falcon Guardian, Palo Alto Koi, SentinelOne Prompt Security, Microsoft Defender for Endpoint) was already recorded in `agentic-endpoint.ts`; this batch adds Microsoft's general availability update.

## Added

- **Noma** (`noma-platform`): discovery of agents, MCP servers and skills through existing EDR or MDM; runtime decisions using session, data access, identity and behavior context; enforcement through agent hooks, AI and MCP gateways, an SDK or direct APIs depending on the agent. No GA date or supported-agent matrix published.
- **WitnessAI** (`witnessai-platform`): Agentic Security (Jan 2026) and Agentic Control (Jun 2026): agent and MCP discovery, MCP tool risk scoring, allow lists, real-time network enforcement, one audit log for employees and agents. Enforcement point not specified.
- **Microsoft Defender for Endpoint**: runtime protection for local AI agents generally available on Windows, 17 Nov 2026 (Microsoft marks it with an unexpanded asterisk). Earlier records still describe Preview.

## How to read the comparison

A blank cell means no sourced claim, not "does not do this." Noma's page does not say actions are decided before they run, so Noma has no `cap-agent-preexec-control` claim. WitnessAI's competitor list (Zscaler, Palo Alto via Protect AI, Google Model Garden) is the company's own view.

## Open questions

- Noma: which control point covers which agent, and is any decision made before the action executes?
- WitnessAI: network proxy, endpoint agent or gateway? Does it see local coding agents that do not route through the network path?
- Microsoft: what does the GA asterisk cover, macOS runtime status, and which license includes it?

## Test change

`lib/knowledge/k4.test.ts` hard-coded `catalog@2026-12-01` as the "newer" catalog revision. This batch moves the catalog date to 2026-12-01, so that value is no longer newer. The test now uses `catalog@2099-01-01`. `docs/market-research/security-titles-and-pains.md` was regenerated with `npm run docs:personas` (date line only).


## December 3 profile review

**Buyer decision.** Let a workforce or hosted agent finish an approved task while enforcing the team's policy on the next action. Start from the [agentic endpoint use case](../../lib/data/agentic-endpoint-comparison.ts), choose the runtime, identify where a decision can be enforced, then inspect the resulting evidence. A vendor can address one part of that workflow and leave another integration to the buyer.

| Product profile in Stack Atlas | Situation to evaluate | Evidence to collect |
| --- | --- | --- |
| `/products/geordie-platform` | Keep an unattended task running through an approved connector | Connector selected, completion result and mandatory approval boundary |
| `/products/neo-platform` | Restrict a personal AI account or risky endpoint action while allowing normal work | Account context, Node decision and the scope of the hosted integration |
| `/products/noma-platform` | Carry a policy from a managed laptop into a hosted session | Identity, policy and enforcing hook, gateway or API at each step |
| `/products/zenity-platform` | Evaluate a particular Microsoft Copilot product | Distinguish inline prevention, limited prevention and telemetry for that integration |
| `/products/crowdstrike-falcon-guardian` | Extend an existing Falcon deployment | Sensor and gateway prerequisites, covered actions and OS-specific release status |
| `/products/palo-alto-koi` | Govern agent use on developer machines using Cortex AES | Standalone or integrated entitlement and what remains in scope off-device |
| `/products/sentinelone-prompt-security` | Govern workforce prompts and selected AWS AgentCore actions | SentinelOne detection, AWS decision and separate entitlement for Singularity ADR |

The [Bay product profile](../../lib/product-fit.ts) links these approaches in context. Each product has its own company link, dated sources, limitations and pilot questions. The existing Koi route retains its identity after the Cortex rename. These are editorial comparisons of published capabilities. Actual shortlists, purchase outcomes and comparative performance remain unknown.

**Review record.** Security Market Map maintainer owns editorial review. Sources checked December 3, 2026. Recheck January 3, 2027 or when agent coverage, product availability or the proposed F5–Zenity transaction changes. Source descriptions are paraphrases of public vendor material. No customer evaluation or independent product benchmark was performed.
