# Production reliability for AI-written code: rollout verification and AI SRE — December 2026

**Scope:** public industry research on an engineering market next to security. **Status:** candidate research note. It is not published typed claims, not benchmarked and not a feature-parity table. **Prepared:** 2026-12-01. **Next editorial check:** 2027-01-15, or sooner after a material launch, rename or acquisition. **Method:** [Competitive Intelligence Playbook](competitive-intelligence-playbook.md).

## Zoom placement (progressive exploration)

- **Zoom out: domain.** None of the current security domains owns this market. Its nearest neighbors in `lib/data/ecosystem.ts` are `platform` (platform engineering owns the delivery tools), `appsec` (pre-merge change risk) and `ai` (coding agents and the production access given to them).
- **Security analog.** AI SRE is the engineering counterpart of the existing `ai-soc-investigation` category. Both investigate an alert end to end. AI SRE asks why a service is degraded, and AI SOC asks whether there was an intrusion. Use that category for the security question; do not merge the two.
- **Zoom in: buyer decision.** Coding agents now open pull requests faster than people can review them or watch them roll out. What stops a bad change before customers notice, and what finds and fixes it when one gets through?
- **Back out.** The pre-merge security workflow is covered by [AI-native developer security and agentic remediation](ai-native-developer-security-agentic-remediation.md). This note does not repeat security findings triage.
- **Reused IDs.** A search on 2026-12-01 found none of the vendors below in `lib/data`. They would be new vendor and product records. That would follow only if a reviewer decides this adjacent engineering market belongs in the catalog.
- **Navigation change:** none. This is a research-only addition and proposes no new category, typed record or page.

## Foundation (vendor-agnostic)

**Buyer problem.** Teams that adopt coding agents produce more changes. Each change still has to pass review, roll out and survive production. Review capacity and on-call capacity become the bottleneck. A regression found by customers costs incident time, and a slow rollback widens the blast radius.

**The production change loop.** A change passes through five stages. A product can cover one or several, and each stage has a different input and output.

| Stage | Question | Typical input | Output |
| --- | --- | --- | --- |
| 1. Pre-merge change risk | What will this change touch, and how risky is it? | Code diff, repository context, sometimes production data | Review comments, a risk rating, a CI check |
| 2. Rollout verification | Is the new version healthy as it takes traffic? | Telemetry from the old and new versions, or feature-flag metrics | Pass, pause or roll back |
| 3. Observability | What is the system doing right now? | Metrics, logs, traces, profiles | Dashboards, alerts, queries |
| 4. Incident investigation (AI SRE) | An alert fired. What broke, and why? | Telemetry plus code, deploy history, runbooks | Root-cause hypothesis with evidence, suggested action |
| 5. Remediation | What fixes it, and who approves? | Root cause, code, policy | Rollback, runbook action or fix pull request |

**Distinctions that matter in an evaluation.**

- **Whose data?** Many products judge a change or an incident from telemetry the team already collects. Others run their own sensor. Missing instrumentation means a gap in the first kind and a deployment task for the second.
- **Before or after impact?** Stages 1 and 2 aim to stop a regression before broad exposure. Stages 4 and 5 shorten an incident that has already started. Count avoided incidents and faster recovery separately, and don't count the same incident twice.
- **Who acts?** Recommend, act with approval, or act automatically. Write the policy down before a pilot: which actions an agent may take alone, and which need a person.
- **Feedback to coding agents.** Several products now expose production context to coding agents, often over MCP. Check what data leaves the environment, at what granularity and under what permissions.

**Buyers and budget.** VP Engineering or CTO (delivery speed and the AI-coding mandate), platform engineering or DevEx (CI/CD and coding-agent rollout), SRE or on-call leadership (incident load) and engineering managers (review queues). This is engineering budget. Security joins when sensors, production data or agent actions need review.

**Where security intersects.** A runtime sensor or an investigation agent reads production data. An agent that rolls back or opens fix pull requests needs scoped permissions and an audit trail. Treat these as data-handling and agent-permission questions, using the `ai` and `platform` domains. They are not evidence that these products are security controls.

**Evaluation sketch.** Pick one critical backend service. Record a baseline: change failure rate, time to detect a regression, time to roll back, and on-call hours per incident. Replay one or two known past regressions or incidents, or inject a safe one in a non-production environment. Record what each tool detects, how fast, with what evidence, and which action it proposes or takes.

## Relationships, by buyer scenario

These labels apply to the scenario stated. A shared label such as "AI for production" does not establish direct competition.

