import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Repo skills (.agents/skills) are public. They describe a job in this repo, never anyone's
 * private work. See .agents/skills/README.md.
 */
const root = join(process.cwd(), ".agents", "skills");
const skills = readdirSync(root).filter((name) => statSync(join(root, name)).isDirectory());

const PRIVATE_MARKERS: [string, RegExp][] = [
  ["private repo (Joy Index)", /joy[-\s]?index/i],
  ["Notion data source ID", /collection:\/\//i],
  ["Notion or Granola", /\b(notion|granola)\b/i],
  ["job search or interview material", /\b(candidacy|interview|recruiter|job search)\b/i],
  ["compensation", /\b(compensation|salary|OTE|equity grant|offer letter)\b/i],
  ["email address", /[\w.+-]+@[\w-]+\.[\w.]+/],
  ["phone number", /\+?\d[\d\s().-]{8,}\d/],
];

describe("repo skills", () => {
  it("has at least one skill", () => {
    expect(skills.length).toBeGreaterThan(0);
  });

  for (const name of skills) {
    const text = readFileSync(join(root, name, "SKILL.md"), "utf8");

    it(`${name}: frontmatter name matches its folder and has a description`, () => {
      const front = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
      expect(front.match(/^name:\s*"?([^"\n]+)"?/m)?.[1]).toBe(name);
      expect(front).toMatch(/^description:\s*\S/m);
    });

    it(`${name}: carries nothing private`, () => {
      for (const [label, pattern] of PRIVATE_MARKERS) {
        expect(pattern.test(text), `${name} mentions ${label}`).toBe(false);
      }
    });
  }
});
