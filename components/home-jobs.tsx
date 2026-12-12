import Link from "next/link";
import { seatById, seats as allSeats } from "@/lib/persona-graph";
import { categoryBySlug } from "@/lib/catalog";
import { incidentFeed } from "@/lib/incident-feed";
import { openDeals } from "@/lib/deals";

/** Buyer seats offered as "who are you meeting?" chips. Order follows the identity-first launch. */
export const PREP_SEAT_IDS = ["identity-security", "iga-owner", "pam-owner", "platform", "appsec", "ciso"] as const;

/** Category and domain a seller is most likely to need first. Both reuse existing routes. */
export const UNDERSTAND_LINKS = [
  { href: "/categories/nhi", slug: "nhi" },
  { href: "/domains/identity", label: "Identity security, the whole domain" },
  { href: "/landscape", label: "Look up any vendor" },
] as const;

const chip =
  "inline-flex min-h-11 items-center rounded-full border border-border bg-background px-3 text-sm hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const row =
  "flex min-h-11 items-center justify-between gap-3 border-b border-border py-2 text-sm last:border-b-0 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/**
 * The three jobs the home page is built around: prep for a call, understand a vendor or
 * category, and stay current. Every link points at an existing page, so this adds a way in,
 * not a new place for facts to live.
 */
export function HomeJobs() {
  const seats = PREP_SEAT_IDS.map((id) => seatById(id)).filter((seat) => seat !== undefined);
  const nhi = categoryBySlug("nhi");

  return (
    <section className="mt-10" aria-labelledby="jobs-heading">
      <h2 id="jobs-heading" className="text-3xl tracking-tight">What do you need to do?</h2>
      <ol className="mt-4 grid gap-4 lg:grid-cols-3">
        <li className="flex flex-col rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">1 · Prep for a call</p>
          <h3 className="mt-2 text-xl leading-snug">Who are you meeting?</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Pick their role for pains, questions to ask and objections, each marked sourced or hypothesis.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Buyer roles">
            {seats.map((seat) => (
              <li key={seat.id}>
                <Link href={`/personas/${seat.id}`} className={chip}>{seat.name}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-auto flex flex-wrap gap-x-4 pt-3 text-sm font-medium">
            <Link href="/personas" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">
              All {allSeats().length} buyer seats
            </Link>
            <a href="#prep-heading" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">
              Or start from the buyer&apos;s problem <span aria-hidden="true">↓</span>
            </a>
          </p>
        </li>

        <li className="flex flex-col rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">2 · Understand a vendor or category</p>
          <h3 className="mt-2 text-xl leading-snug">Start with identity and non-human identity</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Products, sourced claims and what is still Unknown, with a link back out to the wider domain.
          </p>
          <ul className="mt-2">
            {UNDERSTAND_LINKS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={row}>
                  <span>{"slug" in item ? (nhi?.name ?? "Non-human identity") : item.label}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </li>

        <li className="flex flex-col rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">3 · Stay current</p>
          <h3 className="mt-2 text-xl leading-snug">What changed lately</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Incidents with talk tracks, acquisitions still open, and the claims checked most recently.
          </p>
          <ul className="mt-2">
            <li>
              <Link href="/incidents" className={row}>
                <span>{incidentFeed.length} reviewed incidents</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <Link href="/deals" className={row}>
                <span>{openDeals.length} deals with no announced close</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
            <li>
              <a href="#whats-new-heading" className={row}>
                <span>What&apos;s new: incidents, deals, checked claims</span>
                <span aria-hidden="true">↓</span>
              </a>
            </li>
          </ul>
        </li>
      </ol>
    </section>
  );
}
