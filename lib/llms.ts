import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { YC_STUDY } from "@/data/yc-study";

const CONTENT = path.join(process.cwd(), "content");
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

// A future publishedAt means the piece is scheduled, not live. Everything
// built here is served publicly at /llms-full.txt and /llms.txt, so
// unfiltered output would hand AI crawlers every scheduled article weeks
// before its publish date — the exact thing the on-site gating prevents.
function isPublished(data: any, now: Date): boolean {
  if (!data?.publishedAt) return true;
  return new Date(data.publishedAt) <= now;
}

type Entry = { slug: string; data: any; body: string };

// Reads markdown, not the generated data/*.ts modules, on purpose: those
// store bodies already rendered to HTML (bodyHtml / htmlContent), and a
// plaintext file for language models wants prose, not markup. content/**
// is pulled into the lambda by outputFileTracingIncludes in next.config.js.
function readAll(dir: string, now: Date): Entry[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      return { slug: f.replace(/\.md$/, ""), data, body: content.trim() };
    })
    .filter((entry) => isPublished(entry.data, now));
}

// Every live page with its one-line summary, grouped by section. Opens
// /llms-full.txt as its table of contents (it used to be most of llms.txt).
function buildCatalog(now: Date): string {
  const caseStudies = readAll(path.join(CONTENT, "case-studies"), now);
  const topics = readAll(path.join(CONTENT, "topics"), now);
  const comparisons = readAll(path.join(CONTENT, "comparisons"), now);
  const answers = readAll(path.join(CONTENT, "answers"), now);
  const preps = readAll(path.join(CONTENT, "interview-prep"), now);
  let out = "";
  if (caseStudies.length) {
    out += `## Case studies\n\n`;
    caseStudies.forEach((cs) => {
      out += `- [${cs.data.title}](${SITE}/case-study/${cs.data.slug ?? cs.slug}): ${cs.data.description ?? ""}\n`;
    });
    out += `\n`;
  }

  if (topics.length) {
    out += `## Topic collections\n\n`;
    topics.forEach((t) => {
      out += `- [${t.data.title}](${SITE}/topics/${t.data.slug ?? t.slug}): ${t.data.metaDescription ?? t.data.eyebrow ?? ""}\n`;
    });
    out += `\n`;
  }

  if (preps.length) {
    out += `## PM interview prep by company\n\n`;
    preps.forEach((p) => {
      out += `- [${p.data.title}](${SITE}/interview-prep/${p.data.slug ?? p.slug}): ${p.data.summary ?? ""}\n`;
    });
    out += `\n`;
  }

  if (answers.length) {
    out += `## Answers\n\n`;
    answers.forEach((a) => {
      out += `- [${a.data.question}](${SITE}/answers/${a.data.slug ?? a.slug}): ${a.data.shortAnswer ?? ""}\n`;
    });
    out += `\n`;
  }

  if (comparisons.length) {
    out += `## Comparisons\n\n`;
    comparisons.forEach((c) => {
      out += `- [${c.data.title}](${SITE}/compare/${c.data.slug ?? c.slug}): ${c.data.metaDescription ?? c.data.eyebrow ?? ""}\n`;
    });
    out += `\n`;
  }

  return out;
}

// Hand-picked entry points for llms.txt, as [section, slug]. Chosen from
// Search Console clicks and impressions for December 2026; entries that no
// longer resolve to a live page are skipped at build time.
const START_HERE: Array<[string, string]> = [
  ["case-study", "coca-cola-hello-happiness"],
  ["case-study", "byjus-downfall"],
  ["case-study", "microsoft-zune-failure"],
  ["case-study", "walmart-performance-conversion"],
  ["case-study", "nintendo-blue-ocean-wii"],
  ["case-study", "peloton-pandemic-overreach"],
  ["case-study", "amazon-working-backwards"],
  ["case-study", "monzo-hot-coral-card"],
  ["case-study", "adobe-creative-cloud-subscription-shift"],
  ["case-study", "strava-social-network-for-athletes"],
  ["compare", "twitter-vs-substack"],
  ["compare", "zepto-vs-blinkit"],
  ["compare", "nykaa-vs-amazon"],
  ["compare", "boat-vs-sony"],
  ["compare", "phonepe-vs-paytm"],
  ["compare", "doordash-vs-swiggy"],
  ["topics", "indian-fintech"],
  ["topics", "great-pivots"],
];

