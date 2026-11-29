import { formatDate } from "@/lib/format";
import type { VendorBrief } from "@/lib/vendor-brief";

/**
 * Print-only, one-page summary of a company page. Hidden on screen. When a reader prints a
 * company page, this replaces the full page, which runs to many sheets.
 */
export function VendorPrintBrief({
  name,
  trail,
  positioning,
  brief,
  scenario,
  questions,
  changes,
  asOf,
  url,
}: {
  name: string;
  trail: string[];
  positioning: string;
  brief: VendorBrief;
  scenario: { heading: string; lines: string[] }[];
  questions: string[];
  changes: string[];
  asOf: string;
  url: string;
}) {
  return (
    <article data-print-brief className="hidden text-[10.5pt] leading-snug text-black print:block" aria-label={`${name}: one-page brief`}>
      <header className="flex items-end justify-between gap-4 border-b-2 border-black pb-2">
        <div>
          <p className="text-[9pt] font-semibold tracking-widest uppercase">Security Market Map · company brief</p>
          <h1 className="text-[24pt] leading-tight font-semibold">{name}</h1>
        </div>
        <p className="text-right text-[9pt]">{trail.join(" › ")}<br />Printed from the catalog as of {formatDate(asOf)}</p>
      </header>
      <p className="mt-2 line-clamp-4">{positioning}</p>

      <h2 className="mt-3 text-[9.5pt] font-semibold tracking-wider uppercase">Capabilities</h2>
      <table className="mt-1 w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-black"><th className="w-1/4 py-1 pr-2">Capability</th><th className="py-1 pr-2">What the source says</th><th className="w-[18%] py-1">Label</th></tr>
        </thead>
        <tbody>
          {brief.rows.map((row) => (
            <tr key={row.capability} className="border-b border-stone-300 align-top">
              <td className="py-1 pr-2 font-semibold">{row.capability}</td>
              <td className="py-1 pr-2"><span className="line-clamp-2">{row.statement ?? "No public source found yet. Not the same as not supported."}</span></td>
              <td className="py-1 font-semibold">{row.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {brief.hiddenRows > 0 || brief.otherClaims > 0 ? (
        <p className="mt-1 text-[9pt]">
          On the full page: {[brief.hiddenRows > 0 ? `${brief.hiddenRows} more Unknown ${brief.hiddenRows === 1 ? "capability" : "capabilities"}` : "", brief.otherClaims > 0 ? `${brief.otherClaims} more ${brief.otherClaims === 1 ? "claim" : "claims"} not tied to these capabilities` : ""].filter(Boolean).join(", ")}.
        </p>
      ) : null}

      <div className="mt-3 grid grid-cols-2 gap-5">
        <section>
          <h2 className="text-[9.5pt] font-semibold tracking-wider uppercase">In a buyer scenario</h2>
          {scenario.length === 0 ? <p className="mt-1">No related product recorded.</p> : scenario.map((group) => (
            <p key={group.heading} className="mt-1"><strong>{group.heading}:</strong> {group.lines.join("; ")}</p>
          ))}
        </section>
        <section>
          <h2 className="text-[9.5pt] font-semibold tracking-wider uppercase">Open questions</h2>
          <ul className="mt-1 list-disc pl-4">{questions.slice(0, 3).map((question) => <li key={question}><span className="line-clamp-2">{question}</span></li>)}</ul>
        </section>
      </div>

      {changes.length > 0 ? (
        <section className="mt-3">
          <h2 className="text-[9.5pt] font-semibold tracking-wider uppercase">What changed</h2>
          <p className="mt-1">{changes.join(" · ")}</p>
        </section>
      ) : null}

      <footer className="mt-3 grid grid-cols-[1fr_auto] gap-4 border-t border-stone-400 pt-2 text-[8.5pt]">
        <div>
          <p className="line-clamp-3"><strong>Sources.</strong> {brief.sources.join(" · ")}</p>
          <p className="mt-1"><strong>Labels.</strong> Vendor said this: the vendor&apos;s own material, not independently checked. Unknown: no public source found, not the same as not supported.</p>
        </div>
        <p className="text-right">Full page with every source:<br /><strong>{url}</strong></p>
      </footer>
    </article>
  );
}
