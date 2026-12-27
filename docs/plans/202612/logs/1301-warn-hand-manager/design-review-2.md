Verdict: CONCERNS

<!-- verdict:end -->

# Design Review

Lens: Operability — failure modes, observability, on-call ergonomics.

## Failure-Mode Enumeration

The person on call is the owner. "One run" means one parent's managed run in one repo.

<!-- prettier-ignore -->
| # | Flow | What fails | How the owner detects it | Blast radius |
| --- | --- | --- | --- | --- |
| F1 | Read the count | Host file missing or unreadable | `unreadable` or `source: notes`, then one chat message | One run |
| F2 | Read the count | Host renames its compaction record, or the count stops rising | `source: notes` in output that only the manager reads | Every managed run on that host, in every consumer |
| F3 | Identify the chat | Host puts no chat id in the shell | At most one "cannot be read" message, and no limit fires | Every run on that host |
| F4 | Run the command | Crash, unknown verb, permission prompt or refused call | Nothing is defined; an open prompt holds the manager chat | One run |
| F5 | Carry the mark | Mark lost, ignored, or counted one too high | Repeated warning, lapsed raised limit or early stop | One run |
| F6 | Read settings | Invalid `compaction` block | `bkit check` advisory and a message line | One repo |
| F7 | Warn | Compaction or failed send between the check and the alert | Not detected | One run |
| F8 | Stand down | Compaction or restart part-way through | Second handover, comment and alert, or work resumes after `hand over` | One run |
| F9 | Stand down | Worker step never finishes, helper fails or comment is refused | Only by noticing that nothing moves | Whole run halted |
| F10 | Stood-down chat | Owner answer or worker report arrives | Not detected | One run |
| F11 | Stop to takeover | Worker hangs, or quota or machine limit is hit | Not detected until the owner returns | Every kept worker |
| F12 | Takeover | A second fresh manager starts | Not detected until the two collide | Whole run: local `dev`, branches and tracker |
| F13 | Takeover | Handover missing, stale or partial | The fresh manager's first reply, if it notices | One run |
| F14 | Takeover | Cleared chat keeps its id | Immediate second stop | One run, at every restart |
| F15 | After the stop | `active` marker left behind | The stand-down message says so | Every chat in that checkout |

## Observability Coverage

- **Logs:** the design names no stderr line with a `[Context]` prefix for any failure.
- **Metrics:** the only counter is the wave report's count at each warning, stop and `carry on`.
- **Automatic records:** the command dispatcher writes `engine-call` and `friction` rows only during a workflow run (`.bkit/core/engine/ledgers/journal.ts:3-6`, `.bkit/core/engine/commands/lib.ts:882`), and the manager has none.
- **Correlation:** adequate where it exists. The chat fingerprint, the handover number and the parent issue tie the mark, the notes lines, the file and the comment together.

<!-- prettier-ignore -->
| Failure | Log | Counter | Correlation |
| --- | --- | --- | --- |
| F1, F2 | `reason` on stdout only | None | Fingerprint |
| F3, F4 | None | None | None |
| F5 | `source: notes` for a lower host count; an ignored mark is silent | None | Fingerprint |
| F6 | Advisory and message | Not needed | Not needed |
| F7 | None | None | None |
| F8, F9 | `Stood down:` line, written only near the end | Stops, in the wave report | Fingerprint and `handover-{N}` |
| F10, F11 | None | None | None |
| F12 | A `Taken over:` line that nothing compares | None | Fingerprint |
| F13, F14 | None | None | `handover-{N}` |
| F15 | Stand-down message | None | Parent issue |

## On-Call Ergonomics

<!-- prettier-ignore -->
| Alert | Runbook from the payload | Recovery | Noise |
| --- | --- | --- | --- |
| Warning at `warnAt` | The chat message is clear: reply `hand over` or do nothing. The push alert's text is not defined. | Human judgement. `hand over` is safe to repeat. | Once per chat. The count only grows, so it has no blips. The limits are settings, taken from one run at a 300000-token window. |
| Stop and stand-down | Restart line and host method are named in chat and comment. The alert's content is not defined. | Manual: `/clear` or a new chat, then paste. Pasting twice is not safe (F12). | One alert. |
| Stand-down reminders | Same as the stop alert | Same | At most three, an hour apart, so no storm. What wakes the chat to send them is not named. |
| Count unreadable or taken from notes (chat only) | No action is offered | None | "Once" rests on the manager's memory. |
| Invalid settings | Clear: fix `package.json` | Manual, applied at the next check | Repeats at each `bkit check`. |

