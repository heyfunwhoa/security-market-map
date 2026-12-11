# Incident intake runbook

How a scheduled or manual intake run finds new incidents and proposes them as candidates. A run **only proposes**. It never edits `incidents.seed.json`, `sources.seed.json` or exports, never promotes, never merges, and never marks its PR ready. The human reviewer does all of that.

This builds on what is already here; it does not replace it:

- Where to look and what each source can prove: [source registry, candidate intake sources](source-registry.md#candidate-intake-sources-proposed-2026-11-24-not-reviewed)
- Candidate rules and fields: [source registry, adding incidents from research sessions](source-registry.md#adding-incidents-from-research-sessions), [classification framework](incident-classification-framework.md), [batch template](templates/incident-candidate-batch.template.json)
- What "checked" means: [full-page source check](../../CONTRIBUTING.md#full-page-source-check)

## Scope

Every security area the site covers. These are the domains in `lib/catalog.ts` (`securityDomains`); use their names so each candidate can later link to the right categories.

| Domain | Typical incidents |
| --- | --- |
| Identity security | IdP and SSO compromise, MFA bypass, device-code and session-token phishing, account takeover, privileged access abuse, exposed secrets and machine credentials |
| Corporate and IT security | Ransomware and extortion, endpoint compromise, email compromise and phishing campaigns, exploited network-edge devices |
| Application security | Malicious or hijacked packages, tampered installers and update channels, CI/CD and build compromise, exploited web apps and APIs |
| Product security | Flaws in a vendor's own product exploited against its customers, bug bounty and disclosure failures |
| Cloud security | Cloud account and tenant compromise, exploited cloud services, exposed storage, stolen cloud keys |
| Data security | Data theft and exposure, payment card theft, exposed databases, insider data loss |
| Security operations | Intrusions with published detection and response detail, threat campaigns tied to a confirmed victim |
| Governance, risk, and compliance | Third-party and supplier breaches that reach a customer's data, regulator actions tied to a specific incident |
| Security validation | Offensive or red-team tooling abused in a real intrusion |
| Platform and infrastructure security | Container, Kubernetes and infrastructure-as-code compromise |
| AI security | AI platform and model-provider breaches, malicious agent skills and MCP servers, AI-driven intrusions, prompt and data leakage |

Record each candidate's main domain, and any second one, in the PR description table.

Always out of scope: vulnerabilities with no confirmed exploitation or victim, trend reports and annual studies, research-wide studies with no single affected organization, and notices so thin they say nothing about what was affected. Note them under "Left out" in the PR description; do not add them.

## Window and cap

- Look back 14 days from the run date, so a weekly run overlaps the previous one by a week.
- At most **15 candidates** per run, and at most **4 whose main domain is the same**, so one busy area doesn't crowd out the rest. If more qualify, keep the ones with a primary source loaded, then the ones that teach the most about how the incident happened, and list the rest by name and link in the PR description under "Not added (cap)".
- If nothing qualifies, open no PR. Say so in the run summary.

## Steps

1. **Start from current main.** Read `incidents.seed.json`, every file in `candidates/`, `candidate-backlog.md` and the latest `review-*.md`.
2. **Search every domain.** Use the primary and secondary sources in the registry, plus at least one short news search per domain scoped to the window (short queries work better than long ones), for example: "ransomware attack disclosed", "account takeover breach", "data breach notification", "third-party vendor breach", "phishing campaign Microsoft 365", "npm malicious packages", "leaked API keys", "AI platform breach", "Kubernetes breach". Use secondary and lead-only sources only to find the original.
3. **De-duplicate** each find against:
   - published incidents (title, organization, package names, dates);
   - open candidates, including parked and held ones;
   - incidents rejected or parked in any `review-*.md`.

   If a find adds a new source to an existing published incident, do not create a candidate. List it in the PR description under "Possible updates to published records", with the link and what it adds.
4. **Load the primary page in full** for each remaining find: the affected organization, the original researcher, or a government body. Record in the candidate's `unresolvedQuestions` whether this happened:
   - Loaded in full: write claims only from that page, with `epistemicStatus` matching what it says.
   - Not loadable or not found: keep the candidate, add "Primary source needed: <why>" as the first unresolved question, and base claims on the best secondary source, labeled as such.

   Never base a claim on a search-result excerpt.
5. **Draft the brief and category links** for each candidate whose primary page was loaded in full (skip the rest; a "Primary source needed" candidate gets neither):
   - `proposedBrief`: headline of 10 words or fewer; two-sentence overview of 45 words or fewer; `bullets` Scale, Key detail, Unknown (15 words or fewer each, "Not stated" when the source is silent); `entry`; `taken`; `secretInvolved` and `attackerUsedAi` as `yes`, `no` or `unknown` (yes only when the source says so). Format: [incident-brief-format.md](incident-brief-format.md).
   - `proposedCategoryLinks`: catalog category IDs only (from `lib/catalog.ts`; never invent one), each with a `rationale` from the source and a `doesNotImply` line. No link when the source doesn't show a category's problem. Rules: [incident-lenses.md](incident-lenses.md).
   - Facts only. Role notes and seller notes are not drafted here ([incident-layers.md](incident-layers.md)).
   - On promotion, the reviewer's accepted drafts move to `incident-briefs.json` and `incident-category-links.json` with status `proposed`.
6. **Write one batch file**: `data/security-intelligence/candidates/YYYY-MM-DD-intake.json`, using the run date, in the template's format, with `status: "candidate_only"` and `publishable: false`. Paraphrase; quote at most a few words.
7. **Update `candidate-backlog.md`**: add each new candidate under "Not reviewed yet" and update the totals.
8. **List records due for recheck**: published incidents whose `lastReviewedOn` is more than 90 days before the run date. Name up to 10, oldest first, under "Due for recheck" in the PR. Don't edit them.
9. **Run the local checks**: `npm run typecheck`, `npm run lint`, `npm test`. Fix failures caused by the batch. Never use `--no-verify`.
10. **Open a draft PR** from branch `intake/YYYY-MM-DD` with the title `Incident intake: YYYY-MM-DD (N candidates)`. Use the description format below.

## PR description format

```
N candidates from <start date> to <run date>.

| Candidate | Domain | Type | Primary source | Loaded in full? |
| --- | --- | --- | --- | --- |
| <short title> | <main domain; second if any> | <kind> | <publisher, link> | Yes / No: <reason> |

## Possible updates to published records
<incident ID: what the new source adds, link> (or "None")

## Due for recheck
<incident ID: last reviewed YYYY-MM-DD> (or "None")

## Not added (cap)
<name, link> (or "None")

## Left out
<name: reason> (or "None")

## Checks
typecheck, lint, tests: <result>
```

## Source checks and corrections

These rules apply to every check against a source: weekly intake, [follow-up checks](follow-up-checks.md) and [pattern verification](incident-patterns.md).

1. **One path for changes.** When a check finds that a source adds to or contradicts a published record, list it under "Possible updates to published records" in that day's review record (`review-YYYY-MM-DD.md`). Mark contradictions as **corrections**. Edit the record only in a pull request the owner approves, and record the old wording in the review record.
2. **Read the full text before calling something an error.** A summarizing fetch can miss a detail. On 2026-12-10 one reported that Barracuda's post never called its vendor an AI company; the full text says "a company working in AI." Confirm absence against the full page.
3. **Fetch method by source type.** Posts on X and some JavaScript-heavy pages (for example Google Cloud blog posts) may not load through a plain fetch; a Firecrawl scrape worked for both on 2026-12-10. Note the method in the verification record.
4. **Titles and summaries use the source's words for who and what.** Don't add a description of the victim, vendor, attacker or cause that the source doesn't use.
5. **Single source.** When an incident rests only on social posts, add an uncertainty note starting `Single source:`. Public claims carry that caveat until a fuller report or a second primary source appears. `lib/incident-source-labels.test.ts` checks this.
6. **Where corrections reach.** After a correction merges, update every place that quotes the old wording: pattern entries, the export, and any private story or content drafts.

## Stop and report instead of guessing

- A page asks for a login, payment, or a CAPTCHA.
- A source contradicts a published record. List it under "Possible updates"; do not edit the record.
- A local check fails for a reason unrelated to the new batch.
- The branch `intake/YYYY-MM-DD` already exists. Use `intake/YYYY-MM-DD-2`, and never force-push over someone else's branch.

## Cost and cadence

Weekly (Monday morning, Central time). A run uses web search and page-load credits. Covering all 11 domains takes roughly 15–25 searches and 15–20 page loads per run; check the actual cost after the first few runs. Raise the cap or the frequency only after reviews show the candidates are worth the time.
