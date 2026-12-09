import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { catalog } from "@/lib/catalog";
import { seatById, seats } from "@/lib/persona-graph";
import type { FeaturedUseCase } from "@/lib/home-sections";

/** Seats a seller meets most often, in the order the homepage shows them. All are existing /personas pages. */
export const MEETING_SEAT_IDS = ["identity-security", "ciso", "appsec", "platform", "cloud-sec", "soc-lead", "data-security", "security-architect"] as const;

const trigger = "h-11 px-4 text-sm data-[state=active]:font-semibold";

/**
 * "Prep for a call": two ways into the same map. By buyer problem lists featured use cases;
 * by who you're meeting lists buyer seats. Both link to existing pages.
 */
export function HomePrep({ featured }: { featured: FeaturedUseCase[] }) {
  const meeting = MEETING_SEAT_IDS.map((id) => seatById(id)).filter((seat) => seat !== undefined);
  return (
    <section className="mt-14" aria-labelledby="prep-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 id="prep-heading" tabIndex={-1} className="scroll-mt-24 text-3xl tracking-tight focus-visible:outline-2 focus-visible:outline-ring">Prep for a call</h2>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">Start from the buyer&apos;s problem or from who you&apos;re meeting.</p>
      <Tabs defaultValue="problem" className="mt-4">
        <TabsList aria-label="Prep for a call" className="h-auto">
          <TabsTrigger value="problem" className={trigger}>By buyer problem</TabsTrigger>
          <TabsTrigger value="seat" className={trigger}>By who you&apos;re meeting</TabsTrigger>
        </TabsList>
        <TabsContent value="problem" className="mt-3">
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {featured.map(({ useCase, category }) => (
              <li key={useCase.id}>
                <Link href={`/use-cases/${useCase.slug}`} className="flex h-full flex-col gap-2 rounded-xl border border-border bg-card p-4 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {category ? <span className="text-sm text-muted-foreground">{category}</span> : null}
                  <span className="font-heading text-xl leading-snug">{useCase.buyerQuestion}</span>
                  <span className="mt-auto text-sm text-primary">{useCase.name} →</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/use-cases" className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">All {catalog.useCases.length} use cases</Link>
        </TabsContent>
        <TabsContent value="seat" className="mt-3">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {meeting.map((seat) => (
              <li key={seat.id}>
                <Link href={`/personas/${seat.id}`} className="flex h-full flex-col gap-1 rounded-xl border border-border bg-card p-4 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <span className="font-semibold">{seat.name} <span aria-hidden="true" className="text-primary">→</span></span>
                  <span className="text-sm text-muted-foreground">{seat.profile.job}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted-foreground">
            Each page has the seat&apos;s sourced pains, the titles they go by, what they own and questions to ask.{" "}
            <Link href="/personas" className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">All {seats().length} buyer seats</Link>
          </p>
        </TabsContent>
      </Tabs>
    </section>
  );
}
