---
id: "app-runtime"
type: "category"
name: "Application runtime protection"
layer: "core"
vendors: 16
---

# Application runtime protection

WAF, bot controls, and RASP in front of or inside a running application. This is a production shield. It is not a code fix.

**Buyer question:** What stops an exploit against an application we have not patched yet?

**Usual owner:** AppSec or the edge team, and they will argue about which.

**Budget source:** WAF or application edge. Sometimes bundled with a CDN.

## Owning seats

- AppSec lead (`appsec`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Cloudflare: Application edge and WAF conversations often start here. Not an AppSec scanner and not an identity governance suite.
- Contrast Security: Contrast markets runtime application security: instrumentation inside the app for testing and for application detection and response (ADR). It says Gartner's 2026 AppSec Hype Cycle names it a Sample Vendor for ADR (vendor-reported).
- Raven: Palo Alto company founded 2023 that protects cloud-native applications at runtime, blocking exploits from how code actually executes in production. A Runtime AI-Agents module finds agents running inside production applications, monitors their behavior and can block unsafe actions.
- RunSafe Security: Based in McLean, Virginia, United States. Hardens compiled software (including embedded and OT code) against memory-based exploits without code changes, plus SBOM and monitoring.
- Zimperium: Based in Dallas, Texas, United States. Mobile security vendor: mobile threat defense for devices and an app protection suite for testing, shielding and runtime protection of iOS and Android apps. Owned by or acquired by Liberty Strategic Capital.
- Promon: Based in Oslo, Norway, founded 2006. Mobile app shielding that protects apps at runtime, including on rooted or jailbroken phones, without code changes.
- Guardsquare: Based in Leuven, Belgium, founded 2014. Mobile app protection, testing and threat monitoring for Android and iOS apps and SDKs (DexGuard, iXGuard, AppSweep, ThreatCast).
- Appdome: No-code platform that adds security and anti-fraud protections to Android and iOS apps at build time.
- PreEmptive: Build-time obfuscation and app protection for .NET, Java, Android and JavaScript to make reverse engineering harder.
- Oligo Security: Based in New York, United States, founded 2022. Runtime application security that watches library-level behavior in running apps to find exploitable open-source flaws and detect attacks, including in AI workloads.

## Vendors (adjacent)

- Salt Security
- Cequence
- Rein Security
- Arcjet
- Exein
- Sternum

## What buyers do instead

- CDN or cloud provider WAF rules. Good enough when: Public web apps with common attack patterns. Breaks when: Custom app logic, bots, or zero-days need deeper protection or tuning. — hypothesis
- Patch fast and accept the gap. Good enough when: A small app estate and a fast release process. Breaks when: A critical vulnerability lands in something that can't be patched quickly. — hypothesis

## Objections

_None recorded._

## Triggers

- Exploit of a known bug
- Bot abuse
- WAF renewal

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
