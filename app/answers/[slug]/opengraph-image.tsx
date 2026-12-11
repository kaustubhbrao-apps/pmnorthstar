import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getAnswerBySlug } from "@/data/answers";
import { answers } from "@/data/answers";

export const alt = "northstar answer";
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
  return answers.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const answer = getAnswerBySlug(params.slug);
  if (!answer) {
    return ogImage({ eyebrow: "Answer", title: "Answer not found" });
  }
  return ogImage({
    eyebrow: `Answer · ${answer.category}`,
    title: answer.question,
    // The short answer is the citable unit on the page, so it is also what
    // the card should show — a share is often the only thing someone reads.
    description: answer.shortAnswer,
  });
}
