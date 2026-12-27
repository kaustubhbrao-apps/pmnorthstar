import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { interviewPreps, getPrepBySlug } from "@/data/interviewPrep";

export const alt = "northstar PM interview prep";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
// Drawn once at build, like the other share images.
export const revalidate = false;

export function generateStaticParams() {
  return interviewPreps.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const p = getPrepBySlug(params.slug);
  if (!p) return ogImage({ eyebrow: "PM interview prep", title: "Not found" });
  return ogImage({
    eyebrow: "PM interview prep",
    title: `${p.company} PM interview`,
    subtitle: `${p.rounds} rounds · ${p.focus.slice(0, 2).join(" · ")}`,
    description: p.summary,
  });
}
