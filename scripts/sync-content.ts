// Sync markdown content → data/*.ts files.
//
// Run via: npx tsx scripts/sync-content.ts
//
// Reads every file in content/{topics,answers,comparisons,books,case-studies,interview-prep}/
// and regenerates the corresponding data/*.ts file. The data files are
// auto-generated artifacts — markdown is the source of truth.
//
// Safe to re-run: deterministic output, full file regeneration.

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

// Match the runtime renderer's options exactly — this now produces the HTML
// that ships, so any drift here changes published pages.
marked.setOptions({ gfm: true, breaks: false });

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");
const DATA = path.join(ROOT, "data");

// Global registry to track counts across sync functions
const INVENTORY = {
  topics: 0,
  comparisons: 0,
  books: 0,
  caseStudies: 0,
  aiDecoded: 0,
  drills: 0,
  playlists: 0,
  answers: 0,
  indiaCaseStudies: 0,
  caseStudiesLastUpdated: "",
  comparisonsLastUpdated: "",
};

// Newest publishedAt that is already live, as a plain YYYY-MM-DD. Entries with
// no publishedAt are legacy always-live pieces and carry no date to derive
// from. Feeds the *_LAST_UPDATED constants, which stand in as datePublished /
// dateModified for those legacy entries.
function newestLiveDate(
  entries: Array<{ data: any }>,
  now: Date
): string {
  const dates = entries
    .map((e) => e.data.publishedAt as string | undefined)
    .filter((d): d is string => !!d && new Date(d) <= now)
    .map((d) => String(d).slice(0, 10))
    .sort();
  return dates.length ? dates[dates.length - 1] : new Date().toISOString().slice(0, 10);
}

function readAll(dir: string): Array<{ slug: string; data: any; body: string }> {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      return { slug: f.replace(/\.md$/, ""), data, body: content.trim() };
    });
}

// TypeScript-safe string literal — JSON.stringify handles all edge cases
// (quotes, newlines, unicode) and produces valid TS string literals.
const ts = (s: any): string =>
  s === undefined || s === null ? "null" : JSON.stringify(s);

const tsArr = (arr: any[] | undefined, indent = 2): string => {
  if (!arr || arr.length === 0) return "[]";
  const pad = " ".repeat(indent);
  return "[\n" + arr.map((x) => pad + ts(x)).join(",\n") + "\n" + " ".repeat(indent - 2) + "]";
};

const tsObjArr = (
  arr: Record<string, any>[] | undefined,
  indent = 2
): string => {
  if (!arr || arr.length === 0) return "[]";
  const pad = " ".repeat(indent);
  return (
    "[\n" +
    arr
      .map((obj) => {
        const inner = Object.entries(obj)
          .map(([k, v]) => `${pad}  ${k}: ${ts(v)}`)
          .join(",\n");
        return `${pad}{\n${inner}\n${pad}}`;
      })
      .join(",\n") +
    "\n" +
    " ".repeat(indent - 2) +
    "]"
  );
};

const HEADER = `// ⚠️  AUTO-GENERATED — DO NOT EDIT BY HAND.
// Source of truth is content/. Run \`npx tsx scripts/sync-content.ts\`
// to regenerate after editing markdown files.
`;

