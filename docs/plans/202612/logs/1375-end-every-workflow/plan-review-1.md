Verdict: CONCERNS
Failures: 8
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Tightness — task dependency order, design-coverage.

## CRITICAL

- **No task changes the word `Stop` to `Pause` in the workflow files.** Task 5 owns the new word but lists no `.bkit/core/workflows/*.md` file, and Task 4 names only the routes and the reply line. The option lines, the headless choice `--chose="A) Stop"`, `loop` = `Stop` and `record` = `stop` in build, debug and ship therefore have no owner, while Task 5's test `questions offer Pause and name no handover` and Task 4's test `every Pause answer leads to the Pause Path` both read those files. Fix: put these edits in Task 4 by name, with the test on the option text. (plan edit)
  **Location:** `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md`: Task 4 (662-688) and Task 5 (690-712)
  **Confidence:** proven
  **Evidence:** a text search finds `Stop` on 14 lines of `bkit-build.md`, 14 of `bkit-debug.md` and 11 of `bkit-ship.md`. Examples: `bkit-build.md:308`, `:362`, `:385`; `bkit-debug.md:177-178`, `:203`, `:441-447`, `:683-698`; `bkit-ship.md:846-859`, `:878`, `:884`

- **The engine learns the word `Pause` after the tasks that use it.** The shared reader, the option and the route `pause` come in Task 5, which depends on Task 4, but Task 1 (`pause`, `waitingPause`) and Task 4 (the workflows follow the route `pause`) already need them. Until Task 5, `waitingPause` reads the answer `Pause` as a real answer, because its patterns know only `Stop`. Fix: move the engine half of Task 5 (`decisions.ts`, `open-decision.ts`, `summary.ts`, `status.ts`, `waitingPause`, 3 tests) in front of Task 1, and its wording half (1 test) into Task 4. That keeps Group 1 at 5 tasks and 25 tests. To make room for the tests the next findings ask for, Group 1 could hold the three engine tasks (17 tests) and Group 2 the rename, the workflows, Task 6 and Task 7 (4 tasks, 11 tests); check first that no test compares engine output with workflow text across that split. (plan edit)
  **Location:** `plan-v1-draft.md`: Task 1 (596), Task 4 (680), Task 5 (694-704)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/workflows.ts:1833`, `:1852`, `:1929`, `:2026` match only `Stop`; `decisions.ts:3107-3108` and `:3152-3153` print the route `stop`

- **An automatic `Pause` would settle a question that nobody answered.** The plan says `isAutomaticStop` keeps its name "because old rows are what it finds", but after Task 5 the engine writes new automatic rows as `Pause — recommended; applied without asking`. If the function still finds only `Stop`, a headless `Pause` counts as a decision, and the next live run does not ask the question again. That breaks the third success criterion. Fix: say that the function finds both words, list every reader that has to change instead of "the four files", and add two tests: an automatic `Pause` leaves the question open in a live session, and a `Pause` on a guard-file question stores no approved files. (plan edit)
  **Location:** `plan-v1-draft.md`: 475, Reuse Inventory row at 410, Task 5 (695-698)
  **Confidence:** likely
  **Evidence:** `open-decision.ts:330-334` (the pattern), `:340` and `:398` (its use), `:599`, `:942`; `decisions.ts:1033` (writes the row from the recommended option), `:1015`, `:2609`, `:2620`; `summary.ts:601`, `:907`, `:924`

- **The new place of the error file departs from two recorded decisions without naming them.** The Failure Path writes the error text to `{SESSION_DIR}` while no log folder is held, and `auto` gets a session file too. Two active rows decide otherwise: `958-failure-error-file-in-log-folder` drops `--error-file` before the log folder is held, and `958-auto-error-file-in-worktrees-folder` puts auto's file in `.worktrees/bkit-error-auto.md`. Fix: name both keys and ask the owner in `Open Questions & Assumptions`, or keep today's places. (plan edit)
  **Location:** `plan-v1-draft.md`: 428, 455, Task 2 (618-619), Task 4 (673)
  **Confidence:** proven
  **Evidence:** `docs/decisions.jsonl:648` and `:649`; a search of the plan for `958-` finds nothing

- **A build that pauses with nobody there no longer records the start of the wait.** Task 4 removes the second `owner-pause` write from § Decision Pause and changes the test that protects it, and `bkit workflows pause` writes only a `question-handover` row. The time figures open a wait for the owner only on an `owner-pause` row, so this wait counts as something else. That contradicts the plan's own line "no check becomes weaker" and works against #1334, where the owner accepted that every owner wait counts. Fix: let `bkit workflows pause` write the `owner-pause` row itself when none is open, for all five workflows, with a test, and let the audit test check the engine in place of the prose. (plan edit)
  **Location:** `plan-v1-draft.md`: 234, 443, Task 4 (670, 676)
  **Confidence:** likely
  **Evidence:** `bkit-build.md:398` (step 7 records the wait); `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts:4-8` and `:386-393`; `.bkit/core/engine/commands/workflow/time-split.ts:180-193`

- **With answer A to Q80 of #1374, the plan fails its own check.** Task 6 says to remove itself and its matrix row, but Task 7 still says `DEPENDS ON: 5, 6`, and `bkit tests plan-check` refuses a dependency on a task that does not exist. Task 6 also names no dependency, although it needs the check for a current handover from Task 2. Fix: give Task 6 `DEPENDS ON: 2`, and add Task 7's line to the removal note. (plan edit)
  **Location:** `plan-v1-draft.md`: Task 6 (722) and Task 7 (755)
  **Confidence:** likely
  **Evidence:** `.bkit/core/engine/commands/workflow/tests.ts:1466-1477`

- **The sensitive-file list leaves out files that the plan changes.** The session prompt asks for every file that controls a check, a guard, the word limits or a build. Missing are `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` and `summary.ts` (its patterns decide which guard-file approvals count), both in Task 5, and `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` in Task 7. The rule `Sensitive files` makes the build stop and ask for each unlisted file. Fix: add the three with their exact change, and decide the same for `workflows.test.ts`, `workflows.integration.test.ts` and `workflows-close.test.ts`, whose existing cases change. (plan edit)
  **Location:** `plan-v1-draft.md`: 222-237, Task 5 (696, 703), Task 7 (739)
  **Confidence:** proven
  **Evidence:** `plan-input-1.md:14`; `.bkit/core/.agents/rules.md:55`; `summary.ts:924`

- **Group 1 leaves existing `waiting` tests red.** Task 1 stops `waitingPause` from reading the handover file, but it names no change to the existing cases, and Task 7 in Group 2 is the first task that touches them. The case for debug and ship expects the question text and the field `handover`, and its fixture holds that text only in the handover file. One cloud routing case also has no `question-handover` row, so it is found as a wait only through the handover file. The build checks each group before the next one starts. Fix: move these updates (both test files) into Task 1, say there that the output field `handover` goes with it, and move the commit-subject case of `skip-ci-subject-audit.test.ts` to the task that adds the pause subject. (plan edit)
  **Location:** `plan-v1-draft.md`: 456, Task 1 (596), Task 7 (737-739)
  **Confidence:** likely
  **Evidence:** `workflows.test.ts:1294-1313` (fixture) and `:1352-1388` (expectations); `workflows.ts:1940` and `:2018-2029`; `cloud-ctx-step.integration.test.ts:2263-2299`

## OPTIONAL

- **After an owner's `Pause`, `bkit workflows waiting` can show only a title or the fallback line.** The Pause Path writes `open-question.md` only when nobody could be asked, and the `owner-pause` rows hold a reason but no question. Today the text comes from the handover file. Write the question file whenever no decision file holds the question, and let only the comment depend on whether somebody answered.
  **Location:** `plan-v1-draft.md`: 437, 454
  **Confidence:** likely
  **Evidence:** every `type=owner-pause` line in the five workflows carries only `--field=reason=…`, for example `bkit-debug.md:191` and `bkit-ship.md:864`; `workflows.ts:2018-2021`

- **The plan does not say how `pause` knows that nobody answered.** The issue wants it decided from the run's rows. Name the rows, and say that an `owner-answer` to an earlier question does not hide a later unanswered one.
  **Location:** `plan-v1-draft.md`: 443, Task 1 (595)
  **Confidence:** likely
  **Evidence:** `plan-input-1.md:126`

- **The second `fail` call after a declined rescue needs `--escalate-declined`.** Step 5 of the Failure Path runs `fail --post` without it. In a managed run with attempts left, the call then returns exit 8 again after the manager has already declined. Say that the flag goes on both later calls.
  **Location:** `plan-v1-draft.md`: 429, 432
  **Confidence:** likely
  **Evidence:** `workflows.ts:802-857`

- **Neither path names the tracker fallback.** Today's Failure Path applies the printed comment or labels through the tracker MCP when `tracker.done` or `labelsWrite.done` is false. The new steps go straight to the message and `STOP`. Keep that step in both paths, or the issue can miss its label without anyone noticing.
  **Location:** `plan-v1-draft.md`: 426-439
  **Confidence:** likely
  **Evidence:** `bkit-build.md:421`; Failure Path at `bkit-build.md:154-205`

- **Name the flags that drop while they are not held.** The edge case "failed before it had a lock or a log folder" promises a comment and a label. That works only if `--fid`, `--month`, `--token` and `--worktree` are left out while they have no value, because the engine refuses an unfilled placeholder. #1430 reports exactly this for a plan that fails early.
  **Location:** `plan-v1-draft.md`: 148, 428-432
  **Confidence:** likely
  **Evidence:** `workflows.ts:768-774`; `plan-related-issues.md:216`

- **Some promised behaviour has no test.** Missing are `--no-push` for `fail` and `pause` (the issue's edge case `publish=false`), exit 5 together with a failed push, and `fail --prepare` outside a managed run, which its matrix row promises but its test name does not cover. Group 1 has no free test slot as it stands, so either widen the named tests or use the regrouping in the second `CRITICAL` finding.
  **Location:** `plan-v1-draft.md`: 134, 147, 168, 630
  **Confidence:** likely
  **Evidence:** no `--no-push` case exists in `.bkit/core/engine/commands/workflow/workflows*.test.ts`

- **A chat that is already running during the upgrade still calls `workflows handover`.** The plan covers runs that wait, but an open chat holds the old workflow text, and its next stop calls a command that is gone. Add an edge-case row that says what happens, for example that the chat reads the unknown command as a failure and the lock expires after 30 idle minutes.
  **Location:** `plan-v1-draft.md`: 149, 201, 542
  **Confidence:** likely
  **Evidence:** `plan-v1-draft.md:542` calls the workflows the command's only callers

- **Debug and ship runs that paused before the upgrade keep their question only in the old handover file.** Once `waitingPause` stops reading it, `waiting` shows only the fallback line for them. Say so under Q2, so that the owner decides with that in view.
  **Location:** `plan-v1-draft.md`: 258-263, 454
  **Confidence:** likely
  **Evidence:** `workflows.ts:2018-2028`

- **An undone rebase without a marker loses its cause.** `fail --prepare` leaves an existing `.rebase-failed`, but nothing says that it writes one when it undoes a rebase or merge that has none. The later `fail` call then sees no rebase and can record another cause. Let `--prepare` write the marker in that case.
  **Location:** `plan-v1-draft.md`: Task 2 (617)
  **Confidence:** possible
  **Evidence:** `workflows.ts:357-371` (the cause comes from the undo in the same call, or from the marker)

- **One edge-case row points at the wrong step.** It speaks of "a worker that skipped step 3", but in this plan the manager check is part of step 2. The row is quoted from the issue, so add a short note instead of changing it.
  **Location:** `plan-v1-draft.md`: 137
  **Confidence:** proven
  **Evidence:** `plan-v1-draft.md:429-430`

## OUT OF SCOPE

None

## SUGGESTED SCOPE EXPANSION

The plan already lists six candidates. These are not in its table:

- The first half of #1430's Task 3 (drop `--fid` and `--month` in the Failure Path while they are not held) — source: `plan-related-issues.md:279` — recommendation: fold in, because Task 4 rewrites exactly that text and #1430 says to drop what #1375 already solved.
- `hasOpenOwnerPause` in `.bkit/core/engine/commands/workflow/decisions.ts:809` ends a pause only on an `owner-answer` row, not on a `decision-answer` — source: #1334 in `plan-related-issues.md` — recommendation: keep separate. It decides which answers count, not how a run ends.
- Git timeouts under load in the `bkit workflows handover` tests — source: `docs/failures.jsonl:351`, tracked in #1328 — recommendation: keep separate, but Task 7 moves these cases, so a timeout there is a known flake and the row's test name goes stale.
