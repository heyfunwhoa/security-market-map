import type { Claim, Product, Source } from "../schema";

// Public-source research candidates; existing vendor IDs reused.
// No customer evaluation data or inferred capability scores.
export const apiAiControlProducts: Product[] = [
  {
    "id": "cloudflare-one-dlp",
    "slug": "cloudflare-one-dlp",
    "vendorId": "cloudflare",
    "name": "Cloudflare One Data Loss Prevention",
    "positioning": "Inspects supported web traffic, SaaS files and AI prompts for sensitive data under DLP policy.",
    "primaryCategoryIds": [
      "dlp"
    ],
    "adjacentCategoryIds": [
      "ai-data-security"
    ],
    "deployment": [
      "saas"
    ],
    "identityScopes": [
      "not_an_identity_control"
    ],
    "availability": "unknown",
    "availabilityNote": "Full DLP is an enterprise add-on; confirm traffic inspection, SaaS connection, profile and AI service coverage.",
    "officialUrl": "https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/",
    "useCaseIds": []
  },
  {
    "id": "kong-gateway",
    "slug": "kong-gateway",
    "vendorId": "kong",
    "name": "Kong Gateway",
    "positioning": "API gateway and reverse proxy for routing and configuring requests; plugin-based extension rather than a claim of dedicated API threat detection.",
    "primaryCategoryIds": [
      "api-security"
    ],
    "adjacentCategoryIds": [],
    "deployment": [
      "self_hosted",
      "hybrid"
    ],
    "identityScopes": [
      "not_an_identity_control"
    ],
    "availability": "unknown",
    "availabilityNote": "Confirm gateway placement, plugins and entitlement; outbound traffic coverage and threat detection are not established by this overview.",
    "officialUrl": "https://developer.konghq.com/gateway/",
    "useCaseIds": []
  },
  {
    "id": "wallarm-api-security",
    "slug": "wallarm-api-security",
    "vendorId": "wallarm",
    "name": "Wallarm API Security",
    "positioning": "API discovery and inline protection for traffic observed by its filtering node, distinct from external API attack surface discovery.",
    "primaryCategoryIds": [
      "api-security"
    ],
    "adjacentCategoryIds": [
      "waf-waap"
    ],
    "deployment": [
      "saas",
      "hybrid"
    ],
    "identityScopes": [
      "not_an_identity_control"
    ],
    "availability": "unknown",
    "availabilityNote": "Confirm protected traffic paths, node deployment mode, configured mitigation and observed endpoints.",
    "officialUrl": "https://docs.wallarm.com/about-wallarm/api-security-overview/",
    "useCaseIds": []
  }
];

export const apiAiControlSources: Source[] = [
  {
    "id": "src-api-ai-cloudflare-one-dlp",
    "title": "Data loss prevention",
    "url": "https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/",
    "canonicalUrl": "https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/",
    "publisher": "Cloudflare",
    "sourceType": "official_docs",
    "publishedAt": null,
    "retrievedAt": "2026-12-09",
    "volatility": "fast",
    "excerpt": "Cloudflare documents inspection of HTTP traffic, SaaS application files and AI prompts for sensitive information, including credentials and source code."
  },
  {
    "id": "src-api-ai-kong-gateway",
    "title": "Kong Gateway",
    "url": "https://developer.konghq.com/gateway/",
    "canonicalUrl": "https://developer.konghq.com/gateway/",
    "publisher": "Kong",
    "sourceType": "official_docs",
    "publishedAt": null,
    "retrievedAt": "2026-12-09",
    "volatility": "fast",
    "excerpt": "Kong documents a reverse proxy for managing and routing API requests, extendable through plugins in hybrid and multi-cloud architectures."
  },
  {
    "id": "src-api-ai-wallarm-api-security",
    "title": "Wallarm API Security",
    "url": "https://docs.wallarm.com/about-wallarm/api-security-overview/",
    "canonicalUrl": "https://docs.wallarm.com/about-wallarm/api-security-overview/",
    "publisher": "Wallarm",
    "sourceType": "official_docs",
    "publishedAt": null,
    "retrievedAt": "2026-12-09",
    "volatility": "fast",
    "excerpt": "Wallarm documents API inventory and inline attack mitigation through a filtering node and cloud component, with managed edge or hybrid deployment."
  },
  {
    "id": "src-api-ai-sentinelone-prompt-security",
    "title": "Prompt Security",
    "url": "https://www.sentinelone.com/platform/securing-ai-prompt/",
    "canonicalUrl": "https://www.sentinelone.com/platform/securing-ai-prompt/",
    "publisher": "SentinelOne",
    "sourceType": "vendor_marketing",
    "publishedAt": null,
    "retrievedAt": "2026-12-09",
    "volatility": "fast",
    "excerpt": "SentinelOne describes inventorying workforce AI tools and coding assistants, redacting sensitive data, and governing agent and MCP activity."
  }
];

