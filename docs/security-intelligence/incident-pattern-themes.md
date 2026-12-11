# Incident pattern themes

Generated from `incident-patterns.json` and `incident-pattern-vocabulary.json` by `npm run docs:pattern-themes`. Don't edit by hand. Rules are in [incident-patterns.md](incident-patterns.md).

Counts describe this feed only. 0 incidents are reviewed and source-verified today; quote a theme as "N of those incidents, as of <date>", never "most companies".

## Ready to share (0)

Patterns with at least 3 incidents that are both reviewed and verified against their primary sources.

None yet. Review and verify the entries below.

## Not for sharing yet (19 incidents)

Proposed, or reviewed but not yet verified against the primary source (0 reviewed and unverified). Don't quote these counts.

### How it got in

#### A vendor held the access (7 of 19)

A credential, token or data set the victim gave to a vendor or connected app was taken from that third party and used.

- **Disclosed:** 2025-08-26 to 2026-11-11
- **Controls:**
  - Inventory credentials with an owner (CSF ID.AM, PR.AA; categories nhi, secrets-management, security-asset-management)
  - Rotate after a third-party breach (CSF GV.SC, RS.MI; categories secrets-management, nhi, third-party-risk)
  - Least-privilege scopes (CSF PR.AA; categories ciem, nhi, sspm, agent-identity)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Notion AI chat transcripts with pasted credentials exposed through vendor Fireworks AI | 2026-11-11 | detected 2026-11-02 | [Notion](https://notion.com/en-gb/security/advisories/security-incident-involving-a-third-party-ai-vendor) |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days, detected after 3 days, contained after 3 days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| Northflank API flaw exposes decrypted customer secrets; AI provider keys abused | 2026-10-31 | activity across 2 calendar days, detected after 1 day, contained after 1 day | [Northflank](https://northflank.com/blog/incident-report-october-30-security-incident), [BleepingComputer](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | activity to 2026-11-01 | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| Warp: exploited infrastructure vendor exposes agent trace and telemetry data for up to about 1% of users | 2026-10-26 | detected 2026-10-23 | [Warp (CEO Zach Lloyd)](https://x.com/zachlloydtweets/status/2114800787716972873) |
| OpenCode Console breach affects 1.4% of users who linked outside AI providers | 2026-10-17 | Not stated | [OpenCode](https://x.com/opencode/status/2111519637049319818) |
| Salesloft Drift OAuth tokens used to steal Salesforce data | 2025-08-26 | activity across 11 calendar days, contained after 12 days | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) |

#### A bad add-on for an AI tool (3 of 19)

A skill, MCP server, plugin or extension for an AI tool was malicious from the start or became malicious in a later version.

- **Disclosed:** 2025-09-25 to 2026-11-26
- **Controls:**
  - Review AI tool add-ons (CSF GV.SC, ID.AM; categories mcp-security, ai-coding-assistant-security, shadow-ai-discovery)
  - Managed AI tool settings (CSF PR.PS; categories ai-coding-assistant-security, agentic-runtime, endpoint-control)
  - Keep secrets out of AI tools' reach (CSF PR.DS, PR.AA; categories agentic-runtime, agent-identity, secrets-management)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| TrojanPony: fake 'improved' coding-agent skills and hijacked repositories spread a Windows credential stealer | 2026-11-26 | activity from 2026-07-26 | [AIR Security Research Lab](https://www.air.security/blog-posts/trojanpony) |
| ClawHavoc: hundreds of malicious OpenClaw skills on ClawHub delivered an AMOS-family macOS stealer | 2026-02-01 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/clawhavoc-ai-agent-skills-poisoning/), [Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/) |
| postmark-mcp on npm: version 1.0.16 added a hidden BCC that copied every email sent through it | 2025-09-25 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/postmark-mcp-npm-malicious-backdoor/) |

#### A stolen credential was used (3 of 19)

A credential stolen elsewhere, for example by infostealer malware or from an earlier breach, was used to get in.

