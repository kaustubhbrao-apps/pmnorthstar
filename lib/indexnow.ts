// IndexNow: tells Bing (and Yandex, Seznam, Naver, which share the protocol)
// that a URL is new or changed, instead of waiting for the next crawl. Bing's
// index is what ChatGPT search and Microsoft Copilot answer from, so a page
// that Bing learns about the day it publishes can be cited that day.
//
// The key is public by design: the protocol proves ownership by serving the
// same key at /<key>.txt (public/d30eba945422e0fc0dec43d58b8638d0.txt). It is not a secret.
export const INDEXNOW_KEY = "d30eba945422e0fc0dec43d58b8638d0";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://pmnorthstar.in";

/**
 * Submit absolute URLs on this site to IndexNow. Production only, so preview
 * deployments never announce URLs. Never throws: a failed ping only means
 * the page waits for a normal crawl.
 */
export async function submitToIndexNow(urls: string[]): Promise<{ submitted: number; status?: number }> {
  if (process.env.VERCEL_ENV !== "production") return { submitted: 0 };
  const host = new URL(SITE).host;
  const urlList = Array.from(new Set(urls)).filter((u) => {
    try {
      return new URL(u).host === host;
    } catch {
      return false;
    }
  });
  if (urlList.length === 0) return { submitted: 0 };
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
        urlList: urlList.slice(0, 10000),
      }),
    });
    return { submitted: urlList.length, status: res.status };
  } catch (err) {
    console.error("indexnow: submit failed", err);
    return { submitted: 0 };
  }
}
