import type { Product, Vendor } from "../schema";
import { registerProductEvidence } from "./public-monitoring";

const cloudflareDocs = "https://developers.cloudflare.com/client-side-security/";
const akamaiBrief = "https://www.akamai.com/site/en/documents/brief/2023/client-side-protection-compliance.pdf";

export const clientSideProducts: Product[] = [
  {
    id: "cloudflare-client-side-security", slug: "cloudflare-client-side-security", vendorId: "cloudflare",
    name: "Cloudflare Client-side security", positioning: "Formerly Page Shield. Cloudflare documents monitoring scripts, connections and cookies loaded in visitors’ browsers.",
    primaryCategoryIds: ["client-side-web-security"], adjacentCategoryIds: [], deployment: ["saas"],
    identityScopes: ["not_an_identity_control"], availability: "generally_available",
    availabilityNote: "Plan entitlements vary by feature. Check the documentation for the selected plan.",
    officialUrl: cloudflareDocs, useCaseIds: [],
  },
  {
    id: "akamai-client-side-protection-compliance", slug: "akamai-client-side-protection-compliance", vendorId: "akamai",
    name: "Akamai Client-Side Protection & Compliance", positioning: "Akamai describes an inventory of scripts on protected payment pages and alerts when script behavior indicates elevated risk.",
    primaryCategoryIds: ["client-side-web-security"], adjacentCategoryIds: [], deployment: ["saas"],
    identityScopes: ["not_an_identity_control"], availability: "generally_available",
    availabilityNote: "The vendor describes monitoring on instrumented pages. Confirm page coverage, onboarding and contract terms.",
    officialUrl: akamaiBrief, useCaseIds: [],
  },
];

// Link the parent vendors through their named products while keeping the generic
// company rows in their original categories.
export function includeClientSideCategory(vendor: Vendor): Vendor {
  if (!clientSideProducts.some((product) => product.vendorId === vendor.id)) return vendor;
  return { ...vendor, adjacentCategoryIds: [...vendor.adjacentCategoryIds, "client-side-web-security"] };
}

export const clientSideEvidence = registerProductEvidence({
  prefix: "browser-script", checked: "2026-11-29",
  entries: [
    { key: "cloudflare", productId: "cloudflare-client-side-security", publisher: "Cloudflare", title: "Client-side security overview",
      url: cloudflareDocs, type: "official_docs", section: "Resource monitoring and plan availability",
      statement: "Cloudflare documents tracking browser-loaded scripts, connections and cookies and offering change alerts. Its documentation identifies Page Shield as the former name.",
      caveat: "Confirm monitoring coverage and alert entitlements for the target plan and pages. The source does not establish buyer-specific PCI compliance." },
    { key: "akamai", productId: "akamai-client-side-protection-compliance", publisher: "Akamai", title: "Client-Side Protection & Compliance product brief",
      url: akamaiBrief, type: "vendor_marketing", section: "Browser monitoring and payment page script management",
      statement: "Akamai describes monitoring script behavior in the browser on protected pages, inventorying payment page scripts and alerting security teams to high-risk changes.",
      caveat: "Check which pages are instrumented and request a sample inventory and alert. Coverage and effectiveness in the buyer’s environment require evaluation." },
  ],
});
