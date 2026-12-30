import type { Metadata } from "next";
import { clampDescription, titleField } from "@/lib/seo";
import { notFound } from "next/navigation";
import { comparisons, getComparisonBySlug } from "@/data/comparisons";
import { getCaseStudyById } from "@/data/caseStudies";
import { COMPARISONS_LAST_UPDATED } from "@/data/inventory-counts";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

// ISR: refresh hourly so a scheduled comparison (and one gated by a not-yet-
// published company) goes live on its date without a redeploy.
// 6h. Scheduled content normally goes live via /api/cron/revalidate just
// after UTC midnight, so this window is a fallback, not the mechanism.
// Kept at 6h rather than 24h so a missed cron run (or an unset
// CRON_SECRET) delays a publish by hours, not a full day.
// Now 24h (was 6h; notes above describe the old value). Each window
// re-renders the page on a serverless function, which counts against
// Vercel Active CPU, and /api/cron/revalidate already publishes scheduled
// content daily. A missed cron run now delays a publish by up to a day.
export const revalidate = 86400;

export async function generateStaticParams() {
  return comparisons.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cmp = getComparisonBySlug(params.slug);
  if (!cmp) return { title: "Comparison not found" };
  const url = `${SITE_URL}/compare/${cmp.slug}`;
  // Drop the " | northstar" template suffix once the natural title is long
  // enough that a search result would cut it off anyway — same rule as the
  // case-study and AI Decoded layouts. Brand still appears in the URL, the
  // OpenGraph tags and the JSON-LD.
  return {
    title: titleField(cmp.metaTitle),
    description: clampDescription(cmp.metaDescription),
    keywords: [
      ...(cmp.keywords || []),
      "product comparison",
      "competitor analysis",
      "product strategy",
      cmp.title,
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: cmp.metaTitle,
      description: clampDescription(cmp.metaDescription),
      siteName: "northstar",
    },
    twitter: {
      card: "summary_large_image",
      title: cmp.metaTitle,
      description: clampDescription(cmp.metaDescription),
    },
  };
}

export default function CompareLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const cmp = getComparisonBySlug(params.slug);
  if (!cmp) notFound();
  const a = getCaseStudyById(cmp.companyA);
  const b = getCaseStudyById(cmp.companyB);
  const url = `${SITE_URL}/compare/${cmp.slug}`;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: cmp.metaTitle,
            description: cmp.metaDescription,
            author: { "@type": "Organization", name: "northstar" },
            publisher: {
              "@type": "Organization",
              name: "northstar",
              url: SITE_URL,
            },
            // Was the string "Airbnb and Booking.com", which resolves to
            // nothing. As Organizations both sides become entities an
            // assistant can match against the company it was asked about —
            // the whole reason a head-to-head page is worth citing.
            about: [a?.company, b?.company]
              .filter(Boolean)
              .map((name) => ({ "@type": "Organization", name })),
            // The verdict is the self-contained claim on the page: the one
            // passage that answers "which won" without the surrounding table.
            abstract: cmp.verdict,
            datePublished: cmp.publishedAt ?? COMPARISONS_LAST_UPDATED,
            dateModified: cmp.updatedAt ?? cmp.publishedAt ?? COMPARISONS_LAST_UPDATED,
            keywords: cmp.keywords.join(", "),
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
          }),
        }}
      />
      {/* BreadcrumbList — matches visible breadcrumbs */}
      <script
        key="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "northstar", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE_URL}/compare` },
              { "@type": "ListItem", position: 3, name: cmp.title, item: url },
            ],
          }),
        }}
      />
      {/* FAQPage — eligible for People-Also-Ask rich snippets */}
      {cmp.faqs && cmp.faqs.length > 0 && (
        <script
          key="faq-schema"
          id="ld-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: cmp.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            }),
          }}
        />
      )}
      {children}
    </>
  );
}
