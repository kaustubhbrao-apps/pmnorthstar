import { buildLlmsFull } from "@/lib/llms";

// See app/llms.txt/route.ts — same reason, same window. This one is ~1.2MB,
// so it is served with a long shared-cache TTL and revalidated in the
// background rather than regenerated per request.
// Now 24h (was 6h; notes above describe the old value). Each window
// re-renders the page on a serverless function, which counts against
// Vercel Active CPU, and /api/cron/revalidate already publishes scheduled
// content daily. A missed cron run now delays a publish by up to a day.
export const revalidate = 86400;

export async function GET() {
  return new Response(buildLlmsFull(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=21600, stale-while-revalidate=86400",
    },
  });
}
