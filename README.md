# Chappy — A Personal AI Memory System Inspired by the Human Brain

**One person's memory, shared across AI conversations and connected models.** Chappy lets an AI consult the same owner-controlled records after a chat ends or the model changes. The memory lives on the owner's Windows PC, not inside a particular model.

This is a working personal project, not a commercial memory service or a downloadable app.

## A Note from the Owner

Chappy was built for my personal use, but I hope its development history, experiments, failures, and source code can help others working on AI memory systems.

I have no intention of monetizing this repository, now or in the future.

If researchers, developers, or AI companies can learn something from this project and use those lessons to improve AI, I would be delighted.

I am not a professional programmer. I identify problems through everyday use, while AI assistants handle the technical implementation.

If anything here helps advance AI, that alone makes sharing it worthwhile.

### A small personal request

If you cite, discuss, or build upon Chappy's code or development records, I would be happy if you included the words **`chabi code`** somewhere of your choosing, whether in an acknowledgment, a footnote, or a code comment.

Chabi is the name of my beloved dog. I simply hope his name might live on in something that helps advance AI.

This is entirely optional, not a condition of use or citation.

## How the project began

A decision made in one chat could take hours. In the next chat, explaining how the decision had been reached could take almost as long. Chappy began with a practical question from one AI user: **Could a new conversation pick up where the last one ended, even if a different model answered?**

## Who does the work

- **The owner** decides what is needed, tests it in everyday use, identifies failures and accepts or rejects changes.
- **AI assistants** handle technical design, coding, testing, maintenance and documentation under the owner's direction.

The aim is practical continuity for one person, not complexity for its own sake.

## How it works at a glance

```mermaid
flowchart TD
    U["Owner: goals and feedback"] --> A["Connected AI chats and models"]
    A <--> C["Chappy connection"]
    C <--> P["PC Memory: original records, rules and experience"]
    P --> R["Private recovery copy: selected records"]
```

**The PC is the source of truth.** The private recovery copy is not a second authority. Connected models can use the same memory interface, but the model must still decide to retrieve the right source and use it correctly.

## What Chappy can do

