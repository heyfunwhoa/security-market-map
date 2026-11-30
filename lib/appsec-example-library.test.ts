import { describe, expect, it } from "vitest";
import { catalog, searchHits, searchIndex, sourceById } from "./catalog";
import { appsecExamplesPath, appsecExampleTopics, appsecExampleWorkflows, appsecLibraryExamples } from "./data/appsec-examples";

describe("AppSec example library", () => {
  it("gives each example a unique destination, evidence and a canonical source", () => {
    expect(new Set(appsecLibraryExamples.map((item) => item.id)).size).toBe(appsecLibraryExamples.length);
    for (const example of appsecLibraryExamples) {
      expect(sourceById(example.sourceId)?.canonicalUrl, example.id).toMatch(/^https:\/\//);
      if (example.categoryId) expect(catalog.categories.some((item) => item.id === example.categoryId), example.id).toBe(true);
      expect(example.evidence.trim()).not.toBe("");
      expect(example.limitation.trim()).not.toBe("");
    }
    expect(new Set(Object.values(appsecExampleTopics).map((topic) => topic.workflow))).toEqual(new Set(Object.keys(appsecExampleWorkflows)));
  });

  it("exposes relevant deep links in AppSec and whole-map search", () => {
    const index = searchIndex();
    const scoped = index.filter((hit) => hit.domainIds?.includes("appsec"));
    for (const results of [searchHits("under investigation", index), searchHits("under investigation", scoped)]) {
      expect(results.map((result) => result.href)).toContain(`${appsecExamplesPath}#vex-investigation`);
    }
  });
});
