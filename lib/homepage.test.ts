import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import HomePage from "../app/page";
import { ATTACK_PATH, DomainExplorer } from "../components/domain-explorer";
import { catalog, securityDomains } from "./catalog";
import { domainClaimCounts } from "./domain-evidence";

const home = () => renderToStaticMarkup(createElement(HomePage));

describe("homepage", () => {
  it("leads with one search and a sample claim instead of competing calls to action", () => {
    const html = home();
    expect(html.match(/<h1/g)).toHaveLength(1);
    expect(html).toContain("Start with a vendor, a problem or a term");
    expect(html.match(/role="search"/g)).toHaveLength(1);
    expect(html).toContain('action="/landscape"');
    expect(html).not.toContain('aria-label="Start exploring"');
    expect(html).toContain("What every claim here looks like");
  });

  it("links every domain before the use cases, so the page starts broad", () => {
    const html = home();
    // Security domains are tiled on the home page; pilot families are reached from /domains (KRU-398).
    for (const domain of securityDomains) expect(html).toContain(`href="/domains/${domain.slug}"`);
    expect(html.indexOf('id="market-domains"')).toBeLessThan(html.indexOf('id="prep-heading"'));
    expect(html).toContain(`All ${catalog.useCases.length} use cases`);
    expect(html).not.toContain("Market areas");
    expect(html).not.toContain("Nine buyer views");
    expect(html).not.toContain("/markets/");
  });

  it("keeps every section capped so the page does not grow with the catalog", () => {
    const html = home();
    expect(html.match(/href="\/use-cases\/[^"#]+"/g)!.length).toBeLessThanOrEqual(9);
    expect(html).toContain('id="whats-new-heading"');
    expect(html.match(/<li class="min-w-0 border-b border-border py-3 text-sm leading-6">/g)!.length).toBeLessThanOrEqual(9);
  });

  it("links the methodology once instead of repeating disclaimers", () => {
    const html = home();
    expect(html).toContain('href="/methodology"');
    expect(html).not.toContain("Every tile is the same size");
    expect(html).not.toContain("does not indicate rank");
  });

  it("keeps a link to the glossary instead of the full distinctions", () => {
    const html = home();
    expect(html).toContain('href="/learn#glossary-heading"');
    expect(html).not.toContain('id="distinctions"');
  });

  it("contains no em dashes in visible copy", () => {
    expect(home()).not.toContain("—");
  });
});

describe("attack path flow", () => {
  it("maps each step to real catalog domains and renders a keyboard-operable button per step", () => {
    const ids = new Set(catalog.domains.map((domain) => domain.id));
    for (const step of ATTACK_PATH) for (const id of step.domainIds) expect(ids.has(id)).toBe(true);
    const html = renderToStaticMarkup(
      createElement(DomainExplorer, { domains: catalog.domains, claimCounts: domainClaimCounts(catalog) }),
    );
    expect(html.match(/<button[^>]*aria-pressed="false"/g)).toHaveLength(ATTACK_PATH.length);
    expect(html).toContain('aria-live="polite"');
  });

  it("lays every domain out once in two lanes that meet at response", () => {
    const html = home();
    const section = html.slice(html.indexOf('id="market-domains"'), html.indexOf('id="prep-heading"'));
    for (const domain of securityDomains) expect(section.match(new RegExp(`href="/domains/${domain.slug}"`, "g"))).toHaveLength(1);
    const order = ["lane-software", "stage-code", "stage-build", "stage-run", "lane-business", "stage-access", "stage-data", "stage-workforce", "stage-respond", "stage-across"].map((id) => section.indexOf(`id="${id}"`));
    expect(order.every((at, i) => at > 0 && (i === 0 || at > order[i - 1]))).toBe(true);
    expect(section).toContain("not an analyst classification");
  });

  it("renders both lanes open in server markup, with a phone summary naming their domains", () => {
    const section = home().slice(home().indexOf('id="market-domains"'), home().indexOf('id="prep-heading"'));
    expect(section.match(/<details open=""/g)).toHaveLength(2);
    expect(section.match(/<summary/g)).toHaveLength(2);
    expect(section).toContain("5 domains: Application security");
    expect(section).toContain("3 domains: Identity");
  });

  it("follows the three jobs in order, with the claims summary after What's new", () => {
    const html = home();
    const order = ["market-domains", "prep-heading", "whats-new-heading", "evidence-heading"].map((id) => html.indexOf(`id="${id}"`));
    expect(order.every((at, i) => at > 0 && (i === 0 || at > order[i - 1]))).toBe(true);
  });

  it("offers the three jobs, each pointing at existing pages", () => {
    const html = home();
    expect(html).toContain('id="jobs-heading"');
    expect(html.indexOf('id="jobs-heading"')).toBeLessThan(html.indexOf('id="market-domains"'));
    for (const id of ["identity-security", "iga-owner", "pam-owner"]) expect(html).toContain(`href="/personas/${id}"`);
    expect(html).toContain('href="/categories/nhi"');
    expect(html).toContain('href="/domains/identity"');
    expect(html).toContain('href="/incidents"');
    expect(html).toContain('href="/deals"');
  });
});
