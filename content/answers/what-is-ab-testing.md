---
slug: "what-is-ab-testing"
question: "What is A/B testing?"
shortAnswer: "A/B testing is a controlled experiment where you randomly split users between the current version of a product (A) and a changed version (B), then compare a chosen metric to see whether the change caused a real difference. It replaces opinion with measured cause and effect."
category: "Metrics"
metaTitle: "What Is A/B Testing? How It Works, Sample Size and Common Mistakes"
metaDescription: "A/B testing randomly splits users between two versions to measure whether a change really moves a metric. How it works, how long to run a test, and the mistakes PMs make."
keywords:
  - "what is A/B testing"
  - "A/B test explained"
  - "split testing for product managers"
  - "statistical significance A/B test"
accentColor: "#7C3AED"
relatedCaseStudyIds:
  - "cs-72"
  - "cs-166"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
faqs:
  - question: "How long should an A/B test run?"
    answer: >-
      Until it reaches the sample size you calculated before starting, and for at least one full weekly cycle so weekday and weekend behavior are both included. Many teams run tests for one to four weeks. Stopping the moment results look significant inflates false positives.
  - question: "What is statistical significance in an A/B test?"
    answer: >-
      It is a check on whether the difference you saw is likely to be real rather than random noise. A common threshold is a p-value below 0.05, meaning that if the change had no effect, a difference this large would show up less than 5% of the time. It does not tell you how big or how valuable the effect is.
  - question: "What is the difference between A/B testing and multivariate testing?"
    answer: >-
      An A/B test compares whole versions, usually one change at a time. A multivariate test changes several elements at once and measures each combination, which can show how elements interact but needs far more traffic to reach a reliable result.
---

## How it works

You pick one change, such as a new checkout button, a shorter signup form or a different price page. Users are randomly assigned to see either the current version (the control, A) or the new one (the variant, B). Because the split is random, the two groups are alike in every way except the change. So if the variant's conversion rate ends up meaningfully higher, the change is the most likely cause.

That is the whole power of the method. Dashboards show what happened. A randomized experiment shows why.

## Why it matters

Ideas that look obviously good often do nothing, and small ideas sometimes win big. Ron Kohavi and Stefan Thomke wrote in [Harvard Business Review](https://exp-platform.com/hbr-the-surprising-power-of-online-experiments/) that at Google and Bing only about 10% to 20% of experiments produce positive results. They also describe a Bing change to how ad headlines were displayed. It sat in the backlog for more than six months as a low priority, then an engineer tested it and found a 12% revenue increase, worth more than $100 million a year in the US alone.

Teams that test regularly stop arguing about opinions and start learning which of their beliefs are wrong. [Booking.com](/case-study/booking-cta-testing) built much of its product culture around this habit.

## Setting up a good test

- **Write the hypothesis first.** "Showing delivery dates on the product page will raise add-to-cart rate, because uncertainty about timing makes people hesitate."
- **Choose one primary metric.** Pick it before the test starts, ideally one tied to your [North Star metric](/answers/what-is-a-north-star-metric) rather than a [vanity metric](/answers/vanity-metrics).
- **Add guardrail metrics.** Track things that must not get worse, such as refunds, page speed or unsubscribes.
- **Calculate the sample size.** Decide the smallest effect worth detecting, then use a sample size calculator. Smaller effects need far more users.
- **Run full weeks.** Behavior differs by day of week, so cover at least one complete cycle.

## Common mistakes

**Peeking and stopping early.** Checking results daily and stopping the first time they look significant greatly raises the chance of a false win. Commit to a sample size, or use a method designed for continuous monitoring.

**Testing with too little traffic.** A product with a few hundred users a week cannot reliably detect small changes. In that case, use qualitative research such as [concept testing](/answers/what-is-concept-testing) or test only bold changes.

**Testing too many metrics.** If you measure twenty metrics, one will likely look significant by chance. Name the primary metric in advance.

**Ignoring novelty effects.** Users sometimes click a new design simply because it is new. For changes to habits, look at how results hold up over a longer period or by [cohort](/answers/what-is-cohort-analysis).

**Shipping wins that hurt elsewhere.** A pushier upsell can raise revenue this week and raise churn next quarter. Guardrails exist to catch this.

## When not to A/B test

Some decisions cannot be tested well: a brand-new product with no users, a change that affects the whole market at once, or a strategic bet whose payoff takes years. Testing also does not tell you what to build in the first place. It tells you whether a specific change worked. Use discovery and customer conversations to find good ideas, and experiments to check them.

## How to use it as a PM

Treat each test as a question you want answered, not a launch you want approved. Keep a log of hypotheses and results, including the losses, because the losses teach the most about your users. Analytics tools such as [PostHog](/case-study/posthog-open-source-product-analytics) now include experimentation, so even small teams can run tests without building their own platform. The goal is not more tests. It is better decisions, made faster, with less guessing.
