// Validator for incident-patterns-v1 (Security Market Map → consumers). No dependencies, no network.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const schema = JSON.parse(readFileSync(join(root, "incident-patterns-v1.schema.json"), "utf8"));
const incidentProps = schema.properties.incidents.items.properties;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const CSF = /^(GV|ID|PR|DE|RS|RC)\.[A-Z]{2}$/;
const PREVENTION = /\b(would have|could have) (prevented|stopped|detected)\b/i;

/** Returns a list of problems; an empty list means the package is valid. */
export function validateIncidentPatterns(pkg) {
  const errors = [];
  for (const key of schema.required) if (pkg?.[key] === undefined) errors.push(`missing ${key}`);
  if (errors.length) return errors;
  if (pkg.schemaVersion !== "1") errors.push("schemaVersion must be \"1\"");
  if (pkg.schema !== "incident-patterns.v1") errors.push("schema must be incident-patterns.v1");

  const patterns = new Set(pkg.vocabulary.patterns.map((p) => p.id));
  const controls = new Map(pkg.vocabulary.controls.map((c) => [c.id, c]));
  const impacts = new Set(pkg.vocabulary.impacts.map((i) => i.id));
  for (const p of pkg.vocabulary.patterns) {
    for (const id of p.controlIds) if (!controls.has(id)) errors.push(`pattern ${p.id}: unknown control ${id}`);
    for (const key of Object.keys(p)) {
      if (/question|objection|persona|seat/i.test(key)) errors.push(`pattern ${p.id}: audience field ${key} belongs to consumers`);
    }
  }
  for (const c of pkg.vocabulary.controls) {
    for (const id of c.csfCategoryIds) if (!CSF.test(id)) errors.push(`control ${c.id}: bad CSF Category ${id}`);
  }

  for (const i of pkg.incidents) {
    const label = i.incidentId ?? "incident";
    for (const key of schema.properties.incidents.items.required) if (i[key] === undefined) errors.push(`${label}: missing ${key}`);
    if (errors.length) continue;
    if (!/^incident:[a-z0-9-]+$/.test(i.incidentId)) errors.push(`${label}: bad incidentId`);
    if (!incidentProps.status.enum.includes(i.status)) errors.push(`${label}: bad status ${i.status}`);
    for (const id of i.patternIds) if (!patterns.has(id)) errors.push(`${label}: unknown pattern ${id}`);
    for (const id of i.controlIds) if (!controls.has(id)) errors.push(`${label}: unknown control ${id}`);
    for (const id of i.statedImpacts) if (!impacts.has(id)) errors.push(`${label}: unknown impact ${id}`);
    for (const t of i.timeline) {
      if (!incidentProps.timeline.items.properties.event.enum.includes(t.event)) errors.push(`${label}: bad event ${t.event}`);
      if (!/^\d{4}-\d{2}(-\d{2})?$/.test(t.on)) errors.push(`${label}: bad date ${t.on}`);
      if (!i.sources.some((s) => s.id === t.sourceId)) errors.push(`${label}: timeline source ${t.sourceId} not in sources`);
    }
    for (const s of i.sources) if (!/^https:\/\//.test(s.url)) errors.push(`${label}: non-https source ${s.id}`);

    const v = i.verification;
    if (!incidentProps.verification.properties.status.enum.includes(v.status)) errors.push(`${label}: bad verification status`);
    const checked = v.status === "verified" || v.status === "partially_verified";
    if (checked && (!v.verifiedAt || !DAY.test(v.verifiedAt) || !v.verifiedBy)) errors.push(`${label}: verified without date and verifier`);
    if (!checked && (v.verifiedAt || v.verifiedBy)) errors.push(`${label}: verification date without a verified status`);

    const shouldShare = i.status === "reviewed" && v.status === "verified";
    if (i.shareable !== shouldShare) errors.push(`${label}: shareable must equal reviewed AND verified`);
    if (PREVENTION.test(i.rationale)) errors.push(`${label}: rationale makes a prevention claim`);
  }
  return errors;
}
