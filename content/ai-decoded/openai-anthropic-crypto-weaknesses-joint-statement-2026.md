---
slug: openai-anthropic-crypto-weaknesses-joint-statement-2026
title: "OpenAI and Anthropic Just Told Us Their Unreleased Models Found Cracks in Internet Cryptography"
excerpt: "Two rival labs independently found weaknesses in the math behind online encryption, told Washington first, and are tightening safeguards. What operators should do now."
metaTitle: "OpenAI and Anthropic AI Models Found Cryptography Weaknesses: What It Means"
primaryKeyword: "AI models cryptography weaknesses"
longTailKeywords:
  - "OpenAI Anthropic joint statement cryptography"
  - "post-quantum cryptography migration plan"
  - "AI found encryption flaws"
  - "frontier model dual-use risk"
  - "crypto agility for startups"
  - "AI cybersecurity capabilities 2026"
category: "Enterprise AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-11"
faqs:
  - question: "What did OpenAI and Anthropic announce?"
    answer: >-
      In a joint statement dated December 5, 2026, the two companies said researchers at each lab, while testing unreleased frontier models, independently found weaknesses in the mathematics underlying some internet cryptography. They reported the findings to the US government and said the issues are not an immediate public danger.
  - question: "Is my encrypted data at risk right now?"
    answer: >-
      According to the companies, no. They describe the weaknesses as having always existed in the underlying math rather than as new breaks, and they say there is no urgent threat. The statement did not name the affected algorithms, so nobody outside the labs can yet say which systems are most exposed.
  - question: "Which models found the flaws?"
    answer: >-
      The statement did not identify the unreleased models or say how much of the discovery work the models did versus human researchers. Separately, Anthropic reported in July 2026 that its Claude Mythos Preview model produced new attacks on the HAWK and AES algorithms, which the companies say is unrelated.
  - question: "What should a product team do about it?"
    answer: >-
      Inventory where your product depends on cryptography, confirm you can swap algorithms without a rewrite, and put post-quantum and crypto-agility work on the roadmap. Treat the announcement as a reason to start planning, not as a reason to panic.
---

Two direct competitors just issued a joint statement. That alone should get your attention.

The substance is more unusual still: their unreleased models found weaknesses in the math that protects the internet.

## What was actually disclosed

