/**
 * stack atlas brand marks, drawn on the family's 24px grid with a 1.8 stroke.
 * The open tile holds three lanes: security (harbor), engineering (copper) and where they meet (verified).
 * The bronze dot is the family signature shared with kristenaing.com.
 * Colours come from the --brand-* tokens in app/globals.css, so both themes stay in step.
 */
export function StackAtlasMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M15 4H7a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V9.5" stroke="var(--brand-harbor)" />
      <path d="M9 9.4h7" stroke="var(--brand-harbor)" />
      <path d="M8.2 12.6h8.6" stroke="var(--brand-copper)" />
      <path d="M9.4 15.8h5.8" stroke="var(--brand-verified)" />
      <circle cx="19.4" cy="4.6" r="1.75" fill="var(--brand-bronze)" />
    </svg>
  );
}

/** Kristen Aing's mark: the open ring with five turning rays. Used small, next to the "by Kristen Aing" credit. */
export function KristenAingMark({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M15.4 9.3A4.3 4.3 0 1 0 16.2 13.4" stroke="var(--brand-bronze)" />
      <path
        stroke="var(--brand-bronze)"
        d="M12.00 5.60Q12.57 3.82 14.90 3.06 M6.46 8.80Q5.20 7.41 5.71 5.01 M6.46 15.20Q4.63 15.59 2.81 13.95 M12.00 18.40Q11.43 20.18 9.10 20.94 M17.54 15.20Q18.80 16.59 18.29 18.99"
      />
      <circle cx="15.6" cy="9.1" r="1.75" fill="var(--brand-bronze)" />
    </svg>
  );
}
