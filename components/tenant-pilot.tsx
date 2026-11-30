"use client";

import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowRight, Check, CircleHelp, X } from "lucide-react";
import { assessFixture, tenantPilotChecks, type PilotStatus } from "@/lib/data/tenant-pilot";

const field = "block w-full min-h-11 rounded border border-input bg-background p-2 focus-visible:outline-2 focus-visible:outline-ring";
const button = "min-h-11 rounded border border-input bg-card px-4 font-medium focus-visible:outline-2 focus-visible:outline-ring";
const metadataFields = ["Product and edition", "Environment and build", "Reviewer", "Decision and rationale"] as const;

export function TenantPilot() {
  const [fixture, setFixture] = useState("revoked");
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [granted, setGranted] = useState(false);
  const [selected, setSelected] = useState<typeof tenantPilotChecks[number]["id"]>("app");

  const results = tenantPilotChecks.map((check) => {
    const override = overrides[check.id];
    const observed = override
      ? (override === "missing" ? null : override === "allowed")
      : (fixture === "missing" && check.id === "export" ? null : fixture === "allowed" || (fixture === "mismatch" && check.id === "retrieval"));
    return { ...check, observed, status: assessFixture({ layer: check.id, permitted: granted, observed }) };
  });
  const active = results.find((result) => result.id === selected)!;
  const counts = (["Pass", "Fail", "Untested"] as const).map((status) =>
    `${results.filter((result) => result.status === status).length} ${status.toLowerCase()}`,
  );

  function exportScorecard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = new FormData(event.currentTarget);
    const output = {
      scenario: "SaaS AI search tenant isolation",
      exportedAt: new Date().toISOString(),
      metadata: Object.fromEntries(metadataFields.map((key) => [key, input.get(key)])),
      checks: tenantPilotChecks.map(({ id, layer, owner }) => ({
        layer, owner, status: input.get(id + "-status"), expected: input.get(id + "-expected"),
        observed: input.get(id + "-observed"), evidence: input.get(id + "-evidence"),
      })),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(output, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "tenant-isolation-pilot.json";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <>
    <section id="checker" className="mt-6 scroll-mt-24 rounded-xl border border-border bg-card p-4 sm:p-5" aria-labelledby="checker-title">
      <h2 id="checker-title" className="text-xl font-semibold">Explore the access path</h2>
      <p className="my-2 max-w-3xl text-sm">Select a layer to inspect its evidence. Change the expected access separately from the saved synthetic observations to see where they disagree.</p>
      <div className="my-4 grid items-start gap-4 md:grid-cols-2">
        <fieldset>
          <legend className="font-medium">Expected access</legend>
          <div className="mt-1 grid grid-cols-2 gap-1 rounded-lg border border-input p-1">
            {([true, false] as const).map((value) => <label key={String(value)} className="cursor-pointer">
              <input className="peer sr-only" type="radio" name="expected-access" checked={granted === value} onChange={() => setGranted(value)} />
              <span className="flex min-h-11 items-center justify-center rounded px-2 text-center text-sm peer-checked:bg-primary peer-checked:font-semibold peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-ring motion-safe:transition-colors">
                {value ? "Access granted" : "Access revoked"}
              </span>
            </label>)}
          </div>
        </fieldset>
        <div>
          <label htmlFor="fixture" className="font-medium">Observed sample fixture</label>
          <select id="fixture" className={field + " mt-1"} value={fixture} onChange={(event) => { setFixture(event.target.value); setOverrides({}); }}>
            <option value="allowed">Authorized baseline</option>
            <option value="revoked">Revoked access with matching observations</option>
            <option value="missing">Revoked access with missing export evidence</option>
            <option value="mismatch">Revoked access with a retrieval mismatch</option>
          </select>
        </div>
      </div>
      <p role="status" className="mb-2 text-sm font-medium">{counts.join(" · ")}</p>
      <ol className="grid gap-5 lg:grid-cols-6" aria-label="Access path layers">
        {results.map(({ id, layer, status }, index) => {
          const Icon = status === "Pass" ? Check : status === "Fail" ? X : CircleHelp;
          return <li key={id} className="relative min-w-0">
            <button type="button" aria-pressed={selected === id} aria-controls="access-layer-detail"
              onClick={() => setSelected(id)}
              className="flex min-h-14 w-full items-center justify-between gap-2 rounded-lg border border-border bg-background p-2.5 text-left text-sm hover:border-primary aria-pressed:border-primary aria-pressed:bg-muted aria-pressed:ring-1 aria-pressed:ring-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-safe:transition-colors lg:min-h-24 lg:flex-col lg:items-start">
              <span className="font-semibold">{layer}</span>
              <span className={`flex items-center gap-1 ${status === "Fail" ? "font-semibold text-destructive" : "text-muted-foreground"}`}><Icon size={16} aria-hidden="true" />{status}</span>
            </button>
            {index < results.length - 1 && <>
              <ArrowDown className="absolute -bottom-[18px] left-3 lg:hidden" size={15} aria-hidden="true" />
              <ArrowRight className="absolute -right-[18px] top-1/2 hidden -translate-y-1/2 lg:block" size={15} aria-hidden="true" />
            </>}
          </li>;
        })}
      </ol>
      <div id="access-layer-detail" className="mt-4 rounded-lg border border-border bg-background p-4" aria-live="polite">
        <h3 className="text-lg font-semibold">{active.layer}</h3>
        <dl className="mt-2 grid gap-3 text-sm sm:grid-cols-3">
          <div><dt className="font-semibold">Expected access</dt><dd>{granted ? "Allowed" : "Denied"}</dd></div>
          <div><dt className="font-semibold">Observed access</dt><dd>{active.observed === null ? "No observation" : active.observed ? "Allowed" : "Denied"}</dd></div>
          <div><dt className="font-semibold">Fixture result</dt><dd>{active.status}</dd></div>
          <div><dt className="font-semibold">Typical owner</dt><dd>{active.owner}</dd></div>
          <div className="sm:col-span-2"><dt className="font-semibold">Evidence to request</dt><dd>{active.evidence}</dd></div>
        </dl>
      </div>
      <details className="mt-3">
        <summary className="min-h-11 cursor-pointer py-2">Edit synthetic observations</summary>
        <div className="grid gap-2 sm:grid-cols-2">
          {tenantPilotChecks.map(({ id, layer }) => <div key={id}>
            <label htmlFor={`observation-${id}`}>{layer}</label>
            <select id={`observation-${id}`} className={field} value={overrides[id] ?? ""} onChange={(event) => {
              setOverrides({ ...overrides, [id]: event.target.value });
            }}>
              <option value="">Use fixture observation</option>
              <option value="allowed">Access allowed</option>
              <option value="denied">Access denied</option>
              <option value="missing">No recorded observation</option>
            </select>
          </div>)}
        </div>
      </details>
    </section>
    <section id="scorecard" className="mt-8 scroll-mt-24" aria-labelledby="scorecard-title">
      <h2 id="scorecard-title" className="text-xl font-semibold">Editable pilot scorecard</h2>
      <p className="my-2">Use approved evidence references and synthetic or redacted notes. Export your worksheet before leaving the page. Fixture results and pilot entries are recorded independently.</p>
      <form onSubmit={exportScorecard} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">{metadataFields.map((label) =>
          <label key={label}>{label}<input className={field} name={label} /></label>)}</div>
        {tenantPilotChecks.map(({ id, layer }) => <fieldset key={id} className="grid gap-3 rounded-xl border border-border p-4 sm:grid-cols-2">
          <legend className="px-1 font-semibold">{layer}</legend>
          <label>Status<select name={id + "-status"} className={field}>{(["Untested", "Pass", "Partial", "Fail"] satisfies PilotStatus[]).map((status) =>
            <option key={status}>{status}</option>)}</select></label>
          <label>Evidence reference<input name={id + "-evidence"} className={field} /></label>
          <label>Expected behavior<textarea name={id + "-expected"} className={field} /></label>
          <label>Observed result<textarea name={id + "-observed"} className={field} /></label>
        </fieldset>)}
        <button className={button} type="submit">Download scorecard (JSON)</button>
      </form>
    </section>
  </>;
}
