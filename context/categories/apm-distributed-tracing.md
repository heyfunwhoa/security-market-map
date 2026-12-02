---
id: "apm-distributed-tracing"
type: "category"
name: "Application performance monitoring and distributed tracing"
layer: "core"
vendors: 1
---

# Application performance monitoring and distributed tracing

Instrument running services to measure latency, errors and throughput, and follow a single request across services with distributed traces. Distinct from log search, which stores event records, and from application security testing, which looks for vulnerabilities rather than performance faults.

**Buyer question:** When a user-facing request is slow or failing, can we see which service and which call caused it?

**Usual owner:** Platform engineering, SRE or the owning application team.

**Budget source:** Engineering or platform operations; often priced by host, service or data volume. Verify with the buyer.

## Owning seats

- DevOps / platform engineering (`platform`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Datadog: Observability and security vendor. This map covers its secret scanning and, as a KRU-398 pilot, its APM, log management and incident management documentation. Research candidate; see product-level evidence and scope.

## Vendors (adjacent)

_None recorded._

## What buyers do instead

- Self-run open-source instrumentation and tracing backend. Good enough when: A platform team that can run, scale and upgrade the collectors and trace storage itself. Breaks when: Trace volume, retention or on-call load outgrows the team, or several teams need one consistent view. — hypothesis
- Host metrics and application logs without tracing. Good enough when: A few services where a slow request is easy to place from logs and dashboards. Breaks when: Requests cross many services and nobody can tell which call made them slow. — hypothesis

## Objections

_None recorded._

## Triggers

- Customer-facing latency or error incident
- Move to microservices
- Monitoring tool consolidation or renewal

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
