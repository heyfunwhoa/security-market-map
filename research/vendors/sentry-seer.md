# Sentry Seer

**Buyer question.** When a new checkout error reaches production, can the developer move from the failing request to a proposed fix they can review?

**Where it fits.** Sentry is the vendor. Seer is its debugging agent. The application team starts from an issue collected by Sentry. With a connected repository, Seer can use issue context and code to investigate the cause and draft a fix pull request. The engineering team owns the decision to ship it. [Seer product overview](https://sentry.io/product/seer/) · [Seer documentation, Autofix and setup](https://docs.sentry.io/product/ai-in-sentry/seer/)

**A fix PR and a PR review are different workflows.** Autofix can open a pull request in response to an issue. AI Code Review inspected a proposed change before merge. On December 6, 2026, Sentry's documentation listed Code Review for removal on **December 8, 2026**. Sentry says to retain the GitHub or GitLab integration for Autofix. Treat pre-merge review as a retiring capability and check the effective status after the change. [Sentry Help Center, Code Review deprecation](https://www.sentry.help/en/articles/18300945-seer-pricing-changes-code-review-deprecation-december-8-2026)

**When it overlaps.** A team evaluating Hud and Seer for a production regression can compare the evidence each supplies for a root cause and the proposed fix. Hud also documents a separate pre-merge decision using production context and rollout monitoring with its sensor. Those are separate evaluation criteria. [Hud, how it works](https://docs.hud.io/docs/what-you-can-do-with-hud) · [Sentry, Seer Autofix](https://docs.sentry.io/product/ai-in-sentry/seer/)

**Pilot question.** Reuse a resolved issue whose fix is known. What could Seer infer from the captured event, what evidence connects it to the affected code, and does the proposed patch pass the team's regression test? Record any missing repository access or telemetry.

**Evidence.** Primary Sentry product, documentation and support pages, observed and last checked 2026-12-06. Original publication dates unknown. The retirement date is vendor-announced. Recheck December 8. Patch correctness and tenant-specific coverage remain open. [Research status and related profiles](../../docs/market-research/competitive-intelligence-playbook.md#production-reliability-profiles)
