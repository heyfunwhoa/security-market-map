# Competitive Intelligence Playbook — Cybersecurity Markets

**Owner:** Security Market Map (public market knowledge) | **Status:** documented workflow, not automated software | **Created:** 2026-10-12

## Purpose

Give an enterprise AE, future Head of Sales, technical seller or job candidate a reusable way to understand cybersecurity competitors **by what buyers are trying to accomplish**. Map the market once with evidence; reuse the same verified public research in private interview preparation, GTM planning and future account research. Do not pretend a company is a direct head-to-head competitor merely because both use an analyst category or buzzword.

**External attack surface management and threat intelligence.** The [paired market maps](easm-cti.md) cover vendor offerings, buyer questions, industry context and overlap.

**Additional applied case:** [Secrets management: Infisical and alternatives](secrets-management-comparison.md) — candidate research with evidence, buyer criteria and validation gaps.

**SOC file analysis and AI investigation:** [File analysis, retained-evidence hunting and AI investigation (Nov 2026)](file-analysis-ai-investigation-landscape-2026-11.md) — candidate research by layer, not typed claims.

**Adjacent engineering market:** [Production reliability for AI-written code: rollout verification and AI SRE (Dec 2026)](production-reliability-ai-sre-rollout-2026-12.md) — candidate research by stage of the change loop, not typed claims.

**Profile pilot evidence.** [Descope, WorkOS and Stairwell](profile-pilot-evidence-2026-11-24.md) links vendor documentation to open questions about offboarding, file collection and historical investigation.

**First applied case:** [Agentic SecOps and MSSP/MDR competitive landscape](agentic-secops-competitive-landscape.md).

**DSPM and secrets expansion:** [Analyst-informed vendor and product inventory](analyst-dspm-secrets-expansion.md), with public Gartner, SACR and Forrester source limits and original product evidence.

## 1. Choose the buyer's decision

Start with a specific decision in a specific environment:

- **Job to be done:** automate investigations, create an MDR offering, process telemetry, manage agents, or replace incumbent SIEM.
- **Buyer and budget:** SOC leader, MSSP CEO/operations, engineering/platform leader, security architect, finance/procurement.
- **Context:** existing stack, technical requirements, deployment/region, analyst availability, service-level commitments, purchasing timing.
- **Alternatives:** direct specialist, full platform, adjacent complementary tool, incumbent expansion, in-house build, defer/do nothing.
- **Decision criteria:** business outcome, time to value, integration, ownership, security/regulatory requirements, total cost and transition risk.

The answer should differ when the customer is an MDR building a service versus an enterprise SOC buying one.

## 2. Classify vendors correctly

Use explicit relationship values for each buyer decision:

| Relationship | Meaning | Required evidence |
| --- | --- | --- |
| Direct substitute | Customer could reasonably select one instead of the other to meet the same approved criteria | Buyer requirements + documented scope and ideally evaluated shortlist |
| Partial overlap | Some capabilities compete; other capabilities remain complementary | Official capability pages plus limitations/unknowns |
| Complementary | Both can be deployed together to accomplish different tasks | Architecture or supported integration evidence |
| Build-versus-buy | Customer could build the capability using tools, APIs and staffing | Necessary build components, realistic staffing and cost assumptions |
| Incumbent/no-decision | Customer chooses existing investment or status quo | Customer-side decision evidence, not automatically a vendor claim |

No sourced evidence means **candidate** or **unknown**, never an asserted direct competitor.

