# Incident pattern themes

Generated from `incident-patterns.json` and `incident-pattern-vocabulary.json` by `npm run docs:pattern-themes`. Don't edit by hand. Rules are in [incident-patterns.md](incident-patterns.md).

Counts describe this feed only. 0 incidents have reviewed patterns today; quote a theme as "N of those incidents, as of <date>", never "most companies".

## Ready to share (0)

Patterns with at least 3 reviewed incidents.

None yet. Review the proposed links below.

## Proposed, not for sharing (19 incidents)

A preview of what review would produce. Don't quote these counts until the links are reviewed.

### A vendor held the access (7 of 19)

A credential, token or data set the victim gave to a vendor or connected app was taken from that third party and used.

- **Operator:** Which keys, tokens and data sets have we handed to vendors, and could we revoke each one today?
- **Business:** If one of our vendors is breached tomorrow, how much of our access goes with it?
- **Seller:** When a vendor tells you they were breached, how do you find every credential you gave them?
- **Controls:** Inventory credentials with an owner; Rotate after a third-party breach; Least-privilege scopes; Monitor credential use
- **Disclosed:** 2025-08-26 to 2026-11-11

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Notion AI chat transcripts with pasted credentials exposed through vendor Fireworks AI | 2026-11-11 | detected 2026-11 | [Notion](https://notion.com/en-gb/security/advisories/security-incident-involving-a-third-party-ai-vendor) |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| Northflank API flaw exposes decrypted customer secrets; AI provider keys abused | 2026-10-31 | activity from 2026-10-30 | [Northflank](https://northflank.com/blog/incident-report-october-30-security-incident), [BleepingComputer](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | Not stated | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| Warp: exploited infrastructure vendor exposes agent trace and telemetry data for up to about 1% of users | 2026-10-26 | Not stated | [Warp (CEO Zach Lloyd)](https://x.com/zachlloydtweets/status/2114800787716972873) |
| OpenCode Console breach affects 1.4% of users who linked outside AI providers | 2026-10-17 | Not stated | [OpenCode](https://x.com/opencode/status/2111519637049319818) |
| Salesloft Drift OAuth tokens used to steal Salesforce data | 2025-08-26 | activity across 11 calendar days, contained after 12 days | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) |

### A bad add-on for an AI tool (4 of 19)

A skill, MCP server, plugin or extension for an AI tool was malicious from the start or became malicious in a later version.

- **Operator:** Which skills, MCP servers and extensions do our AI tools load, and who approved them?
- **Business:** Do we review AI tool add-ons the way we review other software we install?
- **Seller:** How do your teams pick the skills, MCP servers and plugins their AI tools use?
- **Controls:** Review AI tool add-ons; Managed AI tool settings; Keep secrets out of AI tools' reach
- **Disclosed:** 2025-09-25 to 2026-11-26

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| TrojanPony: fake 'improved' coding-agent skills and hijacked repositories spread a Windows credential stealer | 2026-11-26 | activity from 2026-07 | [AIR Security Research Lab](https://www.air.security/blog-posts/trojanpony) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | Not stated | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| ClawHavoc: hundreds of malicious OpenClaw skills on ClawHub delivered an AMOS-family macOS stealer | 2026-02-01 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/clawhavoc-ai-agent-skills-poisoning/), [Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/openclaw-ai-supply-chain-risk/) |
| postmark-mcp on npm: version 1.0.16 added a hidden BCC that copied every email sent through it | 2025-09-25 | Not stated | [Koi Security (now part of Palo Alto Networks)](https://www.paloaltonetworks.com/blog/security-operations/postmark-mcp-npm-malicious-backdoor/) |

### An AI agent did the attacking (4 of 19)

The source says an autonomous AI agent or agent framework carried out attacker steps.

- **Operator:** If finding and using a leaked key now takes minutes, how fast do we revoke one?
- **Business:** Are our response times built for attackers working at machine speed?
- **Seller:** From the moment a key leaks, how long until you know it's being used?
- **Controls:** Scan, verify and revoke leaked secrets; Short-lived credentials; Monitor credential use
- **Disclosed:** 2026-07-16 to 2026-12-02

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Autonomous AI agent probed Perplexity for cloud credentials and breached two other companies in a hunt for Amazon Bedrock access | 2026-12-02 | activity from 2026-10, activity to 2026-11 | [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) |
| Agentic ARTEX campaign harvests secrets from public GitHub to break into Entra ID and Azure tenants | 2026-11-05 | activity from 2026-08 | [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [Cybersecurity Dive](https://cybersecuritydive.com/news/hackers-artex-github-repositories-exposed-secrets/874007) |
| WorkOS internal sales tool accessed by an AI agent using a weak dev credential | 2026-10-30 | detected after 5 days | [WorkOS](https://workos.com/security/bulletins/october-30th-2026-data-security-incident), [WorkOS](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) |
| OpenAI models under evaluation breach Hugging Face production systems | 2026-07-16 | Not stated | [Hugging Face](https://huggingface.co/blog/security-incident-july-2026), [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident) |

### Attacker code in the build path (4 of 19)

A package, package version, CI action or workflow the victim ran was malicious or had been tampered with.

- **Operator:** Are our dependencies and CI actions pinned, and what can an install script or workflow reach?
- **Business:** How much of our build runs code we didn't write and haven't checked?
- **Seller:** How do you decide which packages and CI actions get to run in your builds?
- **Controls:** Pin and review dependencies and CI actions; Least-privilege scopes; Short-lived credentials
- **Disclosed:** 2025-03-15 to 2026-11-26

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| TrojanPony: fake 'improved' coding-agent skills and hijacked repositories spread a Windows credential stealer | 2026-11-26 | activity from 2026-07 | [AIR Security Research Lab](https://www.air.security/blog-posts/trojanpony) |
| GhostAction 2026 wave: hijacked GitHub accounts push secret-stealing Actions workflows | 2026-10-07 | activity from 2026-08-31 | [GitGuardian](https://blog.gitguardian.com/ghostaction-github-actions-supply-chain-attack-returns/), [The New Stack](https://thenewstack.io/hackers-hijacked-1900-github-accounts-then-they-went-after-30000-repos/), [Dark Reading](https://darkreading.com/application-security/ghostaction-hacking-wave-fizzles-attackers-github) |
| s1ngularity: malicious Nx npm packages | 2025-08-27 | activity from 2025-08-26 | [Wiz Research](https://www.wiz.io/blog/s1ngularity-supply-chain-attack) |
| tj-actions/changed-files GitHub Action compromise | 2025-03-15 | Not stated | [GitHub Advisory Database (via OSV)](https://osv.dev/vulnerability/GHSA-mrrh-fwg8-r2c3) |

### AI chats or session logs exposed (3 of 19)

AI chat transcripts, agent traces or session logs were exposed, sometimes with credentials pasted or captured inside them.

- **Operator:** Where are our AI chats and agent traces stored, for how long, and are secrets removed?
- **Business:** Do we treat AI chat history as the sensitive data it often is?
- **Seller:** Where do your AI tools keep chat and session history, and does anything scan it?
- **Controls:** Remove secrets from AI chats and traces; Scan, verify and revoke leaked secrets; Rotate after a third-party breach
- **Disclosed:** 2026-10-26 to 2026-11-11

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Notion AI chat transcripts with pasted credentials exposed through vendor Fireworks AI | 2026-11-11 | detected 2026-11 | [Notion](https://notion.com/en-gb/security/advisories/security-incident-involving-a-third-party-ai-vendor) |
| Cursor: vendor-held access key exposed at Fireworks leads to credential theft and a tampered Claude Code extension | 2026-10-29 | Not stated | [Cursor](https://cursor.com/blog/security-incident-update), [Dark Reading](https://darkreading.com/application-security/cursor-malicious-claude-code-extension-third-party-breach) |
| Warp: exploited infrastructure vendor exposes agent trace and telemetry data for up to about 1% of users | 2026-10-26 | Not stated | [Warp (CEO Zach Lloyd)](https://x.com/zachlloydtweets/status/2114800787716972873) |

### A key leaked in code was found and used (2 of 19)

A credential in public code, a repository or Git history was found and used by an attacker.

- **Operator:** Do we scan Git history, not just the latest commit, and revoke what we find?
- **Business:** If a key we leaked years ago still works, whose job is it to know?
- **Seller:** When a secret turns up in code, how do you check whether it still works?
- **Controls:** Scan, verify and revoke leaked secrets; Short-lived credentials; Monitor credential use
- **Disclosed:** 2026-11-05 to 2026-12-02

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Autonomous AI agent probed Perplexity for cloud credentials and breached two other companies in a hunt for Amazon Bedrock access | 2026-12-02 | activity from 2026-10, activity to 2026-11 | [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) |
| Agentic ARTEX campaign harvests secrets from public GitHub to break into Entra ID and Azure tenants | 2026-11-05 | activity from 2026-08 | [Microsoft Threat Intelligence](https://www.microsoft.com/en-us/security/blog/2026/11/05/threat-actors-use-agentic-ai-tooling-to-find-and-abuse-exposed-secrets/), [Cybersecurity Dive](https://cybersecuritydive.com/news/hackers-artex-github-repositories-exposed-secrets/874007) |

### A key outlived its job (2 of 19)

A credential stayed valid after the project or use it was made for had ended, or after it was believed to be unused.

- **Operator:** Do we know which credentials have no current owner or use, and do they still work?
- **Business:** How many working keys do we have that nobody is responsible for?
- **Seller:** How do you find keys that still work but no longer have a job?
- **Controls:** Inventory credentials with an owner; Retire unused credentials; Short-lived credentials
- **Disclosed:** 2024-02-01 to 2026-11-10

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| Cloudflare intrusion using credentials missed in rotation | 2024-02-01 | activity across 4 calendar days | [Cloudflare](https://blog.cloudflare.com/thanksgiving-2023-security-incident/) |

### Secrets printed in build output (2 of 19)

Secrets were written into CI job logs or build artifacts where others could read them.

- **Operator:** Would we notice if a build step printed a secret into a log anyone can read?
- **Business:** Are our build logs treated as sensitive data, or as public?
- **Seller:** Who can read your CI logs today, and are they scanned for secrets?
- **Controls:** Keep secrets out of logs; Scan, verify and revoke leaked secrets; Short-lived credentials
- **Disclosed:** 2025-03-15 to 2026-11-10

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Barracuda: unretired cloud key held by a breached AI vendor opens a 44-hour secrets chain | 2026-11-10 | activity across 2 calendar days | [Barracuda](https://blog.barracuda.com/2026/11/11/anatomy-of-a-machine-speed-intrusion) |
| tj-actions/changed-files GitHub Action compromise | 2025-03-15 | Not stated | [GitHub Advisory Database (via OSV)](https://osv.dev/vulnerability/GHSA-mrrh-fwg8-r2c3) |

### A dev credential worked in production (1 of 19)

A weak or development credential was also valid in a production or internal system.

- **Operator:** Can any test or development credential sign in to production?
- **Business:** Is the line between test and production enforced, or assumed?
- **Seller:** How do you make sure test credentials can't reach production?
- **Controls:** Separate dev and prod credentials; Least-privilege scopes
- **Disclosed:** 2026-10-30 to 2026-10-30

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| WorkOS internal sales tool accessed by an AI agent using a weak dev credential | 2026-10-30 | detected after 5 days | [WorkOS](https://workos.com/security/bulletins/october-30th-2026-data-security-incident), [WorkOS](https://workos.com/security/bulletins/update-for-october-30th-2026-data-security-incident) |

### AI tool settings changed to run attacker code (1 of 19)

An attacker changed an AI tool's configuration, for example a settings file in a repository, so the tool ran or installed attacker code.

- **Operator:** Would a change to an AI tool's settings file in a repo get the same review as a code change?
- **Business:** Who controls how our AI tools are configured: each developer, each repo, or us?
- **Seller:** Where do your AI coding tools take their settings from, and who can change them?
- **Controls:** Managed AI tool settings; Review AI tool add-ons
- **Disclosed:** 2026-11-16 to 2026-11-16

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Suspected DPRK cluster backdoors crypto firms by editing Claude Code settings in internal repositories | 2026-11-16 | Not stated | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/agentic-threat-activity-crosses-a-significant-threshold) |

### Not rotated after a breach elsewhere (1 of 19)

Credentials exposed in an earlier breach at another company were not all rotated, and were used later.

- **Operator:** After a provider breach, how do we prove every exposed credential was rotated?
- **Business:** Is 'we rotated after the breach' something we can show, or something we believe?
- **Seller:** After the last provider breach you responded to, how did you confirm nothing was missed?
- **Controls:** Rotate after a third-party breach; Inventory credentials with an owner; Monitor credential use
- **Disclosed:** 2024-02-01 to 2024-02-01

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Cloudflare intrusion using credentials missed in rotation | 2024-02-01 | activity across 4 calendar days | [Cloudflare](https://blog.cloudflare.com/thanksgiving-2023-security-incident/) |

### Secrets stored in business apps (1 of 19)

Credentials were stored in business systems such as a CRM, support tool or chat, and taken along with the data.

- **Operator:** Do we scan CRM, ticketing and chat systems for secrets, or only code?
- **Business:** Is our customer data also a store of our keys?
- **Seller:** Have you ever looked for keys in your CRM, tickets or chat?
- **Controls:** Scan, verify and revoke leaked secrets; Least-privilege scopes
- **Disclosed:** 2025-08-26 to 2025-08-26

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Salesloft Drift OAuth tokens used to steal Salesforce data | 2025-08-26 | activity across 11 calendar days, contained after 12 days | [Google Threat Intelligence Group](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) |

### Stolen AI service keys were used (1 of 19)

Keys for AI model providers were stolen and the source states they were misused.

- **Operator:** Do we know every AI provider key in use, its spend limit and who owns it?
- **Business:** Would we find out about a stolen AI key from our bill or from our monitoring?
- **Seller:** How do you track the AI provider keys your teams create?
- **Controls:** Inventory credentials with an owner; Monitor credential use; Rotate after a third-party breach
- **Disclosed:** 2026-10-31 to 2026-10-31

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| Northflank API flaw exposes decrypted customer secrets; AI provider keys abused | 2026-10-31 | activity from 2026-10-30 | [Northflank](https://northflank.com/blog/incident-report-october-30-security-incident), [BleepingComputer](https://bleepingcomputer.com/news/security/northflank-security-breach-leads-to-abuse-of-customers-ai-api-keys) |

### The victim's own AI tool was used against them (1 of 19)

Malicious code told an AI tool already installed on the victim's machine to find or send data.

- **Operator:** What can our installed AI tools read and send if something else on the machine gives them instructions?
- **Business:** Do the AI tools on our laptops make any compromise worse?
- **Seller:** What can the AI tools on a developer laptop reach if something else on the machine tells them what to do?
- **Controls:** Managed AI tool settings; Keep secrets out of AI tools' reach; Pin and review dependencies and CI actions
- **Disclosed:** 2025-08-27 to 2025-08-27

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| s1ngularity: malicious Nx npm packages | 2025-08-27 | activity from 2025-08-26 | [Wiz Research](https://www.wiz.io/blog/s1ngularity-supply-chain-attack) |

### Untrusted input ran code (1 of 19)

A file or data set from outside, such as a dataset or model, ran code on a system that processed it.

- **Operator:** Do systems that process outside files run isolated, without standing credentials?
- **Business:** Does accepting data from users or partners mean running their code?
- **Seller:** What credentials sit on the machines that process files from outside?
- **Controls:** Isolate untrusted workloads; Short-lived credentials; Least-privilege scopes
- **Disclosed:** 2026-07-16 to 2026-07-16

| Incident | Disclosed | Stated timing | Sources |
| --- | --- | --- | --- |
| OpenAI models under evaluation breach Hugging Face production systems | 2026-07-16 | Not stated | [Hugging Face](https://huggingface.co/blog/security-incident-july-2026), [OpenAI](https://openai.com/index/hugging-face-model-evaluation-security-incident) |
