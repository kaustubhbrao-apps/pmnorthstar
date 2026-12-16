---
slug: interoperable-context-letter-agent-portability-2026
title: "Interoperable Context: Big Tech Promises Portable Agents, Minus Anthropic"
excerpt: "Nvidia, Microsoft, OpenAI and Notion want skills and documents to move between AI agents. It's a letter, not a spec, and the missing name matters."
metaTitle: "Interoperable Context Explained: Portable AI Agents Without Anthropic"
primaryKeyword: "Interoperable Context"
longTailKeywords:
  - "AI agent interoperability consortium"
  - "portable agent skills standard"
  - "MCP Agent Skills AGENTS.md"
  - "avoid AI vendor lock-in"
  - "Nvidia Microsoft OpenAI Notion letter"
  - "switching AI providers enterprise"
category: "Agents"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-16"
faqs:
  - question: "What is Interoperable Context?"
    answer: >-
      It is an initiative announced on December 7, 2026 by Nvidia, Microsoft, OpenAI and Notion, via a letter and working group, to make skills, plugins, instructions and documents portable across AI agents so customers can switch providers more easily.
  - question: "Is Anthropic part of it?"
    answer: >-
      Reports say Anthropic is not part of the consortium, even though the group builds on standards Anthropic created or helped popularize, including the Model Context Protocol and Agent Skills.
  - question: "Is there a technical specification yet?"
    answer: >-
      According to coverage, no. The announcement is a commitment and an invitation to join a working group, with no shared spec, timeline or enforcement mechanism described. It says it will adopt and extend existing standards where they exist.
  - question: "What should product teams do now?"
    answer: >-
      Keep your agent instructions, skills and knowledge base in open, file-based formats you control, and avoid storing them only inside one vendor's proprietary memory features. That position works whether or not the consortium delivers.
---

Four of the biggest names in AI just signed a letter saying your agents' skills and documents should move between vendors. Nobody has said how, or when. Read it as a positioning move first and a standard second.

## What was announced

Reports from SiliconANGLE, ITPro, CIO and Reuters (via Zawya) describe the same core facts. On December 7, Nvidia, Microsoft, OpenAI and Notion published a letter forming an effort called Interoperable Context. The goal is for agents to exchange skills, plugins, instructions and other resources, so businesses can change AI providers without rebuilding them.

It builds on existing pieces. The group names the Model Context Protocol, AGENTS.md, Agent Skills and Agent Plugins, and says it will adopt and extend what already exists. Coverage notes that chatbot memories are out of scope; the focus is knowledge bases, skills and documents.

## The missing signature

Anthropic is not in the group. Coverage points out the awkwardness: Anthropic developed MCP and Agent Skills, which the new effort leans on. The lab that built much of the plumbing is outside the room that now wants to govern it.

That could mean a lot of things, and we don't know which. What is verifiable is the practical effect: any standard in this space that lacks the vendor behind its most used primitives will have a harder time being treated as neutral.

## A letter is not a spec

Reporting is consistent that there is no shared technical specification, no timeline and no enforcement mechanism. It invites others to join a working group. Until a spec exists, nothing about your integration work changes.

Remember how this usually goes. Portability promises are cheap to make and costly to honor, because lock-in is often where margin lives. Judge the group by what ships: a published format, a reference implementation, and at least two vendors importing each other's skills.

## What operators should do anyway

The advice holds whether this succeeds or stalls:

**Own your context.** Keep agent instructions, skills and reference documents in plain, versioned files you control, not only inside a vendor's memory feature.

**Prefer open primitives.** MCP servers, AGENTS.md and file-based skills are already supported broadly. Building on them is the cheapest hedge.

**Test a switch.** Once a quarter, run one real workflow on a second provider. If it takes weeks, you have lock-in, whatever the letter says.

## The takeaway

Interoperable Context is a signal that the largest platforms see portability as a buying criterion, and enterprise customers are driving it. It is not yet something you can build on. Treat the letter as leverage in your next contract negotiation, and treat your own file-based context as the real portability layer.

## Frequently asked questions

**What is Interoperable Context?**
It is an initiative announced on December 7, 2026 by Nvidia, Microsoft, OpenAI and Notion, via a letter and working group, to make skills, plugins, instructions and documents portable across AI agents so customers can switch providers more easily.

**Is Anthropic part of it?**
Reports say Anthropic is not part of the consortium, even though the group builds on standards Anthropic created or helped popularize, including the Model Context Protocol and Agent Skills.

**Is there a technical specification yet?**
According to coverage, no. The announcement is a commitment and an invitation to join a working group, with no shared spec, timeline or enforcement mechanism described. It says it will adopt and extend existing standards where they exist.

**What should product teams do now?**
Keep your agent instructions, skills and knowledge base in open, file-based formats you control, and avoid storing them only inside one vendor's proprietary memory features. That position works whether or not the consortium delivers.

## Sources

- SiliconANGLE, [Nvidia, Microsoft, OpenAI and Notion form AI data interoperability consortium](https://siliconangle.com/2026/12/07/nvidia-microsoft-openai-and-notion-form-ai-data-interoperability-consortium/)
- ITPro, [Nvidia, OpenAI, and Microsoft team up on agent interoperability consortium](https://itpro.com/artificial-intelligence/agentic-ai/nvidia-openai-and-microsoft-team-up-on-agent-interoperability-consortium)
- CIO, [OpenAI, Microsoft, Nvidia push standards to let enterprises switch AI agents more easily](https://cio.com/article/4257901/openai-microsoft-nvidia-push-standards-to-let-enterprises-switch-ai-agents-more-easily.html)
- Reuters via Zawya, [Nvidia, OpenAI, Microsoft to form consortium to make AI agents interoperable](https://www.zawya.com/en/special-coverage/nvidia-openai-microsoft-to-form-consortium-to-make-ai-agents-interoperable-2857016)
- The Next Web, [OpenAI, Microsoft and Nvidia's letter lets AI memories stay private](https://thenextweb.com/news/interoperable-context-letter-ai-agent-memories-private)

---

*Want more sharp takes on AI? Browse the [AI Decoded](/ai-decoded) archive.*
