/**
 * Homepage reading aid: two lanes that meet at response.
 * "Software you build" follows code to production; "The business you protect" covers people, devices and data.
 * This is the map's own editorial grouping for orientation, not an analyst or vendor classification.
 * Many categories touch more than one stage; a domain is placed where most of its categories do their work.
 */
export type LifecycleStage = { id: string; label: string; question: string; domainIds: string[] };
/** sequential: stages happen in order (code, then build, then run). The business lane is parallel areas, not steps. */
export type LifecycleLane = { id: string; label: string; owner: string; sequential: boolean; stages: LifecycleStage[] };

export const LIFECYCLE_LANES: LifecycleLane[] = [
  {
    id: "software",
    label: "Software you build",
    owner: "Usually engineering, platform and product security budgets",
    sequential: true,
    stages: [
      { id: "code", label: "Code", question: "Is what we write safe?", domainIds: ["appsec", "product"] },
      { id: "build", label: "Build and ship", question: "Is how we build and deploy it safe?", domainIds: ["platform"] },
      { id: "run", label: "Run", question: "Is what we deployed configured and behaving safely?", domainIds: ["cloud", "ai"] },
    ],
  },
  {
    id: "business",
    label: "The business you protect",
    owner: "Usually CISO, identity and IT budgets",
    sequential: false,
    stages: [
      { id: "access", label: "Access", question: "Who and what can get in, and to what?", domainIds: ["identity"] },
      { id: "data", label: "Data", question: "Where is sensitive data, and can it leave?", domainIds: ["data"] },
      { id: "workforce", label: "Workforce and IT", question: "Are people, devices, email and networks safe?", domainIds: ["corporate"] },
    ],
  },
];

/** Where both lanes meet. */
export const RESPOND_STAGE: LifecycleStage = {
  id: "respond", label: "Detect and respond", question: "Can we see an attack and contain it in time?", domainIds: ["secops"],
};

/** Domains whose work applies to both lanes and every stage. */
export const ACROSS_STAGES = { label: "Across both lanes", domainIds: ["grc", "offensive"] };

export function lifecycleDomainIds(): string[] {
  return [
    ...LIFECYCLE_LANES.flatMap((lane) => lane.stages.flatMap((stage) => stage.domainIds)),
    ...RESPOND_STAGE.domainIds,
    ...ACROSS_STAGES.domainIds,
  ];
}
