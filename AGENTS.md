<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


## Shared standards and agent workflow

For tasks affecting requirements, architecture, security, data integrity, CI, releases or AI implementation, **first read this repo's** [shared-standards adoption notes](docs/engineering-standards.md) **alongside** its product-specific requirements and tests. Consult the current [Technical Docs engineering baseline](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/engineering/baseline-v1.md), [agent execution contract](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/ai/agent-harness/execution-contract.md), and [model-selection policy](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/ai/agent-harness/model-selection.md) as relevant.

Use links rather than copying shared rules. Preserve this repo's Next.js guidance, local security and data boundaries, and authoritative PRD. Treat policy adoption and actual CI/security enforcement as separate claims. If the private Technical Docs repo is inaccessible to the agent, report that limitation rather than guessing. Check for existing issues/PRs, provide acceptance-criteria-to-test evidence, and stop before merging or deploying without human approval.

## UI and motion bank

Before UI, layout or animation work, read [local UI bank adoption](docs/ui-bank-adoption.md) and the linked workbench patterns. Inspect existing local components first, record reuse/adapt/new decisions, and preserve this app's tokens, privacy and domain rules. Record responsive, keyboard/focus, reduced-motion and state verification in the PR. Candidate or demo availability is not evidence of shipped adoption. Report inaccessible references rather than claiming compliance.

## Competitive research and cross-project handoff

For vendor, category, competitor or cybersecurity market changes, read the [Competitive Intelligence Playbook](docs/market-research/competitive-intelligence-playbook.md) and [Contributing research](CONTRIBUTING.md), plus the accepted shared [Research Evidence Boundary ADR](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/architecture/ADR-001-research-evidence-boundary.md). If the private Technical Docs reference is not available, follow this repo's existing claim/provenance rules and explicitly report the unavailable instruction rather than guessing.

Search the current `lib/data` catalog and existing PRs first. Separate candidate research notes from **reviewed, published typed claims**. Never infer a direct competitor from similar category labels, or fill feature parity from marketing impressions. Preserve vendor-reported status, original source URLs, observed/published/reviewed dates, rights constraints, disagreement and Unknown. Routing to Job Interview Command Center, sales accounts or revenue scenarios is **proposed consumer work** requiring each owner's review; never auto-write their stores. No private interview facts in this public repo.

## Progressive market exploration — standing rule for new research

Treat every future Security Market Map addition (vendor, product, category, relationship, capability, source or educational comparison) as part of one consistent **zoom out → zoom in** user journey. Read [progressive exploration guidance](docs/product/progressive-exploration.md) and inspect the current landscape, comparison and vendor-detail components before changing UI or catalog data.

Start with the broad market/domain and buyer problem; then narrow to category and use case, relevant vendors/products, and finally attributed capability evidence and Unknowns. Preserve a clear way to broaden scope again. Place new material in existing taxonomy and product records first; do not create a new navigation, duplicate vendor, parallel source registry or capability merely to support the drill-down. A research-only addition should document its proposed placement and link to relevant existing screens; **it does not automatically warrant a UI change or promotion into published typed claims**. Show complementary versus overlapping tools in their actual buyer scenario, never infer direct competition or feature parity from a shared label.

When preparing a PR, state the zoom-level placement, reused IDs/components, evidence and uncertainty, whether navigation changes are needed, and how the user can move out and back in. Verify responsive/keyboard/reduced-motion behavior when UI changes. Maintain human editorial gates, source provenance and no-merge/no-deploy policy above.

## Focused agent sessions

For scoped agent work, use the proposed [focused-session procedure](https://github.com/heyfunwhoa/technical-docs-platform/blob/c749cc5c859472e2d8bdb982f0d6f346a5ad4c25/ai/agent-harness/focused-sessions.md) (upstream PR #38 is merged, while the procedure itself remains marked `in-review` with external release approval pending). Start from the issue and latest checkpoint, verify current revisions, inspect relevant changes, and expand discovery for concrete dependencies. Record evidence and next action at handoff; preserve required checks and local privacy/release rules. This is a pinned proposed reference, not automatic synchronization or token/spend enforcement.


## Release handoff

For preview, merge and deployment work, read [RELEASE.md](RELEASE.md). Batch related changes into review checkpoints, preserve required tests and private/local-only boundaries, and hand off the exact PR head and evidence to the designated release operator. Do not introduce a second deploy pipeline or treat a successful preflight as merge authorization.

## Vendor-agnostic foundation before competitor analysis

Standing owner direction (2026-11-06): repository knowledge must start with a reusable vendor-agnostic base, then layer vendor and competitor research on top.

1. Establish concepts, category definitions, buyer problems, personas, budgets, workflows, architecture, economics and evaluation criteria independently of a named vendor.
2. Add attributed vendor/product evidence against that shared framework. Use consistent criteria, preserve Unknown and distinguish alternatives from complements in a defined buyer scenario.
3. Add clearly labeled company-specific positioning, competitive hypotheses or GTM applications last. Any single company is one application of the foundation, not the organizing center of the market.
4. Treat SACR and other analyst taxonomies as attributed reference lenses, not the sole or universal definition of a category.
5. Reuse and link the foundational material across research. Do not duplicate it for each competitor or let company-specific conclusions silently alter neutral definitions.

For each research addition, verify that the foundational section remains useful if all vendor names are removed. Keep public market knowledge separate from private account, employer and interview information. Apply this direction to future repository work; this local rule does not claim other repositories have already been edited.

Clarification (2026-11-06): prioritize industry/category depth and standalone vendor profiles. Do not automatically turn vendor enrichment into competitor comparisons, battlecards or a matrix centered on one vendor. Brief differences or overlap notes may be added when useful; deeper comparisons require a specific buyer decision or user request. Use [the industry/category foundation](docs/market-research/industry-category-foundation.md) as the reusable starting point.

## Working rules for AI coding assistants

- **Open pull requests as drafts** while you're still working. CI skips drafts; mark the PR ready for review when the work is done and the local checks pass. Don't push a stream of small commits to a ready PR — each push to a ready PR bills CI minutes.
- **Let the git hooks run.** Never use `--no-verify` (or `-n`) on `git commit` or `git push`. If a hook fails, fix the cause. If the secret scan blocks a commit, remove the secret; don't work around the scan.
- **Never put a secret in the repo, a commit, a chat message, a ticket, a log, or agent settings** (such as `.mcp.json` or `.env` files that get committed). Read keys from the secret manager or environment variables. If a real key was ever written somewhere it shouldn't be, say so — it has to be rotated, not just deleted.
- **Run the repo's local checks before pushing**, since draft PRs get no CI run.
