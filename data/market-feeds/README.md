# Vendor release-feed candidates

A weekly job (`.github/workflows/watch-market-feeds.yml`) reads each official feed in `feeds.json` and adds unseen items to `candidates/<feed id>.json`. When anything is new, it opens or updates the `bot/market-feed-candidates` pull request.

This is the "weekly high-priority feed triage" channel from the [Competitive Intelligence Playbook](../../docs/market-research/competitive-intelligence-playbook.md#discovery-methods-and-freshness--how-to-find-new-evidence-economically). A feed title alone doesn't prove a capability. Candidates are research input, not published claims.

## What is stored

Only each item's title, date and link, plus `firstSeen` and `status`. The vendor's description and body are not copied; their reuse rights are unknown.

## Reviewing a candidates PR

When the weekly run finds new material and GitGuardian has pending candidates, its Actions run summary includes the worksheet. Follow the run link from the candidates PR.

On the candidates branch, run `npm run feeds:review -- gitguardian-saas` (or another registered feed ID). Each release gets the relevant current record IDs and wording, any existing timeline event, and its saved disposition. Reviewed proposals in `reviews/<feed id>.json` name the operating guide, exact edit, scope and buyer impact. Other titles suggest up to three records to check. Pass the release URL as a second argument to revisit one decision. The command reads the checkout and does not write to the catalog.

Compare the proposed wording with a specific claim ID or record a coverage gap. Open both the original release and the current operating guide. Record the plan, deployment, version, defaults, restrictions and why the change matters to a buyer. Use the worksheet in the review PR and choose a disposition:

| Editorial decision | Change to the catalog | Candidate status |
| --- | --- | --- |
| A release changes what a buyer can use or buy | Update the current summary, claim or packaging. Cite the guide. Add one dated event citing the release. Check whether its source URL is already in the timeline. | `promoted` |
| Evidence fills a gap about existing behavior | Update the current claim and its source. Add a review date and omit the release event. | `promoted` |
| Duplicate, patch or routine change | Record the reason in the review. | `dismissed` |
| The scope or evidence is unclear | Record the question and retain it for another review. | `new` |

For GitGuardian, a SaaS release establishes the SaaS date. Check the self-hosted release before claiming parity. The [official feed directory](https://docs.gitguardian.com/platform/feeds) also lists the CLI, SDK, extension and Scout chart release streams. Check a component feed when a version or dependency matters. Route detector-engine changes and technical scanning-source changes to Secret Scanning Atlas. Use its [source comparison](https://detector-coverage-atlas.vercel.app/connectors/compare) for affected scan operations. Stack Atlas owns the company summary, packaging and identity-inventory guides.

### Triage on the bot branch

Keep triage edits on the existing bot PR. Each weekly refresh carries forward its saved statuses, draft edits, other files and PR description. A conflicting edit or competing push stops the refresh so the reviewer can reconcile or rerun it. Look up the most recent worksheet in [weekly runs](https://github.com/heyfunwhoa/security-market-map/actions/workflows/watch-market-feeds.yml).

### Keep the promotion bar consistent

Promote an item when it changes what a buyer can do or buy: a new product or capability area, an integration, an acquisition, or a change in availability or default behavior. Dismiss routine improvements to a product the catalog already has, such as UI changes, fixes or performance work. When several small updates add up to a shift, record it in that product's research notes rather than adding an event for each one.

## Adding a feed

Add one entry to `feeds.json` with the vendor's catalog id, its official feed URL, and `rss` or `atom`. Use the note to record why it's watched and how often it posts. The first run only picks up items from the last 30 days.

GitGuardian publishes seven feeds ([list](https://docs.gitguardian.com/platform/feeds)). Only SaaS is watched here. Self-Hosted mostly repeats the SaaS features each month, and ggshield, Py-GitGuardian, the VS Code extension and the ggscout Helm charts post release tags. The detection-engine feed is watched daily by Secret Scanning Atlas.

### Vendors checked without a usable feed (2026-11-23)

Checked for an official RSS or Atom feed. Revisit if one appears.

| Vendor | Result |
| --- | --- |
| Akeyless, 1Password, Oasis Security, Token Security, Apiiro, Legit Security, Endor Labs | No feed advertised on the blog, and the common feed paths don't serve one. |
| Infisical | Its site blocked the check. Its GitHub releases feed only posts version tags, so it isn't watched (same reason as ggshield). |
| Astrix Security, Entro Security | Acquired (by Cisco and SailPoint; both closes are in the catalog). Their blogs now redirect to the acquirer. |

## When a feed fails

If one feed can't be read, the run still collects the others and the workflow shows a warning naming the count. It fails only when no feed could be read. Check the run log for the failing feed id.

A rate limit (HTTP 429) or server error gets one retry, waiting for the site's `Retry-After` (up to 60 seconds). A single item without a title, an https link or a date is skipped and logged; the feed fails only if every item is malformed.

### GitGuardian review examples · December 2, 2026

| Release | Earlier profile | Proposed current wording and buyer impact | Decision and sources |
| --- | --- | --- | --- |
| November 25, SaaS | No NHI plan limits recorded under Pricing signals. | Free inventories up to 500 vaulted secrets. Growth adds Kubernetes and CI/CD sources, with limits of 5,000 secrets and 5,000 identities. An evaluator can size a pilot against the applicable unit. | Update packaging and timeline. [Release](https://docs.gitguardian.com/releases/saas/2026/11/25/changelog) · [plan limits](https://docs.gitguardian.com/platform/user-account/plan-usage). |
| December 2, SaaS | The profile documented revocation for supported credentials. It had no claim about creating an incident from a credential-hygiene policy. | A team can opt in to assigning new breaches through the existing incident workflow. Tagging is the default. Enabling incident creation leaves existing hygiene breaches in inventory. | Update the current workflow and timeline. [Release](https://docs.gitguardian.com/releases/saas/2026/12/02/changelog) · [policy settings and backlog behavior](https://docs.gitguardian.com/nhi-governance/turn-breaches-into-incidents). |
