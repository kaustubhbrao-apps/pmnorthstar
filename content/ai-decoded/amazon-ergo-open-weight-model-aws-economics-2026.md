---
slug: amazon-ergo-open-weight-model-aws-economics-2026
title: "Amazon's Ergo Is an Open-Weight Model Built to Sell You Bedrock"
excerpt: "Amazon released Ergo, its first in-house open-weight model, aimed at coding agents. The weights are free. The business model is the inference bill."
metaTitle: "Amazon Ergo: What the First AWS Open-Weight Model Means for Builders"
primaryKeyword: "Amazon Ergo open-weight model"
longTailKeywords:
  - "amazon ergo bedrock"
  - "open weight coding model 2026"
  - "ergo vs kimi k3.1"
  - "open weights agentic coding"
  - "aws open weight model license"
  - "self-hosting open weight models enterprise"
category: "Enterprise AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-05"
faqs:
  - question: "What is Amazon Ergo?"
    answer: >-
      Ergo is Amazon's first internally developed open-weight model, released on December 1, 2026 and aimed at software engineering and agentic coding work. Per Amazon and press coverage, it is a mixture-of-experts transformer with roughly 1.1 trillion total parameters and 55 billion active.
  - question: "Where can I run Ergo?"
    answer: >-
      You can use it through Amazon Bedrock or download the weights from Hugging Face and deploy it yourself. Amazon says it works inside coding tools such as Claude Code and Codex, with inference running on Bedrock.
  - question: "Is Ergo really the best open-weight coding model?"
    answer: >-
      That is Amazon's claim, based on benchmarks it chose to report. Independent coverage is more cautious. The New Stack reports that Kimi K3.1 Pro still beats Ergo on 8 of the 12 benchmarks AWS reports. Test it on your own tasks before committing.
  - question: "Can I use Ergo commercially?"
    answer: >-
      Yes. It ships under the Amazon Ergo Open Weight License, which permits commercial use subject to an acceptable use policy. Read the license terms with your counsel before building a product on it.
---

Amazon just shipped a frontier-scale model you can download for free. It's still designed to make you pay AWS.

That's not cynicism. It's the whole strategy, and it tells you a lot about where the model market is heading.

## What Amazon actually released

On December 1, 2026, Amazon released Ergo, which reporting from [TechCrunch](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/) and [GeekWire](https://geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system) describes as its first open-weight model. Coverage and Amazon's own materials describe a mixture-of-experts transformer with about 1.1 trillion total parameters and 55 billion active per token, built for software engineering and agentic work.

You can call it on Amazon Bedrock or pull the weights from Hugging Face. The license, the Amazon Ergo Open Weight License, allows commercial use subject to an acceptable use policy. Amazon says it runs inside coding tools like Claude Code and Codex, with inference on Bedrock. It also claims about 400 output tokens per second.

## The benchmark claims need a discount

Amazon says Ergo ranks first among U.S. open-weight models on all seven coding benchmarks it reported, and first or second among all open-weight models. Those are Amazon's numbers.

Independent coverage is more measured. [The New Stack](https://thenewstack.io/aws-ergo-model) reports that Kimi K3.1 Pro still beats Ergo on 8 of the 12 benchmarks AWS reports. The vendor picks the benchmarks, the vendor picks the comparison set, and the vendor writes the headline. As a PM, treat the leaderboard as a reason to run a trial, not a reason to switch.

## Why open weights, and why now

The interesting question isn't whether Ergo is the best model. It's why a cloud company with enormous distribution would give weights away.

My read: the model is a funnel, and the margin is in the serving. If you run open weights on Bedrock, Amazon earns on compute, storage, networking, and the surrounding agent tooling, and your data stays in the account where your other workloads already live. TechCrunch frames it as protecting enterprise "exhaust", the traces and context an agent generates, which otherwise flows to a rival lab's API. Keeping that exhaust inside AWS is worth more to Amazon than the model licensing it forgoes.

For buyers, that's a feature as much as a catch. Open weights give you an exit option. You can self-host, fine-tune, or move providers without rewriting your stack. Even if you never use that option, it changes your negotiating position.

## What operators should do with this

First, add Ergo to your coding-agent eval set this week. Use your own repos, your own tickets, and your own definition of "done", not the vendor's benchmarks.

Second, price the total cost, not the token price. A 1.1T-parameter model is expensive to self-host. The realistic path for most teams is Bedrock, which means you are choosing an AWS-flavored model, not escaping a vendor.

Third, read the license and acceptable use policy. "Open weight" is not "open source", and the terms govern what you can ship.

Fourth, use Ergo as leverage. If you buy from a closed-model lab, a credible open alternative that works in the same coding tools is a strong reason to ask for better pricing.

## The takeaway

Ergo is less a model launch than a distribution play. Amazon is betting that enterprises will take a good-enough open model if it runs where their data already lives. Whether Ergo wins on quality is an open question, and the independent comparisons so far say it's contested. Whether open-weight coding models keep pressuring closed-model pricing is not. Evaluate it, price it honestly, and keep your options open.

## Frequently asked questions

**What is Amazon Ergo?**
Ergo is Amazon's first internally developed open-weight model, released on December 1, 2026 and aimed at software engineering and agentic coding work. Per Amazon and press coverage, it is a mixture-of-experts transformer with roughly 1.1 trillion total parameters and 55 billion active.

**Where can I run Ergo?**
You can use it through Amazon Bedrock or download the weights from Hugging Face and deploy it yourself. Amazon says it works inside coding tools such as Claude Code and Codex, with inference running on Bedrock.

**Is Ergo really the best open-weight coding model?**
That is Amazon's claim, based on benchmarks it chose to report. Independent coverage is more cautious. The New Stack reports that Kimi K3.1 Pro still beats Ergo on 8 of the 12 benchmarks AWS reports. Test it on your own tasks before committing.

**Can I use Ergo commercially?**
Yes. It ships under the Amazon Ergo Open Weight License, which permits commercial use subject to an acceptable use policy. Read the license terms with your counsel before building a product on it.

## Sources

- TechCrunch, ["Amazon releases its first open-weight model, Ergo, to protect enterprise exhaust"](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)
- GeekWire, ["Amazon shifts AI strategy with new open weights Ergo model and faster Trainium3SR system"](https://geekwire.com/2026/amazon-shifts-ai-strategy-with-new-open-weights-ergo-model-and-faster-trainium3sr-system)
- The New Stack, [AWS Ergo model coverage](https://thenewstack.io/aws-ergo-model)
- Amazon, [Introducing Amazon Ergo](https://www.aboutamazon.com/md/amazon-ergo)
- Decrypt, ["Amazon Unveils Ergo, a Massive Open AI Model for Agentic Coding"](https://decrypt.co/384382/amazon-unveils-ergo-massive-open-ai-model-agentic-coding?amp=1)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
