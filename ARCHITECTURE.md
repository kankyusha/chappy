# Architecture

[Overview](README.md) · [History](HISTORY.md) · [Changelog](CHANGELOG.md)

Chappy connects an assistant to memory that belongs to one person and survives the end of a conversation. The same approved records are available from different connected clients. The Windows PC holds the authoritative version of each memory document. The assistant still has to decide when to ask for it, interpret it correctly and use it in the answer.

<a id="production-architecture-as-of-january-1-2027"></a>

## Production architecture as of January 2, 2027

The running system is verified production generation 20, relay v87, recovery v22. The following overview describes the now-adopted behavior at a deliberately non-operational level. The code links in the subsequent section refer to the **December 16 source snapshot**, not current production files.

- **Authority and storage:** the Windows PC contains the authoritative original records and revisions. Private GitHub is the synchronized recovery copy. Operational records remain separated from completed historical work through existing database/history mechanisms. Recent originals no longer depend on maintenance of the old static transcript catalog. Interrupted uncommitted working files may be discarded when their lifecycle has ended and no recovery dependency exists; unresolved accepted operations remain preserved and are not silently replayed.
- **Combined communication:** ordinary supported conversations use one combined request where eligible to deliver the previous complete response and current user message and obtain both mandatory full documents in order, with relevant initial associative evidence. Each utterance can contain up to 8,192 UTF-16 units under the independent immutable-byte and signed-envelope checks. Genuinely oversized inputs retain the exact-original fallback. Asynchronous saving does not by itself prove persistence; verified storage and independent readback are distinct.
- **Associative recall:** the PC selects a small amount of relevant evidence from ordinary conversation originals and eligible manual/project/experience documents using existing indexes, contextual relations, corrections, source priority, attribution and spelling variants. The adopted compact personal-judgment selector also favors connected original owner statements when relevant, while preserving source text and the existing initial evidence budget; it adds no persistent index. The usual initial budget is three references and 2 KiB, not a copy of the full archive. The assistant interprets the evidence in the present conversation and can selectively read more original context; retrieval, accurate interpretation and relevant first-answer application are separately evaluated. Current external facts cannot be inferred from old personal experience.
- **Connection and maintenance:** the outbound relay, existing Windows service, monitoring processes and interactive tray client cooperate during normal operation and planned maintenance. Request admission pauses and accepted activity is drained where required; uncertain results are recovered by original transaction rather than replayed. Read-only diagnostics are distinguished from actual update conflicts. Authenticated readiness, independent monitoring and normal result delivery are separate from mere process presence.
- **Protected updates:** the same authorized successor mechanism applies coherent GUI groups and ordinary component differences, preserving original access conditions, verified contents and recovery boundaries. Defaults now support 64 MiB per file, 512 MiB total and 1,024 files with validated capacity policy for future extension. These limits are independent of conversation capacity. Old data is never restored over potentially newer committed data after activation; reverse recovery uses the appropriate current generation.
- **Recovery and audit:** fixed base and differential program materials, plus required official external distributions, permit independent clean reconstruction of the current 992-file program map without the original PC's full recovery ZIP. Exact forward/reverse verification is maintained. A metadata-only authorized inventory compares sources, revisions and hashes against the private recovery copy and returns explicit exceptional classifications. Audit output is distinct from corrective writes; a missing result in chat does not imply the original operation failed.

