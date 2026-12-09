---
id: "pqc-readiness"
type: "category"
name: "Post-quantum cryptography readiness"
layer: "core"
vendors: 1
---

# Post-quantum cryptography readiness

Finding where an organization uses public-key cryptography that a future quantum computer could break, and planning the move to the new NIST post-quantum standards. The first step is a cryptographic inventory, not a product swap.

**Buyer question:** Where do we use cryptography a quantum computer could break, and what do we migrate first?

**Usual owner:** Cryptography or PKI team, the CISO's office, sometimes enterprise architecture.

**Budget source:** Security architecture or the CISO's office.

## Owning seats

- Security architect (`security-architect`)
- Data security (`data-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

_None recorded._

## Vendors (adjacent)

- IBM

## What buyers do instead

- Wait for vendors to ship post-quantum algorithms in updates. Good enough when: Most cryptography sits in managed products that the vendor will update, and data does not need to stay secret for many years. Breaks when: In-house code, an internal CA or long-lived data uses cryptography no vendor will migrate for you. — hypothesis

## Objections

_None recorded._

## Triggers

- Government or regulator migration deadlines
- Long-lived sensitive data
- Customer questionnaires

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
