import Link from "next/link";
import { GitGuardianSourceDirectory } from "@/components/gitguardian-source-directory";
import { gitguardianGuides, guideIndex } from "@/lib/gitguardian-source-guides";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ title: "GitGuardian source guides", description: "Explore what each GitGuardian integration can inspect, when it runs, what access it needs and where coverage stops.", path: guideIndex });

export default function Page() {
  const rows = gitguardianGuides.map(({ slug, name, group, scope, mode, limit }) => ({ slug, name, group, scope, mode, limit }));
  return <main className="mx-auto max-w-6xl px-4 py-10">
    <Link className="inline-flex min-h-11 items-center text-primary underline" href="/vendors/gitguardian#platform-coverage">GitGuardian company profile</Link>
    <h1 className="mt-3 text-3xl font-semibold">GitGuardian source guides</h1>
    <p className="mt-3 max-w-3xl leading-7">Choose a source to inspect its reach, access requirements and limits. Connected systems, public exposure, developer tools and identity inventory each have their own entries.</p>
    <GitGuardianSourceDirectory rows={rows}/>
  </main>;
}