// ─── TOPICS ─────────────────────────────────────────────────────────────
function syncTopics() {
  const entries = readAll(path.join(CONTENT, "topics"));
  const now = new Date();
  INVENTORY.topics = entries.filter((e) => !e.data.publishedAt || new Date(e.data.publishedAt) <= now).length;

  const body = entries
    .map((e) => {
      const d = e.data;
      const fields: string[] = [];
      fields.push(`    slug: ${ts(d.slug)}`);
      fields.push(`    title: ${ts(d.title)}`);
      fields.push(`    eyebrow: ${ts(d.eyebrow)}`);
      fields.push(`    intro: ${ts(e.body)}`);
      fields.push(`    metaTitle: ${ts(d.metaTitle)}`);
      fields.push(`    metaDescription: ${ts(d.metaDescription)}`);
      fields.push(`    keywords: ${tsArr(d.keywords, 6)}`);
      fields.push(`    accentColor: ${ts(d.accentColor)}`);
      fields.push(`    caseStudyIds: ${tsArr(d.caseStudyIds, 6)}`);
      if (d.publishedAt) fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      if (d.faqs) {
        fields.push(`    faqs: ${tsObjArr(d.faqs, 6)}`);
      }
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const out = `${HEADER}
export interface TopicFAQ {
  question: string;
  answer: string;
}

export interface Topic {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  accentColor: string;
  caseStudyIds: string[];
  // ISO date. Optional: a topic with no publishedAt is always live
  // (legacy entries predate scheduling). A future date keeps the topic
  // hidden until then in production. Dev sees everything.
  publishedAt?: string;
  faqs?: TopicFAQ[];
}

export const topics: Topic[] = [
${body},
];

export const isTopicPublished = (t: Topic, now: Date = new Date()): boolean =>
  !t.publishedAt || new Date(t.publishedAt) <= now;

export const publishedTopics = (now: Date = new Date()): Topic[] =>
  topics.filter((t) => isTopicPublished(t, now));

export const getTopicBySlug = (slug: string): Topic | undefined => {
  const t = topics.find((x) => x.slug === slug);
  return t && isTopicPublished(t) ? t : undefined;
};
`;
  fs.writeFileSync(path.join(DATA, "topics.ts"), out, "utf8");
  console.log(`✓ data/topics.ts (${entries.length} entries)`);
}

// ─── ANSWERS ────────────────────────────────────────────────────────────
// Question-shaped reference pages. Unlike case studies, which answer "what
// happened at company X", these answer the literal question someone types
// into a search box or an assistant. The shape is deliberate: shortAnswer is
// a self-contained 40-60 word definition that can be lifted verbatim as a
// citation, and everything below it is the depth a human wants after that.
//
// Body markdown is rendered to HTML here rather than at runtime — same
// approach as AI Decoded — so the route stays a pure server component.
function syncAnswers() {
  const entries = readAll(path.join(CONTENT, "answers"));
  const now = new Date();
  INVENTORY.answers = entries.filter((e) => !e.data.publishedAt || new Date(e.data.publishedAt) <= now).length;

  const body = entries
    .map((e) => {
      const d = e.data;
      const html = marked.parse(e.body, { async: false }) as string;
      const fields: string[] = [];
      fields.push(`    slug: ${ts(d.slug)}`);
      fields.push(`    question: ${ts(d.question)}`);
      fields.push(`    shortAnswer: ${ts(d.shortAnswer)}`);
      fields.push(`    bodyHtml: ${ts(html)}`);
      fields.push(`    category: ${ts(d.category)}`);
      fields.push(`    metaTitle: ${ts(d.metaTitle)}`);
      fields.push(`    metaDescription: ${ts(d.metaDescription)}`);
      fields.push(`    keywords: ${tsArr(d.keywords, 6)}`);
      fields.push(`    accentColor: ${ts(d.accentColor)}`);
      fields.push(`    relatedCaseStudyIds: ${tsArr(d.relatedCaseStudyIds, 6)}`);
      fields.push(`    updatedAt: ${ts(d.updatedAt)}`);
      if (d.publishedAt) fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      if (d.faqs) fields.push(`    faqs: ${tsObjArr(d.faqs, 6)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const out = `${HEADER}
export interface AnswerFAQ {
  question: string;
  answer: string;
}

export interface Answer {
  slug: string;
  // The literal question, phrased the way a person asks it.
  question: string;
  // 40-60 words, self-contained. This is the unit that gets quoted, so it
  // must make sense with zero surrounding context.
  shortAnswer: string;
  // Pre-rendered at sync time from the markdown body.
  bodyHtml: string;
  category: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  accentColor: string;
  // Case studies that demonstrate the concept in practice. Every answer
  // links out to at least two, which is how these pages pass authority
  // down into the corpus.
  relatedCaseStudyIds: string[];
  updatedAt: string;
  // ISO date. No publishedAt = always live; a future date hides it in
  // production until then.
  publishedAt?: string;
  faqs?: AnswerFAQ[];
}

export const answers: Answer[] = [
${body},
];

export const isAnswerPublished = (a: Answer, now: Date = new Date()): boolean =>
  !a.publishedAt || new Date(a.publishedAt) <= now;

export const publishedAnswers = (now: Date = new Date()): Answer[] =>
  answers.filter((a) => isAnswerPublished(a, now));

export const getAnswerBySlug = (slug: string): Answer | undefined => {
  const a = answers.find((x) => x.slug === slug);
  return a && isAnswerPublished(a) ? a : undefined;
};

export const answerCategories = (now: Date = new Date()): string[] =>
  Array.from(new Set(publishedAnswers(now).map((a) => a.category))).sort();
`;
  fs.writeFileSync(path.join(DATA, "answers.ts"), out, "utf8");
  console.log(`\u2713 data/answers.ts (${entries.length} entries)`);

  // Lite twin, same reason as caseStudiesLite: the homepage is a client
  // component, so importing answers.ts there would ship 40 pre-rendered
  // bodyHtml blobs (~200KB) to every visitor to render a row of cards
  // that only needs the question and one line of answer.
  const liteBody = entries
    .map((e) => {
      const d = e.data;
      const fields: string[] = [];
      fields.push(`    slug: ${ts(d.slug)}`);
      fields.push(`    question: ${ts(d.question)}`);
      fields.push(`    shortAnswer: ${ts(d.shortAnswer)}`);
      fields.push(`    category: ${ts(d.category)}`);
      fields.push(`    accentColor: ${ts(d.accentColor)}`);
      if (d.publishedAt) fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const liteOut = `${HEADER}
export interface AnswerLite {
  slug: string;
  question: string;
  shortAnswer: string;
  category: string;
  accentColor: string;
  publishedAt?: string;
}

export const answersLite: AnswerLite[] = [
${liteBody},
];

export const publishedAnswersLite = (now: Date = new Date()): AnswerLite[] =>
  answersLite.filter((a) => !a.publishedAt || new Date(a.publishedAt) <= now);
`;
  fs.writeFileSync(path.join(DATA, "answersLite.ts"), liteOut, "utf8");
  console.log(`\u2713 data/answersLite.ts (${entries.length} entries)`);
}

// ─── COMPARISONS ────────────────────────────────────────────────────────
function syncComparisons() {
  const entries = readAll(path.join(CONTENT, "comparisons"));
  const now = new Date();
  INVENTORY.comparisons = entries.filter((e) => !e.data.publishedAt || new Date(e.data.publishedAt) <= now).length;
  INVENTORY.comparisonsLastUpdated = newestLiveDate(entries, now);

  const body = entries
    .map((e) => {
      const d = e.data;
      const fields: string[] = [];
      fields.push(`    slug: ${ts(d.slug)}`);
      fields.push(`    companyA: ${ts(d.companyA)}`);
      fields.push(`    companyB: ${ts(d.companyB)}`);
      fields.push(`    title: ${ts(d.title)}`);
      fields.push(`    eyebrow: ${ts(d.eyebrow)}`);
      fields.push(`    intro: ${ts(e.body)}`);
      fields.push(`    verdict: ${ts(d.verdict)}`);
      fields.push(`    metaTitle: ${ts(d.metaTitle)}`);
      fields.push(`    metaDescription: ${ts(d.metaDescription)}`);
      fields.push(`    keywords: ${tsArr(d.keywords, 6)}`);
      fields.push(`    accentColor: ${ts(d.accentColor)}`);
      fields.push(`    rows: ${tsObjArr(d.rows, 6)}`);
      if (d.publishedAt) fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      // Optional. The date of the last real rewrite, when one happened after
      // publishing. Feeds dateModified, the visible "Updated" line and the
      // sitemap, so the date a crawler sees is the date the page changed.
      if (d.updatedAt) fields.push(`    updatedAt: ${ts(d.updatedAt)}`);
      if (d.faqs) fields.push(`    faqs: ${tsObjArr(d.faqs, 6)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const out = `${HEADER}
export interface ComparisonFAQ {
  question: string;
  answer: string;
}

export interface Comparison {
  slug: string;
  companyA: string;
  companyB: string;
  title: string;
  eyebrow: string;
  intro: string;
  verdict: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  accentColor: string;
  rows: Array<{ label: string; a: string; b: string }>;
  // ISO date. Optional: no publishedAt = always live. A future date
  // hides the comparison until then in production (dev sees all).
  publishedAt?: string;
  // ISO date of the last substantive rewrite after publishing, if any.
  updatedAt?: string;
  faqs?: ComparisonFAQ[];
}

export const comparisons: Comparison[] = [
${body},
];

export const isComparisonPublished = (c: Comparison, now: Date = new Date()): boolean =>
  !c.publishedAt || new Date(c.publishedAt) <= now;

export const publishedComparisons = (now: Date = new Date()): Comparison[] =>
  comparisons.filter((c) => isComparisonPublished(c, now));

export const getComparisonBySlug = (slug: string): Comparison | undefined => {
  const c = comparisons.find((x) => x.slug === slug);
  return c && isComparisonPublished(c) ? c : undefined;
};
`;
  fs.writeFileSync(path.join(DATA, "comparisons.ts"), out, "utf8");
  console.log(`✓ data/comparisons.ts (${entries.length} entries)`);
}

// ─── BOOKS ──────────────────────────────────────────────────────────────
function syncBooks() {
  const entries = readAll(path.join(CONTENT, "books"));
  INVENTORY.books = entries.length;

  // Preserve original ordering (pm-1 → pm-10 → st-1 → st-10 → mg-1 → mg-10)
  // by sorting on the id field rather than alphabetical slug.
  entries.sort((a, b) => {
    const order = ["pm", "st", "mg"];
    const ax = order.indexOf((a.data.id as string).split("-")[0]);
    const bx = order.indexOf((b.data.id as string).split("-")[0]);
    if (ax !== bx) return ax - bx;
    const an = parseInt((a.data.id as string).split("-")[1] || "0", 10);
    const bn = parseInt((b.data.id as string).split("-")[1] || "0", 10);
    return an - bn;
  });

  const body = entries
    .map((e) => {
      const d = e.data;
      const fields: string[] = [];
      fields.push(`    id: ${ts(d.id)}`);
      if (d.amazonUrl) fields.push(`    amazonUrl: ${ts(d.amazonUrl)}`);
      fields.push(`    title: ${ts(d.title)}`);
      fields.push(`    author: ${ts(d.author)}`);
      fields.push(`    category: ${ts(d.category)}`);
      fields.push(`    thumbnailURL: ${ts(d.thumbnailURL)}`);
      fields.push(`    link: ${ts(d.link)}`);
      fields.push(`    description: ${ts(d.description)}`);
      // Optional. description is the visible one-line tagline rendered on the
      // book page; metaDescription is the search snippet, which wants ~150
      // characters of actual substance. Only set where the tagline is too
      // short to be worth showing in a result.
      if (d.metaDescription) fields.push(`    metaDescription: ${ts(d.metaDescription)}`);
      fields.push(`    rating: ${d.rating}`);
      fields.push(`    pages: ${d.pages}`);
      fields.push(`    year: ${d.year}`);
      fields.push(`    tags: ${tsArr(d.tags, 6)}`);
      if (d.featured) fields.push(`    featured: true`);
      if (d.summary) {
        const s = d.summary;
        const sumLines: string[] = [];
        sumLines.push(`      analysis: ${tsArr(s.analysis, 8)}`);
        sumLines.push(
          `      keyConcepts: ${tsObjArr(s.keyConcepts, 8)}`
        );
        sumLines.push(`      whoShouldRead: ${ts(s.whoShouldRead)}`);
        if (s.pairsWith) sumLines.push(`      pairsWith: ${tsArr(s.pairsWith, 8)}`);
        if (s.relatedCaseStudies)
          sumLines.push(
            `      relatedCaseStudies: ${tsArr(s.relatedCaseStudies, 8)}`
          );
        fields.push(`    summary: {\n${sumLines.join(",\n")},\n    }`);
      }
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const out = `${HEADER}
export type Category = "Product Management" | "Startups" | "Management";

// Amazon Associates India affiliate tag. All book links flow through here.
export const AMAZON_AFFILIATE_TAG = "pmnorthstar-21";

export interface BookSummary {
  analysis: string[];
  keyConcepts: Array<{ name: string; explanation: string }>;
  whoShouldRead: string;
  pairsWith?: string[];
  relatedCaseStudies?: string[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: Category;
  thumbnailURL: string;
  link: string;
  description: string;
  // Optional longer meta description. Falls back to the description field,
  // which is also rendered on the page and is deliberately kept to one line.
  metaDescription?: string;
  rating: number;
  pages: number;
  year: number;
  tags: string[];
  featured?: boolean;
  amazonUrl?: string;
  summary?: BookSummary;
}

// Bumped when book content has meaningful refresh. Sitemap reads this.
export const BOOKS_LAST_UPDATED = "2026-05-18";

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getBookSlug(book: Book): string {
  return slugify(\`\${book.title} \${book.author.split(" ").pop()}\`);
}

export function getBookBySlug(slug: string, books: Book[]): Book | undefined {
  return books.find((b) => getBookSlug(b) === slug);
}

export function getAmazonAffiliateUrl(book: Book): string {
  if (book.amazonUrl) return book.amazonUrl;
  const query = encodeURIComponent(\`\${book.title} \${book.author}\`);
  return \`https://www.amazon.in/s?k=\${query}&tag=\${AMAZON_AFFILIATE_TAG}\`;
}

export const books: Book[] = [
${body},
];

export const categories: Category[] = [
  "Product Management",
  "Startups",
  "Management",
];

export const getBooksByCategory = (category: Category) =>
  books.filter((b) => b.category === category);

export const getFeaturedBooks = () => books.filter((b) => b.featured);
`;
  fs.writeFileSync(path.join(DATA, "books.ts"), out, "utf8");
  console.log(`✓ data/books.ts (${entries.length} entries)`);
}

// ─── CASE STUDIES ───────────────────────────────────────────────────────
function syncCaseStudies() {
  const entries = readAll(path.join(CONTENT, "case-studies"));
  const now = new Date();
  INVENTORY.caseStudies = entries.filter((e) => !e.data.publishedAt || new Date(e.data.publishedAt) <= now).length;
  // Live Indian studies — the nav shows this count next to "India" and must
  // not import the corpus to get it.
  INVENTORY.indiaCaseStudies = entries.filter(
    (e) => e.data.region === "India" && (!e.data.publishedAt || new Date(e.data.publishedAt) <= now)
  ).length;

  // Preserve cs-N order — numeric, not alphabetical.
  entries.sort((a, b) => {
    const an = parseInt((a.data.id as string).split("-")[1] || "0", 10);
    const bn = parseInt((b.data.id as string).split("-")[1] || "0", 10);
    return an - bn;
  });

  const studyBody = entries
    .map((e) => {
      const d = e.data;
      const fields: string[] = [];
      fields.push(`    id: ${ts(d.id)}`);
      fields.push(`    company: ${ts(d.company)}`);
      fields.push(`    title: ${ts(d.title)}`);
      // Optional. title is the editorial headline and the page's <h1>, which
      // is allowed to run long; metaTitle is the <title>, which a result cuts
      // at around 60 characters. Only set where the two need to differ.
      if (d.metaTitle) fields.push(`    metaTitle: ${ts(d.metaTitle)}`);
      // Optional search snippet. description is the editorial summary shown
      // on the page and in llms.txt; metaDescription only replaces it in the
      // <meta> tag, for pages whose summary doesn't match what people search.
      if (d.metaDescription) fields.push(`    metaDescription: ${ts(d.metaDescription)}`);
      fields.push(`    category: ${ts(d.category)}`);
      fields.push(`    description: ${ts(d.description)}`);
      fields.push(`    outcome: ${ts(d.outcome)}`);
      fields.push(`    year: ${d.year}`);
      fields.push(`    tags: ${tsArr(d.tags, 6)}`);
      fields.push(`    content: ${ts(e.body)}`);
      fields.push(`    logo: ${ts(d.logo)}`);
      if (d.region) fields.push(`    region: ${ts(d.region)}`);
      if (d.publishedAt) fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      if (d.updatedAt) fields.push(`    updatedAt: ${ts(d.updatedAt)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  // Slug map preserves the legacy hand-curated slugs (e.g. cs-51 →
  // "cred-design-fintech"). We read these from each entry's frontmatter.
  const slugEntries = entries.map(
    (e) => `  ${ts(e.data.id)}: ${ts(e.data.slug)},`
  );

  const lastUpdated = newestLiveDate(entries, now);
  INVENTORY.caseStudiesLastUpdated = lastUpdated;

  const out = `${HEADER}
import { ID_BY_SLUG } from "./caseStudySlugs";

// Slug helpers live in ./caseStudySlugs — a leaf module holding nothing but
// the static id<->slug maps, with no reference to the caseStudies array. A
// client component that only needs to build a /case-study/<slug> URL can
// import from there without dragging the ~800 KB dataset into the browser
// bundle. Re-exported here so existing call sites keep working unchanged.
export { getCaseStudySlug, isLegacyId } from "./caseStudySlugs";

// Derived at sync time from the newest live publishedAt in
// content/case-studies/, so it advances on its own as scheduled studies go
// live instead of being hand-bumped and silently going stale. Sitemap reads
// this so Google sees a lastModified date that is actually true.
export const CASE_STUDIES_LAST_UPDATED = "${lastUpdated}";

export interface CaseStudy {
  id: string;
  company: string;
  title: string;
  // Optional shorter SEO title. Falls back to the title field, which doubles
  // as the page's H1 and is free to run past what a search result will show.
  metaTitle?: string;
  // Optional search snippet; falls back to description.
  metaDescription?: string;
  category: string;
  description: string;
  outcome: string;
  year: number;
  tags: string[];
  content: string;
  logo: string;
  region?: "India";
  // ISO date. Optional: no publishedAt = always live (legacy entries
  // predate scheduling). A future date keeps the study hidden until then
  // in production — getCaseStudyById/BySlug return undefined for it, so it
  // also disappears from topics, comparisons and related links. Dev sees
  // everything. Detail/list pages are force-dynamic so the date takes
  // effect at request time without a redeploy (mirrors SimulateIt drills).
  publishedAt?: string;
  // ISO date of the last substantive rewrite after publishing, if any.
  updatedAt?: string;
}

export const caseStudies: CaseStudy[] = [
${studyBody},
];

export type CaseStudyCategory = string;

export const caseStudyCategories: CaseStudyCategory[] = [
  "All", "Product", "Growth", "Strategy", "Design", "Failure",
];

export const isCaseStudyPublished = (c: CaseStudy, now: Date = new Date()): boolean =>
  !c.publishedAt || new Date(c.publishedAt) <= now;

// Case studies whose publishedAt has passed (or have none). Use this for
// every listing/browse surface so scheduled studies stay hidden until live.
export const publishedCaseStudies = (now: Date = new Date()): CaseStudy[] =>
  caseStudies.filter((c) => isCaseStudyPublished(c, now));

export const getCaseStudiesByCategory = (cat: CaseStudyCategory) =>
  (cat === "All" ? publishedCaseStudies() : publishedCaseStudies().filter((c) => c.category === cat));

// Resolves by id but hides not-yet-published studies, so cross-references
// (topics, comparisons, related, books) inherit the schedule for free.
export const getCaseStudyById = (id: string): CaseStudy | undefined => {
  const c = caseStudies.find((x) => x.id === id);
  return c && isCaseStudyPublished(c) ? c : undefined;
};

export const getIndianCaseStudies = (): CaseStudy[] =>
  caseStudies.filter((c) => c.region === "India" && isCaseStudyPublished(c));

// Resolving a slug to a full record needs the dataset, so this one stays
// here rather than moving to the leaf module.
export const getCaseStudyBySlug = (slug: string): CaseStudy | undefined => {
  const id = ID_BY_SLUG[slug];
  return id != null ? getCaseStudyById(id) : undefined;
};
`;
  fs.writeFileSync(path.join(DATA, "caseStudies.ts"), out, "utf8");
  console.log(`✓ data/caseStudies.ts (${entries.length} entries)`);

  // ─── Slug leaf module ───
  // Static id<->slug maps only. Nothing here references the caseStudies
  // array, so importing it costs a client bundle ~4 KB instead of ~800 KB.
  const slugsOut = `${HEADER}
// Legacy slug map — keeps URL stability after the markdown migration.
export const SLUG_MAP: Record<string, string> = {
${slugEntries.join("\n")}
};

export const ID_BY_SLUG: Record<string, string> = Object.fromEntries(
  Object.entries(SLUG_MAP).map(([id, slug]) => [slug, id])
);

export const getCaseStudySlug = (id: string): string =>
  SLUG_MAP[id] || id;

// True if param looks like a legacy cs-X identifier
export const isLegacyId = (param: string): boolean =>
  /^cs-\\d+$/.test(param);
`;
  fs.writeFileSync(path.join(DATA, "caseStudySlugs.ts"), slugsOut, "utf8");
  console.log(`✓ data/caseStudySlugs.ts (${slugEntries.length} slugs)`);

  const liteStudyBody = entries
    .map((e) => {
      const d = e.data;
      const fields: string[] = [];
      fields.push(`    id: ${ts(d.id)}`);
      fields.push(`    company: ${ts(d.company)}`);
      fields.push(`    title: ${ts(d.title)}`);
      fields.push(`    category: ${ts(d.category)}`);
      fields.push(`    description: ${ts(d.description)}`);
      fields.push(`    logo: ${ts(d.logo)}`);
      fields.push(`    outcome: ${ts(d.outcome)}`);
      fields.push(`    year: ${d.year}`);
      fields.push(`    tags: ${tsArr(d.tags, 6)}`);
      if (d.region) fields.push(`    region: ${ts(d.region)}`);
      if (d.publishedAt) fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const liteOut = `${HEADER}
export interface CaseStudyLite {
  id: string;
  company: string;
  title: string;
  category: string;
  description: string;
  logo: string;
  outcome: string;
  year: number;
  tags: string[];
  region?: "India";
  publishedAt?: string;
}

export const caseStudiesLite: CaseStudyLite[] = [
${liteStudyBody},
];

export const isCaseStudyPublishedLite = (c: CaseStudyLite, now: Date = new Date()): boolean =>
  !c.publishedAt || new Date(c.publishedAt) <= now;

export const publishedCaseStudiesLite = (now: Date = new Date()): CaseStudyLite[] =>
  caseStudiesLite.filter((c) => isCaseStudyPublishedLite(c, now));

export const getCaseStudiesByCategoryLite = (cat: string) =>
  (cat === "All" ? publishedCaseStudiesLite() : publishedCaseStudiesLite().filter((c) => c.category === cat));
`;
  fs.writeFileSync(path.join(DATA, "caseStudiesLite.ts"), liteOut, "utf8");
  console.log(`✓ data/caseStudiesLite.ts (${entries.length} entries)`);
}

// ─── CASE STUDY FAQs ────────────────────────────────────────────────────
function syncCaseStudyFaqs() {
  const entries = readAll(path.join(CONTENT, "case-studies"));
  // Group FAQs by case study ID, preserving cs-N numerical order.
  entries.sort((a, b) => {
    const an = parseInt((a.data.id as string).split("-")[1] || "0", 10);
    const bn = parseInt((b.data.id as string).split("-")[1] || "0", 10);
    return an - bn;
  });

  const blocks = entries
    .filter((e) => e.data.faqs && e.data.faqs.length > 0)
    .map((e) => {
      const inner = (e.data.faqs as { question: string; answer: string }[])
        .map(
          (f) =>
            `    { question: ${ts(f.question)}, answer: ${ts(f.answer)} }`
        )
        .join(",\n");
      return `  ${ts(e.data.id)}: [\n${inner},\n  ]`;
    })
    .join(",\n");

  const out = `${HEADER}
export interface FAQ {
  question: string;
  answer: string;
}

// FAQ entries — sourced from each case study's markdown frontmatter
// in content/case-studies/. Regenerated by scripts/sync-content.ts.
const MANUAL_FAQS: Record<string, FAQ[]> = {
${blocks},
};

export function getCaseStudyFaqs(id: string): FAQ[] {
  if (MANUAL_FAQS[id]) return MANUAL_FAQS[id];
  return [];
}
`;
  fs.writeFileSync(path.join(DATA, "caseStudyFaqs.ts"), out, "utf8");
  const faqCount = entries.filter(
    (e) => e.data.faqs && e.data.faqs.length > 0
  ).length;
  console.log(`✓ data/caseStudyFaqs.ts (${faqCount} case studies with FAQs)`);
}

// ─── AI DECODED MANIFEST ────────────────────────────────────────────────
function syncAIDecodedManifest() {
  const DIR = path.join(CONTENT, "ai-decoded");
  if (!fs.existsSync(DIR)) {
    console.log("✓ data/aiDecodedManifest.ts (no ai-decoded folder; skipped)");
    return;
  }
  const entries = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(DIR, f), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: f.replace(/\.md$/, ""),
        data,
        body: content.trim(),
      };
    })
    .filter((e) => !!e.data.publishedAt)
    .sort(
      (a, b) =>
        new Date(b.data.publishedAt as string).getTime() -
        new Date(a.data.publishedAt as string).getTime()
    );

  const now = new Date();
  INVENTORY.aiDecoded = entries.filter((e) => !e.data.publishedAt || new Date(e.data.publishedAt) <= now).length;

  const items = entries
    .map((e) => {
      const d = e.data;
      const faqText = (
        (d.faqs as { question: string; answer: string }[] | undefined) ?? []
      )
        .map((f) => `${f.question} ${f.answer}`)
        .join(" ");
      const searchableContent = `${e.body} ${faqText}`.toLowerCase();
      const fields: string[] = [];
      fields.push(`    slug: ${ts(d.slug)}`);
      fields.push(`    title: ${ts(d.title)}`);
      fields.push(`    excerpt: ${ts(d.excerpt)}`);
      fields.push(`    category: ${ts(d.category)}`);
      fields.push(`    primaryKeyword: ${ts(d.primaryKeyword)}`);
      fields.push(
        `    longTailKeywords: ${tsArr(d.longTailKeywords as string[], 6)}`
      );
      fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      fields.push(`    searchableContent: ${ts(searchableContent)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const out = `${HEADER}
export interface AIDecodedManifestEntry {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  primaryKeyword: string;
  longTailKeywords: string[];
  publishedAt: string;
  searchableContent: string;
}

export const aiDecodedManifest: AIDecodedManifestEntry[] = [
${items},
];

export const publishedAIDecoded = (
  now: Date = new Date()
): AIDecodedManifestEntry[] =>
  aiDecodedManifest.filter(
    (a) => new Date(a.publishedAt) <= now
  );
`;
  fs.writeFileSync(path.join(DATA, "aiDecodedManifest.ts"), out, "utf8");
  console.log(`✓ data/aiDecodedManifest.ts (${entries.length} entries)`);

  syncAIDecodedArticles(DIR);
}

// ─── AI DECODED ARTICLES (full, pre-rendered) ───────────────────────────
// Every other content type is precomputed into data/ at build time, but
// ai-decoded parsed markdown on the server on every request: fs.readFileSync
// -> gray-matter -> marked, inside the function, for a page that is supposed
// to be static. On a cache miss that work sat directly in TTFB, which is why
// /ai-decoded/[slug] was the site's slowest route.
//
// Rendering here moves it to build time and lets next.config drop the
// outputFileTracingIncludes hack that shipped content/ into the function.
function syncAIDecodedArticles(DIR: string) {
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));

  const items = files
    .map((f) => {
      const raw = fs.readFileSync(path.join(DIR, f), "utf8");
      const { data, content } = matter(raw);
      const slug = f.replace(/\.md$/, "");
      const wordCount = content.split(/\s+/).filter(Boolean).length;
      const readTime =
        (data.readTime as number | undefined) ??
        Math.max(1, Math.round(wordCount / 220));
      const htmlContent = marked.parse(content, { async: false }) as string;
      return `  {
    frontmatter: ${JSON.stringify({ ...data, slug })},
    htmlContent: ${ts(htmlContent)},
    wordCount: ${wordCount},
    readTime: ${readTime},
  }`;
    })
    .join(",\n");

  const out = `${HEADER}
// Full AI Decoded articles with body already rendered to HTML. Server-only:
// this file is large, so never import it from a client component — use
// data/aiDecodedManifest.ts (metadata + search text) for browse surfaces.
import type { AIDecodedArticle } from "@/lib/ai-decoded";

export const aiDecodedArticles: AIDecodedArticle[] = [
${items},
];
`;
  fs.writeFileSync(path.join(DATA, "aiDecodedArticles.ts"), out, "utf8");
  console.log(`✓ data/aiDecodedArticles.ts (${files.length} pre-rendered)`);
}

// ─── DRILLS ─────────────────────────────────────────────────────────────
function syncDrills() {
  const DIR = path.join(CONTENT, "drills");
  if (!fs.existsSync(DIR)) {
    console.log("✓ data/drills.ts (no drills folder; empty stub)");
    return;
  }

  const entries = readAll(DIR);
  const now = new Date();
  INVENTORY.drills = entries.filter((e) => !e.data.publishedAt || new Date(e.data.publishedAt) <= now).length;

  // Sort by publishedAt descending so generated array order ≈ display order.
  entries.sort(
    (a, b) =>
      new Date(b.data.publishedAt as string).getTime() -
      new Date(a.data.publishedAt as string).getTime()
  );

  const items = entries
    .map((e) => {
      const d = e.data;
      const fields: string[] = [];
      fields.push(`    slug: ${ts(d.slug)}`);
      if (d.caseStudySlug) fields.push(`    caseStudySlug: ${ts(d.caseStudySlug)}`);
      // Optional. Without it drillTitle() falls back to title-casing the slug,
      // which is legible but flat — "Notion Pivot 2015" rather than the
      // decision the drill actually puts you in front of.
      if (d.title) fields.push(`    title: ${ts(d.title)}`);
      fields.push(`    type: ${ts(d.type)}`);
      fields.push(`    category: ${ts(d.category)}`);
      fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      if (d.year !== undefined) fields.push(`    year: ${d.year}`);
      fields.push(`    estimatedMinutes: ${d.estimatedMinutes ?? 8}`);
      fields.push(`    principle: ${ts(d.principle || "")}`);
      fields.push(`    intro: ${ts(d.intro || "")}`);
      fields.push(`    nodes: ${ts(d.nodes)}`);
      fields.push(`    outroBody: ${ts(e.body)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  const out = `${HEADER}
export type DrillDimension = "product" | "business" | "founder" | "strategy";
export type DrillType = "historical" | "current" | "hypothetical";

export interface DrillOption {
  text: string;
  points: number;
  pattern?: string;
  rationale?: string;
  consequence?: string;
  leadsTo?: string;
  [key: string]: any;
}

export interface DrillNode {
  dimension?: DrillDimension;
  title?: string;
  prompt?: string;
  options?: DrillOption[];
  isOutcome?: boolean;
  summary?: string;
  [key: string]: any;
}

export interface Drill {
  slug: string;
  // Optional display title. lib/drills.ts falls back to a cased slug.
  title?: string;
  caseStudySlug?: string;
  type: DrillType;
  category: string;
  publishedAt: string;
  year?: number;
  estimatedMinutes: number;
  principle: string;
  intro: string;
  nodes: Record<string, DrillNode>;
  outroBody: string;
}

export const drills: Drill[] = [
${items},
];

export const publishedDrills = (now: Date = new Date()): Drill[] =>
  drills
    .filter((d) => new Date(d.publishedAt) <= now)
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));

export const getDrillBySlug = (slug: string): Drill | undefined =>
  drills.find((d) => d.slug === slug);

export const getFeaturedDrill = (): Drill | undefined =>
  publishedDrills()[0];
`;
  fs.writeFileSync(path.join(DATA, "drills.ts"), out, "utf8");
  console.log(`✓ data/drills.ts (${entries.length} entries)`);
}

// ─── PLAYLISTS (Learn) ──────────────────────────────────────────────────
function syncPlaylists() {
  // playlists data is currently in data/learn.ts and not yet markdown-driven.
  // We'll read the count from the current file for the registry.
  try {
    const raw = fs.readFileSync(path.join(DATA, "learn.ts"), "utf8");
    const count = (raw.match(/id: "/g) || []).length;
    INVENTORY.playlists = count;
  } catch {
    INVENTORY.playlists = 0;
  }
}

// ─── INTERVIEW PREP ─────────────────────────────────────────────────────
// Company-wise PM interview prep paths. One markdown file per company in
// content/interview-prep/. The body is the long-form guide (process, rounds,
// question types, what the company values) and is pre-rendered here, like
// answers. studyPath is an ordered reading list through the site's own case
// studies, answers and comparisons; every ref is checked below so a renamed
// or unpublished piece fails the sync instead of shipping a dead link.
function syncInterviewPrep() {
  const entries = readAll(path.join(CONTENT, "interview-prep"));
  const caseIds = new Set(
    readAll(path.join(CONTENT, "case-studies")).map((e) => String(e.data.id))
  );
  const answerSlugs = new Set(
    readAll(path.join(CONTENT, "answers")).map((e) => String(e.data.slug ?? e.slug))
  );
  const compareSlugs = new Set(
    readAll(path.join(CONTENT, "comparisons")).map((e) => String(e.data.slug ?? e.slug))
  );
  const problems: string[] = [];

  const body = entries
    .sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999))
    .map((e) => {
      const d = e.data;
      const html = marked.parse(e.body, { async: false }) as string;
      for (const step of d.studyPath ?? []) {
        const ok =
          (step.kind === "case" && caseIds.has(step.ref)) ||
          (step.kind === "answer" && answerSlugs.has(step.ref)) ||
          (step.kind === "compare" && compareSlugs.has(step.ref));
        if (!ok) problems.push(`${e.slug}: unknown ${step.kind} "${step.ref}"`);
      }
      const fields: string[] = [];
      fields.push(`    slug: ${ts(d.slug)}`);
      fields.push(`    company: ${ts(d.company)}`);
      fields.push(`    region: ${ts(d.region)}`);
      fields.push(`    title: ${ts(d.title)}`);
      fields.push(`    eyebrow: ${ts(d.eyebrow)}`);
      fields.push(`    summary: ${ts(d.summary)}`);
      fields.push(`    bodyHtml: ${ts(html)}`);
      fields.push(`    metaTitle: ${ts(d.metaTitle)}`);
      fields.push(`    metaDescription: ${ts(d.metaDescription)}`);
      fields.push(`    keywords: ${tsArr(d.keywords, 6)}`);
      fields.push(`    accentColor: ${ts(d.accentColor)}`);
      fields.push(`    roles: ${tsArr(d.roles, 6)}`);
      fields.push(`    rounds: ${ts(d.rounds)}`);
      fields.push(`    focus: ${tsArr(d.focus, 6)}`);
      fields.push(`    studyPath: ${tsObjArr(d.studyPath, 6)}`);
      fields.push(`    sources: ${tsObjArr(d.sources, 6)}`);
      fields.push(`    updatedAt: ${ts(d.updatedAt)}`);
      if (d.publishedAt) fields.push(`    publishedAt: ${ts(d.publishedAt)}`);
      if (d.faqs) fields.push(`    faqs: ${tsObjArr(d.faqs, 6)}`);
      return `  {\n${fields.join(",\n")},\n  }`;
    })
    .join(",\n");

  if (problems.length) {
    throw new Error(`interview-prep: broken study path refs\n  ${problems.join("\n  ")}`);
  }

  const out = `${HEADER}
export interface PrepFAQ {
  question: string;
  answer: string;
}

export interface PrepStep {
  // case = case study id, answer = answer slug, compare = comparison slug
  kind: "case" | "answer" | "compare";
  ref: string;
  // One line on why this piece is on the path for this company.
  why: string;
}

export interface PrepSource {
  label: string;
  url: string;
}

export interface InterviewPrep {
  slug: string;
  company: string;
  region: "Global" | "India";
  title: string;
  eyebrow: string;
  // 40-60 words: the loop in one paragraph. Shown first, quotable alone.
  summary: string;
  bodyHtml: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  accentColor: string;
  roles: string[];
  // Human-readable count, e.g. "5 to 7".
  rounds: string;
  // The three or four things the loop leans on hardest.
  focus: string[];
  studyPath: PrepStep[];
  sources: PrepSource[];
  updatedAt: string;
  publishedAt?: string;
  faqs?: PrepFAQ[];
}

export const interviewPreps: InterviewPrep[] = [
${body},
];

export const isPrepPublished = (p: InterviewPrep, now: Date = new Date()): boolean =>
  !p.publishedAt || new Date(p.publishedAt) <= now;

export const publishedPreps = (now: Date = new Date()): InterviewPrep[] =>
  interviewPreps.filter((p) => isPrepPublished(p, now));

export const getPrepBySlug = (slug: string): InterviewPrep | undefined => {
  const p = interviewPreps.find((x) => x.slug === slug);
  return p && isPrepPublished(p) ? p : undefined;
};

export const PREP_LAST_UPDATED = ${ts(
    entries.map((e) => String(e.data.updatedAt ?? "")).sort().pop() || new Date().toISOString().slice(0, 10)
  )};
`;
  fs.writeFileSync(path.join(DATA, "interviewPrep.ts"), out, "utf8");
  console.log(`\u2713 data/interviewPrep.ts (${entries.length} entries)`);
}

function writeInventoryCounts() {
  const out = `// ⚠️ AUTO-GENERATED - DO NOT EDIT BY HAND.
// This file exports only the numerical counts for site inventory
// to allow components like Sidebar and Hero to show totals without
// importing the massive JSON objects for the full content.
// Regenerated via scripts/sync-content.ts.

export const CASE_STUDY_COUNT = ${INVENTORY.caseStudies};
export const INDIA_CASE_STUDY_COUNT = ${INVENTORY.indiaCaseStudies};
export const BOOK_COUNT = ${INVENTORY.books};
export const PLAYLIST_COUNT = ${INVENTORY.playlists};
export const TOPIC_COUNT = ${INVENTORY.topics};
export const COMPARISON_COUNT = ${INVENTORY.comparisons};
export const AI_DECODED_COUNT = ${INVENTORY.aiDecoded};
export const DRILL_COUNT = ${INVENTORY.drills};
export const ANSWER_COUNT = ${INVENTORY.answers};

// Mirror of CASE_STUDIES_LAST_UPDATED in data/caseStudies.ts, emitted here so
// client components can read the date without importing the ~830 KB dataset.
// Both come from the same computed value in this script, so they cannot drift.
export const CASE_STUDIES_LAST_UPDATED = "${INVENTORY.caseStudiesLastUpdated}";
export const COMPARISONS_LAST_UPDATED = "${INVENTORY.comparisonsLastUpdated}";
`;
  fs.writeFileSync(path.join(DATA, "inventory-counts.ts"), out, "utf8");
  console.log(`✓ data/inventory-counts.ts (registry updated)`);
  
  // Clean up legacy redundant files
  if (fs.existsSync(path.join(DATA, "drillsCount.ts"))) {
    fs.unlinkSync(path.join(DATA, "drillsCount.ts"));
  }
}

function main() {
  console.log("Syncing markdown content → data/*.ts...\\n");
  syncTopics();
  syncAnswers();
  syncComparisons();
  syncBooks();
  syncCaseStudies();
  syncCaseStudyFaqs();
  syncAIDecodedManifest();
  syncDrills();
  syncPlaylists();
  syncInterviewPrep();
  
  writeInventoryCounts();
  
  console.log("\\nDone. Review the diff before committing.");
}

main();
