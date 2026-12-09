/**
 * Public research intake only. No catalog writes, analytics, or search-query forwarding.
 * The reader explicitly opens a GitHub issue draft and submits public information there.
 */
export function MissingCompanyIntake() {
  return (
    <section aria-labelledby="missing-company-heading" className="mt-4 rounded-xl border border-border bg-card p-4">
      <h2 id="missing-company-heading" className="font-semibold">Company or product not listed?</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Suggest an addition with the company name and a public source. New entries are researched and reviewed before they appear in Stack Atlas.
      </p>
      <a
        href="https://github.com/heyfunwhoa/security-market-map/issues/new?template=vendor-addition.yml"
        referrerPolicy="no-referrer"
        className="mt-3 inline-flex min-h-11 items-center rounded-md border border-border px-3 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Suggest an addition (GitHub)
      </a>
      <p className="mt-2 text-xs text-muted-foreground">
        GitHub issues are public. Enter only public company and product information. Your search text is not sent with this link.
      </p>
    </section>
  );
}
