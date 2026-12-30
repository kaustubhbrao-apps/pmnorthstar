import type { Metadata } from "next";
import localFont from "next/font/local";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { AnalyticsWrapper } from "@/components/AnalyticsWrapper";
import {
  CASE_STUDY_COUNT,
  BOOK_COUNT,
  PLAYLIST_COUNT,
} from "@/data/inventory-counts";
import { ConsentBanner } from "@/components/ConsentBanner";
import { NotificationToaster } from "@/components/NotificationToaster";
import { UserStateProvider } from "@/components/UserStateProvider";
import "./globals.css";

// Self-hosted fonts via next/font/local, from the woff2 files in app/fonts/
// (see app/fonts/README.md for why they are no longer fetched from Google
// Fonts at build time). Same families, weights and CSS variables as before,
// so nothing in globals.css changes. display:swap keeps the page paintable
// while fonts arrive, and next/font still generates size-adjusted fallbacks
// to keep layout shift down.
//
// Nunito Sans is gone: it was loaded as an Avenir fallback, but no CSS rule
// reads --font-avenir-fallback any more (--font-avenir is now an alias of
// the display face), so it was a download nobody rendered.

const jetbrainsMono = localFont({
  src: [{ path: "./fonts/jetbrains-mono-latin.woff2", weight: "400 600", style: "normal" }],
  display: "swap",
  variable: "--font-jetbrains-mono",
  fallback: ["Courier New", "monospace"],
});

// Editorial display + reading faces for the publication reskin. Archivo
// (grotesque, with italic) sets headlines; Newsreader (serif) sets long-form
// article body. Scoped via CSS to headings and article prose, not UI chrome.
const archivo = localFont({
  src: [
    { path: "./fonts/archivo-latin.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/archivo-italic-latin.woff2", weight: "400 900", style: "italic" },
  ],
  display: "swap",
  variable: "--font-archivo",
  fallback: ["system-ui", "Arial", "sans-serif"],
});

