# Development history

[Project overview](README.md) · [Architecture and measurements](ARCHITECTURE.md) · [Changelog](CHANGELOG.md)

Dates below use Japan time. An original setup record and its dated commit place a working handoff experiment on **October 8, 2026**. A later operating rule traces an earlier save failure to **October 7**. The original exchange for that failure was unavailable for this account. The archive reaches back to February, but the age of material later imported into memory does not date the development of Chappy.

## October 7–10, 2026 · A handoff someone could actually use

A fresh chat could give a general summary of earlier work yet lose the decisions and casual exchanges that made it intelligible. While developing the owner's website, several conversations could be active at once. The owner wanted to resume by asking a normal question, without having to locate a transcript or brief the new assistant. An October 8 record preserves the owner's request to save as much of the accessible conversation as possible. The first technical checkpoint was deliberately small: write a harmless setup summary to a private GitHub repository and see whether it could be read back. A same-chat read succeeded. That day's record still listed an independent new-chat test as outstanding.

The initial policy contemplated ten days of supplementary logs alongside existing ChatGPT history. It did not establish automatic capture or deletion. A phone application was considered. Writing a file to a microSD card worked, but the observed write did not demonstrate that the chat application could deliver messages to it. The team proceeded with an explicit save/read path. A separate Drive backup effort was stopped. A scheduled capture proposal likewise supplied no verified stream of conversations.

On October 9 the design separated preserved originals, searchable derivatives and small handoff records. SQLite full-text search was chosen for offline investigation of large exports. It could search Japanese text locally and preserve the relationship between a result and its source. The everyday assistant could follow a small index directly. Other memory frameworks and a separate embedding service offered capabilities for which this owner had no demonstrated need. By October 10, a history-retrieval sample had recovered two specific exchanges. Availability beyond that sample remained open.

## October 11–16 · What counted as remembering?

Three export files allowed the team to parse and initially classify 298 conversations. The export contained edited branches, and the number of user messages across all branches differed from the number on the selected paths. That made the path through a conversation part of the evidence. A reconstructed note was also found to lack the retrieval evidence originally claimed for it. The note was retained with a correction. Its apparent dates and quotations could no longer corroborate other summaries.