| Scenario | Likely relationship |
| --- | --- |
| A team wants regressions caught as a deploy takes traffic and already runs a CD platform with verification or feature flags | Function-level rollout checks **partially overlap** with CD verification and guarded flag rollouts. All three judge a rollout; they differ in data source and granularity. |
| A team wants fewer on-call hours per incident | AI SRE products are the **direct alternatives** to each other. Observability incumbents' own agents are the **bundled alternative**. Rollout verification is a **complement**: it may prevent some incidents but does not investigate the rest. |
| A team wants safer AI-written pull requests | AI code review and production-aware pull-request checks **partially overlap**. Review reasons over code; a production-aware check adds runtime behavior. |
| A team already pays for an observability platform | The observability platform is the **incumbent/no-decision** option for both rollout verification and investigation. |

## Vendor and product evidence

The positioning column restates the vendor's own description. Rows marked *secondary* rely on press or analyst-style reporting rather than an inspected vendor page.

### AI SRE: incident investigation (stage 4, moving into stage 5)

| Vendor / product | Positioning (source-attributed) | Evidence status |
| --- | --- | --- |
| Resolve AI | Describes itself as "AI for prod": a multi-agent system working across code, infrastructure and telemetry that triages alerts, investigates and resolves incidents, surfaces production issues and gives engineers production context while they write code. Announced a $125M Series A at a $1B valuation on 2026-02-04, led by Lightspeed. Named customers: Coinbase, DoorDash, MongoDB, MSCI, Salesforce, Zscaler [RS1]. Reporting describes a $40M extension at a $1.5B valuation in April 2026, plus customer-reported results (Coinbase: 72% less time to investigate critical incidents; Zscaler: 30% fewer engineers per incident) [RS2]. | Official announcement inspected 2026-12-01 (RS1). Extension and customer metrics are *secondary* (RS2) and not checked against an official page. |
| Traversal | Positions on causal root-cause analysis: a "Production World Model" builds an AI-readable representation of telemetry, code and deploy history, and a "Causal Search Engine" tests hypotheses. Reports that about two-thirds of usage now goes beyond root-cause analysis, including alert triage and **release risk**. Offers long-running "Workers" and an MCP server that feeds production context to coding agents. Announced a $120M Series B at a $1B valuation on 2026-11-03, co-led by Kleiner Perkins, Redpoint and Khosla [TV1]. Reporting names PepsiCo, DigitalOcean, Nubank and Harvey as customers and cites a more than nine-fold revenue increase over the year [TV2]. | Official announcement inspected 2026-12-01 (TV1). Customer names and revenue growth are *secondary* (TV2). |
| Datadog Bits Investigation | Datadog describes an always-on SRE agent that investigates every alert as it fires, finds root causes and suggests code fixes [DD1]. The URL formerly used for "Bits AI SRE" now redirects to this page. | Official product page inspected 2026-12-01 (DD1). Availability tier not stated on the page. |
| Sentry Seer | Sentry describes Seer as a debugging agent that investigates new issues automatically, traces root cause through the codebase and drafts a fix, sometimes as a pull request. Available to paid plans and trials; Sentry says credit-based pricing starts 2026-12-08 [SN1]. | Official product page inspected 2026-12-01 (SN1). Scope is the issue types Sentry captures. |
| Others named in AI SRE coverage | Cleric, Parity and incumbent AIOps/ITSM agents (ServiceNow, PagerDuty) are named in reporting [RS2]. | *Secondary*; official pages not inspected. |

### Rollout verification and production-aware change checks (stages 1–2, plus 5)

| Vendor / product | Positioning (source-attributed) | Evidence status |
| --- | --- | --- |
| Hud | Calls its category "agentic rollouts". A runtime sensor in Node.js, Python and Java services counts every call and exception per function and learns a baseline. Hud uses it for pull-request risk checks, rollout checks that flag a function about twice as slow or throwing a new exception type, rollback through the customer's CD (automatic or approved), and remediation that opens a fix pull request. Exposes runtime context to coding agents over MCP. States it is not an APM and does not replace existing CD or observability tools. Reports $21M raised and a public launch in December 2025 [HD1]. | Official company information page inspected 2026-12-01 (HD1). Customer outcomes on that page are vendor-reported. |
| Harness Continuous Verification | A deployment-pipeline step that analyzes metrics and logs from the customer's existing APM and log tools during and after a deploy. It can fail the step and trigger a rollback when it detects anomalies [HN1]. | Official documentation inspected 2026-12-01 (HN1). |
| LaunchDarkly guarded rollouts | Progressively increases traffic to a new flag variation while monitoring selected metrics. It can pause and notify on a regression, and can roll back automatically when that option is on [LD1]. | Official documentation inspected 2026-12-01 (LD1). Works at the feature-flag level, not the deploy level. |
| CodeRabbit | Positions as "agentic change management": independent AI code review, pull-request triage, change explanations and continuous security monitoring [CR1]. | Official homepage inspected 2026-12-01 (CR1). Use of production runtime data: **Unknown**. |
| Qodo | Named as AI code review in the same buyer conversation. | Not inspected; **Unknown**. |

