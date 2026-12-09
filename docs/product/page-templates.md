# Page templates

Every page of one type shows the same sections in the same order, so a reader who learns one
vendor or category page can read them all. Sections run broad to specific, following
[progressive exploration](progressive-exploration.md): framing first, then evidence, then detail.
A section with nothing to show is left out, not padded.

## Shared header (all entity pages)

1. Breadcrumbs back to the broader level
2. Kind, name and one-line summary (`PageIntro`)
3. Research coverage (`CoverageLine`): counts, or "Not yet researched"
4. Copy link to this page (`CopyTalkTrack` with no text)
5. On-this-page nav (`ProductSectionNav`), built from the sections the page actually renders

## Category (`app/categories/[slug]`)

| # | Section | Anchor |
|---|---------|--------|
| 1 | Buyer question | `category-buyer` |
| 2 | Who owns it and who feels the problem | `category-owners` |
| 3 | Claims about this category | `category-evidence` |
| 4 | Products (buyer examples, product list, vendor diagram) | `category-products` |
| 5 | How it works (flow and example workflow) | `category-workflow` |
| 6 | Buying context: what buyers do instead, triggers, objections | `category-buying` |
| 7 | Neighbors: adjacent categories and use cases | `category-adjacent` |
| 8 | More for this category: evaluation guides, comparisons, incidents, industry rules, research | `category-more` |

A category with no sourced claims shows the "No sourced claims here yet" panel right after the header.
Category-specific tools (for example the CIAM or endpoint evaluation guides) go in section 8 and get
a nav link only on the pages that have them.

`lib/category-navigation.test.ts` checks this order.

## Vendor (`app/vendors/[slug]`)

| # | Section | Anchor |
|---|---------|--------|
| 1 | At a glance (`VendorAtAGlance`) | `at-a-glance` |
| 2 | Evidence: what the sources say, with labels and Unknowns | `evidence` |
| 3 | Company-level claims, next to the evidence | `company-claims` |
| 4 | Products | `products` |
| 5 | Where it's bought: alternatives and complements in a named buyer scenario | `related-heading` |
| 6 | Changes: acquisitions and renames, then the dated change log | `deals`, `change-log` |
| 7 | Commercial signals: customer stories, pricing | (no nav link) |
| 8 | Questions for the call (or research gaps when recorded) | `open-questions` / `research-gaps` |
| 9 | Not researched yet, then About this profile | (no nav link) |

Vendor-specific panels (for example GitGuardian's) and the roadmap stay just under At a glance.
`lib/vendor-profile-page.test.ts` checks this order.

## Domain (`app/domains/[slug]`)

Three layouts share one top and one length rule:

1. Header: kind, name, charter or buyer question, typical owner and budget (standard layout also shows category, product and claim counts)
2. "Choose where to start" (`PageJourney`): three steps that each link to a section on the page, plus a way back to all domains
3. Copy link to this page
4. Categories: the standard grid, Identity's groups by buyer question, or AppSec's tabbed "What are you trying to do?"
5. Buyer questions (standard), or the products, use cases and standards panels (guided)
6. Products: a folded list ("Show all N products"), never the full list open
7. Words, then Evidence: the first two claims shown and the rest folded ("Browse the remaining N claims")
8. Neighboring domains, then domain-specific extras (shortlists, the AI overlap table)

`lib/domain-page-template.test.ts` checks the shared top on every domain and the folding on standard ones.

## Still to template

Product, buyer role, use case, incident and deal pages.
