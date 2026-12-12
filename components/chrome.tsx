"use client";

import { SavedCount } from "@/components/saved-count";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ANSWER_LABELS, readableStatus, TRUST_FAMILIES, TRUST_MEANINGS, TRUST_TONES, trustLabel } from "@/lib/evidence-labels";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SearchCommand } from "@/components/search-panel";
import { KristenAingMark, StackAtlasMark } from "@/components/brand-mark";
import { ThemeChoice } from "@/components/theme-choice";
import { SomethingOff } from "@/components/something-off";
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

/**
 * Menu groups are named for what a visitor is trying to do (UX audit item 1).
 * Every page keeps its address; only the grouping and order changed.
 */
const NAV_GROUPS = [
  // Menu order follows the site's three jobs: understand the map, prep for a call, stay current. Learn and About support them.
  // Broad to specific: area, buyer problem, category, products, then the evidence side by side.
  { title: "Map", links: [
    { href: "/domains", label: "Explore domains", description: "Start with broad security areas and their categories." },
    { href: "/use-cases", label: "Use cases", description: "Browse the problems buyers are evaluating." },
    { href: "/categories", label: "Categories A–Z", description: "Find a category by name or acronym and see its domains." },
    { href: "/landscape", label: "Products & vendors", description: "Filter vendors and products, inspect details, and build a shortlist." },
    { href: "/compare", label: "Compare products", description: "Compare product evidence side by side for a specific use case." },
  ] },
  { title: "Prep", links: [
    { href: "/prep", label: "Prep for a call", description: "Pick who you're meeting: their questions, pains, what to ask and pushback." },
    { href: "/personas", label: "Buyer seats", description: "Who buys, uses, approves, and blocks, with pains and titles." },
    { href: "/territory", label: "Territory planning", description: "Organize account and territory research." },
    { href: "/budget", label: "Budget worksheet", description: "Work through price signals and budget assumptions." },
    { href: "/saved", label: "Saved", description: "Pages you saved in this browser for your next call." },
  ] },
  { title: "What's new", links: [
    { href: "/incidents", label: "Incidents", description: "Reviewed, sourced security incidents with talk tracks." },
    { href: "/deals", label: "Deals & acquisitions", description: "Announced and closed security M&A, with sources." },
  ] },
  // Basics first, then how pieces fit, then outside frameworks; the graph last because it assumes the rest.
  { title: "Learn", links: [
    { href: "/learn", label: "Concepts & scenarios", description: "Understand terminology and practical scenarios." },
    { href: "/control-map", label: "Security controls", description: "Explore the controls that address security problems." },
    { href: "/connections", label: "How tools connect", description: "Explore identity, secrets, and adjacent security jobs." },
    { href: "/attack-path", label: "Attack paths", description: "Follow how an exposure can lead to an attack." },
    { href: "/standards", label: "Standards & practices", description: "Find official security guidance, scoped requirements and the buyer questions they support." },
    { href: "/frameworks", label: "Analyst frameworks", description: "Explore emerging frameworks from security market research." },
    { href: "/evidence-graph", label: "Evidence graph", description: "Inspect sourced identity, secrets, and non-human identity relationships." },
  ] },
  { title: "About", links: [
    { href: "/methodology", label: "Methodology", description: "How evidence, status labels, and Unknown work on this map." },
    { href: "/sources", label: "Sources & references", description: "Inspect the references behind the research." },
    { href: "/about", label: "About", description: "Who maintains the map and what it is for." },
  ] },
];

/**
 * Desktop header: one dropdown per group. Incidents and Deals share "What's new", so what just happened is in one
 * place. "About" pages explain the site rather than the market, so they sit in the footer on desktop
 * and in the drawer on smaller screens. Groups with more than four pages lay out in two columns.
 * HEADER_DIRECT_HREFS lists pages to show as plain header links instead; it is empty for now.
 */
const HEADER_DIRECT_HREFS: string[] = [];
const FOOTER_GROUP = "About";
export const DESKTOP_DROPDOWNS = NAV_GROUPS.filter((group) => group.title !== FOOTER_GROUP).map((group) => ({
  ...group,
  links: group.links.filter((link) => !HEADER_DIRECT_HREFS.includes(link.href)),
}));
export const FOOTER_LINKS = NAV_GROUPS.find((group) => group.title === FOOTER_GROUP)!.links;
export const HEADER_LINKS = HEADER_DIRECT_HREFS.map((href) => NAV_GROUPS.flatMap((group) => group.links).find((link) => link.href === href)!);
export const NAV_GROUP_TITLES = NAV_GROUPS.map((group) => group.title);
export const NAV_HREFS = NAV_GROUPS.flatMap((group) => group.links.map((link) => link.href));

