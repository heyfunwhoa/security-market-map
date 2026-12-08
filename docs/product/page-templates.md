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

Uses the shared header with `VendorAtAGlance` (#392) and its section nav (#393). Target order for
the next pass: at a glance, what it does (claims with labels, limits and Unknowns), products, where
it's bought, changes (acquisitions, renames, timeline), commercial signals (pricing, customer
stories), questions for the call, sources.

## Still to template

Domain, product, buyer role, use case, incident and deal pages. The Identity domain page uses its own
buyer-question layout and should be reconciled with the standard domain page when domains are
templated.