- **Read two current sources in one request.** The assistant applies the rules first, then the experience record. These reads can proceed during unrelated work. [Measurements](ARCHITECTURE.md#what-was-timed) show where long waits remain.
- **Continue a conversation.** Connected assistants can consult the same owner-controlled Windows PC. Short handoffs point to decisions, corrections and original records. A new chat can recover what was saved and what its history interface makes available.
- **Find a source from a clue.** If a phrase depends on an earlier conversation, the assistant can attach the phrase and a little context to a normal read. An index returns up to three source references. The assistant opens the relevant record and checks how the story ended.
- **Learn from experience.** A shared record connects an observed mistake or success with the circumstances and an action to take next time. A later conversation provides the test of whether the assistant applied it. This learning takes place in external records. Model weights are unchanged.
- **Save and recover work.** Saves have revision checks and are read back independently. Selected PC records synchronize to a private recovery copy. Production changes also require verified rebuild materials. The owner's PC remains the authority.

## What has actually been demonstrated

The current system can retrieve shared rules and experience in one request, follow source references, and verify version-checked saves. [Measurements](ARCHITECTURE.md#what-was-timed) record where delays remain; they do not establish universal response speed or perfect model compliance.

**Cross-model conversation continuity.** The owner reports successfully restoring previous conversation context with Muse, Grok, and Claude using the shared Chappy memory system. These are real-world owner observations, not independently benchmarked trials; the depth and accuracy of each restoration were not measured here. They show practical use beyond a single AI provider.

One December test illustrates both the value and the limit. GPT-6 Instant followed an everyday reference to an earlier project and recovered its later change of direction. Its final answer also added an explanation that conflicted with the source. Reaching the right record and giving a faithful answer are two separate results. [Development history](HISTORY.md)

[Removal and restoration](ARCHITECTURE.md#removing-a-completed-work-file) are live for reviewed work files. A disposable note was restored from history and two redundant copies were removed after verification.

## What guides the work

Human memory offers practical questions. What brings an old episode to mind? How does a correction influence the next decision? What belongs in a short reminder, and when should the assistant return to the original account? Chappy borrows those functions as design guides. Its implementation uses documents, indexes and explicit reads. The project pursues continuity for one person, with accuracy, speed, simplicity and recovery taking precedence over adding features.

For [eligible component updates](ARCHITECTURE.md#approving-a-component-update), the owner reviews the change once on an authenticated page. The PC checks the approved version before it writes and keeps a recovery copy.

## Where to start reading

Start with the story, then go deeper only if you want the technical details.

| Document | What readers will find |
| --- | --- |
| [History](HISTORY.md) | Dated decisions, reversals, owner observations and the original problems behind them. |
| [Architecture](ARCHITECTURE.md) | How recall, revision checks and recovery work, and exactly what the timing measurements include. |
| [Changelog](CHANGELOG.md) | Changes, experiments, small adjustments and rejected approaches, with reasons and observed outcomes. |
| [Everyday experience reports](experience/README.md) | Privacy-filtered daily-use failures, recurrence, corrections, and evidence suitable for support reports. |

Developers can also inspect the [source-coverage explanation](ARCHITECTURE.md#source-coverage-and-dependencies) and the linked implementation snapshot below.

## Follow a memory through the code

Start with [the Windows memory adapter](windows/code/v1/memory-adapter.js). In `stageWrite`, a proposed edit carries the revision the writer saw. When another edit has already changed that revision, the function stops before writing a new version.

| Question | Read this code |
| --- | --- |
| How does a phrase bring back an earlier record? | [Windows gateway](windows/code/v1/gateway-adapter.js) · `recallModule`, `select`, `retrieve` |
| How does a read reach the PC and return with a receipt? | [Relay](relay/worker.js) · `fileEndpointCall`, `runDirectFile`, `readOriginalResult` |
| How does a change reach the ledger and its indexes? | [Local write plan](windows/code/v1/memory-local-first.cjs) · [Grouped writes](windows/code/v1/memory-local-first-io.cjs) · [Ledger](windows/code/v1/memory-adapter.js) |
| Which parts can I inspect here? | [Source coverage and dependencies](ARCHITECTURE.md#source-coverage-and-dependencies) |

This snapshot contains selected code from the system in use on December 16, 2026. It includes complete modules and marked excerpts. Neutral names replace private references. Japanese matching terms remain in the code because they affect which records it selects. The files support inspection of the implementation. They do not form a deployable service.

## Background and related reading

The owner also runs Kankyusha, where an October account describes the experiment while GitHub still held the working memory. [Kankyusha in English](https://kankyusha.freedom-life-td4.workers.dev/en/) · [Kankyusha in Japanese](https://kankyusha.freedom-life-td4.workers.dev/ja/) · [The owner's account of the first experiments](https://kankyusha.freedom-life-td4.workers.dev/en/articles/chatgpt%E3%81%8C%E4%BC%9A%E8%A9%B1%E3%82%92%E5%BF%98%E3%82%8C%E3%82%8B%E3%81%AE%E3%81%A7-ai%E3%81%A8%E4%B8%80%E7%B7%92%E3%81%AB%E5%A4%96%E9%83%A8%E8%A8%98%E6%86%B6%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%A6%E3%81%BF%E3%81%9F)

## Questions where outside perspectives would help

I would especially welcome ideas, criticism, or comparable research on three practical problems:

1. **Getting an assistant to retrieve memory when it matters.** A useful record can exist and be searchable, yet the model may never call the memory tool. What lightweight approaches improve retrieval decisions across models without relying on a particular provider?
2. **Using corrections without confusing related episodes.** A search may find the right conversation but an assistant can still favor an older statement or mix it with a different discussion. How should evidence selection preserve the owner's later correction and the original context?
3. **Keeping long-term recall accurate as records accumulate.** How can a small, local, non-LLM retrieval system maintain useful ranking over months or years without forcing every new chat to ingest large amounts of history?

These are invitations to compare approaches, not claims that the problems are unsolved everywhere. Relevant papers, reproducible examples, critiques of the existing design, and alternative algorithms are all welcome. The [architecture](ARCHITECTURE.md), [experiments and failures](CHANGELOG.md), and [experience reports](experience/README.md) provide starting points.

## Feedback

Developers, researchers and other readers are welcome to bring criticism, relevant research or a comparable observation to [GitHub Issues](https://github.com/kankyusha/chappy/issues). When discussing a measurement, identifying what was timed makes comparisons much easier. The owner decides whether to respond or adopt a suggestion.

The owner keeps conversations, memory contents, connection settings, deployment credentials and recovery packages private. The running system operates independently of this repository. This snapshot grants no software license.
