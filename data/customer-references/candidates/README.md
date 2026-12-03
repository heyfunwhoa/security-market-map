# Customer reference candidates

Intake for customer references that are **not yet published**. Account Signal Engine (Research Hub) or a person may drop a candidate batch here; nothing in this folder is exported.

Each batch is a JSON array named `YYYY-MM-DD-<topic>.json`. Each item:

```json
{
  "vendorId": "existing vendor id",
  "customerName": "Company named by the source",
  "relationship": "vendor_named_customer | customer_case_study | customer_quote",
  "statement": "What the source says, in one sentence",
  "sourceUrl": "https://… (primary source preferred)",
  "publisher": "Who published it",
  "publishedOn": "YYYY-MM-DD or null",
  "foundBy": "account-signal-engine research hub | manual",
  "notes": "Anything uncertain"
}
```

To publish: add the source to the catalog, add or reuse a claim that supports it, then move the reference into `data/customer-references/references.json` with `reviewStatus: "reviewed"` in a reviewed PR and run `npm run export:customer-references`.

Rules: public sources only. No private account, deal, pricing or interview facts. A customer logo is context, not buying intent, and never evidence that a similar company is in market.