export const apiAiControlClaims: Claim[] = [
  {
    "id": "claim-api-ai-cloudflare-one-dlp",
    "statement": "Cloudflare documents inspection of HTTP traffic, SaaS application files and AI prompts for sensitive information, including credentials and source code.",
    "subjectType": "product",
    "subjectId": "cloudflare-one-dlp",
    "capabilityId": null,
    "polarity": "asserts",
    "sourceId": "src-api-ai-cloudflare-one-dlp",
    "sourceUrl": "https://developers.cloudflare.com/cloudflare-one/data-loss-prevention/",
    "sourceType": "official_docs",
    "publishedAt": null,
    "observedAt": "2026-12-09",
    "effectiveFrom": null,
    "effectiveTo": null,
    "confidence": "high",
    "verificationStatus": "vendor_published",
    "lastCheckedAt": "2026-12-09",
    "conflictsWith": [],
    "notes": "Section: Data loss prevention. Full DLP is an enterprise add-on; confirm traffic inspection, SaaS connection, profile and AI service coverage."
  },
  {
    "id": "claim-api-ai-kong-gateway",
    "statement": "Kong documents a reverse proxy for managing and routing API requests, extendable through plugins in hybrid and multi-cloud architectures.",
    "subjectType": "product",
    "subjectId": "kong-gateway",
    "capabilityId": null,
    "polarity": "asserts",
    "sourceId": "src-api-ai-kong-gateway",
    "sourceUrl": "https://developer.konghq.com/gateway/",
    "sourceType": "official_docs",
    "publishedAt": null,
    "observedAt": "2026-12-09",
    "effectiveFrom": null,
    "effectiveTo": null,
    "confidence": "high",
    "verificationStatus": "vendor_published",
    "lastCheckedAt": "2026-12-09",
    "conflictsWith": [],
    "notes": "Section: Introducing Kong Gateway. Confirm gateway placement, plugins and entitlement; outbound traffic coverage and threat detection are not established by this overview."
  },
  {
    "id": "claim-api-ai-wallarm-api-security",
    "statement": "Wallarm documents API inventory and inline attack mitigation through a filtering node and cloud component, with managed edge or hybrid deployment.",
    "subjectType": "product",
    "subjectId": "wallarm-api-security",
    "capabilityId": null,
    "polarity": "asserts",
    "sourceId": "src-api-ai-wallarm-api-security",
    "sourceUrl": "https://docs.wallarm.com/about-wallarm/api-security-overview/",
    "sourceType": "official_docs",
    "publishedAt": null,
    "observedAt": "2026-12-09",
    "effectiveFrom": null,
    "effectiveTo": null,
    "confidence": "high",
    "verificationStatus": "vendor_published",
    "lastCheckedAt": "2026-12-09",
    "conflictsWith": [],
    "notes": "Section: How Wallarm API Security works; Where Wallarm API Security works. Confirm protected traffic paths, node deployment mode, configured mitigation and observed endpoints."
  },
  {
    "id": "claim-api-ai-sentinelone-prompt-security",
    "statement": "SentinelOne describes inventorying workforce AI tools and coding assistants, redacting sensitive data, and governing agent and MCP activity.",
    "subjectType": "product",
    "subjectId": "sentinelone-prompt-security",
    "capabilityId": null,
    "polarity": "asserts",
    "sourceId": "src-api-ai-sentinelone-prompt-security",
    "sourceUrl": "https://www.sentinelone.com/platform/securing-ai-prompt/",
    "sourceType": "vendor_marketing",
    "publishedAt": null,
    "observedAt": "2026-12-09",
    "effectiveFrom": null,
    "effectiveTo": null,
    "confidence": "high",
    "verificationStatus": "vendor_published",
    "lastCheckedAt": "2026-12-09",
    "conflictsWith": [],
    "notes": "Section: AI Usage Control; Agentic AI Security. Confirm supported clients, policy enforcement points and entitlements; not independent test evidence."
  }
];
