import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SidebarShell } from "@/components/SidebarShell";
import { SectionHead } from "@/components/Editorial";
import { directories } from "@/data/directories";
import { ADVERTISE_EMAIL } from "@/data/directories/sponsors";

export const metadata: Metadata = {
  title: "Advertise on northstar",
  description:
    "Feature your programme, course or software at the top of a northstar directory, read by product managers, MBA students and founders in India.",
  alternates: { canonical: "/advertise" },
};

// The page only exists once there is an address for advertisers to write to.
export default function AdvertisePage() {
  if (!ADVERTISE_EMAIL) notFound();
  return (
    <SidebarShell activeNav="">
      <div className="site-inner read-page pb-16">
        <Breadcrumbs className="pt-6" items={[{ label: "northstar", href: "/" }, { label: "Advertise" }]} />
        <SectionHead as="h1" title="Advertise on northstar" />
        <div className="dir-prose">
          <p>
            Each northstar directory has one Sponsored slot at the top of the page. It is clearly marked as
            sponsored, sits above the independent table, and links straight to your page. Buying it never changes
            where you appear in the table or what the table says about you.
          </p>
          <h2>Directories with a slot</h2>
          <ul>
            {directories.map((d) => (
              <li key={d.slug}>
                {d.shortTitle}: {d.entries.length} {d.entryNounPlural}
              </li>
            ))}
          </ul>
          <h2>How to book</h2>
          <p>
            Write to <a href={`mailto:${ADVERTISE_EMAIL}`}>{ADVERTISE_EMAIL}</a> with the directory you want, the
            months you want it for and the page it should link to. We reply with the price and the dates free.
          </p>
        </div>
      </div>
      <Footer />
    </SidebarShell>
  );
}
