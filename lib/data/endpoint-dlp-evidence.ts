import { registerProductEvidence } from "./public-monitoring";

// Source inspection only. Each claim refers to the product and enforcement stage the publisher describes.
export const endpointDlpEvidence = registerProductEvidence({
  prefix: "endpoint-dlp",
  checked: "2026-12-11",
  entries: [
    {
      key: "arcjet-runtime-secrets", productId: "arcjet-agent-runtime", capabilityId: "cap-dev-ai-tool-hook",
      publisher: "Arcjet", type: "vendor_marketing", publishedAt: "2026-12-07",
      title: "Arcjet compares secret scanning with runtime secret detection",
      url: "https://arcjet.com/compare/secret-scanning-tools-vs-runtime-secret-detection",
      section: "How does Arcjet detect secrets in AI agents?",
      statement: "Arcjet describes separate policies for denying a credential-file read, blocking a prompt containing a secret, and restricting subsequent web or MCP calls after a tool returns a credential.",
      caveat: "The last decision occurs after the read. The comparison is Arcjet's account of its own policies. Competitor pricing, benchmark results and feature claims were not imported.",
    },
    {
      key: "arcjet-hooks", productId: "arcjet-agent-runtime", capabilityId: "cap-agent-preexec-control",
      publisher: "Arcjet", type: "official_docs", title: "Secure coding agents",
      url: "https://docs.arcjet.com/coding-agents/",
      section: "Use cases, supported agents and limitations",
      statement: "Arcjet documents a credential-access policy that can deny a supported tool call before execution. On a timeout, Claude Code and Copilot tool-call hooks allow the action, while the Codex and Cursor wrappers deny it.",
      caveat: "Requires hooks installed for the client. Tool-result inspection follows execution. Verify the behavior of the deployed client and version.",
    },
    {
      key: "cyberhaven-lineage", productId: "cyberhaven", capabilityId: "cap-dlp",
      publisher: "Cyberhaven", type: "vendor_marketing", title: "Cyberhaven data loss prevention",
      url: "https://www.cyberhaven.com/product/data-loss-prevention",
      section: "Identify sensitive data by lineage and content; endpoint DLP FAQ",
      statement: "Cyberhaven describes endpoint DLP in its Flow platform that combines content inspection with a record of where data originated and moved. Policies cover activities such as USB transfers, web sharing and AI tool use.",
      caveat: "Vendor-described channel coverage. Device support, license requirements and enforcement timing for a specific application require validation.",
    },
    {
      key: "cyberhaven-ai", productId: "cyberhaven", capabilityId: "cap-dlp",
      publisher: "Cyberhaven", type: "vendor_marketing", title: "Cyberhaven AI data security for apps and agents",
      url: "https://www.cyberhaven.com/product/ai-security",
      section: "FAQs on AI-generated data and coding assistants",
      statement: "Cyberhaven says it tracks tool calls and data access in Claude Code and Copilot and can apply block, warning or redaction policies when an AI agent handles regulated data.",
      caveat: "The page does not specify which action applies to each file type or client. Pre-read blocking of a local AWS credential file, child-shell attribution and transcript exclusion remain untested.",
    },
    {
      key: "purview-devices", productId: "microsoft-purview-endpoint-dlp", capabilityId: "cap-dlp",
      publisher: "Microsoft", type: "official_docs", title: "Learn about Endpoint data loss prevention",
      url: "https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about",
      section: "Endpoint DLP support and endpoint activities",
      statement: "Microsoft documents monitoring and restrictions on sensitive items on onboarded Windows and macOS devices. Device activity is available in Activity Explorer.",
      caveat: "Consult Microsoft's support matrix for each activity, OS version and configuration. Tenant licensing and policy effectiveness were not tested.",
    },
    {
      key: "purview-restricted-apps", productId: "microsoft-purview-endpoint-dlp", capabilityId: "cap-dlp",
      publisher: "Microsoft", type: "official_docs", title: "Configure endpoint DLP settings",
      url: "https://learn.microsoft.com/en-us/purview/dlp-configure-endpoint-settings",
      section: "Restricted apps and app groups",
      statement: "Purview can audit, block with an override, or block access when a listed application opens a DLP-protected file. An applicable restricted app group can take precedence over the individual app setting.",
      caveat: "Requires a protected item, a matching application and a device policy. Agent-session identity and coverage of an arbitrary credential file or child process are unconfirmed.",
    },
  ],
});
