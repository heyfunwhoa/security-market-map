# Incident brief format

A short read of each incident, kept in [`incident-briefs.json`](../../data/security-intelligence/incident-briefs.json). The full summary, notes and sources stay on the incident page.

## Fields

- **Headline:** 10 words or fewer.
- **Overview:** two sentences, 45 words or fewer.
- **Three bullets, always the same labels:** Scale, Key detail, Unknown. Each 15 words or fewer; "Not stated" when the source is silent.

These fields sit in the Classification grid, not the box:

- **How they got in:** the entry point as the source states it, or "Not disclosed".
- **What was taken:** data or access, in the source's terms.
- **Not taken** (optional): only what the source says was not accessed.
- **Secret involved:** Yes, No or Not stated (`unknown`).
- **Attacker used AI:** Yes, No or Not stated. Yes only when the source says the attacker used AI tools or agents. A fact about the attack, not a market category.
- **MITRE ATT&CK®:** technique IDs with the source's evidence for each, pinned to an ATT&CK version.

## Rules

- Every field comes from the incident's own sources. No guessing.
- ATT&CK follows the [accepted mapping rules](incident-classification-framework.md#accepted-attck-mapping-rules-2026-11-21). A technique needs a stated behavior. Zero techniques is a valid result, and common for breach notices.
- New briefs are `proposed`. The site shows a brief only once it is `reviewed`, and shows an ATT&CK technique only once it is `reviewed_supported`.
- When the pinned ATT&CK version changes, recheck every mapping. ATT&CK v20 moved some techniques (for example, Disable or Modify Tools is now T1685).

## Pilot (2026-12-06)

Nine briefs for the incidents promoted on [2026-12-06](review-2026-12-06.md), against ATT&CK Enterprise v20.1. Four have candidate techniques; five have none because their sources give no technique detail.
