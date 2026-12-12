import { catalog } from "./catalog";
import { complianceFrameworks, resolveFramework } from "./data/compliance-frameworks";
import { cisaSectors, industries, naicsCodeTitles, naicsSectors, type IndustryReference } from "./data/industries";

const SECTOR_RANGES: Record<string, string[]> = { "31-33": ["31", "32", "33"], "44-45": ["44", "45"], "48-49": ["48", "49"] };

/** The NAICS sector a code belongs to ("336411" -> "31-33"), or undefined if none. */
export function naicsSectorFor(code: string): string | undefined {
  if (naicsSectors.some((sector) => sector.code === code)) return code;
  const two = code.slice(0, 2);
  return naicsSectors.find((sector) => (SECTOR_RANGES[sector.code] ?? [sector.code]).includes(two))?.code;
}

function prefixes(code: string): string[] {
  return SECTOR_RANGES[code] ?? [code];
}

/**
 * The industry for a company's NAICS code, by longest matching prefix.
 * "524126" -> insurance; "336411" -> defense-aerospace (3364) over manufacturing (31-33).
 */
export function industryForNaics(code: string): IndustryReference | undefined {
  const clean = code.replace(/\D/g, "");
  let best: { industry: IndustryReference; length: number } | undefined;
  for (const industry of industries) {
    for (const naics of industry.naicsCodes) {
      for (const prefix of prefixes(naics)) {
        if (clean.startsWith(prefix) && (!best || prefix.length > best.length)) best = { industry, length: prefix.length };
      }
    }
  }
  return best?.industry;
}

/**
 * Frameworks that apply in this industry: through its ICP segments (always, once in the segment)
 * or through a direct industry link (only when the stated condition holds). Deduplicated by id;
 * a segment link wins over a conditional one.
 */
export function frameworksForIndustry(
  industryId: string,
): { id: string; shortName: string; segmentIds: string[]; when: string | null }[] {
  const industry = industries.find((item) => item.id === industryId);
  if (!industry) return [];
  const byId = new Map<string, { id: string; shortName: string; segmentIds: string[]; when: string | null }>();
  for (const segment of catalog.segmentOverlays.filter((item) => industry.segmentIds.includes(item.id))) {
    for (const name of segment.frameworks ?? []) {
      const framework = resolveFramework(name);
      if (!framework) continue;
      const entry = byId.get(framework.id) ?? { id: framework.id, shortName: framework.shortName, segmentIds: [], when: null };
      entry.segmentIds.push(segment.id);
      byId.set(framework.id, entry);
    }
  }
  for (const link of industry.frameworkLinks ?? []) {
    if (byId.has(link.frameworkId)) continue;
    const framework = complianceFrameworks.find((item) => item.id === link.frameworkId);
    if (framework) byId.set(framework.id, { id: framework.id, shortName: framework.shortName, segmentIds: [], when: link.when });
  }
  return [...byId.values()];
}

/** Industries where a framework applies, through a segment or a direct link. */
export function industriesForFramework(frameworkId: string): { industryId: string; when: string | null }[] {
  return industries.flatMap((industry) => {
    const match = frameworksForIndustry(industry.id).find((fw) => fw.id === frameworkId);
    return match ? [{ industryId: industry.id, when: match.when }] : [];
  });
}

/** Seats a rule requires or that weigh more in this industry, from its segments. */
export function seatsForIndustry(industryId: string): { seatId: string; mandated: boolean }[] {
  const industry = industries.find((item) => item.id === industryId);
  if (!industry) return [];
  const seats = new Map<string, boolean>();
  for (const segment of catalog.segmentOverlays.filter((item) => industry.segmentIds.includes(item.id))) {
    for (const seat of segment.mandatedSeats ?? []) if (seat.personaId) seats.set(seat.personaId, true);
    for (const id of segment.elevatedPersonaIds) if (!seats.has(id)) seats.set(id, false);
  }
  return [...seats.entries()].map(([seatId, mandated]) => ({ seatId, mandated })).sort((a, b) => Number(b.mandated) - Number(a.mandated));
}

