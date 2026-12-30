import type { Metadata } from "next";
import Link from "next/link";
import { SidebarShell } from "@/components/SidebarShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { SectionHead } from "@/components/Editorial";
import { directories, fmtChecked } from "@/data/directories";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

export const metadata: Metadata = {
  title: "Directories: Programmes, Tools, Stipends and Prices, Checked",
  description:
    "NorthStar's directories: IIM and ISB executive programmes, PM courses, certifications, MBA stipends, PM tools in rupees, HR and payroll software and Indian SaaS prices. Every row checked at the source.",
  alternates: { canonical: `${SITE_URL}/directories` },
};

export default function DirectoriesHub() {
  return (
    <SidebarShell activeNav="directories">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Directories",
            url: `${SITE_URL}/directories`,
            isPartOf: { "@type": "WebSite", name: "northstar", url: SITE_URL },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: directories.map((d, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${SITE_URL}/directories/${d.slug}`,
                name: d.shortTitle,
              })),
            },
          }),
        }}
      />
      <div className="site-inner pb-16">
        <Breadcrumbs className="pt-6" items={[{ label: "northstar", href: "/" }, { label: "Directories" }]} />
        <SectionHead as="h1" title="Directories" count={directories.length} />
        <p className="shead-sub">
          The tables product people keep asking for, built the slow way: every fee, price and stipend is read off the
          source page, linked, and dated. No paid placements.
        </p>
        <div className="heads wide">
          {directories.map((d) => (
            <Link key={d.slug} href={`/directories/${d.slug}`} className="vsbox">
              <div className="vs" style={{ fontSize: "1.25rem" }}>
                {d.shortTitle}
              </div>
              <div className="m">
                {d.entries.length} {d.entryNounPlural} · checked {fmtChecked(d.updatedAt)}
              </div>
              <div className="m">{d.metaDescription}</div>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </SidebarShell>
  );
}