### Production debugging and observability incumbents (stage 3)

| Vendor / product | Positioning (source-attributed) | Evidence status |
| --- | --- | --- |
| Lightrun | Its homepage now reads "The Agentic Platform for Enterprise Resilience": custom AI agents built on operational context that prevent and resolve failures [LR1]. The homepage does not mention its earlier production-debugging positioning. | Official homepage inspected 2026-12-01 (LR1). Repositioning date and current product depth: **Unknown**; check the product docs before classifying. |
| Datadog, Dynatrace, New Relic, Splunk Observability | Observability platforms. Each is the incumbent/no-decision option, and the Datadog row above shows the incumbents adding AI SRE agents. | Datadog agent inspected (DD1). Others not inspected in this pass. |

## Open questions and Unknowns

- Do buyers fund rollout verification and AI SRE from the same budget line, or separately? No source in this pass answers that.
- AI SRE vendors are moving into release risk (TV1), and rollout tools are moving into remediation (HD1). Re-check scope on the next review; this is where overlap is growing fastest.
- No independent benchmark compares detection speed or root-cause accuracy across these products. Customer metrics above are vendor-published or reported secondhand.
- Funding figures come from each vendor's announcement or press reporting and may change.

## Sources

| ID | Source | Publisher | Type | Published | Checked |
| --- | --- | --- | --- | --- | --- |
| RS1 | [Resolve AI announces $125M Series A at $1B valuation](https://resolve.ai/news/resolveai-raises-125-million-series-a) | Resolve AI | Vendor announcement | 2026-02-04 | 2026-12-01 |
| RS2 | [Resolve AI hits $1.5B valuation as AI SRE goes mainstream](https://www.beri.net/article/resolve-ai-190m-ai-sre-production-incidents-2026) | The D*AI*LY Brief (Rajesh Beri) | Secondary commentary | 2026-04-17 | 2026-12-01 |
| TV1 | [Traversal raises $120M Series B to close the outer loop](https://www.traversal.com/blog/traversal-series-b-120-million-ai-sre) | Traversal | Vendor announcement | 2026-11-03 (per TV2) | 2026-12-01 |
| TV2 | [Traversal bags $120M at a $1B valuation](https://siliconangle.com/2026/11/03/autonomous-site-reliability-engineering-startup-traversal-bags-120m-in-funding-at-a-1b-valuation/) | SiliconANGLE | Independent reporting | 2026-11-03 | 2026-12-01 (search excerpt only) |
| HD1 | [Hud AI Info](https://www.hud.io/ai-info-page/) | Hud | Vendor company page | Modified 2026-11-11 | 2026-12-01 |
| HN1 | [Verification overview](https://developer.harness.io/docs/continuous-delivery/verify/verify-deployments-with-the-verify-step) | Harness | Vendor documentation | Unknown | 2026-12-01 |
| LD1 | [Guarded rollouts](https://launchdarkly.com/docs/home/releases/guarded-rollouts) | LaunchDarkly | Vendor documentation | Unknown | 2026-12-01 |
| DD1 | [Bits Investigation](https://www.datadoghq.com/product/ai/bits-investigation/) | Datadog | Vendor product page | 2025-11-17 (page metadata) | 2026-12-01 |
| SN1 | [Seer](https://sentry.io/product/seer/) | Sentry | Vendor product page | Unknown | 2026-12-01 |
| CR1 | [CodeRabbit homepage](https://www.coderabbit.ai/) | CodeRabbit | Vendor homepage | Unknown | 2026-12-01 |
| LR1 | [Lightrun homepage](https://lightrun.com/) | Lightrun | Vendor homepage | Modified 2026-11-30 | 2026-12-01 |

**Rights:** short paraphrases and attributed fragments only; no copied pages or images.

**Foundation check:** with every vendor name removed, the stage table, evaluation distinctions, buyer map and scenario relationships still describe the decision.
