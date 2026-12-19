---
slug: google-ftc-1b-gemini-kids-ai-search-opt-out-2026
title: "Google's $1B FTC Deal Makes the AI Off Switch a Product Requirement"
excerpt: "The FTC's record $1B COPPA settlement with Google forces a non-AI version of Search for schools and parents. Every AI feature now needs an off switch."
metaTitle: "Google $1B FTC Settlement: What the AI Off Switch Means for Product Teams"
primaryKeyword: "Google FTC settlement Gemini children"
longTailKeywords:
  - "FTC COPPA Gemini settlement"
  - "Google AI Mode opt out schools"
  - "AI features on by default children's privacy"
  - "Google Search without AI Overviews"
  - "COPPA compliance AI products"
  - "AI product consent design"
category: "Enterprise AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-19"
faqs:
  - question: "What did the FTC say Google did wrong?"
    answer: >-
      According to the FTC, Google turned Gemini on by default for children under 13 without adequate parental notice or consent, in violation of the Children's Online Privacy Protection Rule. The FTC also alleged that parents and schools could not disable the Gemini-powered AI mode in Search, even though they could turn off the standalone Gemini chatbot.
  - question: "How much is the settlement and is it final?"
    answer: >-
      The FTC says the $1 billion penalty is the largest ever obtained for a violation of the COPPA Rule. The order is a proposed settlement that still has to be filed with and approved by a court, so treat the terms as proposed until that happens.
  - question: "What will schools and parents be able to do?"
    answer: >-
      Google says K-12 school administrators can choose a version of Search without AI Overviews, AI Mode or Lens, and parents can make the same change through Family Link. Under the FTC order, parents and schools also get a control to turn Gemini on and off, and Google may not charge more or retaliate against those who opt out. Google says the changes roll out in the coming months.
  - question: "What should product teams building AI features take from this?"
    answer: >-
      Treat consent and disable controls as core product requirements, not legal afterthoughts. If an AI feature is on by default for a population that includes minors, regulators can now point to a very large precedent, so design age-aware defaults and a real non-AI fallback before launch.
---

A regulator just put a $1 billion price tag on shipping AI on by default. And the remedy isn't a fine alone: it's a product spec.

If you build AI features into an existing product, read the settlement terms like a requirements doc.

## What actually happened

On December 16, the FTC announced that Google will pay a record $1 billion to settle charges that it violated children's privacy law by turning Gemini on by default for kids. The agency says it's the largest penalty ever obtained for a violation of the Children's Online Privacy Protection (COPPA) Rule, as reported by [Fortune](https://fortune.com/2026/12/16/what-is-the-google-ftc-1-billion-settlement-coppa-gemini-ai-mode-schools/), [CNBC](https://www.cnbc.com/2026/12/16/google-to-pay-1-billion-let-schools-opt-out-of-ai-mode-in-ftc-settlement.html) and [TechCrunch](https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/).

The FTC's allegations, per its [press release](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law): Gemini was enabled by default for under-13s without adequate parental notice or consent, and parents and schools could not turn off the Gemini-powered AI mode in Search the way they could the standalone chatbot. The order is proposed, not yet final.

## The remedy is a product spec

The money gets the headline. The product changes matter more for operators.

According to the reporting, Google says K-12 administrators can opt into a version of Search without AI Overviews, AI Mode or Lens, while keeping the Web, Images, Videos, News and Books tabs. Parents get the same choice through Family Link. The FTC order also reportedly requires an on/off control for Gemini, and bars Google from charging more or retaliating against people who pick the non-AI version. Google says rollout comes over the coming months.

Notice what that is: a first-class, supported, non-AI mode of the core product. Not a buried setting, not a degraded experience as punishment. That is a bar many AI roadmaps have never planned for.

## The real exposure is the default

The legal theory here is about defaults. The FTC didn't say AI in Search is unlawful. It said that switching it on for children without proper consent, with no way for guardians to switch it off, crossed the line.

That should worry anyone who retrofits AI into an existing surface. Most teams ship the opposite of what this order demands: AI on for everyone, opt-out hard or impossible, and no thought about whether minors are in the user base. If your product touches education, family accounts, or anything with a plausible under-13 audience, your default is now a liability question, not just a conversion question.

## Opt-out pressure won't stop at kids

Expect the precedent to travel. TechCrunch [reported](https://techcrunch.com/2026/12/18/eff-calls-on-google-to-let-everyone-turn-off-ai-in-search-launches-an-ai-removing-extension/) that the EFF is already calling on Google to extend the same off switch to everyone. Whether or not that happens, a precedent now exists that a non-AI version of a flagship product is a thing a regulator can demand.

For PMs, the practical reading: the cost of building a clean AI-off path later, under an order, is far higher than building it now. Retrofits under legal deadline are expensive, and they leave no room to design the fallback well.

## What I'd do this quarter

- Audit every AI feature for who can see it by default and whether minors could be in that population.
- Ship a real fallback, not a degraded one. If opting out means a worse product, expect that to be scrutinized.
- Separate consent flows from marketing flows. Parental consent is a distinct legal object.
- Make the control administrable at the organization level (school, workspace, enterprise), not just per user.

## The takeaway

The $1 billion is the attention-getter, but the durable lesson is design: AI on by default plus no off switch is now a documented enforcement theory with a record penalty attached. Build the switch, build the fallback, and treat consent as part of the feature, not a compliance ticket filed after launch.

## Frequently asked questions

**What did the FTC say Google did wrong?**
According to the FTC, Google turned Gemini on by default for children under 13 without adequate parental notice or consent, in violation of the Children's Online Privacy Protection Rule. The FTC also alleged that parents and schools could not disable the Gemini-powered AI mode in Search, even though they could turn off the standalone Gemini chatbot.

**How much is the settlement and is it final?**
The FTC says the $1 billion penalty is the largest ever obtained for a violation of the COPPA Rule. The order is a proposed settlement that still has to be filed with and approved by a court, so treat the terms as proposed until that happens.

**What will schools and parents be able to do?**
Google says K-12 school administrators can choose a version of Search without AI Overviews, AI Mode or Lens, and parents can make the same change through Family Link. Under the FTC order, parents and schools also get a control to turn Gemini on and off, and Google may not charge more or retaliate against those who opt out. Google says the changes roll out in the coming months.

**What should product teams building AI features take from this?**
Treat consent and disable controls as core product requirements, not legal afterthoughts. If an AI feature is on by default for a population that includes minors, regulators can now point to a very large precedent, so design age-aware defaults and a real non-AI fallback before launch.

## Sources

- FTC press release: [FTC Will Require Google to Pay Record $1 Billion to Settle Charges it Violated Children's Privacy Law by Turning its Gemini Service on by Default for Children](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law)
- CNBC: [Google to pay $1 billion, let schools opt out of AI mode in FTC settlement](https://www.cnbc.com/2026/12/16/google-to-pay-1-billion-let-schools-opt-out-of-ai-mode-in-ftc-settlement.html)
- Fortune: [Google will pay $1 billion in a record FTC settlement and let schools turn off AI in Search](https://fortune.com/2026/12/16/what-is-the-google-ftc-1-billion-settlement-coppa-gemini-ai-mode-schools/)
- TechCrunch: [Google will let schools switch off AI in Search after $1B FTC settlement](https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
