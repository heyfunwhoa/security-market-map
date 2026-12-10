import { catalog } from "./catalog";
import { frameworksForSeat } from "./compliance-frameworks";
import {
  NICE_SOURCE_ID,
  SOC_SOURCE_ID,
  niceCategories,
  niceWorkRoles,
  seatCrosswalk,
  socOccupations,
  type CrosswalkLink,
  type NiceCategory,
} from "./data/role-crosswalk";

const FUNCTION_ORDER: { id: string; label: string }[] = [
  { id: "executive", label: "Executive and business leadership" },
  { id: "security", label: "Security" },
  { id: "engineering", label: "Engineering and product" },
  { id: "it", label: "IT" },
  { id: "legal-privacy", label: "Legal and privacy" },
  { id: "finance-procurement", label: "Finance and procurement" },
  { id: "people", label: "People" },
  { id: "external", label: "External providers" },
];

export type OrgSeat = { id: string; name: string; function: string };

export function orgSeats(): OrgSeat[] {
  const profiles = new Map(catalog.personaProfiles.map((profile) => [profile.personaId, profile]));
  const seats = [...catalog.personas, ...catalog.stakeholders].map((seat) => ({
    id: seat.id,
    name: seat.name,
    function: profiles.get(seat.id)?.function ?? "security",
  }));
  return seats;
}

const niceTitle = new Map(niceWorkRoles.map((role) => [role.id, role.title]));
const socTitle = new Map(socOccupations.map((occ) => [occ.code, occ.title]));

const cell = (links: CrosswalkLink[], titles: Map<string, string>) =>
  links.length === 0
    ? "—"
    : links.map((link) => `${link.id} ${titles.get(link.id)}${link.fit === "partial" ? " (partial)" : ""}`).join("; ");

const frameworkCell = (seatId: string) => {
  const links = frameworksForSeat(seatId);
  return links.length === 0
    ? "—"
    : links.map((link) => `${link.framework.shortName} (${link.role}${link.sourced ? ", sourced" : ""})`).join("; ");
};

/** Markdown map of seats by function with NICE work roles and SOC occupations. */
export function renderOrgMap(): string {
  const seats = orgSeats();
  const lines: string[] = [
    "# Organization map — seats, NICE work roles and SOC occupations",
    "",
    "Generated from `lib/data/role-crosswalk.ts` and the seat data. Run `npm run docs:org-map` after changing either.",
    "",
    "Two public taxonomies anchor the map:",
    "",
    `- **NICE Framework Components v2.2.0** (NIST SP 800-181r1, source \`${NICE_SOURCE_ID}\`): ${niceWorkRoles.length} cybersecurity work roles in five categories. NIST says work roles are groupings of work, not jobs.`,
    `- **2018 Standard Occupational Classification** (OMB/BLS, source \`${SOC_SOURCE_ID}\`): every paid occupation, used for business seats and as a second anchor for security seats.`,
    "",
    "Frameworks carried come from `lib/data/compliance-frameworks.ts` (see `compliance-frameworks.md`); \"sourced\" means the rule text names the role.",
    "",
    "The mapping from seats to codes is editorial, not NIST's or BLS's. \"Partial\" means the role or occupation covers part of the seat's work. A dash means no reasonable match.",
    "",
  ];
  for (const fn of FUNCTION_ORDER) {
    const group = seats.filter((seat) => seat.function === fn.id);
    if (group.length === 0) continue;
    lines.push(`## ${fn.label} (${group.length})`, "", "| Seat | NICE work roles | SOC occupations | Frameworks carried | Note |", "|---|---|---|---|---|");
    for (const seat of group) {
      const cw = seatCrosswalk[seat.id];
      lines.push(`| \`${seat.id}\` ${seat.name} | ${cell(cw?.nice ?? [], niceTitle)} | ${cell(cw?.soc ?? [], socTitle)} | ${frameworkCell(seat.id)} | ${cw?.note ?? ""} |`);
    }
    lines.push("");
  }
  const used = new Set(Object.values(seatCrosswalk).flatMap((cw) => cw.nice.map((link) => link.id)));
  const unused = niceWorkRoles.filter((role) => !used.has(role.id));
  lines.push(
    "## NICE work roles with no seat",
    "",
    "Mostly government or specialist work that rarely appears in a commercial buying group.",
    "",
    ...unused.map((role) => `- ${role.id} ${role.title} (${niceCategories[role.id.slice(0, 2) as NiceCategory]})`),
    "",
  );
  return lines.join("\n");
}
