# Dynatrace Live Debugger

**Buyer question.** A checkout request returns the wrong discount without throwing an error. Can the developer inspect the calculation the next time it happens while other customers continue checking out?

**Where it fits.** Dynatrace is the vendor. Live Debugger is a code-monitoring feature. A platform team enables it for selected services. An application developer selects an executable line and places a non-breaking breakpoint. When execution reaches that line, Dynatrace can capture the call stack and variable values while the service continues running. [Live Debugger, prerequisites and activation](https://docs.dynatrace.com/docs/observe/application-observability/live-debugger)

**What determines the evidence.** A condition can restrict snapshots to the affected requests. Dynatrace's tutorial explains why this matters: a busy endpoint can exhaust the hit limit on healthy requests. The documented setup uses a Dynatrace SaaS subscription with Code Monitoring and enabled OneAgent code modules for Java or Node.js. Initial activation includes restarting the affected process. An individual breakpoint can then collect a snapshot without a service redeploy. [Conditional breakpoint tutorial](https://docs.dynatrace.com/docs/observe/application-observability/live-debugger/conditional-breakpoints-use-case) · [Live Debugger, activation and billing](https://docs.dynatrace.com/docs/observe/application-observability/live-debugger)

**When it overlaps.** Lightrun also documents selecting a live code location to capture values without pausing the service. Both belong in an evaluation where the requirement is to inspect a particular request at a particular line. [Lightrun snapshots](https://docs.lightrun.com/actions/snapshots/)

**Pilot question.** In staging, limit a checkout snapshot to a rare combination of order type and discount. Can an appropriately permissioned developer capture the relevant inputs before expiry or hit limits? Check which values are visible to each role and the effort to enable the first service.

**Evidence.** Primary Dynatrace documentation, observed and last checked 2026-12-06. The overview was updated 2026-11-30 and the tutorial was published 2026-11-30. Workload-specific cost, runtime overhead and capture success remain open. [Research status and related profiles](../../docs/market-research/competitive-intelligence-playbook.md#production-reliability-profiles)
