// Google AdSense publisher ID for pmnorthstar.in. A publisher ID is public
// (it sits in every page's source once ads run), so it lives in code; the
// env var can still override it. Ad unit slots stay env-only until units
// are created in AdSense.
export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-6891176139836323";