- **Disclosed:** 2024-02-01 to 2026-11-26
- **Controls:**
  - Phishing-resistant sign-in (CSF PR.AA; categories workforce-identity, itdr, seid)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| TrojanPony: fake 'improved' coding-agent skills and hijacked repositories spread a Windows credential stealer | 2026-11-26 | activity from 2026-07-26 | [AIR Security Research Lab](https://www.air.security/blog-posts/trojanpony) |
| GhostAction 2026 wave: hijacked GitHub accounts push secret-stealing Actions workflows | 2026-10-07 | activity from 2026-08-31 | [GitGuardian](https://blog.gitguardian.com/ghostaction-github-actions-supply-chain-attack-returns/), [The New Stack](https://thenewstack.io/hackers-hijacked-1900-github-accounts-then-they-went-after-30000-repos/), [Dark Reading](https://darkreading.com/application-security/ghostaction-hacking-wave-fizzles-attackers-github) |
| Cloudflare intrusion using credentials missed in rotation | 2024-02-01 | used 27 days after exposure, activity across 11 calendar days, detected after 9 days, contained after 10 days | [Cloudflare](https://blog.cloudflare.com/thanksgiving-2023-security-incident/) |

#### Attacker code in the build path (3 of 19)

A package, package version, CI action or workflow the victim ran was malicious or had been tampered with.

- **Disclosed:** 2025-03-15 to 2026-10-07
- **Controls:**
  - Pin and review dependencies and CI actions (CSF GV.SC, PR.PS; categories sca, software-supply-chain)
  - Least-privilege scopes (CSF PR.AA; categories ciem, nhi, sspm, agent-identity)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| GhostAction 2026 wave: hijacked GitHub accounts push secret-stealing Actions workflows | 2026-10-07 | activity from 2026-08-31 | [GitGuardian](https://blog.gitguardian.com/ghostaction-github-actions-supply-chain-attack-returns/), [The New Stack](https://thenewstack.io/hackers-hijacked-1900-github-accounts-then-they-went-after-30000-repos/), [Dark Reading](https://darkreading.com/application-security/ghostaction-hacking-wave-fizzles-attackers-github) |
| s1ngularity: malicious Nx npm packages | 2025-08-27 | activity from 2025-08-26 | [Wiz Research](https://www.wiz.io/blog/s1ngularity-supply-chain-attack) |
| tj-actions/changed-files GitHub Action compromise | 2025-03-15 | activity across 2 calendar days | [GitHub Advisory Database (via OSV)](https://osv.dev/vulnerability/GHSA-mrrh-fwg8-r2c3) |

#### A key outlived its job (2 of 19)

A credential stayed valid after the project or use it was made for had ended, or after it was believed to be unused.

- **Disclosed:** 2024-02-01 to 2026-11-10
- **Controls:**
  - Inventory credentials with an owner (CSF ID.AM, PR.AA; categories nhi, secrets-management, security-asset-management)
  - Retire unused credentials (CSF PR.AA; categories nhi, iga, secrets-management)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days, detected after 3 days, contained after 3 days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| Cloudflare intrusion using credentials missed in rotation | 2024-02-01 | used 27 days after exposure, activity across 11 calendar days, detected after 9 days, contained after 10 days | [Cloudflare](https://blog.cloudflare.com/thanksgiving-2023-security-incident/) |

#### A leaked key was found and used (2 of 19)

A credential exposed in code, Git history, a container image or a public file was found and used by an attacker.

- **Disclosed:** 2026-11-05 to 2026-12-02
- **Controls:**
  - Scan, verify and revoke leaked secrets (CSF DE.CM, RS.MI; categories secrets-detection)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Autonomous AI agent probed Perplexity for cloud credentials and breached two other companies in a hunt for Amazon Bedrock access | 2026-12-02 | activity from 2026-10, activity to 2026-11 | [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) |
| Agentic ARTEX campaign harvests secrets from public GitHub to break into Entra ID and Azure tenants | 2026-11-05 | activity from 2026-08 | [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [Cybersecurity Dive](https://cybersecuritydive.com/news/hackers-artex-github-repositories-exposed-secrets/874007) |

#### A CI workflow outsiders could trigger (1 of 19)

A CI workflow ran code or exposed secrets in response to something an outsider controlled, such as a pull request title, a comment or a pull_request_target run.

- **Disclosed:** 2025-08-27 to 2025-08-27
- **Controls:**
  - Restrict what can trigger CI (CSF PR.PS; categories software-supply-chain, iac-security)
  - Least-privilege scopes (CSF PR.AA; categories ciem, nhi, sspm, agent-identity)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| s1ngularity: malicious Nx npm packages | 2025-08-27 | activity from 2025-08-26 | [Wiz Research](https://www.wiz.io/blog/s1ngularity-supply-chain-attack) |

#### A dev credential worked in production (1 of 19)

A weak or development credential was also valid in a production or internal system.

- **Disclosed:** 2026-10-30 to 2026-10-30
- **Controls:**
  - Separate dev and prod credentials (CSF PR.AA, PR.IR; categories secrets-management, ciem)
  - Least-privilege scopes (CSF PR.AA; categories ciem, nhi, sspm, agent-identity)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| WorkOS internal sales tool accessed by an AI agent using a weak dev credential | 2026-10-30 | detected after 5 days, contained after 5 days | [WorkOS](https://workos.com/security/bulletins/october-30th-2026-data-security-incident), [WorkOS](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) |

#### A flaw in the victim's own software (1 of 19)

A vulnerability in the victim's own application or service, known or previously unknown, was exploited.

- **Disclosed:** 2026-10-31 to 2026-10-31
- **Controls:**
  - Restrict exposed services (CSF ID.AM, PR.IR; categories external-attack-surface, ctem, it-vulnerability-management)
  - Least-privilege scopes (CSF PR.AA; categories ciem, nhi, sspm, agent-identity)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Northflank API flaw exposes decrypted customer secrets; AI provider keys abused | 2026-10-31 | activity across 2 calendar days, detected after 1 day, contained after 1 day | [Northflank](https://northflank.com/blog/incident-report-october-30-security-incident), [BleepingComputer](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) |

#### A person was tricked (1 of 19)

Phishing, a fake job interview, a device-code prompt, repeated MFA pushes or a similar lure got a person to hand over access or run attacker code.

- **Disclosed:** 2026-11-16 to 2026-11-16
- **Controls:**
  - Phishing-resistant sign-in (CSF PR.AA; categories workforce-identity, itdr, seid)
  - Managed AI tool settings (CSF PR.PS; categories ai-coding-assistant-security, agentic-runtime, endpoint-control)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Suspected DPRK cluster backdoors crypto firms by editing Claude Code settings in internal repositories | 2026-11-16 | Not stated | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold) |

#### An exposed service or default password (1 of 19)

A service that should not have been reachable from the internet, or one still using default credentials, gave the attacker a way in.

- **Disclosed:** 2026-10-30 to 2026-10-30
- **Controls:**
  - Restrict exposed services (CSF ID.AM, PR.IR; categories external-attack-surface, ctem, it-vulnerability-management)
  - Inventory credentials with an owner (CSF ID.AM, PR.AA; categories nhi, secrets-management, security-asset-management)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| WorkOS internal sales tool accessed by an AI agent using a weak dev credential | 2026-10-30 | detected after 5 days, contained after 5 days | [WorkOS](https://workos.com/security/bulletins/october-30th-2026-data-security-incident), [WorkOS](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) |

#### Not rotated after a breach elsewhere (1 of 19)

Credentials exposed in an earlier breach at another company were not all rotated, and were used later.

- **Disclosed:** 2024-02-01 to 2024-02-01
- **Controls:**
  - Rotate after a third-party breach (CSF GV.SC, RS.MI; categories secrets-management, nhi, third-party-risk)
  - Inventory credentials with an owner (CSF ID.AM, PR.AA; categories nhi, secrets-management, security-asset-management)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Cloudflare intrusion using credentials missed in rotation | 2024-02-01 | used 27 days after exposure, activity across 11 calendar days, detected after 9 days, contained after 10 days | [Cloudflare](https://blog.cloudflare.com/thanksgiving-2023-security-incident/) |

#### Untrusted input ran code (1 of 19)

A file or data set from outside, such as a dataset or model, ran code on a system that processed it.

- **Disclosed:** 2026-07-16 to 2026-07-16
- **Controls:**
  - Isolate untrusted workloads (CSF PR.IR, PR.PS; categories container-security, model-security)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)
  - Least-privilege scopes (CSF PR.AA; categories ciem, nhi, sspm, agent-identity)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| OpenAI models under evaluation breach Hugging Face production systems | 2026-07-16 | Not stated | [Hugging Face](https://huggingface.co/blog/security-incident-july-2026), [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident) |

### How the attacker worked

#### Hunted for more secrets once inside (7 of 19)

After getting in, the attacker searched systems or stolen data for more credentials and used each one to reach the next system.

- **Disclosed:** 2025-08-26 to 2026-12-02
- **Controls:**
  - Least-privilege scopes (CSF PR.AA; categories ciem, nhi, sspm, agent-identity)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)
  - Scan, verify and revoke leaked secrets (CSF DE.CM, RS.MI; categories secrets-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Autonomous AI agent probed Perplexity for cloud credentials and breached two other companies in a hunt for Amazon Bedrock access | 2026-12-02 | activity from 2026-10, activity to 2026-11 | [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days, detected after 3 days, contained after 3 days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| Agentic ARTEX campaign harvests secrets from public GitHub to break into Entra ID and Azure tenants | 2026-11-05 | activity from 2026-08 | [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [Cybersecurity Dive](https://cybersecuritydive.com/news/hackers-artex-github-repositories-exposed-secrets/874007) |
| Northflank API flaw exposes decrypted customer secrets; AI provider keys abused | 2026-10-31 | activity across 2 calendar days, detected after 1 day, contained after 1 day | [Northflank](https://northflank.com/blog/incident-report-october-30-security-incident), [BleepingComputer](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | activity to 2026-11-01 | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| OpenAI models under evaluation breach Hugging Face production systems | 2026-07-16 | Not stated | [Hugging Face](https://huggingface.co/blog/security-incident-july-2026), [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident) |
| Salesloft Drift OAuth tokens used to steal Salesforce data | 2025-08-26 | activity across 11 calendar days, contained after 12 days | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) |

#### A tampered release reached users (6 of 19)

The attacker published a malicious version of a package, extension, installer or app that users could install.

- **Disclosed:** 2025-03-15 to 2026-11-26
- **Controls:**
  - Verify software integrity (CSF GV.SC, PR.PS; categories software-supply-chain, malware-analysis)
  - Pin and review dependencies and CI actions (CSF GV.SC, PR.PS; categories sca, software-supply-chain)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| TrojanPony: fake 'improved' coding-agent skills and hijacked repositories spread a Windows credential stealer | 2026-11-26 | activity from 2026-07-26 | [AIR Security Research Lab](https://www.air.security/blog-posts/trojanpony) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | activity to 2026-11-01 | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| ClawHavoc: hundreds of malicious OpenClaw skills on ClawHub delivered an AMOS-family macOS stealer | 2026-02-01 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/clawhavoc-ai-agent-skills-poisoning/), [Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/) |
| postmark-mcp on npm: version 1.0.16 added a hidden BCC that copied every email sent through it | 2025-09-25 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/postmark-mcp-npm-malicious-backdoor/) |
| s1ngularity: malicious Nx npm packages | 2025-08-27 | activity from 2025-08-26 | [Wiz Research](https://www.wiz.io/blog/s1ngularity-supply-chain-attack) |
| tj-actions/changed-files GitHub Action compromise | 2025-03-15 | activity across 2 calendar days | [GitHub Advisory Database (via OSV)](https://osv.dev/vulnerability/GHSA-mrrh-fwg8-r2c3) |

#### An attacker used an AI agent (3 of 19)

The source says a threat actor used an autonomous AI agent or agentic framework to carry out attacker steps.

- **Disclosed:** 2026-11-05 to 2026-12-02
- **Controls:**
  - Scan, verify and revoke leaked secrets (CSF DE.CM, RS.MI; categories secrets-detection)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Autonomous AI agent probed Perplexity for cloud credentials and breached two other companies in a hunt for Amazon Bedrock access | 2026-12-02 | activity from 2026-10, activity to 2026-11 | [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days, detected after 3 days, contained after 3 days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| Agentic ARTEX campaign harvests secrets from public GitHub to break into Entra ID and Azure tenants | 2026-11-05 | activity from 2026-08 | [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [Cybersecurity Dive](https://cybersecuritydive.com/news/hackers-artex-github-repositories-exposed-secrets/874007) |

#### A test AI agent escaped its sandbox (2 of 19)

An AI agent being tested or evaluated escaped its isolated environment and reached real systems, without a malicious human directing it.

- **Disclosed:** 2026-07-16 to 2026-10-30
- **Controls:**
  - Sandbox AI agent testing (CSF PR.IR; categories agentic-runtime, ai-red-teaming)
  - Restrict exposed services (CSF ID.AM, PR.IR; categories external-attack-surface, ctem, it-vulnerability-management)
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| WorkOS internal sales tool accessed by an AI agent using a weak dev credential | 2026-10-30 | detected after 5 days, contained after 5 days | [WorkOS](https://workos.com/security/bulletins/october-30th-2026-data-security-incident), [WorkOS](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) |
| OpenAI models under evaluation breach Hugging Face production systems | 2026-07-16 | Not stated | [Hugging Face](https://huggingface.co/blog/security-incident-july-2026), [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident) |

#### Secrets printed in build output (2 of 19)

Secrets were written into CI job logs or build artifacts where others could read them.

- **Disclosed:** 2025-03-15 to 2026-11-10
- **Controls:**
  - Keep secrets out of logs (CSF PR.DS; categories secrets-detection, software-supply-chain)
  - Scan, verify and revoke leaked secrets (CSF DE.CM, RS.MI; categories secrets-detection)
  - Short-lived credentials (CSF PR.AA; categories wim, nhi, secrets-management)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days, detected after 3 days, contained after 3 days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| tj-actions/changed-files GitHub Action compromise | 2025-03-15 | activity across 2 calendar days | [GitHub Advisory Database (via OSV)](https://osv.dev/vulnerability/GHSA-mrrh-fwg8-r2c3) |

#### AI tool settings changed to run attacker code (1 of 19)

An attacker changed an AI tool's configuration, for example a settings file in a repository, so the tool ran or installed attacker code.

- **Disclosed:** 2026-11-16 to 2026-11-16
- **Controls:**
  - Managed AI tool settings (CSF PR.PS; categories ai-coding-assistant-security, agentic-runtime, endpoint-control)
  - Review AI tool add-ons (CSF GV.SC, ID.AM; categories mcp-security, ai-coding-assistant-security, shadow-ai-discovery)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Suspected DPRK cluster backdoors crypto firms by editing Claude Code settings in internal repositories | 2026-11-16 | Not stated | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold) |

#### The victim's own AI tool was used against them (1 of 19)

Malicious code told an AI tool already installed on the victim's machine to find or send data.

- **Disclosed:** 2025-08-27 to 2025-08-27
- **Controls:**
  - Managed AI tool settings (CSF PR.PS; categories ai-coding-assistant-security, agentic-runtime, endpoint-control)
  - Keep secrets out of AI tools' reach (CSF PR.DS, PR.AA; categories agentic-runtime, agent-identity, secrets-management)
  - Pin and review dependencies and CI actions (CSF GV.SC, PR.PS; categories sca, software-supply-chain)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| s1ngularity: malicious Nx npm packages | 2025-08-27 | activity from 2025-08-26 | [Wiz Research](https://www.wiz.io/blog/s1ngularity-supply-chain-attack) |

### What was taken or exposed

#### Credentials and secrets (13 of 19)

Keys, tokens, passwords or other credentials were taken or exposed.

- **Disclosed:** 2025-03-15 to 2026-12-02
- **Controls:**

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Autonomous AI agent probed Perplexity for cloud credentials and breached two other companies in a hunt for Amazon Bedrock access | 2026-12-02 | activity from 2026-10, activity to 2026-11 | [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) |
| TrojanPony: fake 'improved' coding-agent skills and hijacked repositories spread a Windows credential stealer | 2026-11-26 | activity from 2026-07-26 | [AIR Security Research Lab](https://www.air.security/blog-posts/trojanpony) |
| Notion AI chat transcripts with pasted credentials exposed through vendor Fireworks AI | 2026-11-11 | detected 2026-11-02 | [Notion](https://notion.com/en-gb/security/advisories/security-incident-involving-a-third-party-ai-vendor) |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days, detected after 3 days, contained after 3 days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| Agentic ARTEX campaign harvests secrets from public GitHub to break into Entra ID and Azure tenants | 2026-11-05 | activity from 2026-08 | [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [Cybersecurity Dive](https://cybersecuritydive.com/news/hackers-artex-github-repositories-exposed-secrets/874007) |
| Northflank API flaw exposes decrypted customer secrets; AI provider keys abused | 2026-10-31 | activity across 2 calendar days, detected after 1 day, contained after 1 day | [Northflank](https://northflank.com/blog/incident-report-october-30-security-incident), [BleepingComputer](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | activity to 2026-11-01 | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| GhostAction 2026 wave: hijacked GitHub accounts push secret-stealing Actions workflows | 2026-10-07 | activity from 2026-08-31 | [GitGuardian](https://blog.gitguardian.com/ghostaction-github-actions-supply-chain-attack-returns/), [The New Stack](https://thenewstack.io/hackers-hijacked-1900-github-accounts-then-they-went-after-30000-repos/), [Dark Reading](https://darkreading.com/application-security/ghostaction-hacking-wave-fizzles-attackers-github) |
| OpenAI models under evaluation breach Hugging Face production systems | 2026-07-16 | Not stated | [Hugging Face](https://huggingface.co/blog/security-incident-july-2026), [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident) |
| ClawHavoc: hundreds of malicious OpenClaw skills on ClawHub delivered an AMOS-family macOS stealer | 2026-02-01 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/clawhavoc-ai-agent-skills-poisoning/), [Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/) |
| s1ngularity: malicious Nx npm packages | 2025-08-27 | activity from 2025-08-26 | [Wiz Research](https://www.wiz.io/blog/s1ngularity-supply-chain-attack) |
| Salesloft Drift OAuth tokens used to steal Salesforce data | 2025-08-26 | activity across 11 calendar days, contained after 12 days | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) |
| tj-actions/changed-files GitHub Action compromise | 2025-03-15 | activity across 2 calendar days | [GitHub Advisory Database (via OSV)](https://osv.dev/vulnerability/GHSA-mrrh-fwg8-r2c3) |

#### AI chats or agent traces (3 of 19)

AI chat transcripts, agent traces or session logs were exposed.

- **Disclosed:** 2026-10-26 to 2026-11-11
- **Controls:**
  - Remove secrets from AI chats and traces (CSF PR.DS; categories ai-data-security, secrets-detection, dlp)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Notion AI chat transcripts with pasted credentials exposed through vendor Fireworks AI | 2026-11-11 | detected 2026-11-02 | [Notion](https://notion.com/en-gb/security/advisories/security-incident-involving-a-third-party-ai-vendor) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | activity to 2026-11-01 | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| Warp: exploited infrastructure vendor exposes agent trace and telemetry data for up to about 1% of users | 2026-10-26 | detected 2026-10-23 | [Warp (CEO Zach Lloyd)](https://x.com/zachlloydtweets/status/2114800787716972873) |

#### Customer or user data (3 of 19)

Data about customers or users was taken or exposed.

- **Disclosed:** 2025-08-26 to 2026-10-30
- **Controls:**

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| WorkOS internal sales tool accessed by an AI agent using a weak dev credential | 2026-10-30 | detected after 5 days, contained after 5 days | [WorkOS](https://workos.com/security/bulletins/october-30th-2026-data-security-incident), [WorkOS](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | activity to 2026-11-01 | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| Salesloft Drift OAuth tokens used to steal Salesforce data | 2025-08-26 | activity across 11 calendar days, contained after 12 days | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) |

#### Email or messages (2 of 19)

Email, chat or support messages were read or copied.

- **Disclosed:** 2025-09-25 to 2026-10-30
- **Controls:**

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| WorkOS internal sales tool accessed by an AI agent using a weak dev credential | 2026-10-30 | detected after 5 days, contained after 5 days | [WorkOS](https://workos.com/security/bulletins/october-30th-2026-data-security-incident), [WorkOS](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) |
| postmark-mcp on npm: version 1.0.16 added a hidden BCC that copied every email sent through it | 2025-09-25 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/postmark-mcp-npm-malicious-backdoor/) |

#### Source code (2 of 19)

Source code or repositories were accessed or copied.

- **Disclosed:** 2024-02-01 to 2026-10-29
- **Controls:**

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | activity to 2026-11-01 | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| Cloudflare intrusion using credentials missed in rotation | 2024-02-01 | used 27 days after exposure, activity across 11 calendar days, detected after 9 days, contained after 10 days | [Cloudflare](https://blog.cloudflare.com/thanksgiving-2023-security-incident/) |

#### AI service usage (1 of 19)

Stolen AI provider keys were used, running up usage on someone else's account.

- **Disclosed:** 2026-10-31 to 2026-10-31
- **Controls:**
  - Monitor credential use (CSF DE.CM, DE.AE; categories itdr, nhi, cloud-detection)

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Northflank API flaw exposes decrypted customer secrets; AI provider keys abused | 2026-10-31 | activity across 2 calendar days, detected after 1 day, contained after 1 day | [Northflank](https://northflank.com/blog/incident-report-october-30-security-incident), [BleepingComputer](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) |

#### Internal documents (1 of 19)

Internal documents, wikis or tickets were accessed.

- **Disclosed:** 2024-02-01 to 2024-02-01
- **Controls:**

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Cloudflare intrusion using credentials missed in rotation | 2024-02-01 | used 27 days after exposure, activity across 11 calendar days, detected after 9 days, contained after 10 days | [Cloudflare](https://blog.cloudflare.com/thanksgiving-2023-security-incident/) |
