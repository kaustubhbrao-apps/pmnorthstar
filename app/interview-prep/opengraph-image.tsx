import { ogImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { publishedPreps } from "@/data/interviewPrep";

export const alt = "northstar PM interview prep by company";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const revalidate = false;

export default async function Image() {
  return ogImage({
    eyebrow: "PM interview prep",
    title: "PM interviews, company by company",
    subtitle: `${publishedPreps().length} companies`,
    description: "Rounds, real question types and a free study path for Google, Meta, Amazon, Flipkart, Swiggy, Razorpay and more.",
  });
}
