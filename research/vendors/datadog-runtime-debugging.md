# Datadog APM: release regressions and live debugging

**Buyer question.** Checkout errors increased during a release. Can the on-call engineer identify the affected version and endpoint, then see what happened inside the failing request?

**Where it fits.** Datadog is the vendor. This profile extends the existing `datadog-apm` product under `datadog`. The relevant workflow starts when a deployed backend receives traffic. Platform engineering may own the monitoring setup while an application engineer diagnoses the failure. [Atlas vendor record](https://security-market-map.vercel.app/vendors/datadog) · [Existing APM catalog record](../../lib/data/observability-pilot.ts)

| When | What Datadog documents | What the engineer gets |
| --- | --- | --- |
| A new version takes traffic | Watchdog compares releases for new kinds of errors or increased error rates. Sparse, transient or familiar errors can escape a flag. | A flagged version and affected services or endpoints. [Watchdog, overview and troubleshooting](https://docs.datadoghq.com/watchdog/faulty_deployment_detection.md) |
| An exception occurs | Exception Replay captures the call stack and local values on supported APM exceptions. It requires an instrumented service and the Datadog Agent. Captures are rate-limited. | An exception snapshot in Error Tracking. The docs list Java, Python, .NET and PHP for this feature. [Exception Replay, overview and setup](https://docs.datadoghq.com/tracing/error_tracking/exception_replay.md) |
| The engineer needs a specific value | Live Debugger can place an expiring, conditional logpoint at a supported code location in the running program. | The values at that point when a matching request reaches it. This also gives the engineer a way to investigate incorrect results that never throw an exception. [Live Debugger, overview](https://docs.datadoghq.com/tracing/live_debugger.md) |

**When it overlaps.** A buyer evaluating Hud's rollout checks could ask whether Watchdog already identifies their bad releases precisely enough. A buyer evaluating Lightrun snapshots could compare the two tools on the same line and condition. These are two separate decisions. [Hud rollout monitoring](https://docs.hud.io/docs/what-you-can-do-with-hud) · [Lightrun snapshots](https://docs.lightrun.com/actions/snapshots/)

**Pilot question.** Use one staging release with an increased error rate and one discounted order that succeeds with the wrong amount. Record what Watchdog flags, what Replay captures automatically, and what requires an engineer to place a logpoint. Confirm support per feature in the team's language, region and subscription.

**Evidence.** Primary Datadog documentation, observed and last checked 2026-12-06. Publication dates unknown. Product behavior is vendor-reported. Entitlement, overhead and time to diagnosis for a specific service remain open. [Research status and related profiles](../../docs/market-research/competitive-intelligence-playbook.md#production-reliability-profiles)
