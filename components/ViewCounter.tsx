"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

// Each POST to /api/views is a serverless invocation plus a Prisma upsert,
// and it used to fire on every view of every article, refreshes and repeat
// visits included. Now a browser counts a given page at most once a day and
// reuses the last count it saw in between. The number shown can lag by up to
// a day for repeat readers; first-time readers see the live count.
const SEEN_TTL_MS = 24 * 60 * 60 * 1000;

function storageKey(path: string) {
  return `ns-views:${path}`;
}

function readCached(path: string): { views: number; at: number } | null {
  try {
    const raw = window.localStorage.getItem(storageKey(path));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.views === "number" && typeof parsed?.at === "number") {
      return parsed;
    }
  } catch {
    // Storage blocked or bad JSON: treat as unseen.
  }
  return null;
}

function writeCached(path: string, views: number) {
  try {
    window.localStorage.setItem(
      storageKey(path),
      JSON.stringify({ views, at: Date.now() }),
    );
  } catch {
    // Storage blocked: nothing to do.
  }
}

export function ViewCounter({ path, className = "" }: { path: string, className?: string }) {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    const cached = readCached(path);
    if (cached && Date.now() - cached.at < SEEN_TTL_MS) {
      setViews(cached.views);
      return;
    }

    // Fire and forget view tracking
    fetch("/api/views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.views !== undefined) {
          setViews(data.views);
          writeCached(path, data.views);
        }
      })
      .catch(() => {});
  }, [path]);

  // Don't render anything until we have the view count to prevent layout jank
  // Alternatively, could render a shimmer or 0, but hiding it is cleaner.
  if (views === null) return null;

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Eye size={12} strokeWidth={1.8} />
      {views.toLocaleString()} views
    </span>
  );
}