const newsreader = localFont({
  src: [{ path: "./fonts/newsreader-latin.woff2", weight: "400 500", style: "normal" }],
  display: "swap",
  variable: "--font-newsreader",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: "Times New Roman",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

// Every way people write the brand. Search Console (Dec 2026) shows
// "pmnorthstar" as the most-clicked branded query, and "north star library"
// spelled as two words also appears. Shared by the Organization and WebSite
// nodes below.
const BRAND_ALTERNATE_NAMES = [
  "pmnorthstar",
  "pmnorthstar.in",
  "PM NorthStar",
  "NorthStar PM",
  "North Star PM library",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Default home title kept under 60 chars so Bing/Google don't
    // truncate it in SERPs. The longer marketing line lives in the
    // description and OpenGraph blocks below instead.
    default: "northstar: Free Product Management Library",
    template: "%s | northstar",
  },
  // 50-160 chars — Google truncates beyond that in SERPs. Wider context
  // (counts, scope, the "no paywall" angle) lives in OpenGraph below.
  description:
    `Free PM library with ${CASE_STUDY_COUNT} case studies, ${BOOK_COUNT} book reviews, and ${PLAYLIST_COUNT} curated playlists. Hand-picked, opinionated, no paywall.`,
  keywords: [
    "product management",
    "product manager",
    "PM resources",
    "product management books",
    "product case studies",
    "product analytics",
    "design",
    "marketing",
    "startup",
    "branding",
    "data analytics",
    "AI product management",
    "tech strategy",
    "growth hacking",
    "user experience",
    "UX design",
    "agile development",
    "scrum",
    "product led growth",
    "PLG",
    "go to market",
    "GTM strategy",
    "product strategy",
    "metrics",
    "KPIs",
    "B2B SaaS",
    "consumer tech",
    "fintech",
    "edtech",
    "healthtech",
    "e-commerce",
    "marketplace dynamics",
    "network effects",
    "bootstrapping",
    "venture capital",
    "founder",
    "CTO",
    "CPO",
    "product ops",
  ],
  authors: [{ name: "northstar" }],
  creator: "northstar",
  publisher: "northstar",
  category: "education",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "northstar",
    title: "northstar: Free Product Management Library, Case Studies & Playlists",
    description:
      `${BOOK_COUNT} books · ${CASE_STUDY_COUNT} case studies · ${PLAYLIST_COUNT} curated playlists. The free, opinionated library for product managers and builders.`,
  },
  twitter: {
    card: "summary_large_image",
    title: "northstar: Product Management Library",
    description: "Free curated books, case studies and playlists for PMs and builders.",
  },
  // index/follow is the default, so it isn't stated here: stating it put
  // "index, follow" on the 404 page next to Next's own "noindex".
  robots: {
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  // Favicon + apple-touch-icon are auto-routed from app/icon.tsx and
  // app/apple-icon.tsx as real PNGs. Don't set `icons` here — that
  // would override the auto-generated tags.
};

// Only set data-theme when the user has explicitly picked a theme.
// CSS handles the no-attribute case via prefers-color-scheme (system
// pref), so first paint is always correct without depending on this
// script running before paint. The script's only job now is to honor
// a user override that disagrees with the OS preference.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jetbrainsMono.variable} ${archivo.variable} ${newsreader.variable}`}
    >
      <head>
        {/* Feed autodiscovery. Set here rather than in metadata.alternates,
            because every route that sets its own canonical replaces the
            whole alternates object and would drop this link. */}
        <link
          rel="alternate"
          type="application/rss+xml"
          title="northstar: new case studies, comparisons and AI Decoded"
          href={`${SITE_URL}/feed.xml`}
        />
        <script
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        {/* Google AdSense loader. Off until NEXT_PUBLIC_ADSENSE_CLIENT
            (ca-pub-…) is set in Vercel, so nothing loads before then. */}
        {process.env.NEXT_PUBLIC_ADSENSE_CLIENT && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_CLIENT}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>
        {/* Site-wide JSON-LD: the Organization behind the site and the
            WebSite it publishes, in one graph. The Organization names every
            form of the brand people actually type ("pmnorthstar" is the
            top branded query in Search Console, and "northstar" alone is a
            common word that matches many other companies), so search engines
            and assistants can resolve all of them to this site. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${SITE_URL}/#organization`,
                  name: "northstar",
                  alternateName: BRAND_ALTERNATE_NAMES,
                  url: SITE_URL,
                  logo: {
                    "@type": "ImageObject",
                    url: `${SITE_URL}/logo-icon.svg`,
                  },
                  description:
                    "northstar (pmnorthstar.in) is a free, no-paywall library for product managers and founders: long-form product case studies, book reviews, company comparisons, PM interview guides and direct answers to product questions.",
                  founder: { "@type": "Person", name: "Kaustubh Bhalerao" },
                  sameAs: ["https://pmnorthstar.substack.com"],
                  knowsAbout: [
                    "Product management",
                    "Product strategy",
                    "Startup case studies",
                    "Product manager interviews",
                    "Indian startups",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${SITE_URL}/#website`,
                  name: "northstar",
                  alternateName: BRAND_ALTERNATE_NAMES,
                  url: SITE_URL,
                  description:
                    "Free curated library of case studies, book reviews, comparisons and playlists for product managers.",
                  inLanguage: "en-US",
                  publisher: { "@id": `${SITE_URL}/#organization` },
                  potentialAction: {
                    "@type": "SearchAction",
                    target: `${SITE_URL}/?q={search_term_string}`,
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }),
          }}
        />
        <UserStateProvider>
          {/* The white rounded panel on the dark frame (body). Every route
              renders inside it; see .site-panel in globals.css. */}
          <div className="site-panel">{children}</div>
          <NotificationToaster />
        </UserStateProvider>
        <ConsentBanner />
        <AnalyticsWrapper />
        <SpeedInsights />
      </body>
    </html>
  );
}
