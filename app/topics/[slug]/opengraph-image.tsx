import { getTopicBySlug } from "@/data/topics";
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { topics } from "@/data/topics";

export const alt = "northstar topic";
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
  return topics.map((t) => ({ slug: t.slug }));
}

export default async function Image({
  params,
}: {
  params: { slug: string };
}) {
  const topic = getTopicBySlug(params.slug);
  if (!topic) {
    return ogImage({
      eyebrow: "Topic",
      title: "Topic not found",
    });
  }
  return ogImage({
    eyebrow: "Topic",
    title: topic.title,
    subtitle: topic.eyebrow,
    description: topic.intro,
  });
}