According to [OpenAI's joint statement](https://openai.com/index/joint-statement-recent-advances-cryptography/) and AP coverage carried by outlets such as [ITV](https://www.itv.com/news/2026-12-05/openai-and-anthropics-ai-models-found-weaknesses-in-some-of-the-ways-data-is-protected-online) and [NY1](https://ny1.com/nyc/all-boroughs/ap-top-news/2026/12/05/ai-models-from-anthropic-and-openai-found-weaknesses-in-some-of-the-ways-data-is-protected-online), researchers at OpenAI and Anthropic each found weaknesses in some of the mathematics behind online encryption while testing unreleased models. They reported the findings to the US government. Both companies say the weaknesses are not an urgent danger and have been present in the underlying math all along rather than being newly created breaks.

What they did not say matters just as much. As [BankInfoSecurity](https://www.bankinfosecurity.com/openai-anthropic-uncover-cryptographic-weaknesses-a-33630) and other outlets noted, the statement does not name the affected algorithms or the unreleased models, and it does not explain how much of the discovery the models did on their own. Treat any article that tells you exactly which cipher is "broken" as speculation.

## The signal is the coordination, not the cryptography

The cryptography details are deliberately thin. The behavior is the news. Two labs that compete on every benchmark and every enterprise deal chose to disclose together, notify government first, and say publicly that they are adding safeguards so their commercial and internal models cannot help build new attacks on widely used cryptography.

That is a dual-use capability being managed in public. For a PM, the lesson is that frontier-model capability in security-relevant domains is now a release-gating question, not a footnote. The companies say they test models' cryptographic abilities before release. Expect more launches to arrive with staged access and capability-specific safeguards, a pattern we covered in [GPT-6's cyber-gated release](/ai-decoded/gpt-6-cyber-gated-release-2026).

## Both labs are migrating their own infrastructure

The statement also says the companies are accelerating their own move to newer encryption, with critical systems finishing earlier. Reporting on the statement says they are aiming to complete the migration of their own infrastructure in the first half of 2027.

Read that as a planning benchmark. If the organizations closest to the research are moving on that timeline, a customer-facing product with long-lived encrypted data has little excuse to wait. This also fits the broader backdrop AP noted: the NSA has urged institutions to prepare for future quantum attacks, and US and UK authorities are targeting quantum-resistant encryption by 2031. See our earlier look at [the NSA's post-quantum warning](/ai-decoded/nsa-post-quantum-ai-cryptanalysis-warning-2026).

## What operators should do this quarter

You do not need to rip out TLS. You do need to find out whether you could.

- **Inventory cryptographic dependencies.** Know which services, vendors, and data stores depend on which algorithms and key sizes.
- **Test crypto agility.** If swapping an algorithm means a multi-quarter rewrite, that is your real risk.
- **Prioritize long-lived secrets.** Data that must stay confidential for years is the data most worth protecting early.
- **Ask vendors for their migration timeline.** Make post-quantum and algorithm-replacement plans a procurement question, as in any [enterprise AI procurement](/ai-decoded/enterprise-ai-procurement-2026) review.

## What we do not know yet

Be honest about the gaps. We do not know which algorithms are affected, whether details will be published later, or how a responsible-disclosure window will play out. Until more is released, hedge: the companies' own framing is "real but not urgent," and a measured response beats a scramble.

## The takeaway

The headline is not "encryption is broken." It is that frontier models are now good enough at mathematics to surface flaws that human researchers had not, and that the labs are choosing to manage that capability jointly and quietly with governments first. If you build on the internet, your job is simple: know your cryptographic footprint, make it swappable, and start the migration conversation now.

## Frequently asked questions

**What did OpenAI and Anthropic announce?**
In a joint statement dated December 5, 2026, the two companies said researchers at each lab, while testing unreleased frontier models, independently found weaknesses in the mathematics underlying some internet cryptography. They reported the findings to the US government and said the issues are not an immediate public danger.

**Is my encrypted data at risk right now?**
According to the companies, no. They describe the weaknesses as having always existed in the underlying math rather than as new breaks, and they say there is no urgent threat. The statement did not name the affected algorithms, so nobody outside the labs can yet say which systems are most exposed.

**Which models found the flaws?**
The statement did not identify the unreleased models or say how much of the discovery work the models did versus human researchers. Separately, Anthropic reported in July 2026 that its Claude Mythos Preview model produced new attacks on the HAWK and AES algorithms, which the companies say is unrelated.

**What should a product team do about it?**
Inventory where your product depends on cryptography, confirm you can swap algorithms without a rewrite, and put post-quantum and crypto-agility work on the roadmap. Treat the announcement as a reason to start planning, not as a reason to panic.

## Sources

- OpenAI, [Joint statement on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- Associated Press via ITV, [AI models from Anthropic and OpenAI found weaknesses in some of the ways data is protected online](https://www.itv.com/news/2026-12-05/openai-and-anthropics-ai-models-found-weaknesses-in-some-of-the-ways-data-is-protected-online)
- Associated Press via NY1, [same story](https://ny1.com/nyc/all-boroughs/ap-top-news/2026/12/05/ai-models-from-anthropic-and-openai-found-weaknesses-in-some-of-the-ways-data-is-protected-online)
- BankInfoSecurity, [OpenAI, Anthropic uncover cryptographic weaknesses](https://www.bankinfosecurity.com/openai-anthropic-uncover-cryptographic-weaknesses-a-33630)
- Digital Trends, [OpenAI and Anthropic stop sharing cryptography research after discovering weaknesses](https://digitaltrends.com/computing/openai-and-anthropic-stop-sharing-cryptography-research-after-discovering-weaknesses-in-internet-security)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
