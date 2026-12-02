import { isProductResearchSlug } from "@/lib/product-destination";
import { productComparisonUrl } from "@/lib/landscape-shortlist";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { catalog, domainIdsForCategories, searchAliases, searchIndex } from "@/lib/catalog";
import { incidentSearchHits } from "@/lib/incident-feed";
import { dealSearchHits } from "@/lib/deals";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { PrintPrep } from "@/components/print-prep";
import { Analytics } from "@vercel/analytics/next";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const DESCRIPTION =
  "The security and engineering world, mapped with sources. Sourced market intelligence: browse domains, categories and product profiles, and follow the source and date behind each claim. Formerly the Security Market Map.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "stack atlas",
    template: "%s · stack atlas",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "stack atlas",
    title: "stack atlas | the security and engineering world, mapped with sources",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "stack atlas | the security and engineering world, mapped with sources",
    description: DESCRIPTION,
  },
  keywords: ["stack atlas", "Security Market Map", "security market map", "secrets detection", "application security", "observability"],
};

const profileComparisons = Object.fromEntries(
  catalog.products.filter((product) => isProductResearchSlug(product.slug))
    .map((product) => [`/products/${product.slug}`, productComparisonUrl(product)]),
);

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:shadow"
          >
            Skip to content
          </a>
          <SiteHeader profileComparisons={profileComparisons} hits={[...searchIndex(), ...incidentSearchHits(domainIdsForCategories), ...dealSearchHits(domainIdsForCategories)]} aliases={searchAliases()} asOf={catalog.asOf} />
          <PrintPrep />
          <div id="content" tabIndex={-1}>{children}</div>
          <SiteFooter asOf={catalog.asOf} />
        </TooltipProvider>
        </ThemeProvider>
        <Analytics />
        </body>
    </html>
  );
}
