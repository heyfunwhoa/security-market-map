# Agent observability, IAST and shadow AI discovery batch, December 2026

**Status:** Candidate research for editorial review. **Sources checked:** 2026-12-09. **Human review:** Pending.

## Why

Three categories had no product records: agent observability, interactive application testing (IAST) and shadow AI discovery. This batch also adds the LLMOps names SACR lists that were deliberately left out of `sacr-remaining-batch-2026-12.md`. They belong in agent observability, so the two jobs are done together.

## Placement

| Category            | Records                                                                          | Notes                                                                        |
| ------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Agent observability | Arize (AX and Phoenix), Braintrust, HoneyHive, Weights & Biases (Weave), Fiddler | New vendors                                                                  |
| IAST                | Contrast Assess, Black Duck Seeker                                               | New products under the existing `contrast-security` and `black-duck` vendors |
| Shadow AI discovery | Nudge Security                                                                   | New vendor                                                                   |

Agent observability and shadow AI discovery are still proposed categories pending taxonomy review. The AI gateway products added earlier sit in a proposed category in the same way.

Observability tools explain what an agent did after the fact. Several of these vendors also sell guardrails (Fiddler's inline enforcement, Weave Guardrails). That shows up as an adjacent AI application security category, not as runtime enforcement.

## Ownership

- **Weights & Biases:** CoreWeave completed the acquisition on 5 May 2025 (CoreWeave's release). Added as deal `coreweave-wandb`; no price is recorded.
- **Fiddler:** CrowdStrike announced its intent to acquire on 3 Nov 2026 (existing deal `crowdstrike-fiddler`, now linked to the new `fiddler` vendor). Close isn't recorded.

## Test change

`lib/research-coverage.test.ts` used a real empty category to check the "Not yet researched" label. After this batch, every category has at least one product or claim, so the test now passes an empty count directly.

## Not adopted

Customer quotes, usage and download counts, benchmark and latency figures, analyst mentions and survey statistics.

## Unknowns

- Pricing and deployment details for most of these records.
- Whether the observability vendors feed security tools (a SIEM) or only engineering workflows.
- How Nudge discovers usage (email, browser extension, IdP), and what that misses.
