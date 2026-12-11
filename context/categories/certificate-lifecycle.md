---
id: "certificate-lifecycle"
type: "category"
name: "Certificate lifecycle management (PKI)"
layer: "core"
vendors: 3
---

# Certificate lifecycle management (PKI)

Finding, issuing, renewing and revoking the TLS and other X.509 certificates that machines use to prove who they are. A certificate is a machine credential with an expiry date; when nobody owns the inventory, the usual failure is an outage, not a breach.

**Buyer question:** Do we know every certificate we depend on, who owns it, and when it expires?

**Usual owner:** PKI or infrastructure team, sometimes identity or platform security.

**Budget source:** Infrastructure or PKI, sometimes the machine-identity line.

## Owning seats

- Identity security lead (`identity-security`)
- Platform security (`platform-security`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

_None recorded._

## Vendors (adjacent)

- Venafi
- Keyfactor
- DigiCert

## What buyers do instead

- Spreadsheet inventory plus each CA's and cloud's own certificate tools. Good enough when: A small number of certificates, one or two issuers, and a team that reviews expiry dates on a schedule. Breaks when: Certificate counts grow, lifetimes shorten, or an unowned certificate expires and takes a service down. — hypothesis
- ACME clients that renew public TLS certificates automatically. Good enough when: Mostly public web certificates on systems that support automated renewal. Breaks when: Private CAs, devices, code signing or a full inventory with owners are needed. — hypothesis

## Objections

_None recorded._

## Triggers

- Outage from an expired certificate
- Shorter certificate lifetimes
- Post-quantum planning

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
