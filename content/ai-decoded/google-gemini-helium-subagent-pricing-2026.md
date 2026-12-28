---
slug: google-gemini-helium-subagent-pricing-2026
title: "Gemini Helium Is Google's Bet on Cheap Subagents, Not Smarter Chatbots"
excerpt: "Google replaced Gemini Hydrogen with Helium at the same price, pitching it as the workhorse under a bigger planner model. Here's what that means for your agent costs."
metaTitle: "Gemini Helium Decoded: Pricing, Positioning and What It Means for Agent Builders"
primaryKeyword: "Gemini Helium"
longTailKeywords:
  - "Gemini Helium pricing"
  - "Gemini Helium vs Hydrogen"
  - "AI subagent model cost"
  - "cheap model for agents"
  - "Gemini Helium API"
  - "planner and subagent architecture"
category: "Agents"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-28"
faqs:
  - question: "What is Gemini Helium?"
    answer: >-
      Gemini Helium is a Google model launched on December 18, 2026 as a faster, cheaper replacement for Gemini Hydrogen. Reports say it is aimed at high-volume work and at subagents that execute tasks under a larger planning model, and that it is rolling out in the Gemini app, Gemini API, Google AI Studio and Antigravity.
  - question: "How much does Gemini Helium cost?"
    answer: >-
      Several outlets report standard pricing of $1.50 per million input tokens and $7.50 per million output tokens, the same as Hydrogen. Batch and flex tiers are reportedly discounted. Confirm current rates on Google's pricing page before budgeting, since tiers and thinking levels change the effective cost.
  - question: "Are the benchmark claims reliable?"
    answer: >-
      Treat them cautiously. Most performance figures come from Google's own tests, and independent Artificial Analysis scores are reported differently depending on the thinking level tested. Run your own evaluation on your real tasks before switching production traffic.
  - question: "Should I migrate from Hydrogen to Helium?"
    answer: >-
      If you're on Hydrogen and the price is unchanged, a test migration is low risk and worth running. Compare quality, latency and total tokens per completed task on your own workload, and keep the ability to roll back.
---

Google swapped out its everyday model one month after launching it, and kept the price the same. That's not a model story. It's a cost-structure story.

Gemini Helium arrived on December 18, 2026, and the pitch is less "smarter" than "cheaper to run a lot of."

## What Google shipped

According to [Google's launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) and coverage from [9to5Google](https://9to5google.com/2026/12/18/gemini-helium/), [The New Stack](https://thenewstack.io/google-gemini-helium-model/) and [Constellation Research](https://www.constellationr.com/insights/news/google-launches-gemini-helium-steps-ai-model-cadence), Helium replaces Gemini Hydrogen as a faster, cheaper model for everyday and high-volume tasks. Coverage describes it rolling out through the Gemini app, Gemini API, Google AI Studio, Antigravity and Gemini for business.

Pricing reported by multiple outlets is $1.50 per million input tokens and $7.50 per million output tokens, unchanged from Hydrogen, with a 1 million-token context window. Check Google's pricing page for current tiers.

## The architecture hint

The most telling detail is positioning. Reports say Google pitches Helium as a subagent: a larger model such as Gemini Neon plans the work, and a fleet of Helium instances executes it.

That matches how production agents are increasingly built. One expensive model decomposes the goal; many cheap workers do searching, extraction, drafting and checking. Cost scales with the workers, so the worker model's price and token efficiency dominate your bill.

Google's claim, as reported, is that Helium matches Hydrogen's top intelligence score at its default thinking setting while using over 40% fewer output tokens. If that holds on your tasks, it's a cost cut without a price cut, since you pay per token and Helium emits fewer of them.

## Read the benchmarks carefully

Here's where discipline matters. Most performance numbers come from Google's own tests. Independent Artificial Analysis figures are reported inconsistently across outlets, with scores that depend on whether the test used a high or xhigh thinking level. At the top setting, reports put Helium in the mid-50s on the index against about 50 for Hydrogen; at the default level, TechTimes reports parity with Hydrogen's top score.

The lesson: a leaderboard number tells you little about your workload. A cheaper model that needs more retries or produces subtly worse tool calls can cost more per finished task than a pricier one.

## What operators should do

**Measure cost per completed task.** Price per token is the wrong denominator. Track tokens, retries and failures end to end.

**Test the planner/worker split.** If you run one large model for everything, try routing the repetitive steps to a cheaper worker and compare outcomes.

**Plan for fast model churn.** Hydrogen shipped roughly a month before it was replaced, per coverage. Don't hard-code model names deep in your product; keep them in config and keep an eval suite ready to re-run.

## The takeaway

Helium is a signal that the competitive edge is shifting from the single smartest model to the cheapest reliable worker inside an agent system. Don't switch on Google's numbers. Run your own eval, measure cost per task, and keep your model choice a one-line change, because the next replacement is probably a month away.

## Frequently asked questions

**What is Gemini Helium?**
Gemini Helium is a Google model launched on December 18, 2026 as a faster, cheaper replacement for Gemini Hydrogen. Reports say it is aimed at high-volume work and at subagents that execute tasks under a larger planning model, and that it is rolling out in the Gemini app, Gemini API, Google AI Studio and Antigravity.

**How much does Gemini Helium cost?**
Several outlets report standard pricing of $1.50 per million input tokens and $7.50 per million output tokens, the same as Hydrogen. Batch and flex tiers are reportedly discounted. Confirm current rates on Google's pricing page before budgeting, since tiers and thinking levels change the effective cost.

**Are the benchmark claims reliable?**
Treat them cautiously. Most performance figures come from Google's own tests, and independent Artificial Analysis scores are reported differently depending on the thinking level tested. Run your own evaluation on your real tasks before switching production traffic.

**Should I migrate from Hydrogen to Helium?**
If you're on Hydrogen and the price is unchanged, a test migration is low risk and worth running. Compare quality, latency and total tokens per completed task on your own workload, and keep the ability to roll back.

## Sources

- Google, "Introducing Gemini Helium": [blog.google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
- 9to5Google, Gemini Helium launch coverage: [9to5google.com](https://9to5google.com/2026/12/18/gemini-helium/)
- The New Stack, Gemini Helium: [thenewstack.io](https://thenewstack.io/google-gemini-helium-model/)
- Constellation Research, "Google launches Gemini Helium, steps up AI model cadence": [constellationr.com](https://www.constellationr.com/insights/news/google-launches-gemini-helium-steps-ai-model-cadence)
- TechTimes, Helium vs Hydrogen token pricing: [techtimes.com](https://www.techtimes.com/articles/332814/20261220/gemini-helium-debuts-gemini-hydrogens-token-price-37-savings-come-lower-thinking-level.htm)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
