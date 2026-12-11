import type { Metadata } from "next";
import { clampDescription, titleField } from "@/lib/seo";
import { notFound } from "next/navigation";
import {
  getAIDecodedArticleBySlug,
  getAllAIDecodedSlugs,
} from "@/lib/ai-decoded";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

// ISR: refresh metadata/JSON-LD hourly so a scheduled article's SEO data
// appears on its publish date without a redeploy.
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
  return getAllAIDecodedSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = getAIDecodedArticleBySlug(params.slug);
  if (!article) return { title: "AI Decoded — not found" };
  const fm = article.frontmatter;
  const url = `${SITE_URL}/ai-decoded/${fm.slug}`;
  const seoTitle = fm.metaTitle ?? fm.title;
  // Drop the ' | northstar' suffix if the natural title is already long.
  return {
    title: titleField(seoTitle),
    description: clampDescription(fm.excerpt),
    keywords: [
      fm.primaryKeyword,
      ...fm.longTailKeywords,
      "AI product management",
      "AI strategy",
      "product management",
      "AI Decoded",
      "tech trends 2026",
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: fm.title,
      description: clampDescription(fm.excerpt),
      siteName: "northstar",
      publishedTime: fm.publishedAt,
      modifiedTime: fm.updatedAt ?? fm.publishedAt,
      tags: fm.tags,
      ...(fm.heroImage ? { images: [{ url: fm.heroImage.src }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fm.title,
      description: clampDescription(fm.excerpt),
      ...(fm.heroImage ? { images: [fm.heroImage.src] } : {}),
    },
  };
}

export default function AIDecodedArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const article = getAIDecodedArticleBySlug(params.slug);
  if (!article) notFound();
  const fm = article.frontmatter;
  const url = `${SITE_URL}/ai-decoded/${fm.slug}`;
  return (
    <>
      {/* Article schema — AEO/GEO citation hook */}
      <script
        key="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: fm.title,
            description: fm.excerpt,
            datePublished: fm.publishedAt,
            dateModified: fm.updatedAt ?? fm.publishedAt,
            author: { "@type": "Organization", name: "northstar" },
            publisher: {
              "@type": "Organization",
              name: "northstar",
              url: SITE_URL,
            },
            articleSection: fm.category,
            keywords: [fm.primaryKeyword, ...fm.longTailKeywords].join(", "),
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            // The hero image when the piece has one, else the 1200×630 OG card.
            image: [fm.heroImage ? fm.heroImage.src : `${url}/opengraph-image`],
            wordCount: article.wordCount,
            timeRequired: `PT${article.readTime}M`,
            isAccessibleForFree: true,
            inLanguage: "en",
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: [".t", ".lede"],
            },
          }),
        }}
      />
      {/* BreadcrumbList */}
      <script
        key="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "northstar", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "AI Decoded", item: `${SITE_URL}/ai-decoded` },
              { "@type": "ListItem", position: 3, name: fm.title, item: url },
            ],
          }),
        }}
      />
      {/* FAQPage — eligible for People-Also-Ask rich snippets */}
      {fm.faqs && fm.faqs.length > 0 && (
        <script
          key="faq-schema"
          id="ld-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: fm.faqs.map((f) => ({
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
