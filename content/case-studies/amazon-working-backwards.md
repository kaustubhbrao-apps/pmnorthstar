---
id: cs-21
slug: amazon-working-backwards
company: Amazon
title: Amazon's Jeff Bezos 'Working Backwards' Method
category: Strategy
description: >-
  Amazon's product process starts with writing the press release before building
  anything. If you can't write a compelling press release, the product isn't
  worth building.
outcome: 'AWS, Kindle, Alexa, Prime all born from this process. $500B+ revenue.'
year: 2004
tags:
  - process
  - innovation
  - customer obsession
logo: "\U0001F4E6"
faqs:
  - question: What is Amazon's 'working backwards' process?
    answer: >-
      Amazon's working-backwards process starts every new product or feature
      with a written press release — describing the launch as if it were
      happening tomorrow. If the press release doesn't sound compelling, the
      product isn't worth building. The PR forces clarity about customer
      benefit, market positioning, and why-now before any code gets written.
  - question: What does the FAQ in working backwards include?
    answer: >-
      Working-backwards documents include an FAQ section that anticipates the
      hard questions: Why would customers care? Why is this better than
      alternatives? What could go wrong? What does success look like? The FAQ
      surfaces disagreements within the team early — much cheaper than
      discovering them after 6 months of engineering.
  - question: Has working backwards killed Amazon products?
    answer: >-
      Yes — repeatedly. Many internal Amazon ideas die at the working-backwards
      stage because the press release reveals the idea doesn't actually solve a
      customer problem worth solving. Most famously, the process killed earlier
      versions of the Fire Phone proposal — though one version eventually got
      past the gate and launched anyway, becoming one of Amazon's biggest
      product failures.
publishedAt: '2026-05-18'
updatedAt: '2026-11-17'
---

**Amazon's Working Backwards process exists to prevent the single most common and expensive failure in product development: building something impressive that nobody wants. It does this by inverting the usual sequence — the team writes the launch-day press release before writing a line of code, forcing the customer value proposition to be articulated and tested before any resources are committed. The genius is not the document; it is the discipline it imposes. If you cannot explain, in two plain paragraphs, why a customer would care, no amount of engineering will save the product — and Working Backwards makes you confront that at the cheapest possible moment, not after months of build.**

The process has produced AWS, Kindle, Alexa, and Prime, but its real contribution is a repeatable way to kill bad ideas early and clarify good ones before they cost anything.

## The ritual: a press release before any code

At Amazon, a new product begins not with a spec, a prototype, or a competitive analysis, but with the announcement that would go out on launch day. Formalized around 2004, the press release must state the customer problem, the proposed solution, the benefits in the customer's own language, and a fictional customer quote expressing genuine delight. If it reads as boring, confusing, or unconvincing, the product does not advance — regardless of how technically feasible or strategically interesting it is. The document is a filter that runs before the expensive work starts.

## The failure it's engineered to prevent

Working Backwards targets a specific, costly failure mode. Traditional development starts from technical capabilities or competitive features and hopes to find customers later, which Amazon saw producing an unacceptable rate of expensive misses — engineers spending months building against assumptions about customer needs, only to learn at launch the assumptions were wrong. The press release flips the sequence: it forces the value proposition to be confronted before any investment, so a weak idea dies on a page instead of after a quarter of engineering. The entire value is in moving the moment of truth upstream, where being wrong is cheap.

## Why the format itself does the work

Bezos's real decision was not inventing the press release but making it non-negotiable and pairing it with a FAQ that answers two kinds of questions — external (pricing, availability, compatibility) and internal (architecture, cost, timeline). Together they form a six-page narrative memo that replaced the PowerPoint decks Bezos banned, on the belief that slides reward presentation skill and superficial thinking over analytical rigor. Prose forces complete arguments where bullets permit gaps. The format is not bureaucracy; it is a constraint that makes sloppy reasoning visible.

## The meeting ritual that removes politics

Execution is deliberate. Every product review opens with 20–30 minutes of silent reading, so everyone shares the same understanding before discussion — eliminating the asymmetry where the presenter prepared for hours and attendees wing it. The conversation then stays on the document: Is the customer problem real? Is the solution compelling? Are the benefits clearly stated? By anchoring to a written customer narrative, the discussion is about the customer rather than internal politics or the loudest voice, which is how the process also democratizes product thinking — anyone can write a press release, so good ideas can come from anywhere.

## The proof: the products it produced

The method generated Amazon's most transformative products, each born as a press release before a product. AWS (2006) imagined any developer renting computing on demand without buying servers — a business that would grow into a roughly $100-billion-a-year run rate. Kindle (2007) imagined downloading any book in 60 seconds. Prime (2005) imagined unlimited two-day shipping for a flat annual fee. Alexa (2014) imagined a voice assistant controlling your home. In each, the press release clarified the vision in a way specs never could, because it forced the benefit into plain, jargon-free customer language — and the clarity of that sentence is what told the team whether the thing was worth building. The framework has since spread industry-wide, taught alongside jobs-to-be-done and design sprints and documented in the book *Working Backwards* by former Amazon executives Colin Bryar and Bill Carr.

## The gate is a filter, not an oracle

The honest version of this story includes the misses. A compelling press release proves an idea can be *described* well, not that it will *sell* — and Amazon's own history supplies the counterexample. The Fire Phone cleared the working-backwards gate and launched in 2014 on a confident narrative, then met near-total rejection; Amazon took a roughly $170 million inventory write-down on it within a single quarter. Working Backwards reliably kills ideas that cannot even be articulated, and it sharpens the ones that survive — but it cannot save an idea whose articulation is persuasive while its read of the market is wrong. The discipline lowers the rate of expensive misses; it does not abolish them, and treating a well-written memo as proof of demand is its most seductive failure mode.

## What this means for operators

- **Write the launch announcement before you build.** If the press release is boring, confusing, or unconvincing, the product is too — and you have learned it for the cost of a page instead of a quarter. Move the test of value proposition upstream of engineering.
- **If you can't explain the benefit in two plain paragraphs, more features won't help.** A weak value proposition is not fixed by adding scope; it is fixed by finding a real customer problem. Articulating customer value in simple language is the core PM skill, and any process that forces it improves outcomes.
- **Prose exposes what slides hide.** A narrative memo demands complete arguments where bullet points let gaps pass. Make people write and read in full sentences when the decision matters.
- **Anchor decisions to a shared written artifact, read in the room.** Silent reading removes preparation asymmetry and keeps the discussion on the customer rather than politics. It also lets good ideas surface from anywhere, not just from senior people with the loudest voices.
