---
slug: "what-is-the-heart-framework"
question: "What is the HEART framework?"
shortAnswer: "HEART is a framework from Google researchers for measuring user experience at scale. It groups metrics into Happiness, Engagement, Adoption, Retention and Task success, and pairs them with a Goals, Signals, Metrics process so teams pick measures that reflect what users actually experience rather than raw traffic."
category: "Metrics"
metaTitle: "What Is the HEART Framework? Google's UX Metrics Explained"
metaDescription: "Google's HEART framework explained: Happiness, Engagement, Adoption, Retention and Task success, the Goals-Signals-Metrics process, worked examples, and when to drop a category."
keywords:
  - "heart framework"
  - "google heart framework"
  - "heart metrics"
  - "goals signals metrics"
  - "ux metrics"
  - "product metrics framework"
accentColor: "#DB2777"
relatedCaseStudyIds:
  - "cs-32"
  - "cs-9"
  - "cs-5"
publishedAt: "2027-01-01"
updatedAt: "2027-01-01"
faqs:
  - question: "Who created the HEART framework?"
    answer: >-
      Kerry Rodden, Hilary Hutchinson and Xin Fu, researchers at Google, described it in the paper "Measuring the User Experience on a Large Scale: User-Centered Metrics for Web Applications", presented at the CHI conference in 2010. The paper says it had been applied to more than 20 Google products and projects.
  - question: "Do you need to use all five HEART categories?"
    answer: >-
      No. The original paper says it is not always appropriate to use every category and recommends deciding explicitly which ones to include. An internal enterprise tool that people must use for work, for example, gets little from Engagement and more from Happiness and Task success.
  - question: "What is the difference between HEART and AARRR?"
    answer: >-
      AARRR (pirate metrics) follows a customer through a business funnel, from acquisition to revenue. HEART measures the quality of the user experience of a product or feature. Growth teams tend to reach for AARRR; design and product teams evaluating a redesign or a new feature tend to reach for HEART.
  - question: "What are PULSE metrics?"
    answer: >-
      PULSE stands for Page views, Uptime, Latency, Seven-day active users and Earnings. The HEART paper treats these as important business and technical health metrics, but argues they are too indirect to judge whether a design change made the experience better, which is why HEART was proposed alongside them.
---

## The problem HEART was built to solve

Most dashboards track what the Google researchers called PULSE metrics: page views, uptime, latency, seven-day active users and earnings. These matter, but they are poor at telling you whether a design change was good. Page views can rise because people love a feature or because they are lost. Weekly actives can stay flat while every single user churns and is replaced. Rodden, Hutchinson and Fu proposed HEART in their 2010 CHI paper as a set of user-centred categories to sit alongside those business metrics.

## The five categories

**Happiness.** Attitudes: satisfaction, perceived ease of use, likelihood to recommend. Usually measured with a survey. The paper describes iGoogle running a weekly in-product survey, seeing satisfaction dip after a redesign and then recover, and reading that as change aversion rather than a worse product. Tools like [NPS](/answers/what-is-nps) live here.

**Engagement.** How involved people are, measured through frequency, intensity or depth of use. The paper recommends per-user numbers rather than totals. Its Gmail example was the share of active users who visited on five or more days in the past week, which says far more than a raw visit count.

**Adoption.** How many new people start using the product or feature in a period, such as accounts created in the last seven days, or the share of users who tried a new feature. What counts as "using" has to be defined for each product.

**Retention.** How many users from one period are still active in a later one. The paper's example: the share of seven-day active users in a given week who are still active three months later. See [retention curves](/answers/what-is-a-retention-curve) and [cohort analysis](/answers/what-is-cohort-analysis) for how to read this over time.

**Task success.** Efficiency, effectiveness and errors: how long a task takes, how often it gets completed, how often people make mistakes. Google Maps used error rates from an A/B test comparing a dual search box with a single box, and the results supported moving to the single box.

## Goals, Signals, Metrics

The categories only help if you connect them to what your team is trying to do. HEART comes with a three-step process for that:

1. **Goals.** For each relevant category, write down what success looks like for users and for this feature. Do not worry about measurement yet. This step often exposes that the team disagrees about what the feature is for.
2. **Signals.** Decide what user behaviour or attitude would show that goal is being met, and where the data would come from: logs, surveys, research panels. Failure signals such as abandonment or undo actions are often easier to spot than success signals.
3. **Metrics.** Turn each signal into a number you can track on a dashboard over time, normally as a ratio, a percentage or a per-user average so it can be compared across periods and segments.

## A worked example

Say you are launching saved searches in a property app.

- **Adoption goal:** people who search often discover saved searches. Signal: a user saves at least one search. Metric: percentage of weekly searchers who saved a search.
- **Engagement goal:** saved searches bring people back. Signal: sessions that start from a saved-search alert. Metric: alert-driven sessions per saver per week.
- **Task success goal:** setting one up is easy. Signal: people who start the save flow and finish it. Metric: save flow completion rate.

You would probably skip Happiness for a feature this small and track Retention at the product level instead. Making that choice deliberately is the point.

## Where HEART fits

HEART works best at the feature or redesign level, next to a company-wide [north star metric](/answers/what-is-a-north-star-metric). Pair each HEART metric you are trying to move with a [guardrail metric](/answers/what-is-a-guardrail-metric) you must not hurt, so an engagement win cannot quietly come from something users dislike.
