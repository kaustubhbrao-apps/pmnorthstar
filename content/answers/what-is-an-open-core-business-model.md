---
slug: "what-is-an-open-core-business-model"
question: "What is an open-core business model?"
shortAnswer: "Open core means publishing the core of your product as open source, then charging for what surrounds it: a managed cloud service, enterprise features such as SSO, audit logs and advanced permissions, or support. The free code drives adoption and trust; the paid layer captures the budget."
category: "Strategy"
metaTitle: "What Is an Open-Core Business Model? How It Works"
metaDescription: "Open core explained for product managers: how companies monetize open-source software, where to draw the free/paid line, licensing risks and real examples like GitLab, Supabase and PostHog."
keywords:
  - "open core business model"
  - "open source monetization"
  - "open source business model"
  - "commercial open source"
accentColor: "#3ECF8E"
relatedCaseStudyIds:
  - "cs-152"
  - "cs-153"
  - "cs-154"
  - "cs-166"
publishedAt: "2026-12-30"
updatedAt: "2026-12-30"
faqs:
  - question: "How is open core different from just selling open-source software?"
    answer: >-
      In a pure open-source model the whole product is free and revenue comes from services or hosting. In open core, the company deliberately keeps some capabilities, usually ones enterprises need, in a paid tier. Many modern companies blend both, offering a free core, a paid managed cloud and paid enterprise features.
  - question: "Where should the line between free and paid features go?"
    answer: >-
      A common rule of thumb is to keep what individual developers need free and charge for what organizations need, such as SSO, audit logs, granular permissions, compliance controls and support. Charging for features individuals rely on risks community backlash, while giving away everything organizations need leaves no reason to pay.
  - question: "What is the biggest risk of open core?"
    answer: >-
      Someone else can take the open code and sell it, often a large cloud provider, which has pushed several infrastructure vendors to move to more restrictive licenses. HashiCorp's 2023 switch to the Business Source License, and the community fork that followed, shows the tradeoff between protecting revenue and keeping goodwill.
---

## How it works

The logic is simple: distribution is the hardest problem in software, and open source solves a big part of it. Developers can try the product with no procurement, inspect the code, and adopt it bottom-up. The company then monetizes the moment an individual's usage becomes an organization's dependency. That makes open core a flavor of [product-led growth](/answers/what-is-product-led-growth) with an unusually trust-heavy top of funnel.

## The three things companies usually charge for

**Hosting and operations.** Running the software reliably at scale is real work. Managed cloud versions let customers pay to avoid it. [Supabase](/case-study/supabase-open-source-firebase) and [PostHog](/case-study/posthog-open-source-product-analytics) both offer hosted versions of software whose core is public.

**Enterprise features.** Single sign-on, audit logs, fine-grained permissions and compliance tooling matter to organizations and rarely to hobbyists, which makes them a natural paid boundary. [GitLab](/case-study/gitlab-single-application-devops) is a well-known example of a company that has long used tiered, open-core-style packaging.

**Support and guarantees.** Service-level agreements, security reviews and priority help are valuable to buyers who cannot afford downtime.

## Drawing the line

The free/paid boundary is the most important product decision in the model. Too generous, and nobody needs to pay; too stingy, and the community stops contributing and recommending you. Many teams use a buyer-based test: if the person who benefits is an individual developer, keep it free; if it is a security, compliance or IT stakeholder, it can be paid. Revisit the line as the product matures, but change it carefully, since moving a feature behind a paywall is the fastest way to lose trust.

## The licensing risk

Because the code is public, a larger player can host it and compete. Some companies respond by changing licenses. [HashiCorp](/case-study/hashicorp-open-source-infrastructure) moved its products to the Business Source License in 2023, a community fork followed, and the company was later acquired by IBM. Whether the license change helped or hurt is debated, but it illustrates that the license is a strategic lever, not paperwork. Permissive licenses maximize adoption; restrictive ones protect revenue.

## What makes it durable

The code itself is rarely the moat. Durable open-core companies compete on the managed experience, speed of shipping, ecosystem, [switching costs](/answers/what-are-switching-costs) and brand. If your only advantage is that you wrote the code first, a well-funded host can copy the business. See [what is a moat](/answers/what-is-a-moat) for the broader framework, and [Supabase vs PostHog](/compare/supabase-vs-posthog) for two contrasting open-source playbooks.
