import { notFound } from "next/navigation";
import {
  getCaseStudyById,
  getCaseStudyBySlug,
  publishedCaseStudies,
} from "@/data/caseStudies";
import { getCaseStudyFaqs } from "@/data/caseStudyFaqs";
import { publishedAnswers } from "@/data/answers";
import { publishedComparisons } from "@/data/comparisons";
import { publishedTopics } from "@/data/topics";
import { books, getBookSlug } from "@/data/books";
import { CaseStudyClient } from "./CaseStudyClient";
import { getLocalLogo } from "@/data/companyLogos";
import { getCaseVisual } from "@/data/caseVisuals";
import { getCaseStudySlug } from "@/data/caseStudySlugs";
import type {
  AdjacentStudy,
  RelatedStudy,
  RelatedAnswer,
  RelatedComparison,
  RelatedTopic,
  RelatedBook,
} from "./CaseStudyClient";

type PageProps = { params: { id: string } };

// No generateMetadata here. layout.tsx owns the full set — keywords, the
// absolute canonical, OpenGraph and Twitter — and page metadata overrides
// layout metadata on merge, so this copy was quietly disabling it.
//
// It built `${study.title} | ${study.company} Case Study` and returned it as a
// plain string, so the root template appended " | northstar" on top: every
// case study shipped a title carrying 25-29 characters of suffix that a search
// result, which cuts around 60, never had room to show. Worse, layout.tsx
// already contains the fix — it switches to { absolute } to drop the brand
// suffix once the natural title is long — and that logic had never run.

// Everything the page needs from the dataset is resolved here, on the server,
// and handed to the client component as props. CaseStudyClient used to import
// @/data/caseStudies directly, which pulled the entire ~800 KB corpus into the
// browser bundle of all 143 case-study URLs just to compute prev/next links
// and four related cards. The related/adjacent entries are deliberately
// narrowed to the fields the UI renders — passing whole records would put
// every study's full `content` into the RSC payload instead.
export default function CaseStudyPage({ params }: PageProps) {
  const study = getCaseStudyBySlug(params.id) || getCaseStudyById(params.id);

  // An unknown or not-yet-published slug must be a real 404. Rendering the
  // client's empty state here returned HTTP 200 with no content, which Google
  // reports as a Soft 404 — and it also served an empty page for scheduled
  // case studies before their publishedAt date.
  if (!study) {
    notFound();
  }

  const liveStudies = publishedCaseStudies();
  const currentIndex = liveStudies.findIndex((c) => c.id === study.id);

  const toAdjacent = (c: (typeof liveStudies)[number]): AdjacentStudy => ({
    id: c.id,
    title: c.title,
  });

  const prevStudy =
    currentIndex > 0 ? toAdjacent(liveStudies[currentIndex - 1]) : null;
  const nextStudy =
    currentIndex >= 0 && currentIndex < liveStudies.length - 1
      ? toAdjacent(liveStudies[currentIndex + 1])
      : null;

  // Same category, excluding the current study. Up to 4, closest by tag
  // overlap. Identical ranking to what the client used to compute.
  const related: RelatedStudy[] = liveStudies
    .filter((c) => c.id !== study.id && c.category === study.category)
    .map((c) => ({
      study: c,
      overlap: c.tags.filter((t) => study.tags.includes(t)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap)
    .slice(0, 4)
    .map(({ study: c }) => ({
      id: c.id,
      title: c.title,
      category: c.category,
      company: c.company,
      logo: c.logo,
      year: c.year,
    }));

  const relatedAnswers: RelatedAnswer[] = publishedAnswers()
    .filter((a) => a.relatedCaseStudyIds.includes(study.id))
    .map((a) => ({ slug: a.slug, question: a.question, accentColor: a.accentColor }));

  // Head-to-head comparisons that feature this company (as either side).
  // These links pass internal authority from the case-study corpus (heavily
  // indexed) down to the comparison pages (which Google is slow to index).
  const relatedComparisons: RelatedComparison[] = publishedComparisons()
    .filter((c) => c.companyA === study.id || c.companyB === study.id)
    .map((c) => ({
      slug: c.slug,
      title: c.title,
      eyebrow: c.eyebrow,
      accentColor: c.accentColor,
    }));

  // Topic hubs that curate this study. Reciprocal to the topic page, which
  // already lists its member studies — this sends authority back UP to the
  // hub, which is the page type Google ranks for the broad head terms.
  const relatedTopics: RelatedTopic[] = publishedTopics()
    .filter((t) => t.caseStudyIds.includes(study.id))
    .map((t) => ({ slug: t.slug, title: t.title }));

  // Book breakdowns that cite this case. Books link down to studies via
  // summary.relatedCaseStudies; this is the missing reverse link.
  const relatedBooks: RelatedBook[] = books
    .filter((b) => b.summary?.relatedCaseStudies?.includes(study.id))
    .map((b) => ({ slug: getBookSlug(b), title: b.title, author: b.author }));

  return (
    <CaseStudyClient
      study={study}
      prevStudy={prevStudy}
      nextStudy={nextStudy}
      related={related}
      relatedAnswers={relatedAnswers}
      relatedComparisons={relatedComparisons}
      relatedTopics={relatedTopics}
      relatedBooks={relatedBooks}
      faqs={getCaseStudyFaqs(study.id)}
      position={currentIndex + 1}
      total={liveStudies.length}
      logo={getLocalLogo(study.company)}
      visual={getCaseVisual(getCaseStudySlug(study.id))}
    />
  );
}
