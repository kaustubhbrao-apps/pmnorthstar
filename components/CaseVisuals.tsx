// Logo, photo and infographic panels for a case-study page.
//
// Pure presentational components with no state or effects, so they render to
// static HTML with the rest of the statically generated page. The data comes
// from data/companyLogos.ts and data/caseVisuals.ts, resolved on the server in
// page.tsx and handed down as props, so neither dataset reaches the browser
// bundle.

import type { CompanyLogo } from "@/data/companyLogos";
import type { CaseVisual, CasePhoto } from "@/data/caseVisuals";

export function BrandMark({ logo, company, size = 44 }: { logo: CompanyLogo; company: string; size?: number }) {
  return (
    <span className="brandmark" style={{ width: size, height: size }} title={company}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt={`${company} logo`} width={size} height={size} loading="eager" decoding="async" />
    </span>
  );
}

export function CasePhotoFigure({ photo }: { photo: CasePhoto }) {
  return (
    <figure className="case-photo">
      {/* Plain <img>, not next/image: the file is already sized by Wikimedia's
          thumbnailer, so there is nothing for Vercel's optimizer to do. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
      />
      <figcaption>
        {photo.alt}. Photo: {photo.author},{" "}
        <a href={photo.licenseUrl} rel="license noopener nofollow" target="_blank">
          {photo.license}
        </a>
        , via{" "}
        <a href={photo.sourceUrl} rel="noopener nofollow" target="_blank">
          Wikimedia Commons
        </a>
        .
      </figcaption>
    </figure>
  );
}

export function CaseInfographic({ visual, company }: { visual: CaseVisual; company: string }) {
  const { stats, timeline, shift } = visual;
  if (!stats?.length && !timeline?.length && !shift) return null;
  return (
    <section className="infog" aria-label={`${company} case in numbers`}>
      <div className="infog-head">
        <span className="infog-kicker">Exhibit</span>
        <span className="infog-title">The {company} case at a glance</span>
      </div>

      {stats && stats.length > 0 && (
        <div className={`infog-stats n${Math.min(stats.length, 4)}`}>
          {stats.map((s) => (
            <div key={s.label} className="infog-stat">
              <div className="v">{s.value}</div>
              <div className="l">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {shift && (
        <div className="infog-shift">
          <div className="infog-side before">
            <div className="infog-tag">{shift.beforeLabel}</div>
            <p>{shift.before}</p>
          </div>
          <div className="infog-arrow" aria-hidden="true">→</div>
          <div className="infog-side after">
            <div className="infog-tag">{shift.afterLabel}</div>
            <p>{shift.after}</p>
          </div>
        </div>
      )}

      {timeline && timeline.length > 0 && (
        <ol className="infog-timeline">
          {timeline.map((t) => (
            <li key={t.when + t.what}>
              <span className="when">{t.when}</span>
              <span className="what">{t.what}</span>
            </li>
          ))}
        </ol>
      )}

      <div className="infog-foot">Figures as stated in this case study.</div>
    </section>
  );
}

export function LogoCredit({ logo, company }: { logo: CompanyLogo; company: string }) {
  return (
    <p className="logo-credit">
      The {company} logo is a trademark of its owner, shown only to identify the company this case is about; no
      endorsement is implied. Logo file from{" "}
      <a href={logo.url} rel="noopener nofollow" target="_blank">
        {logo.source}
      </a>{" "}
      ({logo.license}).
    </p>
  );
}
