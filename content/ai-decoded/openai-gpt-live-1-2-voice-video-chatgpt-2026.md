---
slug: openai-gpt-live-1-2-voice-video-chatgpt-2026
title: "GPT-Live-1.2 Puts Live Video Inside ChatGPT Voice. The Paywall Line Is the Story"
excerpt: "OpenAI's GPT-Live-1.2 lets ChatGPT listen, speak and watch at once. Paid users get live video; free users get a lighter model. Here's what PMs should take from the tiering."
metaTitle: "OpenAI GPT-Live-1.2: Live Video Voice in ChatGPT"
primaryKeyword: "GPT-Live-1.2"
longTailKeywords:
  - "ChatGPT live video"
  - "OpenAI full-duplex voice model"
  - "GPT-Live-1.2 API"
  - "ChatGPT voice screen sharing"
  - "multimodal real-time AI products"
  - "ChatGPT Quip free tier"
category: "The Business of AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-27"
faqs:
  - question: "What is GPT-Live-1.2?"
    answer: >-
      GPT-Live-1.2 is OpenAI's new voice model for ChatGPT, released December 18, 2026. It handles voice and live video together, so ChatGPT can listen, speak and watch in the same conversation, and OpenAI also offers it to developers through its API.
  - question: "Who gets live video and screen sharing?"
    answer: >-
      Reports say paid plans get GPT-Live-1.2 with live video and screen sharing on iOS and Android, while free and Go users get a lighter version called GPT-Live-1.2 Quip without live video. Confirm current plan details with OpenAI, since tiers shift.
  - question: "Are the benchmark claims independent?"
    answer: >-
      No. Coverage says OpenAI reports the model matching or beating compared models on most of its voice and video benchmarks, but these are the company's own results. Run your own evaluation on your use case before committing.
  - question: "What should product teams build with it?"
    answer: >-
      Start with support and guidance flows where seeing what the user sees removes friction, such as troubleshooting, onboarding and walkthroughs. Treat privacy, consent and latency as launch requirements, since camera and screen input is far more sensitive than text.
---

ChatGPT's voice mode can now see. OpenAI's GPT-Live-1.2 folds live video into the conversation, so the assistant listens, talks and watches at the same time.

## What OpenAI shipped

OpenAI released GPT-Live-1.2 on December 18, 2026, according to [OpenAI's announcement](https://openai.com/index/introducing-gpt-live-1-2/) and coverage by [Neowin](https://www.neowin.net/news/openai-ups-chatgpts-voice-model-game-with-gptlive12/), [TestingCatalog](https://www.testingcatalog.com/openai-launches-gpt-live-1-2-with-full-duplex-video/) and [Forklog](https://forklog.com/hub/en/ai/openai-s-gptlive1-2-can-now-process-video-during-voice-conversations/). The headline feature is full-duplex video: point your phone camera or share your screen mid-conversation and the model responds in real time rather than waiting for you to finish and upload.

Reports say it replaces the older Advanced Voice experience for live video and screen sharing. It is also available to developers through the OpenAI API.

## The tiering is the product decision

The more interesting detail is who gets what. Per reporting, paid plans get GPT-Live-1.2 as the default voice model, including live video and screen sharing on iOS and Android. Free and Go users get GPT-Live-1.2 Quip, a lighter variant without live video, which one report says is audio-only and not offered through the API.

That is a clean freemium line. Video is expensive to process, and it is also the feature most likely to feel magical, which makes it a natural upgrade driver. If you run a product with inference-heavy features, this is a template: give everyone the core experience, and gate the costly modality.

## Benchmarks: read them as marketing

Coverage says OpenAI claims the model tied or beat compared models on most of its voice and video benchmarks. These are OpenAI's own numbers, and the comparisons were chosen by OpenAI. They tell you the model is competitive, not that it wins on your workload. Real-time interaction quality, meaning interruptions, latency and handling of noisy rooms, rarely shows up in a leaderboard.

## What builders should do with it

If you build support, onboarding or field-service tools, the pattern is obvious: let the user show the problem instead of describing it. Troubleshooting a router, walking through a form, diagnosing an error on screen: all of these get shorter when the assistant sees what the user sees.

The costs are different, though. Camera and screen streams carry personal data by default, so consent screens, retention policy and redaction are launch blockers, not polish. Per-minute API pricing for real-time sessions also changes your unit economics versus text, so model it before you promise "always on" assistance.

## The takeaway

GPT-Live-1.2 makes multimodal real-time interaction a baseline expectation for voice assistants. The strategic lesson isn't the model, it's the packaging: a lighter free tier, a video-capable paid tier, and an API for everyone building on top. Copy the tiering logic, verify the benchmarks yourself, and treat privacy as part of the feature.

## Frequently asked questions

**What is GPT-Live-1.2?**
GPT-Live-1.2 is OpenAI's new voice model for ChatGPT, released December 18, 2026. It handles voice and live video together, so ChatGPT can listen, speak and watch in the same conversation, and OpenAI also offers it to developers through its API.

**Who gets live video and screen sharing?**
Reports say paid plans get GPT-Live-1.2 with live video and screen sharing on iOS and Android, while free and Go users get a lighter version called GPT-Live-1.2 Quip without live video. Confirm current plan details with OpenAI, since tiers shift.

**Are the benchmark claims independent?**
No. Coverage says OpenAI reports the model matching or beating compared models on most of its voice and video benchmarks, but these are the company's own results. Run your own evaluation on your use case before committing.

**What should product teams build with it?**
Start with support and guidance flows where seeing what the user sees removes friction, such as troubleshooting, onboarding and walkthroughs. Treat privacy, consent and latency as launch requirements, since camera and screen input is far more sensitive than text.

## Sources

- OpenAI, ["Introducing GPT-Live-1.2"](https://openai.com/index/introducing-gpt-live-1-2/)
- Neowin, [OpenAI ups ChatGPT's voice model game with GPT-Live-1.2](https://www.neowin.net/news/openai-ups-chatgpts-voice-model-game-with-gptlive12/)
- TestingCatalog, [OpenAI launches GPT-Live-1.2 with full-duplex video](https://www.testingcatalog.com/openai-launches-gpt-live-1-2-with-full-duplex-video/)
- Forklog, [OpenAI's GPT-Live-1.2 can now process video during voice conversations](https://forklog.com/hub/en/ai/openai-s-gptlive1-2-can-now-process-video-during-voice-conversations/)
- Vercel, [GPT-Live 1.2 now available on AI Gateway](https://vercel.com/changelog/gpt-live-1-2-now-available-on-ai-gateway)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
