/**
 * Short display names for analyst firms, so an analyst claim's pill can say who said it
 * ("Gartner said this"). Keyed by the source's publisher as recorded.
 */
const SHORT: Record<string, string> = {
  Gartner: "Gartner",
  Forrester: "Forrester",
  KuppingerCole: "KuppingerCole",
  "Software Analyst Cyber Research": "SACR",
  Sacra: "Sacra",
};

export function analystFirmName(publisher: string | null | undefined): string | undefined {
  if (!publisher) return undefined;
  return SHORT[publisher] ?? publisher;
}
