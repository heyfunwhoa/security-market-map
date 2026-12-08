import { catalog } from "./catalog";
import { complianceFrameworks, csfCategories, nonFrameworkReferences, resolveFramework, type ComplianceFramework } from "./data/compliance-frameworks";

/** Free-text framework names used by segments and seat profiles, with where they appear. */
export function frameworkMentions(): { name: string; where: string }[] {
  const mentions: { name: string; where: string }[] = [];
  for (const segment of catalog.segmentOverlays) for (const name of segment.frameworks ?? []) mentions.push({ name, where: `segment:${segment.id}` });
  for (const profile of catalog.personaProfiles) for (const name of profile.frameworks ?? []) mentions.push({ name, where: `seat:${profile.personaId}` });
  return mentions.filter((mention) => !nonFrameworkReferences.some((pattern) => pattern.test(mention.name)));
}

/** Segments that name a framework, derived from their free-text `frameworks`. */
export function segmentsForFramework(id: string): string[] {
  return catalog.segmentOverlays
    .filter((segment) => (segment.frameworks ?? []).some((name) => resolveFramework(name)?.id === id))
    .map((segment) => segment.id);
}

export function frameworksForSeat(seatId: string): { framework: ComplianceFramework; role: string; sourced: boolean }[] {
  return complianceFrameworks.flatMap((framework) =>
    framework.seats.filter((link) => link.seatId === seatId).map((link) => ({ framework, role: link.role, sourced: link.evidence === "sourced" })),
  );
}

const KIND_LABEL: Record<ComplianceFramework["kind"], string> = {
  "law-regulation": "Laws and regulations",
  "government-program": "Government programs",
  "certifiable-standard": "Certifiable standards",
  attestation: "Attestations",
  "voluntary-framework": "Voluntary frameworks",
  "practice-framework": "Practice frameworks",
};

const OBLIGATION_LABEL: Record<ComplianceFramework["obligation"], string> = {
  "mandatory-if-in-scope": "Mandatory if in scope",
  contractual: "Contractual or customer-driven",
  voluntary: "Voluntary",
};

export function renderComplianceFrameworks(): string {
  const seatName = new Map([...catalog.personas, ...catalog.stakeholders].map((seat) => [seat.id, seat.name]));
  const sourceTitle = new Map(catalog.sources.map((source) => [source.id, source]));
  const lines: string[] = [
    "# Compliance frameworks — registry",
    "",
    "Generated from `lib/data/compliance-frameworks.ts`. Run `npm run docs:frameworks` after changing it.",
    "",
    "One record per framework, linked to seats, segments, product categories and NIST CSF 2.0 Categories. Boundaries:",
    "",
    "- Frameworks name duties and controls, not products. A linked category addresses some controls; it never makes a vendor \"compliant\".",
    "- Seat links marked **sourced** come from rule text that names the role. Every other seat link is a hypothesis to test in discovery.",
    "- CSF 2.0 Categories are the shared control vocabulary. The framework-to-CSF links are editorial and coarse; use NIST's informative references for control-level crosswalks.",
    "- Wording comes from primary sources. Current status and deadlines live in the Account Workshop seller reference, which changes faster.",
    "- ISO and PCI texts are copyrighted; this registry paraphrases and cites.",
    "",
  ];
  for (const kind of Object.keys(KIND_LABEL) as ComplianceFramework["kind"][]) {
    const group = complianceFrameworks.filter((framework) => framework.kind === kind);
    if (group.length === 0) continue;
    lines.push(`## ${KIND_LABEL[kind]} (${group.length})`, "");
    for (const fw of group) {
      const segments = segmentsForFramework(fw.id);
      lines.push(
        `### ${fw.shortName} — \`${fw.id}\``,
        "",
        `${fw.name}. ${fw.issuer}; ${fw.jurisdiction}${fw.version ? `; ${fw.version}` : ""}.`,
        "",
        `- **Obligation:** ${OBLIGATION_LABEL[fw.obligation]}`,
        `- **Applies to:** ${fw.appliesTo}`,
        `- **Who carries it:** ${fw.seats
          .map((link) => `${seatName.get(link.seatId) ?? link.seatId} (${link.role}${link.evidence === "sourced" ? ", sourced" : ""}${link.note ? `: ${link.note}` : ""})`)
          .join("; ")}`,
        `- **CSF 2.0 Categories:** ${fw.csfCategoryIds.join(", ")}`,
        `- **Product categories:** ${fw.categoryIds.map((id) => `\`${id}\``).join(", ")}`,
        `- **ICP segments:** ${segments.length ? segments.map((id) => `\`${id}\``).join(", ") : "—"}`,
        `- **Related:** ${fw.relatedFrameworkIds.length ? fw.relatedFrameworkIds.map((id) => `\`${id}\``).join(", ") : "—"}`,
        `- **Sources:** ${fw.sourceIds.map((id) => `[${sourceTitle.get(id)?.publisher ?? id}](${sourceTitle.get(id)?.url ?? ""})`).join(", ")}`,
        "",
      );
    }
  }
  lines.push("## CSF 2.0 Categories by framework count", "", "| CSF Category | Frameworks |", "|---|---|");
  for (const cat of csfCategories) {
    const hits = complianceFrameworks.filter((fw) => fw.csfCategoryIds.includes(cat.id) && fw.id !== "nist-csf-2");
    lines.push(`| ${cat.id} ${cat.name} | ${hits.length ? hits.map((fw) => fw.shortName).join(", ") : "—"} |`);
  }
  lines.push("");
  return lines.join("\n");
}
