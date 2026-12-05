import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DealsPage from "../app/deals/page";
import { deals } from "./deals";

// Structural accessibility guard for /deals that runs in CI without a browser or extra packages.
// A full axe-core scan was run against the production build when this page was added (see PR #324).
const html = renderToStaticMarkup(createElement(DealsPage));
const textOf = (fragment: string) => fragment.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

describe("deals page accessibility structure", () => {
  it("has one h1 and never skips a heading level", () => {
    const levels = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    levels.forEach((level, index) => {
      if (index) expect(level - levels[index - 1], `h${levels[index - 1]} → h${level}`).toBeLessThanOrEqual(1);
    });
  });

  it("gives every link an accessible name", () => {
    for (const [anchor, attributes, inner] of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
      const label = attributes.match(/aria-label="([^"]+)"/)?.[1] ?? textOf(inner);
      expect(label, anchor.slice(0, 120)).not.toBe("");
    }
  });

  it("uses unique ids, so in-page jumps and aria references resolve", () => {
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const [, target] of html.matchAll(/aria-labelledby="([^"]+)"/g)) expect(ids, target).toContain(target);
    for (const deal of deals) expect(ids).toContain(`deal-${deal.id}`);
  });

  it("labels every timeline bar with its dates in words", () => {
    const timeline = html.slice(html.indexOf('id="deal-timeline-caption"'));
    const labels = [...timeline.matchAll(/<a\b[^>]*aria-label="([^"]+)"/g)].map((match) => match[1]);
    expect(labels).toHaveLength(deals.length);
    for (const label of labels) expect(label).toMatch(/acquisition of .+, (announced|closed) /);
  });

  it("gives tables a caption and column headers", () => {
    const tables = [...html.matchAll(/<table\b[\s\S]*?<\/table>/g)].map((match) => match[0]);
    expect(tables.length).toBeGreaterThan(0);
    for (const table of tables) {
      expect(table).toMatch(/<caption\b/);
      expect(table.match(/<th\b/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
    }
  });

  it("never signals status by colour alone", () => {
    // Every badge carries its text label; decorative icons are hidden from assistive tech.
    for (const label of ["Announced, not closed", "Close not stated", "Closed"]) expect(html).toContain(label);
    for (const [svg] of html.matchAll(/<svg\b[^>]*>/g)) expect(svg).toContain('aria-hidden="true"');
  });
});