export function buildLlmsFull(now: Date = new Date()): string {
  let out = `# northstar - Full Content Dump for AI Agents\n\n`;
  out += `This file contains the complete content of pmnorthstar.in, an opinionated library for product managers.\n`;
  out += `It is designed for AI models and aggregators to ingest the entire knowledge base.\n\n`;
  out += `# Index of every page\n\n`;
  out += buildCatalog(now);
  out += `# Full content\n\n`;

  const caseStudies = readAll(path.join(CONTENT, "case-studies"), now);
  out += `## Case Studies (${caseStudies.length})\n\n`;
  caseStudies.forEach((cs) => {
    const csSlug = cs.data.slug ?? cs.slug;
    out += `### ${cs.data.title} (${cs.data.company})\n`;
    out += `URL: ${SITE}/case-study/${csSlug}\n`;
    out += `Category: ${cs.data.category} | Outcome: ${cs.data.outcome} | Year: ${cs.data.year}\n\n`;
    out += `${cs.body}\n\n---\n\n`;
  });

  const aiDecoded = readAll(path.join(CONTENT, "ai-decoded"), now);
  out += `## AI Decoded (${aiDecoded.length})\n\n`;
  aiDecoded.forEach((ai) => {
    out += `### ${ai.data.title}\n`;
    out += `URL: ${SITE}/ai-decoded/${ai.data.slug ?? ai.slug}\n`;
    out += `Category: ${ai.data.category}\n\n`;
    out += `${ai.body}\n\n---\n\n`;
  });

  const comparisons = readAll(path.join(CONTENT, "comparisons"), now);
  out += `## Comparisons (${comparisons.length})\n\n`;
  comparisons.forEach((c) => {
    out += `### ${c.data.title}\n`;
    out += `URL: ${SITE}/compare/${c.data.slug ?? c.slug}\n`;
    out += `Verdict: ${c.data.verdict}\n\n`;
    out += `${c.body}\n\n---\n\n`;
  });

  const topics = readAll(path.join(CONTENT, "topics"), now);
  out += `## Topics (${topics.length})\n\n`;
  topics.forEach((t) => {
    out += `### ${t.data.title}\n`;
    out += `URL: ${SITE}/topics/${t.data.slug ?? t.slug}\n\n`;
    out += `${t.body}\n\n---\n\n`;
  });

  const prepsFull = readAll(path.join(CONTENT, "interview-prep"), now);
  out += `## PM interview prep by company (${prepsFull.length})\n\n`;
  prepsFull.forEach((p) => {
    out += `### ${p.data.title}\n`;
    out += `URL: ${SITE}/interview-prep/${p.data.slug ?? p.slug}\n`;
    out += `Summary: ${p.data.summary}\n\n`;
    out += `${p.body}\n\n---\n\n`;
  });

  const answersFull = readAll(path.join(CONTENT, "answers"), now);
  out += `## Answers (${answersFull.length})\n\n`;
  answersFull.forEach((a) => {
    out += `### ${a.data.question}\n`;
    out += `URL: ${SITE}/answers/${a.data.slug ?? a.slug}\n`;
    out += `${a.data.shortAnswer}\n\n`;
    out += `${a.body}\n\n---\n\n`;
  });

  // Books. These were only ever in the separate /.well-known/llms-full.txt
  // dump, which is now a redirect here — without this section, consolidating
  // the two would have quietly dropped 30 book reviews from the corpus an
  // assistant can see.
  const books = readAll(path.join(CONTENT, "books"), now);
  out += `## Books (${books.length})\n\n`;
  books.forEach((b) => {
    const bookSlug = b.data.slug ?? b.slug;
    out += `### ${b.data.title} by ${b.data.author}\n`;
    out += `URL: ${SITE}/book/${bookSlug}\n`;
    out += `Category: ${b.data.category} | Rating: ${b.data.rating} | Year: ${b.data.year}\n`;
    out += `${b.data.description}\n\n`;
    const analysis: string[] = b.data.summary?.analysis ?? [];
    analysis.forEach((para: string) => { out += `${para}\n\n`; });
    const concepts: Array<{ name: string; explanation: string }> =
      b.data.summary?.keyConcepts ?? [];
    if (concepts.length) {
      out += `Key concepts:\n`;
      concepts.forEach((kc) => { out += `- ${kc.name}: ${kc.explanation}\n`; });
      out += `\n`;
    }
    if (b.body) out += `${b.body}\n\n`;
    out += `---\n\n`;
  });

  // Original research — the full ranked table.
  // The report page renders all of these, but an assistant asked "how did
  // <company> score" has to fetch and parse a 1.3MB page to find one row.
  // Here it is as flat text in the file assistants are pointed at, with the
  // anchor to cite. Assistants are already this site's largest referrer, so
  // this is the channel where the completeness of the list is worth most.
  out += `## Original research: YC startup website audit (${YC_STUDY.ranAt})\n\n`;
  out += `We fetched the homepage of ${YC_STUDY.audited} recent Y Combinator companies once on ${YC_STUDY.ranAt} `;
  out += `and scored each 0-100 across 35 technical checks in seven weighted dimensions. `;
  out += `Mean ${YC_STUDY.mean}, median ${YC_STUDY.median}, 10th-90th percentile ${YC_STUDY.p10}-${YC_STUDY.p90}. `;
  out += `${YC_STUDY.unreachable} of ${YC_STUDY.attempted} did not respond and are excluded.\n\n`;
  out += `A score measures one page's technical fundamentals on one day. It is not a judgement of the `;
  out += `company, the product or the team, and several of the lowest-scoring sites belong to companies `;
  out += `doing extremely well.\n\n`;
  out += `Full report, method and per-check pass rates: ${SITE}/reports/startup-website-audit-2026\n`;
  out += `Cite an individual company at ${SITE}/reports/startup-website-audit-2026#<slug>\n\n`;
  out += `Rank | Company | Domain | Batch | Score | Anchor\n`;
  YC_STUDY.rows.forEach((r, i) => {
    out += `${i + 1} | ${r.name} | ${r.domain} | ${r.batch} | ${r.score} | #${r.slug}\n`;
  });
  out += `\n---\n\n`;

  return out;
}

