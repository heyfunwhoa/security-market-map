import type { Metadata } from "next";
import { PageIntro } from "@/components/chrome";
import { SavedList } from "@/components/saved-list";

export const metadata: Metadata = {
  title: "Saved",
  description: "Pages you saved in this browser: domains, categories, vendors and buyer seats.",
  robots: { index: false },
};

export default function SavedPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <PageIntro
        kicker="Prepare"
        title="Saved"
        lede="Pages you saved for your next call. The list stays in this browser only: no account, nothing sent anywhere. A private window or another device starts empty."
      />
      <SavedList />
    </main>
  );
}
