import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { PrepPicker } from "@/components/prep-picker";

export const metadata: Metadata = {
  title: "Prep for a call",
  description: "Pick who you're meeting to see the questions on their mind, what hurts, what to ask and how they push back.",
};

export default function PrepIndexPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }]} current="Prep for a call" />
      <PageIntro kicker="Prep for a call" title="Who are you meeting?" lede="Pick a seat to see the questions on their mind, what hurts, what to ask in the deal and how they tend to push back. Every line says whether it is sourced or a hypothesis." />
      <div className="mt-8 max-w-xl">
        <PrepPicker />
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Starting from the problem instead? <Link href="/use-cases" className="text-primary underline underline-offset-4">Browse use cases</Link>.
      </p>
    </main>
  );
}
