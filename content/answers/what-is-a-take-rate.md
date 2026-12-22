---
slug: "what-is-a-take-rate"
question: "What is a take rate?"
shortAnswer: "A take rate is the percentage of each transaction's value that a marketplace or platform keeps as revenue. It is set by how much the platform does for both sides, and it is capped by how easily buyers and sellers could transact elsewhere."
category: "Business Models"
metaTitle: "What Is a Take Rate? How Marketplaces Price Their Cut"
metaDescription: "A take rate is the share of transaction value a marketplace keeps. How it is calculated, what determines a sustainable level, and how it can backfire."
keywords:
  - "take rate"
  - "marketplace take rate"
  - "marketplace monetization"
  - "platform fees"
accentColor: "#7C3AED"
relatedCaseStudyIds:
  - "cs-uber-2011-843"
  - "cs-3"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
faqs:
  - question: "How do you calculate a take rate?"
    answer: >-
      Divide the revenue the platform earns from transactions by the total
      value of those transactions, often called gross merchandise value or
      gross booking value. If a marketplace facilitates 100 million in
      transactions and keeps 15 million in fees, its take rate is 15%. Be
      consistent about whether revenue includes advertising and other income,
      since that changes the figure.
  - question: "What is a good take rate?"
    answer: >-
      There is no universal number. Take rates tend to be lower where the
      platform does little beyond matching and higher where it also handles
      payments, logistics, trust, or insurance. The useful test is whether
      both sides still find it worthwhile to transact through the platform at
      that rate, not whether it matches a benchmark.
  - question: "Can a take rate be too high?"
    answer: >-
      Yes. When the fee grows large relative to the value the platform adds,
      buyers and sellers have a stronger incentive to meet on the platform and
      then transact directly, which is called disintermediation. Sellers may
      also raise prices or leave for lower-cost alternatives, which damages
      the marketplace's liquidity.
---

## The definition

A take rate is the slice of transaction value a platform keeps. A marketplace that facilitates a hundred in sales and earns fifteen in fees has a 15% take rate. It is the core monetization lever for marketplaces, payment platforms, and app stores, and it is often more informative than total revenue because it tells you how much value the platform captures from each unit of activity it enables.

Be careful about the denominator and numerator. Some companies quote a headline fee, some blend several fee types, and some include advertising or subscription revenue. When comparing companies, check that you are comparing the same thing.

## What sets a sustainable take rate

The rate should track the work the platform does. A marketplace that only introduces buyers to sellers can justify a modest cut. One that also handles payments, fraud, customer support, insurance, delivery, and dispute resolution takes on more cost and risk, and can credibly charge more. In practice, well-known platforms land in very different places: app stores have long charged around 15% to 30% on digital sales, and Etsy's transaction fee is a single-digit percentage, while delivery and ride platforms keep a larger share because they run more of the operation themselves. Treat those as illustrations rather than fixed numbers, since fees change.

The fee also has to be low enough that leaving costs more than staying. The platform's real pricing power comes from what it provides that sellers cannot easily replicate: demand, trust, payments, and convenience. See [what is a two-sided marketplace](/answers/what-is-a-two-sided-marketplace) for how those pieces fit together.

## Who pays: the split between sides

Platforms can charge the supply side, the demand side, or both. [Airbnb](/case-study/airbnb-cereal-survival) charges a service fee that can be split between hosts and guests, while other marketplaces charge only sellers. The choice matters because the more price-sensitive and the more plentiful side is usually the one a platform subsidizes, and the scarcer side is often the one it protects. [Uber's early city launches](/case-study/uber-cold-start-seattle-2011) show how heavily a platform may subsidize one side before the market is liquid, and how take rate becomes a strategic variable rather than a fixed price.

## The risks of raising it

Take rate increases are tempting because they flow straight to revenue, but they carry three risks. First, [disintermediation](/answers/what-is-a-two-sided-marketplace): parties who meet on your platform can move off it to avoid the fee. Second, supply churn: sellers who cannot make acceptable margins leave or pass the cost on to buyers, hurting prices and selection. Third, competitive opening: a lower-fee entrant can attract sellers, especially if multi-homing is easy. Platforms that raise rates successfully tend to pair the increase with added value, such as better tools, payments, or guarantees, or to do it when they have strong [network effects](/answers/what-is-network-effects).

## How product managers use it

PMs working on a platform often own pieces of the take rate indirectly: fee structure, payment flow, promoted listings, and the features that justify the fee. A useful habit is to model the take rate alongside seller profitability and buyer conversion, so a change that lifts revenue per transaction does not quietly reduce transactions. Pricing experiments on a marketplace also affect both sides at once, so test carefully and watch liquidity, not just revenue. For general pricing method, see [how to price a product](/answers/how-to-price-a-product).
