/**
 * Weekly source recheck: pure helpers, no imports, so the runner script can load this file with
 * `node --experimental-strip-types` and the tests can check it without the network.
 *
 * What it can tell: a page is gone (404/410, DNS, TLS), it moved (redirect to another path), a publisher
 * blocked the check, or figures we cite from it (percentages, money, large counts) no longer appear in the
 * page text. What it cannot tell: that wording without numbers changed, or that a PDF still says something.
 * A flag means "a person should re-read this", never "the claim is wrong".
 */

export type SourceToCheck = {
  id: string;
  url: string;
  publisher: string;
  excerpt: string;
  /** How many claims cite this source, so the report can list the most-used first. */
  claimCount: number;
  stale: boolean;
  /** When we retrieved the source, for the archive's nearest-copy lookup. */
  retrievedAt?: string;
};

export type CheckResult =
  | { result: "ok"; status: number; finalUrl: string; contentType: string; text: string | null }
  | { result: "broken"; status: number | string }
  | { result: "unchecked"; status: number | string };

export type Row = {
  source: SourceToCheck;
  result: CheckResult["result"];
  status: number | string;
  finalUrl?: string;
  moved: boolean;
  /** Figures from the excerpt that were not found in the page text. Empty when all were found or none could be checked. */
  missing: string[];
  textChecked: boolean;
};

// 405 Method Not Allowed is what several bot-protected sites send to an automated request; it rarely means the page is gone.
const BLOCKED = new Set([401, 403, 405, 429, 503]);
const BROKEN = new Set([404, 410]);

export function classifyStatus(status: number): "ok" | "broken" | "unchecked" {
  if (status >= 200 && status < 300) return "ok";
  if (BROKEN.has(status)) return "broken";
  if (BLOCKED.has(status) || status >= 500) return "unchecked";
  return "broken";
}

/** Percentages, money and large counts quoted in a source excerpt, e.g. "78%", "$4.9 million", "543,699", "29 million". */
export function extractFigures(excerpt: string): string[] {
  const patterns = [
    /\d+(?:\.\d+)?\s?%/g,
    /\$\s?\d{1,3}(?:,\d{3})+(?:\.\d+)?\s?(?:million|billion|trillion|[MBK])?\b|\$\s?\d+(?:\.\d+)?\s?(?:million|billion|trillion|[MBK])?\b/gi,
    /\b\d{1,3}(?:,\d{3})+\b/g,
    /\b\d+(?:\.\d+)?\s?(?:million|billion|trillion)\b/gi,
  ];
  const found = new Set<string>();
  for (const pattern of patterns) for (const match of excerpt.match(pattern) ?? []) found.add(match.replace(/\s+/g, " ").trim());
  return [...found];
}

/** Visible text from HTML: drops scripts, styles and tags, decodes common entities, collapses whitespace. */
export function pageText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#37;|&percnt;/g, "%")
    .replace(/&#36;|&dollar;/g, "$")
    .replace(/&#39;|&apos;|&rsquo;|&lsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

/** A figure counts as present if it appears with or without spaces, so "78 %" matches "78%". */
export function missingFigures(figures: string[], text: string): string[] {
  const haystack = text.toLowerCase().replace(/\s+/g, "");
  return figures.filter((figure) => !haystack.includes(figure.toLowerCase().replace(/\s+/g, "")));
}

export function toRow(source: SourceToCheck, check: CheckResult): Row {
  if (check.result !== "ok") return { source, result: check.result, status: check.status, moved: false, missing: [], textChecked: false };
  const moved = (() => {
    try {
      const from = new URL(source.url);
      const to = new URL(check.finalUrl);
      return from.hostname.replace(/^www\./, "") !== to.hostname.replace(/^www\./, "") || from.pathname.replace(/\/$/, "") !== to.pathname.replace(/\/$/, "");
    } catch {
      return false;
    }
  })();
  const figures = extractFigures(source.excerpt);
  const textChecked = check.text !== null && figures.length > 0;
  return {
    source,
    result: "ok",
    status: check.status,
    finalUrl: check.finalUrl,
    moved,
    missing: textChecked ? missingFigures(figures, check.text!) : [],
    textChecked,
  };
}

/** Markdown report for the weekly issue. Lists are capped so the issue body stays under GitHub's size limit. */
export function buildReport(rows: Row[], { date, staleCount, cap = 120 }: { date: string; staleCount: number; cap?: number }): string {
  const byUse = (a: Row, b: Row) => b.source.claimCount - a.source.claimCount || a.source.id.localeCompare(b.source.id);
  const broken = rows.filter((row) => row.result === "broken").sort(byUse);
  const changed = rows.filter((row) => row.missing.length > 0).sort(byUse);
  const moved = rows.filter((row) => row.result === "ok" && row.moved).sort(byUse);
  const unchecked = rows.filter((row) => row.result === "unchecked").sort(byUse);
  const textChecked = rows.filter((row) => row.textChecked).length;
  const uses = (row: Row) => (row.source.claimCount ? `, cited by ${row.source.claimCount}` : "");
  const list = (items: Row[], render: (row: Row) => string) =>
    items.slice(0, cap).map(render).join("\n") + (items.length > cap ? `\n- …and ${items.length - cap} more in the workflow run's report file.` : "");

  return [
    `## Weekly source recheck · ${date}`,
    "",
    `Checked ${rows.length} source links: ${rows.length - broken.length - unchecked.length} loaded, ${broken.length} broken, ${unchecked.length} could not be checked. ` +
      `Figures were compared on ${textChecked} ${textChecked === 1 ? "page" : "pages"}. ${staleCount} ${staleCount === 1 ? "source is" : "sources are"} past their recheck window.`,
    "",
    "A flag means a person should re-read the page. It does not mean a claim is wrong. Most-cited sources are listed first.",
    broken.length ? `\n### Broken: replace or remove the source (${broken.length})\n${list(broken, (row) => `- [ ] \`${row.source.id}\` (${row.source.publisher}${uses(row)}) ${row.status}: ${row.source.url}`)}` : null,
    changed.length
      ? `\n### Cited figures not found on the page: re-read (${changed.length})\nThe page loads, but numbers from our summary are missing. The page may have changed, or it may word the figure differently.\n${list(changed, (row) => `- [ ] \`${row.source.id}\` (${row.source.publisher}${uses(row)}) missing ${row.missing.map((figure) => `"${figure}"`).join(", ")}: ${row.source.url}`)}`
      : null,
    moved.length ? `\n### Redirected: consider updating the URL (${moved.length})\n${list(moved, (row) => `- [ ] \`${row.source.id}\` (${row.source.publisher}${uses(row)}): ${row.source.url} → ${row.finalUrl}`)}` : null,
    unchecked.length
      ? `\n### Could not check: the publisher blocked or timed out (${unchecked.length})\nCheck these by hand when they matter; many analyst and vendor sites block automated visits.\n${list(unchecked, (row) => `- \`${row.source.id}\` (${row.source.publisher}${uses(row)}) ${row.status}: ${row.source.url}`)}`
      : null,
  ]
    .filter((part) => part !== null)
    .join("\n");
}
