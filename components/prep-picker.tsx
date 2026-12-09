import Link from "next/link";
import { seats } from "@/lib/persona-graph";
import { prepSeats } from "@/lib/prep";

/** The list of seats on the left of /prep. The current seat is marked for screen readers and sighted users. */
export function PrepPicker({ current }: { current?: string }) {
  return (
    <nav id="prep-picker" aria-label="Who are you meeting?" className="scroll-mt-24">
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
        {prepSeats().map((seat) => {
          const active = seat.id === current;
          return (
            <li key={seat.id}>
              <Link
                href={`/prep/${seat.id}`}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 flex-col rounded-lg border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${active ? "border-primary bg-card font-semibold" : "border-border hover:bg-muted"}`}
              >
                <span>{seat.name}</span>
                <span className="text-xs font-normal text-muted-foreground">{seat.area}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/personas" className="mt-2 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">
        All {seats().length} buyer seats
      </Link>
    </nav>
  );
}
