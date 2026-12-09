import { catalog, securityDomains, sourceById } from "./catalog";
import { isSourceStale } from "./coverage";
import { stats } from "./data/stats";
import { domainBuyerGuides } from "./data/domain-buyer-guides";
import { questionsForDomain } from "./domain-study";
import { seatById, seatLinks } from "./persona-graph";

/** Seats a seller meets most often, in picker order. Each is an existing /personas page. */
export const PREP_SEAT_IDS = ["identity-security", "ciso", "appsec", "platform", "cloud-sec", "soc-lead", "data-security", "grc-owner"] as const;

/** Most stats shown on one prep page, so it stays one page. */
export const PREP_NUMBERS_SHOWN = 3;
/** A stat stops showing on prep pages this many years after its report year (see docs/market-research/key-numbers.md). */
export const PREP_STAT_MAX_AGE_YEARS = 2;

export type PrepQuestion = { title: string; question: string; categories: { name: string; slug: string }[] };

/** Everything the prep page shows for one seat, built only from existing catalog records. */
export function prepView(seatId: string) {
  const seat = seatById(seatId);
  if (!seat) return undefined;
  const profile = seat.profile;
  const domain = profile.primaryDomainId ? securityDomains.find((item) => item.id === profile.primaryDomainId) : undefined;
  const guide = domain ? domainBuyerGuides[domain.id] : undefined;
  const categoryById = new Map(catalog.categories.map((category) => [category.id, category]));

  const questions: PrepQuestion[] = guide
    ? guide.groups.map((group) => ({
        title: group.title,
        question: group.question,
        categories: group.categoryIds.flatMap((id) => {
          const category = categoryById.get(id);
          return category ? [{ name: category.name, slug: category.slug }] : [];
        }),
      }))
    : domain
      ? questionsForDomain(domain.id).map((item) => ({ title: item.name, question: item.question, categories: [] }))
      : [];

  const domainCategoryIds = new Set(domain?.categoryIds ?? []);
  const useCases = guide
    ? guide.useCaseIds.flatMap((id) => catalog.useCases.find((item) => item.id === id) ?? [])
    : catalog.useCases.filter((useCase) => useCase.categoryIds.some((id) => domainCategoryIds.has(id))).slice(0, 3);

  const productCount = domain
    ? catalog.products.filter((product) => product.primaryCategoryIds.some((id) => domainCategoryIds.has(id))).length
    : 0;

  return {
    seat,
    profile,
    domain,
    questions,
    useCases,
    productCount,
    /** Seats connected to this one, outgoing first, then by evidence (sourced before hypothesis). */
    team: seatLinks(seatId)
      .flatMap((link) => {
        const other = seatById(link.seatId);
        return other ? [{ ...link, name: other.name }] : [];
      })
      .sort((a, b) => (a.direction === b.direction ? 0 : a.direction === "out" ? -1 : 1) || Number(a.edge.evidence === "hypothesis") - Number(b.edge.evidence === "hypothesis")),
    qualification: catalog.qualificationQuestions.filter((item) => item.appliesTo.kind === "seat" && item.appliesTo.id === seatId),
    numbers: prepNumbers(seatId),
    objections: catalog.objections.filter((item) => item.seatIds.includes(seatId)).slice(0, 2),
  };
}

/**
 * Key numbers for one seat, current ones only: independent research first, vendor-run research after, each with the
 * source it is checked against. Empty when no stat is tagged to the seat.
 */
export function prepNumbers(seatId: string) {
  const oldestYear = Number(catalog.asOf.slice(0, 4)) - PREP_STAT_MAX_AGE_YEARS;
  return stats
    .filter((stat) => stat.seatIds.includes(seatId) && stat.year >= oldestYear && stat.verification.status !== "disputed")
    .flatMap((stat) => {
      const source = sourceById(stat.sourceId);
      return source ? [{ stat, source, recheckDue: isSourceStale(source, catalog.asOf) }] : [];
    })
    .sort((a, b) => Number(Boolean(a.stat.vendorRun)) - Number(Boolean(b.stat.vendorRun)))
    .slice(0, PREP_NUMBERS_SHOWN);
}

export function prepSeats() {
  return PREP_SEAT_IDS.flatMap((id) => {
    const seat = seatById(id);
    if (!seat) return [];
    const domain = seat.profile.primaryDomainId ? securityDomains.find((item) => item.id === seat.profile.primaryDomainId) : undefined;
    return [{ id, name: seat.name, area: domain?.name ?? "Every domain" }];
  });
}