One repeating-alert path exists: a cleared chat that keeps its id stops at once after every restart (F14). The design covers it for Claude desktop with a trial, and has no check at run time.

## Operational Dependencies

- **Command:** `bkit context compactions`, with permission to run without a prompt on every host.
- **Setting:** the `package.json` block `bkit.workflows.manage.compaction` and its `bkit check` advisory.
- **Alerts:** one warning, and one stand-down alert with up to three hourly reminders.
- **Chat notices:** count unreadable or taken from notes, and default limits in use.
- **Owner runbook:** the `hand over`, `carry on` and `stop` replies, and the restart line with each host's method.
- **Run state:** `handover-{N}.md`, the `mark`, the `Stood down:` and `Taken over:` lines, and the short parent comment.
- **One-off work:** the host trials, and the tuning record in each wave report.
- **Dashboards:** none.

## Verdict Reasoning

`CONCERNS`. The core is operable: the engine makes the comparison, "at or above" limits still trip after a missed check, a second check point covers a skipped one, `unreadable` never reads as `ok`, and the run state is in files on the owner's machine.

The gaps are in the steps between the stop and the takeover, and in what gets recorded. Four need fixing in the design before a plan is written: the stand-down cannot resume, it can stall with no alert, a second manager can start, and a count that stops working leaves no trace. Each fix is workflow text or command output, and none reopens an owner answer.

## CRITICAL

- **A compaction or restart part-way through a stand-down loses it (F8).** The first record is the `Stood down:` line at step 6, so a `hand over` below the stop limit is forgotten (the recovery check returns `ok` or `warn` and work starts again), and a `stop` begins again at step 1 with a second handover, comment and alert. Write `Standing down: {time} · {reason} · {chat fingerprint}` to the notes before step 1, mark each step done there, and have recovery resume at the first step not marked.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:222`
  **Confidence:** likely
  **Evidence:** § 4 steps 1-7; § 3 recovery only runs the check; `.claude/commands/manage.md:313` recovers from the notes tail.
- **A stand-down that stalls is silent, with new work already halted (F9).** Step 2 waits for each worker to "finish and commit its current step" with no time limit, a worker paused on a question cannot finish while step 1 bars the question round, and the stop's only alert is step 7, after the helper and the comment have succeeded. Take the worker steps from #1366 (let the running command finish, commit and report the resume step, save chat-only questions, and close a worker that does not report within 30 minutes), and alert as soon as a step fails or waits longer than that, naming the step and the handover path, whether or not the comment posted.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:227`
  **Confidence:** likely
  **Evidence:** § 4 steps 1, 2, 5 and 7; `related-issues.md:752` and `:786` hold #1366's time limit, which § 4 does not repeat; `design-input-1.md:197` records a host refusing a handover post.
- **Nothing stops a second fresh manager (F12).** Takeover step 1 writes `Taken over:` without looking for an earlier one, and step 2 skips the opening round, which holds the manager's check for another manager, so a second paste of the restart line, or a paste after `carry on` while the comment still shows it, gives two managers that both land and push. Make step 1 stop and ask when the newest `Stood down:` line already has a `Taken over:` line or was withdrawn, or when a higher `handover-{N}.md` exists; have `carry on` add a `Resumed:` line instead of removing one, and edit the parent comment. The same step can compare its fingerprint with the `Stood down:` one and, when they match, report that the chat did not reset instead of standing down again (F14).
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:244`
  **Confidence:** likely
  **Evidence:** § 5 steps 1-2; § 4 "After standing down" covers only the old chat; `.claude/commands/manage.md:145`.
- **A count that stops working leaves no record, and may have no fallback (F2, F3, F4).** No stderr line, counter or automatic row exists for `unreadable`, `source: notes`, an ignored mark or a failed call, and `mark` needs a chat fingerprint although `hostChat` can return a host with no chat id. Print `[bkit-context] compactions: {verdict} count={n} source={source} reason={reason} chat={fingerprint or none}` on stderr for every result not counted cleanly from the host; have the manager copy each verdict into its timed notes and add one friction row per chat for `unreadable` or `source: notes`; say how the notes keep the count with no chat id and what the manager does on any other exit code; and add the log pattern to `docs/observability.md` in § 8.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:146`
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/ledgers/journal.ts:3-6`; `.bkit/core/engine/commands/lib.ts:882`; `.bkit/core/engine/commands/workflow/run-facts.ts:857`; § 3 handles only `ok`, `warn`, `stop` and `unreadable`; § 8 omits `docs/observability.md`.

## OPTIONAL

- **`--after-compaction` can count one compaction twice, for good (F5).** When the before-worker check runs first after a compaction (the skipped-recovery case it exists for), or recovery runs after a plain restart, the flag adds 1 to a host count that already includes it, and the mark stays ahead from then on, so the limits fire early and `source: notes` looks like a broken reader. Have the mark note a rise seen by a check without the flag, so that the next flagged check claims it instead of adding 1, and have the restart path leave the flag off.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:169`
  **Confidence:** likely
  **Evidence:** the lowest-count rule with § 3's two check points; `.claude/commands/manage.md:313` runs recovery "after compaction or a restart".
