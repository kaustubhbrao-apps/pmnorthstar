// A readable "signed in" hint, set beside the httpOnly session token.
//
// The session token is httpOnly, so client code can't see whether a visitor
// is signed in without asking the server. UserStateProvider used to ask on
// every page load for every visitor (GET /api/auth/me), which made one
// serverless invocation per page view even though almost every visitor is
// signed out. With this hint, signed-out visitors skip that request.
//
// The hint holds no secret and grants nothing: /api/auth/me still verifies
// the real token. A missing or stale hint only changes whether we ask.
export const AUTH_HINT_COOKIE = "ns_auth";

// localStorage key marking that this browser has had one full check since
// the hint was introduced. Visitors signed in before the hint existed have
// the token but no hint; one check sets the hint for them (see /api/auth/me).
export const AUTH_HINT_MIGRATED_KEY = "ns-auth-hint-v1";

export const AUTH_HINT_COOKIE_OPTIONS = {
  httpOnly: false,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 60 * 60 * 24 * 7,
  path: "/",
};

export function hasAuthHint(): boolean {
  if (typeof document === "undefined") return false;
  return document.cookie
    .split(";")
    .some((c) => c.trim().startsWith(`${AUTH_HINT_COOKIE}=1`));
}
