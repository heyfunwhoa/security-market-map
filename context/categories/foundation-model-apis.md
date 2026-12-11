---
id: "foundation-model-apis"
type: "category"
name: "Foundation model APIs"
layer: "core"
vendors: 2
---

# Foundation model APIs

A provider trains its own large models and sells access to them, usually through an API and often through its own chat and agent products as well. Open-weight releases, where the weights can be downloaded and run elsewhere, belong here too and should be marked as such. Distinct from cloud model platforms, which host several providers' models, and from inference platforms, which run models they did not train.

**Buyer question:** Which models do our teams call, under what terms, and what happens to the data we send them?

**Usual owner:** AI platform or engineering leadership; security, privacy and legal review the data terms.

**Budget source:** Engineering or product, priced per token or per seat. Verify with the buyer.

## Owning seats

- AI platform owner (`ai-owner`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Anthropic: Model provider selling access to its Claude models through the Anthropic API, and running agent platforms (Claude Managed Agents and Claude Tag) that issue identities for the agents they host. Listed in the AI models domain and as an agent platform, not as a security vendor.
- OpenAI: Model provider selling access to its own models through the OpenAI API Platform and through ChatGPT business plans. Listed in the AI models domain; its data handling terms are what security teams review.

## Vendors (adjacent)

_None recorded._

## What buyers do instead

- Run an open-weight model yourself. Good enough when: Data can't leave the company's infrastructure and an open model is good enough for the task. Breaks when: The task needs a frontier model's quality, or the team can't run GPUs and model upgrades. — hypothesis
- Reach the same models through a cloud model platform. Good enough when: The company already governs a cloud account and wants one contract, identity model and audit log. Breaks when: A model or feature ships on the provider's own API first, or isn't offered on that cloud. — hypothesis

## Objections

_None recorded._

## Triggers

- A team wants to ship a feature built on a model API
- Spend on several model providers with no owner
- Security questionnaire for a model provider

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
