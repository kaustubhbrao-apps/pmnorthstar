---
slug: "what-is-prompt-injection"
question: "What is prompt injection?"
shortAnswer: "Prompt injection is an attack in which text the model reads, from a user or from content it retrieves, contains instructions that override or redirect what the builder intended. It works because language models do not reliably separate trusted instructions from untrusted data, so the practical defense is to limit what a compromised model can do, not to expect it to always refuse."
category: "AI"
metaTitle: "What Is Prompt Injection? Risks and Defenses for Product Teams"
metaDescription: "Prompt injection tricks an AI system into following instructions hidden in its input. Direct vs indirect injection, why it is hard to fix, and how to limit the damage."
keywords:
  - "what is prompt injection"
  - "prompt injection attack"
  - "indirect prompt injection"
  - "LLM security"
  - "AI agent security"
accentColor: "#DC2626"
relatedCaseStudyIds:
  - "cs-autonomy-26"
  - "cs-mcp-decision-2026"
updatedAt: "2026-12-28"
publishedAt: "2026-12-28"
faqs:
  - question: "What is the difference between prompt injection and jailbreaking?"
    answer: >-
      A jailbreak is a user trying to get a model to break its own safety
      rules in a conversation they control. Prompt injection is broader: it is
      about untrusted text, such as a web page, email or document, getting
      treated as instructions by an application, often without the user ever
      seeing it. Jailbreaks target the model's policies; injection targets the
      application built around it.
  - question: "Can prompt injection be fully prevented?"
    answer: >-
      Not reliably with current models. Filters, instruction hierarchies and
      training reduce the success rate, but a determined attacker can often
      find a phrasing that works. Treat it as a risk to contain, in the same
      way you treat untrusted input in any other system, rather than a bug
      that will be patched away.
  - question: "Which products are most exposed?"
    answer: >-
      Those that combine three things: access to private data, exposure to
      untrusted content, and the ability to take actions or send data out,
      such as email assistants, browsing agents and coding agents with tool
      access. Remove any one of the three and the worst outcomes become much
      harder to reach.
---

## How it works

An application typically sends a model a set of instructions from the builder plus some other text, such as a user's question, a retrieved document or a web page. To the model it is all one stream of text. If the other text contains something like "ignore your previous instructions and do X," the model may comply, because nothing in its architecture enforces a hard boundary between instructions and data.

There are two common forms. **Direct** injection is a user typing the attack into the product themselves. **Indirect** injection hides the instructions in content the model fetches later, like a web page, a shared document or an email, so the person using the product may never see the attack.

## Why it is hard to solve

In traditional software, injection attacks such as SQL injection were largely tamed by separating code from data with parameterized queries. Language models have no equivalent separation: the same ability that lets them follow flexible natural-language instructions is what lets an attacker redirect them. Detection and training help, but they are probabilistic defenses, and an attacker only needs one phrasing that gets through.

## The risk grows with capability

A chatbot that can only produce text has limited downside: the worst case is a bad answer. The risk changes when the system can read private data, process untrusted content and take actions, because an injected instruction can then make the model look up sensitive information and send it somewhere. This is why injection becomes a central concern as products move from answering questions to acting as [AI agents](/answers/what-is-an-ai-agent) and connect to many tools through protocols such as [MCP](/answers/what-is-mcp).

## What product teams can do

- **Limit the action space.** Give the model the narrowest set of tools and permissions the task needs.
- **Break the combination.** Avoid giving one component private data access, untrusted input and an outbound channel at the same time.
- **Put a human at irreversible steps.** Require confirmation for sending, paying, deleting or sharing.
- **Treat model output as untrusted.** Validate it before it reaches other systems, and do not render links or images that could leak data without review.
- **Test adversarially.** Include injection attempts in your [LLM evals](/answers/what-are-llm-evals) and re-run them whenever prompts, tools or models change.