See [the isolated and production evidence](CHANGELOG.md#january-1-2027-jst--fresh-system-audit-and-comprehensive-remediation) for measurements, rejected alternatives and limitations.

## Source coverage and dependencies

The source files referenced below were selected, compared to the running system, and prepared for publication on December 16, 2026. They illustrate the earlier implementation; the later architecture described above does not imply that the newer private program, credentials, data or recovery assets are present in this repository.

### Read and recall

1. [The relay](relay/worker.js) checks the caller and arguments in `fileEndpointCall`. In the paired branch it checks each returned path, byte count, revision format and body digest in order. `readOriginalResult` looks up an accepted job by its original ID.
2. [The gateway](windows/code/v1/gateway-adapter.js) checks that the manifest remains stable across the paired read. It scores aliases and catalog terms, then checks which records the caller can see. For a recall question, `retrieve` can call a private passage selector. A result can identify supporting lines, flag a missing part of the question or withhold a match. A reference grants no permission to act.
3. The relay respects a PC selection even when its candidate list is empty. For a paired read without a selected result, an authorized caller can get references from `publishedCueReferences`. A single read takes that path only when the association field is absent and the document checks pass. The fallback verifies the cue table and returns pointers that still require a source read. It has no catalog input.
4. [Source selection](windows/code/v1/memory-source-integration.js) checks the applied revision before preparing an excerpt. A request by key can skip the search index. [The core queue](windows/code/v1/core.js) shows when a waiting file operation can run during a network wait.

### From a proposed edit to a saved revision

[The local writer](windows/code/v1/memory-local-first.cjs) compares the plan with the current snapshot, checks for conflicts and verifies the revision after writing. [The storage functions](windows/code/v1/memory-local-first-io.cjs) group a new record with its index changes and read back the affected versions. [The ledger](windows/code/v1/memory-adapter.js) records request receipts and reuses index rows only when their identifying fields agree. Its [adapter utilities](windows/code/v1/adapter-utils.js) use [common storage helpers](windows/code/v1/common.js). The plan validates each text field. The commit also computes a request digest to distinguish a retry from a different request using the same identifier.

A local receipt can report a successful save while remote verification remains pending. [The sync inventory](windows/code/v1/memory-daily-sync.cjs) shows how the PC separates pending documents, local exclusions and reconciliation work. The remote writer is outside this snapshot.

### Reading the boundaries

The common helpers, adapter utilities, memory adapter and local writer retain their full module bodies. The other files contain selected source intervals. Comments mark each interval. Functions taken from an enclosing scope still refer to values supplied by that scope. Names such as `example/private-store` and `memory/cues.md` stand in for private identifiers. They are illustrative literals only.

The snapshot omits the passage selector, private connector package, session and signing infrastructure, most service initialization, policy and migration dependencies, recovery tools and third-party bundle code. Some imports and enclosing bindings are therefore absent. The memory adapter supports isolated ledger operations with the included helpers. Its search path also needs a migration module. The checks cover source identity, syntax and selected behavior with synthetic inputs. A complete service build requires the omitted components.

## Where the work happens

The following sections preserve the earlier architectural descriptions and dated experiments. For changed mechanisms, the January 1 production overview above and corresponding changelog entries are the current references.

| Part | Responsibility | What the next part receives |
| --- | --- | --- |
| Conversation and model | Understand the current request, consult shared rules and relevant experience, decide whether a historical source is needed. | A document request, a short recall clue or a proposed save. |
| Chappy connection | Relay a request to the owner's PC and return a result attributable to that operation. Different models can consume the same interface. | Text and revision for a read, source references for recall, or a receipt for a save. |
| PC Memory | Preserve versioned originals, current decisions, operating rules, project state, experience and indexes. Check the expected revision on updates. | The current authoritative record or a specific conflict, refusal or pending result. |
| Private recovery materials | Keep eligible memory documents synchronized and preserve the verified sources, dependencies and instructions for rebuilding the production system. | A recoverable copy and a record of the production configuration it corresponds to. Some records deliberately stay on the PC alone. |
| Public documentation | Describe the decisions, tested behavior and open questions for readers. | An English history that can be read independently of the private system. |

The relay and PC use an existing persistent connection. Transporting a request, finishing work on the PC, delivering its receipt and synchronizing the recovery copy are distinct events. A timeout observed by a chat supplies no answer on its own about whether the PC has saved a document.

## A conversation that depends on yesterday

Suppose the owner asks how to restore a replacement PC. The records describe a dedicated installer, a decision to rebuild from source and a later fixed launcher. A search for “recovery” can find all three. Which decision still applies?

1. The assistant requests the current common rules and experience record together. The PC checks access to both sources and rejects a change of snapshot during the read. The reply preserves the full text, path, revision, byte count and content digest of each document under one receipt. The assistant applies the rules first. Clients without the option still read each document separately. The PC can serve a full experience read during unrelated work. An active write, an unfinished transaction or an outstanding save receipt still makes it wait. For a familiar question that the current conversation already resolves, it can answer there.
2. When the current wording points to earlier work, the assistant can attach the relevant phrase and short context to the combined request or to an individual experience read. The selector consults the cue index and returns up to three references. In the December 19 Windows release, a present comparison or direct ownership question can retain one uniquely matched, visible cue reference at the front when passage matches compete with it. The gateway uses the existing search results and keeps the three-reference limit. The gateway skips this preference when it recognizes historical wording. The [release checks](CHANGELOG.md#a-current-comparison-lost-its-reference-during-retrieval) cover the deployed behavior. The linked source snapshot predates this change. A response without a clue uses the ordinary read. The system receives the context the assistant submits.
3. The assistant opens the relevant source, reads enough surrounding history to identify the current decision, and checks for later corrections. A general index may be returned alongside a more specific source. If a cue has no suitable link, ordinary document search remains available. Since December 20, eligible Markdown results from text search can identify up to three matching lines with surrounding ranges and a revision for the readable content. A reader can combine overlapping ranges, fetch the relevant lines and compare the returned revision before using them. Results without ranges remain available. The [live checks](CHANGELOG.md#reading-around-a-match) used the existing access rules for both ordinary and historical records. The linked source snapshot predates this change.
4. The assistant follows the [December 4 decision](CHANGELOG.md#december-45-2026) through the [December 12 revision](CHANGELOG.md#recovery-launcher). Work on the earlier installer stopped. Verified sources remain important. The adopted plan uses a fixed launcher, an approved base and verified incremental patches in order. A later revision requires verification and approval before use. A full recovery on replacement hardware remains untested.

### Starting a new conversation

A new chat or an ordinary restoration request starts with the immediately preceding conversation. The assistant checks the available history, prefers saved originals from both speakers and retrieves additional records relevant to the question, however old they are. The 90-day review guideline does not limit retrieval. The assistant identifies excerpts and gaps. An explicit request for complete restoration calls for going as far back through both history and saved logs as access and context allow. A specified period, topic or amount takes precedence.

The [December 18 change](CHANGELOG.md#restoring-by-relevance) removed fixed batches of older chats and logs. A smaller starting context leaves more room for the relevant correction and can reduce processing. It also makes the decision to search again important. A missed clue can leave the answer incomplete, and [additional reads take time](CHANGELOG.md#reading-around-a-match).

## Memory functions in engineering terms

| Human-memory idea | Chappy's implementation | How to tell whether it helped |
| --- | --- | --- |
| Working context | A short handoff identifies the current task, its last verified state and remaining work. | Can another conversation resume without repeating a completed test? |
| Episodic recall | Dated records preserve who said what, which proposal preceded an answer and what happened afterward. | Can the assistant trace a decision through a later correction? |
| Associative recall | A maintained table links familiar wording and context to likely original sources. | Does a fresh chat find the right record? Does an unrelated prompt return no candidates? |
| Learning from experience | A shared entry describes a recognizable situation, the action taken, the observed outcome and an action to try next time. | Does a later answer under similar conditions actually improve? |
| Organizing long-term knowledge | A maintained catalog and topic indexes point to sources. Current guidance, historical decisions and unresolved evidence have distinct roles. | Does a stale instruction stay identifiable as historical without losing its original rationale? |

These are functional analogies. Chappy has no anatomical model, simulation of neurons or training process for the connected language models. Its improvement can be inspected as a changed record, cue, rule or program and then tested in another conversation.

### Evaluating a lesson in a later conversation

Chappy calls its method for checking whether a recorded lesson changes later behavior the [Brain Education System (BES)](CHANGELOG.md#december-14-2026). An assistant checks whether the same situation arose again, what it did, and what evidence establishes the result. A visible action can leave the outcome unknown. Silence provides no evidence of success. When a failure recurs, the assistant revises the trigger or action that missed the step. The assistant evaluates evidence available in the conversation or an existing result. The process uses no background observer.

## Writing and restoring memory

**Manual conversation preservation.** On an explicit request, preserve every available owner message and completed assistant response in scope verbatim, in speaker order. Label any excerpt, sourced summary or reconstruction and mark unavailable turns or ranges. Never fill gaps with invented dialogue. The [December 23 decision](CHANGELOG.md#preserving-both-speakers) changed what counts as a normal log.

**Important memories and experience.** A decision or a qualifying correction needs its own record with evidence, scope and any remaining uncertainty. A transcript alone does not show that the assistant recorded a lesson. Both explicit logging and important saves require actual storage and an independent read of the saved text and revision.

**What the evidence establishes**

| Stage | Evidence | Open question |
| --- | --- | --- |
| Submission | The request was accepted for processing. | Did the PC finish the write? |
| Completion | The original operation reports a completed write. | What is in the saved revision? |
| Independent verification | A separate read matches the expected revision and content. | Did the writer have support for the text? |
| Fidelity and factual support | Compare speaker, order and wording with originals, then check each claim against the sources and later corrections. | What remains unknown where the source is missing? |

A faithfully copied statement may itself be mistaken. [One isolated save](CHANGELOG.md#observing-the-first-action-and-experience-recording) passed readback yet described an unsupported prior correction. A concurrent edit requires reconciliation. After a timeout, check the original operation and PC record before considering another write.

Synchronization can legitimately create a later revision with identical content. The correction for a false conflict preserved checks on the expected text and permitted revision relationship. A catalog entry can also lag behind the underlying document. Maintaining one editable catalog with derived topic lists makes these failures easier to diagnose without rewriting the original memory.

For a production change, development finishes only after implementation, appropriate isolated and live verification, and reconciliation of the private rebuild materials. A new machine still needs the owner's authorized access and the eligible saved records. Different evidence establishes that source bytes match production, that a component rebuilt in isolation, or that the whole system recovered on replacement hardware. The public repository is outside all three paths.

### Partial conversation capture

In ordinary chat and Work (the task-oriented chat mode), a single authorized request can submit the previous completed reply and current message, in that order, and return both complete references. The model supplies visible text and distinguishes originals, excerpts and summaries. Read-only requests, no-save instructions, credentials, unattended tasks and isolated exercises take the read path. Oversized or unsupported submissions use the existing verified fallback where saving is allowed.

The existing writer processes accepted batches asynchronously. Separate occurrences of identical text can be retained. Redelivery with the same identity is handled separately from a fresh submission. A lost identity can make a retry ambiguous. Check the original operation before resending. Receipt of both references shows neither that a write finished nor that the saved content is factually correct. Explicit saves and important records still require separate readback.

Ordinary autosave cannot send the answer being written. If the conversation ends, that final response can remain unsaved. Continuing in the same chat can carry it on the next eligible turn if it is visible. Reopening the chat alone or starting a different one does not submit it. An explicit save can cover the completed text while available. See the [first chat check](CHANGELOG.md#limited-rollout-in-ordinary-chat) and [later Work check](CHANGELOG.md#work-capture-in-production).

### Purpose-oriented instructions

Seven changes entered use on December 28. These are the intended behaviors and evidence to look for in later conversations. [Deployment checks](CHANGELOG.md#current-evidence-in-production) confirmed the changes. Their effect in daily use remains open.

| ID | Problem and intended behavior | Evidence of improvement |
| --- | --- | --- |
| B1 | A required action can be skipped. Retrieve current references and use them to decide how to respond and what to preserve. | An unprompted read returns both references and the response follows the applicable saving conditions. |
| B2 | An old example can narrow a current requirement. Apply the retrieved rule to the case at hand. | A newly covered case receives the required action despite an older, narrower example. |
| B3 | Acknowledgment can replace action. Record a qualifying correction and verify it. | A matching experience entry and separate read appear without a reminder. |
| B4 | A correction can be ignored on the next turn. Carry it into later answers and actions. | The next comparable request is handled correctly on the first attempt. |
| B5 | Old decisions can reappear as current. Check later changes and their scope. | The answer applies the latest relevant correction and preserves exceptions. |
| B6 | An inference can enter memory as an event. Separate original evidence, established facts and interpretation. | The record identifies support and leaves missing details unknown. |
| B7 | Exact readback can preserve a false claim. Check factual support separately from storage integrity. | An unsupported claim is caught even when every stored character matches. |

### Reading an exchange with two speakers

A single stored line can contain a reply followed by a correction from the owner. For structured captures the reader checks the record format and its content binding. A text match identifies every matching message by position, speaker and recorded form (original, excerpt or summary). An entry can carry these labels without a line hint. Matching a field name alone gives no credit to a speaker. Other formats keep their existing handling.

Associative recall describes the speakers in the referenced exchange in order. A mixed exchange can contain separate claims. The assistant still needs to open the source to decide what the owner actually said.

### Interpreting a restart

The diagnostic view recognizes three existing events. One records an observed exit. Two record requests to stop a process following a missed heartbeat or a prolonged connection loss. A request alone cannot confirm exit. An exit alone cannot explain its cause. Only recognized classifications are added to the view. The monitor continues to make the same restart decisions.

### Removing a completed work file

The closeout check requires a completed task, an exact file version, a dependency review and a tested recovery copy. A signed request binds the path and expected revision to the authenticated caller. The PC checks the current document and its registration before committing changes to the document list, search and catalog. The earlier version remains in local history.

A local receipt can show a pending mirror. The PC checks the resulting recovery tree before reporting synchronization. To restore a file, the caller supplies the original deletion receipt and the prior revision. The PC checks for conflicts and assigns a new revision. A live trial recovered an updated note with identical contents. The task closeout check leaves incomplete, referenced and uncertain items in place. It runs during the task without a background schedule.

### Approving a component update

The PC checks whether the proposed replacement and its starting version are already permitted. For an eligible plan, the relay prepares the exact request for the owner to review. Applying it on the authenticated page binds the decision to that change. The PC checks the decision again before writing, preserves the old version and records the result. A repeated request can recover that result without installing twice.

The owner still controls protected registrations, permission changes, deletion and restricted recovery. The [December 20 change](CHANGELOG.md#four-limited-repairs) removed a manual launch step after approval. An operating system prompt stays under Windows control.

An eligible installed application component can now be replaced without enrolling its name first. The signed plan binds the target, its current revision and the exact replacement. The PC checks the installed file again after restarting. This operation cannot create a component or grant a permission. Protected enrollment still has its own checks. Its receipt and installed definition establish the result if the original request shows an earlier state.

### Saving a development document

A repository operation accepts a valid relative path at the root or in a new directory. The caller still needs permission for the repository, branch and action. Writes must match the expected version and respect protected content. Ordinary memory edits continue to go through the PC.

### When another task is running

A successful document read already returns directly over the shared connection. A second request for the result can arrive while the first request is still running. The PC verifies the caller and receipt, waits for the existing operation within its deadline and reads the durable result. If the wait expires, the caller can continue with the same receipt. The original operation runs once.

Production still admits extra reads by operation type. An experiment separated callers using their existing authenticated client identity. Two grants with the same client identity both qualified, so the owner kept the existing allocation. A client label alone cannot establish which conversation is making the request.

## What was timed

The following January 1 retrospective additions are deliberately **not** pooled with the earlier observations:

| Change | Controlled or operational observation | Interpretation |
| --- | --- | --- |
| Initial recall, December 31 | On a 121-document/40-conversation synthetic fixture, median warm selection 7.08→9.00 ms; initial construction 90.66→255.08 ms; heap +0.84 MB. | Broader evidence has a small local cost; natural answer time and quality unmeasured. |
| Local processing, December 31 | 32 paired isolated cases: median short path 14.69→9.41 ms, dependent path 16.52→11.57 ms, long path 16.85→11.59 ms. | Three redundant reads removed without changing evidence; not seconds of user-visible acceleration. |
| Mandatory documents, December 31 | Actual content 122,702→34,404 bytes across the approved consolidation checkpoint. | Document size only; actual transferred bytes and response improvement not inferred. |
| Operational growth, January 1 | Actual identified obsolete working files removed: 202, about 17.97 GB allocated. Active queue 120.46→13.48 MB. | No necessary committed source or unresolved receipt discarded. |
| Expanded updater, January 1 | Isolated Windows 512 MiB fixture applied in 61.716 s, peak RSS about 878 MiB. | Capacity fixture, not production downtime. |
| Queue inspection and GUI, January 1 | On an unchanged 13.65 MB queue, serialization 62–82 ms versus 0.39–1.06 ms state check; isolated GUI CPU time 937.5→46.875 ms, I/O count 33,680→552. | Specific laboratory observations. Production GUI installation and later ordinary update independently verified, no equivalent end-to-end benchmark. |
| Final production projection change, January 1 | 149 seconds from reported owner approval to terminal completion. | Not a precise service-downtime measurement. |

A historical eight-question timing record measured 3.19 seconds inside PC operations and 109.98 seconds between operations. The latter includes unknown contributions and cannot be attributed wholly to the model, connection or PC. The owner's observations of varying response durations motivated investigation, not an arbitrary performance target. See [response processing](CHANGELOG.md#combined-conversation-capacity-and-local-response-processing).

These are historical observations on the implementations and clients named below. The fixture sizes, sample counts and measurement boundaries matter more than a single headline number.

| Date (2026, Japan time) | Conditions and boundary | Observed result |
| --- | --- | --- |
| Oct 13 | Local Python 3.13.5, 8,861-byte decision ledger, 300 runs per measurement after 10 warm-ups. | Median ledger structure check 0.020220 ms. Median handoff generation went from 0.000851 to 0.001092 ms after additional provenance information. No network or model time. |
| Nov 29 | One production Work read of an 18,562-byte file on the then-current route. | 33.343 s for the tool call, including 32.060 s at the plugin. Polling introduced waits overlapping possible PC work. The file read itself was not timed separately. |
| Dec 1 | One ordinary Instant conversation save using four required reads. | Chat displayed 45 s, history timestamps were 47 s apart. Creating the PC document took 3.159 s round trip and the separate readback 1.497 s. About 16.5–17.0 s elapsed between identifying the new destination and arrival of the save request. |
| Dec 1 | Isolated replay with a general job held for about 61.5 s and a separate 18,566-byte rule read. | Before the change, the caller had no confirmed receipt at 59.998 s. Afterward it received the full text at 0.009 s in this fixture. This comparison excludes real network and chat execution. |
| Dec 6 | One production save before changing acknowledgment order. | Local version created after 2.749 s, recovery synchronization took 43.107 s, caller observed 51.185 s in total. The local interval includes intake and waiting. |
| Dec 8 | Same connection, overlapping one document read and one outstanding result query. | The read returned in 2.231 s and the query in 29.644 s. Their overlap is observable. Their internal arrival order is unknown. |
| Dec 11 | Linux isolated selector, 25 runs with an index snapshot and test visibility data. | Median 7.72 ms, p95 13.09 ms. Excludes PC I/O, network, source follow-up and answer generation. |
| Dec 11–12 | Windows guest selector with an 858-row index and a simulated transport boundary. | Median 20.7346 ms, p95 42.6159 ms. The five cases produced 1, 1, 2, 1 and 0 references. |
| Dec 12 | Production Work, four clue-bearing reads and three ordinary reads in the recorded comparison. | 4.780–5.326 s with clues, 2.344–3.723 s for ordinary reads. A separate earlier ordinary read took 5.181 s. One subsequent source read took another 3.677 s. |
| Dec 12 | One unrelated arithmetic turn in a fresh GPT-6 Instant web chat, with two routine reads and no historical source. | The UI displayed 8 s. From submission to observed completion the upper bound was 12.519 s. This is one full conversation turn. |
| Dec 12 | Production Work connection. Five alternating comparisons on the same release and revisions, with no injected load or recall clue. Sum of two consecutive tool calls versus one combined call. | Mean / median / slowest in seconds. Separate reads 4.186 / 4.595 / 5.100. Combined 2.534 / 2.514 / 2.750. |
| Dec 12 | Three more comparisons in a window that included a long development result query. The two modes encountered different loads. | Separate reads 19.678 / 4.987 / 50.980 s. Combined 3.196 / 2.574 / 4.618 s. This window does not estimate a speedup. |
| Dec 12 | Two additional production observations, one per condition, outside both series. | One combined call started 0.451 s after a result query began and took 30.821 s. Another took 22.954 s after a job submission, before any result query for that job. Both returned the current texts. |
| Dec 12 | Production Work, two combined reads following different development submissions, before either result query. | 26.842 s and 20.647 s (mean 23.745 s). The owner separately observed roughly 11 s from submission to phone display in one chat. |
| Dec 12 | Isolated comparison, three samples per condition and version. Local WebSocket, synthetic 4,096-job history and a controlled 450 ms asynchronous development operation. Same combined read in both versions. | Mean / slowest in ms. Idle 44.44 / 56.53 → 39.90 / 54.39. During work 851.05 / 890.99 → 36.40 / 43.12. With a concurrent result query 872.78 / 919.79 → 106.47 / 135.34. |
| Dec 12 | Within the same isolated test, work in progress without a result query. | Mean / slowest in ms. Waiting for the execution slot 803.25 / 827.62 → 0 / 0. Other local PC processing 33.17 / 44.35 → 24.95 / 29.38. A zero here means the request skipped that queue. Synchronous work can still delay the event loop. |
| Dec 12 | After the Windows change, one production check of each path with no added work. | Combined 2.049 s. Separate 1.596 + 1.210 = 2.806 s. The texts and revisions matched. |
| Dec 12 | Same Work session after the change. One combined read immediately after each of two development submissions, then another about 0.43 s into each result query. | Before the queries 2.472 and 1.558 s (mean 2.015 s). During the queries 34.359 and 32.034 s (mean 33.197 s). The queries themselves took 33.013 and 30.566 s. |
| Dec 12 | On two more development jobs, both reads finished before the result query started. The gap between the first reply and the second request was about 0.43 s. | Reads took 1.750, 1.659, 1.564 and 1.514 s (mean 1.622 s). The later result calls took 119.795 and 20.596 s. These times include the caller's wait. |
| Dec 12 | After release, a separate isolated test exercised the full result query over a local WebSocket. Two 2.4 s simulated jobs. Two combined reads per job, alternating the same grant and a second grant for the same client. | Queries lasted 5.274 and 5.171 s. All four reads finished before the corresponding query. Mean / slowest in ms. Combined 46.26 / 55.95. PC arrival to saved receipt 28.45 / 30.93. No external connector, network or production PC load. |
| Dec 18 | Isolated Linux comparison, Node 24. First retrieval over 13 records, 18 runs per version. | Median 146.72 → 133.22 ms. The 95th percentile fell from 212.08 to 183.55 ms. |
| Dec 18 | Same comparison with the index in memory, 120 lookups per version. | Median 2.570 → 2.610 ms. The 95th percentile fell from 6.347 to 5.729 ms. No additional version reads. |
| Dec 18 | Isolated read from 64 synthetic documents, 10 alternating batches of 100 calls. | Median batch mean 172.96 → 141.73 µs per read. Directory operations fell from 45 to 30. File reads stayed constant. |
| Dec 18 | Create preview for 228,000 synthetic bytes, 10 alternating batches of 12 calls with simulated I/O. | Median batch mean 6.955 → 4.903 ms per call. |
| Dec 18 | Relay selector alone, 67 synthetic cue rows, 31 batches of four calls. | Median batch mean 1.444 → 1.236 ms per call. This excludes network time. |

Production tool timings run from the Work call to its return. The isolated comparison measures the PC queue separately. Production jobs differed, and the live observations cannot separate delays inside the connector, relay, network and PC. They establish no timing for other conversations, model generation or phone display.

The recorded cross-model conversations used different questions. They support claims about individual recalls, not a ranking of models. There is no system-wide success percentage, controlled Android-versus-web comparison, or general end-to-end latency distribution in these measurements.

## Context-sensitive noise reduction (isolated candidate)

The candidate changes the optional associative-selection stage, not storage, mandatory reading or authentication. An adjacent assistant/owner pair can represent a topic transition, so a lexical correction flag without a shared subject is insufficient to link the two. Direct named subjects and an unambiguous omitted noun are treated differently from broad conversational context. Independent contextual cues may corroborate an implicit question; they should not displace a newly named subject. Sentence-initial stance markers are not automatically an entity to recall. A dated procedural snapshot can answer a historical question without becoming current authority. The current reply already supplies the context for immediate feedback about retrieval, so unrelated history need not be returned.

The experiment retains the existing bounded indexes, evidence budgets, source verification and attribution. It does not rewrite originals or introduce a new background process. Warm local medians in the 16-case fixture were 3.273 and 2.850 ms for baseline and final candidate, respectively; these are not measured model or phone response times. The 200-record overlapping-vocabulary stress comparison is deliberately proportionate and cannot establish behavior over years. The candidate was later adopted as generation 14. The one-module update preserved existing runtime and recovery boundaries; authenticated operation and original saving were verified. Natural first-response benefit remains unmeasured; see the [changelog](CHANGELOG.md#january-1-2027-jst--context-sensitive-associative-noise-reduction-isolated-candidate).

## Structural relevance investigation (proposal, not adopted)

Generation 14 preserves broad lightweight retrieval and separate conversation/document candidate paths. A bounded diagnostic after adoption found that relative rank and source preference can select weak lexical matches without independently establishing relevance to the current purpose. Context can also include incidental text from a prior assistant reply when the present subject is omitted. A proposed refinement would distinguish retrieval need, subject evidence, ranking and final acceptance, while preserving useful indirect links and explicit historical retrieval. It would also separate reported/quoted content from its speaker and use a common relevance decision before merging conversation and document results. No code or current architecture was changed. Existing message originals, security boundaries, recovery, and three-reference/2 KiB evidence budget remain in place.

## Shared relevance selection (adopted generation 15)

This candidate uses an ephemeral query purpose/subject profile across the existing lexical and contextual discovery paths. Relevance admission is distinct from relative rank; context-only lookup requires a resolved subject or an applicable relationship. A common grade and subject coverage allow verified conversation and document evidence to compete, retaining source eligibility, attribution, current-state and genuine correction handling. Relation-based supplements require a subject or supported association rather than a free slot. Pasted reports are not promoted to an owner's personal preference merely because the owner submitted them. A preceding aside that reports retrieval noise is not a conversational subject. No persistent index, remote model, new service or additional routine round trip is required; all existing originals and recovery dependencies are retained. The candidate was adopted on January 1, 2027, as an ordinary one-module differential update. The existing evidence budget, mandatory retrieval and original-message saving were maintained. The protected update and installed bytes were independently verified; natural first-response benefit remains unmeasured. The method remains lightweight deterministic inference rather than full semantic understanding, and ambiguous or mixed-script cases remain possible.


## Temporary handoff and explicit cleanup (prepared, not adopted)

A dedicated temporary store is distinct from ordinary conversational memory. The deployed transfer route, registered extension and store already existed; its three dedicated permissions were not yet active. The proposed narrow policy delta leaves other authentication, ordinary memory and the original confirmation rules unchanged. The existing signed completion operation is bound to the selected record and revision, preserving the reusable facility and other unfinished instructions. A successor copies private working state for recovery; after the new generation is verified and closed, the isolated retirement candidate removes only redundant handoff bodies in the retired predecessor, retaining the authoritative current state and registry/receipt history. No public or synchronized private payload is intended. The separate cleanup candidate uses exact owner-confirmed scope and revision rather than an unrestricted delete or a blanket exemption for references. Current production remains generation 15; practical Android/client verification is pending.


**Adoption update (generation 16):** the targeted owner-only scope change and terminal retirement path are active, with a real transfer and post-update independent equality check. The limited cleanup change has also been installed on the PC and relay. It still requires explicit target-specific authorization. Existing client sessions may retain the old tool contract even after an official refresh; no deletion or broader permission change is assumed. Separate-conversation completion is not yet established.


The actual handoff lifecycle is established: independent authorized retrieval, exact content, revision-specific completion and reuse. The cleanup follow-up distinguishes visible original data from its storage envelope, and exact reviewed historical references from active dependencies. The candidate extends only the human completion review expiry to two hours; post-click signed authorization and exact revision binding are unchanged. These corrective changes remain isolated.


Generation 17 implements the reviewed historical-reference representation and two-hour human approval window. The existing post-confirmation signature bound is unchanged. Native cleanup is target-scoped, but the remaining global pending-creation condition can reject it when an unrelated ordinary record is awaiting publication. The proposed limited correction retains target/reference pending checks, true dependencies, active publication and unresolved transactions. It is not yet in production.


**Adoption update (generation 18, January 2):** the native targeted cleanup now separates unrelated pending ordinary creations from genuinely relevant synchronization and dependency conditions. The legacy path retains its broader safeguards. The exact target and historical reference revisions, index and active publication conditions, unresolved transactions, snapshot consistency and authorization remain protected. A specific refusal code preserves useful diagnostics. The actual authorized cleanup completed with the original historical version and reviewed references intact; independent PC and mirror checks confirmed the active record was absent. Ordinary saving and synchronization continued. No additional service or broader permission was introduced.


## January 2 isolated studies: accessibility, durable lessons, and clock observation

The proposed date-limited eligibility check concerns explicitly temporary day-relative statements, not storage expiration or a blanket penalty for age. Persistent originals, explicit historical access, corrections, enduring preferences and the existing candidate budget remain intact. Candidate reads are not reinforcement events; repeated assistant text can still cause separate candidate evidence and that limitation remains. The existing experience document already separates scoped lessons from detailed incidents, so an additional lexical focus and persistent strength ledger were not adopted. A separate relay-only candidate projects a fresh signed PC response timestamp in JST; cached/replayed or invalid timestamps are absent and ordinary data remains available. This is an observed response time, not a screenshot or event time or the eventual model response time. No additional communication or persistent storage is required. At the isolated-study checkpoint none of these candidate modifications was live.


**Adopted temporal behavior (January 2):** generation 19 applies the narrowly scoped relative-day validity check only to explicitly temporary memories; the original records and explicit historical access remain intact. Relay v87 projects the optional timestamp of an existing fresh signed PC response, expressed as an unambiguous ISO date/time and JST offset. Actual paired and combined responses delivered the field and both complete required documents; no separate time request is required. Old or invalid timestamps are omitted as demonstrated by the isolated tests. The existing lesson architecture, original storage and selection budget are retained. End-to-end conversational reasoning and long-term relevance remain unverified.


## January 2 isolated candidate: separating speaker references from topics

The candidate projects ordinary first-person expressions out of topical lexical features while retaining each original and its recorded role. A literal expression discussed as a linguistic object remains searchable. Grammatical possessors, locally resolved omitted objects, explicit third-person reflexive and quoted attribution constrain competing evidence without turning an ambiguous reflexive into an assumed owner. Query-time spelling variants remain useful for actual entity names, but a pronoun-plus-particle match is not an independent subject. Context-local delegation and restrictions, retrieval diagnostic statements, parallel subjects and explicit historical retrieval are handled separately. Broad candidate access and the existing final evidence budget are retained; no new persistent index, model or communication path is introduced. The current production architecture remains generation 19 and relay v87. Controlled comparisons, including a 200-record overlap expansion, improve selected precision while actual everyday first-answer behavior remains unmeasured.


**Adopted speaker-aware selection (January 2):** generation 20 incorporates the isolated grammatical speaker/topic distinction and independent relevance adjustments. Ordinary pronoun overlap is not a topical proof, whereas explicit linguistic references and locally evidenced possessors remain usable; ambiguous reflexives are not automatically mapped to the owner. The existing original storage, selection budget, date validity and relay v87 time projection are unchanged. Authenticated combined response and historical direct access were verified in the actual deployment. Ordinary conversational generalization remains to be observed.
