---
slug: "how-to-write-user-stories"
question: "How do you write a good user story?"
shortAnswer: "A user story describes a change from the point of view of the person who benefits, usually as \"As a [role], I want [capability], so that [benefit]\". Good stories are small, testable and open to discussion, and each carries acceptance criteria that say exactly when the work counts as done."
category: "Execution"
metaTitle: "How to Write User Stories (With Acceptance Criteria Examples)"
metaDescription: "How to write user stories that engineers can build and test: the As a / I want / so that template, the INVEST checklist, acceptance criteria in Given-When-Then, and the mistakes that make stories useless."
keywords:
  - "how to write user stories"
  - "user story template"
  - "user story examples"
  - "acceptance criteria"
  - "INVEST user stories"
  - "given when then"
accentColor: "#2563EB"
relatedCaseStudyIds:
  - "cs-21"
  - "cs-35"
  - "cs-8"
publishedAt: "2027-01-01"
updatedAt: "2027-01-01"
faqs:
  - question: "What is the difference between a user story and a requirement?"
    answer: >-
      A traditional requirement specifies what the system must do. A user story states who needs something and why, and leaves the how open for the team to work out together. The story is a placeholder for a conversation; the acceptance criteria are where it becomes as precise as a requirement.
  - question: "Who writes user stories?"
    answer: >-
      Usually the product manager or product owner drafts them, but anyone can. What matters is that engineers, design and QA refine them together before the work starts, because the conversation around a story is where most misunderstandings get caught.
  - question: "How many acceptance criteria should a user story have?"
    answer: >-
      There is no fixed number, but if a story needs more than about five or six criteria it is usually too big and should be split. Each criterion should be a pass or fail check that someone can test without asking the author what they meant.
  - question: "What is an epic?"
    answer: >-
      An epic is a large piece of work that is too big to finish in one sprint, so it gets broken down into several user stories. "Checkout redesign" is an epic; "save a card for next time" is one of the stories inside it.
---

## Where user stories come from

Kent Beck introduced user stories as part of Extreme Programming in the late 1990s, as a lighter alternative to long written specifications. The familiar three-part template came a few years later: a team at the London company Connextra started writing stories as "As a [role], I want [capability], so that [benefit]" around 2001, and agile coach Mike Cohn later credited Rachel Davies there with the format.

Ron Jeffries, another early XP practitioner, summed up what a story really is with three Cs: the **Card** (a short written token), the **Conversation** (the discussion where the detail gets worked out) and the **Confirmation** (the tests that show it is done). The card is deliberately small. It is a reminder to talk, not a replacement for talking.

## The template, one part at a time

**As a [role].** Name a specific kind of user, not "the user". "As a first-time seller" leads to a different build than "as a seller with 500 listings". If you have personas, this is where they go.

**I want [capability].** Describe what the person can do, not the screen or the button. "I want to see which listings have no photos" leaves design room; "I want a red badge on the listing card" does not.

**So that [benefit].** This is the part teams skip and the part that matters most. It tells the engineer what problem to solve, which lets them suggest a better solution than the one you pictured. Cohn treats it as optional for obvious cases, but a missing "so that" is often a sign nobody knows why the story exists.

A full example: *As a first-time seller, I want to see which of my listings have no photos, so that I can fix the ones least likely to sell.*

## Check it against INVEST

Bill Wake's INVEST mnemonic is the quickest test of whether a story is ready:

- **Independent:** it can be built and shipped without waiting on another story.
- **Negotiable:** the details are open for discussion, not a signed contract.
- **Valuable:** it delivers something a user or the business actually cares about.
- **Estimable:** the team understands it well enough to size it.
- **Small:** it fits comfortably inside one sprint.
- **Testable:** there is a clear way to prove it works.

Most weak stories fail on Small or Valuable. A story that takes three sprints is an epic in disguise. A story like "refactor the listings table" may be necessary, but it has no user benefit on its own, so it belongs with the work it enables or in your [technical debt](/answers/product-technical-debt) budget.

## Writing acceptance criteria

Acceptance criteria turn the story into something testable. Many teams write them in the Given-When-Then format that Daniel Terhorst-North and Chris Matts developed for behaviour-driven development:

- **Given** a seller has 12 listings and 3 of them have no photos,
- **When** they open their dashboard,
- **Then** the 3 listings without photos appear at the top with a prompt to add one.

Good criteria cover the main path, the empty state (a seller with zero listings) and the edge case that will bite you in production (a listing whose only photo failed to upload). If a criterion cannot be checked as pass or fail, rewrite it. "Loads quickly" is a wish; "loads in under two seconds on a 4G connection" is a test.

## Common mistakes

**Writing tasks, not stories.** "Add an API endpoint for listings" is an engineering task. The story is the user outcome that needs the endpoint.

**Stories with no real user.** "As the system, I want to log errors" is not a user story. Either find the human who benefits (the support agent who can now see why a payment failed) or write it as a task.

**Cramming the design into the story.** Pasting a full spec into the description kills the conversation the format exists to create. Link the design and keep the story about the need.

**Skipping the split.** When a story is too big, split it by workflow step, by user type or by the simple case first. Story splitting is a core PM skill, and [user story mapping](/answers/what-is-user-story-mapping) is the easiest way to see where the seams are. For the bigger picture a story sits inside, see [what a PRD is](/answers/what-is-a-prd).