export function renderIndustries(): string {
  const cisaName = new Map(cisaSectors.map((sector) => [sector.id, sector.name.replace(/ Sector$/, "")]));
  const segmentName = new Map(catalog.segmentOverlays.map((segment) => [segment.id, segment.name]));
  const seatName = new Map(catalog.personaProfiles.map((profile) => [profile.personaId, catalog.personas.find((p) => p.id === profile.personaId)?.name ?? catalog.stakeholders.find((s) => s.id === profile.personaId)?.name ?? profile.personaId]));
  const lines = [
    "# Industries",
    "",
    "Generated from `lib/data/industries.ts` by `npm run docs:industries`. Do not edit by hand.",
    "",
    "One reference list that ICPs, frameworks, seats and accounts point to. The backbone is public: NAICS 2022 sectors (U.S. Census Bureau) and CISA's 16 critical infrastructure sectors. The groupings and the NAICS and CISA links are an editorial mapping, not an official crosswalk. Frameworks and seats are derived from each industry's ICP segments, so they are maintained in one place.",
    "",
    "To place an account: take its NAICS code and match the longest prefix below (`industryForNaics`). NAICS 2027 is due in January 2027; re-check codes then.",
    "",
    "| Industry | NAICS 2022 | CISA sector | ICP segments | Frameworks (via segments) | Seats a rule requires |",
    "|---|---|---|---|---|---|",
  ];
  for (const industry of industries) {
    const frameworks = frameworksForIndustry(industry.id).filter((fw) => fw.when === null).map((fw) => fw.shortName);
    const mandated = seatsForIndustry(industry.id).filter((seat) => seat.mandated).map((seat) => seatName.get(seat.seatId) ?? seat.seatId);
    lines.push(
      `| ${industry.name} | ${industry.naicsCodes.join(", ")} | ${industry.cisaSectorIds.map((id) => cisaName.get(id)).join(", ") || "—"} | ${industry.segmentIds.map((id) => segmentName.get(id)).join("; ") || "none yet"} | ${frameworks.join(", ") || "—"} | ${mandated.join(", ") || "—"} |`,
    );
  }
  lines.push(
    "",
    "## Frameworks that apply when a condition holds",
    "",
    "Not every company in an industry is in scope. These links name the condition; it paraphrases the framework record's own sourced scope. Check the record before treating any of them as mandatory for an account.",
    "",
    "| Industry | Framework | Applies when |",
    "|---|---|---|",
  );
  for (const industry of industries) {
    for (const fw of frameworksForIndustry(industry.id).filter((item) => item.when !== null)) {
      lines.push(`| ${industry.name} | ${fw.shortName} | ${fw.when} |`);
    }
  }
  lines.push("", "## Notes", "");
  for (const industry of industries) lines.push(`- **${industry.name}.** ${industry.note}`);
  lines.push("", "## NAICS 2022 codes used below the sector level", "", "Titles copied from the Census 2-6 digit 2022 code file, checked 2026-12-11.", "", "| Code | Official title | Industry |", "|---|---|---|");
  for (const industry of industries) {
    for (const code of industry.naicsCodes.filter((item) => naicsCodeTitles[item])) {
      lines.push(`| ${code} | ${naicsCodeTitles[code]} | ${industry.name} |`);
    }
  }
  lines.push("", "## NAICS 2022 sectors", "", "| Code | Sector | Industries here |", "|---|---|---|");
  for (const sector of naicsSectors) {
    const here = industries.filter((industry) => industry.naicsCodes.some((code) => naicsSectorFor(code) === sector.code)).map((industry) => industry.name);
    lines.push(`| ${sector.code} | ${sector.title} | ${here.join(", ") || "—"} |`);
  }
  lines.push("", "## CISA critical infrastructure sectors", "", "| Sector | Industries here |", "|---|---|");
  for (const sector of cisaSectors) {
    const here = industries.filter((industry) => industry.cisaSectorIds.includes(sector.id)).map((industry) => industry.name);
    lines.push(`| ${sector.name} | ${here.join(", ") || "—"} |`);
  }
  lines.push("");
  return lines.join("\n");
}
