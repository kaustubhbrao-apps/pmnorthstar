import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SidebarShell } from "@/components/SidebarShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { SectionHead, FaqList } from "@/components/Editorial";
import { AffiliateDisclosure, DirTable, FactTable, Paras, SourceNote, StatusBadge, VisitLink } from "@/components/DirectoryViews";
import { affiliateFor } from "@/data/directories/affiliates";
import { AdSlot } from "@/components/AdSlot";
import { directories, getDirectory, getEntry, entryOptions, relatedEntries } from "@/data/directories";
import type { Directory, DirEntry } from "@/data/directories";
import { clampDescription, titleField } from "@/lib/seo";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

export const dynamicParams = false;

export function generateStaticParams() {
  return directories.flatMap((d) => d.entries.map((e) => ({ dir: d.slug, slug: e.slug })));
}

function entryTitle(d: Directory, e: DirEntry): string {
  if (d.entryTitle) return d.entryTitle(e);
  const fee = e.facts.find((f) => /fee|price|stipend/i.test(f.label));
  const tail = d.schemaType === "Course" ? "Fees, Duration, Eligibility" : fee ? `${fee.label}, Details` : "Details";
  return `${e.org} ${e.name}: ${tail}`;
}

export function generateMetadata({ params }: { params: { dir: string; slug: string } }): Metadata {
  const d = getDirectory(params.dir);
  const e = d && getEntry(d, params.slug);
  if (!d || !e) return {};
  const url = `${SITE_URL}/directories/${d.slug}/${e.slug}`;
  const title = entryTitle(d, e);
  return {
    title: titleField(title),
    description: clampDescription(e.summary),
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description: clampDescription(e.summary), siteName: "northstar" },
  };
}

function entrySchema(d: Directory, e: DirEntry, url: string) {
  const offers =
    e.sortValue != null && d.schemaType !== "Occupation" && d.schemaType !== "Thing"
      ? { "@type": "Offer", price: e.sortValue, priceCurrency: "INR", url: e.sourceUrl }
      : undefined;
  if (d.schemaType === "Course") {
    return {
      "@type": "Course",
      name: e.name,
      description: e.summary,
      url,
      provider: { "@type": "Organization", name: e.org, sameAs: e.sourceUrl },
      ...(offers ? { offers: { ...offers, category: "Paid" } } : {}),
    };
  }
  if (d.schemaType === "SoftwareApplication") {
    return {
      "@type": "SoftwareApplication",
      name: e.name,
      description: e.summary,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@type": "Organization", name: e.org },
      ...(offers ? { offers } : {}),
    };
  }
  return { "@type": "WebPage", name: `${e.org}: ${e.name}`, description: e.summary, url, about: { "@type": "Organization", name: e.org } };
}

export default function EntryPage({ params }: { params: { dir: string; slug: string } }) {
  const d = getDirectory(params.dir);
  const e = d && getEntry(d, params.slug);
  if (!d || !e) notFound();
  const url = `${SITE_URL}/directories/${d.slug}/${e.slug}`;
  const faqs = [...(d.faqFor ? d.faqFor(e) : []), ...(e.faqs ?? [])];
  const related = relatedEntries(d, e, 5);
  const tags = entryOptions(d, e);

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
                  { "@type": "ListItem", position: 4, name: `${e.org}: ${e.name}`, item: url },
                ],
              },
              entrySchema(d, e, url),
              ...(faqs.length
                ? [
                    {
                      "@type": "FAQPage",
                      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
                    },
                  ]
                : []),
            ],
          }),
        }}
      />
      <div className="site-inner read-page pb-16">
        <Breadcrumbs
          className="pt-6"
          items={[
            { label: "northstar", href: "/" },
            { label: "Directories", href: "/directories" },
            { label: d.shortTitle, href: `/directories/${d.slug}` },
            { label: e.org },
          ]}
        />
        <p className="dir-eyebrow">
          {e.org} <StatusBadge status={e.status} />
        </p>
        <h1 className="dir-h1">{e.name}</h1>
        <p className="shead-sub">{e.summary}</p>
        {e.statusNote && <p className="dir-meta">{e.statusNote}</p>}

        <FactTable entry={e} />
        {affiliateFor(d.slug, e.slug) && (
          <div className="dir-cta">
            <VisitLink dir={d.slug} entry={e} />
            <AffiliateDisclosure />
          </div>
        )}
        <SourceNote dir={d.slug} entry={e} />

        {tags.length > 0 && (
          <div className="dir-chips dir-tags">
            {tags.map(({ facet, option, live }) =>
              live ? (
                <Link key={`${facet.key}-${option.slug}`} href={`/directories/${d.slug}/${facet.key}/${option.slug}`} className="dir-chip">
                  {option.label}
                </Link>
              ) : (
                <span key={`${facet.key}-${option.slug}`} className="dir-chip static">
                  {option.label}
                </span>
              )
            )}
          </div>
        )}

        <div className="dir-prose">
          {e.sections?.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <Paras text={s.text} />
            </section>
          ))}
        </div>

        <AdSlot />

        {related.length > 0 && (
          <>
            <SectionHead title={`Compare with similar ${d.entryNounPlural}`} more={`All ${d.entries.length} →`} moreHref={`/directories/${d.slug}`} />
            <DirTable dir={d} entries={[e, ...related]} />
          </>
        )}

        <FaqList faqs={faqs} className="mt-10" />
        {d.disclaimer && <p className="dir-disclaimer mt-8">{d.disclaimer}</p>}
      </div>
      <Footer />
    </SidebarShell>
  );
}
