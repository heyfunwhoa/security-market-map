import { analystFirmName } from "./analyst-firm";
import { sourceById } from "./catalog";
import type { Claim } from "./schema";

/** The analyst firm behind an analyst claim, for its pill. Undefined for every other claim. */
export function claimFirm(claim: Pick<Claim, "verificationStatus" | "sourceId">): string | undefined {
  if (claim.verificationStatus !== "analyst_published") return undefined;
  return analystFirmName(sourceById(claim.sourceId)?.publisher);
}
