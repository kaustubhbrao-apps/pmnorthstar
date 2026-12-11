import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { getAIDecodedArticleBySlug } from "@/lib/ai-decoded";
import { getAllAIDecodedSlugs } from "@/lib/ai-decoded";

export const alt = "northstar AI Decoded";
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
  return getAllAIDecodedSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const article = getAIDecodedArticleBySlug(params.slug);
  if (!article) {
    return ogImage({ eyebrow: "AI Decoded", title: "Article not found" });
  }
  const fm = article.frontmatter;
  return ogImage({
    eyebrow: `AI Decoded · ${fm.category}`,
    title: fm.title,
    description: fm.excerpt,
    footer: `${article.readTime} min read`,
  });
}
