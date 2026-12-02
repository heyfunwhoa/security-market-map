import Link from "next/link";
import type { attackSteps } from "@/lib/data/brief";
import { TrustDot } from "@/components/evidence-dot-grid";

type Step = (typeof attackSteps)[number];
type Timing = Step["controls"][number]["timing"];

export const LANES: { timing: Timing; label: string; description: string }[] = [
  { timing: "before", label: "Before", description: "Could stop or prepare before the step happens" },
  { timing: "during", label: "During", description: "Could see or interrupt it while it happens" },
  { timing: "after", label: "After", description: "Could investigate or respond once it has happened" },
];

/** Only labels with a clear trust equivalent get a dot. Others keep their own words. */
const EVIDENCE_DOT: Record<string, string> = {
  verified: "verified",
  "vendor claimed": "vendor_published",
  disputed: "conflicting",
  unknown: "unknown",
};

export function controlsInLane(step: Step, timing: Timing) {
  return step.controls.filter((control) => control.timing === timing);
}

/**
 * Overview of the attack path: steps run left to right, controls sit in the lane for when they
 * can act. A table underneath, so screen readers get step and timing headers for every cell.
 */
export function ControlTimingLanes({ steps }: { steps: readonly Step[] }) {
  return (
    <section aria-labelledby="timing-lanes-heading" className="rounded-xl border border-border bg-card p-4">
      <h2 id="timing-lanes-heading" className="text-base font-medium">
        When each control can act
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        The whole path at once. Open a step below for what each control can see and the question to ask.
      </p>
      <p className="mt-1 text-xs text-muted-foreground lg:hidden">Scroll sideways to see every step.</p>
      <div
        role="region"
        aria-label="Controls by step and timing"
        tabIndex={0}
        className="mt-3 max-w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <table className="w-full min-w-[48rem] table-fixed border-collapse text-sm">
          <caption className="sr-only">
            Controls for each attack path step, grouped by whether they act before, during or after the step.
          </caption>
          <colgroup>
            <col className="w-28" />
          </colgroup>
          <thead>
            <tr>
              <td />
              {steps.map((step, index) => (
                <th key={step.id} scope="col" className="p-2 text-left align-bottom font-medium">
                  <span className="block text-xs text-muted-foreground">Step {index + 1}</span>
                  {step.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LANES.map((lane) => (
              <tr key={lane.timing} className="border-t border-border">
                <th scope="row" className="p-2 text-left align-top font-medium">
                  {lane.label}
                  <span className="mt-0.5 block text-xs font-normal text-muted-foreground">{lane.description}</span>
                </th>
                {steps.map((step) => {
                  const controls = controlsInLane(step, lane.timing);
                  return (
                    <td key={step.id} className="p-2 align-top">
                      {controls.length === 0 ? (
                        <span className="text-xs text-muted-foreground">None listed</span>
                      ) : (
                        <ul className="space-y-2">
                          {controls.map((control) => {
                            const dot = EVIDENCE_DOT[control.evidence];
                            return (
                              <li key={control.name} className="rounded-md border border-border bg-background px-2 py-1.5">
                                <Link
                                  href={control.href}
                                  className="font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                >
                                  {control.name}
                                </Link>
                                <span className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                                  {dot ? <TrustDot status={dot} /> : null}
                                  Evidence: {control.evidence}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