In the typed catalog (`relationshipTypeSchema`) these map to `direct_competitor`, `partial_overlap`, `complement`, `bundled_alternative` (an incumbent platform's included option) and `adjacent_budget` (a different budget line touches the same problem). Use `partial_overlap` when two products share scope in one buyer scenario but sit in different primary categories (for example AI data protection and agentic runtime enforcement both governing MCP tool calls). State the shared scope and what stays different in the rationale; shared scope is not feature parity.

### Place one product in several categories

Keep one vendor record and reuse the same product ID everywhere that offering appears. Give the vendor a plain-language summary of its portfolio. Classify each product against a buyer question and a documented action. A suite can span several markets through different products, editions or modules.

| What the buyer needs to know | How to record it |
| --- | --- |
| Where would a buyer start looking for this product? | Use a primary category when its core buying decision matches what the product delivers. State that decision in the buyer's words. |
| Why would someone in another category want to find it? | Use an adjacent category when the product performs a documented part of that category's workflow. Name the action, its output and where its coverage ends. |
| Which part depends on another tool? | Describe the handoff and which system performs the next action. An integration belongs on the workflow. A partner's capabilities need their own product evidence. |
| What else might this buyer evaluate? | Scope each comparison to one use case and its success criterion. Identify the alternative, the overlapping step, and what evidence would establish substitutability. |

A placement can read like this. **When [trigger], [buyer] uses [product] to [action] on [input], producing [output]. This requires [condition]. To establish [unproven outcome], check [evidence].** Attach a dated original source to the capability claim. Record the vendor's description separately from the editor's category judgment. Reuse the catalog's product, category, use-case, claim and relationship records. [Catalog schema](../../lib/schema.ts)

**Worked examples, sources checked November 26, 2026.** These placements illustrate editorial judgment. The links document the product actions.

A market report can suggest a buyer question before any product enters the map. For example, Unit 42 reports that 87% of the intrusions it investigated involved several attack surfaces. That supports asking how responders connect evidence across systems. Use product documentation or a scoped test to establish which part each offering covers. [2026 Unit 42 Incident Response Report, executive summary](https://www.paloaltonetworks.com/resources/research/unit-42-incident-response-report)

| Buyer question | Product placement and boundary |
| --- | --- |
| Did we collect files linked to this newly reported campaign? | Stairwell fits file and malware analysis. It also belongs in a threat-intelligence search for *matching report indicators against collected files*. Collection policy and intake filters matter when interpreting a search with zero results. [Threat reports](https://docs.stairwell.com/docs/what-is-a-threat-report) · [Intake filters](https://docs.stairwell.com/docs/intake-filters) |
| What happened on the affected endpoints, and in what order? | Binalyze AIR can assemble a forensic timeline from timestamped evidence in an investigation. Stairwell and AIR may both enter an incident-scoping evaluation. Ask whether the required output is a historical file sighting, a sequence of endpoint events, or both before proposing a shortlist. [AIR Timeline](https://kb.binalyze.com/air/features/timeline) · [Stairwell sightings](https://docs.stairwell.com/docs/sightings) |
| When a customer removes an employee, when does that person lose access to our app? | WorkOS Directory Sync delivers the directory change. WorkOS also documents session revocation. For the customer's implementation, follow the event into the app and test an already signed-in session. This connects provisioning and session management while identifying who owns each step. [Directory Sync](https://workos.com/docs/directory-sync) · [Sessions API](https://workos.com/changelog/sessions-api) |

Apply this on intake and when an existing profile changes. For backfill, start with a category where a broad label gives buyers the wrong shortlist. Follow the category and the use-case routes to the same product, then return to the use case to find another candidate. The reader should be able to explain why each product appears, identify a meaningful limit and open the source. [Market exploration guidance](../product/progressive-exploration.md) · [Existing profile pilots](profile-pilot-evidence-2026-11-24.md)

## 3. Evidence collection workflow

1. Register canonical **original** URLs: product docs, current pricing, case studies, release notes, APIs and partner pages, with publisher and as-of dates.
2. Preserve the strongest claim granularity: `vendor | product | capability | buyer scenario | claimed proof | caveat | source_id | captured_at | verified_at | evidence_status`.
3. Separate **vendor-reported**, **customer-quoted on vendor site**, **independent reporting**, **tested/internal authorized** and **unknown**.
4. Review competing claims: different product tiers, deployment models, missing feature documentation, pricing differences, older releases and source contradictions.
5. Publish reviewed source-linked statements into **Security Market Map's** existing `lib/data` typed catalog only through its current manual review/testing workflow. A Markdown brief is research, **not** published application truth.
6. Flag changes and sources for later re-review. Do not create a new scraper; use established research-source contracts when live adapters exist.

## 4. Comparison dimensions

Check only dimensions relevant to the actual buyer:

| Lens | Questions to answer |
| --- | --- |
| Product scope | Data collection? Native sensors? Detection? Investigation? Workflow execution? Response? Multi-tenant? |
| AI trust and controls | Agent autonomy; tool permissions; human approval; audit, rollback and explainability; prompt/instruction handling |
| Architecture | API-first and self-managed vs packaged; integration depth; deployment; latency; tenant data isolation; source and data portability |
| Operational experience | Onboard tenant; handle noisy data; tune detections; build workflows; support exceptions; run incident reviews |
| Commercial | Unit pricing; minimums; usage variability; AI provider cost; professional services; resale rights; gross margin; commitment duration |
| Outcomes | Time to first value, analyst-hours saved, MTTR/MTTD when measured, service expansion, support burden |
| Strategy | ICP, route to market, partner conflict, cross-sell, incumbent displacement, build/buy differentiation |

Use `Unknown` where evidence is missing; no fabricated check marks, vendor rankings, scores, ROI figures or head-to-head superiority.

## 5. Repeatable research outputs

**Category map:** who exists, what their overlapping layers are, and why comparisons depend on buying motion.

**Buyer decision worksheet:** an explicit scenario, four plausible alternatives including doing nothing, requirements, deal risks, economic metrics and missing validation.

**Source-linked battlecard:** vendor positioning *in their own words*, corroborated capabilities, segmentation, objections, realistic counterposition, integration/coexistence options, claims not yet tested, original links and review date.

**Case-study evidence review:** problem, implementation setting, claimed before/after metric, what was measured, possible selection bias and what cannot be inferred about general customer outcomes.

**Change digest (future):** what changed since last reviewed snapshot, how reliable the source is, which buyer scenario is impacted, and whether a human should update a claim.

**Win/loss learning (private only):** ask for customer permission before storing case-specific notes. Report evaluated alternatives and confirmed decision reason. Do not publish sensitive pipeline, margin, pricing concessions, transcripts or unapproved customer facts to the public market map.

## 6. Portable interview and GTM workflow

1. **Before interviewing:** select three buyer decisions and five closest *candidates*, not an indiscriminate top-10 vendor list.
2. **Generate questions:** each question states a claim or uncertainty, the interviewer persona, the desired insight and the action if answered.
3. **After interview:** log attributed response and confidence **privately in Joy Index**, with timestamp and follow-up. An interview statement is confirmed as *said*, not confirmed as fact.
4. **For GTM planning:** use only validated segment economics, win/loss and repeatable POC outcomes to build a revenue forecast or competitive campaign in GTM Revenue OS.
5. **For account intelligence:** an independent source update may become an account research candidate, but **not** automatically buying intent; Account Signal Engine must corroborate account-specific context.

## 7. Cross-repository ownership

- **Security Market Map:** published public market concepts, vendor categories, sourced competitive and capability claims; this document owns the reusable method.
- **Joy Index / Career Command Center:** private opportunity context, interviewer questions and answers, personal evaluations, practice state; public research consumed as **read-only reference**.
- **Account Signal Engine:** eventual permitted retrieval, versions and account/company signals under existing contracts, not a second public comparison database.
- **GTM Revenue OS:** deal economics and scenario assumptions, never silently promoted vendor claims or confidential interview assertions.
- **Technical Docs Platform:** governance for source provenance, privacy, agent workflow, shared data contracts and PR review. No duplicate standard here.


## Discovery methods and freshness — how to find new evidence economically

Start with **sources you already know**. Search/monitor in this order, increasing cost only when the earlier step fails to answer the question:

| Channel | Best for | What enters review | Important limitation |
| --- | --- | --- | --- |
| Official RSS/Atom/JSON feeds and vendor release notes | New products, platform capabilities, deprecations, pricing announcements | Source-item metadata, timestamp and original URL | A title/keyword alone does not prove a capability |
| Official documentation, pricing and developer API references | Specific feature claims and important exclusions | Narrow, source-backed claim with version/date | Docs may differ by edition, region, deployment and preview availability |
| Public case studies, webinars and engineering talks | Usage examples, measurable buyer outcomes and workflows | Vendor/customer-attributed claims and selection-bias notes | Marketing/customer quotations aren't independent verification |
| Exa targeted discovery and search | Find unregistered relevant originals and opposing evidence | Candidate URL + source/publisher + why relevant | Search snippet/AI summary is not an original citation |
| Firecrawl targeted fetch, allowed page diffs | Extract/version approved public pages after discovery | Permitted content hash, retrieval record and passage pointer | Bound domain/page count, licensing, time and spending |
| Independent technical testing and disclosed buyer evidence | Challenge positioning and validate real differentiators | Methodology, environmental limits, contrary findings | Conclusions may not generalize outside evaluated scenario |

**Useful recurring research questions:** Who would the buyer shortlist today? Which incumbent can be expanded? What changed in Grid, AI agents, multi-tenancy, partner terms, pricing or retention? Which advertised feature is undocumented or only preview? Are there post-acquisition integration changes? What would disconfirm the perceived competitive advantage?

**Suggested manual review frequency:** major source changes as they occur; weekly high-priority feed triage; monthly competitor/battlecard freshness review; quarterly taxonomy/relationship review. These are *review targets*, not a claim a scheduled job currently delivers them. The existing [ASE source registry](https://github.com/heyfunwhoa/account-signal-engine/blob/main/docs/research-hub/SOURCE-REGISTRY.md) has feed-specific intervals, which should not be overridden by this editorial cadence.

## Downstream impact disposition

A useful review ends with an explicit decision for **each potential consumer**:

`research_change_id | reviewed_claim_ids | buyer_scenario | materiality | consumer | update/no_change/defer/blocked | why | owner | ticket_or_pr | as_of`

- **Security Market Map:** publish typed claims only through current reviewed catalog workflow; `Unknown` remains valid.
- **Career Command Center:** if an *active* relevant interview exists, suggest a new question, learning gap, or briefing citation. The private owner approves; don't inject public feed changes into interview notes automatically.
- **Account Signal Engine sales workflow:** require corroborating account-specific context before treating competitor activity as an outreach signal.
- **GTM Revenue OS:** only propose scenario assumptions, never overwrite business actuals or silently change simulated outputs.
- **Builder Academy:** propose a sanitized educational update if the concept is stable and generalizable.
- **Security incident feed:** if the research names a real, sourced incident, propose it as a candidate batch in `data/security-intelligence/candidates/` under the [intake runbook](../security-intelligence/intake-runbook.md), never straight into the seed file.
- **Secret Scanning Atlas:** route detector, scanning-source and connector changes there as a proposal; stack atlas keeps the company summary and packaging.
- **No update:** document it. This is often the right result for promotional, duplicate, stale or low-materiality posts.

Use the accepted [Research Evidence Boundary ADR](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/architecture/ADR-001-research-evidence-boundary.md) for current cross-repository ownership. The proposed Research Intelligence Lifecycle path was not present on main when checked 2026-10-13 and is not an adopted dependency. Use [Contributing research](../../CONTRIBUTING.md) for the submission checklist and publication stages.

## What not to automate yet

No crawler, RAG embedding store, new third-party subscription, new canonical vendor table, scheduled monitor or cross-repo database credential is required for this playbook. Test a second category and a second consuming workflow before introducing reusable data services.

## Done means

- [ ] Buyer decision and alternative set make sense (including do-nothing).
- [ ] Every meaningful fact has original provenance, a date and an epistemic label.
- [ ] No feature checkbox or source statement is silently upgraded to measured truth.
- [ ] Competitor overlap and potential cooperation are both represented.
- [ ] Top 3 differentiation hypotheses have explicit falsification criteria.
- [ ] Interview/GTM action is separated from the shared public source claim.
- [ ] Monitoring owner and next editorial review are set.

## Production reliability profiles

Follow one checkout change through review, release and investigation. Before merge, a reviewer needs evidence about a proposed change. During rollout, the release owner needs a signal to continue or roll back. During an incident, the developer needs the failing execution path or the value at a line. Record which artifact answers each question and who can act on it.

| Evaluation question | Standalone research profile |
| --- | --- |
| Could this proposed change break a known customer scenario? | [PlayerZero code simulations](../../research/vendors/playerzero.md) |
| Is the new version healthy enough to expand the rollout? | [Harness Continuous Delivery verification](../../research/vendors/harness-continuous-verification.md) |
| Which version introduced errors, and what state can we capture in the running service? | [Datadog APM](../../research/vendors/datadog-runtime-debugging.md) |
| What were the values at one line on a matching request? | [Dynatrace Live Debugger](../../research/vendors/dynatrace-live-debugger.md) |
| Can a production issue lead to an evidence-backed fix PR? | [Sentry Seer](../../research/vendors/sentry-seer.md) |

The broader Atlas entry is [Observability and reliability](https://security-market-map.vercel.app/domains/observability). Pre-merge simulation and delivery verification are adjacent engineering workflows. The [rollout and AI SRE landscape proposal](https://github.com/heyfunwhoa/security-market-map/pull/326) covers the wider market.

**Research status.** Candidate profiles, checked 2026-12-06. Capabilities are attributed to the vendors. Comparison notes, buyer roles and pilots are editorial. Customer buying frequency and comparative outcomes are unknown. The Stack Atlas maintainer owns review. Recheck Sentry on 2026-12-08 and the set by 2027-01-15, or earlier on a material product change. Sources are linked with short paraphrases. Human review is pending.
