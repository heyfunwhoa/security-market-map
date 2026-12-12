import type { Metadata } from "next";
import Link from "next/link";
import { AnnotatedText } from "@/components/annotated-text";
import { PageIntro, StatusPill } from "@/components/chrome";
import { SomethingOff } from "@/components/something-off";
import { catalog } from "@/lib/catalog";
import { domainClaimCounts } from "@/lib/domain-evidence";
import { formatDate } from "@/lib/format";
import { TRUST_FAMILIES, TRUST_MEANINGS, type TrustFamily, type TrustLabel } from "@/lib/evidence-labels";

export const metadata: Metadata = {
  title: "Methodology",
  description: "How to read stack atlas: what tiles and colors mean, what each trust label means, how dates work, and how to flag a mistake.",
};

/** A status code that renders each trust label, for the legend. */
const LABEL_STATUS: Record<TrustLabel, string> = {
  Verified: "verified",
  Sourced: "evidenced",
  "Vendor said this": "vendor_published",
  "Analyst said this": "analyst_published",
  "Needs review": "needs_review",
  Lead: "research_candidate",
  Conflicting: "conflicting",
  Outdated: "superseded",
  Unknown: "unknown",
};

const FAMILY_NOTES: Record<TrustFamily, string> = {
  Checked: "Green.",
  "Has a source": "Blue.",
  "Not settled": "Amber, or red when sources conflict.",
  "No evidence": "Gray, dashed.",
};

/** Extra lines under a label, where readers meet it under another name or need to know what to do. */
const LABEL_NOTES: Partial<Record<TrustLabel, string>> = {
  Lead: "Buyer seat and Prep pages call this a hypothesis: test it in discovery.",
  Unknown: "A blank cell is a gap in this research. Keep the product on your shortlist, but don't mark the feature as present.",
};

const IN_A_CALL: { label: string; advice: string }[] = [
  { label: "Verified", advice: "You can say it as fact." },
  { label: "Vendor or Analyst said this", advice: "Say who said it and when." },
  { label: "Not settled", advice: "Don't rely on it yet." },
  { label: "Unknown", advice: "Ask the customer or the vendor." },
];

const SECTIONS = [
  { id: "the-map", label: "The map" },
  { id: "trust-labels", label: "Labels" },
  { id: "in-a-call", label: "In a call" },
  { id: "dates", label: "Dates" },
  { id: "corrections", label: "Corrections" },
];

const link = "text-primary underline underline-offset-4";

export default function MethodologyPage() {
  const counts = domainClaimCounts(catalog);
  const evidenced = catalog.domains.filter((domain) => domain.depth === "evidenced");
  const families = Object.keys(FAMILY_NOTES) as TrustFamily[];
  const labels = Object.keys(TRUST_FAMILIES) as TrustLabel[];
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <PageIntro
        kicker="Methodology"
        title="How to read this map"
        lede="stack atlas is a map for customer conversations. It doesn't rank vendors and isn't an official analyst classification."
      />

      <nav aria-label="On this page" className="mt-6">
        <ul className="flex flex-wrap gap-x-5 text-sm">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className={`inline-flex min-h-11 items-center ${link}`}>{section.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section className="mt-8 scroll-mt-24" id="the-map" aria-labelledby="the-map-heading">
        <h2 id="the-map-heading" className="text-2xl">The map</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
          <li>Every tile is the same size. Size never means spend, rank or market share.</li>
          <li>Colors on tiles only tell tiles apart. They don&apos;t rank anything.</li>
          <li>Vendor names on a tile are examples, not placements.</li>
          <li>
            <AnnotatedText text="Not an official Gartner, Forrester, IDC, SACR or vendor classification." seen={new Set()} />
          </li>
        </ul>
        <dl className="mt-4 space-y-3 text-sm leading-6">
          <div className="rounded-xl border border-border bg-card p-4">
            <dt className="font-semibold">Evidenced</dt>
            <dd className="mt-1">
              Many claims, with dates and named gaps. So far that&apos;s{" "}
              {evidenced.map((domain) => `${domain.name} (${counts[domain.id]} claims)`).join(", ")}.
            </dd>
          </div>
          <div className="rounded-xl border border-border bg-card p-4">
            <dt className="font-semibold">Mapped</dt>
            <dd className="mt-1">
              The category and the buyer are named, with fewer claims. Most capability cells are still Unknown.
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          A domain&apos;s claim count includes its categories, products and vendors. A category that sits in two
          domains counts in both.
        </p>
      </section>

      <section className="mt-10 scroll-mt-24" id="trust-labels" aria-labelledby="trust-labels-heading">
        <h2 id="trust-labels-heading" className="text-2xl">Labels</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Every claim has one of {labels.length} labels in {families.length} groups. On a label, color means trust
          and nothing else. Claim cards show the same label as a badge: hover or focus it for its meaning.
        </p>
        <div className="mt-4 space-y-5">
          {families.map((family) => (
            <div key={family}>
              <h3 className="font-semibold">
                {family} <span className="font-normal text-muted-foreground">· {FAMILY_NOTES[family]}</span>
              </h3>
              <dl className="mt-2 space-y-2 text-sm leading-6">
                {labels.filter((label) => TRUST_FAMILIES[label] === family).map((label) => (
                  <div key={label} className="flex flex-wrap items-baseline gap-x-3">
                    <dt><StatusPill status={LABEL_STATUS[label]} /></dt>
                    <dd>
                      {TRUST_MEANINGS[label]}
                      {LABEL_NOTES[label] ? <span className="block text-muted-foreground">{LABEL_NOTES[label]}</span> : null}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 scroll-mt-24" id="in-a-call" aria-labelledby="in-a-call-heading">
        <h2 id="in-a-call-heading" className="text-2xl">Using this in a call</h2>
        <dl className="mt-3 space-y-2 text-sm leading-6">
          {IN_A_CALL.map((item) => (
            <div key={item.label} className="flex flex-col gap-x-3 sm:flex-row">
              <dt className="font-semibold sm:w-56 sm:shrink-0">{item.label}</dt>
              <dd>{item.advice}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10 scroll-mt-24" id="dates" aria-labelledby="dates-heading">
        <h2 id="dates-heading" className="text-2xl">Dates</h2>
        <p className="mt-3 text-sm leading-6">
          Each claim shows up to three dates: when the source published it (if the source gives one), when it was
          observed, and when it was last checked. The site&apos;s &quot;as of&quot; date is the newest of those across
          all claims, currently {formatDate(catalog.asOf)}. It&apos;s the date of this snapshot, not today&apos;s date.
        </p>
        <p className="mt-3 text-sm leading-6">
          See each source and how often it&apos;s rechecked in the{" "}
          <Link href="/sources" className={link}>source ledger</Link>.
        </p>
      </section>

      <section className="mt-10 scroll-mt-24" id="corrections" aria-labelledby="corrections-heading">
        <h2 id="corrections-heading" className="text-2xl">Corrections</h2>
        <p className="mt-3 text-sm leading-6">
          See something wrong? No account needed. Every report is reviewed before anything on the site changes.
        </p>
        <div className="mt-2 text-sm">
          <SomethingOff label="Something off?" />
        </div>
      </section>
    </main>
  );
}
