---
slug: ey-agentic-chain-of-control-survey-2026
title: "41% of Companies Let AI Agents Approve Big Decisions. Only 6% Can Reliably Undo Their Mistakes"
excerpt: "EY surveyed 1,754 leaders at companies using AI agents. Almost all had a near miss, and the few who can monitor, detect and roll back report more savings."
metaTitle: "EY Agentic AI Survey: Why the Undo Button Decides Agent ROI"
primaryKeyword: "AI agent governance survey"
longTailKeywords:
  - "EY agentic AI paradox report"
  - "agentic chain of control"
  - "AI agent rollback and recovery"
  - "AI agents approving business decisions"
  - "AI agent near misses enterprise"
  - "human in the loop AI agents"
category: "Enterprise AI"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-14"
faqs:
  - question: "What did the EY survey find about AI agents?"
    answer: >-
      EY and Oxford Economics surveyed 1,754 senior leaders at organizations that already use AI agents. 41% let agents make or approve material business decisions, 21% let them start financial transactions, and 99% reported at least one agent issue or near miss in the past 12 months.
  - question: "What is an agentic chain of control?"
    answer: >-
      It is EY's term for being able to monitor, detect and recover across most or all of your agents. That means live monitoring with audit logs, catching runaway behavior such as loops before it causes harm, and a set process to halt and roll back wrong actions. Only 6% of respondents had all three.
  - question: "Does stronger control really lead to more savings?"
    answer: >-
      Organizations with the full chain of control were more likely to name time or cost savings among their top sources of agent value, 64% against 39%. EY notes this is a correlation and causation could run both ways, so treat it as a strong signal rather than proof.
  - question: "What should product teams building agents do first?"
    answer: >-
      Give every agent an owner, a clear purpose and limited permissions, and match its authority to how reversible its actions are. Then build the monitoring and rollback path before widening what the agent can do on its own.
---

Almost every company running AI agents had one go wrong this year.

Very few could take back what it did.

## What the survey found

EY and Oxford Economics surveyed 1,754 senior leaders, mostly C-suite executives plus some senior government officials, across 25 countries, all at organizations that already use AI agents. [Axios](https://axios.com/2026/12/03/ey-ai-agents-governance-failures-survey) reported the findings first, and [Fortune](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/) followed with more detail on December 11.

The headline numbers, from EY's [report](https://www.ey.com/en_nl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator):

- **41%** let agents make or approve material business decisions.
- **21%** let agents start financial transactions.
- **99%** had at least one agent issue or near miss in the past year, and **53%** had one with potential impact.
- **65%** can immediately halt an agent or revoke its access.
- **6%** have what EY calls an agentic chain of control: monitoring, detection and recovery across most or all of their agents.

The answers are self-reported, and the near-miss figure includes errors caught before they did anything. Even so, the gap between how much authority agents have and how little can be reversed is hard to miss.

## Stopping is not the same as undoing

Most teams think of agent safety as a kill switch. EY breaks control into three layers, and the drop-off between them is the real story. 26% run live monitoring with audit logs. 11% can also detect runaway behavior, such as an agent looping or burning resources, before it causes harm. Only 6% can also roll back the wrong actions.

A kill switch stops the next mistake. It does nothing about the refunds already approved or the records already changed. Atul Arya of Blackstraw told Fortune most agent failures are gradual rather than dramatic, like an agent approving refunds slightly outside policy until someone notices.

## Control looks like an accelerator

The most useful finding for builders is the correlation. Organizations with the full chain of control were more likely to name time or cost savings among their top agent benefits, 64% against 39%. Their agent errors took effect less often, 23% against 38%. And they were more willing to let agents act without prior approval on financial transactions, 54% against 33%.

EY says causation could run both ways. But the pattern makes sense. Teams that can undo a mistake can afford to give agents more room, and more room is where the savings come from. As EY's Joe Depa told Axios, "Governance is not the brake that many organizations think it is."

## Reversibility is a product feature

For PMs, this turns governance into a design question. The [AI agent](/answers/what-is-an-ai-agent) you ship is only as trustworthy as its worst unrecoverable action. If every action leaves a clear record and can be reversed, you can widen autonomy step by step. If not, every new permission is a bet.

This connects to why [evals became a discipline](/ai-decoded/ai-evals-discipline-2026) and why [AI customer support needed a reality check](/ai-decoded/ai-customer-support-reality-check-2026). Testing tells you how often the agent is wrong. Recovery decides how much each wrong answer costs.

## What operators should do

- **Tie authority to reversibility.** Let agents act alone where actions are easy to undo, and require approval where they are not. This is EY's first recommendation too.
- **Give every agent an owner and an inventory entry.** EY's Raj Sharma has noted, per Fortune, that few firms can say how many agents can reach their financial systems.
- **Log for the reviewer, not the engineer.** Records should let a non-technical owner see what an agent did and why.
- **Drill the rollback.** Practice reversing a batch of bad agent actions before you need to.
- **Count the full cost.** EY recommends including monitoring and recovery costs before claiming savings.

## The takeaway

Companies are handing agents real authority faster than they are building ways to take mistakes back. The few that built the undo path are the ones seeing savings and trusting agents with more. Build the rollback first, then widen what the agent may do.

## Frequently asked questions

**What did the EY survey find about AI agents?**
EY and Oxford Economics surveyed 1,754 senior leaders at organizations that already use AI agents. 41% let agents make or approve material business decisions, 21% let them start financial transactions, and 99% reported at least one agent issue or near miss in the past 12 months.

**What is an agentic chain of control?**
It is EY's term for being able to monitor, detect and recover across most or all of your agents. That means live monitoring with audit logs, catching runaway behavior such as loops before it causes harm, and a set process to halt and roll back wrong actions. Only 6% of respondents had all three.

**Does stronger control really lead to more savings?**
Organizations with the full chain of control were more likely to name time or cost savings among their top sources of agent value, 64% against 39%. EY notes this is a correlation and causation could run both ways, so treat it as a strong signal rather than proof.

**What should product teams building agents do first?**
Give every agent an owner, a clear purpose and limited permissions, and match its authority to how reversible its actions are. Then build the monitoring and rollback path before widening what the agent can do on its own.

## Sources

- Axios, [Exclusive: AI agents are outrunning corporate guardrails](https://axios.com/2026/12/03/ey-ai-agents-governance-failures-survey)
- Fortune, [AI agents EY survey: near misses and controls](https://fortune.com/2026/12/11/ai-agents-ey-survey-near-misses-controls/)
- EY, [The agentic AI paradox: Control isn't a brake, it's an accelerator](https://www.ey.com/en_nl/insights/ai/the-agentic-ai-paradox-control-isnt-a-brake-its-an-accelerator)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
