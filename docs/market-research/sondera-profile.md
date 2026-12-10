# Sondera

**Status:** Candidate research; editorial review pending. **Owner:** Stack Atlas maintainer. **Observed and checked:** 2026-12-09. **Next review:** 2027-01-15 or before publication/evaluation. Proposed vendor ID: `sondera`; products `sondera-harness`, `sondera-coding-agent-hooks`. No direct-competitor edges proposed.

## Buyer question and placement

Can we apply rules to an AI agent's attempted tool action before it runs, and retain enough context to understand why a decision occurred? Begin at [agentic runtime](https://stack.kristenaing.com/categories/agentic-runtime). For developer machines, also explore [AI coding assistant security](https://stack.kristenaing.com/categories/ai-coding-assistant-security). Related governance or identity tools may operate at other points, but category adjacency is not proof of identity issuance, secret rotation or feature parity.

Likely stakeholders (editorial hypotheses): AI platform and AppSec, with identity security and endpoint engineering as deployment requires. Budget and purchasing authority vary by organization.

## Company and documented offerings

Sondera publishes technical documentation for its Python harness and a separate coding-agent hooks repository. Distinguish those documented open-source surfaces from the centrally managed commercial platform. Funding, headcount, customer outcomes, pricing and enterprise support terms are Unknown.

| Offering | Documented action / output | Boundary |
| --- | --- | --- |
| Harness | Cedar evaluates contextual policies around an agent's execution loop and yields a decision and reasons [S1–S3]. | Requires integration at the relevant event path. Local harness does not persist trajectories; commercial remote platform terms unknown. |
| Coding Agent Hooks | Hook adapters send events for policy and signature evaluation; adapter matrix specifies available block/ask/steer/redact/observe behavior [S4]. | Different adapters have different event coverage. Optional LLM classifiers are probabilistic. Fail-closed behavior is documented, not independently tested. |

## Evaluation questions

1. Trace a permitted and denied tool call from the actual supported adapter to the decision and observable result. Confirm that the action did not execute after a deny.
2. Test an uncovered adapter/event, an unavailable harness, and a configuration change in a disposable environment. Observe exact failure handling, latency and audit trail.
3. Confirm who manages policies, which inputs and logs persist, and what runs locally versus in a remote service.
4. Distinguish deterministic policy evaluation from probabilistic classifiers; test the configured behavior rather than treating one as proof of the other.

A secrets scanner can identify already-exposed credentials; a runtime policy gate can constrain an agent action in its configured path. These may complement each other in a credential-exposure scenario; no integration, secret detection coverage, revocation or direct substitution is established.

## Original sources

All four pages loaded 2026-12-09; publication dates unknown. Statements are paraphrased publisher documentation, not independent lab results.

- S1 [Harness documentation](https://docs.sondera.ai/) — `src-sondera-harness-docs`; local/remote, middleware and persistence limitation.
- S2 [Policies](https://docs.sondera.ai/concepts/policies/) — `src-sondera-policy-docs`; decision semantics.
- S3 [Stages](https://docs.sondera.ai/concepts/stages/) — `src-sondera-stage-docs`; six interception stages.
- S4 [Coding Agent Hooks](https://github.com/sondera-ai/sondera-coding-agent-hooks) — `src-sondera-coding-hooks`; adapter matrix, signature evaluation, optional classifiers and fail-closed description. MIT license listed; no source code copied into this profile.

The main marketing homepage returned a JavaScript shell in the web reader; no claims depend on it. Verify exact versions and product packaging before a procurement decision.

## Review and release

Default-branch catalog/alias search for Sondera and PR/issue search returned no matching entry. Candidate IDs and source records are proposed in the existing agent-security catalog module; no new taxonomy or source registry. After human review, the existing landscape can expose the vendor and product evidence via its ordinary routes. No specialist scanner data or private career material is transferred. Local typecheck, lint, test, build and browser evidence are pending; this proposal is not merged or deployed.
