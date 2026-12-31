import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SidebarShell } from "@/components/SidebarShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { SectionHead } from "@/components/Editorial";
import { DirTable, DirCards, FacetNav, AffiliateDisclosure } from "@/components/DirectoryViews";
import { directoryHasAffiliates } from "@/data/directories/affiliates";
import { AdSlot } from "@/components/AdSlot";
import {
  directories,
  getDirectory,
  getFacet,
  entriesFor,
  liveOptions,
  facetSummary,
  fmtChecked,
} from "@/data/directories";
import type { Directory, DirFacetOption } from "@/data/directories";
import { clampDescription, titleField } from "@/lib/seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

export const dynamicParams = false;

// Only options with enough entries get a page (see liveOptions).
export function generateStaticParams() {
  return directories.flatMap((d) =>
    d.facets.flatMap((f) => liveOptions(d, f).map(({ option }) => ({ dir: d.slug, slug: f.key, option: option.slug })))
  );
}

function pageTitle(d: Directory, o: DirFacetOption): string {
  return o.title ?? `${o.label} ${d.entryNounPlural}`;
}

export function generateMetadata({ params }: { params: { dir: string; slug: string; option: string } }): Metadata {
  const d = getDirectory(params.dir);
  const f = d && getFacet(d, params.slug);
  const o = f?.options.find((x) => x.slug === params.option);
  if (!d || !f || !o) return {};
  const list = entriesFor(d, f.key, o.slug);
  const url = `${SITE_URL}/directories/${d.slug}/${f.key}/${o.slug}`;
  const title = `${pageTitle(d, o)} (${list.length}, checked ${fmtChecked(d.updatedAt)})`;
  const description = clampDescription(`${o.intro ?? ""} ${facetSummary(d, list)}`.trim());
  return {
    title: titleField(title),
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, siteName: "northstar" },
  };
}

export default function FacetPage({ params }: { params: { dir: string; slug: string; option: string } }) {
  const d = getDirectory(params.dir);
  const f = d && getFacet(d, params.slug);
  const o = f?.options.find((x) => x.slug === params.option);
  if (!d || !f || !o) notFound();
  const list = entriesFor(d, f.key, o.slug);
  const url = `${SITE_URL}/directories/${d.slug}/${f.key}/${o.slug}`;
  const siblings = liveOptions(d, f).filter((x) => x.option.slug !== o.slug);

  return (
    <SidebarShell activeNav="directories">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "northstar", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: "Directories", item: `${SITE_URL}/directories` },
                  { "@type": "ListItem", position: 3, name: d.shortTitle, item: `${SITE_URL}/directories/${d.slug}` },
                  { "@type": "ListItem", position: 4, name: pageTitle(d, o), item: url },
                ],
              },
              {
                "@type": "CollectionPage",
                name: pageTitle(d, o),
                url,
                dateModified: d.updatedAt,
                mainEntity: {
                  "@type": "ItemList",
                  numberOfItems: list.length,
                  itemListElement: list.map((e, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    url: `${SITE_URL}/directories/${d.slug}/${e.slug}`,
                    name: `${e.org}: ${e.name}`,
                  })),
                },
              },
            ],
          }),
        }}
      />
      <div className="site-inner pb-16">
        <Breadcrumbs
          className="pt-6"
          items={[
            { label: "northstar", href: "/" },
            { label: "Directories", href: "/directories" },
            { label: d.shortTitle, href: `/directories/${d.slug}` },
            { label: o.label },
          ]}
        />
        <SectionHead as="h1" title={pageTitle(d, o)} count={list.length} />
        {o.intro && <p className="shead-sub">{o.intro}</p>}
        <p className="shead-sub">{facetSummary(d, list)}</p>
        <p className="dir-meta">Last checked {fmtChecked(d.updatedAt)}</p>

        <FacetNav dir={d} activeKey={f.key} activeOption={o.slug} />
        <DirTable dir={d} entries={list} />
        {directoryHasAffiliates(d.slug) && <AffiliateDisclosure />}
        <AdSlot />

        <SectionHead title={`The ${list.length} ${d.entryNounPlural} in brief`} />
        <DirCards dir={d} entries={list} />

        {siblings.length > 0 && (
          <>
            <SectionHead title={`Other ${f.label.toLowerCase()} options`} />
            <div className="dir-chips">
              {siblings.map(({ option, count }) => (
                <Link key={option.slug} href={`/directories/${d.slug}/${f.key}/${option.slug}`} className="dir-chip">
                  {option.label} <span className="n">{count}</span>
                </Link>
              ))}
              <Link href={`/directories/${d.slug}`} className="dir-chip">
                All {d.entries.length} {d.entryNounPlural}
              </Link>
            </div>
          </>
        )}
        {d.disclaimer && <p className="dir-disclaimer mt-10">{d.disclaimer}</p>}
      </div>
      <Footer />
    </SidebarShell>
  );
}
