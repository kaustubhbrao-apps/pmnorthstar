import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { INDEXNOW_KEY } from "@/lib/indexnow";

// Sliding window rate limit store (In-memory on the Edge)
// Note: This is per-edge-region and per-instance. It's not a global sync
// (like Redis), but it's extremely effective at stopping script-based spam
// and basic Layer 7 DDoS without adding latency or cost.
const rateLimitStore = new Map<string, { count: number; reset: number }>();
const globalRateLimitStore = new Map<string, { count: number; reset: number }>();

// Rate limit config: 5 requests per 60 seconds
const LIMIT = 5;
const WINDOW_MS = 60 * 1000;

// Global rate limit for ordinary traffic. Was 60/min, which a genuine reader
// opening several articles in quick succession could trip (each page pulls
// its own subresources through this matcher).
const GLOBAL_LIMIT = 120;

// Search crawlers bypass the global limit entirely (see SEARCH_CRAWLER_REGEX)
// but still get a ceiling, so a spoofed Googlebot UA can't rip the whole site
// unbounded. Sized well above anything a real crawler needs for ~235 URLs.
const CRAWLER_LIMIT = 1000;

// Evict expired records so the Map can't grow without bound on a long-lived
// edge instance. Cheap: only sweeps once the store is already large.
const MAX_STORE_ENTRIES = 10_000;

function sweepExpired(store: Map<string, { count: number; reset: number }>, now: number) {
  if (store.size < MAX_STORE_ENTRIES) return;
  // forEach rather than for..of — the project's TS target predates
  // downlevelIteration for Map. Deleting during Map.forEach is well-defined.
  store.forEach((record, key) => {
    if (now > record.reset) store.delete(key);
  });
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitStore.get(ip);

  if (!record || now > record.reset) {
    sweepExpired(rateLimitStore, now);
    rateLimitStore.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }

  record.count++;
  if (record.count > LIMIT) {
    return true;
  }

  return false;
}

function isGlobalRateLimited(ip: string, limit: number): boolean {
  const now = Date.now();
  const record = globalRateLimitStore.get(ip);

  if (!record || now > record.reset) {
    sweepExpired(globalRateLimitStore, now);
    globalRateLimitStore.set(ip, { count: 1, reset: now + WINDOW_MS });
    return false;
  }

  record.count++;
  if (record.count > limit) {
    return true;
  }

  return false;
}

// ─── Search crawlers ───
// These must never be geo-blocked or rate limited. Returning 429/403 to
// Googlebot is read by its crawl scheduler as "back off", which collapses
// crawl rate and eventually drops URLs from the index — the site was
// serving 429 to Googlebot from request 61 of every minute.
//
// UA matching is spoofable, which is why crawlers still get CRAWLER_LIMIT
// rather than a blank cheque. Reverse-DNS verification (the unspoofable
// check) isn't available in the edge runtime; the tradeoff is deliberate,
// since the cost of throttling a real Googlebot is far higher than the
// cost of a spoofer getting a larger quota.
const SEARCH_CRAWLER_REGEX =
  /googlebot|google-inspectiontool|google-extended|storebot-google|adsbot-google|mediapartners-google|bingbot|duckduckbot|yandexbot|baiduspider|applebot|slurp|petalbot/i;

// ─── AI assistants ───
// Same treatment as search crawlers, for the same reason. Referrer data now
// shows chatgpt.com ahead of google.com as the site's top source, with
// claude.ai, perplexity, copilot and gemini behind it — roughly half of all
// referred visits arrive through an assistant rather than a search page. None
// of those agents matched SEARCH_CRAWLER_REGEX, so every one of them was
// running against GLOBAL_LIMIT (120/min) and the CN/SG geo-block.
//
// The *-User agents matter most: they fetch live, mid-conversation, when
// someone asks about a specific page. A 429 there doesn't cost a crawl slot
// later — it costs that citation, immediately and silently.
//
// Deliberately excluded: bytespider and ccbot. They scrape for training
// corpora and send no traffic back, so they stay on the ordinary limit.
const AI_AGENT_REGEX =
  /gptbot|oai-searchbot|chatgpt-user|claudebot|claude-user|claude-searchbot|anthropic-ai|perplexitybot|perplexity-user|google-notebooklm|duckassistbot|amazonbot|meta-externalagent|meta-externalfetcher/i;

// Crawl-critical endpoints. Never throttled for anyone — if Google can't
// read these, nothing else about the site's SEO matters.
// The RSS feed and the IndexNow key file are here too: feed readers and
// IndexNow's ownership check often use generic HTTP-client user agents that
// SCRAPER_REGEX below would refuse, and both responses are small and cached.
const ALWAYS_ALLOW = new Set([
  "/robots.txt",
  "/ads.txt",
  "/sitemap.xml",
  "/feed.xml",
  `/${INDEXNOW_KEY}.txt`,
]);

