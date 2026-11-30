export const tenantPilotPath = "/standards/industries/tenant-isolation";

export const tenantPilotChecks = [
  { id: "app", layer: "Application", owner: "Product engineering", evidence: "Search and record access decisions tied to a build and test identity." },
  { id: "cloud", layer: "Cloud identity", owner: "Platform engineering", evidence: "Workload permissions and the scope of the credentials used by retrieval." },
  { id: "warehouse", layer: "Data store", owner: "Data platform", evidence: "Query results and policy version for each test identity." },
  { id: "retrieval", layer: "AI retrieval", owner: "AI engineering", evidence: "Retrieved record IDs, authorization decisions and index version." },
  { id: "answer", layer: "Generated answer", owner: "AI engineering", evidence: "A reviewed synthetic response and its cited record IDs." },
  { id: "export", layer: "Export", owner: "Product engineering", evidence: "Export job and download decisions, including after revocation." },
] as const;

export type PilotStatus = "Untested" | "Pass" | "Partial" | "Fail";
export type FixtureObservation = {
  layer: typeof tenantPilotChecks[number]["id"];
  permitted: boolean;
  observed: boolean | null;
};

export function assessFixture({ permitted, observed }: FixtureObservation): PilotStatus {
  if (observed === null) return "Untested";
  return permitted === observed ? "Pass" : "Fail";
}
