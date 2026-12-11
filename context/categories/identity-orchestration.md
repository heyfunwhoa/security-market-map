---
id: "identity-orchestration"
type: "category"
name: "Identity orchestration and authorization"
layer: "adjacent"
vendors: 4
---

# Identity orchestration and authorization

Policy engines and relationship-based authorization that sit beside directories and IGA suites. A policy decision point evaluates attributes, relationships and scope; a policy enforcement point applies the decision to an action. A decision alone is neither enforcement nor an access certification.

**Buyer question:** Where does the allow or deny happen at the moment of the call?

**Usual owner:** Platform or application security architect.

**Budget source:** Application platform, adjacent to IAM.

## Owning seats

- Security architect (`security-architect`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Strata Identity: Strata documents Maverics, an identity orchestration layer that routes authentication and authorization between apps and any identity provider.
- Cerbos: Cerbos documents an authorization platform: an open-source policy decision point plus a managed policy administration plane.
- AuthZed: AuthZed builds SpiceDB, an open-source Zanzibar-inspired permissions database for relationship-based authorization, and sells managed offerings.
- Orchid Security: Orchid markets discovery of unmanaged apps, hidden authentication flows and ungoverned access, with posture across self-hosted and SaaS applications.

## Vendors (adjacent)

_None recorded._

## What buyers do instead

_None recorded._

## Objections

_None recorded._

## Triggers

- Fine-grained authorization project
- Multiple policy languages
- Agent runtime needs a decision point

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
