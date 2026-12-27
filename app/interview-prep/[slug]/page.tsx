import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { interviewPreps, getPrepBySlug, publishedPreps, type PrepStep } from "@/data/interviewPrep";
import { getCaseStudyById, getCaseStudySlug } from "@/data/caseStudies";
import { getAnswerBySlug } from "@/data/answers";
import { publishedComparisons } from "@/data/comparisons";
import { clampDescription } from "@/lib/seo";
import { SidebarShell } from "@/components/SidebarShell";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { BigDiv, Pill, SectionHead, FaqList, fmtDate } from "@/components/Editorial";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

export const revalidate = 86400;

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return interviewPreps.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const p = getPrepBySlug(params.slug);
  if (!p) return { title: "Interview guide not found" };
  const url = `${SITE_URL}/interview-prep/${p.slug}`;
  return {
    title: { absolute: p.metaTitle },
    description: clampDescription(p.metaDescription),
    keywords: p.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: p.metaTitle,
      description: clampDescription(p.metaDescription),
      siteName: "northstar",
      modifiedTime: p.updatedAt,
    },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: clampDescription(p.metaDescription) },
  };
}

// Turn a study-path step into a link the page can render. Steps that point at
// unpublished content resolve to null and drop out quietly; the sync script
// already rejects refs that do not exist at all.
function resolveStep(step: PrepStep): { href: string; label: string; kind: string } | null {
  if (step.kind === "case") {
    const c = getCaseStudyById(step.ref);
    return c ? { href: `/case-study/${getCaseStudySlug(c.id)}`, label: c.title, kind: `Case study · ${c.company}` } : null;
  }
  if (step.kind === "answer") {
    const a = getAnswerBySlug(step.ref);
    return a ? { href: `/answers/${a.slug}`, label: a.question, kind: "Concept" } : null;
  }
  const cmp = publishedComparisons().find((x) => x.slug === step.ref);
  return cmp ? { href: `/compare/${cmp.slug}`, label: cmp.title, kind: "Head-to-head" } : null;
}

export default function PrepPage({ params }: PageProps) {
  const p = getPrepBySlug(params.slug);
  if (!p) notFound();

  const url = `${SITE_URL}/interview-prep/${p.slug}`;
  const steps = p.studyPath
    .map((s) => ({ step: s, link: resolveStep(s) }))
    .filter((x): x is { step: PrepStep; link: NonNullable<ReturnType<typeof resolveStep>> } => x.link !== null);
  const others = publishedPreps().filter((x) => x.slug !== p.slug);
  const sameRegion = others.filter((x) => x.region === p.region);

  return (
    <SidebarShell activeNav="explore">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: p.title,
            description: p.summary,
            url,
            image: [`${url}/opengraph-image`],
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            datePublished: p.publishedAt ?? p.updatedAt,
            dateModified: p.updatedAt,
            author: { "@type": "Organization", name: "northstar", url: SITE_URL },
            publisher: { "@type": "Organization", name: "northstar", url: SITE_URL },
            articleSection: "PM interview prep",
            keywords: p.keywords.join(", "),
            about: { "@type": "Organization", name: p.company },
            inLanguage: "en",
            isAccessibleForFree: true,
            isPartOf: { "@type": "CollectionPage", name: "PM interview prep by company", url: `${SITE_URL}/interview-prep` },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "northstar", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "PM interview prep", item: `${SITE_URL}/interview-prep` },
              { "@type": "ListItem", position: 3, name: `${p.company} PM interview`, item: url },
            ],
          }),
        }}
      />
      {p.faqs && p.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: p.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            }),
          }}
        />
      )}

      <div className="site-inner read-page pb-16">
        <Breadcrumbs
          className="pt-6"
          items={[
            { label: "northstar", href: "/" },
            { label: "PM interview prep", href: "/interview-prep" },
            { label: p.company },
          ]}
        />
        <BigDiv>PM interview prep · {p.region === "India" ? "India" : "Global"}</BigDiv>

        <div className="story-grid">
          <article className="read-wrap">
            <div className="flex flex-wrap items-center gap-3">
              <Pill>{p.eyebrow}</Pill>
              <span className="progress">Updated {fmtDate(p.updatedAt)}</span>
            </div>

            <h1 className="t">{p.title}</h1>

            <div className="play">
              <div className="lab">The loop in brief</div>
              <p>{p.summary}</p>
            </div>

            <div className="answer-prose text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: p.bodyHtml }} />

            {steps.length > 0 && (
              <section className="mt-12">
                <SectionHead title={`Your ${p.company} study path`} count={steps.length} />
                <p className="shead-sub">
                  Read these in order. Each one gives you a real decision to reason about out loud, which is what the{" "}
                  {p.company} loop rewards.
                </p>
                <ol className="max-w-3xl" style={{ listStyle: "none", padding: 0 }}>
                  {steps.map(({ step, link }, i) => (
                    <li key={`${step.kind}-${step.ref}`} className="flex gap-4 py-4" style={{ borderTop: "1.5px solid var(--hair)" }}>
                      <span className="progress" style={{ minWidth: "2.5ch", fontVariantNumeric: "tabular-nums" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <div className="progress">{link.kind}</div>
                        <Link href={link.href} className="underline font-semibold">
                          {link.label}
                        </Link>
                        <p className="mt-1" style={{ color: "var(--text-secondary)" }}>
                          {step.why}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {p.faqs && p.faqs.length > 0 && <FaqList faqs={p.faqs} title={`${p.company} PM interview FAQs`} />}

            {p.sources.length > 0 && (
              <section className="mt-12 max-w-3xl">
                <SectionHead title="Sources" count={p.sources.length} />
                <p className="shead-sub">
                  Process details come from these public pages. Loops change by team, level and year, so confirm the
                  current format with your recruiter.
                </p>
                <ul className="answer-prose">
                  {p.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} rel="nofollow noopener" target="_blank" className="underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-12 flex flex-wrap gap-2.5">
              <Link href="/interview-prep" className="btn-primary">
                All company guides →
              </Link>
              <Link href="/answers/how-to-prepare-for-a-pm-interview" className="btn-ghost">
                How to prepare for any PM interview
              </Link>
            </div>
          </article>

          <aside className="rail">
            <div className="railcard">
              <div className="railhead">At a glance</div>
              <div className="statrow">
                <span className="sn">{p.rounds}</span>
                <span className="sl">Interviews, screen to final</span>
              </div>
              <div className="statrow">
                <span className="sn">{p.roles.join(", ")}</span>
                <span className="sl">Roles covered</span>
              </div>
              <div className="statrow">
                <span className="sn">{p.focus.join(", ")}</span>
                <span className="sl">What the loop leans on</span>
              </div>
            </div>
            {sameRegion.length > 0 && (
              <div className="railcard">
                <div className="railhead">{p.region === "India" ? "More Indian companies" : "More global companies"}</div>
                {sameRegion.map((x) => (
                  <Link key={x.slug} href={`/interview-prep/${x.slug}`} className="rellink">
                    {x.company} PM interview →
                  </Link>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
      <Footer />
    </SidebarShell>
  );
}
