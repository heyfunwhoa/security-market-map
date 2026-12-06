# Incident intake runbook

How a scheduled or manual intake run finds new incidents and proposes them as candidates. A run **only proposes**. It never edits `incidents.seed.json`, `sources.seed.json` or exports, never promotes, never merges, and never marks its PR ready. The human reviewer does all of that.

This builds on what is already here; it does not replace it:

- Where to look and what each source can prove: [source registry, candidate intake sources](source-registry.md#candidate-intake-sources-proposed-2026-11-24-not-reviewed)
- Candidate rules and fields: [source registry, adding incidents from research sessions](source-registry.md#adding-incidents-from-research-sessions), [classification framework](incident-classification-framework.md), [batch template](templates/incident-candidate-batch.template.json)
- What "checked" means: [full-page source check](../../CONTRIBUTING.md#full-page-source-check)

## Scope

In scope, in order of priority:

1. Exposed or stolen secrets and credentials: API keys, tokens, CI/CD secrets, cloud keys, SSH keys, session tokens.
2. Software supply chain: malicious or hijacked packages (npm, PyPI and others), IDE and browser extensions, build pipelines, update channels.
3. AI platforms and agents: breaches of AI developer platforms, agent marketplaces, MCP servers, AI-driven intrusions.
4. Developer tooling and SaaS platforms that hold customer credentials.

Out of scope for automatic runs: general ransomware, consumer data breaches with no credential or supply-chain angle, vulnerability disclosures with no confirmed incident, trend reports, and research-wide studies with no single affected organization. Note them in the run summary if notable; do not add them.

## Window and cap

- Look back 14 days from the run date, so a weekly run overlaps the previous one by a week.
- At most **10 candidates** per run. If more qualify, keep the ones with a primary source loaded, then the most specific to the scope order above, and list the rest by name and link in the PR description under "Not added (cap)".
- If nothing qualifies, open no PR. Say so in the run summary.

## Steps

1. **Start from current main.** Read `incidents.seed.json`, every file in `candidates/`, `candidate-backlog.md` and the latest `review-*.md`.
2. **Search.** Use the primary and secondary sources in the registry, plus news searches scoped to the window, for example: "npm malicious package", "leaked API keys", "GitHub token compromise", "AI platform breach", "MCP server malicious", "CI/CD secrets stolen", "supply chain attack" plus the current month. Use secondary and lead-only sources only to find the original.
3. **De-duplicate** each find against:
   - published incidents (title, organization, package names, dates);
   - open candidates, including parked and held ones;
   - incidents rejected or parked in any `review-*.md`.

   If a find adds a new source to an existing published incident, do not create a candidate. List it in the PR description under "Possible updates to published records", with the link and what it adds.
4. **Load the primary page in full** for each remaining find: the affected organization, the original researcher, or a government body. Record in the candidate's `unresolvedQuestions` whether this happened:
   - Loaded in full: write claims only from that page, with `epistemicStatus` matching what it says.
   - Not loadable or not found: keep the candidate, add "Primary source needed: <why>" as the first unresolved question, and base claims on the best secondary source, labeled as such.

   Never base a claim on a search-result excerpt.
5. **Write one batch file**: `data/security-intelligence/candidates/YYYY-MM-DD-intake.json`, using the run date, in the template's format, with `status: "candidate_only"` and `publishable: false`. Paraphrase; quote at most a few words.
6. **Update `candidate-backlog.md`**: add each new candidate under "Not reviewed yet" and update the totals.
7. **Run the local checks**: `npm run typecheck`, `npm run lint`, `npm test`. Fix failures caused by the batch. Never use `--no-verify`.
8. **Open a draft PR** from branch `intake/YYYY-MM-DD` with the title `Incident intake: YYYY-MM-DD (N candidates)`. Use the description format below.

## PR description format

```
N candidates from <start date> to <run date>.

| Candidate | Type | Primary source | Loaded in full? |
| --- | --- | --- | --- |
| <short title> | <kind> | <publisher, link> | Yes / No: <reason> |

## Possible updates to published records
<incident ID: what the new source adds, link> (or "None")

## Not added (cap)
<name, link> (or "None")

## Checks
typecheck, lint, tests: <result>
```

## Stop and report instead of guessing

- A page asks for a login, payment, or a CAPTCHA.
- A source contradicts a published record. List it under "Possible updates"; do not edit the record.
- A local check fails for a reason unrelated to the new batch.
- The branch `intake/YYYY-MM-DD` already exists. Use `intake/YYYY-MM-DD-2`, and never force-push over someone else's branch.

## Cost and cadence

Weekly (Monday morning, Central time). A run uses web search and page-load credits, roughly a few dollars per run at the current cap. Raise the cap or the frequency only after reviews show the candidates are worth the time.
