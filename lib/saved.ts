/**
 * Saved pages: a short list a visitor keeps in their own browser between calls.
 * No login and no server. The list lives in localStorage, so it belongs to one browser and can come
 * back empty (private window, cleared storage, a different device). Every read and write is wrapped
 * so a blocked or full storage never breaks the page.
 */

export const SAVED_KINDS = ["vendor", "category", "domain", "persona"] as const;
export type SavedKind = (typeof SAVED_KINDS)[number];

export type SavedItem = {
  kind: SavedKind;
  /** Path on this site, e.g. /vendors/wiz. Also the item's identity. */
  href: string;
  name: string;
  savedAt: string;
  /** The map's as-of date when the page was saved, so a shared link can say how fresh it was. */
  asOf?: string;
};

export const SAVED_STORAGE_KEY = "stack-atlas:saved:v1";
export const SAVED_CHANGE_EVENT = "stack-atlas:saved-change";
export const SAVED_LIMIT = 100;

export const SAVED_KIND_LABEL: Record<SavedKind, string> = {
  domain: "Domains",
  category: "Categories",
  vendor: "Vendors",
  persona: "Buyer seats",
};

function isSavedItem(value: unknown): value is SavedItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.kind === "string" &&
    (SAVED_KINDS as readonly string[]).includes(item.kind) &&
    typeof item.href === "string" &&
    item.href.startsWith("/") &&
    !item.href.startsWith("//") &&
    typeof item.name === "string" &&
    typeof item.savedAt === "string" &&
    (item.asOf === undefined || typeof item.asOf === "string")
  );
}

/** Parse stored text, dropping anything malformed. Newest first, no duplicate addresses. */
export function parseSaved(raw: string | null): SavedItem[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    const seen = new Set<string>();
    return value.filter(isSavedItem).filter((item) => (seen.has(item.href) ? false : (seen.add(item.href), true))).slice(0, SAVED_LIMIT);
  } catch {
    return [];
  }
}

export function toggleSaved(items: SavedItem[], item: Omit<SavedItem, "savedAt">, now = new Date()): SavedItem[] {
  if (items.some((existing) => existing.href === item.href)) return items.filter((existing) => existing.href !== item.href);
  return [{ ...item, savedAt: now.toISOString() }, ...items].slice(0, SAVED_LIMIT);
}

export function removeSaved(items: SavedItem[], href: string): SavedItem[] {
  return items.filter((item) => item.href !== href);
}

export function groupSaved(items: SavedItem[]): { kind: SavedKind; label: string; items: SavedItem[] }[] {
  const order: SavedKind[] = ["domain", "category", "vendor", "persona"];
  return order
    .map((kind) => ({ kind, label: SAVED_KIND_LABEL[kind], items: items.filter((item) => item.kind === kind) }))
    .filter((group) => group.items.length > 0);
}

// Browser access. Snapshot text is cached so useSyncExternalStore gets a stable value.
let cachedRaw: string | null | undefined;
let cachedItems: SavedItem[] = [];
const EMPTY: SavedItem[] = [];

export function readSaved(): SavedItem[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedItems = parseSaved(raw);
  }
  return cachedItems;
}

export function readSavedOnServer(): SavedItem[] {
  return EMPTY;
}

/** Returns false when the browser refused to store the list. */
export function writeSaved(items: SavedItem[]): boolean {
  let ok = true;
  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(items));
  } catch {
    ok = false;
  }
  window.dispatchEvent(new Event(SAVED_CHANGE_EVENT));
  return ok;
}

export function subscribeSaved(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === SAVED_STORAGE_KEY) onChange();
  };
  window.addEventListener(SAVED_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(SAVED_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