The owner's October 12 account describes a three-layer working design: a short current state, project records that retain reasons for decisions, and available dialogue from both sides. A reply agreeing to a proposal is nearly useless if the proposal itself disappears. The owner reported finding a saved record and excerpts from one chat in another by consulting just the relevant material. This supported on-demand handoff. Long-term reliability and concurrent editing were still open questions. [The owner's October 12 account on Kankyusha](https://kankyusha.freedom-life-td4.workers.dev/en/articles/chatgpt%E3%81%8C%E4%BC%9A%E8%A9%B1%E3%82%92%E5%BF%98%E3%82%8C%E3%82%8B%E3%81%AE%E3%81%A7-ai%E3%81%A8%E4%B8%80%E7%B7%92%E3%81%AB%E5%A4%96%E9%83%A8%E8%A8%98%E6%86%B6%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E3%82%92%E4%BD%9C%E3%81%A3%E3%81%A6%E3%81%BF%E3%81%9F)

On October 13 the owner explicitly addressed an error that can grow with every save. Copies of the same AI summary can look like independent witnesses. The resulting rules distinguish original statements, observations, interpretations, superseded decisions and unknowns. Maintenance was changed to look for differences, keep originals, detect concurrent edits and verify writes. Seventy local tests passed, including simulated faults. On October 14, the inventory classified 160 paths including maintenance and navigation material. An October 16 comparison retained the existing core, repaired catalog omissions and stale save guidance, and declined a second storage or semantic-search stack. A 90-day review horizon became a guide for ordinary reference. Important older records remain available.

## October 20–31 · Getting from a chat to the PC

An October 20 development branch records a memory connector trial. By October 23 the Chappy project had a resident PC component and a relay intended to let an ordinary chat, including a phone session, reach it. A proposed intermediary site had added another failure point during setup. The design kept the memory work on the owner's machine. The relay carried requests and results. A short handoff could now identify both a decision and the state of the work behind it.

On October 24 the PC became the first place for ordinary memory operations. At this stage GitHub still had a role as the external original and the destination for changes. This was an earlier arrangement. It matters because later records that also say “PC first” refer to a different division of responsibility. Connection failures, incomplete installations and difficulty obtaining a final result led to repeated repairs. An October 26 handoff records reconnection after transport errors. On October 27 an ordinary memory read through the restored entry succeeded. A new Android conversation and broader recovery checks remained separate acceptance conditions.

On October 29 the owner explicitly froze PC memory work and returned routine memory operations to GitHub. Existing PC data was kept, daily synchronization was stopped and the PC connection continued to serve other work. Late-October proposals to leave the PC chiefly as a backup describe the direction under discussion at that time. They are not the current architecture.

## November 10–28 · Testing what survived, then moving the authority

On November 10 the owner raised a different failure: the relevant memory might exist and still never occur to the assistant. A cue index was discussed. The later associative selector grew out of a problem already visible during the GitHub period.

The November 12 inspection initially could not establish how many records were present or when synchronization had last succeeded. The existence of the storage program alone could not answer those questions. The first read-only installation failed to provide the required access. A subsequent read-only inventory counted 196 registered documents, 195 after removing an alias, 360 stored revisions and two items recorded as unsynchronized. The write and sync freeze was still in force. The inspection established what could be recovered without altering the collection.

On November 23 the owner corrected the criterion for rule use. An assistant could fetch the rules and still answer as if it had never read them. A review found recorded failures and no comparable follow-up establishing a higher compliance rate. Publishing or reading a rule would henceforth need to be distinguished from observing the changed behavior.

On November 26 the staged migration separated inventory, reading, writing, synchronization and cleanup. A phase report recorded five successful read cases. A later reconciliation checked 475 revisions against a fixed 751-path source inventory. During the final transition an import conflict reportedly looped 55 times without a partial write. The completion report compared 753 paths, found no missing or extra paths in that comparison and left multi-day ordinary-chat behavior for subsequent observation. These counts describe different stages of the migration. A dated November 27 change explicitly made **PC Memory the sole authority** for ordinary memory and GitHub its automatically maintained recovery copy. Other development repositories retained their usual roles. A further investigation on November 27–28 distinguished successful isolated note and handoff operations from natural-language requests in actual chats. Some requests were rejected at intake or arrived as the wrong operation. Resolving a title or adding a line in isolation did not establish that an assistant would request the right operation unaided.

## November 29–December 1 · When the connector worked and the chat still failed

The owner wanted an ordinary request to save the conversation in a predictable place, with enough surrounding dialogue to make sense later. On November 29 the PC file operations were consolidated under the main Chappy connection. In 12 new Instant chats given the same source text, none produced the required log. Two more chats failed to save short notes. The PC revision inventory confirmed no new saves from those 14 trials. Several chats did read rules. The former route's reported three successes out of twelve used a less demanding text-carryover criterion. Rescoring it for format and completeness yielded zero. Treating those two scores as a regression in the storage engine would misstate the evidence.

Performance investigations showed why a single speed figure could mislead. In one November 29 read in Work, the task-oriented chat mode,, 33.343 seconds elapsed across the tool call. The precise time spent reading the PC file was unavailable. A November 30 investigation of four separate rule reads found gaps between requests. A combined response could in turn be truncated. An assistant could receive an incomplete text even when the transport had returned a result.

On December 1 the four compulsory documents were consolidated into one 18,566-byte rule entry. An early trial rolled back after an answer preceded the observed arrival of its read. The owner corrected the acceptance criterion: improve the chance that assistants read and use the rules in practice. A perfect ordering guarantee had never been a property of the older system. The consolidation was then adopted. The record contains successful ordinary log saves and independent readback, but no controlled compliance-rate comparison. One observed 45-second save included a 3.159-second create and a separate 1.497-second readback. The [measurement table](ARCHITECTURE.md#what-was-timed) gives the boundaries.

## December 2–9 · Recovery, concurrency and a truthful receipt

On December 2, a transfer change isolated oversized requests so that one excessive message could no longer disable the shared connection in the tested case. The boundary of 16 MiB was exercised in an isolated Windows guest. Small live operations were verified after deployment. The maximum payload a chat client could submit in one call remained a separate question. By December 3 there was substantial work on a dedicated replacement-PC installer. On December 4 the owner ended development of that installer in favor of rebuilding from verified private source and instructions. Existing artifacts were preserved. A subsequent reconciliation filled specific gaps in the recovery inputs. Matching the recovery materials to production became part of finishing a production change. A complete rebuild on a new physical PC is a distinct claim.

The owner wanted one understandable confirmation for a specific update and no need to interpret identifiers or choose an engineering candidate. A proposed three-component replacement was withdrawn before stopping the service when inspection showed that the candidate omitted a capability the live system still needed. The rollout narrowed to a single tray component, followed by tested component-level updates. On December 5 the production relay and PC changes supported multiple AI clients using the same memory operations. A PC save could still finish while the relay timed out. Looking up the original operation recovered its receipt without creating a duplicate.

On December 6 a 51.185-second save response exposed a different delay. The authoritative revision existed after 2.749 seconds. The recovery synchronization step took 43.107 seconds. The response path was changed to acknowledge the verified local result before waiting for synchronization to finish. Delayed receipts were consolidated onto the existing connection and two older transport files were retired. On December 7, ordinary revision-checked document editing was generalized. A 23-document rules cleanup could finish without a separate code change for each file. A further fix addressed false conflicts when synchronization produced a new revision with the same content. Genuine competing text changes still require reconciliation.

On December 8, six catalog omissions were repaired and independently checked in the catalog and recovery copy. A separate synchronization repair reconciled an outdated reference without replacing newer local text. One concurrent observation returned a document while another result query remained outstanding. On December 9, a further PC and relay update passed live read, search and health checks. On December 11, three partial reads were nevertheless reported at roughly 97–102 seconds including wait time, and a separate receipt remained unconfirmed at the time of the report. Concurrent work was a hypothesis for that delay. The available logs did not establish the cause.

## December 11–12 · Remembering the right source

The experience record was being used to turn an owner's evaluation into a trigger and a concrete action for later conversations. The owner still observed assistants skipping the original record or adding an explanation that the record could not support. The shared instructions were adjusted to retrieve relevant experience and apply it to the answer. A December 11 production change clarified that expectation in the ordinary read interface. The owner's informal estimate of recall success was an observation, not a benchmark with a denominator.

The next experiment let the assistant supply a short clue with an existing read. A selector ranked links to original records. In an isolated comparison the earlier selection returned the expected source on one of four past utterances. The candidate returned it on all four and returned nothing for an unrelated utterance. Work moved from Linux to a Windows guest. Selection passed there, but a build stopped. A later build from the same fixed input succeeded. The underlying cause of the earlier stop was not established.

After the December 12 PC installation, the first relay deployment still failed to expose the candidate field in the live response. A later deployment recovered references from the owner's cue index when that field was absent. Four live Work prompts returned the expected source links. The decisive further check was whether fresh chats would use them in an ordinary exchange.

| Client observed | What the real conversation established |
| --- | --- |
| GPT-6 Instant | A natural reference to a past project led to the original record and its later change of direction. An extra explanation in the final answer conflicted with that record. |
| GPT-6.2 Instant | The first recovery question reached a general index. After adding the user's phrasing to the cue table, a fresh conversation reached the December 4 recovery decision. |
| GPT-5.6 Instant | The first site-analysis question also needed a further lookup. After a second wording adjustment, a fresh conversation reached the relevant December 2 analysis and reported the earlier measurement. |
| Work and an ordinary Instant control | Work returned no candidates on unrelated examples. An unrelated arithmetic question in a real Instant chat used the two ordinary reads and no historical source. |

The owner formally adopted human brain structure and memory functions as a continuing design guide on December 12. The October account had already used everyday recall as an analogy. The formal rule came later. Its practical test is whether the assistant finds and uses an appropriate memory, carries a correction across models and can recover after a PC failure. The December examples establish specific instances. General recall accuracy, spontaneous activation rate, comparative mobile latency and complete fresh-machine recovery of this exact revision remain unmeasured in this record.

## December 12 · Two sources in one request

The owner reported waits of 17 to 43 seconds for answers that had previously taken about six seconds on average. Even a very short source could take several seconds to retrieve. The assistant still needed both the shared rules and the experience record on each turn. The owner chose to remove a round trip while keeping both originals current and independently verifiable.

The new request reached the PC in production. Five comparisons on the same release averaged 2.534 seconds for one request and 4.186 seconds for two. A read that overlapped another task's result query took more than 30 seconds. [The measurements](ARCHITECTURE.md#what-was-timed) explain the different conditions. The phone response target remains open.

The owner deferred a proposed reservation for ordinary chat. Separate test clients could use different slots, but the same client identity could be shared across grants. The deployed change left admission unchanged.

## December 12 · A read that waited even before polling

The next investigation began with the delay that occurred before anyone checked a job’s result. The PC treated the combined request as an experience read. The fast path expected a client signal that the deployed relay never sent. The short read could wait for an unrelated job to finish. The existing reader could handle the full document safely when no write or receipt was pending.

The approved Windows change preserved access checks and revision checks. It also removed a repeated scan of unchanged job history during submission. [The comparison](ARCHITECTURE.md#what-was-timed) separates time spent waiting for the PC from time spent reading. The existing connection advertised the combined option after a refresh. A subsequent Work request used it and returned both current originals.

After the release, two reads that started before a result query averaged about two seconds. Two that overlapped the query in the same session each took over 30 seconds. On two further jobs, both reads finished quickly when the query came later. These observations leave two questions open. How much of the wait carries across separate conversations? How long does an ordinary reply take to reach a phone while other work runs?

## December 12 · Why the owner was still typing

An earlier change had simplified a Windows dialog. The owner still had to type a word on another screen. The authenticated review page required a reason, and the PC installer could ask a second question after it opened. The exact screen that demanded the reported word remains unidentified.

The review page now records the owner's button choice. For an eligible component update the system builds the request from the verified plan, so the PC can use that decision once. A test exercised the change with temporary files and simulated service controls. The deployment and service checks succeeded. At that point a real update from the owner's phone remained to be observed.

## December 12 · Keeping the recovery launcher fixed

Ending the earlier installer project left recovery dependent on verified source material. Rebuilding an executable after every change would also have made it easy to fall behind. The [fixed launcher](CHANGELOG.md#recovery-launcher) separates the program that starts recovery from the approved inputs that change over time. The checks covered the inputs and their order. A complete replacement-PC recovery is still an open question.

## December 13 · One decision across a desktop handoff

The owner signed a request to enroll two installed desktop components. The registration utility checked the decision against the original request and both installed versions. The change took effect without replacing either component. Automated verification and startup consumed part of the short period available for a Windows check. A successful receipt established what changed on the computer. It could not establish the number of prompts the owner saw or whether there was enough time to respond.

## December 13 · Testing removal and restoration

An attempt to update historical Markdown raised a separate question about when a record may be removed. The documents retained their historical protection. An isolated trial exercised a narrow cleanup operation on copies and synthetic records, including an interruption and a lost response. It preserved earlier versions, removed the current entries from search and prevented a stale import from bringing them back. After the owner approved installation, a live trial restored an updated note and verified its search results. Two redundant copies were then removed. The automatic recovery copy recorded the deletions and the three associated index changes.

## December 14 · Two lists blocked routine work

A document in a new directory failed a repository path check. An unrelated one-file fix could not reach owner review because the updater required the component to appear on a fixed list. Both cases called for checking the requested operation directly.

After the combined change, a write and an independent read succeeded in the new directory. The first ordinary update then replaced the component that had been blocked. The owner approved the exact change on a phone. The PC verified the installed file again after restarting. The fix concerns how the client reports a refused deletion. In the final trial an outdated revision produced a specific conflict and left the current note intact. The current revision was then removed once. The PC indexes and automatic recovery copy agreed, and the earlier version remained recoverable.

## December 14 · Did the next answer improve?

An assistant could save a lesson, verify the saved text and still repeat the mistake in its next answer. The [Brain Education System (BES) guidance for evaluating a lesson](ARCHITECTURE.md#evaluating-a-lesson-in-a-later-conversation) therefore asks a question that the storage receipt cannot answer. When the same situation arose again, did the owner have to intervene? An isolated trial checked how to record the answer, including cases where it remains unknown. After approval, the three edits went into the shared experience guide. An independent read confirmed the text. The next test is how the assistant handles later cases.

## December 16, 2026 · Connecting the record to the code

The earlier entries describe decisions and observations made while the system was private. A reader can now follow the December 11–12 work on recall in the [Windows selector](windows/code/v1/gateway-adapter.js) and the [relay fallback](relay/worker.js). The [ledger](windows/code/v1/memory-adapter.js) also shows why a save can fail after another writer advances the revision.

The first snapshot reflected the system checked on December 16. The links follow those historical public source files; they do not identify the current private deployed program. Earlier measurements, failures and reversals keep their original dates.

<a id="december-18--finding-the-right-passage-years-later"></a>

## December 18 · Finding the right passage in older records

An earlier evaluation had succeeded on its small set of known cases. A fresh audit asked a different question for each selected source and checked whether the proposed lines contained the evidence. The wider test uncovered gaps in older material, even when a file was still present and readable. The isolated repair kept dated excerpts together, improved handling of partial corrections, and refreshed references on permitted saves. Many passages still fell outside the first set of results.

One ordinary conversation also showed why the first reply needs a separate check. The running system answered only part of a two-part question. The candidate could supply both passages offline. At the time, it had yet to be tested in the same conversational setting. [The test conditions and remaining gaps](CHANGELOG.md#december-18-2026) explain why the candidate was kept under review.

A follow-up recovered 52 of the 67 missing passages in the development set. Half of those gains depended on reading the third choice. On a separate set of fresh phrasings, only 13 of 24 questions had the required evidence. The revised search also took longer on the local comparison. These results shifted the next decision toward what the assistant actually reads and uses in its first reply. The [follow-up measurements](CHANGELOG.md#december-18-2026) remain isolated results.

The next experiment asked how often a reader could stop after the first reference. On the same 170 questions, 138 first choices contained the complete passage, up from 97. On the last set of new phrasings the gain was 11 to 16 out of 24. A different test explained the decision to hold the release. Three of six invented events still attracted memories that shared one detail with the question. A stricter rule also hid genuine evidence, so it was dropped. The [comparison and rejected changes](CHANGELOG.md#december-18-2026) describe the tradeoff. At this stage, the candidate had yet to be tested in ordinary first replies.

A follow-up paired each genuine question with an invented event on the same topic. One check lost a real answer when a transfer was described from the other person's perspective. A revision handled that example, then failed on fresh wording. In a new set of 12 short records, every avoided false match also cost the matching genuine answer. Both changes were rejected. The [paired results](CHANGELOG.md#when-an-invented-event-shares-a-real-topic) show why the earlier ranking candidate stayed in isolation.

The next comparison used the running system as the adoption baseline. Combining ranked search with a short evidence-selection step preserved the ranker's coverage and brought the number of fully supported questions from five to eight in a ten-question comparison. A separate scorer still found suggestions on every new unsupported prompt and a mistaken assignment of who performed an action. The result supports a limited trial with source verification. Both offline variants could be rolled back exactly. The deployed system remained unchanged. [Comparison and limitations](CHANGELOG.md#combining-ranked-recall-and-evidence-selection--isolated-evaluation)

The integrated version subsequently passed a Windows build. Independent inspection confirmed the three embedded files and both directions of the update preview. [Windows build details](CHANGELOG.md#windows-build-for-the-limited-recall-trial)

After installation, a correction led to the expected source line. Live requests that returned references also exposed a delay of about a minute. A test at the point where responses are prepared for signing reproduced the failure that the offline ranking scores missed. [Installation and response checks](CHANGELOG.md#a-slow-first-response-after-the-recall-update)

The installed fix gave the initial reply the same JSON representation as the saved receipt. A repeated request with two references went from about a minute to 8.2 seconds on the first call and 1.5 seconds on the next. The order and source lines stayed the same. [Timed checks and limits](CHANGELOG.md#timed-checks-after-the-response-repair)

In the follow-up trial, two of four first replies recalled the requested fact. A reply that attributed the question to a different conversation triggered the planned stop. [Results and evidence limits](CHANGELOG.md#a-wrong-episode-in-the-fresh-chat-trial)

A focused replay located two missing passages before the final selection step. One query included a request for brevity. The other referred to a digression that the speaker had explicitly corrected. After a narrow ranking change, both passages came first in direct checks of the running service. The original chats exposed too little detail to reconstruct what the model had seen. [Scope and measurements](CHANGELOG.md#two-missing-passages-reached-first-place)

The [two-question retest](CHANGELOG.md#two-previously-failed-instant-answers-passed-after-the-retrieval-repair) then scored both first answers correct, up from neither on these same questions. One qualifier was missing. The original stop decision stands and the two unasked controls remain untested.

Improved search also prompted a separate [change to restoration](CHANGELOG.md#restoring-by-relevance). Starting with the last chat leaves room for relevant older sources. Keeping seven days as an automatic fallback would still have directed attention toward recent material.

## December 18 · Why two selectors stayed

A reader comparing the relay with the Windows gateway could reasonably ask why the same phrases appear in both. Tracing an actual read explained the overlap. The PC can look inside documents and return the lines behind a reference. The relay has a narrower fallback that can point to a source when the PC returns no selection status. It never received the catalog its code was prepared to search.

That distinction guided the cleanup. We kept the fallback, removed the unused catalog branch and reduced repeated work on the PC. The [before and after checks](CHANGELOG.md#removing-repeated-work-in-search-and-saving) also show why reusing an index leaves little room for a speed gain on a second lookup.

## December 19 - Keeping a current reference in the results

A comparison question reached the right record at the first step. A later search filled all three slots with older passages. The Windows update retained the current reference and left room for two passage matches. A [live check](CHANGELOG.md#a-current-comparison-lost-its-reference-during-retrieval) recovered it from the original wording. A separate question that required two pieces of evidence still missed one. The result describes retrieval only.

## December 20 · Choosing which lines to read

The [earlier December 20 update](CHANGELOG.md#four-limited-repairs) protected corrections, retried certain empty searches, aligned experience reads and recovered uncertain save results. Known cases improved. [Broader tests](CHANGELOG.md#where-retrieval-still-failed) exposed a different problem. A nonempty result can still lack the decisive line, and even complete evidence can be misapplied.

A relevant document could describe both an initial plan and a later decision. Reading only its opening lines sometimes hid the outcome. The Windows update gives the assistant [matching lines and a content revision](CHANGELOG.md#reading-around-a-match). In a replay, reading around the first match completed the evidence for three questions and left two others incomplete compared with reading from the top. Choosing passages across several matches recovered more of the missing facts. The assistant still has to recognize what is missing.

## December 23 · Keeping the assistant's side of the exchange

A summary could preserve the topic while losing whether an idea was the assistant's suggestion or the owner's decision. [Manual logs changed](CHANGELOG.md#preserving-both-speakers) to preserve available original text from both speakers. That decision set the fidelity goal for automatic capture without requiring a complete automatic archive.

## December 25 · A conversation saved during the opening request

Earlier trials asked the assistant to register progress on most turns. Those requests accounted for 16 of 17 permission prompts. The owner preferred occasional useful saves with less effort. An isolated trial also showed that a test connection could ask for confirmation under settings different from the everyday connection.

The limited rollout combined the two existing reference reads with a declared write action. One ordinary web conversation produced two saved batches and three exact messages. The two questions needed no app selection or save command. [The rollout record](CHANGELOG.md#limited-rollout-in-ordinary-chat) describes the timing limits and the missing final answer.

The owner also noticed a longer wait on Android. [The timing review](CHANGELOG.md#why-further-latency-work-was-deferred) could not isolate the extra seconds. The project deferred another change that day. The later [Work comparison](CHANGELOG.md#checking-coordination-time-separately) measured a different path.

## December 25 · A correction and a suggestion shared one line

The capture format preserved both speakers, yet retrieval could lose that distinction when the reply and the next question occupied one line. A first fix depended on optional line hints. A second design lost labels in the response filter. The deployed reader carries the recorded attribution through text search and describes both speakers in associative recall. [Production checks](CHANGELOG.md#speaker-attribution-in-saved-conversations-and-clearer-process-records) distinguished the owner's correction from the assistant's suggestion in the same exchange.

A separate change made existing monitor events readable. The sample showed process exits. It did not establish why the connections dropped.

## December 28 - Keeping a later identical exchange

The ordinary capture path was extended to Work with its data protections unchanged. Two genuine occurrences can now carry the same words without being merged. A separate lookup checks uncertain delivery. The [production check](CHANGELOG.md#work-capture-in-production) confirmed that a short pair could be saved on request. It left spontaneous capture unresolved. The [separately approved wording](CHANGELOG.md#current-evidence-in-production) then made current evidence part of response decisions and distinguished source accuracy from write verification. Both documents and the client setting were checked. A prompted capture succeeded again. The two unprompted inquiries did not establish automatic capture. Everyday use is the next source of evidence.

## December 28–January 1 · A reliable foundation for continuous improvement

A rebuilding project began with repeated connectivity interruptions and the need to maintain large archives for years. Instead of another general-purpose memory system, the existing records and identity model were kept. Isolation experiments separated operational history from active state, introduced incremental record/catalog updates, and tested consecutive differential updates, interrupted transactions and independent reconstruction. They demonstrated improvements against fixture data but did not establish uninterrupted Windows production operation. Early installation attempts stopped when their preconditions failed; the owner rejected a broad copy and required a limited, independently recoverable installation. On December 30 production connectivity was restored through the new generation, including service supervision, owner-authorized recovery and original-text saving. Outage-period contributions were reconciled rather than overwritten; PC Memory returned to sole authority. See the [installation and reconciliation record](CHANGELOG.md#december-30-2026--independent-installation-and-memory-continuity).

### December 31 · What comes to mind first

The next design broadened spontaneous retrieval from conversation passages toward also identifying relevant manual notes, current project documents and past experience. It retained small excerpts with exact origin and revision, rather than loading history wholesale. Initial recall experiments had mixed latency and accuracy results and were initially withheld. The owner clarified that adoption should mean useful improvement over the running system without material regression, not superiority on every comparison against an intermediate candidate. Subsequent approved releases adopted attribution, correction, broader document retrieval, experience transfer and lightweight handling of irrelevant acknowledgements.

A succession of genuine update faults revealed why a useful retrieval candidate alone was insufficient: file replacement affected original permissions, GUI activity obstructed recovery, a health check misread independent monitoring intervals, a pre-activation error concealed its specific cause, and a normal restart could race new request admission. The protected update approach was progressively corrected instead of creating a separate updater for each new component. Its later ordinary and GUI updates used the same mechanism.

The owner also consolidated the mandatory rule and experience documents, preserving detailed history; increased the complete-original combined utterance limit while retaining independent encoded-byte limits; and requested that terminated scratch files not be retained merely because their bytes differed from an original. An integrated stability change reclaimed about 17.97 GB of ended temporary files and separated completed queue records without deleting legitimate history. Timings and test limitations are recorded in the [December 31 entries](CHANGELOG.md#associative-memory-progressively-broader-initial-recall) and [January 1 maintenance record](CHANGELOG.md#january-1-2027-jst--long-term-maintenance-and-spelling-aware-recall).

### January 1 · A fresh audit, six-phase remediation, and a complete result

The owner commissioned a genuinely new audit rather than carrying forward previous test passes. It found near-capacity updater limits, lingering attribution mistakes, stale documentation and metadata, repeated queue/status and GUI processing, and a number of diagnostics and lifecycle weaknesses. Six phases of isolated work then addressed practical findings. An expensive database conversion was declined after it proved to release very little actual storage. Capacity expansion, more accurate source choice, incremental processing, clearer documentation and protected GUI updates were adopted through verified releases.

The combined audit/remediation effort closed at generation 12, relay v84, recovery v14 after a further one-file repair made a completed monthly audit's detailed aggregate accessible through chat. An ordinary update preserved the new GUI and re-established authenticated normal service. All 992 installed program hashes matched the adopted recovery map. These are specific operational and reconstruction results; lifetime reliability, universal memory accuracy and exact total response latency remain open.

A subsequent real conversation exposed a personal judgment criterion missed despite matching original spelling. The historical replay found that baseline initial evidence included both criteria but surrounded them with a broad 16-line excerpt. A new isolated candidate selected three contiguous relevant owner statements and reduced the evidence from 1,110 to 90 bytes while preserving exact original wording. New focused tests improved from 6/17 to 17/17 after adjustments; tuned replay must be distinguished from unseen evidence. The owner subsequently authorized and adopted the one-file candidate as generation 13 through the existing protected updater. Real authenticated reconnection, monitoring, normal GUI restoration, combined mandatory retrieval, automatic original saving with independent synchronized readback, and absence of unrelated evidence for an ordinary acknowledgement were checked. Recovery v15 was verified with the actual one-file difference and inherited complete map. The original live result payload was unavailable, and the isolated positive recall results do not establish natural first-answer benefit in production.

### Retrospective publication note

On January 1 a coverage review identified missing public records despite the existing publication requirement and complete private materials. The assistant had deferred publication during two closeouts and then mistakenly treated private project completion as satisfying the broader obligation. Earlier historical omissions have less complete evidence. The [public changelog review](CHANGELOG.md#retrospective-publication-coverage-review-january-1) records the corrections and uncertainty, including previously published work that is not repeated here.

## Evidence and coverage

This history draws on the setup artifact, dated owner excerpts, archived development branches, change records, local and production test reports, and a fixed private recovery manifest. A commit dates a recorded change. A proposed design states an intention. A production receipt or documented user trial provides evidence about that operation under its recorded conditions. An owner's observation has its own value even when no comparison group or timing instrument exists.

The original reconstruction reached December 13, including the retrospective changelog through December 12. Subsequent updates, [December 28 additions](CHANGELOG.md#coverage-review), and the January 1 retrospective coverage repair extend that record through the actual generation 12 project closeout and the subsequent generation 13 personal-judgment recall generation 14 noise-reduction and generation 15 shared-selection adoptions. Some conversations survive as excerpts or summaries. Neither the original reconstruction nor the continuing entries establish complete coverage. Dates describe events unless a separate reporting date is given.

## January 1, 2027 · Refining when not to recall (isolated development)

After the personal-judgment recall adoption, normal use highlighted the cost of a false association within a small evidence budget. The next experiment separated genuine corrections from temporally adjacent but unrelated reports, distinguished conversational subjects and feedback about retrieval, and retained older memories without promoting historical procedures to current guidance. The first iteration exposed a historical-recall regression, which was corrected before the candidate was prepared. Evidence selection, not merely fewer results, was the acceptance criterion. The [comparative report](CHANGELOG.md#january-1-2027-jst--context-sensitive-associative-noise-reduction-isolated-candidate) records the isolated results; the experiment was then adopted as generation 14 through the existing protected update route. Actual reconnection, monitoring, GUI restoration, original saving and normal synchronization were checked. Recovery v16 was independently finalized. The positive natural first-response improvement remains unmeasured.

### Selection quality after generation 14

Ordinary use revealed further false retrieval despite the previous isolated improvements. The subsequent investigation examined query initiation, context and candidate generation, ranking, final selection and a possible self-reinforcing reporting loop. The isolated traces demonstrate that a generic shared expression and a subjectless short turn can produce highly ranked yet unnecessary references, for different reasons. The recommended next step is a coherent subject-and-purpose relevance decision rather than successively excluding individual words. No production modification was made. See the [investigation](CHANGELOG.md#january-1-2027-jst--structural-false-retrieval-investigation-investigation-only).

### Shared selection redesign

The structural investigation was followed by a focused redesign of retrieval necessity, contextual subject, candidate relevance, source attribution and complementary evidence. A short implicit historical question exposed a regression during unseen evaluation; it was corrected by resolving a compound subject from the relevant preceding clause rather than excluding short messages. The next boundary run still showed one pre-existing manual-document miss. The [isolated comparison](CHANGELOG.md#january-1-2027-jst--shared-associative-relevance-selection-isolated-candidate) is recorded separately from production adoption. The candidate was adopted as generation 15 following one protected smartphone signature. Independent installed-file and permission readback, authenticated supervision, normal-user tray restoration and original PC saving verified the operational outcome. The public source snapshot remains historical; natural first-response improvements will be evaluated through ordinary use.


### Temporary instructions as a reusable handoff

Following generation 15, the owner revisited the older instruction-transfer design. Deployed extension and storage metadata matched, but the intended owner-only permission set was incomplete. An isolated test using actual modules and synthetic authorization restored the existing path instead of introducing a new service. The related cleanup review also distinguished a historical mention from an operational dependency and proposed preserving explicit, revision-specific owner authorization rather than simply removing the existing boundary. These are isolated preparation results; the real separate-conversation workflow and deployment are pending.


Later on January 1, the existing owner-only transfer route was enabled and the protected successor adopted the limited cleanup and retirement changes. A real non-sensitive long document survived the successor exactly while a redundant predecessor payload was retired. The updated client definition and its propagation are distinct from the server deployment; verification of a separate conversation and the individual cleanup operation remains open.


The cross-conversation transfer and reusable store were then verified in practice. An individually authorized cleanup was refused because a historical record was represented internally as Markdown-wrapped original JSON rather than the raw JSON in the fixture. The historical record, target and unrelated data stayed intact. The next candidate accounts for the actual representation and exact reviewed historical references. The completion review window is also corrected from five minutes to two hours in isolation.


The historical-reference correction and two-hour review window were then adopted. The next real attempt revealed another distinction between the native targeted storage path and an inherited global creation guard: an unrelated autosave awaiting publication prevented a legitimate cleanup. The target remained unchanged. The isolated follow-up addresses that mechanism rather than replaying an unknown outcome.


On January 2, the previously tested native-path correction was adopted as generation 18. The exact authorized operation completed through the existing workflow while ordinary saving and synchronization remained enabled. Independent checks established that the active record and mirror copy were absent, its original historical version remained recoverable and the reviewed historical references were unchanged. This closed the observed cleanup blocker without another service or a broad deletion exemption. The [production outcome](CHANGELOG.md#january-2-2027-jst--target-scoped-cleanup-correction-adopted-and-verified) is distinct from the earlier isolated evidence.


### January 2 — accessibility is not deletion, and access is not learning

The next research separated original memory retention, relevance and temporal validity, durable conditional experience lessons, and awareness of the current time. Cognitive work on retrieval versus storage and complementary learning offered useful analogies, but a single decay curve and reinforcement on retrieval would not reliably distinguish an AI's accidental repetition from independent owner evidence. A small temporal validity filter and an existing signed timestamp projection improved controlled cases; an auxiliary lesson selector added no demonstrated benefit and was rejected. The earlier retrieval redesign was retained and actual partial noise replays still included unrelated evidence. This is an isolated research outcome, not a change to the running system or a claim that the model applies retrieved lessons correctly.


**Production adoption:** later on January 2, the two limited candidates were adopted (generation 19, relay v87). The protected single-component update and subsequent relay-only update succeeded; the real timestamp reached the combined response, mandatory documents were preserved, and original saving and the synchronized recovery copy were checked. The existing experience mechanism remained unchanged. This confirmed deployment and connection behavior, not a broad improvement in conversational judgment or generalized forgetting.


### January 2 — speaker identity is not a topic

A false retrieval was reproduced by using the same current query and a past original in an isolated partial corpus. A spelling variant mechanism promoted the first-person phrase itself into a high-confidence subject. The candidate instead separates pronoun use from the lexical subject, preserves explicit word-use history and contextual ownership, and improves selection in visible-context requests and prior retrieval-failure discussions. A first held-out comparison improved from 6/13 to 11/13; two subsequent attribution corrections restored 13/13. An existing explicit history regression was found and fixed; established tests and the previously observed unresolved limitation were retained. A later reported example was not reproduced in the bounded fixture. This was isolated development with no production adoption or general claim of noise elimination.


**Production adoption:** later on January 2, the tested pronoun-aware selection candidate was adopted as generation 20. The existing protected one-file update completed with authenticated recovery, normal GUI, original text readback and current JST time delivery. No relay change was required. Recorded noise examples were retained until individual real-use confirmation; earlier diagnostic results are not a general claim about the model's response quality.
