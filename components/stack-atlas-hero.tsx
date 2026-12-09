/**
 * The stack atlas hero illustration: three map layers (security, engineering, where they meet),
 * one route through all of them ending on the bronze dot, and the lifecycle rail underneath.
 * Decorative: the same ideas are stated in text on the page and in the About page.
 * Motion lives in app/globals.css (.sa-hero-*) and only runs with prefers-reduced-motion: no-preference.
 */
const ROUTE = "M352 104C420 120 400 170 452 186S560 220 520 270 600 300 612 292";
const STAGES = [
  { x: 220, label: "CODE" },
  { x: 350, label: "BUILD" },
  { x: 480, label: "SHIP" },
  { x: 610, label: "RUN" },
  { x: 740, label: "RESPOND" },
];

export function StackAtlasHero({ className }: { className?: string }) {
  return (
    <svg
      viewBox="180 20 720 400"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <defs>
        <mask id="sa-hero-route-mask" maskUnits="userSpaceOnUse" x="180" y="20" width="720" height="400">
          <path className="sa-hero-route-reveal" d={ROUTE} pathLength={1} stroke="#fff" strokeWidth="14" />
        </mask>
      </defs>
      <path d="M806 70A170 170 0 1 0 838 248" transform="translate(-200,40)" stroke="var(--brand-copper-soft)" strokeWidth="10" />
      <g strokeWidth="3">
        <path className="sa-hero-layer sa-hero-layer-1" d="M300 96 480 40 660 96 480 152Z" stroke="var(--brand-harbor)" fill="var(--brand-harbor-soft)" />
        <path className="sa-hero-layer sa-hero-layer-2" d="M300 186 480 130 660 186 480 242Z" stroke="var(--brand-copper)" fill="var(--brand-copper-soft)" />
        <path className="sa-hero-layer sa-hero-layer-3" d="M300 276 480 220 660 276 480 332Z" stroke="var(--brand-verified)" fill="var(--brand-verified-soft)" />
      </g>
      <g strokeWidth="2" opacity=".55">
        <path className="sa-hero-layer sa-hero-layer-1" d="M390 96Q480 72 570 96M420 110Q480 94 540 110" stroke="var(--brand-harbor)" />
        <path className="sa-hero-layer sa-hero-layer-2" d="M380 186Q480 160 580 186M430 200Q480 188 530 200" stroke="var(--brand-copper)" />
        <path className="sa-hero-layer sa-hero-layer-3" d="M390 276Q480 250 570 276M425 290Q480 276 535 290" stroke="var(--brand-verified)" />
      </g>
      <g mask="url(#sa-hero-route-mask)">
        <path d={ROUTE} stroke="var(--foreground)" strokeWidth="3" strokeDasharray="2 10" />
      </g>
      <circle cx="352" cy="104" r="7" fill="var(--card)" stroke="var(--foreground)" strokeWidth="3" />
      <circle className="sa-hero-dot" cx="612" cy="292" r="11" fill="var(--brand-bronze)" />
      <g className="sa-hero-labels" fontSize="15" fontWeight="500" letterSpacing="1.2">
        <path d="M672 96h40" stroke="var(--brand-harbor)" strokeWidth="2" />
        <text x="722" y="101" fill="var(--brand-harbor)">SECURITY</text>
        <path d="M672 186h40" stroke="var(--brand-copper)" strokeWidth="2" />
        <text x="722" y="191" fill="var(--brand-copper-text)">ENGINEERING</text>
        <path d="M672 276h40" stroke="var(--brand-verified)" strokeWidth="2" />
        <text x="722" y="281" fill="var(--brand-verified-text)">WHERE THEY MEET</text>
      </g>
      <g className="sa-hero-labels" fontSize="13" fontWeight="500" letterSpacing="1" textAnchor="middle">
        <path d="M220 376H740" stroke="var(--border)" strokeWidth="2" />
        {STAGES.map((stage) => (
          <g key={stage.label}>
            <circle
              cx={stage.x}
              cy="376"
              r="5"
              fill={stage.label === "RUN" ? "var(--brand-bronze)" : "var(--background)"}
              stroke={stage.label === "RUN" ? "var(--brand-bronze)" : "var(--muted-foreground)"}
              strokeWidth="2"
            />
            <text x={stage.x} y="404" fill="var(--muted-foreground)">{stage.label}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}
