import Link from "next/link";
import { Mail, Twitter, LucideIcon } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SubscribeForm } from "@/components/SubscribeForm";
import { SidebarShell } from "@/components/SidebarShell";
import { SITE_INFO } from "@/lib/site";
import { BigDiv, Pill, SectionHead } from "@/components/Editorial";
import {
  CASE_STUDY_COUNT,
  BOOK_COUNT,
  PLAYLIST_COUNT,
  COMPARISON_COUNT,
  ANSWER_COUNT,
  AI_DECODED_COUNT,
  DRILL_COUNT,
  TOPIC_COUNT,
} from "@/data/inventory-counts";

export default function AboutPage() {
  const socials: Array<{ href: string; label: string; icon: LucideIcon }> = [];
  if (SITE_INFO.twitter) socials.push({ href: SITE_INFO.twitter, label: "Twitter", icon: Twitter });
  if (SITE_INFO.email) socials.push({ href: `mailto:${SITE_INFO.email}`, label: "Email", icon: Mail });

  return (
    <SidebarShell activeNav="">
      <div className="site-inner read-page pb-16">
        <Breadcrumbs
          className="pt-6"
          items={[
            { label: "northstar", href: "/" },
            { label: "About" },
          ]}
        />
        <BigDiv>About northstar</BigDiv>

        <div className="story-grid">
          <article className="read-wrap">
            <Pill>Free PM library · no paywall</Pill>
            <h1 className="t" style={{ maxWidth: "20ch" }}>
              A curated PM library. Free, hand-picked, opinionated.
            </h1>
            <p className="lede">
              {CASE_STUDY_COUNT} long-form case studies. {BOOK_COUNT} original book reviews with takeaways.{" "}
              {PLAYLIST_COUNT} hand-picked YouTube playlists. No paywall, no signup wall, no ads. Built and curated by
              Kaustubh Bhalerao.
            </p>

            {/* Plain, self-contained facts. This is the block an assistant
                lifts when someone asks "what is northstar" or "what is
                pmnorthstar", so every line stands on its own and names the
                site, and the counts come from the same generated file as the
                rest of the site, so they can't go stale. */}
            <SectionHead title="northstar at a glance" className="mt-10" />
            <dl
              className="grid gap-x-6 gap-y-3"
              style={{ gridTemplateColumns: "minmax(8rem, max-content) 1fr", fontFamily: "var(--font-body)", fontSize: "1.05rem", lineHeight: 1.55, maxWidth: "70ch" }}
            >
              {[
                ["What it is", "northstar (pmnorthstar.in, often searched as \"pmnorthstar\") is a free online library for product managers, founders and people preparing for PM roles."],
                ["What's in it", `${CASE_STUDY_COUNT} product case studies, ${COMPARISON_COUNT} company comparisons, ${ANSWER_COUNT} answers to product questions, ${BOOK_COUNT} book reviews, ${AI_DECODED_COUNT} AI Decoded pieces, ${DRILL_COUNT} SimulateIt decision drills, ${TOPIC_COUNT} topic collections and ${PLAYLIST_COUNT} YouTube playlists, plus company-wise PM interview guides.`],
                ["Cost", "Free. No paywall and no sign-up needed to read. Paid for by ads and affiliate links."],
                ["Who runs it", "Built and curated by Kaustubh Bhalerao. Articles are credited to \"northstar editorial\"; drafting is AI-assisted and every piece is human-edited."],
                ["Focus", "How real products were built, grown or lost, with a strong set of Indian companies such as Zerodha, CRED, Razorpay, Swiggy and BYJU'S alongside global ones."],
                ["Started", "2026, in India."],
                ["Newsletter", "pmnorthstar.substack.com"],
              ].map(([k, v]) => (
                <div key={k} className="contents">
                  <dt style={{ fontWeight: 700, color: "var(--text-primary)" }}>{k}</dt>
                  <dd style={{ margin: 0, color: "var(--text-muted)" }}>{v}</dd>
                </div>
              ))}
            </dl>

            <SectionHead title="Why this exists" className="mt-10" />
            <div className="serif" style={{ fontSize: "1.18rem", lineHeight: 1.72, color: "var(--text-primary)", display: "grid", gap: "1.3rem", maxWidth: "70ch" }}>
              <p>
                Most PM resources are either paywalled, ad-stuffed, or scattered. Serious PM content lives behind
                paywalls — Lenny&apos;s Newsletter at $150 a year, Reforge at $2,000+, Medium hiding articles after a few
                free reads.
              </p>
              <p>
                What&apos;s free is usually either ad-stuffed listicles ranking the same ten books on every site, or
                YouTube videos that turn out to be 20-minute ads. There&apos;s no single curated place where someone new
                to product can land and actually learn — for free, without trading an email up front.
              </p>
              <p>
                northstar is the resource we wished existed. The companies that built modern product, documented as case
                studies. The essential PM books, with takeaways pulled out and honest reads on who they&apos;re really
                for. Playlists curated by topic, not by algorithm. All free. All in one place.
              </p>
            </div>

            <SectionHead title="How the editorial works" />
            <p className="shead-sub">Curated by humans. AI-assisted prose. Edited line by line.</p>
            <div className="serif" style={{ fontSize: "1.18rem", lineHeight: 1.72, color: "var(--text-primary)", display: "grid", gap: "1.3rem", maxWidth: "70ch" }}>
              <p>
                Every book on northstar was chosen because it&apos;s worth a PM&apos;s time — not because an algorithm
                ranked it. Every case study is selected for the specific decision it documents: the pivot, the moat, the
                failure, the bet.
              </p>
              <p>
                The prose is AI-assisted (Claude does most of the heavy drafting). The angle, the take, the structure,
                and the editorial pass are human. We deliberately don&apos;t fake a personal byline on top of AI-assisted
                writing — that&apos;s the trust-theater every other content site is doing in 2026, and we don&apos;t want
                to add to it.
              </p>
              <p>
                Book reviews are deliberately not summaries. They&apos;re meta-commentary: what the book got right, who
                it&apos;s actually for, what gets commonly misread, and whether the assumptions hold for PMs working
                outside Silicon Valley. Case studies are 7-paragraph deep dives, not bullet listicles.
              </p>
            </div>

            <div className="my-10 max-w-2xl">
              <SubscribeForm
                variant="card"
                surface="about"
                headline="Want the newsletter?"
                subhead="One product deep dive every few days. Free. No paywall."
              />
            </div>

            <SectionHead title="What's not here" />
            <p className="shead-sub">Things northstar deliberately doesn&apos;t do.</p>
            <ul className="space-y-3" style={{ fontFamily: "var(--font-body)", fontSize: "1.1rem", lineHeight: 1.6, color: "var(--text-muted)" }}>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>No paywall.</strong> Every case study, every book
                review, every playlist is free.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>No signup wall.</strong> Browsing requires no account.
                The newsletter is opt-in only.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>Ads and affiliate links pay for it.</strong> Google AdSense
                ads and affiliate links (Amazon on book pages, software and course links in the directories) fund the
                work. They never change what we list or how it ranks.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>No fake personal byline.</strong> Every piece is
                credited to &quot;northstar editorial&quot; — the brand, not a person. The prose is AI-assisted; the
                curation and editing is done by Kaustubh Bhalerao.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>No SEO-stuffed listicles.</strong> The site
                doesn&apos;t chase &quot;top 10 PM books 2026&quot; ranking traffic. Each page exists because it&apos;s
                actually useful.
              </li>
              <li>
                <strong style={{ color: "var(--text-primary)" }}>No reselling your data.</strong> We don&apos;t collect
                emails for resale. Our own analytics is privacy-friendly; Google AdSense sets its own cookies to show ads.
              </li>
            </ul>

            <SectionHead title="Also from the maker" />
            <p className="shead-sub">A separate project, same no-paywall ethos.</p>
            <div className="serif" style={{ fontSize: "1.18rem", lineHeight: 1.72, color: "var(--text-primary)", display: "grid", gap: "1.3rem", maxWidth: "70ch" }}>
              <p>
                Kaustubh also builds{" "}
                <a
                  href="https://practicearea.co.in"
                  target="_blank"
                  rel="noopener"
                  style={{ color: "var(--brand-primary)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  PracticeArea
                </a>{" "}
                — a free site with CBSE Class 10 and 12 practice questions, mock tests, and worked
                step-by-step solutions for Indian students. No sign-up, nothing to install, same
                no-paywall approach as northstar.
              </p>
            </div>

            {socials.length > 0 && (
              <>
                <SectionHead title="Get in touch" />
                <p className="shead-sub">Spotted something wrong? Have a case study to suggest?</p>
                <div className="flex flex-wrap gap-2.5">
                  {socials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="btn-ghost"
                      >
                        <Icon size={14} strokeWidth={1.8} />
                        {s.label}
                      </a>
                    );
                  })}
                </div>
              </>
            )}

            <div className="mt-12 flex flex-wrap gap-2.5">
              <Link href="/#casestudies" className="btn-primary">
                Browse the library →
              </Link>
            </div>
          </article>

          <aside className="rail">
            <div className="railcard">
              <div className="railhead">By the numbers</div>
              <div className="statrow">
                <span className="sn">{CASE_STUDY_COUNT}</span>
                <span className="sl">Case studies</span>
              </div>
              <div className="statrow">
                <span className="sn">{BOOK_COUNT}</span>
                <span className="sl">Book reviews</span>
              </div>
              <div className="statrow">
                <span className="sn">{PLAYLIST_COUNT}</span>
                <span className="sl">Playlists</span>
              </div>
              <div className="statrow">
                <span className="sn">₹0</span>
                <span className="sl">Forever</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </SidebarShell>
  );
}
