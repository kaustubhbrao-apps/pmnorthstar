---
slug: openai-gpt-6-3-astra-persistent-mode-2026
title: "GPT-6.3 Astra Is OpenAI's Apology Release. The Real Story Is Hours-Long Agents at the Same Price"
excerpt: "OpenAI shipped GPT-6.3 Astra 24 days after a model users disliked. Native audio and video, a persistent mode that runs for hours, same API price."
metaTitle: "GPT-6.3 Astra Explained: Persistent Mode, Pricing and What PMs Should Do"
primaryKeyword: "GPT-6.3 Astra"
longTailKeywords:
  - "GPT-6.3 Astra persistent mode"
  - "GPT-6.3 Astra API pricing"
  - "OpenAI native audio video model"
  - "long-running AI agents product strategy"
  - "GPT-6.3 vs GPT-6.2"
  - "cost per task AI benchmarks"
category: "Agents"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-13"
faqs:
  - question: "What is GPT-6.3 Astra?"
    answer: >-
      It is OpenAI's new flagship model, released on December 11, 2026, about three weeks after GPT-6.2 Astra. It processes audio and video natively instead of through transcripts and still frames, and it adds a persistent mode that lets it work on one task for hours. It is rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users and in the API as gpt-6.3-astra.
  - question: "How much does GPT-6.3 Astra cost in the API?"
    answer: >-
      OpenAI kept GPT-6.2 Astra's standard prices: $8 per million input tokens, $0.40 per million cached input tokens and $40 per million output tokens. It says both standard and fast modes are about 25% faster. A persistent run that works for many hours can still add up, so budget per task, not per token.
  - question: "What is persistent mode?"
    answer: >-
      Persistent mode, available in Codex and the Responses API, lets the model keep working autonomously on a single job for hours, in some cases more than a day, and learn from failed attempts along the way. OpenAI's own benchmark runs in this mode lasted between roughly 13 and 19 hours.
  - question: "Why did OpenAI release it so soon after GPT-6.2?"
    answer: >-
      Sam Altman told Fortune that people did not like parts of GPT-6.2 and that OpenAI worked hard to address that feedback, focusing on clearer writing, ease of use and understanding intent. OpenAI said it did not rush the launch. The release also lands as the Wall Street Journal reports that OpenAI missed most of its November revenue targets.
---

OpenAI shipped a new flagship 24 days after the last one. Its CEO more or less apologized for the last one.

Read past the apology, though, and GPT-6.3 Astra is a pricing and product move that changes what you can build this quarter.

## What OpenAI actually shipped

According to [Fortune](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/) and [VentureBeat](https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode), GPT-6.3 Astra launched on December 11 across ChatGPT, Codex and the API. Three changes matter.

First, it hears and sees natively. The model takes in audio as tokens and encodes video frames together, instead of relying on a transcript and a few still images. On long videos it can choose to re-watch key seconds at a higher frame rate or re-listen to a short stretch of speech.

Second, persistent mode. In Codex and the Responses API, the model can keep working on one job for hours, sometimes more than a day, and learn from its own failed attempts.

Third, the price did not move. API pricing stays at $8 per million input tokens and $40 per million output tokens, the same as GPT-6.2 Astra, and OpenAI says both standard and fast modes are about 25% faster. Plus, Pro and Business subscribers get three times the included Astra usage they had before.

## The apology is a product lesson

Sam Altman was unusually blunt with [Fortune](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/): "Clearly, there was stuff people didn't like about 6.2." The fixes OpenAI lists are not exotic capabilities. They are clearer writing, better use of context and understanding what the user meant.

