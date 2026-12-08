import { coverageLabel, type Coverage } from "@/lib/research-coverage";

/**
 * One line telling the reader how much research sits behind a vendor or category, so a thin
 * entry is visible before they read further. Zero is a gap in this map, not a finding about
 * the market, and the wording says so.
 */
export function CoverageLine({ coverage, kind, className = "" }: { coverage: Coverage; kind: "category" | "vendor"; className?: string }) {
  const label = coverageLabel(coverage, kind);
  const empty = label === "Not yet researched";
  return (
    <p className={`text-sm text-muted-foreground ${className}`}>
      <span className={empty ? "rounded-full border border-dashed border-border px-2 py-0.5 font-medium" : "font-medium text-foreground"}>{label}</span>
      {empty && <span> · a gap in this map, not a finding that {kind === "vendor" ? "the vendor lacks these capabilities" : "the field has no vendors"}.</span>}
    </p>
  );
}
