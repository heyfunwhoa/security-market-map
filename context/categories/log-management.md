---
id: "log-management"
type: "category"
name: "Log management and analytics"
layer: "core"
vendors: 2
---

# Log management and analytics

Collect, process, store, search and archive log events from hosts, containers, cloud services and applications for troubleshooting and audit. A security information and event management (SIEM) product may read the same logs for threat detection, but detection content and security investigation are separate jobs.

**Buyer question:** Can we keep and search the logs we need to troubleshoot and audit, at a cost we can control?

**Usual owner:** Platform engineering or SRE; security teams are frequent secondary users.

**Budget source:** Engineering or platform operations; sometimes shared with security when one pipeline feeds both. Verify with the buyer.

## Owning seats

- DevOps / platform engineering (`platform`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Datadog: Observability and security vendor. This map covers its secret scanning and, as a KRU-398 pilot, its APM, log management and incident management documentation. Research candidate; see product-level evidence and scope.
- Scanner: Security data lake that indexes logs where they already sit, mainly object storage such as S3, to give fast full-text search, continuous detections and long retention alongside or instead of a SIEM, with an MCP server for AI agents.

## Vendors (adjacent)

_None recorded._

## What buyers do instead

- Self-run open-source log stack. Good enough when: Moderate log volume and engineers who own indexing, storage and upgrades. Breaks when: Volume, retention rules or cluster operations cost more time than the team has. — hypothesis
- Cloud provider logging services. Good enough when: Most workloads run in one cloud and its log tools answer the common questions. Breaks when: Logs span several clouds, on-premises systems and SaaS, or need one search and retention policy. — hypothesis

## Objections

_None recorded._

## Triggers

- Log volume or cost spike
- Retention or audit requirement
- Monitoring or SIEM migration

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
