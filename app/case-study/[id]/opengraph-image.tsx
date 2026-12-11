import {
  getCaseStudyById,
  getCaseStudyBySlug,
  isLegacyId,
} from "@/data/caseStudies";
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { caseStudies, getCaseStudySlug } from "@/data/caseStudies";

export const alt = "northstar case study";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// Pre-render every share image at build time and never regenerate it.
// Without this, each image was drawn on demand by a serverless function
// (Satori + PNG encode, among the most CPU-heavy work the site does), and
// every deploy started that over. Content is baked in at build, so a deploy
// is the only time an image can change. New slugs added between deploys
// still render on first request and are then cached.
export const revalidate = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ id: getCaseStudySlug(c.id) }));
}

export default async function Image({
  params,
}: {
  params: { id: string };
}) {
  const study =
    getCaseStudyBySlug(params.id) ||
    (isLegacyId(params.id) ? getCaseStudyById(params.id) : undefined);

  if (!study) {
    return ogImage({
      eyebrow: "Case Study",
      title: "Case study not found",
    });
  }
  return ogImage({
    eyebrow: `Case Study · ${study.category}`,
    title: study.title,
    description: study.description,
  });
}
