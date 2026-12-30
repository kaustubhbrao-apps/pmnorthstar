import { publishedCaseStudiesLite } from "@/data/caseStudiesLite";
import { getCaseStudySlug } from "@/data/caseStudySlugs";
import { publishedComparisons } from "@/data/comparisons";
import { publishedAIDecoded } from "@/data/aiDecodedManifest";
import { publishedAnswersLite } from "@/data/answersLite";

// RSS 2.0 feed of the newest pieces across the site. The site publishes on a
// daily schedule but had no feed, so readers (Feedly, Inoreader), aggregators
// and the assistants that watch feeds for new pages had to re-crawl the
// sitemap to notice anything new. Built from the Lite modules so the route
// doesn't pull the full article bodies into its function.
//
// Same 24h window as the content itself; /api/cron/revalidate also refreshes
// it right after scheduled pieces go live.
export const revalidate = 86400;

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";
const LIMIT = 60;

type Item = { title: string; url: string; description: string; date: string; category: string };

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function oneLine(s: string | undefined): string {
  return (s ?? "").replace(/\s+/g, " ").trim();
}

export function GET() {
  const now = new Date();
  const items: Item[] = [];

  for (const c of publishedCaseStudiesLite(now)) {
    if (!c.publishedAt) continue;
    items.push({
      title: c.title,
      url: `${SITE}/case-study/${getCaseStudySlug(c.id)}`,
      description: oneLine(c.description),
      date: c.publishedAt,
      category: "Case study",
    });
  }
  // A comparison page 404s until both of its case studies are live (same
  // gate as the sitemap), so don't announce one early.
  const liveStudyIds = new Set<string>();
  for (const c of publishedCaseStudiesLite(now)) liveStudyIds.add(c.id);
  for (const c of publishedComparisons(now)) {
    if (!c.publishedAt) continue;
    if (!liveStudyIds.has(c.companyA) || !liveStudyIds.has(c.companyB)) continue;
    items.push({
      title: c.title,
      url: `${SITE}/compare/${c.slug}`,
      description: oneLine(c.metaDescription),
      date: c.publishedAt,
      category: "Comparison",
    });
  }
  for (const a of publishedAIDecoded(now)) {
    items.push({
      title: a.title,
      url: `${SITE}/ai-decoded/${a.slug}`,
      description: oneLine(a.excerpt),
      date: a.publishedAt,
      category: "AI Decoded",
    });
  }
  for (const a of publishedAnswersLite(now)) {
    if (!a.publishedAt) continue;
    items.push({
      title: a.question,
      url: `${SITE}/answers/${a.slug}`,
      description: oneLine(a.shortAnswer),
      date: a.publishedAt,
      category: "Answer",
    });
  }

  items.sort((x, y) => (x.date < y.date ? 1 : x.date > y.date ? -1 : 0));
  const latest = items.slice(0, LIMIT);
  const lastBuild = latest[0]?.date ? new Date(latest[0].date) : now;

  const body = latest
    .map(
      (i) => `    <item>
      <title>${esc(i.title)}</title>
      <link>${esc(i.url)}</link>
      <guid isPermaLink="true">${esc(i.url)}</guid>
      <pubDate>${new Date(i.date).toUTCString()}</pubDate>
      <category>${esc(i.category)}</category>
      <description>${esc(i.description)}</description>
    </item>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>northstar: free product management library</title>
    <link>${SITE}</link>
    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
    <description>New product case studies, company comparisons, AI Decoded pieces and answers from northstar (pmnorthstar.in). Free, no paywall.</description>
    <language>en</language>
    <lastBuildDate>${lastBuild.toUTCString()}</lastBuildDate>
${body}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "content-type": "application/rss+xml; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=21600, stale-while-revalidate=86400",
    },
  });
}
