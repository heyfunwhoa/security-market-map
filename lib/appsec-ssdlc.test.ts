import { describe, expect, it } from "vitest";
import { searchHits, searchIndex, sourceById } from "./catalog";
import { appsecLibraryExamples } from "./data/appsec-examples";
import { appsecApplicability, appsecSsdlcPath, appsecSsdlcStages } from "./data/appsec-ssdlc";
import { resolveGuidance } from "./data/practice-references";

describe("AppSec secure development crosswalk", () => {
  const controls = appsecSsdlcStages.flatMap((stage) => stage.controls);

  it("resolves unique worked examples, applicable sections and publisher records", () => {
    expect(appsecSsdlcStages).toHaveLength(5);
    expect(new Set(controls.map((control) => control.exampleId)).size).toBe(controls.length);
    for (const control of controls) {
      expect(appsecLibraryExamples.some((example) => example.id === control.exampleId)).toBe(true);
      expect(control.evidence).toBeTruthy();
      for (const entry of [...control.guidance, ...(control.paymentRequirements ?? [])]) {
        const { reference, label } = resolveGuidance(entry);
        expect(label).not.toContain("undefined");
        expect(sourceById(reference.sourceId)?.canonicalUrl).toMatch(/^https:\/\//);
      }
      expect(control.guidance.every((entry) => entry.id !== "pci-dss")).toBe(true);
      expect((control.paymentRequirements ?? []).every((entry) => entry.id === "pci-dss")).toBe(true);
    }
    for (const entry of appsecApplicability) expect(sourceById(entry.sourceId)?.canonicalUrl).toMatch(/^https:\/\//);
  });

  it("finds the invoice control in AppSec-scoped search", () => {
    const scoped = searchIndex().filter((entry) => entry.domainIds?.includes("appsec"));
    expect(searchHits("another tenant’s invoice", scoped).map((entry) => entry.href))
      .toContain(`${appsecSsdlcPath}#control-bola-tenant`);
  });
});
