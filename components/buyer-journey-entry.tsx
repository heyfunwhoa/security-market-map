import Link from "next/link";
import type { BuyerJourney } from "@/lib/data/buyer-journeys";

/** Entry point from a use case or category into its vendor-neutral buyer decision guide. */
export function BuyerJourneyEntry({ journey, href }: { journey: BuyerJourney; href: string }) {
  return (
    <aside aria-label="Buyer decision guide" className="mt-6 rounded-xl border border-primary/40 bg-card p-4 text-sm leading-6">
      <p className="font-semibold">Not sure you need a product yet?</p>
      <p className="mt-1 max-w-3xl text-muted-foreground">
        “{journey.question}” Work through the problem, frameworks, controls, teams and response steps first, then record whether to improve your process, research further, evaluate a category or buy nothing.
      </p>
      <Link href={href} className="mt-2 inline-flex min-h-11 items-center font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        Start the buyer decision guide (11 steps, no vendor names)
      </Link>
    </aside>
  );
}
