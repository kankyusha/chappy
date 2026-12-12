# Changelog

[Overview](README.md) · [History](HISTORY.md) · [Measurements](ARCHITECTURE.md#what-was-timed)

The continuing record includes **every change to the memory system, at every scale**. A wording adjustment, a failed trial and a rejected design each get an entry describing what changed or was tried, why, and what actually happened. A proposal records its disposition. A result that has not been measured stays unmeasured. Several entries can share a date or commit without losing their individual outcomes.

The entries through December 12, 2026 are a retrospective from surviving evidence. Their dates are Japan time. Different trials used different acceptance criteria. A routine personal memory save is private content. A change to the rule or mechanism for saving it belongs here. Details that would expose people or the private system are generalized while retaining the engineering decision and its outcome.

## December 12, 2026

| Change or experiment | Reason | Recorded result |
| --- | --- | --- |
| Checked existing environments for a replacement Windows service and reboot test. | The service needs a fixed drive that is available before sign-in and persists across a reboot. | The host reported only the disposable sandbox among the virtualization features checked. No suitable persistent Windows guest was identified in the available environments. No guest was started. Service startup and automatic recovery after reboot remain unverified. |
| Reproduced competition for the two extra read slots. | Ordinary conversations could be refused during Work. | In the previous relay, ten Work reads occupied all slots and the next ordinary read was busy. An operation type did not identify its caller. |
| Tried allocating read slots by authenticated client and carrying the decision in the existing signed request. | Preserve eight general slots and reserve two for ordinary chat without another authentication system. | Isolated tests with distinct clients completed two reads before eight held Work reads resumed. Two grants sharing a client identity also qualified. With no trusted assignment, ordinary reads could be refused at eight. The reservation stayed out of production. |
| Compared the relay and PC changes on a shared local connection. | Measure request and queue costs. | With local authorization storage and 12 samples per condition, mean time for two documents fell from 24.98 to 16.85 ms. With eight reads artificially held for 180 ms, the means were 242.73 and 239.36 ms. The distinct-client experiment reached 12.57 ms under that load. These figures exclude the external network. |
| Allowed a result query to wait for an active file operation. | A query made before completion could miss the result and sleep until its next poll. | Normal reads already replied directly. In one isolated run per version with a 100 ms hold, result retrieval went from 1,623 to 111 ms. Ownership, durable receipts and duplicate checks remained in place. Other polling delays remain unquantified. |
| Corrected an outdated build identity in the Windows updater. | The first isolated build failed its embedded manifest check. | The original verification request expired. The corrected package passed syntax, compilation, load and readback checks without relaxing validation. |
| Released the combined read option and the result recovery change. | Preserve both originals, individual reads and optional recall. | The installed Windows module and deployed relay matched the tested files. The PC returned both full texts, their revisions and a reference when given a relevant clue. A change during a paired read was rejected in isolation. |
| Updated the common instructions and the experience record's reading order. | Apply common rules first on both combined and older individual paths. | Independent reads matched both edits. A later revision with unchanged content was checked separately. An outdated development write stopped before execution. Consistent adoption by every client remains unverified. |
| Compared the two live retrieval paths and checked competing work. | Separate tool time from the owner's end-to-end observation. | Five comparisons averaged 4.186 s separately and 2.534 s together. A combined call took 30.821 s during a result query. A separate 22.954 s wait occurred before polling. The cause of the long waits and phone response time remain open. [Conditions and samples](ARCHITECTURE.md#what-was-timed). |
| Updated recovery sources and checked a fresh assembly. | Preserve the deployed change. | Fixed-revision copies matched the adopted files. The offline assembly produced 554 files in 24 stages. The changed file matched the running PC. Booting a replacement PC was outside this test. |
| Started the restored Windows components in a disposable guest with networking disconnected. | Recovery requires evidence that processes stay alive after startup. | In the first trial the supervisor and watchdog remained alive for about 51 seconds. The core produced no heartbeat. |
| Tested Windows service startup separately from interactive startup. | A drive visible to a signed-in user may be unavailable to a service. | Windows registered the service but could not find its executable at startup. Starting from the guest's local path kept all three processes alive with fresh heartbeats for about 51 seconds. |
| Tried a second virtual disk format in a fresh guest on the original computer. | The service needs a fixed drive at startup, and the first disk format was unavailable. | Windows reported that no provider supported the requested format. The trial ended before service startup. Reboot recovery and operation on an independent Windows system remain unverified. |
| Reviewed retained recovery-test deployments and exercised their hostname checks offline. | Reopening a shared preview could give older deployments their own URLs. | The archived program matched the test deployments. In local requests, enabled historical versions rejected the wrong hostname before device authentication and disabled versions rejected requests at entry. External routing remains untested. |
| Moved local Windows startup checks ahead of reopening the recovery test endpoint. | A shared setting can also expose URLs for earlier deployments. | A read-only review confirmed that the hosted Windows test configuration was present and the test URLs were closed. Production responded normally before and after the review. The test environment was not started, and independent recovery remains unverified. |
| Corrected one rule that still described a document as excluded from private backup. | The documented policy had fallen behind the verified backup behavior. | An independent read of the complete rule file matched the original with only the approved sentence replaced. |
| Traced the replacement-device connection failure to a test endpoint closed after an earlier trial. | The HTTP error left it unclear whether the request had reached Windows. | The endpoint returned HTTP 404 before device authentication. Its routing settings confirmed it had no active URL. Operation on an independent Windows device remains unverified. |
| Added one document to the existing private backup and verified recovery after deployment. | Its current text and retained history needed to survive loss of the original computer. | The live backup commit changed one file. Its bytes matched the PC original and the document read back from a fresh offline restore. The running Windows components matched the recovery sources after restart. Full replacement-device testing remains open. |
| Prepared an update to include one previously excluded document in the existing private backup. | A replacement computer needs its current contents, and older save receipts must keep their original meaning. | In an offline test, two successive edits produced a one-file Git change whose final contents matched on readback. A Windows Sandbox build passed compilation, loading and artifact readback. Verification against the live backup is pending. |
| Rehearsed recovery from a fixed backup into an empty workspace and repaired the offline importer. | The live classification index had outgrown the old importer's limit. | The previous importer stopped. The revised importer verified every source file against Git. A separate process read back the restored objects and native documents. An isolated note could be saved, found and read again, and a stale update was rejected. Rule activation still requires its normal procedure. |
| Added a repeatable check of the Windows source assembly against deployment evidence. | A saved archive alone did not establish that the deployed updates could be applied in sequence. | The source assembly and file readback passed. The check rejected a mismatched deployed file and an unhandled release receipt. The running relay source matched its recovery copy. A replacement Windows endpoint was unavailable, so service restart, device enrollment, end-to-end access and resumed backup on that endpoint remain unverified. |
| Opened the public English development record and enabled reader feedback. | The owner wanted other people to be able to examine the project. | All four published files matched the approved copies on independent readback. GitHub Issues was enabled. |
| Made an English changelog entry part of completing every memory-system change, including small revisions and unsuccessful work. | A record limited to major successes would lose the reasons for rejected ideas and small corrections. | The owner-approved completion rule was saved and independently read back. Production recovery checks retain priority. |
| Added feedback review to the existing weekly memory check. | Give the owner a way to hear about new suggestions and criticism without another service or scheduled job. | The weekly procedure was saved and verified. Its first baseline found zero issues and zero comments. The first scheduled run under the new rule is still pending. |
| Refined the weekly check to read updated issue comments separately from changes to their parent issues. | An edit to an earlier comment deserves review even when the parent issue looks unchanged. | The revised procedure was read back and the repository-wide comment lookup was exercised. With no comments at launch, a live edited-comment report remains untested. |
| Rebuilt the same fixed Windows candidate after an earlier interrupted build. | Separate a build problem from already completed retrieval tests. | Build, load and independent readback passed. The specific cause of the earlier interruption remained unresolved. |
| Installed the PC change and added three verified links to the cue table. | Route a short clue through an existing read. | The installed component and saved table were checked independently. The first live relay response still omitted candidates. |
| Added a relay fallback to the existing cue table. | A live response could lose its candidate field despite successful isolated selection. | Released after separate approval. Four Work cases returned the intended links in counts of 1, 1, 2 and 1. Unrelated input returned zero. |
| Refreshed the connection's tool description for fresh-chat acceptance. | A connection using an older description could miss the clue argument. | A new GPT-6 Instant conversation followed an ordinary reference to the relevant original. One added interpretation in its answer conflicted with the record. |
| Added a recovery phrasing to the cue table. | GPT-6.2 Instant initially reached a broad index. | A new conversation reached the December 4 source-rebuild decision. |
| Added an article-analysis phrasing to the cue table. | GPT-5.6 Instant also needed an additional lookup on its first attempt. | A new conversation reached the dated analysis and used its measurement. The general index can still appear at lower rank. |
| Checked ordinary and unrelated language after the wording changes. | Avoid retrieving old material whenever a subject is merely mentioned nearby. | Two unrelated Work wordings returned no references. A separate ordinary Instant arithmetic turn opened no historical source. |
| Reconciled the private rebuild record with the deployed software and subsequent cue changes. | A replacement must recover the accepted behavior and later wording corrections. | The deployment materials and updated manifest were independently checked at fixed revisions. |
| Adopted the human-memory design principle in the existing judgment rules. | Prioritize appropriate recall, applying experience and continuity across models. | The principle was saved and read back. Recovery remained the highest priority. |
| Investigated a delay before the first result query. | The paired request followed the experience read path. That path expected a signal absent from the production release. | Two combined reads during different development operations took 26.842 s and 20.647 s. The isolated test reproduced the queue dependency. The portion of the live delays attributable to it is unknown. |
| Used the existing reader for a full experience read when no write or receipt was pending. | A short read could wait through an unrelated operation and its completion work. | In isolation the wait for that execution slot fell from 803.25 ms on average to zero. Checks covered individual and paired requests, recall, an intervening revision, pending writes and receipts, repeated saves, stale writes and access controls. |
| Reused one unchanged job list within a submission. | Parsing a long job history repeatedly took time on the same execution thread. | A synthetic history of 4,096 jobs required two full reads instead of three. The final duplicate check remained independent. A same-size replacement invalidated reuse. Result queries still read the history. |
| Corrected the updater description and checked the Windows build. | An initial sandbox attempt stopped without a build report. The previous description referred to unrelated search changes. | Two later attempts were blocked by an existing sandbox. Once it closed, the same revised inputs passed syntax, compilation, load and readback checks. |
| Refreshed the existing connection’s tool definitions. | The server supported a combined request while the conversation still showed the previous input list. | Explicit requests already worked. The old list remained visible immediately after the refresh. A later Work turn displayed the option and retrieved both originals. Automatic selection across models remains unverified. |
| Released the Windows read change with owner approval. | Let a short read proceed during unrelated work while preserving consistency. | The running file matched the tested build. All three processes and the connection recovered after restart. Individual and paired reads matched. A recall clue led back to the source. A revision-checked save matched its independent read and the automatic recovery copy. The relay stayed on the same release. |
| Compared reads before and during job result queries in the same Work session. | Determine whether a second read was slow by itself. | The two reads before the queries averaged 2.015 s. During the queries they averaged 33.197 s. With the query deferred on two other jobs, all four reads took under 1.8 s. [Samples and limits](ARCHITECTURE.md#what-was-timed). |
| Updated the recovery sources, installation record and rollback instructions. | Keep a verified path back to the previous Windows version. | The four changed files matched their fixed revision. A fresh offline assembly produced 554 files in 25 stages. The three files checked against the running PC matched. |
| Tested the full result lookup in isolation. | Check whether the relay polling loop alone held up later reads. | Each query contacted the PC three times. All four reads finished within 56 ms while the queries were still running. This test did not reproduce the live delay or identify its location. |

| Preserved a fixed recovery launcher with versioned recovery inputs. | Restore a replacement computer from verified private packages and applied patches without rebuilding the launcher for every ordinary program change. | A Windows x64 launcher, base package, first patch, source and verification records were committed to private recovery storage and independently checked. Execution on a replacement Windows computer, device enrollment and automatic restart remain untested. |
| Made recovery-patch and approved-manifest maintenance part of every relevant future Chappy change. | A program, memory-processing or connection change must not leave the fixed launcher restoring an outdated application. | The current private work instructions now require the responsible AI to update versioned recovery patches, approved manifests and applicable relay recovery sources, then independently read back the fixed revision before reporting completion. Ordinary memory documents continue through the existing private backup mechanism. This rule was saved to the authoritative PC and independently verified; adherence by future changes has not yet been observed. |

## December 11, 2026

| Change or experiment | Reason | Recorded result |
| --- | --- | --- |
| Revised shared experience and conversation guidance. | Assistants repeatedly missed an earlier source or used old plans as current facts. | Guidance specifies when to consult a source and what to do with it. The owner still observed failures after successful rule reads. |
| Clarified the normal read interface. | Make the instruction to use relevant memory visible where the assistant chooses a read. | Production description updated. A general increase in recall frequency was not measured. |
| Drafted shorter custom instructions. | Reduce duplication with the source rules. | Replacement text was prepared. Applying that text to account settings was unverified. |
| Investigated concurrent delays. | A receipt remained unknown and three partial reads took roughly 97–102 s including waiting. | Existing evidence was preserved. It did not isolate contention as the cause. |
| Built a read-only cue selector over existing indexes. | Generic search produced many candidates for ambiguous everyday phrases. | Four fixed examples improved from one expected source to four. Unrelated input returned none. Candidate selection did not itself open the source. |
| Integrated the candidate into an isolated Windows path. | Check the selector closer to its intended runtime. | A five-case test returned the expected counts with no extra references. A later build step stopped, so this was not yet a production result. |

## December 9, 2026

| Change | Reason | Recorded result |
| --- | --- | --- |
| Updated the five PC components involved in memory operations and then the corresponding relay. | Improve the operation of the existing connection under real use. | Installed files and relay matched the approved versions. Live rule read, document search and PC process health were checked. Workload-wide latency remained unmeasured. |

## December 8, 2026

| Change or experiment | Reason | Recorded result |
| --- | --- | --- |
| Corrected the format of a catalog repair request. | A malformed date field had prevented the intended repair. | The two known index omissions were repaired and read back. |
| Preserved definitive intake refusals for later result queries. | A finished refusal had been presented as work still pending. | A narrowly scoped fix was installed and verified. Unknown outcomes remain distinct from refusals. |
| Added six missing source paths to the catalog and derived views. | A saved document could be difficult to find when its index entry lagged. | The catalog grew from 838 to 844 entries. The existing order was preserved and all four affected documents matched their recovery copies. |
| Verified overlapping work through one connection. | A slow result query had raised concern that reads always waited behind it. | One read returned in 2.231 s during a 29.644 s result query. Some long jobs could still delay ordinary operations. |
| Repaired a stale synchronization reference. | A recovery copy could fall behind the authoritative text even after local saves. | A stale approval expired, then a newer local revision was preserved during reconciliation. Final readback confirmed the repair without replacing the text. |

## December 7, 2026

| Change | Reason | Recorded result |
| --- | --- | --- |
| Generalized revision-checked edits of ordinary PC documents. | Requiring a separate path change for each approved document blocked nine remaining edits. | The remaining nine edits completed. Together with the earlier fourteen, all 23 approved documents were saved and read back. |
| Consolidated overlapping rules into their subject documents. | Old references to GitHub authority, multiple save paths and duplicate rules could steer an assistant into the wrong workflow. | Current instructions and historical guidance were distinguished. Restoration, ordinary selective reads and preservation of older originals were clarified. |
| Restored access to eight cataloged originals and corrected a decision ledger. | Being listed in an index did not ensure that an original could actually be opened. | All eight originals were read through the normal path after the repair. The ledger was corrected and read back. |
| Corrected a false conflict following synchronization. | A later revision could hold identical text while an accepted update waited. | The fix was installed and independently checked. Conflicting content remained protected. The exact historical cause of one earlier pair of revision identifiers remained undetermined. |

## December 6, 2026

| Change | Reason | Recorded result |
| --- | --- | --- |
| Improved the instruction returned for an unconfirmed receipt. | A timeout could prompt a second save while the first had already completed. | An original result was recovered. The production guidance points subsequent checks to that same operation. |
| Corrected PC result reporting and queue order. | A definitively rejected edit could look pending, and accepted file work could wait behind unrelated work. | The relevant PC components were updated and independently checked. A later 51.185 s save exposed a separate waiting condition. |
| Returned the receipt after the verified local save. | Waiting for recovery synchronization delayed acknowledgment by tens of seconds in one trace. | The change was deployed. Isolated verification showed one save and one synchronization when the same result was queried again. |
| Moved delayed receipt delivery onto the existing persistent connection. | Maintaining two transport paths complicated recovery of completed results. | The unified path was deployed and two former transport files were retired. Recovery instructions were updated. |
| Simplified routine registered updates and the owner-facing confirmation. | The same intended operation could require a redundant interaction or an unrelated candidate choice. | The established Windows confirmation was used for the covered operations. The former registration utility was retired from active use and retained for recovery. |
| Proposed replacing per-document edit exceptions with ordinary document updates. | Fourteen authorized revisions had gone through and nine remained blocked by the old list. | Design work preceded implementation. Completion is recorded on December 7. |

## December 4–5, 2026

| Date | Change or experiment | Reason and outcome |
| --- | --- | --- |
| Dec 4 | Ended development of a dedicated replacement-PC installer. | Keeping the verified production sources and rebuild instructions current better matched the owner's goal. Existing artifacts were retained, and missing recovery inputs were subsequently reconciled. |
| Dec 4 | Tested component update and restoration in isolation. | The first Windows test skipped restoring an existing file. A separate Windows test covered that case. A successful component rollback did not demonstrate full hardware replacement. |
| Dec 4 | Added an explicit tray exit and checked user-directed shutdown. | The owner needed a reliable way to stop the resident application. Isolated checks covered stopping, repeated exit requests and failure to restart. |
| Dec 4 | Corrected reconnection guidance for a retired test connection. | The owner encountered a nonworking preview. The records showed the preview had been shut down and distinguished it from the ordinary connection. |
| Dec 4 | Withdrew a proposed three-component replacement. | The proposed host omitted a live maintenance capability. Inspection caught the mismatch before stopping the service. Work narrowed to the tray component. |
| Dec 5 | Adopted the single tray update. | Narrowing the change preserved the working host. The installed component was verified. |
| Dec 5 | Tested and adopted the common component-update path in stages. | An individual repair should not require rebuilding the whole installation. A six-file stage, reversion test and subsequent seven-file rollout are separately recorded. |
| Dec 5 | Applied a targeted ledger repair through that path. | A specific intake component still needed correction after the common mechanism was available. The targeted production change was verified. |
| Dec 5 | Replaced ambiguous candidate selection with confirmation of the requested change. | The previous interface could present irrelevant choices. Isolated Windows verification preceded the production update. |
| Dec 5 | Updated the relay for multiple clients and original-operation receipts. | Concurrent clients needed to distinguish separate writes, conflicts and results. The production relay was verified. A later live timeout still required retrieving the result from the PC. |

## December 1–3, 2026

| Date | Change or experiment | Reason and outcome |
| --- | --- | --- |
| Dec 1 | Replayed a delayed rule read alongside a long general job. | Two live calls timed out despite the PC later confirming full reads. A local queue change let the short read finish while the long job was still held. The timed replay is documented in Architecture. |
| Dec 1 | Clarified the read interface and retained two compatible result representations. | Different clients consumed different representations. Tests established full-text access for the tested client. No evidence showed a benefit from removing its compatibility representation. |
| Dec 1 | Removed a redundant pre-save lookup for a new conversation log. | The destination follows from date and topic. The rule was saved and read back. A projected saving in time had not yet been measured. |
| Dec 1 | Excluded a designated PC-only rules document from synchronization. | An exception needed to survive normal updates. Production verification recorded the exclusion. |
| Dec 1 | Tried a single 18,566-byte common rule document, then reverted the first trial. | A test answer preceded observed arrival of its read by 1.835 s. The owner corrected the overly strict acceptance condition. |
| Dec 1 | Adopted the consolidated common entry. | Reducing four compulsory reads was intended to improve practical use. Full delivery and successful saves were observed. The owner's 6, 5 and 5 s observations were not a controlled comparison. |
| Dec 2 | Introduced chunked transfer and limited the effect of an oversized request. | Two large messages had interrupted the shared connection. In an isolated Windows test a logical 16 MiB request took 171 parts. One byte over the limit was rejected and a following small request succeeded. Approved production components were installed and small live operations verified. The maximum one-call payload of the chat client was unmeasured. |
| Dec 2–3 | Reworked the common intake and corrected reads of prior receipts. | Earlier setup and status results did not establish that the intended update had actually run. The December 3 record distinguishes the successful initial installation, read fixes and final installation of the seven PC files. |
| Dec 3 | Prepared and examined the replacement-machine recovery installer. | The aim was recovery after hardware loss. This branch of work produced artifacts and tests. The owner ended further installer development on December 4. |

## November 23–30, 2026

| Date | Change or experiment | Reason and outcome |
| --- | --- | --- |
| Nov 23 | Reviewed whether the shared rules affected real answers. | Repeated problems prompted the review. Existing evidence included failures but no comparable follow-up proving improvement. The owner emphasized application during a response. |
| Nov 26 | Reconciled the frozen PC inventory against a fixed source. | A staged migration needed a known baseline. The recorded read stage passed five cases. Subsequent phases checked creation, corrections, synchronization, and cleanup of test records before promotion. |
| Nov 26–27 | Resolved the final import and compared both sides. | A conflict loop had made repeated attempts without partial application. The final report recorded 753 paths compared, no differences in that comparison, and ordinary multi-day behavior still to be assessed. |
| Nov 27 | Changed ordinary memory authority to the PC. | The owner wanted one local source shared by connected assistants. The operating rule was changed. GitHub became the recovery destination. |
| Nov 27–28 | Exercised creation, append and correction for notes and handoffs. | Some natural-language requests produced incompatible operations. One six-case series transmitted content in all six and confirmed no saves. A later set of six short requests did produce confirmed saves. Other connection combinations gave different results. |
| Nov 29 | Consolidated ordinary PC file operations. | Multiple routes complicated selection. A strict fresh-Instant test still produced 0/12 required conversation logs and 0/2 short notes. No new PC revision was found for those windows. |
| Nov 29 | Re-examined the older success count. | Text carryover alone had scored 3/12. Applying the required format and completeness criteria to that series gave 0/12. |
| Nov 29–30 | Traced file-read latency and tried polling changes. | A long read included repeated waits. The earlier route was restored after the comparison. The observed delay could not all be attributed to polling. |
| Nov 30 | Used temporary timing instrumentation, then removed it. | Aggregate time did not identify where intake waited. The production instrumentation and its removal were recorded separately. |
| Nov 30 | Extended ordinary create and revision-checked edit operations. | Long documents and small corrections needed practical write paths. A 276,977-byte fixture was created and read back. Distant edits and a short append preserved intervening text. A stale edit and incomplete transfer were rejected. A 310,182-byte completed replacement matched its expected content. |
| Nov 30 | Compared four individual rule reads, parallel submission and a combined response. | Sequential requests left gaps. The client did not establish simultaneous delivery, and an earlier bundled display omitted text. The one-request design remained a proposal at this stage. |

## October 20–November 12, 2026

| Date | Change or experiment | Reason and outcome |
| --- | --- | --- |
| Oct 20–23 | Tried a connector and developed the resident Chappy connection. | Ordinary chats needed to reach the owner's PC. A site-based intermediary had failed during setup. Work proceeded with the existing relay and PC-side processing. |
| Oct 24 | Moved routine operations to the PC while keeping the external original on GitHub. | This gave the PC an operational role before the later sole-authority decision. The change was recorded in the operating rules. |
| Oct 26–27 | Repaired reconnection and restored the ordinary memory entry. | A transport failure could leave the connection stuck. Ordinary connectivity and subsequently a memory read were observed again. Android continuity was still a separate condition. |
| Oct 29 | Froze PC memory writes and stopped daily synchronization. | The owner explicitly returned memory work to GitHub. Existing PC data was retained, and unrelated PC capabilities remained available. |
| Oct 31 | Considered keeping PC Memory chiefly as a backup once the common entry stabilized. | The proposal belonged to the frozen period. The November authority decision superseded it. |
| Nov 10 | Discussed an association index. | The owner observed that saved material did not come to mind in a relevant conversation. A cue-to-source approach was proposed. |
| Nov 12 | Added read-only inventory and repaired the failed first route. | A narrow inspection could not determine current counts or last synchronization. A later read counted 195 distinct documents and 360 revisions. Two unsynchronized items were recorded. The freeze remained in effect. |

## October 7–16, 2026

| Date | Change or experiment | Reason and outcome |
| --- | --- | --- |
| Oct 7, later reconstruction | Distinguished a request to save from a request to recall. | A later rule traces the distinction to a save failure. The original exchange has not been established. |
| Oct 8 | Wrote and read a small private GitHub setup record. | Starting a new conversation had lost context. Same-chat readback worked. Independent new-chat retrieval remained open that day. |
| Oct 8 | Set a provisional ten-day supplementary window and asked for more accessible dialogue. | A summary could lose the reason for a decision. Saving original wording, speaker and order became explicit. Automatic capture and expiry were unverified. |
| Oct 8–10 | Examined phone storage, a separate Drive backup and scheduled capture. | A card write established only its local step. The Drive effort was stopped. No continuous chat-to-archive capture was demonstrated. |
| Oct 9–10 | Chose an optional offline full-text index and tested retrieval of specific old exchanges. | Large exports needed investigation without a new inference service. Two exchanges were recovered in a dated sample. Broader coverage remained unknown. |
| Oct 11 | Parsed and initially classified three export files. | A larger baseline was needed. The inventory covered 298 conversations and distinguished selected paths from edited branches. It supplied no guarantee of complete extraction of durable facts. |
| Oct 11 | Marked a reconstructed note as unverified. | Its claimed history-search evidence could not be recovered. The note and correction were retained, and its apparent quotations lost evidentiary standing. |
| Oct 12 | Documented current state, project records and dialogue as separate layers. | Another chat needed the reasoning behind decisions. The owner reported cross-chat lookup without reloading the entire archive. |
| Oct 13 | Tightened provenance and conflict handling and introduced differential maintenance checks. | Repeated summaries could amplify one error. Seventy local tests passed in 2.275 s, with synthetic transport faults. The test did not measure conversation accuracy. |
| Oct 14 | Built an inventory with derived topic views. | Originals needed to remain findable as the collection grew. The historical count was 146 originals and 160 classified paths including navigation and maintenance. |
| Oct 16 | Repaired omissions and obsolete instructions, and declined a second memory stack. | A design comparison found overlapping functions. Existing source preservation and optional offline search were retained. Long-term real-chat evidence remained limited. |
