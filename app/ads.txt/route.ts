// ads.txt for Google AdSense, in the format Google's AdSense help gives:
// google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
import { ADSENSE_CLIENT } from "@/lib/adsense";

export const dynamic = "force-static";

export function GET() {
  const pub = ADSENSE_CLIENT.replace(/^ca-/, "");
  return new Response(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
