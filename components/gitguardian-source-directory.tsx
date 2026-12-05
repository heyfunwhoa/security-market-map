"use client";
import { useState } from "react";
import { GitGuardianSourceTable, type GuideRow } from "./gitguardian-source-table";

export function GitGuardianSourceDirectory({ rows }: { rows: GuideRow[] }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("");
  const groups = [...new Set(rows.map((row) => row.group))];
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = rows.filter((row) => {
    const text = [row.name, row.group, row.scope, row.mode, row.limit].join(" ").toLowerCase();
    return (!group || row.group === group) && terms.every((term) => text.includes(term));
  });
  return <>
    <div className="my-5 grid gap-4 sm:grid-cols-2">
      <label className="text-sm font-medium">Find a source
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name, content or scan mode" className="mt-1 block min-h-11 w-full rounded-md border border-border bg-background px-3"/>
      </label>
      <label className="text-sm font-medium">Source family
        <select value={group} onChange={(e) => setGroup(e.target.value)} className="mt-1 block min-h-11 w-full rounded-md border border-border bg-background px-3">
          <option value="">All families</option>{groups.map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
    </div>
    <p role="status" className="text-sm text-muted-foreground">{matches.length} of {rows.length} guides</p>
    {!matches.length && <button type="button" className="min-h-11 text-primary underline" onClick={() => { setQuery(""); setGroup(""); }}>Clear filters</button>}
    {groups.map((name) => {
      const entries = matches.filter((row) => row.group === name);
      return entries.length > 0 && <section key={name} className="mt-8"><h2 className="text-xl font-semibold">{name}</h2><GitGuardianSourceTable rows={entries} caption={name}/></section>;
    })}
  </>;
}
