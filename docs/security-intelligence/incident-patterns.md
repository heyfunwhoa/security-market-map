# Incident patterns: what went wrong, what helps, and who cares

**Status:** proposed (2026-12-10). Nothing here publishes until the owner reviews it.

The feed already answers _what happened_ (facts), _where it sits_ (categories, ATT&CK) and _what it means to a role_ (sales and role notes). It doesn't yet answer the questions every audience asks next:

- **Operators:** what kind of failure was this, and what control addresses it?
- **Business leaders:** what did it cost or expose, and how long was the attacker in?
- **Sellers:** which question opens a conversation about it?
- **Anyone writing publicly:** is this one story or a pattern, and how many cases back it?

This layer answers them once per pattern instead of once per incident, so each new incident gets the operator, business, seller and content angles by linking to patterns that already exist.

## How it fits the three layers

| Piece              | Layer           | File                                                     | What it holds                                                                                                               |
| ------------------ | --------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Timeline           | 1. Facts        | `incident-patterns.json`                                 | Dates the source states: exposure, attacker activity, detection, containment                                                |
| Stated impact      | 1. Facts        | `incident-patterns.json`                                 | Impacts the source states, from a short list                                                                                |
| Failure patterns   | 2. Placement    | `incident-patterns.json`                                 | One or more patterns from the vocabulary, each with a rationale from the incident's own sources and a "does not imply" line |
| Control candidates | 3. Perspectives | `incident-patterns.json`                                 | Controls that address the pattern. **Interpretation**, never "this would have prevented it"                                 |
| Pattern notes      | 3. Perspectives | `incident-pattern-vocabulary.json`                       | Per pattern: definition, operator question, business question, seller discovery question, related controls                  |
| Themes             | Generated       | [incident-pattern-themes.md](incident-pattern-themes.md) | Each pattern with its reviewed incidents, counts and date range                                                             |

The layer order still holds: a pattern points at facts and never changes them. A pattern that needs a fact the record lacks is a reason to research the facts layer, not to state it here.

## Rules

1. **Facts only from sources.** Timeline dates and impacts come from the incident's own `sourceIds`. Month precision (`2026-11`) is fine when that's all the source gives. Leave out what the source doesn't say; never estimate.
2. **Patterns are vendor-neutral.** No pattern or control names a vendor or product. A pattern must still make sense with every company name removed.
3. **Controls are candidates.** Recorded as "addresses this pattern", never "would have prevented or detected it" (same limit as the [classification framework](incident-classification-framework.md), item 9).
4. **Write once per pattern.** Operator, business and seller wording lives on the pattern, not on each incident. Incident-specific seller wording stays in `sales-notes.json`.
5. **Counts describe this feed only.** Themes say "N of the M reviewed incidents in this feed", with the date. Never "most companies" or "industry-wide".
6. **Reviewed before shared.** Only `reviewed` links count toward themes. Proposed links show in a separate preview for review.

## Timeline events

| Event                     | Meaning                                                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `exposure`                | The credential or data first became reachable by the attacker (leaked, handed to a vendor that was breached) |
| `attacker_activity_start` | First attacker activity the source states                                                                    |
| `attacker_activity_end`   | Last attacker activity the source states                                                                     |
| `detected`                | The victim says it identified the activity                                                                   |
| `contained`               | Access was cut off: keys revoked, tokens rotated, malicious version removed                                  |

Derived numbers (attacker window, time to detect, time to contain) are computed only when both ends are stated with day precision.

## Using it

- **Operator one-pager:** pattern definition, operator question, the controls, two or three reviewed incidents with dates.
- **Business brief:** business question, stated impacts and attacker windows across the pattern's incidents.
- **Seller prep:** discovery question from the pattern, plus `sales-notes.json` caveats for any incident named.
- **Post or talk:** one theme. Open with the count and date range, tell one incident in two sentences, give the control, end with what's still unknown. Link the sources.

The private story map in Notion (A key's day and An agent's day) can read these themes as evidence. That's a proposed consumer and gets no automatic writes.

## Not covered yet

- MITRE D3FEND IDs for controls. They stay in the [expansion backlog](expansion-backlog.md) until mapped with their own review.
- Cost figures. Add an impact value only when a source states an amount.
