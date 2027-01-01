/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "covers.openlibrary.org" },
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "images-na.ssl-images-amazon.com" },
      { protocol: "https", hostname: "via.placeholder.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },

  // Trust-dimension fixes surfaced by CheckIt.
  // - HSTS tells browsers to never speak HTTP to this origin again
  //   (a year, including preload-eligible subdomains).
  // - nosniff blocks MIME-sniffing attacks.
  // - SAMEORIGIN denies third-party framing (clickjacking protection).
  // - Referrer-Policy keeps the full URL out of cross-site referers.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { 
            key: "Permissions-Policy", 
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" 
          },
        ],
      },
    ];
  },

  // /simulate/me (the per-user stats page) was removed when SimulateIt
  // became sign-in-free. Redirect stale links/bookmarks to the hub rather
  // than 404. Temporary (307) in case the rebuilt sims re-introduce a
  // profile surface.
  async redirects() {
    return [
      { source: "/simulate/me", destination: "/simulate", permanent: false },
      // Search Console (Jan 2027) lists these as 404s Google still crawls.
      // /league was the Simulation League, cut in favour of SimulateIt; the
      // Product Hunt listing still links to /league?ref=producthunt, so those
      // visitors were landing on a 404. The /for/* persona pages were dropped
      // when the homepage was condensed; send them to the library.
      { source: "/league", destination: "/simulate", permanent: true },
      { source: "/league/:path*", destination: "/simulate", permanent: true },
      { source: "/for/:path*", destination: "/", permanent: true },
    ];
  },

  // /llms.txt and /llms-full.txt build their output from content/ at request
  // time so scheduled posts appear the moment they go live, without a deploy.
  // That read is dynamic, so tracing cannot infer it — these globs are what
  // put the markdown inside the lambda. Everything else on the site reads the
  // pre-rendered data/*.ts modules and needs nothing here.
  experimental: {
    outputFileTracingIncludes: {
      "/llms.txt": ["./content/**/*.md"],
      "/llms-full.txt": ["./content/**/*.md"],
    },
  },
};

module.exports = nextConfig;
