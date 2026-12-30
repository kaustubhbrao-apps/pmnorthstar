import type { Metadata } from "next";
import { SITE_INFO } from "@/lib/site";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

export const metadata: Metadata = {
  title: { absolute: "About northstar (pmnorthstar.in): a free PM library" },
  description:
    "northstar (pmnorthstar.in) is a free library for product managers: product case studies, company comparisons, book reviews and PM interview guides. No paywall.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/about`,
    title: "About — northstar",
    description: SITE_INFO.shortDescription,
    siteName: "northstar",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // AboutPage + Organization schema — credits the brand, not a person.
  // We deliberately avoid Person schema here because the editorial is
  // AI-assisted; a fake personal author would be dishonest E-E-A-T.
  const sameAs = [SITE_INFO.twitter].filter(Boolean);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "northstar", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: `${SITE_URL}/about`,
            // Points at the site-wide Organization node in app/layout.tsx
            // (same @id), so both describe one entity rather than two.
            mainEntity: {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: SITE_INFO.brand,
              alternateName: ["pmnorthstar", "pmnorthstar.in", "PM NorthStar", "NorthStar PM"],
              url: SITE_URL,
              description: SITE_INFO.shortDescription,
              ...(sameAs.length > 0 ? { sameAs } : {}),
              ...(SITE_INFO.email ? { email: SITE_INFO.email } : {}),
            },
          }),
        }}
      />
      {children}
    </>
  );
}
