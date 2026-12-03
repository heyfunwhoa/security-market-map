import Link from "next/link";
import { GitGuardianSourceDirectory } from "@/components/gitguardian-source-directory";
import { gitguardianGuides, guideIndex } from "@/lib/gitguardian-source-guides";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({ title: "GitGuardian identity and credential inventory", description: "Explore what GitGuardian inventories across vaults, CI systems, workloads, identity providers and SaaS applications.", path: guideIndex });

export default function Page() {
  const rows = gitguardianGuides.map(({ slug, name, group, scope, mode, limit }) => ({ slug, name, group, scope, mode, limit }));
  return <main className="mx-auto max-w-6xl px-4 py-10">
    <Link className="inline-flex min-h-11 items-center text-primary underline" href="/vendors/gitguardian#platform-coverage">GitGuardian company profile</Link>
    <h1 className="mt-3 text-3xl font-semibold">GitGuardian identity and credential inventory</h1>
    <p className="mt-3 max-w-3xl leading-7">Choose an integration to see which credentials, identities and permissions it inventories.</p>
    <a className="inline-flex min-h-11 items-center text-primary underline" href="https://detector-coverage-atlas.vercel.app/connectors/compare#source-guides">Scanning source guides in Secret Scanning Atlas (reviewer access)</a>
    <GitGuardianSourceDirectory rows={rows}/>
  </main>;
}
