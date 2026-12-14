---
slug: "what-is-a-feature-flag"
question: "What is a feature flag?"
shortAnswer: "A feature flag is a switch in your code that turns a feature on or off for chosen users without shipping new code. It separates deploying software from releasing it, so teams can roll out gradually, test with real users and turn a broken feature off in seconds."
category: "Execution"
metaTitle: "What Is a Feature Flag? How PMs Use Them for Safer Launches"
metaDescription: "A feature flag turns a feature on or off for chosen users without a new deploy. How flags enable gradual rollouts, experiments and kill switches, and how to keep them from piling up."
keywords:
  - "what is a feature flag"
  - "feature flags explained"
  - "feature toggle"
  - "progressive rollout"
accentColor: "#0F9D58"
relatedCaseStudyIds:
  - "cs-166"
  - "cs-151"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
faqs:
  - question: "What is the difference between a feature flag and an A/B test?"
    answer: >-
      A feature flag controls who sees a feature. An A/B test is an experiment that randomly splits users and measures the effect on a metric. Many A/B tests are run using feature flags, but a flag can also be used without any experiment, for example to roll out to 10% of users or to turn a feature off.
  - question: "Do feature flags slow down a product?"
    answer: >-
      Each flag check adds a small amount of work, which is usually negligible when flag values are cached. The bigger cost is complexity: every flag creates two paths through the code, and old flags that are never removed make the code harder to understand and test.
  - question: "Who should own feature flags, product or engineering?"
    answer: >-
      Usually both. Engineering owns how flags are built and cleaned up, while product often decides who gets a feature and when it moves to everyone. Many teams give PMs a dashboard to change rollout percentages without touching code, with clear rules about who can switch off what.
---

## How it works

Instead of shipping a feature to everyone the moment the code goes live, you wrap it in a condition: if the flag is on for this user, show the new feature, otherwise show the old behavior. The flag's value lives outside the code, usually in a dashboard or configuration service, so you can change who sees the feature at any time without a new release.

That one idea, separating deploy from release, changes how teams launch. Engineers can merge unfinished work behind a flag that is off. Product teams can decide the timing of a launch independently of the engineering schedule.

## What PMs use flags for

- **Gradual rollouts.** Turn a feature on for 1% of users, watch the metrics and error rates, then move to 10%, 50% and 100%. Problems show up while they affect few people.
- **Beta and early access.** Turn a feature on for specific customers or internal staff first. See [what is a beta program](/answers/what-is-a-beta-program).
- **Experiments.** Flags make it easy to show a variant to a random group and compare results. See [what is A/B testing](/answers/what-is-ab-testing).
- **Kill switches.** If a feature misbehaves in production, switch it off in seconds instead of waiting for a fix and a new deploy.
- **Plan and permission gating.** Show premium features only to paying plans, or regional features only where they are allowed.

## Why gradual release matters

Releasing a change to everyone at once means any mistake hits everyone at once. The clearest recent example is CrowdStrike's outage on July 19, 2024. A faulty content update went out to all customers simultaneously and, by Microsoft's estimate, crashed about 8.5 million Windows devices. In its response, reported by [Axios](https://www.axios.com/2024/07/24/crowdstrike-global-outage-new-steps-internal-software-updates), CrowdStrike committed to more internal testing and to staggering these updates across customers rather than sending them to all at once. Gradual rollout is exactly the habit feature flags make cheap.

## The hidden cost: flag debt

Every flag creates two versions of the product. A handful is manageable. Hundreds of forgotten flags make the code hard to reason about, multiply the combinations that need testing, and can cause surprising bugs when an old flag is switched by mistake. This is a form of [technical debt](/answers/product-technical-debt).

Good teams treat flags as temporary by default:

- **Name an owner and an expiry date** when a flag is created.
- **Remove the flag** once a feature reaches 100% and is stable.
- **Separate long-lived flags**, such as plan gating or kill switches, from short-lived release flags.
- **Review the flag list** regularly, the same way you review the backlog.

## How to use them as a PM

Plan the rollout as part of the spec, not after the code is done. Decide who gets the feature first, which metrics and guardrails you will watch at each stage, and what result would make you pause or switch it off. Tools such as [PostHog](/case-study/posthog-open-source-product-analytics) combine flags with analytics, so you can see the effect of each rollout step on the same screen. A launch with a rollout plan and a kill switch is a launch you can afford to get slightly wrong.
