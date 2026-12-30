import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SidebarShell } from "@/components/SidebarShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { SectionHead, FaqList } from "@/components/Editorial";
import { DirTable, FacetNav, AffiliateDisclosure, SponsorSlot } from "@/components/DirectoryViews";
import { directoryHasAffiliates } from "@/data/directories/affiliates";
import { AdSlot } from "@/components/AdSlot";
import { directories, getDirectory, sortEntries, fmtChecked } from "@/data/directories";
import { clampDescription, titleField } from "@/lib/seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

export const dynamicParams = false;

export function generateStaticParams() {
  return directories.map((d) => ({ dir: d.slug }));
}

export function generateMetadata({ params }: { params: { dir: string } }): Metadata {
  const d = getDirectory(params.dir);
  if (!d) return {};
  const url = `${SITE_URL}/directories/${d.slug}`;
  return {
    title: titleField(d.metaTitle),
    description: clampDescription(d.metaDescription),
    keywords: d.keywords,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title: d.metaTitle, description: clampDescription(d.metaDescription), siteName: "northstar" },
  };
}

export default function DirectoryPage({ params }: { params: { dir: string } }) {
  const d = getDirectory(params.dir);
  if (!d) notFound();
  const url = `${SITE_URL}/directories/${d.slug}`;
  const list = sortEntries(d, d.entries);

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
                  { "@type": "ListItem", position: 3, name: d.shortTitle, item: url },
                ],
              },
              {
                "@type": "CollectionPage",
                name: d.h1,
                url,
                dateModified: d.updatedAt,
                mainEntity: {
                  "@type": "ItemList",
                  numberOfItems: list.length,
                  itemListElement: list.map((e, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    url: `${url}/${e.slug}`,
                    name: `${e.org}: ${e.name}`,
                  })),
                },
              },
              {
                "@type": "FAQPage",
                mainEntity: d.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
              },
            ],
          }),
        }}
      />
      <div className="site-inner pb-16">
        <Breadcrumbs
          className="pt-6"
          items={[{ label: "northstar", href: "/" }, { label: "Directories", href: "/directories" }, { label: d.shortTitle }]}
        />
        <SectionHead as="h1" title={d.h1} count={list.length} />
        {d.intro.map((p, i) => (
          <p key={i} className="shead-sub">
            {p}
          </p>
        ))}
        <p className="dir-meta">
          Last checked {fmtChecked(d.updatedAt)}
          {d.sortLabel ? ` · sorted by ${d.sortLabel.toLowerCase()}` : ""}
        </p>

        <SponsorSlot dir={d} />
        <FacetNav dir={d} />
        <DirTable dir={d} entries={list} />
        {directoryHasAffiliates(d.slug) && <AffiliateDisclosure />}
        <AdSlot />

        <SectionHead title="How we check" />
        <div className="dir-prose">
          {d.methodology.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {d.disclaimer && <p className="dir-disclaimer">{d.disclaimer}</p>}
        </div>

        <FaqList faqs={d.faqs} className="mt-10" />

        {(d.related ?? []).length > 0 && (
          <>
            <SectionHead title="Related directories" />
            <div className="heads wide">
              {(d.related ?? [])
                .map((slug) => getDirectory(slug))
                .filter((x): x is NonNullable<typeof x> => Boolean(x))
                .map((r) => (
                  <Link key={r.slug} href={`/directories/${r.slug}`} className="vsbox">
                    <div className="vs" style={{ fontSize: "1.15rem" }}>
                      {r.shortTitle}
                    </div>
                    <div className="m">{r.metaDescription}</div>
                  </Link>
                ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </SidebarShell>
  );
}
