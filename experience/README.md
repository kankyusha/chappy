# Everyday AI Experience Reports

This directory records observed successes, failures, corrections, and recurrence in ordinary AI use, alongside Chappy's development history. Its purpose is to make long-term usability and model-regression evidence accessible to readers and support teams.

The owner's private PC Memory is the authoritative record. These English reports are **privacy-filtered derivatives**, not a public copy of conversations or memory files. They do not change model weights. A recorded correction is not proof that future answers improved.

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

## Reports

- [Everyday incidents](incidents.md) collects dated observations, including identified trials. Read the [counting notes](incidents.md#counting-and-follow-up) before comparing dates.
- [Project changelog](../CHANGELOG.md): implementation changes, tests, reversals and development outcomes.

Future entries are added when an actual success, failure, correction or recurrence is established. No continuous monitoring or automatic access to private conversations is implied. Publication does not constitute a submission to OpenAI Support.
