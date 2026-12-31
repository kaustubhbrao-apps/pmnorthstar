import Link from "next/link";
import { affiliateFor, AFFILIATE_DISCLOSURE } from "@/data/directories/affiliates";
import { sponsorFor, ADVERTISE_EMAIL } from "@/data/directories/sponsors";
import { goHref } from "@/lib/directory-outbound";
import type { Directory, DirEntry } from "@/data/directories";
import { factValue, liveOptions, fmtChecked } from "@/data/directories";

// Server components shared by every /directories page. Styles live in
// globals.css under "DIRECTORIES".

export function Paras({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={className}>
            {p}
          </p>
        ))}
    </>
  );
}

const STATUS_LABEL: Record<string, string> = {
  open: "Open",
  closed: "Closed now",
  unclear: "Check dates",
};

export function StatusBadge({ status }: { status?: DirEntry["status"] }) {
  if (!status) return null;
  return <span className={`dir-status ${status}`}>{STATUS_LABEL[status]}</span>;
}

// The main list: a real <table> on wide screens, stacked cards on phones.
export function DirTable({ dir, entries }: { dir: Directory; entries: DirEntry[] }) {
  return (
    <div className="dir-table-wrap">
      <table className="dir-table">
        <thead>
          <tr>
            <th scope="col">{dir.entryNoun.charAt(0).toUpperCase() + dir.entryNoun.slice(1)}</th>
            {dir.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.slug}>
              <th scope="row">
                <Link href={`/directories/${dir.slug}/${e.slug}`} className="dir-name">
                  <span className="dir-org">{e.org}</span>
                  <span className="dir-title">{e.name}</span>
                </Link>
                <StatusBadge status={e.status} />
                <VisitLink dir={dir.slug} entry={e} compact />
              </th>
              {dir.columns.map((c) => (
                <td key={c} data-h={c}>
                  {factValue(e, c) || "Not published"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FacetNav({ dir, activeKey, activeOption }: { dir: Directory; activeKey?: string; activeOption?: string }) {
  return (
    <nav className="dir-facets" aria-label={`Filter ${dir.entryNounPlural}`}>
      {dir.facets.map((f) => {
        const opts = liveOptions(dir, f);
        if (opts.length === 0) return null;
        return (
          <div key={f.key} className="dir-facet">
            <span className="dir-facet-label">{f.label}</span>
            <div className="dir-chips">
              {opts.map(({ option, count }) => {
                const active = activeKey === f.key && activeOption === option.slug;
                return (
                  <Link
                    key={option.slug}
                    href={`/directories/${dir.slug}/${f.key}/${option.slug}`}
                    className={`dir-chip ${active ? "on" : ""}`.trim()}
                    aria-current={active ? "page" : undefined}
                  >
                    {option.label} <span className="n">{count}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}

export function FactTable({ entry }: { entry: DirEntry }) {
  return (
    <dl className="dir-facts">
      {entry.facts.map((f) => (
        <div key={f.label} className="dir-fact">
          <dt>{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SourceNote({ dir, entry }: { dir: string; entry: DirEntry }) {
  return (
    <p className="dir-source">
      Checked on {fmtChecked(entry.checkedOn)} against{" "}
      <a href={goHref(dir, entry.slug, "source")} target="_blank" rel="nofollow noopener">
        {entry.sourceLabel}
      </a>
      {entry.extraSources?.map((s, i) => (
        <span key={s.url}>
          {" "}
          and{" "}
          <a href={goHref(dir, entry.slug, `source-${i}`)} target="_blank" rel="nofollow noopener">
            {s.label}
          </a>
        </span>
      ))}
      .
    </p>
  );
}

export function DirCards({ dir, entries }: { dir: Directory; entries: DirEntry[] }) {
  return (
    <div className="heads wide">
      {entries.map((e) => (
        <Link key={e.slug} href={`/directories/${dir.slug}/${e.slug}`} className="vsbox">
          <div className="vs" style={{ fontSize: "1.15rem" }}>
            {e.org}: {e.name}
          </div>
          <div className="m">{e.summary}</div>
        </Link>
      ))}
    </div>
  );
}

// Paid outbound link for an entry, shown only when an affiliate link is set
// in data/directories/affiliates.ts. Marked sponsored for search engines.
export function VisitLink({ dir, entry, compact = false }: { dir: string; entry: DirEntry; compact?: boolean }) {
  const url = affiliateFor(dir, entry.slug);
  if (!url) return null;
  return (
    <a href={goHref(dir, entry.slug, "visit")} target="_blank" rel="sponsored nofollow noopener" className={compact ? "dir-visit compact" : "dir-visit"}>
      Visit {entry.org.replace(/ on Coursera$/, "")}
    </a>
  );
}

export function AffiliateDisclosure() {
  return <p className="dir-disclosure">{AFFILIATE_DISCLOSURE}</p>;
}

// Paid slot at the top of a directory. Shows the sponsor while a slot is sold;
// otherwise a one-line offer to advertisers, once a contact address exists.
export function SponsorSlot({ dir }: { dir: Directory }) {
  const s = sponsorFor(dir.slug);
  if (s) {
    return (
      <a href={goHref(dir.slug, "sponsored", "visit")} target="_blank" rel="sponsored nofollow noopener" className="dir-sponsor">
        <span className="dir-sponsor-tag">Sponsored</span>
        <span className="dir-org">{s.org}</span>
        <span className="dir-title">{s.name}</span>
        <span className="dir-sponsor-blurb">{s.blurb}</span>
      </a>
    );
  }
  if (!ADVERTISE_EMAIL) return null;
  return (
    <p className="dir-sponsor-offer">
      Want your {dir.entryNoun} featured at the top of this page?{" "}
      <Link href="/advertise">Advertise on northstar</Link>.
    </p>
  );
}
