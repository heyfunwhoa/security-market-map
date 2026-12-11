import { isProductResearchSlug } from "@/lib/product-destination";
import { productComparisonUrl } from "@/lib/landscape-shortlist";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { SiteFooter, SiteHeader } from "@/components/chrome";
import { catalog } from "@/lib/catalog";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { PrintPrep } from "@/components/print-prep";
import { PageAnalytics } from "@/components/page-analytics";

// Geist is self-hosted (SIL OFL 1.1, see app/fonts/OFL-Geist.txt) so builds don't fetch from Google Fonts.
const geist = localFont({
  src: "./fonts/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--font-geist",
});

const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  weight: "100 900",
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
          <SiteHeader profileComparisons={profileComparisons} asOf={catalog.asOf} />
          <PrintPrep />
          <div id="content" tabIndex={-1}>{children}</div>
          <SiteFooter asOf={catalog.asOf} />
        </TooltipProvider>
        </ThemeProvider>
        <PageAnalytics />
        </body>
    </html>
  );
}
