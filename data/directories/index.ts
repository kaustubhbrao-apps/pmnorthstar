import type { Directory, DirEntry, DirFacet, DirFacetOption } from "./types";
import { executiveProgrammes } from "./executive-programmes";
import { pmTools } from "./pm-tools";
import { hrSoftware } from "./hr-software";
import { pmCourses } from "./pm-courses";
import { certifications } from "./certifications";
import { mbaStipends } from "./mba-stipends";
import { saasPricing } from "./saas-pricing";

export type { Directory, DirEntry, DirFacet, DirFacetOption } from "./types";

// Order here is the order on the /directories hub.
export const directories: Directory[] = [executiveProgrammes, pmCourses, certifications, mbaStipends, pmTools, hrSoftware, saasPricing];

// A filter page needs at least this many entries, so no page is a list of one.
export const MIN_FACET_ENTRIES = 2;

export function getDirectory(slug: string): Directory | undefined {
  return directories.find((d) => d.slug === slug);
}

export function getEntry(dir: Directory, slug: string): DirEntry | undefined {
  return dir.entries.find((e) => e.slug === slug);
}

export function getFacet(dir: Directory, key: string): DirFacet | undefined {
  return dir.facets.find((f) => f.key === key);
}

function facetValues(e: DirEntry, key: string): string[] {
  const v = e.facets[key];
  if (!v) return [];
  return Array.isArray(v) ? v : [v];
}

export function entriesFor(dir: Directory, key: string, option: string): DirEntry[] {
  return sortEntries(dir, dir.entries.filter((e) => facetValues(e, key).includes(option)));
}

export function sortEntries(dir: Directory, list: DirEntry[]): DirEntry[] {
  const asc = dir.sortAscending !== false;
  return [...list].sort((a, b) => {
    const av = a.sortValue;
    const bv = b.sortValue;
    if (av == null && bv == null) return a.org.localeCompare(b.org);
    if (av == null) return 1;
    if (bv == null) return -1;
    return asc ? av - bv : bv - av;
  });
}

// Facet options with enough entries to deserve their own page.
export function liveOptions(dir: Directory, facet: DirFacet): { option: DirFacetOption; count: number }[] {
  return facet.options
    .map((option) => ({ option, count: entriesFor(dir, facet.key, option.slug).length }))
    .filter((x) => x.count >= MIN_FACET_ENTRIES);
}

export function optionLabel(dir: Directory, key: string, slug: string): string | undefined {
  return getFacet(dir, key)?.options.find((o) => o.slug === slug)?.label;
}

export function entryOptions(dir: Directory, e: DirEntry): { facet: DirFacet; option: DirFacetOption; live: boolean }[] {
  const out: { facet: DirFacet; option: DirFacetOption; live: boolean }[] = [];
  for (const facet of dir.facets) {
    for (const v of facetValues(e, facet.key)) {
      const option = facet.options.find((o) => o.slug === v);
      if (!option) continue;
      out.push({ facet, option, live: entriesFor(dir, facet.key, v).length >= MIN_FACET_ENTRIES });
    }
  }
  return out;
}

export function factValue(e: DirEntry, label: string): string {
  return e.facts.find((f) => f.label === label)?.value ?? "";
}

// Entries most like this one: share the most facet options, closest sort value.
export function relatedEntries(dir: Directory, e: DirEntry, n = 4): DirEntry[] {
  const mine = new Set(dir.facets.flatMap((f) => facetValues(e, f.key).map((v) => `${f.key}:${v}`)));
  return dir.entries
    .filter((x) => x.slug !== e.slug)
    .map((x) => {
      const shared = dir.facets.flatMap((f) => facetValues(x, f.key).map((v) => `${f.key}:${v}`)).filter((k) => mine.has(k)).length;
      const gap = e.sortValue != null && x.sortValue != null ? Math.abs(e.sortValue - x.sortValue) : Number.MAX_SAFE_INTEGER;
      return { x, shared, gap };
    })
    .sort((a, b) => b.shared - a.shared || a.gap - b.gap)
    .slice(0, n)
    .map((r) => r.x);
}

export function allDirectoryPaths(): string[] {
  const paths: string[] = ["/directories"];
  for (const d of directories) {
    paths.push(`/directories/${d.slug}`);
    for (const e of d.entries) paths.push(`/directories/${d.slug}/${e.slug}`);
    for (const f of d.facets) for (const { option } of liveOptions(d, f)) paths.push(`/directories/${d.slug}/${f.key}/${option.slug}`);
  }
  return paths;
}

export function fmtChecked(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

export function fmtInr(n: number): string {
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

// One factual paragraph for a filter page, built from the entries themselves.
export function facetSummary(dir: Directory, list: DirEntry[]): string {
  const priced = list.filter((e) => e.sortValue != null);
  const parts: string[] = [`${list.length} ${list.length === 1 ? dir.entryNoun : dir.entryNounPlural} match.`];
  if (priced.length >= 2 && dir.sortLabel) {
    const vals = priced.map((e) => e.sortValue!) ;
    const lo = priced[vals.indexOf(Math.min(...vals))];
    const hi = priced[vals.indexOf(Math.max(...vals))];
    parts.push(
      `${dir.sortLabel} runs from ${fmtInr(lo.sortValue!)} (${lo.org}) to ${fmtInr(hi.sortValue!)} (${hi.org}).`
    );
  }
  const open = list.filter((e) => e.status === "open").length;
  if (list.some((e) => e.status)) parts.push(open === 0 ? "None has an open intake right now." : `${open} ${open === 1 ? "has" : "have"} an open intake right now.`);
  return parts.join(" ");
}
