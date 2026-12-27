import type { Metadata } from "next";
import Link from "next/link";
import { publishedPreps } from "@/data/interviewPrep";
import { SidebarShell } from "@/components/SidebarShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { EdCard, Tile, Cap, SectionHead, FaqList, clip, tintAt } from "@/components/Editorial";
import { HUB_FAQS } from "./hubFaqs";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";
const URL = `${SITE_URL}/interview-prep`;

// Same 24h window as the other hubs: scheduled pages enter the list via the
// daily revalidate cron, this is only the fallback.
export const revalidate = 86400;

const TITLE = "PM Interview Prep by Company: Questions, Rounds and Study Paths";
const DESCRIPTION =
  "Company-wise product manager interview prep for Google, Meta, Amazon, Microsoft, Flipkart, Swiggy, Zomato, Razorpay and more. Rounds, real question types and a free study path.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "PM interview prep",
    "product manager interview questions",
    "PM interview questions by company",
    "APM interview",
    "product manager interview process",
    "FAANG PM interview",
    "PM interview India",
    "product sense interview",
  ],
  alternates: { canonical: URL },
  openGraph: { type: "website", url: URL, title: TITLE, description: DESCRIPTION, siteName: "northstar" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function InterviewPrepHub() {
  const preps = publishedPreps();
  const global = preps.filter((p) => p.region === "Global");
  const india = preps.filter((p) => p.region === "India");

  const grid = (list: typeof preps, offset = 0) => (
    <div className="grid3">
      {list.map((p, i) => (
        <EdCard key={p.slug} href={`/interview-prep/${p.slug}`}>
          <Tile tint={tintAt(i + offset)} minH={220} chip={`${p.rounds} rounds`} title={`${p.company} PM interview`} size="m" brand={p.company} />
          <Cap k={p.focus.slice(0, 3).join(" · ")} title={clip(p.summary, 100)} />
        </EdCard>
      ))}
    </div>
  );

  return (
    <SidebarShell activeNav="explore">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "northstar", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "PM interview prep", item: URL },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "PM interview prep by company",
            url: URL,
            description: DESCRIPTION,
            isPartOf: { "@type": "WebSite", name: "northstar", url: SITE_URL },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: preps.length,
              itemListElement: preps.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                url: `${URL}/${p.slug}`,
                name: `${p.company} product manager interview`,
              })),
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HUB_FAQS.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
          }),
        }}
      />

      <div className="site-inner pb-16">
        <Breadcrumbs className="pt-6" items={[{ label: "northstar", href: "/" }, { label: "PM interview prep" }]} />
        <SectionHead as="h1" title="PM interview prep, company by company" count={preps.length} />
        <p className="shead-sub" style={{ maxWidth: "75ch" }}>
          Every product manager interview tests the same handful of skills, but each company weighs them differently.
          These guides break down the PM and APM interview process at {preps.length} companies candidates target most,
          in India and globally: the rounds, the question types with real examples, what interviewers grade, the product
          areas worth knowing, and a study path through northstar&apos;s own case studies so you walk in with examples, not
          just frameworks. New to PM interviews? Start with{" "}
          <Link href="/answers/how-to-prepare-for-a-pm-interview" className="underline">
            how to prepare for a PM interview
          </Link>
          .
        </p>

        <SectionHead title="Global tech" count={global.length} className="mt-10" />
        <p className="shead-sub">Google, Meta, Amazon, Microsoft and the other names on most PM shortlists.</p>
        {grid(global)}

        <SectionHead title="Indian product companies" count={india.length} className="mt-10" />
        <p className="shead-sub">Flipkart, Swiggy, Zomato, Razorpay, CRED and the startups hiring PMs and APMs in Bengaluru, Gurugram and beyond.</p>
        {grid(india, 1)}

        <div className="mt-12 max-w-3xl">
          <FaqList faqs={HUB_FAQS} title="PM interview questions, answered" />
        </div>

        <div className="mt-12 flex flex-wrap gap-2.5">
          <Link href="/answers" className="btn-primary">
            PM concepts, answered →
          </Link>
          <Link href="/#casestudies" className="btn-ghost">
            Browse case studies
          </Link>
        </div>
      </div>
      <Footer />
    </SidebarShell>
  );
}
