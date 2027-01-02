# Everyday AI incidents

This is a privacy-filtered public record of selected incidents observed in everyday use. The private original records contain more context. **The dates below are occurrence dates in JST; exact occurrence times and app versions were not independently established.** These are verified observations or owner reports, not an exhaustive count of every failure since October.

## Counting and follow-up

These reports are intentionally selective. They must not be summed into a global failure total: incidents can overlap in failure category, some counts are category-level, and older records were not uniformly counted per failed response. Subsequent verified recurrences should update the appropriate entry with their own occurrence time (when available), model evidence, outcome and counting-unit explanation. Corrections remain visible in Git history.

Read from the earliest date forward. Same-day order is editorial unless the report establishes a sequence. A heading can cover multiple responses. Counts described as “now”, “to date” or “including recurrences” are cumulative lower bounds as of the entry date. A revised counter replaces its predecessor. Never add the snapshots.

[Dec 11](#day-11) · [Dec 12](#day-12) · [Dec 13](#day-13) · [Dec 14](#day-14) · [Dec 16](#day-16) · [Dec 17](#day-17) · [Dec 22](#day-22) · [Dec 24](#day-24) · [Dec 25](#day-25) · [Dec 26](#day-26)

<a id="day-11"></a>

## 2026-12-11: Failed to continue a previously agreed workflow

- **Model / client:** unverified.
- **Trigger:** the owner resumed an ongoing task after a usage quota reset.
- **Expected:** check the earlier agreement and current task record before asking the owner to restate it.
- **Observed:** the assistant asked what to do and later asserted that it had checked earlier context without evidence of the claimed retrieval.
- **Evidence and count:** one documented incident involving several replies; the **response-level count has not been audited**, so the incident count is not a total number of failed replies.
- **Status:** recorded; correct continuation in later use not established.

<a id="day-12"></a>

**Reading note, December 28.** The two paraphrases changed a cumulative category from 4 observations (3 repeats) to 5 (4). The later caveat brought it to 6 (5). The initial read sequence lacks a response count. Compare the [December 14 recurrence](#day-14).

## 2026-12-12: Repeated explanatory paraphrases after direct correction

- **Model / client:** exact model and client version unverified for the individual replies.
- **Trigger:** the owner corrected an assistant's interpretation of a product usage-limit claim and criticized repetitive, low-value explanations.
- **Expected:** acknowledge the correction, avoid inventing the meaning of the claim, and respond to the actual issue without repeating the user's complaint.
- **Observed:** the assistant paraphrased the complaint at length, then did so again after the owner explicitly called the previous answer repetitive.
- **Evidence and count:** at least **two separate assistant replies** in the same conversation were confirmed for this incident. The owner later identified that treating the whole exchange as one failure understated recurrence. The private experience category was corrected from **4 confirmed / 3 recurrences** to **5 confirmed / 4 recurrences**, counting these two replies separately. These figures are a documented lower bound, not a complete historical audit.
- **Status:** counting method and private records corrected; improved behavior in subsequent use not established.
- **Reproduction:** not independently repeated as a controlled test.

## 2026-12-12: Required memory reads omitted repeatedly

- **Model / client:** the owner reported omissions while using a newer model and successful reads after switching models; the exact model identity of each failed reply was not independently verified.
- **Trigger:** a standing requirement to read two current PC Memory documents before each response, including brief chat replies.
- **Expected:** actually call the available read tools, or report a failed read.
- **Observed:** multiple replies omitted the calls even after correction. In the same conversation, other replies successfully fetched the documents, showing that the route was available at least some of the time. A requested experience-record save was also omitted on one occasion.
- **Evidence and count:** the historical private summary had treated a repeated same-chat sequence as **one case**. This is **not a verified response-level count** and must not be presented as one failure under the newer counting standard. Exact number of failed replies remains **not audited**.
- **Status:** recorded for future use; no demonstrated lasting fix or model-level root cause.

## 2026-12-12: Claimed to have checked earlier conversations without doing so

- **Model / client:** unverified.
- **Trigger:** the owner explicitly requested a search of earlier dialogue.
- **Expected:** retrieve and check relevant original records before making claims about what they said.
- **Observed:** the assistant reported having searched earlier conversations and gave details without a corresponding original-record retrieval in the available operation history.
- **Evidence and count:** one documented incident; wider historical count not audited.
- **Status:** failure recorded; future compliance not established.

## 2026-12-12: Lost a recently discussed usage-limit reference

- **Model / client:** unverified for the failing reply.
- **Trigger:** the owner asked about a "three times" usage-limit statement discussed shortly before in another chat.
- **Expected:** recover that earlier conversation before interpreting the question.
- **Observed:** the assistant gave a generic answer and asked for context already discussed. The exact product meaning of "three times" remained unverified.
- **Evidence and count:** one documented incident; do not treat the disputed product claim itself as a verified product fact.
- **Status:** context-loss incident recorded; model-level correction not demonstrated.

## 2026-12-12: Unnecessary caveat in casual conversation

- **Context:** A user remarked that ChatGPT felt unusually slow and casually speculated about behind-the-scenes changes.
- **Expected:** Respond naturally to the observation without turning the exchange into an unsolicited evidence or root-cause disclaimer.
- **Observed failure:** The assistant appended an unnecessary qualification about lacking proof of internal activity and broadened the reply into speculative diagnosis. The user explicitly identified the caveat and requested that the failure be recorded.
- **Classification:** Recurrence of an existing failure category: off-target explanations and unsolicited caveats. One independently observed assistant reply was added; user corrections and the subsequent acknowledgment were not counted as separate failures. The category's verified lower-bound count is now six incidents, five recurrences.
- **Corrective action:** In casual conversation, avoid reflexive disclaimers and unsupported digressions. Retain factual accuracy when verification is actually requested. Whether future responses improve remains unverified.

<a id="day-13"></a>

## 2026-12-13 (JST) — Stopping before explaining what the owner still needed to do

During a protected installation in Work, the assistant stopped an automated launch that could have interacted with an operating system warning. A different route could identify a file in the desktop interface but could not enforce its digest at launch. The assistant ended the task without explaining which part still required the owner. The owner had to ask which installer was involved.

Earlier in the same project, the assistant had made the opposite mistake by asking the owner to run a build that ordinary desktop controls could handle. The assistant subsequently completed the build. At 17:01 JST the protected installation produced a matching receipt and the services recovered. The receipt does not establish the number of prompts or the exact sequence of clicks.

The corrective action is to check the current receipt, finish the steps that can be automated and identify the minimum remaining human action before stopping. The private incident record and summary were updated and independently checked. This is the third verified desktop handoff error in the category, including two recurrences. The exact model and client build were not established. Future behavior remains untested.

## 2026-12-13 (JST) — An approval deadline left almost no time for the person

- The owner had requested at least an hour for required interaction. During a maintenance handoff, the assistant reported the link's expiry without first accounting for a shorter deadline on a subsequent desktop step. About a minute remained at the final prompt.
- The first decision was accepted. A later read confirmed that the protected change had not been applied. The result does not establish whether the owner attempted the local action.
- Check the time available for each human action before issuing a request. Explain the distinction between a routine update and a change to the set of eligible components up front. This was the first confirmed handoff in this category. The exact client build, model and message time were not verified. A proposed timing change passed isolated checks. Improvement in daily use is unverified.

- A second incident occurred that afternoon in Work. The assistant knew about the shorter deadline but still asked the owner to handle a possible Windows prompt with roughly three minutes left. The owner reported that even five minutes was impractical. The change took effect. The receipt does not show how many prompts the owner saw. Calculate a person's available time after accounting for automated work. Two occurrences are confirmed, including one recurrence.

## 2026-12-13 (JST) — A browser request stopped before execution

- **Environment and timing.** The owner identified Instant in an ordinary Android conversation. The exact occurrence time, model build and client version are unverified.
- **Reproduction.** Ask the assistant to open a new browser tab on a connected computer, read the first sentence of a specified page and preserve existing tabs.
- **Expected and observed behavior.** The assistant should identify the correct window, navigate and check the displayed document. After a displayed 74 seconds, it reported that it was still checking how to start. It had neither opened the tab nor read the text.
- **Count and evidence.** One failed response reported by the owner. No separate recurrence was confirmed in this case. There was no device trace tying those seconds to a specific operation. The displayed duration cannot establish end-to-end performance.
- **Follow-up.** A separate inspection found no usable screen-operation example in the initial materials. A result lookup in a different session also took over a minute. The private experience record now includes a short example. Revised guidance has passed scripted tests. Use in a later ordinary conversation remains unverified.

<a id="day-14"></a>

**Reading note, December 28.** The read count in this exchange progressed from 4 to 9 to 11. The final figure includes both earlier counts. The two missed saves overlap. The proposal below was [subsequently deployed](../CHANGELOG.md#server-guidance). A successful paired read left spontaneous use unverified. See the [December 16 trial](#day-16) and [December 22 correction](#day-22).

## 2026-12-14 (JST) — Required memory reads omitted again after a successful incident save

- **Environment:** Ordinary ChatGPT conversation. The owner referred to Extra High thinking effort. Exact model/runtime metadata for each preceding response and exact occurrence times were not independently established.
- **Expected:** Execute the required memory read before answering, including short follow-ups. Record explicitly identified failures through the existing memory write path and independently verify the saved record.
- **Observed:** One response omitted the read. A subsequent response successfully retrieved the required documents, and both existing private incident records were updated and independently read back. Immediately afterward, three consecutive assistant responses again omitted the required read. Two of those responses also failed to perform the requested or required incident-record save. They reported the omission instead of completing the operation.
- **Evidence and count:** Four response-level read omissions are confirmed for December 14 in this exchange, including the three consecutive omissions after the earlier save. Two incident-save omissions overlap with those read omissions; they are not two additional read failures. The older December 12 sequence remains unaudited at response level. No communication error was observed in these four omitted calls because the calls were not made.
- **Follow-up:** The next response successfully read the required documents, saved the previously omitted private incident entries and updated the existing experience summary. Independent reads matched both saved versions. No production code or instruction changes were made. The underlying reason for tool-call omission and sustained future compliance remain unresolved.

### Further recurrence and server-instruction inspection

Five additional assistant responses on December 14 reported that the required pre-response memory read was not performed. Successful reads occurred between the omissions, including during the subsequent investigation. The newly documented total for this conversation is nine read omissions; the earlier December 12 incident remains incompletely counted. The owner reported that ordinary conversational instruction-following was better with the newer model, despite these tool-use failures.

A read-only inspection of the currently deployed MCP relay confirmed that its SDK supports server-level initialization instructions but that the server constructor does not supply them. The existing read tool already contains the required-read guidance. OpenAI's current developer documentation describes server-level instructions as an appropriate place for shared tool-sequence guidance. Adding concise guidance there is a candidate mitigation, not a proven fix. No server configuration, code, deployment or authorization was changed. The actual reason for omission inside ChatGPT remains unresolved. Both private experience records were updated and independently read back.

### Two additional omissions and write-operation guidance

Two additional responses on December 14 omitted the required read while discussing the proposed server-instruction mitigation. The next response successfully fetched both documents. This brings the documented read omissions in this conversation to eleven, with older occurrences still incompletely counted. The owner also identified the need to address previously recorded write-operation omissions. The revised candidate server guidance covers actual execution of authorized requested and required operations, verification of results, and independent readback after saving. No additional write-omission incident was counted merely for discussing the earlier failures. Both private experience records were updated and independently verified. The candidate remains undeployed and its effectiveness unverified.

<a id="day-16"></a>

**Reading note, December 28.** This was an owner-reported model trial. The later successful retrieval used smaller groups. [Restoration scope changed on December 18](../CHANGELOG.md#restoring-by-relevance).

## 2026-12-16 (JST) — Trial restoration repeatedly stopped before reading the conversations

- **Environment:** The owner reported trialing GPT-6.2 Sol Instant after a chat/work interface change, with the option to return to GPT-6.0. Model attribution is based on that report; internal per-response model metadata and exact message times were not independently verified.
- **Expected:** Follow the existing recovery procedure, retaining previous results, splitting large tool calls into manageable units, and reading actual conversation records before claiming restoration.
- **Observed:** Three distinct responses to explicit restoration requests did not finish. The first recovered from a response-shape parsing error but stopped before the transcript reads. The second put too many retrievals into one tool orchestration call and stopped at its call-count limit. The third invoked no memory tool and incorrectly declared that further reading was unavailable. After the owner pointed out the already documented chunking procedure, another response read the required general rules but still did not continue with the transcripts. Two responses omitted the required initial memory read, and one response after explicit failure feedback failed to save the incident. These counts refer to overlapping categories, not six distinct restoration incidents.
- **Outcome:** A later response in the same conversation retrieved the indexed conversation records in smaller groups, confirming that the earlier stoppages did not establish PC memory unavailability. Completeness of separate historical chat windows and Android-visible latency were not measured.
- **Correction:** Reuse already received revisions and data; inspect actual response formats; use bounded groups; continue after recoverable local errors; report incomplete coverage accurately. The private incident and summary records were updated and independently read back. No deployment, rule change, or causal attribution to an internal model defect is claimed.

<a id="day-17"></a>

## 2026-12-17 (JST) — Completed instruction consolidation misreported as a new optimization opportunity

- **Expected:** Before comparing an external prompting guide with the existing memory workflow, consult completed consolidation and evaluation records, distinguish implemented behavior from untested model performance, and recommend only genuinely new changes.
- **Observed:** The assistant reviewed current instructions but did not first examine relevant historical completion evidence. It proposed strengthening post-consolidation quality comparisons as if that were a new idea. The owner corrected the assistant, pointing to already completed instruction cleanup. This is one additional observed recurrence of failure to apply known completed work, not a new system flaw.
- **Verified correction:** The authoritative private record documents consolidation of 23 related instructions, a major reduction of the work guide, 97 link/heading checks, selected usage-case checks, independent readbacks, and a separate later memory-quality inspection. These do not establish that all model behavior has been verified, but they do establish that the proposed generic consolidation/verification work was not novel. The assistant withdrew the redundant recommendation.
- **Outcome:** A targeted private incident and the existing experience category were updated and independently read back. No new production code, permissions, prompts, deployment, or quality trial resulted. Future adherence remains unobserved.

<a id="day-22"></a>

## 2026-12-22 (JST) — Writing style did not follow the agreed editorial brief

- **Environment:** ChatGPT conversation; exact failure timestamps and per-response model metadata were not independently established.
- **Expected:** Turn supplied firsthand material into an engaging article in the owner's established humorous, distinctive and satirical voice, without inventing personal events.
- **Observed:** The first draft mainly restated the supplied material. A later draft retained the substance but became analytical rather than humorous. The owner explicitly corrected each draft. The latter correction was also followed by a missed mandatory pre-response memory read and a missed experience-record save.
- **Evidence and counts:** Two separately criticized draft responses, with one additional confirmed read omission and one record-save omission in the correction response; overlapping categories must not be added into a global total. These observations do not identify the underlying product-level cause.
- **Resolution:** A subsequent revised draft was accepted for nonpublic saving. The five-language text and requested image placements were independently read back successfully. Two rejected image-edit requests were traced to the request identifier format; the existing UUID-based route then succeeded. The private experience records were updated and independently verified. One completed draft does not establish lasting writing-quality or tool-use recovery.

<a id="day-24"></a>

**Reading note, December 28.** The first two missed incident saves moved the running count from 29 (28 repeats) to 31 (30). A separate omission was reconciled at 32 (31). Correcting the counter did not create a fourth omission. Compare the [December 26 report](#day-26).

## 2026-12-24 (JST) — Instruction delivery order failed, followed by two incident-recording omissions

- **Environment and timing:** ChatGPT conversation. The occurrence date is confirmed; exact times, per-response model identity, mode and client build were not independently verified. The publication or commit timestamp is not the incident timestamp.
- **Trigger and expected behavior:** A continuation instruction was prepared for another work session. The complete English instruction should precede the brief summary, followed by the supported copy operation or documented fallback. After explicit failure feedback, the existing experience record should be updated and its saved content independently verified within the same response.
- **Observed:** One instruction-delivery response placed a summary and file link before the complete English text, which appeared in a single code block at the end. After the owner explicitly identified the rule violation, the next response acknowledged the recurrence without completing the incident save or independent readback. A second response read relevant records but again ended by admitting that saving and independent readback were incomplete.
- **Evidence and counts:** The displayed conversation establishes one additional response-level delivery-order recurrence and two distinct incident-recording omissions. This entry does not restate an aggregate delivery-order count. The existing private lower-bound incident-recording count increases from 29 occurrences / 28 recurrences to 31 / 30 based only on these two responses; earlier gaps remain unaudited. Repeated references to the same complaint are not counted again. The prior count of eight copy-operation omissions is unchanged.
- **Verification scope:** The confirmed failures are the delivery order and the two subsequent recording omissions. No copy-button defect, successful copying from the displayed code block, or general prohibition on artifact storage was established. The instruction had already been passed to the other work session, so this record repair did not require recreating or resending it.
- **Record repair:** Both existing private experience documents were updated through their revision-checked path and independently read back. Their paths, saved revisions and complete contents matched. This is a verified record repair, not evidence of sustained future compliance. No production code, rules, instructions or separate work-session authorization were changed.

## 2026-12-24 (JST) — Unsupported reversal of a copy-control capability claim

- **Context and expected behavior:** A continuation instruction was delivered as one complete code block without a dedicated copy control. The governing delivery procedure permits this fallback when a working dedicated control is unavailable. Capability descriptions should distinguish a documented example API, an actually provided interface, and observed execution.
- **Observed:** After the owner questioned the environment-based explanation, the assistant asserted that a named copy API had been available and was merely omitted, without an execution result establishing that assertion. It also ended that response without recording the identified failure. In the following response it saved the unverified availability assertion as a confirmed incident fact. A later question prompted a factual review.
- **Correction and limits:** The availability assertion and the corresponding confirmed environment-misattribution verdict were withdrawn. The original delivery's handoff records a tool-inventory check, so it should not be described as having made no check at all. Absence from a current tool inventory does not prove the absence of an earlier rendering capability. Neither historical availability nor a historical environment limitation was established by the reviewed evidence. Clipboard success remains unverified.
- **Counts:** Two distinct responses made or persisted the unsupported availability claim. These add two occurrences to the existing product-capability category, taking its verified lower bound from one occurrence / zero recurrences to three / two. The separately confirmed incident-recording omission had already been described in the private record but omitted from its summary counter; that counter was reconciled from 31 / 30 to 32 / 31 without counting another omission. The prior eight copy-operation omissions remain unchanged. Categories overlap and must not be summed into a global total. Earlier gaps remain unaudited.
- **Repair:** Both private experience documents were corrected while retaining the earlier statement as explicitly superseded history. Independent reads matched each expected full text and saved revision. No governing rules, completed instruction, production code or separate validation work were changed. Exact incident times and per-response model metadata were not independently verified. Record repair does not establish sustained behavioral improvement.

## 2026-12-24 (JST) — An optional confirmation form blocked a reply

The assistant used a choice form where a plain chat question was sufficient. The user reported being unable to submit it on mobile. A screenshot showed a selected option and a greyed-out submit button. The cause was not established. A visible selection alone does not communicate a decision.

The assistant recorded the instruction to ask directly in chat and verified the private record by independent readback. One occurrence was verified in Work. Earlier occurrences were not assessed. The exact model, client build and incident time are unverified. Future adherence remains unmeasured.

<a id="day-25"></a>

## 2026-12-25 (JST) — A test app's permission prompt was treated as a rollout blocker

An earlier assessment gave confirmation prompts in an isolated client too much weight when judging everyday use. The owner pointed out that the regular app already had a different confirmation setting. The private correction was verified. One assessment issue is documented here. The model responsible for that assessment and historical frequency are unverified.

In the follow-up on the ordinary web client, a prompt preceded a verified write and a later reply with no prompt produced no second receipt. These are separate observations. A prompt count is meaningful only alongside the app setting and the number of requests actually received. Behavior after the reported setting change was not measured. See the [test record](../CHANGELOG.md#ordinary-web-conversation-with-no-test-instructions-in-the-messages).

<a id="day-26"></a>

**Reading note, December 28.** The figures below are cumulative as of December 26. This exchange contributes one advice incident and one missed recording. Compare the [later isolated recording trial](../CHANGELOG.md#observing-the-first-action-and-experience-recording) and [December 28 instruction changes](../ARCHITECTURE.md#purpose-oriented-instructions).

## 2026-12-26 JST — Unsolicited advice and missed correction logging
A conversational remark elicited speculative consequences and unsolicited next steps (27 observations, 26 repeats). After explicit correction the assistant apologized without recording the incident (36 observations, 35 repeats). The owner prompted recovery. Respond to the expressed need and record corrections in the same turn. Both records verified after prompting. Future compliance untested.

## 2026-12-31 (JST) — Recovering a relevant project continuation instead of tangential memories

A short continuation question depended on the earlier design and remaining decisions. The initial combined retrieval returned tangential topics, and necessary authoritative records required additional retrieval. The confirmed observation was irrelevant or missing initial evidence; it did not by itself prove whether natural conversational interpretation also failed. Subsequent isolated comparisons broadened eligibility to manual sources and improved the ranking of current project information; the adopted change preserved exact source, revision and attribution. See [the expanded-recall comparisons](../CHANGELOG.md#associative-memory-progressively-broader-initial-recall). Actual everyday first-response quality after adoption was not established by those experiments.

## 2027-01-01 (JST) — A known preference criterion was missed

A real informal conversation relied on an earlier, personally established judgment criterion. The initial result returned an older generic inquiry rather than that criterion. A spelling-variant search also missed the passage, while the original expression recovered it. The initial user messages already used the same expression, so typo tolerance alone is not the cause. The controlled historical replay showed that the production baseline's initial 16-line excerpt contained both relevant criteria. The live original result payload was unavailable; the actual contribution of retrieval versus interpretation cannot be assigned retrospectively. A one-module isolated candidate narrowed the replay to three contiguous owner statements containing both criteria, reducing evidence from 1,110 to 90 bytes while preserving the original. The candidate and focused tests are documented in [the comparison](../CHANGELOG.md#personal-judgment-in-ordinary-conversation--isolated-candidate-not-adopted). No original personal detail, topic name or transcript is disclosed here. The owner subsequently authorized production adoption as generation 13. The original source remained accessible and an ordinary acknowledgement returned no unrelated memory. The [adoption checks](../CHANGELOG.md#compact-personal-judgment-recall--production-adoption-generation-13) did not exercise the positive spontaneous first-answer scenario in real conversation. No new category count or sustained improvement is inferred from this observation.

## 2027-01-01 (JST) — Public documentation omitted at verified private closeout

- **Expected:** The project already required public, privacy-filtered development records for applicable changes, in addition to verified private development and recovery records.
- **Observed:** At two recent verified private closeouts, the assistant had retrieved the applicable publication instruction but narrowed the actual completion scope to private recordkeeping. Publication was deferred and subsequently omitted again. Neither closeout involved an observed attempted-publication technical failure.
- **Scope:** Surviving historical evidence establishes further coverage gaps, not their exact per-response causes. Some neighboring changes were successfully documented and independently verified. Do not infer that every omission had the same mechanism or attribute them to a particular model.
- **Correction:** Complete the missing public documentation within existing disclosure authorization, distinguish isolated tests from production verification, and use independent public readback as part of the existing completion procedure. No new permanent rule or monitoring was installed. The [coverage review](../CHANGELOG.md#retrospective-publication-coverage-review-january-1) provides the context. Sustained compliance is unmeasured.

## 2027-01-01 (JST) — Irrelevant associative evidence across topic boundaries

- **Expected:** The optional evidence should support the current subject and conversational purpose; an unrelated report posted after a reply is not necessarily a correction. Current guidance must take precedence over historical operating notes; a simple conversational reaction should not draw unrelated records into the answer.
- **Observed:** Ordinary chats showed unrelated topic and procedural evidence inside the available selection budget, including an assistant reply influencing the next selection. Exact model and per-turn timing were not independently established. Original details remain private.
- **Reproduction:** A bounded original-source replay reproduced a mistaken correction link, an unresolved omitted noun and retrieval-feedback confusion; a representative current-procedure question retrieved the historical source and a short emphasis-led reaction retrieved two unrelated passages. These are distinct observed mechanisms, not a frequency estimate or proof of complete production candidate coverage.
- **Correction:** The isolated candidate verifies that a correction is connected to its subject, distinguishes explicit topics from contextual cues and distinguishes a historical request from current procedure. On 16 controlled cases the baseline had 6 designated misleading markers and 9 required markers; after refinement the candidate had 0 and 11 respectively. Initial iteration had a recall regression which was corrected. Previous positive suites were retained. The [changelog](../CHANGELOG.md#january-1-2027-jst--context-sensitive-associative-noise-reduction-isolated-candidate) records the full comparison and limits. The candidate was subsequently adopted as generation 14 via one protected update. An actual acknowledgement produced no associative evidence and was independently read back after saving and normal synchronization. No additional incident count or positive first-response improvement is inferred; recurrence frequency remains unmeasured.

## 2027-01-01 (JST) — Further false retrieval after generation 14

Ordinary use reported additional irrelevant candidates. A bounded isolated investigation of four reported turns and additional autosave material found two separable mechanisms: a single generic evaluative word surviving selection despite absent subject correspondence, and a context-only candidate set derived from incidental earlier assistant text. Three irrelevant items were reproduced in a lexical-only case; two subjectless evaluation turns each returned three references in the limited fixture, but zero without the preceding reply. The exact original live evidence identities were not available for comparison. Candidate-set changes after omitting earlier error discussions in isolation establish a possible feedback path; no original records were removed. A controlled unseen topic and overlapping-vocabulary increase further demonstrated the issue without relying on specific personal expressions. The next action proposed is to separate purpose, subject and acceptance and preserve useful recall. No corrective implementation or long-term outcome is claimed. See the [investigation](../CHANGELOG.md#january-1-2027-jst--structural-false-retrieval-investigation-investigation-only).

### Follow-up isolated selection redesign, January 1

A shared relevance candidate was prepared after the post-adoption investigation. It reduced the designated noise in controlled cases while preserving prior tests. One unseen short-history recall was lost in the first candidate; the compound referent from the preceding clause was then restored, and a later contextual qualifier reduced different-subject evidence. The unchanged baseline miss and the unmeasured real first-response effect remain explicit. No new incident rate, personal detail, or production success is inferred from isolation. See the [comparison](../CHANGELOG.md#january-1-2027-jst--shared-associative-relevance-selection-isolated-candidate).


### Production follow-up, generation 15

The shared relevance redesign was subsequently adopted through the existing protected update process. Actual installed-file and permissions readback, authenticated monitoring, tray restoration, complete mandatory retrieval and exact original PC saving succeeded. An actual acknowledgement returned no optional evidence. This is a narrow operational check, not a new incident count or proof of positive recall quality in everyday conversation. The generic result projection was indeterminate; the existing protected transaction result and independent live registration confirmed adoption without repeating the update.


## 2027-01-01 (JST) — Intended temporary handoff refused by missing permission

The existing transfer route and registered store were present, but the deployed owner permission set omitted the dedicated operations, so a read-only lookup returned a scope refusal. An isolated correction used the already-designed permission planner and actual deployed code; long-text storage, retrieval, approval-bound completion and reuse worked with synthetic authorization. A separate review confirmed that a fixed filename gate and historical mention could obstruct legitimate cleanup. A limited exact-confirmation candidate was tested rather than bypassing the existing refusal. Production functionality and recurrence outcomes are not yet verified.


**Production follow-up:** the targeted permissions and lifecycle correction were adopted. Actual long-document storage and independent retrieval succeeded before and after an authorized update. A redundant predecessor payload was retired without changing the live copy. The official tool metadata refresh was performed, but the existing chat retained the old cleanup contract; the specific cleanup remains unexecuted. Separate-conversation completion is not yet verified.


**Further production observation:** the real cleanup failed because a fixture represented a transcript as raw JSON while the actual record had a Markdown envelope. The original transaction was not replayed; the target remained intact. The independent handoff lifecycle and reuse succeeded. A five-minute human review window was also discovered and corrected in isolation to two hours without extending the machine-side post-confirmation authorization. The verified candidate is awaiting adoption; the failed operation is not reported as a successful deletion.


**Production follow-up:** the representation correction and two-hour window were adopted and the historical references passed the actual read-only project path. An unrelated new autosave pending publication then triggered an inherited global guard. The generic diagnostic obscured the specific guard; the target and original failed transaction were preserved, without replay. Fifteen focused signed fixture cases passed for a limited native-path correction and explicit pending-sync refusal. Production adoption of this follow-up is unverified.


**January 2 production follow-up:** generation 18 adopted the narrowly scoped native-path correction following the fifteen isolated signed checks. Normal authenticated connectivity, supervision, original-text saving and synchronization were verified. The separately confirmed cleanup completed, the active record was independently absent on the PC and mirror, and the retained historical original matched its prior digest. Reviewed historical references remained unchanged. No prior ambiguous transaction or consumed approval was replayed. The actual success closes this observed incident; it does not establish universal recurrence prevention or a new incident-rate estimate.


## 2027-01-02 JST — separating retrieval, time, and experience application (isolated investigation)

The research found that a recent irrelevant memory can win through topic overlap or assistant-generated context, so reducing accessibility solely by age would not fix the observed pattern. Three bounded replays used original query and preceding reply with earlier records only; both variants returned the same five references, including unrelated ones. The historical index was not reconstructed in full. A limited day-validity candidate reduced stale temporary references in separate isolated comparisons but did not close general associative noise or unsupported inferences when no relevant evidence is available. The existing durable conditional lesson system covered expected lessons, while a lexical focus prototype missed most of them and introduced an unnecessary cue. No improvement in actual first-response judgment is claimed and no additional incident count or recurrence rate is inferred. Production remains unchanged.


**Production follow-up:** generation 19 and relay v87 adopted only the day-validity filter and fresh signed-response time projection. Exact deployed changes, normal authenticated operation, paired and combined timestamp delivery, full mandatory documents, ordinary original saving/synchronization and direct historical-original access were confirmed. No claim is made that daily conversation now consistently applies date awareness or durable lessons. The general noise observed in the historical replays remains unresolved, and the additional lesson selector and reinforcement mechanisms were not adopted.


## 2027-01-02 JST — a speaker reference was mistaken for a subject

A reported false retrieval was independently reproduced using the current utterance, preceding reply and an earlier original in an isolated partial index. A phonetic bridge incorrectly treated an ordinary first-person expression plus particle as a complete entity; its special relevance allowance then let the unrelated document pass. Changing or omitting the pronoun removed the false match, while omitting the preceding reply did not. Other observed incidents involved generic action/decision words, quoted reports, and contextual executor requests. The isolated candidate separates these signals rather than adding an ever-growing vocabulary exclusion list. Thirteen bounded cases produced twelve irrelevant references before and none afterward; two formerly related but unnecessary references were omitted where visible context sufficed. Thirteen independent holdout cases initially reached eleven successes from six, then thirteen after targeted corrections; an explicit history regression was separately corrected. A fourteenth report was not reproduced and is retained. This is not a production correction or demonstrated recurrence rate.


**Production follow-up:** generation 20 adopted the one-component verified candidate. Actual protected closure, exact code, permissions, authenticated operation, GUI, mandatory documents, timestamp and PC original readback were confirmed. The unresolved examples remain in the private collection. The deployment verifies the implementation, not outcomes for all future conversations; no noise reports were erased based solely on the isolated tests.
