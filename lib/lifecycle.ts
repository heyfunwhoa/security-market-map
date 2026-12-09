/**
 * Homepage reading aid: where each security domain mostly sits, from writing code to responding to an incident.
 * This is the map's own editorial grouping for orientation, not an analyst or vendor classification.
 * Many categories touch more than one stage; a domain is placed where most of its categories do their work.
 */
export type LifecycleStage = { id: string; label: string; question: string; domainIds: string[] };

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  { id: "code", label: "Code", question: "Is what we write safe?", domainIds: ["appsec", "product"] },
  { id: "build", label: "Build and ship", question: "Is how we build and deploy it safe?", domainIds: ["platform"] },
  { id: "run", label: "Run", question: "Who and what can reach it in production?", domainIds: ["cloud", "identity", "data", "ai", "corporate"] },
  { id: "respond", label: "Detect and respond", question: "Can we see an attack and contain it in time?", domainIds: ["secops"] },
];

/** Domains whose work applies at every stage rather than one. */
export const ACROSS_STAGES = { label: "Across every stage", domainIds: ["grc", "offensive"] };

export function lifecycleDomainIds(): string[] {
  return [...LIFECYCLE_STAGES.flatMap((stage) => stage.domainIds), ...ACROSS_STAGES.domainIds];
}
