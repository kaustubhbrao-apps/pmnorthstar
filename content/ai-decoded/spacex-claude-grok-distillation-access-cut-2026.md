---
slug: spacex-claude-grok-distillation-access-cut-2026
title: "SpaceX Reportedly Used Claude to Train Grok. Distillation Is Now a Contract Fight"
excerpt: "The New York Times reports SpaceX engineers used Anthropic's Claude to improve Grok, then lost access. Musk disputes the framing. What operators should take from it."
metaTitle: "SpaceX, Claude and Grok: Model Distillation Explained for Operators"
primaryKeyword: "AI model distillation"
longTailKeywords:
  - "spacex anthropic claude grok"
  - "distillation terms of service"
  - "training on model outputs"
  - "ai api usage policy enforcement"
  - "ai vendor access cutoff"
  - "competitor use of ai models"
category: "The Business of AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2027-01-01"
faqs:
  - question: "What is distillation?"
    answer: >-
      Distillation means using one model's outputs as training data for another model. Anthropic's rules reportedly forbid using Claude to train competing models, which is why reports of it at a rival are contentious.
  - question: "What did the New York Times report?"
    answer: >-
      As summarized by outlets including Engadget and SiliconANGLE, the Times reported that SpaceX engineers used Claude to help improve Grok and that Anthropic's access restrictions were circumvented, after which access was cut. The account relies on unnamed sources.
  - question: "What does Musk say?"
    answer: >-
      Musk acknowledged briefly cutting off Anthropic models at SpaceX and Tesla over a dispute about tainted data, said access was restored within days, and called the Anthropic material a tiny fraction of Grok's training data.
  - question: "Why should a non-lab company care?"
    answer: >-
      If you build on a model API, your usage terms are enforceable and can be enforced fast. Know what your contract says about training, benchmarking, and competing products before a vendor asks.
---

Your model vendor can read its own terms of service, and it can turn off your access. That is the real lesson of the SpaceX–Anthropic story, whoever turns out to be right.

The facts are contested and rest on anonymous sourcing. But the outline is clear enough to act on.

## What was reported

According to coverage of a December 30 New York Times report, SpaceX engineers spent more than a year using Anthropic's Claude to improve xAI's Grok, and Anthropic's access restrictions were repeatedly circumvented. Per the summaries from SiliconANGLE and Engadget, the Times cited unnamed sources, including claims that hundreds of workers were involved and that outputs were at times fed directly into Grok.

SiliconANGLE reported that SpaceX suspended employees' access to Anthropic models over the distillation concerns. Reports differ on who pulled the trigger: the Times account describes complaints from Anthropic executives prompting SpaceX to shut projects down, while Musk said he was the one who briefly cut access at SpaceX and Tesla over a "tainted data" dispute. Reports say access was restored within days for Tesla and some SpaceX engineers, while those working on Grok training were permanently cut off.

Anthropic has not publicly commented on the specifics, per the coverage.

## The dispute over scale

Musk's side argues the amount was negligible. Reporting says he put Grok's training at roughly 130 trillion tokens and called the Anthropic material a "microscopic number of coding examples," and an investor put it at about 0.0001% of training data. Those are claims from interested parties and are not independently verified.

The scale argument is also partly beside the point. Usage terms generally don't carve out "small amounts." The question a vendor asks is whether you used its outputs to build a competing product, not how much.

## Why this matters beyond Musk

**Model outputs are contested property.** As frontier models generate more of the world's high-quality text and code, using them as training signal is the cheapest shortcut available. Labs have every incentive to police it, and detection is a solvable engineering problem for them.

**Access is leverage.** A vendor can cut off a customer mid-project. For a team whose workflow depends on one model, that's a business continuity risk, whether the cause is your own conduct or a dispute with a parent company.

**Big customers aren't exempt.** This involved a major customer relationship, and the reported outcome was still revocation for the teams involved. Expect tighter enforcement, not looser.

## What to do

Read your API terms for clauses on training, benchmarking, and competing products. If you fine-tune smaller models on a vendor's outputs, get that checked by counsel first. Log which internal teams use which keys, because an access problem in one group can cascade to others. And keep a fallback provider ready.

## The takeaway

Whatever the final facts, the story shows the market's direction: outputs of leading models are treated as protected inputs, and vendors will enforce. Build your AI strategy on terms you've read, not terms you assume.

## Frequently asked questions

**What is distillation?**
Distillation means using one model's outputs as training data for another model. Anthropic's rules reportedly forbid using Claude to train competing models, which is why reports of it at a rival are contentious.

**What did the New York Times report?**
As summarized by outlets including Engadget and SiliconANGLE, the Times reported that SpaceX engineers used Claude to help improve Grok and that Anthropic's access restrictions were circumvented, after which access was cut. The account relies on unnamed sources.

**What does Musk say?**
Musk acknowledged briefly cutting off Anthropic models at SpaceX and Tesla over a dispute about tainted data, said access was restored within days, and called the Anthropic material a tiny fraction of Grok's training data.

**Why should a non-lab company care?**
If you build on a model API, your usage terms are enforceable and can be enforced fast. Know what your contract says about training, benchmarking, and competing products before a vendor asks.

## Sources

- SiliconANGLE: [Report: SpaceX suspended employees' access to Anthropic models over AI distillation](https://siliconangle.com/2026/12/30/report-spacex-suspended-employees-access-to-anthropic-models-over-ai-distillation/)
- Engadget: [SpaceX reportedly used Anthropic's AI models to train Grok](https://www.engadget.com/2360256/spacex-reportedly-used-anthropics-ai-models-to-train-grok/)
- Yahoo Finance, summarizing the New York Times report: [Musk reveals long-term Tesla deal with Anthropic after report SpaceX secretly used its AI to train Grok](https://finance.yahoo.com/technology/article/spacex-stopped-using-anthropics-ai-to-train-grok-after-getting-caught-nyt-reports-164029343.html)
- Philadelphia Inquirer: [How Elon Musk copied Anthropic's AI and got caught](https://www.inquirer.com/business/technology/ai-elon-musk-spacex-anthropic-openai-20261231.html)
- Interesting Engineering: [Did SpaceX steal Anthropic's code to train Grok? Musk responds](https://interestingengineering.com/ai-robotics/elon-musk-spacex-anthropic-grok-code-theft)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
