---
slug: ny-illinois-frontier-ai-laws-take-effect-2027
title: "New York and Illinois Frontier AI Laws Go Live Today: What Builders Should Do"
excerpt: "New York's RAISE Act and Illinois' AI Safety Measures Act take effect January 1, 2027. The burden lands on frontier labs, but the diligence questions land on you."
metaTitle: "NY RAISE Act and Illinois AI Safety Law Take Effect: A Builder's Guide"
primaryKeyword: "frontier AI laws 2027"
longTailKeywords:
  - "New York RAISE Act effective date"
  - "Illinois Artificial Intelligence Safety Measures Act"
  - "state AI safety laws 2027"
  - "frontier developer disclosure requirements"
  - "AI vendor due diligence state law"
  - "California SB 53 New York Illinois comparison"
category: "Enterprise AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2027-01-02"
faqs:
  - question: "Which state frontier AI laws took effect on January 1, 2027?"
    answer: >-
      New York's Responsible AI Safety and Education (RAISE) Act and Illinois' Artificial Intelligence Safety Measures Act (SB 315) both take effect January 1, 2027, according to law-firm alerts and the New York governor's office. California's comparable frontier law, TFAIA, took effect a year earlier, on January 1, 2026.
  - question: "Do these laws apply to startups that build on top of AI models?"
    answer: >-
      Not directly. Both laws are aimed at developers of frontier models, with thresholds based on training compute and spend (New York) or revenue (Illinois, reportedly $500 million a year). Most startups are downstream customers. The practical effect for you is indirect, in the documents and incident reporting your model vendors now have to produce.
  - question: "Does Illinois require independent audits of AI developers?"
    answer: >-
      Yes, but not yet. Law-firm summaries, including Skadden's, describe Illinois as the first state to mandate independent third-party audits of large frontier developers. The disclosure duties start January 1, 2027, while the audit obligation begins January 1, 2028, or later if a developer qualifies later.
  - question: "What should a product team do this quarter?"
    answer: >-
      Ask your model vendors for their published safety frameworks and incident-reporting commitments, record which model versions your product depends on, and add a line to your vendor review about state-law compliance. You are not the regulated party, but procurement and enterprise customers will start asking you about it.
---

The first big state AI safety laws with real dates attached have arrived. They regulate the labs, but the paperwork will reach your vendor review.

New York and Illinois both put frontier-model rules into force on January 1, 2027. If you ship on top of someone else's model, this is a procurement story more than a legal one.

## What actually took effect

New York's RAISE Act was signed in December 2025, according to law-firm analyses, and then reworked through a chapter amendment in 2026. The version now in force takes effect January 1, 2027. Per the law-firm summaries, it covers "large developers" of frontier models, defined by training compute and more than $100 million in aggregate compute spend. It requires written safety protocols, published risk documentation, and reporting of safety incidents. Those summaries describe fines of up to $1 million for a first violation and $3 million for later ones. Check the statute text before relying on the exact numbers.

Illinois went a step further. Governor Pritzker signed SB 315, the Artificial Intelligence Safety Measures Act, on July 6, 2026, per the Chicago Sun-Times and law-firm alerts. Starting January 1, 2027, large frontier developers must have a current disclosure statement on file before developing, deploying, or operating a frontier model in the state. The law covers developers with more than $500 million in annual revenue. California's equivalent, TFAIA, has been in force since January 1, 2026.

## Illinois is the one to watch

Illinois is described by Skadden and others as the first state to require independent third-party audits of large frontier developers. Those audits don't begin on day one. The obligation starts January 1, 2028, or 90 days after a developer first qualifies, whichever is later. A summary and a redacted report must be posted publicly and sent to state agencies.

That matters because an audit is a different kind of artifact from a self-published safety framework. A lab can write its own framework in its own voice. An auditor's report is a third party's opinion, and enterprise buyers trust it more.

## Why a PM should care about a law that doesn't apply to you

You're almost certainly not a "large developer." The laws still reach you through three routes.

**Your customers will ask.** Enterprise security questionnaires already ask about model provenance and vendor risk. Expect a new line asking whether your underlying model providers comply with frontier-AI disclosure laws. You need a ready answer and a link.

