import { ImageResponse } from "next/og";
import { catalog } from "@/lib/catalog";
import { domainClaimCounts } from "@/lib/domain-evidence";
import { formatDate } from "@/lib/format";

export const alt = "stack atlas: the security and engineering world, mapped with sources. Every domain on the map with its count of cited claims.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Family light colours (kristenaing.com base) with stack atlas harbor as the accent. */
const INK = "#232936";
const MUTED = "#5F6472";
const PAPER = "#F3EFE6";
const HARBOR = "#1A3A48";
const VERIFIED = "#2F7D5B";
const VERIFIED_SOFT = "#DCEDE4";
const LINE = "#CFC3B3";
const BRONZE = "#8A6040";

export default function Image() {
  const counts = domainClaimCounts(catalog);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: PAPER, color: INK, padding: 52 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, color: HARBOR, fontWeight: 600 }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9.5" stroke={HARBOR} />
            <path d="M9 9.4h7" stroke={HARBOR} />
            <path d="M8.2 12.6h8.6" stroke="#B8621B" />
            <path d="M9.4 15.8h5.8" stroke={VERIFIED} />
            <circle cx="19.4" cy="4.6" r="1.75" fill={BRONZE} />
          </svg>
          stack atlas
        </div>
        <div style={{ display: "flex", marginTop: 14, fontSize: 44, lineHeight: 1.12, fontWeight: 700, maxWidth: 1000, letterSpacing: -1, flexShrink: 0 }}>
          The security and engineering world, mapped with sources.
        </div>
        <div style={{ marginTop: 26, display: "flex", flexWrap: "wrap", gap: 10, flexShrink: 0 }}>
          {catalog.domains.map((domain) => (
            <div
              key={domain.id}
              style={{
                display: "flex",
                flexDirection: "column",
                width: 252,
                padding: "10px 14px",
                borderRadius: 12,
                border: `2px solid ${domain.depth === "evidenced" ? VERIFIED : LINE}`,
                background: domain.depth === "evidenced" ? VERIFIED_SOFT : "#FBF8F2",
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 700 }}>{domain.name}</div>
              <div style={{ fontSize: 15, color: MUTED, marginTop: 2 }}>{`${counts[domain.id] ?? 0} claims`}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", fontSize: 20, color: MUTED }}>
          {`${catalog.claims.length} cited claims · as of ${formatDate(catalog.asOf)} · by Kristen Aing`}
        </div>
      </div>
    ),
    size,
  );
}
