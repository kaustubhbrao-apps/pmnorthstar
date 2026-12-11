import { books, getBookBySlug, getBookSlug } from "@/data/books";
import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "northstar book review";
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
  return books.map((b) => ({ slug: getBookSlug(b) }));
}

export default async function Image({
  params,
}: {
  params: { slug: string };
}) {
  const book = getBookBySlug(params.slug, books);
  if (!book) {
    return ogImage({
      eyebrow: "Book",
      title: "Book not found",
    });
  }
  return ogImage({
    eyebrow: `Book · ${book.category}`,
    title: book.title,
    subtitle: `by ${book.author}`,
    description: book.description,
  });
}
