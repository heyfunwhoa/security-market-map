# Market, domain and segment research template

Status: proposed editorial template; human review pending. Owner: Security Market Map maintainer.
Version: 0.1. Updated: 2026-11-06. Next review: 2026-12-04.
Use through the [intake guide](research-intake.md). This template does not create a new runtime Market entity or authorize taxonomy changes.

## Identity and scope

- Working title:
- Kind: market / technical domain / buyer segment / cross-domain lens; explain any mixed usage:
- Existing canonical IDs, aliases and related documents:
- New record, enrichment or correction; duplicate and open-PR search result:
- Research question and intended reader:
- Included buyer population, geography, company size and environments:
- Exclusions and neighboring scopes:
- Why an existing category or domain alone does not answer the question:
- Public-data classification; owner; reviewer; status; revision; next review:

A market describes demand, suppliers and alternatives around a buying problem. A technical domain organizes related security work. A segment describes a buyer population. A category describes a solution grouping, practice or approach. These working distinctions guide authoring; use the existing repository schema for published records.

## Buyer problems and outcomes

| Problem or trigger | Desired outcome | Accountable role and operators | Decision-brief reference | Evidence or hypothesis |
| --- | --- | --- | --- | --- |
| | | | | |

Explain differences across segments. Separate purchaser, user, economic buyer and approver. Never assume all organizations place the same budget under the same executive.

### Search from a domain

The header searches the whole map. **Search this domain** opens the same search with the current domain selected. Readers can switch scope without retyping. Give each workflow and worked example a stable fragment ID and a title that names the buyer's question or task. Search uses those records and their linked standards directly. A standard section appears in a domain search when the guide links that specific section.

### Publish a buyer example and its references

For each domain example, write the buyer question, task, example owner and evidence of success. Describe what a reader could inspect in a pilot, such as a release record or a test result. When an existing workflow covers that example, link its use-case ID so the workflow can display the same card.

Open a domain guide with a plain-language definition and a concrete example. Phrase the workflow choices as buyer questions. In each workflow, show a worked example and its evidence of success before listing tool categories. Where tool choice is part of the decision, link the specific categories from the example and explain what evidence each provides. The same mapping links the category back to the example. Cross-domain links preserve the category’s original placement. Give each workflow and example a stable anchor so a reader arriving from a standard can open the right example directly.

The shared catalog at `/standards` reads the editions, sections and scope in [practice references](../../lib/data/practice-references.ts). Reuse an existing source ID from the research ledger. For a new publication, record the publisher, official URL and retrieval date once. Add the reference ID, and section key when appropriate, to the [domain buyer guide](../../lib/data/domain-buyer-guides.ts). The catalog builds its links back to domains and workflows from these mappings. For compliance standards, explain the assessment scope in the reference.

## Structure and boundaries

| Existing domain/category ID | Role in this scope | Included job and exclusions | Adjacent/complementary relationship | Evidence/status |
| --- | --- | --- | --- | --- |
| | | | | |

Record missing coverage explicitly. Propose a new category only after checking synonyms, suites, service models and practices. Link category explanations rather than copying them. Describe how a reader broadens back to the landscape and narrows to category, product and evidence using existing routes. Navigation changes: none / proposed, with rationale.

## Demand and funding over time

| Period | Observed priority or project | Source and population | Funding owner hypothesis | Spend type | Limits and counterevidence |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

Distinguish survey intention, analyst forecast, approved budget and actual expenditure. Record currency, nominal/real basis, geography, sample and measurement period for quantitative evidence. Do not sum overlapping market estimates or treat incompatible surveys as a continuous time series. Separate software, infrastructure, services, people, implementation and ongoing operation. A trend is not account-specific intent.

## Alternatives and economics

- Existing investment, specialist, suite, build, managed service and defer options:
- Pricing units and cost drivers to investigate:
- Implementation, migration, overlap, staffing, training and retirement costs:
- Organizational dependencies and buying constraints:
- What would disconfirm the proposed demand or funding thesis:
- Unknowns and conflicting evidence:

Do not supply unsupported market-size, growth, savings or ROI numbers. Market estimates require scope and method; vendor revenue is not automatically addressable market.

## Vendors and products

Reference existing vendor and product IDs separately. Label an illustrative sample and selection method; do not imply exhaustive coverage, ranking or endorsement. Product claims use product-specific evidence. A segment or category overlap alone does not establish direct competition.

## Source lenses

| Lens | Source IDs or original URLs | Exact statement supported | Date/version, population and limits | Rights and review status |
| --- | --- | --- | --- | --- |
| Standards or technical guidance | | | | |
| Analyst market terminology or forecasts | | | | |
| Buyer surveys or independent reporting | | | | |
| Official product and commercial evidence | | | | |
| Applicable legal/regulatory text, if relevant | | | | |

Attribute analyst definitions. Preserve licensed-material restrictions. Do not treat a framework as a vendor certification, an analyst forecast as actual spend, or commentary as legal authority. Reuse the source registry; unresolved facts remain Unknown.

## Connections and independent maintenance

Use the [connection record](research-intake.md#connection-record) for material relationships. List related priorities, decision briefs, categories, products and downstream consumers. Each consumer records its own accepted revision and disposition.

- Review triggers: material source correction, category reclassification, vendor lifecycle event, changed buying pattern or scheduled review:
- Affected references and responsible owners:
- Correction/retraction plan and superseded revision:
- Consumer decisions, including no change or defer:

## Acceptance review

Complete the [research review record](../market-research/review-template.md) and repository checks.

- Scope is understandable and distinguishable from neighboring records.
- Buyer problems and outcomes are supported or labeled hypotheses.
- Taxonomy and source identities are reused; proposals remain explicit.
- Historical evidence is comparable or its incompatibility is explained.
- Vendor selection and source limitations are visible.
- Relationships, ownership, review dates and correction actions are recorded.
- Human review, checks, merge and publication status are separate.
- UI/catalog changes, if any, have their own acceptance evidence.

Before publication, ask a reader to explain the scope, one buyer problem, one boundary and one evaluation question using the references. Record actual observations; do not claim measured learning gains from completing the template.
