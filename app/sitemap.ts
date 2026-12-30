import type { MetadataRoute } from "next";
import {
  publishedCaseStudies,
  getCaseStudyById,
  getCaseStudySlug,
  CASE_STUDIES_LAST_UPDATED,
} from "@/data/caseStudies";
import { publishedTopics } from "@/data/topics";
import { publishedComparisons } from "@/data/comparisons";
import { books, getBookSlug, BOOKS_LAST_UPDATED } from "@/data/books";
import { getAllAIDecodedArticles } from "@/lib/ai-decoded";
import { publishedDrills } from "@/data/drills";
import { publishedAnswers } from "@/data/answers";
import { publishedPreps, PREP_LAST_UPDATED } from "@/data/interviewPrep";
import { YC_STUDY } from "@/data/yc-study";
import { COMPARISONS_LAST_UPDATED } from "@/data/inventory-counts";
import { directories, liveOptions } from "@/data/directories";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

// Revalidate hourly (ISR) so scheduled (future-dated) content enters the
// sitemap on its publish date without a redeploy.
// 6h. Scheduled content normally goes live via /api/cron/revalidate just
// after UTC midnight, so this window is a fallback, not the mechanism.
// Kept at 6h rather than 24h so a missed cron run (or an unset
// CRON_SECRET) delays a publish by hours, not a full day.
// Now 24h (was 6h; notes above describe the old value). Each window
// re-renders the page on a serverless function, which counts against
// Vercel Active CPU, and /api/cron/revalidate already publishes scheduled
// content daily. A missed cron run now delays a publish by up to a day.
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  // Index-level pages reflect today (they aggregate dynamic content
  // so 'now' is honest). Detail pages use a per-dataset content-updated
  // date that we manually bump when the underlying content changes —
  // emitting today's date for static content on every build lies to
  // Google about how fresh the page actually is.
  const now = new Date();
  const booksUpdated = new Date(BOOKS_LAST_UPDATED);
  const casesUpdated = new Date(CASE_STUDIES_LAST_UPDATED);

  const routes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/india`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    // Section hubs. These are the crawl entry points for the topic,
    // comparison and book detail pages — before they existed, comparisons
    // had no internal link anywhere in the site's server-rendered HTML.
    // Original research. High priority: it's the only page on the site
    // carrying data that exists nowhere else, which is what gets cited.
    {
      url: `${SITE_URL}/reports/startup-website-audit-2026`,
      lastModified: new Date(YC_STUDY.ranAt),
      changeFrequency: "yearly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/answers`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/topics`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/interview-prep`,
      lastModified: new Date(PREP_LAST_UPDATED),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/compare`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/book`,
      lastModified: booksUpdated,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/checkit`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/simulate`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];


  for (const study of publishedCaseStudies(now)) {
    routes.push({
      url: `${SITE_URL}/case-study/${getCaseStudySlug(study.id)}`,
      // The study's own date (last rewrite, else publish) rather than one
      // corpus-wide date: when every URL claims the same lastmod, crawlers
      // learn to ignore the field, and a rewritten page never looks new.
      lastModified: study.updatedAt || study.publishedAt
        ? new Date((study.updatedAt || study.publishedAt) as string)
        : casesUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // Answers — question-shaped reference pages. lastModified comes from the
  // page's own updatedAt rather than today, so a reviewed date is honest.
  for (const answer of publishedAnswers(now)) {
    routes.push({
      url: `${SITE_URL}/answers/${answer.slug}`,
      lastModified: new Date(answer.updatedAt),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // Company-wise PM interview prep guides. lastModified is each guide's own
  // updatedAt, bumped when the guide is reviewed.
  for (const prep of publishedPreps(now)) {
    routes.push({
      url: `${SITE_URL}/interview-prep/${prep.slug}`,
      lastModified: new Date(prep.updatedAt),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // Topic hubs — category-level pages aggregating related case studies.
  for (const topic of publishedTopics(now)) {
    routes.push({
      url: `${SITE_URL}/topics/${topic.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  // Comparison pages — capture "X vs Y" search queries.
  // A comparison page 404s unless BOTH referenced case studies are live —
  // the page calls notFound() when getCaseStudyById (which gates on
  // publishedAt) returns undefined for either company. A comparison can be
  // published on its own date while one of its companies is still
  // future-dated, so mirror the page's gate here: otherwise the sitemap
  // advertises a URL that 404s (e.g. vine-vs-tiktok, whose Vine study is
  // scheduled months out), which erodes crawl trust.
  for (const cmp of publishedComparisons(now)) {
    if (!getCaseStudyById(cmp.companyA) || !getCaseStudyById(cmp.companyB)) {
      continue;
    }
    routes.push({
      url: `${SITE_URL}/compare/${cmp.slug}`,
      // Was `now`, so every comparison claimed to change on every build.
      lastModified: new Date(cmp.updatedAt ?? cmp.publishedAt ?? COMPARISONS_LAST_UPDATED),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  // Book detail pages — full 7-paragraph review + Amazon affiliate link per book.
  for (const book of books) {
    routes.push({
      url: `${SITE_URL}/book/${getBookSlug(book)}`,
      lastModified: booksUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  // AI Decoded — index + per-article. Higher priority than evergreen
  // content because the section is time-sensitive; we want Google to
  // re-crawl it more often.
  routes.push({
    url: `${SITE_URL}/ai-decoded`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  });
  for (const article of getAllAIDecodedArticles()) {
    routes.push({
      url: `${SITE_URL}/ai-decoded/${article.frontmatter.slug}`,
      lastModified: new Date(
        article.frontmatter.updatedAt ?? article.frontmatter.publishedAt
      ),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  // SimulateIt drills — only those whose publishedAt has passed.
  // Future-dated drills are intentionally excluded so crawlers never
  // see them before the launch moment, matching the on-site behavior.
  for (const drill of publishedDrills(now)) {
    routes.push({
      url: `${SITE_URL}/simulate/${drill.slug}`,
      lastModified: new Date(drill.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  // Directories: hub, each directory, every entry, and filter pages with
  // enough entries to stand alone.
  routes.push({ url: `${SITE_URL}/directories`, lastModified: now, changeFrequency: "weekly", priority: 0.8 });
  for (const d of directories) {
    const updated = new Date(d.updatedAt);
    routes.push({ url: `${SITE_URL}/directories/${d.slug}`, lastModified: updated, changeFrequency: "weekly", priority: 0.8 });
    for (const e of d.entries) {
      routes.push({ url: `${SITE_URL}/directories/${d.slug}/${e.slug}`, lastModified: new Date(e.checkedOn), changeFrequency: "monthly", priority: 0.6 });
    }
    for (const f of d.facets) {
      for (const { option } of liveOptions(d, f)) {
        routes.push({ url: `${SITE_URL}/directories/${d.slug}/${f.key}/${option.slug}`, lastModified: updated, changeFrequency: "weekly", priority: 0.6 });
      }
    }
  }

  return routes;
}
