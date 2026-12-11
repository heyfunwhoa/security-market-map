---
id: "cloud-model-platforms"
type: "category"
name: "Cloud model platforms"
layer: "core"
vendors: 1
---

# Cloud model platforms

A cloud provider's managed service that offers models from several providers inside the customer's cloud account, under the cloud's identity, network, logging and billing controls. Many companies reach foundation models this way instead of contracting with each model provider.

**Buyer question:** Can we use the models we need inside the cloud account, identity and logging we already govern?

**Usual owner:** Cloud platform or AI platform team; cloud security sets the guardrails.

**Budget source:** Cloud or platform budget, often drawn from an existing cloud commitment. Verify with the buyer.

## Owning seats

- DevOps / platform engineering (`platform`)
- AI platform owner (`ai-owner`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

_None recorded._

## Vendors (adjacent)

- Amazon Web Services

## What buyers do instead

- Contract with each model provider directly. Good enough when: One or two providers, and no need to keep model traffic inside the cloud account. Breaks when: Several teams use several providers and each needs its own review, keys and billing. — hypothesis
- An AI gateway in front of direct provider APIs. Good enough when: The goal is one path, policy and log for model calls rather than one cloud contract. Breaks when: Traffic must stay on a private cloud network or be billed against a cloud commitment. — hypothesis

## Objections

_None recorded._

## Triggers

- Existing cloud commitment to spend down
- Requirement to keep model traffic in a region or private network
- Need for one bill across model providers

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
