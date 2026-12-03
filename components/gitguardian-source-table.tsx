import Link from "next/link";
import type { GitGuardianGuide } from "@/lib/gitguardian-source-guides";

export type GuideRow = Pick<GitGuardianGuide, "slug" | "name" | "scope" | "mode" | "limit" | "group">;

export function GitGuardianSourceTable({ rows, caption }: { rows: GuideRow[]; caption: string }) {
  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-ring" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[46rem] text-left text-sm leading-6">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted"><tr>
          {["Source", "What it inspects", "When it runs", "Coverage limit"].map((label) => <th key={label} scope="col" className="px-3 py-2 font-semibold">{label}</th>)}
        </tr></thead>
        <tbody className="divide-y">{rows.map((row) => <tr key={row.slug} className="align-top">
          <th scope="row" className="min-w-32 p-3 font-medium"><Link className="inline-flex min-h-11 items-start text-primary underline underline-offset-4" href={"/vendors/gitguardian/sources/" + row.slug}>{row.name}</Link></th>
          <td className="p-3">{row.scope}</td><td className="min-w-28 p-3">{row.mode}</td><td className="p-3">{row.limit}</td>
        </tr>)}</tbody>
      </table>
    </div>
  );
}
