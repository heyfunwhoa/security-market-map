import { ImageResponse } from "next/og";
import { catalog } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { vendorShareCard } from "@/lib/vendor-share";

export const alt = "A company profile on the Security Market Map: where it sits in the market and how its claims are labelled.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#1f1b16";
const MUTED = "#5b544b";
const PAPER = "#faf7f2";
const ACCENT = "#1f5f4a";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const card = vendorShareCard(slug, catalog);
  const name = card?.name ?? "Security Market Map";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: PAPER, color: INK, padding: 64, borderTop: `14px solid ${ACCENT}` }}>
        <div style={{ fontSize: 26, color: MUTED }}>{card?.trail.join("  ›  ") || "Company profile"}</div>
        <div style={{ marginTop: 16, fontSize: name.length > 24 ? 72 : 96, lineHeight: 1.05, fontWeight: 700 }}>{name}</div>
        <div style={{ marginTop: 20, fontSize: 30 }}>
          {card && card.claims > 0 ? `${card.claims} sourced ${card.claims === 1 ? "claim" : "claims"}` : "No sourced claim yet"}
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          {(card?.labelCounts ?? []).slice(0, 3).map(([label, count]) => (
            <div key={label} style={{ display: "flex", padding: "8px 18px", borderRadius: 999, border: `2px solid ${MUTED}`, fontSize: 24 }}>{`${count} ${label}`}</div>
          ))}
          <div style={{ marginLeft: "auto", display: "flex", flexDirection: "column", alignItems: "flex-end", fontSize: 22, color: MUTED }}>
            <div>Security Market Map</div>
            <div>{card?.lastChecked ? `Checked ${formatDate(card.lastChecked)}` : `As of ${formatDate(catalog.asOf)}`}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
