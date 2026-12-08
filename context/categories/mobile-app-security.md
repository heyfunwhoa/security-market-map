---
id: "mobile-app-security"
type: "category"
name: "Mobile app security"
layer: "core"
vendors: 10
---

# Mobile app security

Testing and protecting the iOS and Android apps a company ships to customers: scanning compiled builds for flaws and data leaks, and shielding the app once it runs on phones the company does not control (obfuscation, anti-tamper, jailbreak and root detection, runtime self-protection). Securing employees' own phones is mobile threat defense, an endpoint category, not this one.

**Buyer question:** Can someone reverse, tamper with, or pull data out of our app once it is on a customer's phone?

**Usual owner:** AppSec with the mobile engineering lead; fraud teams often co-own shielding in banking and payments.

**Budget source:** Application security or mobile engineering. Fraud or digital channels budget in banks.

## Owning seats

- AppSec lead (`appsec`)

## Who vendors sell to

- None recorded.

## Vendors (primary)

- Zimperium: Based in Dallas, Texas, United States. Mobile security vendor: mobile threat defense for devices and an app protection suite for testing, shielding and runtime protection of iOS and Android apps. Owner: Liberty Strategic Capital (about $525M, announced Mar 2022; SoftBank Corp. remains a minority investor).
- Promon: Based in Oslo, Norway, founded 2006. Mobile app shielding that protects apps at runtime, including on rooted or jailbroken phones, without code changes.
- NowSecure: Mobile app security testing of compiled iOS and Android apps on real devices, plus expert testing services.
- Guardsquare: Based in Leuven, Belgium, founded 2014. Mobile app protection, testing and threat monitoring for Android and iOS apps and SDKs (DexGuard, iXGuard, AppSweep, ThreatCast).
- Appdome: No-code platform that adds security and anti-fraud protections to Android and iOS apps at build time.
- Appknox: Based in Singapore, founded 2014. Mobile application security testing that finds vulnerabilities in iOS and Android apps, with SBOM output.

## Vendors (adjacent)

- Data Theorem
- iVerify
- PreEmptive
- Lookout

## What buyers do instead

- Run the existing SAST and DAST tools on the mobile code and its APIs. Good enough when: The app is a thin client and the risk sits in the backend APIs. Breaks when: The compiled build, on-device storage, and tampering on rooted or jailbroken phones are never tested. — hypothesis
- Rely on app store review, OS sandboxing and platform attestation. Good enough when: Low-value apps with no payments or sensitive data on the device. Breaks when: Repackaged or cloned apps, fraud, or a regulator requires in-app protection and evidence. — hypothesis

## Objections

_None recorded._

## Triggers

- New mobile banking or payments feature
- App store or regulator review
- Cloned or repackaged app found
- MASVS or PCI MPoC requirement

_Vendor positioning is vendor-reported unless a claim says otherwise. A shared category is not proof of direct competition._