const navLinkClass = "inline-flex min-h-11 items-center rounded-md px-3 text-sm hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteHeader({ asOf, profileComparisons }: { asOf: string; profileComparisons: Record<string, string> }) {
  const pathname = usePathname();
  const destination = (href: string) => href === "/compare" ? profileComparisons[pathname] ?? href : href;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const activeGroups = NAV_GROUPS.filter((group) => group.links.some((link) => isActive(link.href))).map((group) => group.title);
  const openGroups = activeGroups.length > 0 ? activeGroups : [NAV_GROUPS[0].title];
  return (
    <header data-site-chrome className="relative z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="flex min-w-0 flex-1 items-center gap-2.5 rounded-sm py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <StackAtlasMark size={30} className="shrink-0" />
          <span className="min-w-0">
            <span className="block font-heading text-lg font-medium leading-snug tracking-tight">stack atlas</span>
            <span className="hidden text-xs text-muted-foreground sm:block">by Kristen Aing · as of {formatDate(asOf)}</span>
          </span>
        </Link>
        <NavigationMenu aria-label="Primary" className="hidden lg:flex">
          <NavigationMenuList>
            {DESKTOP_DROPDOWNS.map((group) => {
              const groupActive = group.links.some((link) => isActive(link.href));
              return <NavigationMenuItem key={group.title}>
                <NavigationMenuTrigger className={cn(groupActive && "font-semibold text-foreground")}>{group.title}</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul
                    className={cn("grid gap-1", group.links.length > 4 ? "w-[36rem] grid-flow-col grid-cols-2 xl:w-[40rem]" : "w-[22rem]")}
                    // Two-column groups fill the left column first, so the list reads top to bottom in menu order.
                    style={group.links.length > 4 ? { gridTemplateRows: `repeat(${Math.ceil(group.links.length / 2)}, auto)` } : undefined}
                  >
                    {group.links.map((link) => <li key={link.href}>
                      <NavigationMenuLink asChild active={isActive(link.href)}>
                        <Link href={destination(link.href)} aria-current={pathname === link.href ? "page" : undefined}>
                          <span className="block text-sm font-medium">{link.label}</span>
                          <span className="mt-1 block text-sm leading-5 text-muted-foreground">{link.description}</span>
                        </Link>
                      </NavigationMenuLink>
                    </li>)}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>;
            })}
            {HEADER_LINKS.map((link) => <NavigationMenuItem key={link.href}>
              <NavigationMenuLink asChild active={isActive(link.href)} className="flex items-center px-3 py-0 text-sm">
                <Link href={destination(link.href)} aria-current={pathname === link.href ? "page" : undefined} className={cn(isActive(link.href) ? "font-semibold" : "text-muted-foreground")}>{link.label}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>)}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden xl:block"><ThemeChoice /></div>
          <SavedCount className="hidden sm:inline-flex" />
          <SearchCommand />
          <Sheet>
            <SheetTrigger className={`${navLinkClass} gap-2 border border-border lg:hidden`}>
              <Menu className="size-4" aria-hidden="true" />Menu
            </SheetTrigger>
            <SheetContent showCloseButton={false} className="data-[side=right]:w-full data-[side=right]:sm:max-w-lg overflow-y-auto overscroll-contain motion-reduce:animate-none motion-reduce:transition-none">
              <SheetHeader className="border-b border-border p-5">
                <div className="flex items-center justify-between gap-3"><SheetTitle className="text-xl">Explore the map</SheetTitle><SheetClose className={`${navLinkClass} border border-border`}>Close</SheetClose></div>
                <SheetDescription>Browse the map, prep for a call, see what&apos;s new, or learn the concepts.</SheetDescription>
              </SheetHeader>
              <nav aria-label="All pages" className="space-y-6 px-5 pb-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-muted-foreground">Theme</span>
                  <ThemeChoice />
                </div>
                <SheetClose asChild><Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`${navLinkClass} border border-border`}>Home overview</Link></SheetClose>
                {/* Groups fold so the drawer opens short: the group holding the current page starts open (Explore on other pages). */}
                <Accordion type="multiple" defaultValue={openGroups}>
                {NAV_GROUPS.map((group) => <AccordionItem key={group.title} value={group.title} className="border-border">
                  <AccordionTrigger className="min-h-11 items-center py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground hover:no-underline">
                    {group.title} <span className="ml-2 font-normal normal-case tracking-normal">({group.links.length})</span>
                  </AccordionTrigger>
                  <AccordionContent className="[&_a]:no-underline">
                  <ul aria-label={group.title} className="space-y-1">{group.links.map((link) => <li key={link.href}>
                    <SheetClose asChild><Link href={destination(link.href)} aria-current={pathname === link.href ? "page" : undefined} className={cn("block min-h-11 rounded-lg p-3 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring", isActive(link.href) && "bg-muted")}>
                      <span className="block font-medium">{link.label}{pathname === link.href && <span className="ml-2 text-xs text-muted-foreground">Current page</span>}</span>
                      <span className="mt-1 block text-sm leading-5 text-muted-foreground">{link.description}</span>
                    </Link></SheetClose>
                  </li>)}</ul>
                  </AccordionContent>
                </AccordionItem>)}
                </Accordion>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ asOf }: { asOf: string }) {
  const linkClass = "inline-flex min-h-11 items-center rounded-sm underline underline-offset-4 hover:text-foreground";
  return (
    <footer data-site-chrome className="mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        <div className="grid gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-heading text-lg font-medium text-foreground">stack atlas</p>
            <p className="mt-1 leading-6">Independent research on security and engineering tools.</p>
            <p className="mt-2 max-w-prose text-xs leading-5">
              Formerly the Security Market Map. The atlas does not rank products or represent
              official classifications from Gartner, Forrester, IDC, SACR, or vendors.
            </p>
          </div>
          <div>
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5">
              {FOOTER_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass}>{link.label}</Link>
              ))}
              <Link href="/privacy" className={linkClass}>Privacy</Link>
              <SomethingOff label="Give feedback" defaultKind="feedback" />
            </nav>
            <p className="flex flex-wrap items-center gap-x-2">
              <span>Related atlas</span>
              <a href="https://secrets.kristenaing.com/" className={linkClass}>Secret Scanning Atlas</a>
            </p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-3">
          <div className="flex flex-wrap items-center gap-x-4">
            <a href="https://www.kristenaing.com" className={cn(linkClass, "gap-1.5")}>
              <KristenAingMark size={16} />by Kristen Aing
            </a>
            <time dateTime={asOf} className="text-xs">As of {formatDate(asOf)}</time>
          </div>
          <div className="flex items-center gap-3 xl:hidden">
            <span>Theme</span>
            <ThemeChoice />
          </div>
        </div>
      </div>
    </footer>
  );
}

