---
slug: "what-is-an-ai-hallucination"
question: "What is an AI hallucination?"
shortAnswer: "An AI hallucination is output from a language model that is fluent and confident but factually wrong or unsupported by any source. It happens because models predict plausible text rather than look up truth, so it can be reduced and managed but not fully eliminated."
category: "AI"
metaTitle: "What Is an AI Hallucination? Causes and Product Fixes"
metaDescription: "Why language models state false things confidently, how hallucinations differ from ordinary errors, and the product patterns that reduce their impact."
keywords:
  - "what is an AI hallucination"
  - "LLM hallucinations"
  - "reduce hallucinations"
  - "grounding AI output"
accentColor: "#7C3AED"
relatedCaseStudyIds:
  - "cs-autonomy-26"
  - "cs-perplexity-answer-26"
publishedAt: "2026-12-08"
updatedAt: "2026-12-08"
faqs:
  - question: "Why do language models hallucinate?"
    answer: >-
      A language model generates the most plausible continuation of text based on patterns it learned in training. It has no built-in notion of truth and no guarantee it has the relevant fact. When it lacks knowledge, it can still produce a confident-sounding answer, because fluent text is exactly what it was trained to produce.
  - question: "Can hallucinations be eliminated?"
    answer: >-
      Not reliably with current approaches. They can be reduced by grounding the model in retrieved sources, constraining its output, and letting it decline to answer, but a product should be designed on the assumption that some wrong outputs will occur.
  - question: "How should a product team handle hallucination risk?"
    answer: >-
      Match the safeguards to the cost of being wrong. For low-stakes uses, a disclaimer and easy correction may be enough. For high-stakes uses, require citations, add human review, and limit the model to actions that can be undone.
---

## What the term actually means

A hallucination is an output that reads as authoritative but is false or not supported by the material the model was given. Common forms include invented facts, fabricated citations, made-up function names in code, and confident summaries of a document the model never read. The defining trait is not that the answer is wrong, but that nothing in the delivery signals it might be.

## Why it happens

A language model is trained to produce likely text. It is not a database, and it does not check its output against a source of truth. When the training data covers a topic well, plausible text is usually also correct text. When coverage is thin, or the question has a false premise, the model can still produce a smooth answer. Longer outputs and multi-step tasks give errors more chances to appear and to compound.

## How it differs from an ordinary bug

Traditional software fails in repeatable ways you can test for. A model can give a correct answer to a question one moment and an incorrect one to a near-identical question the next. That makes hallucination a rate to be measured and managed, not a defect to be fixed once. This is why [LLM evals](/answers/what-are-llm-evals) matter: they give you a way to track the rate over time.

## Product patterns that reduce the impact

- **Ground the answer.** Retrieving relevant sources and asking the model to answer from them, as in [RAG](/answers/what-is-rag), narrows what it can invent and lets you show citations.
- **Allow "I don't know".** Give the model explicit permission and a good reason to decline when sources are missing.
- **Constrain the output.** Structured formats, fixed option lists and validation checks catch many errors before the user sees them.
- **Keep a human in the loop for high stakes.** Review steps matter most when an action cannot be undone, which is a central issue for [AI agents](/answers/what-is-an-ai-agent).
- **Make verification cheap.** Show sources, highlight quoted text, and make it easy for users to check or correct.

## The product question to ask

The useful question is not "does it hallucinate?" but "what does a wrong answer cost here, and who catches it?" A wrong movie recommendation and a wrong dosage are different products, even if they use the same model. Set the level of grounding, review and autonomy by that cost.
