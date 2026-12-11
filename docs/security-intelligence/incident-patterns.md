# Incident patterns: what went wrong and what addresses it

**Status:** proposed (2026-12-10). Nothing here publishes until the owner reviews it.

The feed already answers _what happened_ (facts) and _where it sits_ (categories, ATT&CK). This layer adds the objective next step: what kind of failure it was, which controls address that failure, and when things happened according to the sources.

It's deliberately **audience-neutral**. It holds no personas, questions, objections or talk tracks. Other repositories (seller tools, content, training) read the export and slice it by their own personas. That keeps one objective record, and every audience view stays traceable to it.

## How it fits the three layers

| Piece              | Layer        | File                                                     | What it holds                                                                                                                                                                       |
| ------------------ | ------------ | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Timeline           | 1. Facts     | `incident-patterns.json`                                 | Dates the source states: exposure, attacker activity, detection, containment                                                                                                        |
| Patterns           | 2. Placement | `incident-patterns.json`                                 | Patterns on three axes (how it got in, how the attacker worked, what was taken or exposed), each entry with a rationale from the incident's own sources and a "does not imply" line |
| Control candidates | 2. Placement | `incident-pattern-vocabulary.json`                       | Controls that address each pattern, mapped to NIST CSF 2.0 Categories and Stack Atlas catalog categories. Never "would have prevented it"                                           |
| Themes             | Generated    | [incident-pattern-themes.md](incident-pattern-themes.md) | Each pattern with its incidents, counts, timing and sources                                                                                                                         |
| Export             | Generated    | `exports/incident-patterns.v1.json`                      | Everything above per incident, for other repositories to read                                                                                                                       |

The layer order still holds: a pattern points at facts and never changes them. A pattern that needs a fact the record lacks is a reason to research the facts layer, not to state it here.

## Three axes

Each pattern sits on one axis, so counts don't mix causes with methods:

- **How it got in** (`entry`): for example a vendor held the access, a stolen credential was used, a CI workflow outsiders could trigger.
- **How the attacker worked** (`method`): for example an attacker used an AI agent, a test AI agent escaped its sandbox, hunted for more secrets once inside.
- **What was taken or exposed** (`taken`): for example credentials, customer data, AI chats or agent traces.

An entry can have patterns on any axis and leaves an axis empty when the source doesn't say. Controls attach to entry and method patterns. What the victim did in response belongs in a separate response field, not here.

## Joins

- **Frameworks:** controls carry NIST CSF 2.0 Category IDs. The vocabulary's `frameworkRefs` names the shared register ID (`nist-csf`, version 2.0, in the Technical Docs [framework register](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/frameworks/registry.json)); the local [compliance registry](../../lib/data/compliance-frameworks.ts) calls it `nist-csf-2`, and reconciling the two registries is separate work. Join on CSF to find related frameworks. The export doesn't list frameworks itself, because the registry's CSF links are coarse and would overstate the fit.
- **Tool categories:** controls carry catalog category IDs, so each incident links to the Stack Atlas categories and vendor profiles that address it. A test fails on any unknown ID.
- **Personas:** none here. Consumers map patterns and controls to their own personas.

## Rules

1. **Facts only from sources.** Timeline dates and what was taken come from the incident's own `sourceIds`. Month precision (`2026-11`) is fine when that's all the source gives. Leave out what the source doesn't say; never estimate.
2. **Patterns are vendor-neutral.** No pattern or control names a vendor or product. A pattern must still make sense with every company name removed.
3. **Controls are candidates.** Recorded as "addresses this pattern", never "would have prevented or detected it" (same limit as the [classification framework](incident-classification-framework.md), item 9).
4. **No audience wording.** Questions, objections and talk tracks for specific roles live in the consumers. Existing incident-level seller notes stay in `sales-notes.json`.
5. **Counts describe this feed only.** Themes say "N of the M reviewed incidents in this feed", with the date. Never "most companies" or "industry-wide".
6. **Reviewed and verified before shared.** An entry is shareable only when the owner reviewed it **and** its claims were checked against the primary source (`verification.status: verified`, with `verifiedAt` and `verifiedBy`). Everything else shows in a separate preview that isn't for quoting.
7. **A URL is not verification.** Each entry carries a verification record following the Technical Docs [source verification standard](https://github.com/heyfunwhoa/technical-docs-platform/blob/main/standards/source-verification-v1.md): status, the date and person who checked it (left empty until someone actually opens the source), confidence, method and limitations.

## Timeline events

| Event                     | Meaning                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `exposure`                | The credential or data first became reachable by the attacker (leaked, handed to a vendor that was breached) |
| `attacker_activity_start` | First attacker activity the source states                                                                    |
| `attacker_activity_end`   | Last attacker activity the source states                                                                     |
| `detected`                | The victim says it identified the activity                                                                   |
| `contained`               | Access was cut off: keys revoked, tokens rotated, malicious version removed                                  |

Derived numbers (attacker window, time to detect, time to contain) are computed only when both ends are stated with day precision.

## Reviewing entries

Run `npm run patterns:review` (default 5 at a time; `-- --limit 10` for more). Each entry shows its patterns on all three axes, controls, timeline, rationale, what it doesn't imply, how it was checked, and the source links. Answer `a` to approve (it then asks whether you opened the sources and confirmed the claims; only a yes approves, and records you as a verifier ahead of the agent's check), `r` to reject, `n` to note a fix (saved to `pattern-review-notes.md`, entry stays proposed), `s` to skip or `q` to stop. Decisions save as you go, and the themes doc and export regenerate at the end. Commit the result on a branch and open a PR. An agent's check alone never makes an entry shareable.

## Using it

Run `npm run docs:pattern-themes` to regenerate the themes doc and the export. Consumers read `data/security-intelligence/exports/incident-patterns.v1.json`, use only `reviewed` entries for anything public, and add their own audience wording in their own repository. Writing into a consumer's store is proposed work that its owner reviews; nothing here writes to other repositories.

## Not covered yet

- MITRE D3FEND IDs for controls. They stay in the [expansion backlog](expansion-backlog.md) until mapped with their own review.
- Cost figures. Add an impact value only when a source states an amount.
