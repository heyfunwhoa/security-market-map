---
id: "inference-platforms"
type: "category"
name: "Inference platforms"
layer: "core"
vendors: 1
---

# Inference platforms

Services that run models the platform did not train, mostly open-weight or customer-tuned models, behind an API or on dedicated capacity, competing on speed, cost and model choice. Some build their own inference chips; others run on rented GPUs. Distinct from foundation model APIs, which sell a provider's own models.

**Buyer question:** Where do we run open or fine-tuned models, at what latency and cost, and who can see the data?

**Usual owner:** ML engineering or AI platform team.

**Budget source:** Engineering, priced per token, per GPU hour or for reserved capacity. Verify with the buyer.

## Owning seats

- DevOps / platform engineering (`platform`)
- AI platform owner (`ai-owner`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Together AI: Inference platform that hosts, fine-tunes and trains open and custom models behind an API. Listed in the AI models domain; its data handling terms are what security teams review.

## Vendors (adjacent)

_None recorded._

## What buyers do instead

- Serve models on your own or rented GPUs with an open-source serving engine. Good enough when: A platform team can run GPUs, autoscaling and model upgrades and wants full control of data. Breaks when: Utilization is spiky, GPUs are scarce, or latency targets need tuning the team can't sustain. — hypothesis
- Use a provider's hosted model API instead of an open model. Good enough when: A hosted frontier model meets quality, cost and data terms. Breaks when: The workload needs a fine-tuned or open model, or per-token cost at volume is too high. — hypothesis

## Objections

_None recorded._

## Triggers

- Moving a workload to an open-weight model for cost or control
- Latency requirement a hosted API can't meet
- Serving a fine-tuned model

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
