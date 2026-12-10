import Link from "next/link";
import type { attackSteps } from "@/lib/data/brief";
import { TrustDot } from "@/components/evidence-dot-grid";
import { TRUST_LABELS, type TrustLabel } from "@/lib/evidence-labels";
import type { Category, Claim } from "@/lib/schema";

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

const LABEL_DOT: Partial<Record<TrustLabel, string>> = {
  Verified: "verified",
  Sourced: "vendor_published",
  "Vendor said this": "vendor_published",
  "Analyst said this": "vendor_published",
  "Needs review": "unverified",
  Lead: "unverified",
  Conflicting: "conflicting",
};
const LABEL_ORDER: TrustLabel[] = ["Verified", "Sourced", "Vendor said this", "Analyst said this", "Needs review", "Lead", "Conflicting"];

export type CategoryEvidence = {
  owner: string;
  slug: string;
  total: number;
  byLabel: { label: TrustLabel; count: number }[];
};

/** Owner and sourced statements come from the catalog's category record. Superseded statements are left out. */
export function categoryEvidence(href: string, categories: Category[], claims: Claim[]): CategoryEvidence | null {
  const slug = href.startsWith("/categories/") ? href.slice("/categories/".length) : null;
  const category = slug ? categories.find((item) => item.slug === slug) : undefined;
  if (!category) return null;
  const current = claims.filter(
    (claim) => claim.subjectType === "category" && claim.subjectId === category.id && claim.verificationStatus !== "superseded",
  );
  const labels = current.map((claim) => TRUST_LABELS[claim.verificationStatus]).filter((label): label is TrustLabel => Boolean(label));
  return {
    owner: category.buyerOwner,
    slug: category.slug,
    total: current.length,
    byLabel: LABEL_ORDER.map((label) => ({ label, count: labels.filter((item) => item === label).length })).filter((item) => item.count > 0),
  };
}

/**
 * Overview of the attack path: steps run left to right, controls sit in the lane for when they
 * can act. A table underneath, so screen readers get step and timing headers for every cell.
 */
export function ControlTimingLanes({
  steps,
  categories,
  claims,
}: {
  steps: readonly Step[];
  categories: Category[];
  claims: Claim[];
}) {
  return (
    <section aria-labelledby="timing-lanes-heading" className="rounded-xl border border-border bg-card p-4">
      <h2 id="timing-lanes-heading" className="text-base font-medium">
        When each control can act
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        The whole path at once. Open a step below for what each control can see and the question to ask.
        Owner and sourced statements come from each category&apos;s record. They describe the category, not
        whether it can act at this exact step.
      </p>
      <p className="mt-1 text-xs text-muted-foreground lg:hidden">Scroll sideways to see every step.</p>
      <div
        role="region"
        aria-label="Controls by step and timing"
        tabIndex={0}
        className="relative mt-3 max-w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
                            const category = categoryEvidence(control.href, categories, claims);
                            return (
                              <li key={control.name} className="rounded-md border border-border bg-background px-2 py-1.5">
                                <Link
                                  href={control.href}
                                  className="font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                >
                                  {control.name}
                                </Link>
                                <dl className="mt-1 space-y-1 text-xs text-muted-foreground">
                                  {category ? (
                                    <div>
                                      <dt className="sr-only">Usual owner</dt>
                                      <dd>Owner: {category.owner}</dd>
                                    </div>
                                  ) : null}
                                  <div>
                                    <dt className="sr-only">Evidence for this step</dt>
                                    <dd className="flex items-center gap-1.5">
                                      {dot ? <TrustDot status={dot} /> : null}
                                      This step: {control.evidence}
                                    </dd>
                                  </div>
                                  {category ? (
                                    <div>
                                      <dt className="sr-only">Sourced statements about the category</dt>
                                      <dd>
                                        {category.total === 0 ? (
                                          "Category: no sourced statements yet"
                                        ) : (
                                          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                                            <span>
                                              Category: {category.total} {category.total === 1 ? "statement" : "statements"}
                                            </span>
                                            {category.byLabel.map((item) => (
                                              <span key={item.label} className="inline-flex items-center gap-1">
                                                {LABEL_DOT[item.label] ? <TrustDot status={LABEL_DOT[item.label]!} /> : null}
                                                {item.count} {item.label}
                                              </span>
                                            ))}
                                          </span>
                                        )}
                                      </dd>
                                    </div>
                                  ) : null}
                                </dl>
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
