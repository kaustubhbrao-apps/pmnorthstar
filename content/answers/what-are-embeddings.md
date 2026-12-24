---
slug: "what-are-embeddings"
question: "What are embeddings?"
shortAnswer: "Embeddings are lists of numbers that represent the meaning of text, images or other data so that similar things end up close together. They let software search and compare by meaning instead of exact keywords, and they power semantic search, recommendations and retrieval for AI products."
category: "AI"
metaTitle: "What Are Embeddings? A PM's Guide to Semantic Search and Retrieval"
metaDescription: "Embeddings turn text and images into numbers that capture meaning. How they work, what they enable in AI products, and the trade-offs product managers should know."
keywords:
  - "what are embeddings"
  - "text embeddings explained"
  - "semantic search"
  - "vector database"
  - "embeddings for product managers"
accentColor: "#7C3AED"
relatedCaseStudyIds:
  - "cs-perplexity-answer-26"
  - "cs-anthropic-value-ecosystem-2026"
updatedAt: "2026-12-24"
publishedAt: "2026-12-24"
faqs:
  - question: "How are embeddings different from keywords?"
    answer: >-
      Keyword search matches the exact words in a query. Embedding search matches meaning, so a query about "cheap flights" can find a page about "budget airfare" even though they share no words. The trade-off is that exact matches such as product codes or names can be missed, which is why many products combine both methods.
  - question: "Do I need a vector database to use embeddings?"
    answer: >-
      Not always. For a small collection, you can store the vectors in an ordinary database and compare them directly. A dedicated vector index becomes useful when you have many items and need fast approximate nearest-neighbour search. Start with the simplest setup and move only when speed or scale demands it.
  - question: "What happens when I change the embedding model?"
    answer: >-
      Vectors from different models are not comparable, so switching models means re-embedding your whole collection. That makes the embedding model a real product dependency: plan for the cost and time of a re-index, and record which model produced each stored vector.
---

## The core idea

An embedding is a list of numbers, often hundreds or thousands long, produced by a model that has learned to place similar things near each other. Two sentences with the same meaning get vectors that point in nearly the same direction, even if they use different words. Distance between vectors becomes a stand-in for similarity of meaning.

You do not need to understand the individual numbers. What matters is the property: **closeness in the vector space approximates closeness in meaning.**

## What embeddings make possible

- **Semantic search.** Find documents that answer the question, not just documents that contain the words.
- **Retrieval for AI answers.** In a [RAG](/answers/what-is-rag) system, embeddings are how the right passages are found and handed to the language model.
- **Recommendations and deduplication.** Find similar products, tickets or articles, or detect near-duplicates.
- **Clustering and tagging.** Group feedback or support requests by theme without predefining categories.

## Trade-offs product managers should know

Embeddings are approximate. They retrieve things that are *probably* relevant, which is excellent for fuzzy intent and weak for exact lookups like order numbers or legal clauses. Many production systems combine embedding search with keyword search for this reason.

Quality depends on the model and on how you split content into chunks. Chunks that are too large blur meaning; chunks that are too small lose context. Evaluate retrieval on real queries, the same way you would [evaluate an LLM](/answers/what-are-llm-evals), rather than trusting a demo.

## Costs and lock-in

Embedding a collection costs compute once, and queries cost a little each time. The less obvious cost is dependency: vectors from different models cannot be mixed, so changing models means re-processing everything. Treat the embedding model like any other vendor choice, and see [build vs buy](/answers/build-vs-buy-decision) for how to weigh it.

## When not to use them

If users search by exact identifiers, or your data is small and well structured, a plain filter or keyword index is simpler, cheaper and more predictable. Reach for embeddings when the problem is genuinely about meaning.
