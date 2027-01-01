---
slug: "what-is-funnel-analysis"
question: "What is funnel analysis?"
shortAnswer: "Funnel analysis measures how many users move through a defined sequence of steps, such as visit, sign up, activate and pay, and where they drop off. It turns a vague conversion problem into a specific one: which step loses the most people, for which segment, and within what time window."
category: "Metrics"
metaTitle: "What Is Funnel Analysis? How to Build and Read a Conversion Funnel"
metaDescription: "Funnel analysis shows where users drop off between steps like signup, activation and purchase. How to define steps, pick a conversion window, segment, and avoid the mistakes that make funnels lie."
keywords:
  - "funnel analysis"
  - "conversion funnel"
  - "growth funnel"
  - "funnel drop off"
  - "conversion rate by step"
  - "product funnel metrics"
accentColor: "#0F9D58"
relatedCaseStudyIds:
  - "cs-11"
  - "cs-14"
  - "cs-9"
publishedAt: "2027-01-01"
updatedAt: "2027-01-01"
faqs:
  - question: "What is a good funnel conversion rate?"
    answer: >-
      There is no universal benchmark, because it depends on the steps, the product and the traffic source. Compare a funnel against its own history and across your own segments first. A step that converts far worse for one channel or device than another is a more useful finding than any industry average.
  - question: "What is the difference between funnel analysis and cohort analysis?"
    answer: >-
      Funnel analysis looks at conversion through a sequence of steps, usually over a short window. Cohort analysis groups users by when they started and tracks how their behaviour, often retention, changes over weeks or months. Funnels find where people drop off; cohorts show whether the people who get through stay.
  - question: "What is a conversion window?"
    answer: >-
      It is the time a user has to complete the funnel after the first step before they count as dropped. Mixpanel's default, for example, is seven days from the first step. Choose a window that matches how long the journey really takes: minutes for a checkout, days or weeks for a B2B trial.
  - question: "Should funnel steps be in a strict order?"
    answer: >-
      Usually yes, because most funnels describe a real sequence, like signing up before inviting a teammate. Most analytics tools default to a specific order but also allow any-order funnels for journeys where the steps can genuinely happen in different sequences.
---

## What a funnel actually shows

A funnel is an ordered list of steps and the share of users who complete each one. A simple signup funnel might read: 10,000 landing page visits, 2,400 started signup, 1,500 finished signup, 600 completed onboarding. Each step-to-step rate tells you something different. Here, 24% start, 62% of those finish, and only 40% of new accounts get through onboarding. The biggest absolute loss is at the top, but the onboarding drop is the one the product team can most directly fix.

That is the real value of a funnel. It replaces "conversion is low" with a specific step, a specific number and a question worth investigating.

## How to build one that tells the truth

**Define each step as a real event.** "Signed up" should be one logged event with one definition, not three slightly different ones from web, iOS and Android.

**Pick the right conversion window.** Tools count a user as converted only if they finish within a set time after the first step. Mixpanel's default is seven days. A window that is too short makes a slow but healthy journey look broken; one that is too long hides real friction.

**Decide between unique users and totals.** Counting each user once answers "what share of people get through". Counting every attempt answers "what share of attempts succeed". Both are useful, but mixing them on one dashboard causes arguments.

**Keep the order honest.** A strict-order funnel is right when the steps must happen in sequence. If users can reasonably do steps in either order, an any-order funnel avoids counting them as drop-offs.

## Segment before you conclude

The overall conversion rate is an average of very different groups. Break every funnel down by acquisition channel, device, country, plan and new versus returning users. A checkout that converts well on desktop and badly on mobile is a mobile bug, not a pricing problem. This is where most real insights come from.

## Funnels find the step, not the reason

A funnel tells you where people leave, never why. Once you have found the worst step, watch session recordings, read support tickets and talk to people who dropped there. See [how to run customer interviews](/answers/how-to-run-customer-interviews). Then test a fix with an [A/B test](/answers/what-is-ab-testing) and read the same funnel again.

## Common mistakes

**Optimising the top and ignoring the rest.** More signups into a leaky onboarding step just produces more churned accounts. Fix the step that matters for your [activation metric](/answers/what-is-an-activation-metric) first.

**Too many steps.** A twelve-step funnel spreads small losses everywhere and hides the one that matters. Start with four or five steps that map to real decisions the user makes.

**Treating the funnel as the whole story.** A funnel ends at conversion. Whether converted users stay is a [retention](/answers/what-is-a-retention-curve) question, and the classic stage-by-stage view of the whole journey is [AARRR pirate metrics](/answers/aarrr-pirate-metrics).
