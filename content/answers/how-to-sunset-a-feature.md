---
slug: "how-to-sunset-a-feature"
question: "How do you sunset a feature or product?"
shortAnswer: "Sunsetting a feature means retiring it deliberately: confirm it no longer earns its cost, decide who is affected, give clear notice and a migration path, then remove it and its code. Done well, it frees the team to focus and protects trust with the users who relied on it."
category: "Strategy"
metaTitle: "How to Sunset a Feature: A PM's Guide to Retiring Products Well"
metaDescription: "How to decide when to retire a feature, communicate it, migrate users and clean up the code. A practical framework for product managers, with lessons from Google Reader."
keywords:
  - "how to sunset a feature"
  - "deprecate a product feature"
  - "feature deprecation process"
  - "end of life product communication"
accentColor: "#C2410C"
relatedCaseStudyIds:
  - "cs-google-reader-sunset-2013"
  - "cs-40"
publishedAt: "2027-01-01"
updatedAt: "2027-01-01"
faqs:
  - question: "How much notice should you give before removing a feature?"
    answer: >-
      Long enough for users to move without disruption. For a light feature that is often a few weeks. For something people built workflows or integrations around, it is commonly several months, and for paid or contractual products it may be set by the contract. Whatever you choose, state the date clearly and repeat it more than once.
  - question: "Should you sunset a feature that few people use?"
    answer: >-
      Not automatically. Low usage can mean the feature is poor, hidden or used by a small group that matters a lot, such as your biggest customers. Look at who uses it, what they pay and what they would do instead. Then compare that with the ongoing cost of maintaining it.
  - question: "What is the difference between deprecating and sunsetting?"
    answer: >-
      Deprecating usually means marking a feature as discouraged and no longer developed while it still works. Sunsetting means removing it entirely. Many teams do both in order, first deprecate and announce, then sunset on a published date.
---

## Why teams retire features

Every feature has a running cost. It needs support, testing, documentation and engineering attention, and it makes new work harder because each new change must be checked against it. Features that serve few users, or users who do not matter to the strategy, slow everything else. Sunsetting is how a product stays coherent as it grows. It is related to [product technical debt](/answers/product-technical-debt) and to [feature creep](/answers/what-is-feature-creep): creep adds things, sunsetting takes them away.

## Decide whether to retire it

Before announcing anything, gather evidence rather than relying on a single usage number.

- **Who uses it, and how much are they worth?** A feature used by 2% of users may be used by your largest accounts.
- **What is the real cost?** Count support tickets, engineering time, infrastructure and the drag on other roadmap work.
- **Does it support the strategy?** If it does not serve the users or jobs you are focusing on, that weighs toward removal.
- **Is there an alternative?** If another feature or a third-party tool covers the job, migration is easier and the decision is safer.
- **What happens if you leave it?** Sometimes freezing a feature with no new development is enough, and cheaper than removal.

Set the decision criteria, such as a usage threshold or cost ceiling, before you look at the data, so the conclusion is not built backward from a decision already made. You can run a [pre-mortem](/answers/what-is-a-pre-mortem) on the removal itself: imagine it has gone badly and ask why.

## Plan the migration and the messaging

Most of the harm in a sunset comes from the handling, not the decision.

1. **Segment the affected users.** Heavy users, paying customers and integrators need different messages.
2. **Offer a path.** Provide an export, an alternative feature, a partner tool or a clear statement that no replacement exists.
3. **Announce early and plainly.** Say what is going away, the exact date, why, and what to do. Avoid vague language that hides the fact that something is being removed.
4. **Remind on a schedule.** Use in-product notices, email and support macros in the run-up, and make the last warning impossible to miss.
5. **Prepare support.** Give the team answers, and a way to handle exceptions for key customers.

## Remove it properly

On the date, switch the feature off, ideally using a [feature flag](/answers/what-is-a-feature-flag) so you can restore it quickly if something unexpected breaks. After a quiet period, delete the code, data paths, documentation and tests. A feature that is hidden but not deleted keeps costing money, and it is a common source of old bugs.

## A cautionary example

Google shut down Google Reader in 2013, announcing the decision in March and closing it in July. The company cited declining usage, but its loyal users were vocal about the loss and the decision became a standard example of the trust cost of retiring something people depend on. The lesson is not that a feature should never be removed, but that a small, engaged group can matter far more than its share of users suggests, and that the way you handle them will be remembered. See the [Google Reader case study](/case-study/google-reader-sunset-2013) for more.

## A simple checklist

- Evidence gathered on usage, value and cost
- Decision criteria agreed in advance
- Affected users segmented and a migration path ready
- Public date and reason announced with ample notice
- Support, sales and leadership briefed
- Feature switched off with a way to roll back
- Code and data removed afterward, and the result reviewed
