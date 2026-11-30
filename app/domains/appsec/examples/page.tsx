import { AppSecExampleLibrary } from "@/components/appsec-example-library";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { catalog, sourceById } from "@/lib/catalog";
import { appsecExampleTopics, appsecExampleWorkflows, appsecLibraryExamples } from "@/lib/data/appsec-examples";
import { pageMetadata } from "@/lib/page-metadata";

const title = "AppSec worked examples";
const description = "Explore application security decisions by workflow or technology. Each example shows evidence to request, what to verify and the guidance behind it.";
export const metadata = pageMetadata({ title, description, path: "/domains/appsec/examples" });

export default function AppSecExamplesPage() {
  const topics = Object.entries(appsecExampleTopics).map(([id, { label, workflow }]) => ({ id, label, workflow }));
  const examples = appsecLibraryExamples.map((example) => {
    const source = sourceById(example.sourceId)!;
    const category = catalog.categories.find((item) => item.id === example.categoryId);
    return {
      ...example,
      source: { title: source.title, href: source.canonicalUrl },
      category: category && { name: category.name, href: `/categories/${category.slug}#category-products` },
    };
  });
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/domains", label: "Domains" }, { href: "/domains/appsec", label: "Application security" }]} current={title} />
      <PageIntro kicker="Application security" title={title} lede={description} />
      <AppSecExampleLibrary examples={examples} topics={topics} workflows={Object.entries(appsecExampleWorkflows)} />
    </main>
  );
}
