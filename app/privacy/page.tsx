import Link from "next/link";
import { PageIntro } from "@/components/chrome";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "How Stack Atlas measures readership and handles saved pages and public feedback.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <PageIntro kicker="stack atlas" title="Privacy" lede="I use cookieless Vercel Web Analytics to understand which research people use and where to improve it." />
      <div className="mt-8 space-y-6 text-sm leading-6">
        <section><h2 className="mb-2 text-xl">Reading and search</h2>
          <p>I count page views, visits that reach 30 or 60 seconds of visible time, and clicks on marked source links. Analytics page URLs omit query strings and fragments. Search events include the number of results and the type of result selected. Search text stays out of those events.</p>
        </section>
        <section><h2 className="mb-2 text-xl">One worked example</h2>
          <p>On the <Link className="underline underline-offset-4" href="/domains/appsec/checkout-release#release-journey">checkout release walkthrough</Link>, I count visits where the example enters the middle half of the screen and visits where it stays there for 30 seconds in total. The timer pauses when you scroll away or hide the tab. Each count includes only the guide path and section name.</p>
        </section>
        <section><h2 className="mb-2 text-xl">Saved items and feedback</h2>
          <p>Saved items live in your browser. When you submit feedback, your report and the page it refers to can become a public GitHub issue. Leave personal and confidential information out of reports. The feedback service uses bot checks and IP-based rate limits to reduce spam. Contact details are removed before a report is filed. To keep a report private, email <a className="underline underline-offset-4" href="mailto:hello@kristenaing.com">hello@kristenaing.com</a> instead.</p>
          <p>On Prep pages, choosing &ldquo;Useful? Yes&rdquo; counts one event with only the seat it refers to.</p>
        </section>
        <p><a className="underline underline-offset-4" href="https://vercel.com/docs/analytics/privacy-policy">How Vercel handles analytics data</a></p>
      </div>
    </main>
  );
}
