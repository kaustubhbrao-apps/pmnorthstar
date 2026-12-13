---
slug: "what-is-net-revenue-retention"
question: "What is net revenue retention (NRR)?"
shortAnswer: "Net revenue retention is the share of recurring revenue you keep from an existing group of customers over a period, usually a year, after adding expansion and subtracting downgrades and churn. Above 100% means your existing customers alone grow revenue, even before you sign anyone new."
category: "Metrics"
metaTitle: "What Is Net Revenue Retention (NRR)? Formula, Benchmarks and Pitfalls"
metaDescription: "Net revenue retention measures how much recurring revenue existing customers keep and add over time. The formula, what a good NRR looks like, and how PMs can move it."
keywords:
  - "what is net revenue retention"
  - "NRR formula"
  - "net dollar retention"
  - "good net revenue retention SaaS"
accentColor: "#059669"
relatedCaseStudyIds:
  - "cs-150"
  - "cs-2"
publishedAt: "2026-12-13"
updatedAt: "2026-12-13"
faqs:
  - question: "What is the difference between net and gross revenue retention?"
    answer: >-
      Gross revenue retention counts only what you lose to churn and downgrades, so it can never exceed 100%. Net revenue retention also adds expansion from upgrades, extra seats and higher usage, so it can go above 100%. Gross shows how leaky the bucket is. Net shows whether existing customers are growing.
  - question: "What is a good net revenue retention rate?"
    answer: >-
      It depends heavily on the customer segment. Products sold to large enterprises with usage or seat expansion often aim well above 100%, while products for small businesses, which churn more, can be healthy below that. The most useful comparison is against companies selling to the same kind of customer at a similar price.
  - question: "Is net revenue retention the same as net dollar retention?"
    answer: >-
      Yes, in practice. Companies use net revenue retention, net dollar retention and dollar-based net expansion rate for the same idea, though each company defines its own exact calculation. Always read the definition before comparing two companies' figures.
---

## The formula

Take a group of customers at the start of a period, usually twelve months. Measure the recurring revenue they generated then. Twelve months later, measure what that same group generates now, ignoring any customers who joined in between.

NRR = (starting recurring revenue + expansion − contraction − churn) ÷ starting recurring revenue

If a group paid $100,000 a year ago, added $30,000 through upgrades and extra seats, lost $5,000 to downgrades and $10,000 to customers who left, its NRR is 115%. That group grew revenue by 15% with no new customers at all.

## Why it matters so much

NRR captures something few other metrics do: whether customers find more value in the product over time. A company with NRR above 100% grows even if new sales stall, because the existing base keeps expanding. That is why investors watch it closely and why companies with very high NRR tend to earn premium valuations.

Usage-based products show the effect most clearly. Snowflake reported a net revenue retention rate of 178% as of January 31, 2022, meaning its existing customers were spending far more than a year earlier as they ran more workloads on the platform. See the [Snowflake case study](/case-study/snowflake-separation-storage-compute) for how that model works, and [how to price a product](/answers/how-to-price-a-product) for the pricing side.

## What moves it

Three levers drive NRR, and product teams own most of them:

- **Expansion.** Seats, usage or higher tiers that grow naturally as the customer gets more value. Slack spread from one team to whole companies this way. Read the [Slack case study](/case-study/slack-gaming-pivot).
- **Contraction.** Downgrades often signal customers using only part of what they pay for. Packaging that matches real usage reduces it.
- **Churn.** Customers who leave entirely. Strong onboarding and fast time to value matter most here, as covered in [activation vs retention](/answers/activation-vs-retention).

## Common pitfalls

NRR can hide problems. A few large accounts expanding sharply can mask many small accounts quietly churning, so look at gross retention alongside it, and split both by segment. Price increases can lift NRR without any gain in value, which tends to show up later as churn. And because each company defines the metric slightly differently, comparing published figures across companies needs care.

## How to use it as a PM

Track NRR by cohort and by segment, not only as one company-wide number. Pair it with [churn rate](/answers/what-is-churn-rate) and [cohort analysis](/answers/what-is-cohort-analysis) to see where revenue grows and where it leaks. When planning features, ask which lever each one pulls: does it help customers expand, stop them from downgrading, or keep them from leaving? If the answer is none, it probably will not move the number that matters most for a recurring-revenue business.
