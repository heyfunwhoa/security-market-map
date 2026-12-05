import Link from "next/link";
import { notFound } from "next/navigation";
import { gitguardianGuides, guideIndex } from "@/lib/gitguardian-source-guides";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ source: string }> };
export function generateStaticParams() { return gitguardianGuides.map(({ slug }) => ({ source: slug })); }
export const dynamicParams = false;
async function getGuide(params: Props["params"]) {
  const { source } = await params;
  return gitguardianGuides.find((entry) => entry.slug === source) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const guide = await getGuide(params);
  return pageMetadata({ title: guide.name + " · GitGuardian coverage", description: guide.scope, path: guideIndex + "/" + guide.slug });
}
export default async function Page({ params }: Props) {
  const guide = await getGuide(params);
  const fields = [
    ["When it runs", guide.mode], ["Access and setup", guide.access], ["Where coverage stops", guide.limit],
    ["Plan and deployment", guide.edition ?? "The reviewed entry does not establish eligibility across all plans and deployments. Confirm the proposed configuration."],
    ["What to verify in a pilot", guide.question],
  ];
  return <main className="mx-auto max-w-3xl px-4 py-10">
    <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-4 text-sm text-primary underline">
      <Link className="inline-flex min-h-11 items-center" href="/vendors/gitguardian#platform-coverage">GitGuardian</Link>
      <Link className="inline-flex min-h-11 items-center" href={guideIndex}>All inventory guides</Link>
    </nav>
    <p className="mt-5 text-sm text-muted-foreground">{guide.group}</p>
    <h1 className="mt-1 text-3xl font-semibold">{guide.name}</h1>
    <p className="mt-3 text-lg leading-7">{guide.scope}</p>
    <dl className="mt-6 divide-y border-y border-border">{fields.map(([label, value]) => <div key={label} className="py-4 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-4">
      <dt className="font-semibold">{label}</dt><dd className="mt-1 leading-7 sm:mt-0">{value}</dd>
    </div>)}</dl>
    <h2 className="mt-7 text-xl font-semibold">Evidence</h2>
    <p className="mt-2 text-sm text-muted-foreground">Vendor documentation reviewed {formatDate(guide.reviewedAt)}. Operation in a customer environment has not been tested.</p>
    <ul className="text-sm text-primary underline"><li><a href={guide.url} className="inline-flex min-h-11 items-center">{guide.documentTitle}</a></li>
      {guide.also && <li><a className="inline-flex min-h-11 items-center" href={guide.also}>Coverage and availability overview</a></li>}
    </ul>
  </main>;
}
