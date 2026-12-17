---
id: cs-aws-cloud-26
slug: aws-selling-infrastructure-as-a-service
company: Amazon Web Services
title: AWS Turned Amazon's Internal Infrastructure Into a Product
metaTitle: "AWS Case Study: How Amazon Turned Infrastructure Into a Business"
category: Strategy
description: >-
  Amazon built internal services to stop its own teams waiting on
  infrastructure, then exposed them as pay-as-you-go building blocks for
  developers. Cloud computing became the most profitable part of the company.
outcome: AWS reported about $128.7B in segment sales for 2025, up 20% year over year.
year: 2006
tags:
  - platform
  - infrastructure
  - developer
  - cloud
logo: "☁️"
faqs:
  - question: Did Amazon really build AWS from spare capacity?
    answer: >-
      That popular story is simplified. Amazon leaders have said the more
      accurate origin was the effort to build standardized, reliable internal
      infrastructure services so product teams could move faster, and the
      realization that outside developers had the same problem. The point for
      product people is the insight about a shared pain, not idle servers.
  - question: What were AWS's first major services?
    answer: >-
      Simple Queue Service had an early public beta in 2004, and the Simple
      Storage Service (S3) launched in March 2006, followed by the Elastic
      Compute Cloud (EC2) in beta in August 2006. Storage and compute
      priced by usage were the two primitives everything else was built on.
  - question: Why did AWS win before Microsoft and Google arrived?
    answer: >-
      It had a multi-year head start with developers and startups, who treated
      it as the default. Each new service lowered the cost of building on AWS
      and raised the cost of leaving, and Amazon kept cutting prices and
      shipping new services at high frequency, which left late entrants chasing
      an installed base.
  - question: How big is AWS today?
    answer: >-
      Amazon reported AWS segment sales of about $128.7 billion for full-year
      2025, up 20% from the prior year, with operating income that makes up a
      large share of Amazon's total profit. Exact figures change each quarter,
      so check Amazon's latest earnings release.
publishedAt: '2026-12-17'
---

**Amazon Web Services is the clearest example of a company productizing the thing it had to get good at anyway: turning an internal capability into a general-purpose platform, sold by the unit, with developers as the buyer.**

In the early 2000s, Amazon's engineering teams were slowed down by the same problem that slowed every internet company. Each new project meant re-solving storage, compute and databases from scratch, and the work to provision and run servers took time away from the product itself. Amazon's response was to build standardized, well-documented internal services with clean interfaces so teams could build on them rather than around them. The strategic leap was noticing that other developers outside Amazon had the same bottleneck.

## The product decision: primitives, not solutions

AWS did not launch as a finished "cloud platform." It launched small, composable building blocks with simple APIs: queues, then object storage (S3, March 2006), then rentable virtual servers (EC2, beta in August 2006). Each one did a single job and was priced by use, with no contract, sales call or upfront commitment.

That choice mattered for three reasons. Primitives are hard to compete against with a bundled suite, because customers can mix them in ways the vendor never imagined. Usage pricing removed the biggest barrier for a startup, which was capital expense before revenue. And the API-first design meant the buyer was the developer who would actually build on it, not an IT procurement office.

## Distribution through developers

Startups were the first and loudest adopters. A founder could run a company on a credit card and scale up the same day, which previously required buying hardware in advance. As those startups grew, they stayed, and the engineers who learned AWS carried it into larger employers. Enterprises later followed with security, compliance and support features aimed at them. The pattern, developer adoption first and enterprise sales second, is the same bottom-up motion described in [Stripe's developer-first strategy](/case-study/stripe-developer-first).

## The flywheel: more services, more lock-in

Every service added made the platform more valuable for existing customers: a new database or analytics tool was a reason to keep data and workloads in one place. Amazon also repeatedly cut prices as its own costs fell, which both widened the market and made it hard for smaller rivals to match. Scale lowered unit costs, lower prices attracted more customers, and more customers funded more services. Competitors including Microsoft Azure and Google Cloud eventually built large businesses of their own, and the cloud market is more contested today, but AWS entered with years of head start.

## Outcome

AWS became one of the largest and most profitable parts of Amazon. For full-year 2025, Amazon reported AWS segment sales of about $128.7 billion, up 20% year over year. Its operating income has long been disproportionate to its share of revenue, which funds much of the company's other investment. Newer infrastructure players such as [Snowflake](/case-study/snowflake-separation-storage-compute) and [Datadog](/case-study/datadog-unified-observability) were themselves built on top of the cloud AWS created.

## What this means for operators

- **Look for the internal capability other people would pay for.** The best platform products often start as a solution to your own repeated problem.
- **Ship primitives with clean interfaces first.** Small building blocks let customers invent use cases you did not plan for.
- **Price for the buyer's constraint.** Pay-as-you-go addressed the real barrier, upfront capital, rather than the stated one.
- **Win the implementer, then the budget holder.** Developer love created bottom-up pull before enterprise sales arrived.
- **Treat each new service as a reason to stay.** Platform breadth compounds retention; see the dynamics in [switching costs](/answers/what-are-switching-costs).
