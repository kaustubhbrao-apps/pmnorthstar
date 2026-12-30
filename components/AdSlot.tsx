"use client";

import { useEffect } from "react";

// Renders a Google AdSense unit only when NEXT_PUBLIC_ADSENSE_CLIENT
// (ca-pub-…) and a slot id are set; otherwise renders nothing, so pages
// look the same until ads are switched on.
const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ slot, className = "" }: { slot?: string; className?: string }) {
  const id = slot || process.env.NEXT_PUBLIC_ADSENSE_SLOT_DIRECTORY;
  useEffect(() => {
    if (!CLIENT || !id) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ad blockers throw here; nothing to do
    }
  }, [id]);
  if (!CLIENT || !id) return null;
  return (
    <div className={`dir-ad ${className}`.trim()} aria-label="Advertisement">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={id}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
