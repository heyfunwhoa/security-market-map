import { CopyTalkTrack } from "@/components/copy-talk-track";
import { SaveButton } from "@/components/save-button";
import type { SavedKind } from "@/lib/saved";
import { catalog } from "@/lib/catalog";

/** The two actions every profile page shares: save it for later and copy its link. */
export function PageActions({ kind, href, name, className = "mt-3" }: { kind: SavedKind; href: string; name: string; className?: string }) {
  return (
    <div className={`${className} flex flex-wrap items-center gap-x-4 gap-y-2`}>
      <SaveButton kind={kind} href={href} name={name} asOf={catalog.asOf} />
      <CopyTalkTrack label="Copy link to this page" copiedMessage="Link copied. Paste it to your SE or into call notes." />
    </div>
  );
}