- **The warning counts as given before it is delivered (F7).** `message` is filled only when the last mark was below `warnAt`, so a compaction or failed send between the check and the alert loses it, and in warn-only mode it is the only signal. Return the message at every `warn`, and let the alert record in the manager notes decide whether to send it.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:170`
  **Confidence:** likely
  **Evidence:** § Data Model "The mark"; § 3 saves the mark on each call; `.claude/commands/manage.md:483` already records and retries alerts.
- **What reaches the stood-down chat is dropped (F10).** An owner answer typed there, or a late worker report, gets no action and is not saved, so `/clear` wipes it, the fresh manager can ask again and an idle worker can wait unnoticed; a worker whose `--by=owner` is refused is also told to hand the answer to the manager. Have the old chat copy each one word for word into the notes, and have takeover step 5 read everything after the `Stood down:` line.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:234`
  **Confidence:** likely
  **Evidence:** § 4 "After standing down"; success criterion 3; `.claude/commands/manage.md:460`.
- **Nobody watches the kept workers between the stop and the takeover (F11).** A hung worker or a quota or machine limit goes unseen, the reminders have no named wake-up after the turn ends, and the 6-hour whole-run rule could still turn this stop into the full form that closes the workers. State that the 6-hour rule does not apply after a stand-down, name what wakes the chat for reminders on each host (or say that a host sends only one alert), and record the unwatched window as a risk.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:232`
  **Confidence:** likely
  **Evidence:** § 4 step 7 ends the turn; `.claude/commands/manage.md:304-307` holds the watchdog and the 6-hour rule.
- **The alerts have no defined text (F7, F9).** A Claude push alert is under 200 characters and opens with `Waiting on you:`, the example warning does not fit, warn-only mode would still be told the chat stands down at 15, and some hosts have alerts off by default. Return a short engine-written `alert` line beside `message`, word warn-only separately, point the stand-down alert at the parent comment, and say in `providers.md` where the chat message is the only signal.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:198`
  **Confidence:** likely
  **Evidence:** `.claude/commands/manage.md:90` and `:482`; `.opencode/commands/manage.md:90`; `.agents/plugins/bkit/skills/manage/SKILL.md:90`.
- **Takeover has no path for a bad handover, and may repeat alerts (F13).** Say that a missing or partial file sends the fresh manager to the newest complete one, else to the notes, with a message to the owner; that it appends to `notes.md` instead of initialising it; and that the handover records which questions were already alerted, since step 1 reads only the tail of the notes.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:244`
  **Confidence:** possible
  **Evidence:** § 5 step 1; § 7 adds no alert history; `.claude/commands/manage.md:133`; `design-input-1.md:405` asks for alert history to carry over.
- **A chat that continues under a new id would read as fresh (F5).** One manager chat was found split across two transcript files, and a reader that opens only the current one would count from there and silently ignore the old mark. Put an ignored mark in `reason`, have the manager tell the owner when its id changed without a takeover, and add resume and continue to the trials.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:168`
  **Confidence:** possible
  **Evidence:** `design-input-1.md:149`; § 1 opens the one chat that the id names.
- **`Risks & Open Questions` leaves out the hand-over failures (F8-F12).** It has the restart loop, trials, format changes, the limits, the leftover marker and slow reads, but not an interrupted or stalled stand-down, a second fresh manager, input lost in the old chat, unwatched workers or a chat with no id. Add each with its mitigation once the findings above are settled; the four open questions already carry lettered options, a recommendation and a default.
  **Location:** `docs/plans/202612/logs/1301-warn-hand-manager/design-v1-draft.md:348`
  **Confidence:** likely
  **Evidence:** § Risks & Open Questions.

## OUT OF SCOPE

- **Proof that the manager ran the check at all.** The design accepts that it can forget, and defers both the hook trigger and an engine gate.
- **Alerts on hosts where they are off or silent.** This is a limit of the manager's existing alert routes, not one this design adds.
- **Compaction counts for workers.** The design defers them.
