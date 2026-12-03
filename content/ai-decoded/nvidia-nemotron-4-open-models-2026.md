---
slug: nvidia-nemotron-4-open-models-2026
title: "Nvidia's Nemotron 4 Is a Bet That Open Models Win the Agent Layer"
excerpt: "Nvidia unveiled Nemotron 4, an open-weight family for coding and agents, with Super due early 2027. Here's what builders should plan around, and what to ignore."
metaTitle: "Nvidia Nemotron 4: What Builders Should Know"
primaryKeyword: "Nvidia Nemotron 4"
longTailKeywords:
  - "Nemotron 4 Super release date"
  - "open-weight models for agents"
  - "Nvidia open models strategy"
  - "Nemotron coalition"
  - "open vs closed models enterprise"
  - "Nemotron 3.5 Decision"
category: "Enterprise AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-03"
faqs:
  - question: "What is Nemotron 4?"
    answer: >-
      Nemotron 4 is Nvidia's upcoming family of open, frontier multimodal models built for long-running coding and knowledge-work agents. Nvidia announced it this week in three tiers: Super, Ultra and Lightning.
  - question: "When will Nemotron 4 be available?"
    answer: >-
      Only Super has a stated timeframe, which is early 2027. Nvidia says Ultra and Lightning follow Super, and the sources reviewed give no dates for them.
  - question: "Are Nvidia's performance claims independent?"
    answer: >-
      No. Nvidia says Super delivers up to 5x higher throughput on coding, math and multilingual benchmarks, but that is the company's own claim. Wait for third-party evaluations before basing architecture decisions on it.
  - question: "Why does Nvidia release open models?"
    answer: >-
      Nvidia sells the hardware models run on, so a healthy open-model ecosystem expands demand for its chips. That is an analytical inference, not a stated Nvidia position, though Jensen Huang has called open models the lifeblood of innovation.
---

Nvidia just announced its next open model family, and it is not shipping yet. The real news is the strategy: the company that sells the picks wants everyone mining.

For builders, the useful question is not "is Nemotron 4 better than the closed frontier?" It is "what does a credible open option change about my vendor leverage?"

## What was announced

According to CNBC and Nvidia's own press materials, Nemotron 4 is an open-weight family aimed at long-running coding and knowledge-work agents. It comes in three tiers: Ultra, the largest and costliest to run, aimed at advanced planning; Super, built for agents; and Lightning, the cheapest, suited to high-volume routine work.

Super is the only model with a stated timeframe: early 2027. Ultra and Lightning follow it, with no dates in the sources reviewed. Nvidia also announced Nemotron 3.5 Decision, an 8-billion-parameter model that helps agents classify requests and pick tools, slated for later this month per Nvidia's blog.

Nvidia says Super reaches up to 5x higher throughput across coding, math and multilingual benchmarks. That is a vendor claim. Treat it as a hypothesis.

## Why a chip company ships models

Nvidia earns money when more inference runs on its hardware. Open models lower the barrier for companies that would otherwise rent a closed API, and every deployment that self-hosts is a deployment that buys GPUs. That is my inference, not Nvidia's stated rationale, but the incentive is hard to miss.

Nvidia also launched a Nemotron Coalition of AI labs earlier in 2026, including Mistral AI, Perplexity, Cursor, LangChain and Thinking Machines Lab among its members, with its first model set to underpin Nemotron 4. Open development with partner labs spreads the training cost and the credibility.

## What changes for your roadmap

**Negotiating leverage.** Even if you never self-host, a credible open alternative strengthens your hand when renewing a closed-model contract.

**The routing layer.** The three-tier design maps to how production agents already work: a cheap model for volume, a mid-tier for agent loops, a large one for planning. Nemotron 3.5 Decision targets the routing step directly.

**Cost structure.** Open weights shift spend from per-token fees to infrastructure and engineering time. That trade favors teams with steady, high-volume workloads and in-house ML ops, and punishes everyone else.

## What not to do

Don't rewrite plans around a model that ships in early 2027. Don't treat throughput benchmarks as quality benchmarks. And don't assume open means free: serving, evaluation and safety work are yours.

## The takeaway

Nemotron 4 matters as a signal more than a product today. The open-model tier is being funded by the biggest hardware vendor, which makes it durable. Prepare by building your eval harness and model-routing abstraction now, so swapping in an open tier in 2027 is a config change, not a rewrite.

## Frequently asked questions

**What is Nemotron 4?**
Nemotron 4 is Nvidia's upcoming family of open, frontier multimodal models built for long-running coding and knowledge-work agents. Nvidia announced it this week in three tiers: Super, Ultra and Lightning.

**When will Nemotron 4 be available?**
Only Super has a stated timeframe, which is early 2027. Nvidia says Ultra and Lightning follow Super, and the sources reviewed give no dates for them.

**Are Nvidia's performance claims independent?**
No. Nvidia says Super delivers up to 5x higher throughput on coding, math and multilingual benchmarks, but that is the company's own claim. Wait for third-party evaluations before basing architecture decisions on it.

**Why does Nvidia release open models?**
Nvidia sells the hardware models run on, so a healthy open-model ecosystem expands demand for its chips. That is an analytical inference, not a stated Nvidia position, though Jensen Huang has called open models the lifeblood of innovation.

## Sources

- CNBC, ["Nvidia announces Nemotron 4 with open-model champion Huang back at the helm"](https://www.cnbc.com/2026/12/01/nvidia-nemotron-4-open-models.html)
- NVIDIA, ["NVIDIA Open Models Advance Frontier for Enterprises and Industries"](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)
- NVIDIA, ["NVIDIA Launches Nemotron Coalition of Leading Global AI Labs to Advance Open Frontier Models"](https://nvidianews.nvidia.com/news/nvidia-launches-nemotron-coalition-of-leading-global-ai-labs-to-advance-open-frontier-models)
- NVIDIA Developer Forums, ["NVIDIA open model updates: Nemotron 4 Super, Nemotron 3.5 Decision, and models for industry workflows"](https://forums.developer.nvidia.com/t/nvidia-open-model-updates-nemotron-4-super-nemotron-3-5-decision-and-models-for-industry-workflows/390820)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
