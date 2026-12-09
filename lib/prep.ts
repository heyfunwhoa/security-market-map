import { catalog, securityDomains } from "./catalog";
import { domainBuyerGuides } from "./data/domain-buyer-guides";
import { questionsForDomain } from "./domain-study";
import { seatById } from "./persona-graph";

/** Seats a seller meets most often, in picker order. Each is an existing /personas page. */
export const PREP_SEAT_IDS = ["identity-security", "ciso", "appsec", "platform", "cloud-sec", "soc-lead", "data-security", "grc-owner"] as const;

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
    qualification: catalog.qualificationQuestions.filter((item) => item.appliesTo.kind === "seat" && item.appliesTo.id === seatId),
    objections: catalog.objections.filter((item) => item.seatIds.includes(seatId)).slice(0, 2),
  };
}

export function prepSeats() {
  return PREP_SEAT_IDS.flatMap((id) => {
    const seat = seatById(id);
    if (!seat) return [];
    const domain = seat.profile.primaryDomainId ? securityDomains.find((item) => item.id === seat.profile.primaryDomainId) : undefined;
    return [{ id, name: seat.name, area: domain?.name ?? "Every domain" }];
  });
}
