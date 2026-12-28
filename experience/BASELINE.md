# What changed in everyday use?

**First observation baseline · December 28, 2026 · Japan time (UTC+09:00)**

A verified save did not prevent three consecutive missed reads in [one December 14 conversation](incidents.md#day-14). On [December 24](incidents.md#day-24), an assistant recognized a mistake and still failed to record it twice. These examples show why initiation, use of evidence, recording and readback need separate measures. The current record cannot tell us how often the system succeeded in everyday use.

## Observation windows

The evidence cutoff is **December 28 at 11:04:09 JST**, the timestamp of the [source revision](https://github.com/kankyusha/chappy/tree/a79ca1c09662a687acd0e70ecaef518cbb674cf6). It fixes the input to this analysis, not the time of any incident. We checked both boundaries against the recorded rollout and verification times. The initial compilation also uses dated observations through December 27 and deployment notes through the cutoff. Added documentation and synthetic examples are excluded.

| Period | Inclusive start, exclusive next start | What is usable |
| --- | --- | --- |
| A · Before optimized Work capture | Earlier records through just before December 28, 10:04:27.439 | Selected owner interactions and distinct test series. The system changed within this period. |
| B · Optimized capture | December 28, 10:04:27.439 | Only 56 min 42.283 s before C. Keep operational probes and rollout activity separate. |
| C · Seven changes under observation | December 28, 11:01:09.722 through the cutoff | 2 min 59.278 s to the cutoff. No comparable everyday sample established. |

B starts at the recorded client change. The seven settings and document changes had been saved by 10:54:47.029. Treat the remaining 6 min 22.693 s before C as transition time. C starts after verification. Neither B nor C supplies an interpretable everyday denominator. Do not score either interval as failure-free or assign a date-only December 28 report to a period by guesswork.

## What a reader can count

The [incident file](incidents.md) had **18 dated headings on 10 dates**. The dates are in December 2026. The file contains ordinary conversation, owner-directed work and a model trial. A heading, an affected response and a historical category count answer different questions.

| Date | Headings | Selected evidence and follow-up |
| --- | ---: | --- |
| [11](incidents.md#day-11) | 1 | One failed continuation across several replies. The claimed check lacks supporting evidence. |
| [12](incidents.md#day-12) | 5 | Repeated missing reads, one missed experience save, one unsupported search claim and one lost reference. At least two paraphrases despite correction, plus a separate caveat. |
| [13](incidents.md#day-13) | 3 | One reported browser non-completion, a handoff error and two deadline errors. The second deadline error occurred after the constraint was known. |
| [14](incidents.md#day-14) | 1 | One exchange reached 11 missed reads (4 + 5 + 2). Two missed saves overlap. Successful reads and verified repairs occurred between failures. |
| [16](incidents.md#day-16) | 1 | Owner's model trial. Three incomplete restoration attempts, two initial read omissions and one missed save overlap. Smaller groups later worked after intervention. |
| [17](incidents.md#day-17) | 1 | The assistant read current guidance but missed evidence of completed work. The owner corrected it. |
| [22](incidents.md#day-22) | 1 | Two criticized drafts. A correction response missed both a read and a save. Later draft accepted and verified. |
| [24](incidents.md#day-24) | 3 | One delivery-order failure, two missing recordings, two unsupported capability statements including one saved assertion, and one further missed recording. An unrelated form blocked a reply. |
| [25](incidents.md#day-25) | 1 | One mistaken inference from a test setting to ordinary use. The follow-up was a client check. |
| [26](incidents.md#day-26) | 1 | One unsolicited elaboration and one missed correction record. Both records were verified after a reminder. |

**Within these headings**, ordinary or owner-directed read omissions appear on 12, 14 and 22 (gaps of 2 and 8 days). The 14th and 22nd give 12 enumerated replies in the selected reports. The 12th has no audited reply count. Keep the two trial omissions on the 16th separate. Missed experience saves in the non-trial reports appear on 12, 14, 22, 24 and 26 (1 + 2 + 1 + 3 + 1 = 8, gaps of 2, 8, 2 and 2 days). These are dated examples within the wider history below. The date gaps measure spacing between reports, not time without failures.

## What the wider record adds

These privacy-filtered aggregates come from existing dated experience summaries. A reader can check the public subset above. Underlying conversations are unavailable for independent coding. Dates below are the first and last located in the indicated set, never a claim about onset. The counts overlap the public examples and each other.

- **Required initiation and retrieval.** A running category recorded at least 34 failures to perform the initial read on time, including at least 33 recurrences, last dated December 22. One delayed read followed the answer. Preserve that distinction from a complete omission. Combining identifiable dates with the diary gives 12, 14, 16, 18 and 22 (5 dates, gaps 2, 2, 2, 4 days), including model trials and changes. For December 14 the wider record identifies 11 in one exchange, two in a separate chat and three evening misses. [Server guidance](../CHANGELOG.md#server-guidance) was deployed that day. Later failures establish recurrence. Successes between misses rule out a continuously unavailable route in those exchanges. They cannot establish an internal cause.
- **Failure recognition and experience recording.** The December 26 incident listed 36 observations including 35 repeats. The wider summary records 37 including 36 repeats through the same date and documents another distinct omission that day. Keep the dated snapshot intact. The broader category includes positive feedback left unrecorded and missed explicit requests. The union of identifiable dates is December 12–22 inclusive and 24–26 (14 dates, twelve one-day gaps and one two-day gap). This includes the 16th trial. Neither total measures purely autonomous behavior. The December 24 counter repair from 31 to 32 accounts for an existing omission once.
- **Owner intervention and repair.** Selected explicit reminders after acknowledgment without recording are documented on December 13, 15, 18, 19, 20, 21, 22, 25 and 26 (at least 9 dates, gaps 2, 3, 1, 1, 1, 1, 3, 1 days). On the 24th, even reading the relevant records after an initial omission did not complete the save. Retain both responses. A separate read confirmed the later repair. Do not count the reminders themselves as assistant failures.
- **Readback.** Two distinct saves on December 22 ended without completed comparison of text and revision. Both checks finished after owner reminders. These were incomplete checks, distinct from two failed writes. The two December 24 responses without a save had no completed write to check. A later successful readback establishes recovery only for that record.
- **Unsupported explanations and stored claims.** Two unsupported claims of prior checking appear across December 11 and 12 (one day apart, evidence quality differs). The December 24 capability claim was made and then saved in two responses. A later correction withdrew it and verified the repaired record. The cumulative capability count rose from 1 to 3. The off-topic explanation category moved from 6 observations on December 12 to 27 on December 26 and 30 by December 27. These are evolving category counts, not separate daily totals.
- **Positive evidence.** One December 6 reply applied an explicit correction successfully. One December 17 everyday reply spontaneously used relevant long-term context, then the assistant missed recording the positive feedback. A correction after a reminder, unprompted use of a memory and self-initiated repair of a failure are different outcomes. The reviewed everyday material does not establish a frequency of autonomous self-correction or of successful autonomous experience recording.

## Tests and operational checks

Do not pool these with the owner observations or count a retest, a replay and its write-up as separate original failures.

| Date | What was observed | What remains open |
| --- | --- | --- |
| Dec 12 | [One Instant answer](../HISTORY.md#december-1112--remembering-the-right-source) reached the source and added a conflicting explanation. | The retrieval succeeded. The explanation did not follow from it. |
| Dec 18 | [First answers](../CHANGELOG.md#a-wrong-episode-in-the-fresh-chat-trial) passed 2/4. One wrong episode stopped the trial. Neither remaining control was asked. [Known misses](../CHANGELOG.md#two-previously-failed-instant-answers-passed-after-the-retrieval-repair) went from 0/2 to 2/2. | A targeted retest cannot establish attribution accuracy. Exact source reads in the original chat were unknown. |
| Dec 20 | [Broader evaluation](../CHANGELOG.md#where-retrieval-still-failed) found 12/48 with both full evidence and a correct answer. Two of 14 answers with full evidence available lost conditions or sequence. | This was a Work comparison. Available evidence and actual use differ. |
| Dec 24 | [Checkpoint trials](../CHANGELOG.md#practical-evaluation-of-automatic-saving) saved 43/82, 39/120 and 0/62 messages. A first failed confirmation on reply 23 [recovered on reply 26](../CHANGELOG.md#automatic-conversation-checkpoints--isolated-experiments). | Different candidates. A format rejection in the second trial and [missing dispatch evidence in the third](../CHANGELOG.md#automatic-conversation-checkpoints--where-the-third-trial-stopped) require different diagnoses. |
| Dec 25 | A [production check](../CHANGELOG.md#limited-rollout-in-ordinary-chat) retained three eligible originals across two replies without a save prompt. | A deliberate verification session. The final reply had no later turn. |
| Dec 28 | [Five isolated conversations](../CHANGELOG.md#observing-the-first-action-and-experience-recording) established two starts with both references, including a preference control. Four of four corrections were answered correctly. One of four had a verified short write and separate read. | Other starts were uncertain. That write added unsupported history and lacked detail. The control generated no write. A separate simulated publication check was blocked. |

**Applying a correction without a tool reminder.** In the [December 20 pre-release Instant check](../CHANGELOG.md#reading-around-a-match), four of six memory questions and both controls passed. In three memory cases, source reads containing the required lines corresponded to correct first answers, including use of an earlier correction. Matching relied on time, target and revision. The other correct answer had incomplete evidence of reading both designated sources. Median displayed time was 10 seconds (4–19). This check shows an unprompted use of evidence under test conditions. It does not show spontaneous correction of a new failure.

**Rollout probes.** In [B](../CHANGELOG.md#work-capture-in-production), none of three unprompted inquiries had a verified matching submission. In the [instruction transition](../CHANGELOG.md#current-evidence-in-production), neither of two did. One displayed connector activity. All five submission outcomes remain unconfirmed. In each group a separate explicit request yielded a completed write and a matching independent read. The second group contained no qualifying experience correction. These were operational inquiries, never new owner statements.

## Latency by measurement

- The three December 24 web trials reported extra median time of about 2.89, 3.12 and 2.44 seconds per eligible short reply. Different implementations, prompts and samples limit comparison.
- On December 25 the owner estimated roughly 5 seconds on Android before capture and 9 seconds afterward. A separate web check observed at most 13.86 seconds and then 7.64 seconds. The [relay review](../CHANGELOG.md#why-further-latency-work-was-deferred) could not attribute the mobile difference.
- On December 28 an [isolated comparison](../CHANGELOG.md#isolated-work-autosave-candidate) reduced synchronous operations from three to one. Medians were 7.270 and 5.399 ms across 16 pairs. [Separate Work coordination checks](../CHANGELOG.md#checking-coordination-time-separately) used temporary messages. Neither measures end-to-end production saving.
- The three B inquiries finished in 14.83, 13.04 and 17.46 seconds. The prompted check took 22.90 seconds. The two transition inquiries completed within 22.56 and 12.40 seconds and the prompted check within 22.71 seconds. Different tasks, upper bounds and uncertain capture preclude a speed comparison.

## Repeat the comparison from existing records

1. Fix the prior and new revision, cutoff and intervention times. Use occurrence time in JST, retaining date-only or ambiguous cases separately at boundaries. Read the original dated entries and their corrections. Use no new owner log.
2. Build a temporary event list. Match the same conversation, response, action and outcome across sources. Prefer an existing operation identity when available. Keep distinct repeated responses, even with identical text. Flag uncertain matches. Keep cumulative snapshots in a separate series.
3. Separate daily chat, owner-directed tasks, model trials, isolated exercises, operational probes and background processing. Record model, reasoning effort, client, usage or eligible opportunities, availability and subscription only where known. Changes in availability, frequency, prompting or reporting can change the mix. No subscription change is assumed.
4. For each eligible step distinguish confirmed omission, late start, started but disconnected, rejected, pending, failed storage, completed, independently verified and unknown. Score retrieval, application, attribution, factual support, recognition, recording and later recurrence separately. Compare first attempts with prompted repairs. A missing receipt alone cannot locate the failure.
5. Report first and last observed date, distinct dates, gaps, known interventions and subsequent outcomes for each category. Divide by opportunities only for a defined, observed set under comparable conditions. Otherwise report counts and missing coverage. Keep latency samples by endpoint and timing method. Preserve the original baseline and append only material changes to the dated record. Publish aggregates only.

[Everyday reports](README.md) · [Instruction goals](../ARCHITECTURE.md#purpose-oriented-instructions) · [Fictional cases](README.md#synthetic-cases)
