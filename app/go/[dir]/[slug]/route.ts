import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getDirectory, getEntry } from "@/data/directories";
import { affiliateFor } from "@/data/directories/affiliates";
import { sponsorFor } from "@/data/directories/sponsors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Counts a click on a directory's outbound link, then redirects to it.
// The destination always comes from the directory data, never from the URL.
// Counts land in analytics_counts as
// directory_outbound_clicked|<directory>|<entry>|<link kind>.
const BOT_UA = /bot|crawl|spider|slurp|mediapartners|preview|fetch|monitor|headless/i;

function resolve(dir: string, slug: string, to: string): string | undefined {
  if (slug === "sponsored") return sponsorFor(dir)?.url;
  const d = getDirectory(dir);
  const e = d && getEntry(d, slug);
  if (!d || !e) return undefined;
  if (to === "visit") return affiliateFor(dir, slug) ?? e.sourceUrl;
  if (to === "source") return e.sourceUrl;
  const m = /^source-(\d{1,2})$/.exec(to);
  if (m) return e.extraSources?.[Number(m[1])]?.url;
  return undefined;
}

export async function GET(req: NextRequest, { params }: { params: { dir: string; slug: string } }) {
  const to = req.nextUrl.searchParams.get("to") || "visit";
  const target = resolve(params.dir, params.slug, to);
  if (!target || !/^https?:\/\//.test(target)) {
    return NextResponse.redirect(new URL(`/directories/${encodeURIComponent(params.dir)}`, req.url), 302);
  }

  const ua = req.headers.get("user-agent") || "";
  const isBot = BOT_UA.test(ua);
  console.info(`outbound ${params.dir}/${params.slug} ${to} counted=${!isBot}`);
  if (!isBot) {
    const kind = params.slug === "sponsored" ? "sponsored" : to;
    const eventKey = `directory_outbound_clicked|${params.dir}|${params.slug}|${kind}`;
    try {
      await prisma.analyticsCount.upsert({
        where: { eventKey },
        create: { eventKey, name: "directory_outbound_clicked", count: 1 },
        update: { count: { increment: 1 } },
      });
    } catch (err) {
      // Never block the reader's click on a database hiccup.
      console.error("outbound click count failed:", err);
    }
  }

  const res = NextResponse.redirect(target, 302);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Referrer-Policy", "origin");
  return res;
}