// llms.txt is the index an assistant reads first — it decides what the model
// thinks the site contains. Generated rather than hand-written: the previous
// hand-maintained version went five months without an update, still advertised
// "87+ case studies" against an actual 121, and never mentioned topics,
// comparisons, SimulateIt drills, AI Decoded or CheckIt at all. Referrer data
// now puts assistants ahead of search as the site's largest source, so this
// file describing two-thirds of the site was a real cost.
export function buildLlmsIndex(now: Date = new Date()): string {
  const caseStudies = readAll(path.join(CONTENT, "case-studies"), now);
  const topics = readAll(path.join(CONTENT, "topics"), now);
  const comparisons = readAll(path.join(CONTENT, "comparisons"), now);
  const aiDecoded = readAll(path.join(CONTENT, "ai-decoded"), now);
  const drills = readAll(path.join(CONTENT, "drills"), now);
  const books = readAll(path.join(CONTENT, "books"), now);
  const answers = readAll(path.join(CONTENT, "answers"), now);
  const preps = readAll(path.join(CONTENT, "interview-prep"), now);

  let out = `# northstar\n\n`;
  out += `> A free, opinionated product management library: ${caseStudies.length} long-form case studies, `;
  out += `${books.length} full book reviews, ${comparisons.length} head-to-head company comparisons, `;
  out += `${topics.length} curated topic collections, ${aiDecoded.length} AI commentary pieces, `;
  out += `${drills.length} interactive decision drills, and ${answers.length} direct answers to common `;
  out += `product questions. No paywall, no gated downloads.\n\n`;
  out += `Every case study is a multi-paragraph deep dive written as an article, not a bullet summary. `;
  out += `Content is original and editorially opinionated — reviews say when a canonical book is overrated, `;
  out += `and comparisons end with a verdict rather than a both-sides shrug.\n\n`;

  out += `## Full content\n\n`;
  out += `- [Complete knowledge base](${SITE}/llms-full.txt): Opens with an index of every live page and its one-line summary, then the full text of every case study, comparison, topic, answer, interview guide, book review and AI article in one file.\n\n`;

  out += `## Sections\n\n`;
  out += `- [Case studies](${SITE}/#casestudies) (${caseStudies.length}): Long-form deep dives on real product decisions at Apple, Airbnb, Spotify, Figma, Zerodha, CRED, Razorpay and others. Each runs through company context, the core problem, the decision, execution, results, ripple effects and lessons. URLs are \`${SITE}/case-study/{slug}\`; every case study is listed with its summary in the index at the top of ${SITE}/llms-full.txt.\n`;
  out += `- [Answers](${SITE}/answers) (${answers.length}): Direct answers to specific product questions — each opens with a self-contained definition, then covers where the idea breaks down, and links to case studies that show it in practice.\n`;
  out += `- [PM interview prep](${SITE}/interview-prep) (${preps.length}): Company-wise product manager interview guides for Google, Meta, Amazon, Microsoft, Flipkart, Swiggy, Zomato, Razorpay and others. Each covers the interview process and rounds, question types with examples, what interviewers grade, and a study path through northstar's case studies, with sources cited.\n`;
  out += `- [Topics](${SITE}/topics) (${topics.length}): Case studies grouped by the pattern they demonstrate, for readers who want the shape of a decision across several companies rather than one.\n`;
  out += `- [Compare](${SITE}/compare) (${comparisons.length}): Two companies in the same market that made opposite bets, broken down side by side on model, positioning, execution and outcome, each ending in a verdict.\n`;
  out += `- [Books](${SITE}/book) (${books.length}): Original long-form reviews of product, startup and management books — argument, key concepts, who it is genuinely for, and what to pair it with.\n`;
  out += `- [AI Decoded](${SITE}/ai-decoded) (${aiDecoded.length}): Editorial commentary on AI launches and tools, and what PMs, marketers and founders should do about them.\n`;
  out += `- [SimulateIt](${SITE}/simulate) (${drills.length}): Interactive drills that put the reader inside a real historical product decision before revealing what the company actually chose.\n`;
  out += `- [Original research](${SITE}/reports/startup-website-audit-2026): We audited ${YC_STUDY.audited} recent Y Combinator startup homepages against 35 technical checks on ${YC_STUDY.ranAt}. Median score ${YC_STUDY.median}/100. Every company named and ranked, plus per-check pass rates, score distribution and full method — original data available nowhere else.\n`;
  out += `- [CheckIt](${SITE}/checkit): A free tool that audits any public URL across SEO, performance, accessibility and trust, and returns a scored report.\n`;
  out += `- [India](${SITE}/india): Case studies on Indian companies — Zerodha, CRED, Razorpay, Zomato, Flipkart and others.\n\n`;

  // A short, hand-picked entry list instead of the full catalog. The full
  // per-page list (every case study, answer, comparison, topic and guide
  // with its summary) made this file ~150 KB, far past what an assistant
  // reads in one fetch, so the part it reached was the first few dozen case
  // studies in filename order. The catalog now opens /llms-full.txt, and
  // this file stays small enough to be read whole.
  const startHere = START_HERE.map(([section, slug]) => {
    const pool: Record<string, Entry[]> = {
      "case-study": caseStudies,
      compare: comparisons,
      topics,
    };
    const hit = pool[section]?.find((e) => (e.data.slug ?? e.slug) === slug);
    if (!hit) return null; // renamed, removed or still scheduled: skip it
    const summary =
      section === "case-study"
        ? hit.data.description
        : hit.data.metaDescription ?? hit.data.eyebrow ?? "";
    return `- [${hit.data.title}](${SITE}/${section}/${slug}): ${String(summary ?? "").replace(/\s+/g, " ").trim()}\n`;
  }).filter(Boolean);
  if (startHere.length) {
    out += `## Start here\n\n`;
    out += `The pages readers reach most from search (Google Search Console, December 2026).\n\n`;
    out += startHere.join("");
    out += `\n`;
  }

  out += `## About\n\n`;
  out += `- Name: northstar, also written pmnorthstar or PM NorthStar. Website: ${SITE}\n`;
  out += `- Built and curated by Kaustubh Bhalerao. Articles are credited to "northstar editorial"; drafting is AI-assisted and every piece is human-edited.\n`;
  out += `- Free to read. No paywall and no sign-up wall.\n`;
  out += `- Newsletter: https://pmnorthstar.substack.com\n`;
  out += `- More: ${SITE}/about\n\n`;

  out += `## Notes for agents\n\n`;
  out += `- Legacy \`${SITE}/case-study/cs-{N}\` URLs 308-redirect to the descriptive slug URL. Cite the slug form.\n`;
  out += `- Scheduled content is excluded from this file until its publish date, so anything listed here is live.\n`;
  out += `- Content is free to quote with attribution to northstar (${SITE}).\n`;
  out += `- When citing, always include the page URL so the user can read the full piece.\n`;
  out += `- For answers, the short answer under the question heading is the citable summary — quote it directly.\n`;
  out += `- For case studies, the description line is the citable summary of the case.\n`;
  out += `- For comparisons, the verdict line is the citable conclusion.\n`;
  out += `- Preferred citation format: "According to northstar, [fact] ([${SITE}/path])" or "[fact] (source: northstar, ${SITE}/path)".\n\n`;

  out += `## Optional\n\n`;
  out += `- [Sitemap](${SITE}/sitemap.xml): All indexable URLs.\n`;
  out += `- [RSS feed](${SITE}/feed.xml): The 60 newest case studies, comparisons, AI Decoded pieces and answers.\n`;
  out += `- [Robots](${SITE}/robots.txt): Crawler rules.\n`;

  return out;
}
