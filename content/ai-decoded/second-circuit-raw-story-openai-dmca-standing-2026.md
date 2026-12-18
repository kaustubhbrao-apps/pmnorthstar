---
slug: second-circuit-raw-story-openai-dmca-standing-2026
title: "The Second Circuit Just Reopened the Door on AI Training Lawsuits"
excerpt: "An appeals court revived Raw Story and AlterNet's DMCA claim against OpenAI. It's a standing ruling, not a verdict, but it changes the risk math for AI data."
metaTitle: "Raw Story v. OpenAI: What the Second Circuit Ruling Means for AI Builders"
primaryKeyword: "Raw Story OpenAI Second Circuit"
longTailKeywords:
  - "DMCA copyright management information AI training"
  - "OpenAI copyright lawsuit appeal 2026"
  - "AI training data legal risk"
  - "text extraction copying standing"
  - "publishers vs AI companies lawsuits"
  - "AI data provenance compliance"
category: "The Business of AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-18"
faqs:
  - question: "What did the Second Circuit actually decide?"
    answer: >-
      According to reports, a divided panel ruled that Raw Story and AlterNet plausibly have standing to pursue a DMCA claim over removed copyright management information, and sent the case back to the trial court. It did not rule on whether OpenAI broke the law.
  - question: "Does this mean OpenAI lost?"
    answer: >-
      No. The ruling vacated a dismissal and lets the case continue. Liability, damages and the merits are all still undecided, and the publishers are expected to amend their complaint on remand.
  - question: "Why does text extraction matter?"
    answer: >-
      Reports say the court accepted the publishers' theory that the process of pulling text out of articles, and stripping bylines and similar metadata, involved making copies. That copying was enough, at this stage, to support standing.
  - question: "What should teams building on AI models do now?"
    answer: >-
      Treat data provenance as a product requirement. Keep records of where training and retrieval content came from, whether attribution metadata is preserved, and what your vendors will indemnify. Do not assume the legal picture is settled in either direction.
---

An appeals court just told AI companies that "they have no standing" is not a safe place to hide. It is not a loss for OpenAI yet. It is a reminder that the training-data question is going to be answered in courtrooms, one narrow ruling at a time.

## What happened

According to reporting from Bloomberg Law and TheWrap, the US Court of Appeals for the Second Circuit revived a lawsuit brought by digital news outlets Raw Story and AlterNet against OpenAI. Reports date the decision to early December and describe a 2-1 split. A lower court had dismissed the case, and a judge later declined to reconsider.

The claim is under the Digital Millennium Copyright Act, not a straight copyright-infringement theory. The publishers allege OpenAI removed copyright management information, such as bylines and similar attribution details, from their articles while assembling training data for ChatGPT.

The appeals court did not decide whether that happened or whether it was illegal. Coverage consistently stresses that the ruling concerns standing: whether the publishers have alleged a concrete enough harm to be in court at all. The answer, at least for now, is yes, and the case returns to the trial court.

## Why the "text extraction" detail matters

The most interesting part, per TechTimes and others, is the reasoning. The publishers argued that the software used to strip attribution also made unauthorized copies during text extraction. Reports say the court accepted that copying as a basis for standing.

For operators, that is a quiet but meaningful shift. The preprocessing step, the unglamorous pipeline stage where scraped pages become clean training text, is now a place where legal exposure can be argued to arise. Teams tend to think about risk at the model output or at the dataset license. This case points at the middle.

## Standing is not the story. Cost is.

It is tempting to dismiss a procedural ruling. Don't. Most of the leverage in litigation like this comes from surviving early motions. A case that gets past dismissal means discovery, legal fees, and a longer window of uncertainty, all of which change how a company prices risk and how customers behave in procurement.

If you sell AI features into publishing, media, or any content-heavy enterprise, expect your buyers' legal teams to ask sharper questions. "What is your model trained on?" is about to get followed by "and what did you do to the metadata?"

## What to do about it

I would not change strategy over one appellate panel. I would change habits:

**Log provenance.** If you fine-tune, build retrieval corpora, or scrape, know where each source came from and keep the record. It is cheap now and very expensive to reconstruct later.

**Preserve attribution where you can.** Stripping bylines and source tags is often an engineering convenience. This case suggests it may also be a liability. If attribution survives your pipeline, you have one fewer argument to lose.

**Read your vendor indemnities.** Know exactly what your model provider covers, and whether the coverage extends to the outputs and use cases you actually ship.

**Watch the remand.** The publishers can amend their claim. How the trial court treats the amended complaint will tell us more than this ruling does.

## The takeaway

This is a procedural win for publishers, not a precedent on whether training is lawful. But it keeps a DMCA route alive that many assumed was closed, and it points scrutiny at data preprocessing. Treat provenance as a first-class product requirement, not a legal afterthought, and don't build a business case that depends on a single court's silence.

## Frequently asked questions

**What did the Second Circuit actually decide?**
According to reports, a divided panel ruled that Raw Story and AlterNet plausibly have standing to pursue a DMCA claim over removed copyright management information, and sent the case back to the trial court. It did not rule on whether OpenAI broke the law.

**Does this mean OpenAI lost?**
No. The ruling vacated a dismissal and lets the case continue. Liability, damages and the merits are all still undecided, and the publishers are expected to amend their complaint on remand.

**Why does text extraction matter?**
Reports say the court accepted the publishers' theory that the process of pulling text out of articles, and stripping bylines and similar metadata, involved making copies. That copying was enough, at this stage, to support standing.

**What should teams building on AI models do now?**
Treat data provenance as a product requirement. Keep records of where training and retrieval content came from, whether attribution metadata is preserved, and what your vendors will indemnify. Do not assume the legal picture is settled in either direction.

## Sources

- Bloomberg Law: [OpenAI's Win Overturned in News Outlets' Copyright Appeal](https://news.bgov.com/ip-law/openai-win-in-news-outlets-copyright-case-overturned-on-appeal-48)
- TheWrap: [US Appeals Court Reopens News Outlets' Copyright Suit Against OpenAI](https://www.thewrap.com/industry-news/public-policy-legal/us-appeals-court-revives-media-copyright-suit-openai/)
- Tech Times: [Appeals court revives Raw Story OpenAI lawsuit](https://www.techtimes.com/articles/332291/20261207/appeals-court-revives-raw-story-openai-lawsuit-byline-stripping-text-extraction-may-copying.htm)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
