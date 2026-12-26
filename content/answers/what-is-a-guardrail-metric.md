---
slug: "what-is-a-guardrail-metric"
question: "What is a guardrail metric?"
shortAnswer: "A guardrail metric is a measure you monitor during an experiment or launch to make sure the change isn't causing harm elsewhere, even if your main success metric improves. It defines what you're not willing to trade away to win."
category: "Metrics"
metaTitle: "What Is a Guardrail Metric? Definition, Examples and How to Choose Them"
metaDescription: "A guardrail metric protects the things you must not break while optimizing a goal metric. What they are, examples, how to choose them and set thresholds."
keywords:
  - "what is a guardrail metric"
  - "guardrail metrics A/B testing"
  - "counter metrics"
  - "experiment guardrails"
accentColor: "#0F766E"
relatedCaseStudyIds:
  - "cs-72"
  - "cs-14"
updatedAt: "2026-12-25"
publishedAt: "2026-12-25"
faqs:
  - question: "What is the difference between a success metric and a guardrail metric?"
    answer: >-
      A success metric is the one you are trying to improve, such as signup
      conversion. A guardrail is one you are trying not to harm, such as
      retention, page speed or support tickets. A test can win on the first and
      still be rejected because it breaks the second.
  - question: "How many guardrail metrics should an experiment have?"
    answer: >-
      Few. Two to five is typical. Each extra metric raises the odds of a false
      alarm from random noise, so choose the ones tied to real risks such as
      revenue, retention, performance and user trust.
  - question: "Are guardrail metrics the same as counter metrics?"
    answer: >-
      In practice, yes. The terms are often used interchangeably. Both describe
      measures that check whether optimizing one thing is quietly damaging
      another.
---

## The idea

Every optimization has a shadow. Make signup shorter and more people sign up, but maybe fewer of them are the right people. Add a pop-up and clicks rise, but so do complaints. A guardrail metric is how you look at that shadow on purpose, before it surprises you.

You pick a **success metric** that the change is meant to move, and a small set of **guardrails** that must not get meaningfully worse. The decision rule becomes: ship if the success metric improves and no guardrail is breached.

## Common examples

- **Quality of the outcome:** paid conversion or activation, when the success metric is raw signups.
- **Longer-term health:** 30- or 90-day retention, churn, repeat purchase.
- **Trust and satisfaction:** support ticket volume, refund or return rate, NPS or CSAT.
- **Technical performance:** page load time, error rate, app crashes.
- **Revenue and cost:** revenue per user, infrastructure cost, margin.

## How to choose them

Start from the question "how could this change go wrong?" and pick the metrics that would reveal it. Tie them to the things the business cannot afford to lose, often your [north star metric](/answers/what-is-a-north-star-metric) or a close proxy. Define them in the experiment plan before the test starts, not after you see results, so you can't rationalize a harmful win.

## Setting thresholds

Decide in advance how much movement counts as a breach. Guardrails are usually about harm, so you typically care about a one-sided threshold, such as "retention may not drop by more than a small agreed amount". Remember that a guardrail with too little data can't detect real harm. Check that your sample can see a meaningful drop, as covered in [what is A/B testing](/answers/what-is-ab-testing).

## Common mistakes

- **Too many guardrails.** Chance alone will flag something, and teams start ignoring alerts.
- **Short-term guardrails for long-term harm.** Some damage, like churn, shows up weeks later, so a test that ends early may miss it.
- **Choosing them after the fact.** This turns a safeguard into a story.
- **Ignoring them when the headline wins.** The point is that they can veto a ship decision.
