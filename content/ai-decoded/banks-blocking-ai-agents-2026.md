---
slug: banks-blocking-ai-agents-2026
title: "Banks Are Slamming the Door on AI Agents. Builders Should Take Notes"
excerpt: "Major banks are reportedly blocking third-party AI agents that log in with customer credentials. The fight is about liability and permission, not just security."
metaTitle: "Banks Block AI Agents: What It Means for Agent Builders"
primaryKeyword: "banks blocking AI agents"
longTailKeywords:
  - "AI agents bank account access"
  - "agentic commerce authorization"
  - "open banking AI agents"
  - "third-party AI agent liability"
  - "credential sharing AI agents risk"
  - "building AI agents for finance"
category: "Agents"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-07"
faqs:
  - question: "Which banks are blocking AI agents?"
    answer: >-
      Reports say JPMorgan Chase, Citigroup, Bank of America, Charles Schwab and Morgan Stanley have moved to block or restrict third-party AI agents, with Wells Fargo reportedly changing its terms rather than imposing a hard block. Coverage also describes similar moves by banks in the UK and Canada.
  - question: "Why are banks blocking them?"
    answer: >-
      Banks cite security and liability. Agents that log in with a customer's own username and password can move money in ways the bank cannot easily verify as authorized. JPMorgan has reportedly said customers who share credentials bear responsibility for what an agent does.
  - question: "Can customers still give AI tools access to their financial data?"
    answer: >-
      In some cases. Citi has said customers can grant limited, read-only access through approved open banking providers, while direct login and transactions by third-party agents are not allowed.
  - question: "What should teams building AI agents do?"
    answer: >-
      Avoid designs that depend on impersonating a user with their password. Use official APIs and scoped, revocable authorization wherever a platform offers them, and plan for platforms to block credential-based access.
---

AI agents were supposed to be the new customers. Banks are treating them like intruders.

The reason is less about hackers and more about who pays when an agent gets it wrong.

## What's happening

Multiple outlets, including [American Banker](https://www.americanbanker.com/news/banks-are-blocking-external-ai-agents-is-this-sustainable), [the National Law Review](https://natlawreview.com/article/major-banks-move-block-or-limit-customer-directed-ai-agents) and [IBTimes](https://www.ibtimes.co.uk/us-banks-restrict-third-party-ai-agents-1827325), report that large US banks are blocking or restricting third-party AI agents that access customer accounts using the customer's own login credentials. Reporting names JPMorgan Chase, Citigroup, Bank of America and Charles Schwab, among others. One law-firm analysis says Wells Fargo changed its online access terms to reallocate risk rather than impose a hard block. Reuters, citing anonymous sources, is reported to have said the restrictions cover several large banks; one account notes that claims of agents acting independently inside accounts trace to Axios reporting that Reuters did not verify.

Citi's stated position, per the coverage: third-party agents may not log in or transact through its digital banking platforms, though customers can still grant limited read-only access through approved open banking providers. Other coverage describes similar moves by banks in the UK and Canada, such as RBC.

## It's a liability fight wearing a security costume

Security is the stated reason, and it's real: an agent holding a password can do anything the user can. But notice the second move. JPMorgan has reportedly said credential sharing is insecure and that customers who hand over login details are responsible for what the agent does.

That is contract language. Banks are drawing a line on who bears the loss if an agent buys the wrong thing or drains the wrong account. Until that's settled, the safest institutional answer is no.

## The read-only versus credentials split

The law-firm analysis frames the emerging line as a split: read-only access through approved, tokenized channels is tolerable; an agent that impersonates the customer is not. It maps this onto the existing open-banking model, applied to a new kind of third party. That is analysis, not a regulator's statement, and the legal footing for US open banking rules is reportedly unsettled, so there is no clean regulated route for agents yet.

## Will the blocks hold?

An industry commentator quoted in coverage predicts agents will simply help customers open accounts at less restrictive firms. That's plausible. A block that pushes customers toward competitors is a cost the bank pays too. Expect the equilibrium to be sanctioned access: agent-specific APIs, scoped permissions, audit trails, and explicit liability terms.

## Lessons for anyone building agents

- **Don't build on password impersonation.** It's a product that works until a platform decides to stop it, and that decision is now being made.
- **Treat authorization as the product.** Scoped, revocable, logged permission is what makes an agent insurable and sellable.
- **Design for read first.** Read-only value is easier to get approved than transaction authority.
- **Make liability explicit.** Your terms should say who is responsible when the agent acts, because the platforms are already writing theirs.

## The takeaway

The banks are the early warning for every platform an agent touches. Retail, travel, healthcare and payments will face the same question: who authorized this, and who pays when it's wrong? Agent builders who solve delegated authority properly, instead of working around the front door, will be the ones left standing when the doors close.

## Frequently asked questions

**Which banks are blocking AI agents?**
Reports say JPMorgan Chase, Citigroup, Bank of America, Charles Schwab and Morgan Stanley have moved to block or restrict third-party AI agents, with Wells Fargo reportedly changing its terms rather than imposing a hard block. Coverage also describes similar moves by banks in the UK and Canada.

**Why are banks blocking them?**
Banks cite security and liability. Agents that log in with a customer's own username and password can move money in ways the bank cannot easily verify as authorized. JPMorgan has reportedly said customers who share credentials bear responsibility for what an agent does.

**Can customers still give AI tools access to their financial data?**
In some cases. Citi has said customers can grant limited, read-only access through approved open banking providers, while direct login and transactions by third-party agents are not allowed.

**What should teams building AI agents do?**
Avoid designs that depend on impersonating a user with their password. Use official APIs and scoped, revocable authorization wherever a platform offers them, and plan for platforms to block credential-based access.

## Sources

- American Banker, "Banks are blocking external AI agents. Is this sustainable?": [americanbanker.com](https://www.americanbanker.com/news/banks-are-blocking-external-ai-agents-is-this-sustainable)
- National Law Review, "Major Banks Move to Block or Limit Customer-Directed AI Agents": [natlawreview.com](https://natlawreview.com/article/major-banks-move-block-or-limit-customer-directed-ai-agents)
- IBTimes UK, "Unauthorized AI Agents Are Already Inside Bank Accounts": [ibtimes.co.uk](https://www.ibtimes.co.uk/us-banks-restrict-third-party-ai-agents-1827325)
- Money.ca, RBC and AI agents: [money.ca](https://money.ca/banking/rbc-ai-agents-banking-osfi-warning)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