**Incident reporting creates a public record.** New York's rules reportedly set a 72-hour window for reporting critical safety incidents to the state, and 24 hours when there is imminent risk of death or serious injury. When a vendor files one, your customers may hear about it before you do. Decide in advance who on your team monitors vendor disclosures.

**Model dependency becomes a compliance fact.** If your product's behavior depends on a specific model version, you need to know which version, from which vendor, under which published framework. Teams that route across several providers have it easiest. Teams hard-wired to one lab have the least room to move if that vendor's compliance posture changes.

## A patchwork, not a standard

Three states now have frontier-developer transparency laws with different triggers. New York uses compute and spend. Illinois uses revenue and adds audits. California came first. Law-firm commentary notes that New York's amended law lines up more closely with California's framework. That convergence helps the labs, which can build one compliance program and adapt it. It doesn't settle the bigger question of whether Washington will preempt the states. The search coverage I reviewed mentioned a federal executive order aimed at curbing state AI laws, but I haven't verified its current legal status, so treat that as unresolved.

## The takeaway

Today's laws regulate frontier labs, not you. But they turn vendor safety claims into filed documents, audit reports, and incident notices, and your buyers will read them.

This quarter, do three things. Inventory which models your product depends on. Collect each vendor's published safety framework. Write a short, accurate answer for the question "how do your model providers comply with state frontier-AI laws?" Small teams that do this early will answer security reviews faster than those who scramble later.

## Frequently asked questions

**Which state frontier AI laws took effect on January 1, 2027?**
New York's Responsible AI Safety and Education (RAISE) Act and Illinois' Artificial Intelligence Safety Measures Act (SB 315) both take effect January 1, 2027, according to law-firm alerts and the New York governor's office. California's comparable frontier law, TFAIA, took effect a year earlier, on January 1, 2026.

**Do these laws apply to startups that build on top of AI models?**
Not directly. Both laws are aimed at developers of frontier models, with thresholds based on training compute and spend (New York) or revenue (Illinois, reportedly $500 million a year). Most startups are downstream customers. The practical effect for you is indirect, in the documents and incident reporting your model vendors now have to produce.

**Does Illinois require independent audits of AI developers?**
Yes, but not yet. Law-firm summaries, including Skadden's, describe Illinois as the first state to mandate independent third-party audits of large frontier developers. The disclosure duties start January 1, 2027, while the audit obligation begins January 1, 2028, or later if a developer qualifies later.

**What should a product team do this quarter?**
Ask your model vendors for their published safety frameworks and incident-reporting commitments, record which model versions your product depends on, and add a line to your vendor review about state-law compliance. You are not the regulated party, but procurement and enterprise customers will start asking you about it.

## Sources

Reporting and analysis drawn from:

- [Governor Hochul announces next steps to regulate major AI developers (New York Governor's Office)](https://governor.ny.gov/news/ai-safety-governor-hochul-announces-next-steps-regulate-major-ai-developers-and-protect-new)
- [New York Finalizes RAISE Act for Frontier AI Models; Law Takes Effect January 1, 2027 (Wiley)](https://www.wiley.law/alert-New-York-Finalizes-RAISE-Act-for-Frontier-AI-Models-Law-Takes-Effect-January-1-2027)
- [NY Overhauls Transparency and Governance Requirements for Frontier AI Developers (Davis Wright Tremaine)](https://www.dwt.com/blogs/artificial-intelligence-law-advisor/2026/04/ny-overhauls-frontier-ai-transparency-law)
- [Illinois Enacts AI Safety Law, Becoming First State to Mandate Independent Third-Party Audits of Frontier AI Developers (Skadden)](https://www.skadden.com/insights/publications/2026/07/illinois-enacts-ai-safety-law-becoming-first-state)
- [Gov. JB Pritzker signs Illinois AI regulations into law (Chicago Sun-Times)](https://chicago.suntimes.com/politics/2026/07/06/ai-regulations-illinois-law-pritzker-signed)
- [5 state AI laws to watch in 2027 (CIO Dive)](https://www.ciodive.com/news/5-state-ai-laws-to-watch-in-2027/886623/)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
