import type { Metadata } from "next";
import { clampDescription, titleField } from "@/lib/seo";
import { notFound } from "next/navigation";
import { topics, getTopicBySlug } from "@/data/topics";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

// ISR: refresh hourly so a scheduled (future-dated) topic + its metadata go
// live on its publishedAt date without a redeploy.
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
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const topic = getTopicBySlug(params.slug);
  if (!topic) return { title: "Topic not found" };
  const url = `${SITE_URL}/topics/${topic.slug}`;
  return {
    title: titleField(topic.metaTitle),
    description: clampDescription(topic.metaDescription),
    keywords: [
      ...(topic.keywords || []),
      "product management",
      "product strategy",
      "PM resource",
      topic.title,
    ],
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: topic.metaTitle,
      description: clampDescription(topic.metaDescription),
      siteName: "northstar",
    },
    twitter: {
      card: "summary_large_image",
      title: topic.metaTitle,
      description: clampDescription(topic.metaDescription),
    },
  };
}

export default function TopicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const topic = getTopicBySlug(params.slug);
  if (!topic) notFound();
  const url = `${SITE_URL}/topics/${topic.slug}`;
  return (
    <>
      <script
        key="collection-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: topic.title,
            description: topic.metaDescription,
            url,
            isPartOf: { "@type": "WebSite", name: "northstar", url: SITE_URL },
          }),
        }}
      />
      {/* BreadcrumbList — matches the visible breadcrumbs on the page */}
      <script
        key="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "northstar", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "Topics", item: `${SITE_URL}/topics` },
              { "@type": "ListItem", position: 3, name: topic.title, item: url },
            ],
          }),
        }}
      />
      {/* FAQPage — eligible for People-Also-Ask rich snippets */}
      {topic.faqs && topic.faqs.length > 0 && (
        <script
          key="faq-schema"
          id="ld-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: topic.faqs.map((f) => ({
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
