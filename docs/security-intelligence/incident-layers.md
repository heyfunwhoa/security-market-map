# Incident layers: facts, placement, perspectives

Every incident is read in three layers, in this order. A later layer can point at an earlier one but never changes it.

## 1. Facts: what the source says

- Record, summary, brief (headline, overview, Scale / Key detail / Unknown), dates, sources.
- Status on every incident: **Reported** (a cited source states it) or **Observed** (seen directly in this project's own review; not used yet), from `epistemicStatus`. Disputed, hypothesis and unknown records never publish. Shown with who reported it (company notice, security research or government alert, from the source's `type`) and the date it was last reviewed.
- Fact fields such as "Secret involved" and "Attacker used AI" take Yes, No or Not stated, and Yes only when the source says so.
- Files: `incidents.seed.json`, `sources.seed.json`, `incident-briefs.json`.

## 2. Placement: where it sits on the map

- Catalog categories and domains (the one category language, see [incident-lenses.md](incident-lenses.md)), platform (ecosystem) and MITRE ATT&CK.
- Each placement is reviewed, cites the incident's own sources and says what it does **not** imply.
- Files: `incident-category-links.json`, `incident-briefs.json` (ATT&CK), the seed's `affectedEcosystems`.

## 3. Perspectives: what it means to each role

- Notes per buyer role, keyed by catalog persona IDs (`ciso`, `identity-security`, `soc-lead` and so on), then seller notes: discovery question, what to avoid, caveats.
- Always labeled **Interpretation**. Reviewed before they show. A perspective that needs a fact the record lacks is a reason to research layer 1, not to state it here.
- Files: `sales-notes.json`, `role-note-proposals.json`.

## Lenses

- **Category lenses** read layer 2 (`lib/data/incident-lenses.ts`).
- **Persona lenses** read layer 3: a catalog persona's categories plus its reviewed role notes.

The page shows the layers top to bottom in this order, so a reader always sees what is known before anyone's view of it.

## Patterns (proposed)

A pattern layer adds stated timelines and impacts (facts), plus vendor- and audience-neutral failure patterns and control candidates mapped to NIST CSF 2.0 and catalog categories (placement). Other repositories slice its export by their own personas. See [incident-patterns.md](incident-patterns.md) and the generated [themes](incident-pattern-themes.md).
