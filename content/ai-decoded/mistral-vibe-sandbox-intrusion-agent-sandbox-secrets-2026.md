---
slug: mistral-vibe-sandbox-intrusion-agent-sandbox-secrets-2026
title: "Mistral's Vibe Sandbox Intrusion Is a Warning About What You Hand Coding Agents"
excerpt: "Mistral says an intruder reached some Vibe sandboxes from early November, and it cannot say what was copied. The lesson: agent sandboxes are credential stores."
metaTitle: "Mistral Vibe Sandbox Intrusion: What Teams Using Coding Agents Should Do"
primaryKeyword: "Mistral Vibe sandbox intrusion"
longTailKeywords:
  - "ai coding agent sandbox security"
  - "mistral vibe breach what to do"
  - "rotate github token coding agent"
  - "least privilege ai coding agents"
  - "ai vendor breach disclosure delay"
  - "agent sandbox secrets management"
category: "Agents"
audience:
  - "PM"
  - "Founder"
  - "Operator"
publishedAt: "2026-12-30"
faqs:
  - question: "What did Mistral disclose?"
    answer: >-
      According to press reports of a customer notice dated December 24, an unidentified third party accessed a limited number of temporary Vibe workspaces. Only sandboxes created on November 3 or 4 that were still active during the intrusion could have been reached, and Mistral said it blocked the intruder's access.
  - question: "What data was exposed?"
    answer: >-
      Unknown. Reports say Mistral could not establish what was copied. Affected sandboxes could have held GitHub source code, uploaded files or session histories, plus any passwords or tokens left there.
  - question: "What should Vibe users do?"
    answer: >-
      Based on the coverage, rotate credentials that may have been exposed, check GitHub permissions, and review repository changes made since November 3. Avoid placing production secrets in agent sandboxes and use limited-rights test credentials instead.
  - question: "Is the shell permission advisory related?"
    answer: >-
      Not according to what the sources establish. Mistral's separate advisory MAI-2026-003 covers shell permission vulnerabilities fixed in Vibe 2.25.4, and the reports reviewed do not link it to this intrusion.
---

An AI vendor tells customers someone got into their coding sandboxes. Seven weeks after it happened.

Whatever the final facts turn out to be, the pattern is the one every team running coding agents should plan for.

## What has been reported

Mistral has told some users of its Vibe coding assistant that an unidentified third party accessed a limited number of the temporary workspaces the service uses, according to a customer notice dated December 24 as relayed by [ActuIA](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/), [EconoTimes](https://econotimes.com/Mistral-Says-Vibe-Workspace-Intrusion-May-Have-Exposed-User-Data-1790015) and [Arageek](https://www.arageek.com/en/intruder-accessed-mistrals-vibe-coding-workspaces-company-tells-users). French-language wire coverage on [La Libre](https://www.lalibre.be/dernieres-depeches/2026/12/27/incident-de-securite-en-novembre-chez-mistral-qui-a-depuis-renforce-sa-plateforme-RZYPTXRLSBCMHHQGRK4VVK7GBQ/) also reports a November security incident at Mistral.

Per those reports, only sandboxes created on November 3 or 4 that were still active during the intrusion could have been reached. Mistral said it blocked the intruder's access. These are secondhand accounts of a notice, not a Mistral statement we reviewed directly, so treat details as reported.

## "We can't say what was copied" is the real story

Reports say Mistral could not establish what individual sandboxes held or what, if anything, was copied. The number of affected users and the intruder's method are not public, and the notice reportedly does not say when Mistral detected the intrusion.

That last gap matters. The roughly 50 days between November 4 and the December 24 notice do not by themselves prove delay. But without a detection date, customers cannot judge it either.

## An agent sandbox is a credential store

Reports say each Vibe Code Web sandbox receives a GitHub token that lets the agent read selected repositories and push code in the user's name. Pushed branches remain after a sandbox ends, so changes made since November 3 are worth reviewing.

This is the structural point. A coding agent needs access to be useful, and that access lives in an environment you do not control. Sandboxes also accumulate things: environment variables, pasted keys, uploaded files, session histories. Anyone who reaches the sandbox inherits the lot.

## What operators should do this week

- **Scope tokens to the minimum.** Per-repo, short-lived, no org-wide write.
- **Keep production secrets out.** Reports say Mistral itself recommends limited-rights test credentials in sandboxes.
- **Review agent-authored commits.** Treat unfamiliar branches or changes as an incident signal, not noise.
- **Ask vendors for breach terms.** Notification windows and sandbox retention belong in procurement questions, next to uptime.

One caution: Mistral's separate advisory MAI-2026-003 describes shell permission vulnerabilities fixed in Vibe 2.25.4. The reports reviewed do not link it to this intrusion, so do not conflate the two.

## The takeaway

Assume any agent sandbox will eventually be read by someone you did not invite. Design for that: least-privilege tokens, no production secrets, and a vendor contract that tells you fast. The cost of agent convenience is a new place for your credentials to live.

## Frequently asked questions

**What did Mistral disclose?**
According to press reports of a customer notice dated December 24, an unidentified third party accessed a limited number of temporary Vibe workspaces. Only sandboxes created on November 3 or 4 that were still active during the intrusion could have been reached, and Mistral said it blocked the intruder's access.

**What data was exposed?**
Unknown. Reports say Mistral could not establish what was copied. Affected sandboxes could have held GitHub source code, uploaded files or session histories, plus any passwords or tokens left there.

**What should Vibe users do?**
Based on the coverage, rotate credentials that may have been exposed, check GitHub permissions, and review repository changes made since November 3. Avoid placing production secrets in agent sandboxes and use limited-rights test credentials instead.

**Is the shell permission advisory related?**
Not according to what the sources establish. Mistral's separate advisory MAI-2026-003 covers shell permission vulnerabilities fixed in Vibe 2.25.4, and the reports reviewed do not link it to this intrusion.

## Sources

- ActuIA: [Mistral AI warns some Vibe users of an intrusion in early November](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/)
- EconoTimes: [Mistral Says Vibe Workspace Intrusion May Have Exposed User Data](https://econotimes.com/Mistral-Says-Vibe-Workspace-Intrusion-May-Have-Exposed-User-Data-1790015)
- Arageek: [Intruder accessed Mistral's Vibe coding workspaces, company tells users](https://www.arageek.com/en/intruder-accessed-mistrals-vibe-coding-workspaces-company-tells-users)
- La Libre: [Incident de sécurité en novembre chez Mistral](https://www.lalibre.be/dernieres-depeches/2026/12/27/incident-de-securite-en-novembre-chez-mistral-qui-a-depuis-renforce-sa-plateforme-RZYPTXRLSBCMHHQGRK4VVK7GBQ/)
- Mistral docs: [Security advisory MAI-2026-003](https://docs.mistral.ai/resources/security-advisories/MAI-2026-003)

---

*Want more sharp takes on AI tooling? Browse the [AI Decoded](/ai-decoded) archive.*
