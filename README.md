# Chappy — A Personal AI Memory System Inspired by the Human Brain

**One person's memory, shared across AI conversations and connected models.** Chappy lets an AI consult the same owner-controlled records after a chat ends or the model changes. The memory lives on the owner's Windows PC, not inside a particular model.

This is a working personal project, not a commercial memory service or a downloadable app.

**Documentation status, January 2, 2027 (JST):** the private running system has reached verified production generation 20 (relay v87; recovery v22). The public source snapshot is still the redacted **December 16, 2026** snapshot; it is historical, not the current deployable code. Later developments are described in this repository's English records without publishing personal memory, new private source, operational credentials or recovery packages. See the [latest development history](HISTORY.md#december-28january-1--a-reliable-foundation-for-continuous-improvement), [current architecture notes](ARCHITECTURE.md#production-architecture-as-of-january-2-2027), and [audit and remediation](CHANGELOG.md#january-1-2027-jst--fresh-system-audit-and-comprehensive-remediation).

[Research topics](#where-to-start-reading) · [Current design](ARCHITECTURE.md) · [Decisions](HISTORY.md) · [Experiments](CHANGELOG.md) · [Observations](experience/incidents.md)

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
- **Keep parts of a conversation automatically.** Ordinary chat and Work (the task-oriented chat mode) can send the previous completed reply and the new message while retrieving both required references. The [first chat check](CHANGELOG.md#limited-rollout-in-ordinary-chat) preserved three messages. A [Work check](CHANGELOG.md#work-capture-in-production) confirmed a prompted write, while three short responses without an explicit tool request had no matching capture we could verify. The final answer needs a later turn or a separate save.
- **Continue a conversation.** Connected assistants can consult the same owner-controlled Windows PC. Short handoffs point to decisions, corrections and original records. A new chat [starts with the previous conversation](ARCHITECTURE.md#starting-a-new-conversation) and looks up older originals by relevance.
- **Find a source from a clue.** If a phrase depends on an earlier conversation, the assistant can attach the phrase and a little context to a normal read. The PC returns up to three references. A [focused change](CHANGELOG.md#a-current-comparison-lost-its-reference-during-retrieval) keeps a specific current reference in view when older passages compete for those slots. The assistant opens the relevant record and checks how the story ended. When the location is unclear, [text search can point to lines in the original](CHANGELOG.md#reading-around-a-match) so the assistant can read just the relevant passage.
- **Tell who said what.** Search can distinguish the owner's words from the assistant's suggestions in an automatically saved exchange and show whether a match comes from an original, excerpt or summary. [How attribution works](ARCHITECTURE.md#reading-an-exchange-with-two-speakers).
- **Learn from experience.** A shared record connects an observed mistake or success with the circumstances and an action to take next time. A later conversation provides the test of whether the assistant applied it. This learning takes place in external records. Model weights are unchanged.
- **Save and recover work.** [Explicit saves and important records](ARCHITECTURE.md#writing-and-restoring-memory) require an independent read. Ordinary autosave can return before storage finishes. Selected PC records synchronize to a private recovery copy. Production changes also require verified rebuild materials. The owner's PC remains the authority.

### Developments since the December 16 source snapshot

- **Broader first-pass associative recall.** Automatic conversation originals can now be combined with relevant manually maintained notes, decisions, project documents and experience records, in a small provenance-preserving evidence budget. Selection uses corrections and source attribution; a spelling-aware candidate has been adopted. These changes have demonstrated retrieval improvements in limited isolated comparisons, not universal accurate spontaneous recall. The later [compact personal-judgment candidate](CHANGELOG.md#compact-personal-judgment-recall--production-adoption-generation-13) has been adopted following focused isolated verification. Positive spontaneous first-answer benefit remains unmeasured in production.
- **Longer complete-original capture.** The combined operation accepts up to 8,192 UTF-16 code units per utterance, subject to unchanged independent encoded-byte limits; genuinely oversized originals still follow the verified no-truncation fallback. Existing save and synchronization semantics are preserved.
- **Less routine work.** Required documents were consolidated from 122,702 B to 34,404 B at the measured December 31 checkpoint, retaining useful lessons and detailed historical originals separately. Repeated source reads, processing of terminal records, scratch accumulation and GUI idle overhead were reduced. Document size and isolated PC cost are not measurements of total conversational speed.
- **Sustainable maintenance and recovery.** An authenticated limited differential updater supports much larger future updates, coherent GUI and ordinary releases, coordinated restart and independent forward/reverse recovery. The PC is authoritative; private GitHub serves as a synchronized recovery copy, not a second competing authority.
- **Verified monthly audit access.** The existing read-only audit compares registered source metadata with the private recovery copy without retrieving raw conversation bodies. Production audit result delivery and a later ordinary update with the new GUI were verified.

## What has actually been demonstrated

The January 1 production verification matched all 992 program files, checked actual authenticated service reconnection, normal monitoring and GUI restoration, automatic original-text saving and independent synchronization readback. The already completed monthly audit was retrieved rather than rerun: 1,757 authoritative local sources, 1,749 matching, four pending at its original snapshot later synchronized, four retained legacy index differences, nine remote-only records outside the PC count, no missing or unverified records. A fixed clean reconstruction with official external distributions and subsequent exact differential verification did not need the original PC's full program ZIP. Full replacement-hardware startup and credential restoration were not demonstrated.

The current system can retrieve shared rules and experience in one request, follow source references, and verify version-checked saves. [Measurements](ARCHITECTURE.md#what-was-timed) record where delays remain; they do not establish universal response speed or perfect model compliance.

**Cross-model conversation continuity.** The owner reports successfully restoring previous conversation context with Muse, Grok, and Claude using the shared Chappy memory system. These are real-world owner observations, not independently benchmarked trials; the depth and accuracy of each restoration were not measured here. They show practical use beyond a single AI provider.

One December test illustrates both the value and the limit. GPT-6 Instant followed an everyday reference to an earlier project and recovered its later change of direction. Its final answer also added an explanation that conflicted with the source. Reaching the right record and giving a faithful answer are two separate results. [Development history](HISTORY.md)

[Removal and restoration](ARCHITECTURE.md#removing-a-completed-work-file) are live for reviewed work files. A disposable note was restored from history and two redundant copies were removed after verification.

## What guides the work

Human memory offers practical questions. What brings an old episode to mind? How does a correction influence the next decision? What belongs in a short reminder, and when should the assistant return to the original account? Chappy borrows those functions as design guides. Its implementation uses documents, indexes and explicit reads. The project pursues continuity for one person, with accuracy, speed, simplicity and recovery taking precedence over adding features.

For [eligible component updates](ARCHITECTURE.md#approving-a-component-update), the owner reviews the change once on an authenticated page. The PC checks the approved version before it writes and keeps a recovery copy.

## Where to start reading

### Five experiments to start with

- **Long-term recall.** [A wrong episode stopped a trial](CHANGELOG.md#a-wrong-episode-in-the-fresh-chat-trial). Follow the repair through the two-question retest.
- **Using retrieved evidence.** [Broader tests](CHANGELOG.md#where-retrieval-still-failed) scored passage coverage and first answers separately.
- **Autonomous initiation.** [Work capture](CHANGELOG.md#work-capture-in-production) compared unprompted inquiries with a requested operation.
- **Failure recording.** [An isolated correction trial](CHANGELOG.md#observing-the-first-action-and-experience-recording) found an unsupported claim in a verified write.
- **Latency and reliability.** [Three checkpoint trials](CHANGELOG.md#practical-evaluation-of-automatic-saving) tracked coverage, delays and interruptions.

For instruction adherence, compare the [seven intended behaviors](ARCHITECTURE.md#purpose-oriented-instructions) with [dated observations](experience/incidents.md). The [source map](ARCHITECTURE.md#source-coverage-and-dependencies) explains which parts of the design can be inspected in code.

Start a comparison with the [dated baseline](experience/BASELINE.md), or use the [fictional cases and scoring guide](experience/README.md#synthetic-cases) without private data.

### Document guide

| Document | What readers will find |
| --- | --- |
| [History](HISTORY.md) | Dated decisions, reversals, owner observations and the original problems behind them. |
| [Architecture](ARCHITECTURE.md) | How recall, revision checks and recovery work, and exactly what the timing measurements include. |
| [Changelog](CHANGELOG.md) | Changes, experiments, small adjustments and rejected approaches, with reasons and observed outcomes. |
| [Everyday experience reports](experience/README.md) | Privacy-filtered daily-use failures, recurrence, corrections, and evidence suitable for support reports. |

For a code walkthrough, follow one memory below.

## Follow a memory through the code

Start with [the Windows memory adapter](windows/code/v1/memory-adapter.js). In `stageWrite`, a proposed edit carries the revision the writer saw. When another edit has already changed that revision, the function stops before writing a new version.

| Question | Read this code |
| --- | --- |
| How does a phrase bring back an earlier record? | [Windows gateway](windows/code/v1/gateway-adapter.js) · `recallModule`, `select`, `retrieve` |
| How does a read reach the PC and return with a receipt? | [Relay](relay/worker.js) · `fileEndpointCall`, `runDirectFile`, `readOriginalResult` |
| How does a change reach the ledger and its indexes? | [Local write plan](windows/code/v1/memory-local-first.cjs) · [Grouped writes](windows/code/v1/memory-local-first-io.cjs) · [Ledger](windows/code/v1/memory-adapter.js) |
| Which parts can I inspect here? | [Source coverage and dependencies](ARCHITECTURE.md#source-coverage-and-dependencies) |

This snapshot contains selected code from the system verified on December 18, 2026. Complete modules appear alongside marked excerpts. Neutral names replace private references. Japanese matching terms remain because they affect which records the system selects. The gateway shows where the PC looks for supporting passages. The passage selector itself remains private. See the [comparison results](CHANGELOG.md#removing-repeated-work-in-search-and-saving) and [omitted dependencies](ARCHITECTURE.md#reading-the-boundaries) for details.

## Background and related reading

The owner also runs Kankyusha, where an October account describes the experiment while GitHub still held the working memory. [Kankyusha in English](https://kankyusha.freedom-life-td4.workers.dev/en/) · [Kankyusha in Japanese](https://kankyusha.freedom-life-td4.workers.dev/ja/) · [The owner's account of the first experiments](https://kankyusha.freedom-life-td4.workers.dev/en/articles/chatgpt%E3%81%8C%E4%BC%9A%E8%A9%B1%E3%82%92%E5%BF%98%E3%82%8C%E3%82%8B%E3%81%AE%E3%81%A7-ai%E3%81%A8%E4%B8%80%E7%B7%92%E3%81%AB%E5%A4%96%E9%83%A8%E8%A8%98%E6%86%B6%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%A6%E3%81%BF%E3%81%9F)

## Research questions and feedback welcome

Chappy started with a simple assumption. If an AI could save a conversation, it would know when and how to use that memory later. Everyday use revealed five separate steps.

**Save → Recall → Judge → Act → Verify.**

A memory is only useful when the assistant preserves it, finds the relevant original evidence, interprets it correctly, carries out the intended action, and checks what actually happened. **The goal across all five stages is better speed without sacrificing accuracy, completeness, or reliability.**

Six questions guide the work.

1. **Save: capturing a faithful record.** How can conversational systems reliably complete a requested save, preserve important original wording and corrections, and distinguish what was actually captured from a summary or a claimed success?
2. **Recall: deciding to look and finding the right source.** Even when a record exists, a model may not call its memory tool. How can retrieval be triggered more consistently across models, while keeping long-term ranking effective as records grow?
3. **Judge: selecting and applying evidence.** How should a system keep later owner corrections, historical context, and similar but separate conversations from being confused? How can it retain the conversational intent as well as isolated facts?
4. **Act: turning remembered instructions into behavior.** An assistant may read the correct rule or recall a previous failure and still repeat it, skip a tool call, or describe work without doing it. How can external experience records improve actual follow-through?
5. **Verify: proving the outcome.** How can we distinguish retrieval success, source use, action execution, and independently confirmed results? What evidence can show which source and revision the model really used, rather than merely what the retrieval system returned?
6. **Performance across the whole chain.** How can a small, owner-controlled system reduce search, conversation restoration, saving, and verification time **without dropping evidence or lowering answer quality**? When is selective retrieval better than loading a large history into every new chat?

Chappy explores these questions with local files, indexes, explicit tool calls and external experience records. No second language model runs inside the memory system. The results cover individual changes under the conditions described.

### Citing a result

Example for the original Work check — *Chappy*, kankyusha/chappy, [“Work capture in production”](https://github.com/kankyusha/chappy/blob/a79ca1c09662a687acd0e70ecaef518cbb674cf6/CHANGELOG.md#work-capture-in-production), revision `a79ca1c09662a687acd0e70ecaef518cbb674cf6`, accessed December 28, 2026. Use the exact revision and access date you consulted.

## Feedback

Developers, researchers and other readers are welcome to bring criticism, relevant research or a comparable observation to [GitHub Issues](https://github.com/kankyusha/chappy/issues). When discussing a measurement, identifying what was timed makes comparisons much easier. The owner decides whether to respond or adopt a suggestion.

The owner keeps conversations, memory contents, connection settings, deployment credentials and recovery packages private. The running system operates independently of this repository. This snapshot grants no software license.

## Current associative noise reduction

A January 1 isolated candidate distinguishes a genuine correction from an unrelated next message, omitted subjects from generic cue overlap, and historical procedures from current guidance. It improved selected evidence on a controlled 16-case comparison while retaining the prior positive tests. It was subsequently adopted as generation 14, with verified operational recovery, mandatory retrieval and original-message saving; the public source snapshot remains historical. Actual natural first-response improvement is not yet measured. See the [development result](CHANGELOG.md#january-1-2027-jst--context-sensitive-associative-noise-reduction-isolated-candidate).

## Current shared selection redesign

The January 1 follow-up redesign separates conversational purpose and subject from candidate relevance and compares conversation and document evidence with common criteria. Controlled evidence improved while previous positive suites were retained; a short-history regression was found and corrected. The candidate was adopted as generation 15 after protected execution and independent operational verification. The historical public source snapshot remains unchanged; actual first-response benefit is still unmeasured. See the [development comparison](CHANGELOG.md#january-1-2027-jst--shared-associative-relevance-selection-isolated-candidate).


## Temporary instruction handoff readiness

The existing short-identifier design was found present but not fully authorized in generation 15. A targeted permission proposal, a retirement-lifecycle fix and a separately assessed cleanup correction have been verified in isolation. Actual cross-conversation workflow and production adoption remain pending. See [the engineering results](CHANGELOG.md#january-1-2027-jst--temporary-instruction-handoff-readiness-and-cleanup-isolated-preparation).


The narrow permission and lifecycle changes are now adopted in generation 16. A real 127,800-byte transfer was independently read back exactly before and after the update; the redundant retired copy was removed. The separate-conversation and individually authorized cleanup checks remain open. The published source snapshot has not been expanded.


The owner has now confirmed the independent cross-conversation transfer, exact digest, completion and successful reuse. A protected cleanup attempt exposed an internal historical-record representation mismatch; a verified isolated correction also aligns the handoff completion review window to two hours. That follow-up is pending adoption.


Generation 17 and relay 86 now include the historical-reference correction and two-hour human completion window. A subsequent cleanup was blocked by unrelated pending synchronization; the target remains intact. A narrow follow-up candidate is verified in isolation, not adopted.


Generation 18 has now adopted the limited native cleanup correction. The actual authorized deletion, ordinary saving and synchronization, preserved historical original and reviewed references were independently confirmed. The previously verified handoff workflow and two-hour human completion window remain in place. See the [production outcome](CHANGELOG.md#january-2-2027-jst--target-scoped-cleanup-correction-adopted-and-verified). The historical public source snapshot is unchanged.


## Adaptive accessibility, experience, and time research (isolated)

On January 2, generation 18 was used as the unchanged baseline for three memory experiments. A narrow temporary-date validity filter improved controlled comparisons without overriding older enduring information; a broader forgetting curve and retrieval-frequency reinforcement were not adopted. The existing scoped lesson framework was retained after an optional lexical focus test missed most expected lessons. A relay-only timestamp projection used the existing signed PC completion time without an extra request. At that research checkpoint the two limited improvements were candidates, not adopted changes. Actual model application and long-term performance remain unmeasured. See [the isolated comparison](CHANGELOG.md#january-2-2027-jst--isolated-adaptive-accessibility-durable-lessons-and-clock-research).

**Production follow-up (January 2):** both limited improvements have been adopted in generation 19 and relay v87. The actual protected PC update, authenticated reconnection, GUI supervision, complete mandatory documents, exact original saving and synchronization were verified. Both ordinary combined and paired read responses returned the fresh JST timestamp. The date-limited filter is verified in isolation and deployed with the exact tested hash; its everyday conversational effect remains to be measured. No broad forgetting, reinforcement ledger or additional experience selector was adopted. Recovery v21 is verified.


### Pronoun-aware selection research (isolated, January 2)

A reproduced spelling-bridge error demonstrated why a speaker reference should not itself count as a topic. The candidate separates grammatical ownership and explicit linguistic references from topical matching, retains ambiguous reflexive interpretation, and improves contextual requests, diagnostic-report filtering and independent evidence checks. It reduced irrelevant references in bounded comparisons while preserving established recall checks. Generation 19 remains the running system until adoption is authorized; actual long-term conversation behavior is not yet verified. See [the comparison](CHANGELOG.md#january-2-2027-jst--isolated-pronoun-aware-relevance-and-noise-selection).


**Production follow-up (January 2):** the limited pronoun-aware relevance candidate was adopted in production generation 20, relay v87 unchanged. The one-component protected update, exact adopted file, original permissions, authenticated reconnection, supervision and GUI recovery were verified. The ordinary combined operation delivered the mandatory full documents and fresh JST response time and saved the original utterance, independently read back from the PC. General conversational first-response performance remains unmeasured; reported noise records remain preserved until actual individual improvements are verified.
