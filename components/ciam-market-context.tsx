import { MarketContext } from "@/components/market-context";
import { CIAM_PROFILE_CHECKED, ciamProfiles, type CiamProductSlug, type MarketProfile } from "@/lib/data/ciam-profiles";

export function CiamMarketContext({ slug }: { slug: CiamProductSlug }) {
  const profile: MarketProfile = ciamProfiles[slug];
  return <MarketContext profile={profile} checked={profile.checked ?? CIAM_PROFILE_CHECKED} />;
}
