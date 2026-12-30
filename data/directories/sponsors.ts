// Paid "Sponsored" slot at the top of each directory. Empty until an
// institute or vendor buys it. The slot's offer to advertisers shows only
// once SITE_INFO.email is set, because buyers need an address to write to.
import { SITE_INFO } from "@/lib/site";

export type Sponsor = {
  name: string; // what is promoted, e.g. a programme
  org: string; // who pays
  blurb: string; // one or two plain sentences, written or checked by us
  url: string; // https landing page, may carry the buyer's tracking
  until: string; // YYYY-MM-DD the paid slot ends; it hides itself after
};

export const sponsors: Record<string, Sponsor | undefined> = {
  // "executive-programmes": { name: "…", org: "…", blurb: "…", url: "https://…", until: "2027-02-28" },
};

export const ADVERTISE_EMAIL = SITE_INFO.email;

export function sponsorFor(dir: string, today = new Date()): Sponsor | undefined {
  const s = sponsors[dir];
  if (!s || !/^https:\/\//.test(s.url)) return undefined;
  return new Date(`${s.until}T23:59:59+05:30`) >= today ? s : undefined;
}
