import type { CatalogEvent, Source } from "../schema";

// Deals promoted from data/deals/candidates/2026-12-10-december-cyber-deals.json after review.
// Each event cites the SEC filing that announced the agreement. Neither deal has closed, so both
// targets stay independent on the map. See data/deals/README.md for the lifecycle.

const CHECKED = "2026-12-10";
const src = (x: Omit<Source, "canonicalUrl" | "retrievedAt">): Source => ({ ...x, canonicalUrl: x.url, retrievedAt: CHECKED });

export const dealPromotionSources: Source[] = [
  src({
    id: "src-deal-proofpoint-varonis-8k",
    title: "Proofpoint to acquire Varonis (Form 8-K, Exhibit 99.1)",
    publisher: "Varonis Systems (SEC)",
    url: "https://www.sec.gov/Archives/edgar/data/0001361113/000121390026109901/ea030861001ex99-1.htm",
    sourceType: "press_release",
    publishedAt: "2026-10-15",
    volatility: "moderate",
    excerpt:
      "Varonis agreed to be acquired by Proofpoint, a Thoma Bravo portfolio company, for $49.75 per share in cash, about $6.3 billion. Closing needs Varonis shareholder and regulatory approval and is expected in the first half of 2027, after which Varonis becomes private.",
  }),
  src({
    id: "src-deal-opentext-smbc-8k",
    title: "OpenText sale of its SMB and consumer cybersecurity business (Form 8-K)",
    publisher: "OpenText (SEC)",
    url: "https://www.sec.gov/Archives/edgar/data/1002638/000100263826000105/otex-20261204.htm",
    sourceType: "legal_summary",
    publishedAt: "2026-12-07",
    volatility: "moderate",
    excerpt:
      "On Dec 4, 2026 OpenText agreed to sell its SMB and consumer cybersecurity business to Securonix, a Vista Equity portfolio company, for US$800 million before adjustments: US$400 million in cash and a roughly US$400 million promissory note. Expected to close in OpenText's fiscal 2027, subject to the HSR waiting period.",
  }),
];

export const dealPromotionEvents: CatalogEvent[] = [
  {
    id: "evt-deal-proofpoint-varonis-agree",
    vendorId: "varonis",
    kind: "acquisition",
    date: "2026-10-15",
    title: "Proofpoint agrees to acquire Varonis",
    summary:
      "All-cash deal at $49.75 per share, about $6.3 billion. Needs Varonis shareholder and regulatory approval; expected to close in the first half of 2027, when Varonis leaves Nasdaq.",
    sourceId: "src-deal-proofpoint-varonis-8k",
  },
  {
    id: "evt-deal-securonix-opentext-smbc-agree",
    vendorId: "opentext",
    kind: "acquisition",
    date: "2026-12-07",
    title: "OpenText agrees to sell its SMB and consumer security business to Securonix",
    summary:
      "Carve-out of OpenText's small-business and consumer security lines (Webroot, Carbonite, Zix/AppRiver, BrightCloud) for US$800 million before adjustments, half in cash and half as a promissory note. Agreement signed Dec 4; expected to close in OpenText's fiscal 2027.",
    sourceId: "src-deal-opentext-smbc-8k",
  },
];
