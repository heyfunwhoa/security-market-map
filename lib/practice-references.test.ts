import { describe, expect, it } from "vitest";
import { catalog, sourceById } from "./catalog";
import { domainBuyerGuides, examplesForGuide } from "./data/domain-buyer-guides";
import { practiceReferences, sourceForPracticeSection, resolveGuidance, type GuidanceLink } from "./data/practice-references";

describe("shared practice references", () => {
  it("resolves each entry to a unique source record with an official URL", () => {
    for (const ref of Object.values(practiceReferences)) {
      const source = sourceById(ref.sourceId);
      expect(source?.canonicalUrl).toMatch(/^https:\/\//);
      expect(catalog.sources.filter((record) => record.id === ref.sourceId)).toHaveLength(1);
    }
  });

  it("keeps every reference and section reachable from a real domain or workflow", () => {
    const used = new Set<string>();
    for (const [id, guide] of Object.entries(domainBuyerGuides)) {
      expect(catalog.domains.some((item) => item.id === id)).toBe(true);
      const examples = examplesForGuide(guide!);
      expect(new Set(examples.map((item) => item.id)).size).toBe(examples.length);
      const links: GuidanceLink[] = [...guide!.overviewGuidance];
      for (const example of examples) {
        if (example.useCaseId) expect(catalog.useCases.some((item) => item.id === example.useCaseId)).toBe(true);
        for (const tool of example.tools ?? []) expect(catalog.categories.some((item) => item.id === tool.categoryId)).toBe(true);
        for (const technology of example.technology ?? []) {
          const term = catalog.glossary.find((item) => item.id === technology.termId);
          expect(term?.sourceId && sourceById(term.sourceId)?.canonicalUrl).toMatch(/^https:/);
        }
        expect(example.evidence.trim()).not.toBe("");
        links.push(...example.guidance);
      }
      for (const link of links) {
        const { href, reference } = resolveGuidance(link);
        used.add(link.id);
        if (link.section) {
          expect(reference.sections[link.section]).toBeTruthy();
          expect(href).toBe(`/standards#${link.id}-${link.section}`);
          used.add(`${link.id}-${link.section}`);
        }
      }
    }
    for (const [id, ref] of Object.entries(practiceReferences)) {
      expect(used.has(id)).toBe(true);
      for (const section of Object.keys(ref.sections)) {
        expect(used.has(`${id}-${section}`)).toBe(true);
        const source = sourceForPracticeSection(id as keyof typeof practiceReferences, section);
        if (source) expect(sourceById(source)?.canonicalUrl).toMatch(/^https:/);
      }
    }
  });
});
