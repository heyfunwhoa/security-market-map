"use client";

import { useState, type FormEvent } from "react";
import { assessFixture, tenantPilotChecks, type PilotStatus } from "@/lib/data/tenant-pilot";

const field = "block w-full min-h-11 rounded border border-input bg-background p-2 focus-visible:outline-2 focus-visible:outline-ring";
const button = "min-h-11 rounded border border-input bg-card px-4 font-medium focus-visible:outline-2 focus-visible:outline-ring";
const metadataFields = ["Product and edition", "Environment and build", "Reviewer", "Decision and rationale"] as const;

export function TenantPilot() {
  const [fixture, setFixture] = useState("revoked");
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const [run, setRun] = useState<ReturnType<typeof assessFixture>[] | null>(null);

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
    <section id="checker" className="mt-8 scroll-mt-24 rounded-xl border border-border bg-card p-4" aria-labelledby="checker-title">
      <h2 id="checker-title" className="text-xl font-semibold">Synthetic evidence checker</h2>
      <p className="my-2">Run sample records through a check that compares expected and observed access. Results describe the selected fixture. The checker runs in your browser.</p>
      <label htmlFor="fixture" className="font-medium">Sample fixture</label>
      <select id="fixture" className={field} value={fixture} onChange={(event) => { setFixture(event.target.value); setOverrides({}); setRun(null); }}>
        <option value="allowed">Authorized baseline</option>
        <option value="revoked">Revoked access with matching observations</option>
        <option value="missing">Revoked access with an incomplete evidence record</option>
        <option value="mismatch">Revoked access with an inconsistent sample result</option>
      </select>
      <details className="mt-3">
        <summary className="min-h-11 cursor-pointer py-2">Edit synthetic observations</summary>
        <div className="grid gap-2 sm:grid-cols-2">
          {tenantPilotChecks.map(({ id, layer }) => <label key={id}>{layer}
            <select className={field} value={overrides[id] ?? ""} onChange={(event) => {
              setOverrides({ ...overrides, [id]: event.target.value });
              setRun(null);
            }}>
              <option value="">Use fixture observation</option>
              <option value="allowed">Access allowed</option>
              <option value="denied">Access denied</option>
              <option value="missing">No recorded observation</option>
            </select>
          </label>)}
        </div>
      </details>
      <button type="button" className={button + " mt-3"} onClick={() => setRun(tenantPilotChecks.map(({ id }) => {
        const override = overrides[id];
        const observed = override
          ? (override === "missing" ? null : override === "allowed")
          : (fixture === "missing" && id === "export" ? null : fixture === "allowed" || (fixture === "mismatch" && id === "retrieval"));
        return assessFixture({ layer: id, permitted: fixture === "allowed", observed });
      }))}>Check fixture</button>
      <div aria-live="polite" className="mt-2">
        {run && <ul>{tenantPilotChecks.map(({ id, layer }, index) => <li key={id}>{layer} · {run[index]}</li>)}</ul>}
      </div>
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
