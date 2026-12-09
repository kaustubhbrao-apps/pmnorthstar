"use client";

import { Analytics } from "@vercel/analytics/react";
import { useEffect } from "react";

/**
 * Wraps Vercel Web Analytics so the site owner's own visits don't count.
 *
 * How it works:
 *  - Visit any page with `?mute-analytics`   → sets a flag in this browser.
 *  - Visit any page with `?unmute-analytics` → clears it again.
 *  - While the flag is set, `beforeSend` returns null, so no pageview or
 *    event from this browser is ever sent to Vercel.
 *
 * The flag lives in localStorage, so it's per-browser and per-device:
 * set it once on each device/browser you use to check the site. Clearing
 * site data (or a fresh incognito window) resets it.
 */
export function AnalyticsWrapper() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has("mute-analytics")) {
        localStorage.setItem("va-exclude", "1");
      }
      if (params.has("unmute-analytics")) {
        localStorage.removeItem("va-exclude");
      }
    } catch {
      // localStorage can throw (private mode, blocked storage) — ignore.
    }
  }, []);

  return (
    <Analytics
      beforeSend={(event) => {
        try {
          if (localStorage.getItem("va-exclude") === "1") {
            return null; // drop the owner's own traffic
          }
        } catch {
          // If storage is unreadable, fall through and track normally.
        }
        return event;
      }}
    />
  );
}
