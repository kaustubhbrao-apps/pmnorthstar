"use client";

import { useEffect } from "react";

// Pasted links sometimes carry invisible characters (non-breaking space,
// zero-width space, BOM), which turn a real page into a 404. Observed in
// Vercel Analytics as /%C2%A0. This used to be a 308 in middleware.ts, but
// that meant running middleware on every page view just to catch the rare
// bad link. Only the 404 page can see such a URL, so the cleanup lives here
// and costs nothing on ordinary visits.
const INVISIBLE_CHARS = /%C2%A0|%E2%80%8B|%EF%BB%BF|\u00A0|\u200B|\uFEFF/i;
const INVISIBLE_CHARS_ALL = /%C2%A0|%E2%80%8B|%EF%BB%BF|\u00A0|\u200B|\uFEFF/gi;

export function CleanPastedUrl() {
  useEffect(() => {
    const { pathname, search, hash } = window.location;
    if (!INVISIBLE_CHARS.test(pathname)) return;
    const cleaned = pathname.replace(INVISIBLE_CHARS_ALL, "") || "/";
    window.location.replace(cleaned + search + hash);
  }, []);
  return null;
}
