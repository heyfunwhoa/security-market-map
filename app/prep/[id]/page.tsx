import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageActions } from "@/components/page-actions";
import { PrepPicker } from "@/components/prep-picker";
import { catalog, securityDomains, sourceById } from "@/lib/catalog";
import { EVIDENCE_LABEL } from "@/lib/persona-labels";
import { formatDate } from "@/lib/format";
import { PREP_SEAT_IDS, prepView } from "@/lib/prep";

export function generateStaticParams() {
  return PREP_SEAT_IDS.map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const view = prepView(id);
  if (!view) return {};
  return { title: `Prep: ${view.seat.name}`, description: `Questions on their mind, what hurts, what to ask and how a ${view.seat.name} pushes back.` };
}

const h2 = "scroll-mt-24 text-xl font-semibold";
const card = "rounded-lg border border-border p-3";

export default async function PrepSeatPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!(PREP_SEAT_IDS as readonly string[]).includes(id)) notFound();
  const view = prepView(id);
  if (!view) notFound();
  const { seat, profile, domain, questions, useCases, productCount, qualification, objections } = view;
  const publisher = (sourceId: string) => sourceById(sourceId)?.publisher ?? sourceId;

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/prep", label: "Prep for a call" }]} current={seat.name} />
      <div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="order-last lg:order-none">
          <p className="mb-2 text-xs font-semibold tracking-[0.12em] text-primary uppercase">Who are you meeting?</p>
          <PrepPicker current={id} />
        </aside>

        <article aria-labelledby="prep-title" className="min-w-0">
          <a href="#prep-picker" className="mb-3 inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4 lg:hidden">Meeting someone else? Pick another seat</a>
          <p className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">{domain ? domain.name : "Every domain"}</p>
          <h1 id="prep-title" className="mt-1 text-4xl tracking-tight">{seat.name}</h1>
          <p className="mt-2 max-w-3xl text-lg text-muted-foreground">{profile.job}</p>
          <PageActions kind="persona" href={`/prep/${id}`} name={`Prep: ${seat.name}`} />

          <section className="mt-8" aria-labelledby="prep-questions">
            <h2 id="prep-questions" className={h2}>Questions on their mind</h2>
            {questions.length > 0 ? (
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {questions.map((item) => (
                  <li key={item.title} className={card}>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-1 text-sm leading-6">{item.question}</p>
                    {item.categories.length > 0 ? (
                      <p className="mt-2 flex flex-wrap gap-x-3 text-xs">
                        {item.categories.map((category) => (
                          <Link key={category.slug} href={`/categories/${category.slug}`} className="inline-flex min-h-8 items-center text-primary underline underline-offset-4">{category.name}</Link>
                        ))}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : domain ? (
              <p className="mt-3 text-sm leading-6">
                No buyer questions are recorded for {domain.name} yet. That is a gap in this map.{" "}
                <Link href={`/domains/${domain.slug}`} className="text-primary underline underline-offset-4">Open the {domain.name} page</Link> for its categories.
              </p>
            ) : (
              <div className="mt-3 text-sm leading-6">
                <p>This seat spans every domain. Start from the area the conversation is about:</p>
                <p className="mt-2 flex flex-wrap gap-x-4">
                  {securityDomains.map((item) => (
                    <Link key={item.id} href={`/domains/${item.slug}`} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">{item.name}</Link>
                  ))}
                </p>
              </div>
            )}
          </section>

          <section className="mt-8" aria-labelledby="prep-pains">
            <h2 id="prep-pains" className={h2}>What hurts</h2>
            <ul className="mt-3 space-y-2">
              {profile.pains.map((pain) => (
                <li key={pain.pain} className={`${card} text-sm`}>
                  <p className="font-medium">{pain.pain}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {EVIDENCE_LABEL[pain.evidence]}
                    {pain.sourceIds.length > 0 ? ` · ${pain.sourceIds.map(publisher).join(", ")}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8" aria-labelledby="prep-ask">
            <h2 id="prep-ask" className={h2}>Ask in the deal</h2>
            <ol className="mt-3 space-y-2">
              {qualification.map((item) => (
                <li key={item.id} className={`${card} text-sm`}>
                  <p className="font-medium">{item.question}</p>
                  <p className="mt-1 text-muted-foreground">Good sign: {item.lookFor}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{EVIDENCE_LABEL[item.evidence]}</p>
                </li>
              ))}
            </ol>
          </section>

          {objections.length > 0 ? (
            <section className="mt-8" aria-labelledby="prep-objections">
              <h2 id="prep-objections" className={h2}>If they push back</h2>
              <ul className="mt-3 space-y-2">
                {objections.map((item) => (
                  <li key={item.id} className={`${card} text-sm`}>
                    <p className="font-medium">&ldquo;{item.objection}&rdquo;</p>
                    <p className="mt-1 text-muted-foreground">Usually about: {item.underlyingConcern}</p>
                    <p className="mt-1">Reframe to test: {item.reframe}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{EVIDENCE_LABEL[item.evidence]}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-8 grid gap-4 md:grid-cols-2" aria-label="Budget, use cases and coverage">
            {domain ? (
              <div className={card}>
                <h2 className="text-sm font-semibold">Budget and owner</h2>
                <p className="mt-1 text-sm leading-6">{domain.budget}</p>
                <p className="mt-1 text-sm text-muted-foreground">Typical owner: {domain.typicalOwner}</p>
                <p className="mt-2 text-xs text-muted-foreground">From the {domain.name} domain page · as of {formatDate(catalog.asOf)}</p>
              </div>
            ) : null}
            {useCases.length > 0 ? (
              <div className={card}>
                <h2 className="text-sm font-semibold">Use cases</h2>
                <ul className="mt-1">
                  {useCases.map((item) => (
                    <li key={item.id}><Link href={`/use-cases/${item.slug}`} className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4">{item.name}</Link></li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          <p className="mt-8 flex flex-wrap gap-x-6 text-sm">
            <Link href={`/personas/${id}`} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">Full {seat.name} profile: titles, triggers, sources</Link>
            {domain ? (
              <Link href={`/domains/${domain.slug}`} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">
                {domain.name}: {domain.categoryIds.length} categories, {productCount} products
              </Link>
            ) : null}
          </p>
        </article>
      </div>
    </main>
  );
}