// Strip invisible Unicode characters (non-breaking space, zero-width space,
// BOM) that occasionally end up in pasted URLs and turn legitimate paths
// into 404s. Observed in Vercel Analytics: /%C2%A0 (URL-encoded nbsp).
// NOT global: a /g regex kept in module scope carries `lastIndex` between
// requests, so .test() alternates true/false on identical URLs and the
// sanitizing redirect fires only every other time. Matching is done with
// .test() below and replacing uses its own /g copy.
const INVISIBLE_CHARS = /%C2%A0|%E2%80%8B|%EF%BB%BF/i;
const INVISIBLE_CHARS_ALL = /%C2%A0|%E2%80%8B|%EF%BB%BF/gi;

// Removed USERNAME_REDIRECT_EXCLUDE since username redirect was removed

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // Fall back to the forwarded header rather than a constant: if req.ip were
  // ever undefined, a shared literal would bucket ALL visitors together and
  // rate limit the entire site as one client.
  const ip =
    req.ip ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const ua = req.headers.get("user-agent") || "";
  const isTrustedBot = SEARCH_CRAWLER_REGEX.test(ua) || AI_AGENT_REGEX.test(ua);

  // ─── -2. Crawl-Critical Endpoints ───
  // robots.txt and sitemap.xml short-circuit everything below.
  if (ALWAYS_ALLOW.has(pathname)) {
    return NextResponse.next();
  }

  // ─── -1. Geo-Blocking for Known Scraper Regions ───
  // Block traffic originating from China (CN) and Singapore (SG).
  // Crawlers and AI agents are exempt — Google crawls locale-adaptive sites
  // from multiple regions, and a 403 to a bot that indexes or cites you is a
  // de-listing signal wherever it lands.
  const country = req.geo?.country;
  if (!isTrustedBot && (country === "CN" || country === "SG")) {
    console.warn(`Blocked request from banned country: ${country} (IP: ${ip})`);
    return new NextResponse("Access Denied: Region Blocked.", { status: 403 });
  }

  // ─── 0. Global Rate Limiting for Aggressive Scrapers ───
  // Protects all routes against headless browsers ripping the site.
  const globalLimit = isTrustedBot ? CRAWLER_LIMIT : GLOBAL_LIMIT;
  if (isGlobalRateLimited(ip, globalLimit)) {
    console.warn(`Global rate limit exceeded for IP: ${ip} on ${pathname} (trustedBot=${isTrustedBot})`);
    // 503 + Retry-After is the correct "try again shortly" signal for an
    // automated client; 429 without Retry-After reads as a hard throttle.
    return new NextResponse("Too many requests. Please slow down.", {
      status: isTrustedBot ? 503 : 429,
      headers: { "Retry-After": "60" },
    });
  }

  // ─── 1. Rate Limiting for CheckIt Audit ───
  // This is the most expensive route (calls external fetch + DB write).
  if (pathname.startsWith("/api/checkit/audit")) {
    if (isRateLimited(ip)) {
      console.warn(`Rate limit exceeded for IP: ${ip} on ${pathname}`);
      return new NextResponse(
        JSON.stringify({ 
          error: "Too many audits. Please wait a minute before trying again.",
          rateLimited: true 
        }),
        { 
          status: 429, 
          headers: { "Content-Type": "application/json" } 
        }
      );
    }
  }

  // ─── 2. Block Automated Scrapers (Anti-Bot) ───
  // Scrapers cause 100% bounce rates and waste bandwidth.
  const SCRAPER_REGEX = /python-requests|scrapy|curl|wget|go-http-client|node-fetch|axios|libwww|urllib/i;

  if (!isTrustedBot && SCRAPER_REGEX.test(ua)) {
    console.warn(`Blocked scraper bot: ${ua} from IP: ${ip}`);
    return new NextResponse("Scraping prohibited.", { status: 403 });
  }

  // ─── 3. URL Sanitization (Existing Logic) ───
  if (INVISIBLE_CHARS.test(pathname)) {
    const cleaned = pathname.replace(INVISIBLE_CHARS_ALL, "");
    const url = req.nextUrl.clone();
    url.pathname = cleaned || "/";
    return NextResponse.redirect(url, 308);
  }

  // ─── 3. Username Redirect (League) ───
  // No longer needed — usernames are now auto-derived from email
  // during Google OAuth sign-in. Kept as a comment for history.

  return NextResponse.next();
}

export const config = {
  // Middleware runs only where a request reaches our own code: the API and
  // the outbound click redirect. Every other page, share image, icon and feed
  // is served from Vercel's CDN cache and costs no CPU on its own, but a
  // site-wide matcher ran this file on every one of those requests. Measured
  // Jan 1 2027: that was about 88% of the project's Fluid Active CPU (465
  // invocations in 30 minutes, nearly all on cached pages, much of it crawlers).
  // Rate limiting a cached page protected nothing that costs money; it only
  // added the cost. Country and scraper blocking for pages belong in the
  // Vercel Firewall (custom rules run before the cache, with no function CPU).
  // The invisible-character cleanup for pasted URLs moved to app/not-found.tsx.
  matcher: ["/api/:path*", "/go/:path*"],
};

