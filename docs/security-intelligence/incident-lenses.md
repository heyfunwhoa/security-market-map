# Incident lenses: one category language

The site has one list of market categories: the catalog in `lib/catalog.ts` (built from `lib/data/categories.ts` and the reviewed additions). Everything else refers to it by ID.

## Rules

- **Categories come from the catalog only.** A new topic becomes a catalog category first, through review. Incident data and lenses never invent their own labels.
- **Incidents join categories through reviewed links** in `incident-category-links.json`. Each link has a rationale from the incident's own source and a "does not imply" line.
- **Lenses are saved views** in `lib/data/incident-lenses.ts`: sets of catalog category and domain IDs. An incident shows in a lens only through a reviewed link.
- **Platforms are not categories.** Ecosystems such as npm, GitHub or AWS say where an incident happened; they stay a separate field.
- **A test enforces it.** `lib/incident-lenses.test.ts` fails if a lens, or any security-intelligence data file, uses a category or domain ID the catalog doesn't have.

## Not covered by a category

Some facts about an incident are not market categories, for example "the attacker used AI tools". These stay in the incident's own fields (summary, brief, ATT&CK) until there's a reviewed way to record them, and are not forced into a category.