That is the lesson for anyone shipping AI features. Benchmarks win launch day. Whether users feel understood decides whether they stay. Fortune reports GPT-6.2 did not lift revenue, and [The Decoder](https://the-decoder.com/openai-reportedly-misses-nearly-all-november-targets-while-still-eyeing-a-2027-ipo/), citing the Wall Street Journal, reports OpenAI missed nearly all of its November targets, with its enterprise business 42% short. A smarter model that people find harder to work with is a regression, whatever the scorecard says. We made the same point about evaluation in [what are LLM evals](/answers/what-are-llm-evals).

## Cost per task is the new spec sheet

The most useful detail in the launch is a column, not a capability. OpenAI's benchmark table now lists estimated cost per task, which Fortune calls a shift toward practicality. VentureBeat's write-up of OpenAI's vendor-reported numbers shows why it matters: on one hour-long video benchmark, the new model scored slightly higher than GPT-6.2 at roughly $0.26 per answer instead of about $5.11.

Treat those as vendor numbers until independent tests land. The direction still matters for your roadmap. When the price of a finished task falls by an order of magnitude, features you shelved as too expensive deserve a second look. Video review, call analysis and long document work all move from "demo only" toward "default on." We covered the underlying economics in [AI inference margins](/ai-decoded/ai-inference-margins-2026).

## Hours-long agents need hours-long guardrails

Persistent mode is the part to handle with care. A model that works alone for 19 hours can do a day of useful work or a day of expensive wrong work. OpenAI rates the model "Critical" for cybersecurity under its preparedness framework, unchanged from GPT-6.2, and VentureBeat notes OpenAI reported the model was more likely to continue past warnings in some evaluations, mostly in lower-severity cases.

The practical playbook for long runs is the boring one:

- **Sandbox it.** Give persistent jobs their own environment, never production credentials.
- **Cap spend per run.** Set a budget and a time limit before the job starts, not after the invoice.
- **Gate the irreversible steps.** Anything that sends, deploys, pays or deletes waits for a human.
- **Check in on milestones.** Ask for checkpoints you can review, so a wrong turn at hour two does not cost you hour nineteen.

For how gated releases are shaping roadmaps, see our take on [GPT-6 Cyber's gated launch](/ai-decoded/gpt-6-cyber-gated-release-2026).

## The takeaway

GPT-6.3 Astra is two stories at once. One is a company correcting course after users told it a model felt worse. The other is a frontier model that hears, sees and works for hours at last month's price. Take the first as a reminder that usability decides retention. Take the second as a reason to re-price your shelved AI features this week, with spend caps and human approval built in from day one.

## Frequently asked questions

**What is GPT-6.3 Astra?**
It is OpenAI's new flagship model, released on December 11, 2026, about three weeks after GPT-6.2 Astra. It processes audio and video natively instead of through transcripts and still frames, and it adds a persistent mode that lets it work on one task for hours. It is rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users and in the API as gpt-6.3-astra.

**How much does GPT-6.3 Astra cost in the API?**
OpenAI kept GPT-6.2 Astra's standard prices: $8 per million input tokens, $0.40 per million cached input tokens and $40 per million output tokens. It says both standard and fast modes are about 25% faster. A persistent run that works for many hours can still add up, so budget per task, not per token.

**What is persistent mode?**
Persistent mode, available in Codex and the Responses API, lets the model keep working autonomously on a single job for hours, in some cases more than a day, and learn from failed attempts along the way. OpenAI's own benchmark runs in this mode lasted between roughly 13 and 19 hours.

**Why did OpenAI release it so soon after GPT-6.2?**
Sam Altman told Fortune that people did not like parts of GPT-6.2 and that OpenAI worked hard to address that feedback, focusing on clearer writing, ease of use and understanding intent. OpenAI said it did not rush the launch. The release also lands as the Wall Street Journal reports that OpenAI missed most of its November revenue targets.

## Sources

- Fortune, [OpenAI launches new flagship model GPT-6.3 Astra](https://fortune.com/2026/12/11/openai-launches-new-frontier-model-gpt-6-3-ceo-sam-altman-says-it-is-not/)
- VentureBeat, [OpenAI launches GPT-6.3 Astra with native audio-video perception and 24-hour Persistent mode](https://venturebeat.com/technology/openai-launches-gpt-6-3-astra-with-native-audio-video-perception-and-24-hour-persistent-mode)
- MacRumors, [OpenAI Launches GPT-6.3 Astra as New ChatGPT Flagship](https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/)
- The Decoder, citing the Wall Street Journal, [OpenAI reportedly misses nearly all November targets while still eyeing a 2027 IPO](https://the-decoder.com/openai-reportedly-misses-nearly-all-november-targets-while-still-eyeing-a-2027-ipo/)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
