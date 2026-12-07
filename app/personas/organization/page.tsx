import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PageIntro } from "@/components/chrome";
import { frameworksForSeat } from "@/lib/compliance-frameworks";
import { niceWorkRoles, seatCrosswalk, socOccupations, type CrosswalkLink } from "@/lib/data/role-crosswalk";
import { pageMetadata } from "@/lib/page-metadata";
import { seats } from "@/lib/persona-graph";
import { FUNCTION_LABEL, FUNCTION_ORDER } from "@/lib/persona-labels";

const title = "Organization map";
const description = "Every buyer seat by function, anchored to NIST NICE work roles and federal SOC occupations, with the compliance frameworks each seat carries.";
export const metadata = pageMetadata({ title, description, path: "/personas/organization" });

const linkClass =
  "underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const niceTitle = new Map(niceWorkRoles.map((role) => [role.id, role.title]));
const socTitle = new Map(socOccupations.map((occupation) => [occupation.code, occupation.title]));

function Codes({ links, titles }: { links: CrosswalkLink[]; titles: Map<string, string> }) {
  if (links.length === 0) return <span className="text-muted-foreground">—</span>;
  return (
    <ul className="space-y-1">
      {links.map((link) => (
        <li key={link.id}>
          <span className="font-mono text-xs">{link.id}</span> {titles.get(link.id)}
          {link.fit === "partial" ? <span className="text-muted-foreground"> (partial)</span> : null}
        </li>
      ))}
    </ul>
  );
}

export default function OrganizationMapPage() {
  const all = seats();
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Breadcrumbs parents={[{ href: "/", label: "Home" }, { href: "/personas", label: "Buyer seats" }]} current={title} />
      <PageIntro
        kicker="Organization map"
        title="Every seat in a typical organization"
        lede="Seats grouped by function. Security seats map to NIST NICE Framework v2.2.0 work roles; every seat maps to a 2018 SOC occupation where one fits. The mappings are ours, not NIST's or BLS's. A dash means no reasonable match."
      />
      <p className="mt-4 text-sm">
        <Link className="text-primary underline underline-offset-4" href="/standards/frameworks">
          Browse the compliance frameworks
        </Link>
      </p>
      <div className="mt-8 space-y-12">
        {FUNCTION_ORDER.map((fn) => {
          const group = all.filter((seat) => seat.profile.function === fn);
          if (group.length === 0) return null;
          return (
            <section key={fn} aria-labelledby={`org-${fn}`}>
              <h2 id={`org-${fn}`} className="text-2xl">
                {FUNCTION_LABEL[fn]} <span className="text-base text-muted-foreground">({group.length})</span>
              </h2>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[56rem] border-collapse text-left text-sm">
                  <caption className="sr-only">{FUNCTION_LABEL[fn]} seats with work roles, occupations and frameworks</caption>
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th scope="col" className="py-2 pr-4 font-medium">Seat</th>
                      <th scope="col" className="py-2 pr-4 font-medium">NICE work roles</th>
                      <th scope="col" className="py-2 pr-4 font-medium">SOC occupations</th>
                      <th scope="col" className="py-2 font-medium">Frameworks carried</th>
                    </tr>
                  </thead>
                  <tbody>
                    {group.map((seat) => {
                      const crosswalk = seatCrosswalk[seat.id];
                      const frameworks = frameworksForSeat(seat.id);
                      return (
                        <tr key={seat.id} className="border-b border-border align-top">
                          <th scope="row" className="py-2 pr-4 font-medium">
                            <Link href={`/personas/${seat.id}`} className={linkClass}>
                              {seat.name}
                            </Link>
                            {crosswalk?.note ? <p className="mt-1 font-normal text-muted-foreground">{crosswalk.note}</p> : null}
                          </th>
                          <td className="py-2 pr-4">
                            <Codes links={crosswalk?.nice ?? []} titles={niceTitle} />
                          </td>
                          <td className="py-2 pr-4">
                            <Codes links={crosswalk?.soc ?? []} titles={socTitle} />
                          </td>
                          <td className="py-2">
                            {frameworks.length === 0 ? (
                              <span className="text-muted-foreground">—</span>
                            ) : (
                              <ul className="space-y-1">
                                {frameworks.map(({ framework, role, sourced }) => (
                                  <li key={`${framework.id}-${role}`}>
                                    <Link href={`/standards/frameworks/${framework.id}`} className={linkClass}>
                                      {framework.shortName}
                                    </Link>
                                    <span className="text-muted-foreground">
                                      {" "}
                                      ({role}
                                      {sourced ? ", named by the rule" : ""})
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
