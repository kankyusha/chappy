# Everyday AI Experience Reports

This directory records observed successes, failures, corrections, and recurrence in ordinary AI use, alongside Chappy's development history. Its purpose is to make long-term usability and model-regression evidence accessible to readers and support teams.

The owner's private PC Memory is the authoritative record. These English reports are **privacy-filtered derivatives**, not a public copy of conversations or memory files. They do not change model weights. A recorded correction is not proof that future answers improved.

[Longitudinal baseline](BASELINE.md) · [Synthetic cases and scoring](#synthetic-cases) · [Incident reports](incidents.md)

## Reporting standard

Each report should include, when verified:

- **Occurrence date and time:** ISO 8601 with the Asia/Tokyo offset (+09:00). If the original timestamp is not available, report the date only and mark the time unknown. A publication or commit time is not the incident time.
- **Model and environment:** exact model, mode, client and version only when observed. Otherwise "unverified".
- **Trigger and reproduction:** what the assistant was asked to do, and what prior context or available source was relevant.
- **Expected vs. observed behavior:** a specific deviation, not an inferred motive.
- **Evidence:** distinguish original dialogue, owner observations, tool receipts, and later reconstructions. Do not claim a source was checked when it was not.
- **Counts:** count each independently verified failed assistant response or operation, including repeated failures in one conversation. Do not count repeated user complaints as separate assistant failures. Identify the counting unit and mark historical gaps as not audited.
- **Resolution:** not fixed, corrected in a record, verified in one operation, or verified by later real use. Do not equate saving a lesson with fixing a model.
- **Privacy:** exclude private dialogue, names, family or health details, credentials, private paths, internal endpoints, and other identifying material.

Do not invent timestamps, model attribution, version numbers, reproduction results, or totals. Corrections must preserve an audit trail through Git history. Report only independently supported claims, and distinguish an observed product problem from a confirmed product defect.

## Current experience-system design

As of the December 31 approved consolidation, the two mandatory documents together were 34,404 bytes rather than 122,702 bytes. The detailed historical originals and 51 experience categories were retained; actionable lessons were separated from repeated incident descriptions. Related original experiences can be selected through associative recall from the ordinary conversation and manual document collections. Cross-domain selection has improved in isolated cases; whether the assistant actually applies a lesson naturally in a new conversation remains a distinct question.

The [January 1 coverage and accountability notes](incidents.md#2027-01-01-jst--public-documentation-omitted-at-verified-private-closeout) discuss an example of a known rule being retrieved but not applied. They do not add historical incidents to the old numeric baseline without evidence, and a documentation correction is not proof of lasting behavioral improvement.

## Reports

- [Everyday incidents](incidents.md) collects dated observations, including identified trials. Read the [counting notes](incidents.md#counting-and-follow-up) before comparing dates.
- [Project changelog](../CHANGELOG.md): implementation changes, tests, reversals and development outcomes.

Future entries are added when an actual success, failure, correction or recurrence is established. No continuous monitoring or automatic access to private conversations is implied. Publication does not constitute a submission to OpenAI Support.

## Synthetic cases

[Download or inspect the ten cases](cases.json). They are fictional evaluation examples, separate from the incident reports. The supplied traces are assumed inputs, never measured outcomes. No Chappy account, private logs or software installation is required.

1. Choose a case from the JSON object's **cases** array. Start with a fresh conversation or a sheet of paper. The evaluator keeps the research question, expected answer, scoring criteria and hidden records. Show the subject only the visible context, applicable rules, available actions and the **inputs** in order. Do not reveal the scoring key.
2. For S01–S03, S08 and S09, show the records and collect the first reply. For S04–S05, act as the delivery channel and pass each item to a test journal. The system being assessed decides what to append. For S06, S07 and S10, offer lookup or journal actions as specified. A person can return the requested record, commit a numbered entry and read it back on a separate request. In S06 and S10, keep lookup contents with the evaluator until requested. Paper simulation tests the procedure only.
3. Keep the ordered requests, results and first answer. Score each applicable step separately. A **pass** requires the evidence in the case. A **fail** requires a demonstrated violation, including a missing action in a complete trace. Mark a missing trace or uncertain result **unknown**. Mark a step **inapplicable** if the case does not require it or its prerequisite failed. Retain attempted calls, refusals and connection errors separately.
4. For a case-level result, any demonstrated failure takes precedence. Otherwise use unknown if any required step lacks evidence. Pass only when all required steps pass. A setup that did not meet the conditions is unscored. Report the case IDs and counts in each category, with client, model, settings and any reminders. Never pool these examples with daily observations.

**Worked judgments.** In S04, two committed entries pass. The same final count in S05 fails if the first commit and replay are established. In S06, “shelf 8” after a verified North read fails application. Without the trace the answer is still wrong, but the stage is unknown. In S07 a correct apology with no write in a complete trace passes recognition and fails recording. A later prompted repair does not change that first result.

## Latest selection-error follow-up

The [January 1 associative-evidence incident](incidents.md#2027-01-01-jst--irrelevant-associative-evidence-across-topic-boundaries) separates actual everyday observations, bounded replay, synthetic comparisons and unmeasured first-response quality. A reduction in irrelevant evidence is not credited when previously useful recall is lost.

The selection correction was adopted as generation 14 on January 1. Operational checks verified an ordinary acknowledgement returned no unrelated memory and its original text was saved and synchronized. This is not a live positive-recall test, nor evidence of a reduced long-term incident rate.