const PILL_LABELS: Record<string, string> = {
  taxonomy_mapping: "Taxonomy mapping",
  catalog_structure: "Catalog structure",
  announced: "Announced",
  generally_available: "Documented",
  legacy_name: "Name in transition",
  official_docs: "Official docs",
  vendor_marketing: "Vendor marketing",
  press_release: "Press release",
  customer_story: "Customer story",
  analyst: "Analyst",
  review: "Review",
  standard: "Standard",
  internal_note: "Internal note",
  news: "News coverage",
  legal_summary: "Legal summary",
  academic: "Academic research",
  direct_competitor: "Direct competitor",
  bundled_alternative: "Bundled alternative",
  complement: "Complement",
  partial_overlap: "Partial overlap",
  adjacent_budget: "Adjacent budget",
  seed_reviewed: "Editor reviewed",
  approved: "Reviewed",
  reported: "Reported",
  observed: "Observed",
  draft: "Draft",
  reviewed: "Reviewed",
  not_evaluated: "Not evaluated",
  recheck_due: "Recheck due",
};

/** Trust labels first (lib/evidence-labels.ts), then compare-grid answers, then neutral pills. */
export function pillLabel(status: string): string {
  return trustLabel(status) ?? ANSWER_LABELS[status]?.label ?? PILL_LABELS[status] ?? readableStatus(status);
}

export function StatusPill({ status, explain = true, by }: {
  status: string;
  /** Short firm name for analyst claims, e.g. "Gartner": the pill then reads "Gartner said this". */
  by?: string;
  /**
   * Trust pills open a popover with what the label means. Pass `false` when the pill sits inside a link or
   * another control, where a nested button would be invalid.
   */
  explain?: boolean;
}) {
  // Trust statuses share one label and tone (lib/evidence-labels.ts). Everything else is neutral.
  const trust = trustLabel(status);
  const answer = ANSWER_LABELS[status];
  const tone = trust ? TRUST_TONES[trust] : (answer?.tone ?? "border-stone-300 bg-transparent text-stone-700 dark:border-stone-600 dark:text-stone-200");
  const label = trust === "Analyst said this" && by ? `${by} said this` : pillLabel(status);

  if (trust && explain) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            data-slot="trust-pill"
            aria-label={label === trust ? `${label}. What this label means` : `${label}. ${trust}. What this label means`}
            className={cn(
              "inline-flex cursor-help items-center rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              tone,
            )}
          >
            {label}
          </button>
        </PopoverTrigger>
        <PopoverContent>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{TRUST_FAMILIES[trust]}</p>
          <p className="mt-1 font-semibold">{label === trust ? label : `${label} (${trust})`}</p>
          <p className="mt-1 leading-6 text-muted-foreground">{TRUST_MEANINGS[trust]}</p>
          <Link href="/methodology#trust-labels" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground">
            How trust labels work
          </Link>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        tone,
      )}
    >
      {label}
    </span>
  );
}

export function PageIntro({
  id,
  kicker,
  title,
  lede,
}: {
  id?: string;
  kicker: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="max-w-3xl">
      <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">{kicker}</p>
      <h1 id={id} tabIndex={id ? -1 : undefined} className="mt-2 text-3xl tracking-tight text-balance sm:text-4xl">{title}</h1>
      <p className="mt-3 text-base leading-7 text-muted-foreground">{lede}</p>
    </header>
  );
}
