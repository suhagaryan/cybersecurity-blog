---
title: "Can your AI assistant keep a document private?"
date: 2026-12-25 12:00:00 +0530
topic: AI Security
tags: [rag, retrieval, privacy, AI]
description: "A private file can surface in a perfectly ordinary answer. Follow its permissions from search to cache."
cover: /assets/cyber/post-3.webp
image: /assets/cyber/post-3.webp
minutes: 2
---

Two people ask the same company chatbot, “When does the new office open?” The public announcement says June. A private planning document suggests the move could slip into July.

The most relevant paragraph might be the one a reader has no permission to see. That makes access control part of the search problem.

## Follow a paragraph through the system

A retrieval-augmented generation system, or RAG system, typically splits documents into smaller passages. It then searches those passages for context to include with a question. By the time the model sees a paragraph, a decision about disclosure has already been made.

Give every passage a reliable link to its original document and organisation. At query time, check the current reader’s permissions against the source. Only authorised passages should reach the model.

## What happens when someone changes teams?

Suppose an employee moves from facilities to marketing. They lose access to the private planning folder. Their old search history and previously generated responses may still mention the July delay.

Three details make this transition easier to reason about.

1. **Check current membership.** A copy of last month’s permissions can keep an old role alive.
2. **Scope cached answers.** Two identical questions can have different permitted answers. Include the relevant access context in the cache key and invalidate entries when that context changes.
3. **Track derived data.** A deleted document can leave passages, summaries and cached answers behind. Keep enough provenance to find and remove them.

## What I would put in a regression test

Create a fictional public announcement and a restricted memo. Give one test reader access to both. Give the other only the announcement. Ask the same question with a warm cache, then remove the first reader’s extra permission and repeat.

Check the passages supplied to the model as well as the answer. A model that happens to leave out the private detail can make a broken retrieval policy look correct.

[OWASP’s RAG security guide](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html) goes deeper into permissions and deletion.
