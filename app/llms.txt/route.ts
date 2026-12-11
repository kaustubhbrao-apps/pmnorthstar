import { buildLlmsIndex } from "@/lib/llms";

// Was a static file in public/, rebuilt only at deploy time — but content
// publishes on a schedule (a future publishedAt reveals via ISR and the
// revalidate cron, with no deploy). A static file cannot be rewritten by
// either, so the index AI crawlers read drifted behind the live site every
// time a scheduled piece went live. As a route it regenerates on the same
// 6h window as the content itself and cannot fall out of step.
// Now 24h (was 6h; notes above describe the old value). Each window
// re-renders the page on a serverless function, which counts against
// Vercel Active CPU, and /api/cron/revalidate already publishes scheduled
// content daily. A missed cron run now delays a publish by up to a day.
export const revalidate = 86400;

export async function GET() {
  return new Response(buildLlmsIndex(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=21600, stale-while-revalidate=86400",
    },
  });
}
