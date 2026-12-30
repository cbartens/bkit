<!-- bkit:anchor
baseSha: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
baseRef: origin/dev
bkitVersion: 6.4.0
bkitLatest: 6.4.0
-->

Verdict: PASS
<!-- verdict:end -->

# End Every Workflow The Same Way Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Issue [#1375](https://github.com/cbartens/bkit/issues/1375), size L, planned in managed run #1147. There is no design document, so the issue text, its five comments and the manager's notes for this plan are the source. Of the December friction audit in the input, only finding `friction-28` belongs here.

**Settled by the owner** (`docs/decisions.jsonl`, keys `workflow-runs-end-through-close-fail-or-pause` and `owner-stop-writes-no-handover`): the commands `fail` and `pause`, a handover for every failure and none for a pause, the same steps in all workflows, `Stop` becomes `Pause`, and the helper's name `bkit-utility-failure-handover`.

**Where the code differs from the issue text** (checked on this branch, which has local `dev` merged in):

- **Design and plan no longer fail on `stop`.** Their question about a risky check releases the lock and ends the run. It does not save the record, push it or set the `bkit:question` label. Task 7 closes that gap.
- **The rebase cannot be undone before the manager is asked.** A run that the manager rescues still needs its conflict state. Task 5 asks first and undoes second, in one call.
- **The file time does not prove that a handover is current.** A fresh checkout gives an old file a new time. Task 6 uses Git as well.
- **The run's rows do not hold every open question.** Two of debug's questions write no row when nobody can answer. Task 3 lets `pause` take the text from a file.
- **More files name the old command, the old helper or the old answer than the issue lists.** `Architecture & Component Changes` names them.

**Known failures on the files this plan changes** (`docs/failures.jsonl`):

- `ship-handover-posted-with-pending-text`: ship can post a handover that still holds `PENDING` text. Task 6 closes it for all five workflows, because `bkit workflows fail` then treats such a handover as missing.
- `workflows-test-flush-refused-twice-git-timeout-under-load`: some landing cases in `workflows.test.ts` time out on a loaded machine (#1328). Task 9 moves these cases, so a timeout there is the known problem and not a new one.

**Other builds land first** and change the same files: #849, #1374, #1316, #1334 and #1401. The tasks therefore name functions, headings and steps, never line numbers.

**Related Issues:**

- #1374 — Put a failed run's handover into the next run's input file (OPEN) — https://github.com/cbartens/bkit/issues/1374
- #1377 — Make bkit workflows close do the whole successful ending (OPEN) — https://github.com/cbartens/bkit/issues/1377
- #1382 — Keep run logs out of Git; save what resume, stats and harvest need (OPEN) — https://github.com/cbartens/bkit/issues/1382
- #1386 — Feature: Clean up run files, old records, caches and Git history (OPEN) — https://github.com/cbartens/bkit/issues/1386
- #843 — Friction triage (OPEN) — https://github.com/cbartens/bkit/issues/843
- #1196 — Friction report: 26 entries from bkit 6.3.0 (OPEN) — https://github.com/cbartens/bkit/issues/1196
- #1211 — Unattended runs wait on open questions instead of failing (CLOSED) — https://github.com/cbartens/bkit/issues/1211
- #913 — Owner Stop writes the full handover in debug, build and ship (CLOSED) — https://github.com/cbartens/bkit/issues/913
- #1366 — Restart a stopped manager from its notes, with no handover (CLOSED) — https://github.com/cbartens/bkit/issues/1366
- #1147 — Manage: v7 milestone (OPEN) — https://github.com/cbartens/bkit/issues/1147
- #849 — Keep local dev synchronized after workflow close (OPEN) — https://github.com/cbartens/bkit/issues/849
- #1316 — Close the build workflow's takeover, verify and plan-convert gaps (OPEN) — https://github.com/cbartens/bkit/issues/1316
- #1334 — Owner waits answered through decisions apply are counted as idle (OPEN) — https://github.com/cbartens/bkit/issues/1334
- #1401 — Helpers stall or get stopped mid-work and the run cannot recover (OPEN) — https://github.com/cbartens/bkit/issues/1401
- #1430 — Small workflow mistakes lose an answer, a comment or a run (OPEN) — https://github.com/cbartens/bkit/issues/1430
- #1328 — Diagnose the unsettled test and tooling failures, keeping their output (OPEN) — https://github.com/cbartens/bkit/issues/1328

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

**The end state in three sentences:**

1. When a workflow run fails, the issue gets one comment with the error and a handover, everything the run did is saved on GitHub, and the next run can start.
2. When a run needs an answer that you do not give now, it pauses: it saves its work, writes no handover, does not count as failed, and the next run asks the same question again.
3. Design, plan, build, debug and ship all end this way with the same steps, and the word you see is `Pause` instead of `Stop`.

**From the issue, word for word:**

A workflow run that does not finish ends in one of two ways. It **fails**, and another run takes over. Or it **pauses** at a question, and the same workflow resumes it later. The owner's answer for that is called `Stop` today. Today each workflow does this differently:

- **A Stop writes a handover that nothing reads.** The next run resumes from its step log (`status.jsonl`), the decision file and the branch.
- **Many failures write no handover.** A failed build writes one only when its rebase failed. Design and plan never write one. `/bkit-debug` then takes over without it: 10 of the 26 features with a failed build in this repository have no build handover.
- **Design and plan have no way to pause.** Their question about a risky check promises that `"stop" ends here with a handover; the next run resumes here`, but the reply goes to the Failure Path and the run fails.
- **A build cannot pause before its first question.** When the plan has to change earlier in the run, the only ending is the Failure Path, which marks the issue as failed. This was recorded 2 times.
- **`bkit workflows handover` runs even when there is no handover**, because it also commits and pushes the run's record.

**What to build:** two commands that end a run, used in the same way by every workflow. `bkit workflows handover` goes.

<!-- prettier-ignore -->
|  | `bkit workflows fail` | `bkit workflows pause` |
| --- | --- | --- |
| When | The run is over, and another run takes over | The run pauses, and the same workflow resumes it |
| Before it | A helper (`@bkit-utility-failure-handover`, today `@bkit-debug-abort-handover`) writes `{workflow}-handover.md`, always | Nothing |
| Run status | `FAILED`, label `bkit:failed` | `IN_PROGRESS`, label `bkit:question` |
| Record (step log, reports, unfinished work) | Committed and pushed, with the handover | Committed and pushed |
| Comment on the issue | One comment with the error and the handover | The open question and the resume line, only when nobody was there to answer |
| Lock | Released last, also when the push fails | Released last, also when the push fails |

**Decided by the owner on 28 December 2026:** a pause writes no handover, a failed run always writes one, `fail` and `pause` are the only two commands for a run that does not finish, and all workflows use the same steps (decision `workflow-runs-end-through-close-fail-or-pause`).

**Why `pause` and not `stop`:** the run stays open and continues later. The owner sees the same word: the answer `Stop` becomes `Pause`.

**A question alone is not a pause.** While the chat is open and waits for an answer, the run keeps its lock. `bkit workflows pause` runs when the owner chooses `Pause`, or when nobody is there to answer.

**Correction to the third bullet:** since the issue was written, the reply no longer goes to the Failure Path. It ends the run without saving its record (`Context`).

### Success Criteria

The issue has seven outcomes. All seven are kept word for word, although the template asks for five.

- Design, plan, build, debug and ship carry the same Failure Path and the same Pause Path, word for word apart from names, paths and the documents the helper reads. A test compares them.
- A failed run in any of the five has a current `{workflow}-handover.md`, pushed with the record. The issue gets one comment with the error and the handover.
- A pause in any of the five starts no helper and writes no handover. The run stays `IN_PROGRESS`, and the next run resumes at the same question.
- A build whose plan has to change pauses from any step, also before its first Decision Pause, and the issue is not marked as failed.
- Each ending is one engine call. It releases the lock last, and releases it even when the push or the comment fails.
- `bkit workflows handover` no longer exists, and nothing calls it.
- The helper is called `bkit-utility-failure-handover` on every host, and no workflow, prompt or bkit doc names `bkit-debug-abort-handover`.

### Process Sketch

- **WHEN** a step of any phase workflow fails **→ THEN** the helper writes the handover, and one `bkit workflows fail` call records the failure, pushes the record, posts one comment and releases the lock.
- **WHEN** a manager can still rescue the failed run **→ THEN** nothing is undone, written or released until the manager has declined.
- **WHEN** the owner answers `Pause` **→ THEN** one `bkit workflows pause` call saves and pushes the record, sets `bkit:question` and releases the lock, with no comment and no handover.
- **WHEN** nobody can answer an open question **→ THEN** the same call also posts the question and the resume line, once.
- **WHEN** the owner says in a build that the plan has to change **→ THEN** the build pauses at that step, and the next build checks the changed plan before it goes on.
- **WHEN** the push fails or the branch has an open pull request **→ THEN** the record stays in the run's folder, everything else still happens, and the final message says so.
- **WHEN** the helper wrote nothing **→ THEN** the failure is still recorded and pushed, and the comment says that the handover is missing.

### Concrete Example

**Setup:** The owner runs `/bkit-plan` for a feature with an issue on GitHub. The plan's reviews are done, the run holds its lock, and `bkit:plan` is on the issue.

**Steps:**

1. The run asks whether a risky check may run, with `"pause" ends here; the next run resumes here.` → The owner replies `pause`.
2. `bkit workflows pause` saves the step log and the reviews, pushes them, sets `bkit:question` and releases the lock → The issue gets no comment, because the owner knows the question.
3. The next day the owner runs `/bkit-plan` again → The run continues at Step 6 and asks about the same check.
4. The owner says `Skip check`, and later the plan update fails twice → The helper writes `plan-handover.md`, and `bkit workflows fail` ends the run.

**Outcome:** The issue carries `bkit:failed` and one comment with the error and the handover. The branch on GitHub holds the step log, the reviews and `plan-handover.md`. The lock is gone, so another run can start.

### Edge Cases

The first 14 rows are the issue's, word for word. The rows after them are added by this plan. The issue counts its own steps: "step 3" in its row on a declined rescue is the manager check, which is part of step 2 of the Failure Path here.

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| The helper crashes or writes nothing | `fail` still runs. It saves the record, posts the error and says that the handover is missing. |
| A handover file from an earlier run or Stop is still there | It counts as missing when it is older than the start of this run. It is never posted again. |
| The chat dies after the helper and before `fail` | The run is still `IN_PROGRESS`. After 30 idle minutes another run takes over the lock and continues, as after a crash in any other step. |
| The push fails, or the branch has an open PR | The record stays in the run's folder. Comment, labels and lock release still happen, and the final message says that the record is not pushed. |
| The lock cannot be removed | Everything else is done, exit 5, and the final message says so. |
| Build with `publish=false` | `--no-push` keeps the record in the kept worktree, for `fail` and for `pause`. |
| Ship fails | The record lands on `dev` as one commit, as today. Ship's pause stays on the feature branch, as today. |
| The run works directly on `dev` | Only the run's own record lands, through a throwaway checkout, as today. |
| The manager declines to rescue the run | The helper writes the handover, then `fail --escalate-declined` runs. `fail` keeps its own check (exit 8), so a worker that skipped step 3 is still held. |
| The owner chooses `Pause` in the chat | No comment, because the owner knows the question and the answer. |
| The run pauses because nobody can answer | One comment with the open question and the resume line. A second pause at the same question posts nothing. |
| The owner says during a build that the plan has to change, and no question is open | The Pause Path. The next build resumes at the step it left, and reads the changed plan first. |
| The owner types `stop` instead of `pause` | It counts as `Pause`. |
| `Stop` before the run has started, a lock held by a healthy run, or `stop` in the design interview | Unchanged, and still called stop. None of them pauses a run. |
| An old handover sits in a fresh checkout, so its file time is newer than the run's start | It counts as missing, because Git shows no change to it since the last commit. |
| A failed rebase is undone after the error text and new log rows were written | The error text stays as written, and no row of `status.jsonl` is lost. |
| `gh` cannot say whether the branch has an open pull request | Exit 80 before any row, commit, comment or label is written. The workflow looks it up through MCP and runs the same call again with `--open-pr`. |
| A call that pushes no feature branch: a failed ship, a shared checkout such as `dev`, `--no-push`, a run without a lock, or `auto` | Nobody is asked about an open pull request, so exit 80 cannot come up. |
| A workflow other than build calls `pause` with no open question, or the run is already over | Refused, and nothing is written. |
| The file given to `pause --question-file` is not a regular file in the run's session folder | Refused, and nothing is written. |
| The lock cannot be removed and the push also failed | Exit 5, and the message names both. |
| Something unexpected breaks after the failure row is written | The error is logged, and the lock is still released. |
| Build fails or pauses before it knows whether it may publish | `--no-push`, as with `publish=false`, because the branch may have to stay local. |
| `dev` refuses the record of a failed ship | The lock is still released, and the message names the record that is not saved on `dev`. |
| The helper leaves a handover that still holds `PENDING` text | It counts as missing and is not posted. |
| The engine cannot write to the tracker on this host | The workflow posts the printed comment file and sets the printed labels through the tracker MCP, as today. |
| A run failed before it had a lock or a log folder | Only the last call runs, without the flags that have no value yet. It posts the failed step and the label, and writes no handover, row or commit. The comment holds no error text, as today, because there is no log folder for the error file. |
| A run that waits during an upgrade still offers `Stop` | Read as `Pause`, as Q2 option A describes. |
| A debug or ship run paused before the upgrade, and its question stands only in the old handover | The run still waits, and its workflow asks the question again. What `bkit workflows waiting` shows until then is Q4. |
| A chat that is open during the upgrade still holds the old workflow text and calls `workflows handover` | The command is unknown, so the record of a stop is not pushed. It stays in the run's worktree. The old text's own next step releases the lock, or the lock expires after 30 idle minutes, and the next run resumes. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test. The rows from the issue keep their words. One of them is replaced: `counters escalate` outside a managed run routes to `fail`. The Failure Path no longer calls that command, so the row on `fail --prepare` tests the same behaviour where it now happens.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| The decision commands print the `Pause` option and no `handoverShow` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| A `Pause` on a question about a guard file stores no approved files | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| A typed `stop` counts as `Pause` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| A run that waits during an upgrade and still offers `Stop` is asked again with `Pause` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| A `Pause` that the engine took without asking leaves the question open in a live session | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `bkit upgrade` renames the helper in a project's own model choices | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| `bkit upgrade` removes the old helper file on all five hosts | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 2 |
| The harvest counts handovers under the old and the new helper name | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 2 |
| The renamed helper may still record deferred work | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 2 |
| `pause` saves the record, sets the label, releases the lock and leaves the run open | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |
| `pause` posts the open question only when nobody answered, and only once | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |
| `pause` releases the lock when the push fails | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |
| `pause` releases the lock when the comment fails | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |
| `pause --no-push` keeps the record in the worktree and leaves the remote unchanged | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 3 |
| `pause` is refused for a finished run, and outside build without an open question, and writes nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `pause` stops with exit 80 before any write when the open pull request is unknown | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `pause` refuses a question file outside the run's session folder and writes nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| A secret in the question reaches neither `status.jsonl` nor the comment | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `pause` records the start of the owner's wait when none is open, with the kind of the question that is open now | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `pause` with a lock it cannot remove does everything else, exits 5 and names a failed push too | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 3 |
| `pause` works for a build with no open question | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
| `waiting` does not report a build that paused because its plan has to change | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 4 |
| `waiting` shows the question that `pause` recorded and never reads a handover file | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 4 |
| `status resume` prints `planPause` for a build that paused because its plan has to change, also after the setup steps that every resume repeats, and keeps the step it left | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 4 |
| `fail --prepare` goes on outside a managed run: it cleans the error text, undoes the rebase and lists the files | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `fail --prepare` asks the manager inside a managed run before it undoes or lists anything | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `fail --prepare` keeps the error text and the run's new rows when it undoes a rebase | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| The later `fail` still records `rebase-conflict` after `fail --prepare` undid a rebase that left no marker | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 5 |
| `fail` pushes the record with the handover and posts one comment | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| `fail` finishes without a handover, and with an old one, and says it is missing | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| A handover that still holds `PENDING` text counts as missing | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| `fail` releases the lock last, also when the push fails | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| `fail` releases the lock last, also when the comment fails | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| `fail --no-push` keeps the record in the worktree and leaves the remote unchanged | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| A failed ship lands one commit on `dev`, and a refused landing still releases the lock and names the unsaved record | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 6 |
| A refused `fail` has written nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| An old handover counts as missing after a fresh checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| `fail` accepts `auto` without a run and quotes its error file from `.worktrees/bkit-error-auto.md` | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| `fail` with a lock it cannot remove does everything else, exits 5 and names a failed push too | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| `fail` still releases the lock when an unexpected error follows the failure row | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| The five workflows carry the same Failure Path and the same Pause Path | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| Every `Pause` answer in the five workflows leads to the Pause Path | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| `bkit-auto` fails through `workflows fail` and starts no helper | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| A build whose plan has to change takes the Pause Path from any step, and on resume it checks the changed plan without a `steps finish` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| The questions offer `Pause`, and no option or reply line promises a handover | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 7 |
| `fail` records which run its handover belongs to (only with answer B to Q80 of #1374) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 8 |
| No workflow, prompt, `manage` file or doc names `workflows handover`, and the command is gone | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |
| No workflow, prompt or bkit doc names `bkit-debug-abort-handover` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 9 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**What changes for a project that uses bkit:**

- The helper `bkit-debug-abort-handover` is renamed to `bkit-utility-failure-handover`, because every workflow uses it, not only debug.
- `bkit workflows handover` is removed, with all its flags. The workflows are its only callers, and an upgrade replaces them together with the engine. A chat that is open during the upgrade still holds the old text (`Edge Cases`).
- `bkit workflows fail` and `bkit workflows pause` push unless they get `--no-push`. The old command pushed only with `--push`. Build passes `--no-push` in the same two cases in which it pushes nothing today.
- The answer `Stop` becomes `Pause` in every question that a running workflow asks. `bkit decisions route` prints `pause` in place of `stop`.
- `bkit workflows fail` prints `handoverMissing` in place of `handoverNeeded`. It now also commits, pushes, and releases the lock last.
- `bkit decisions counts` and `bkit decisions check` no longer print `handoverShow`.
- `bkit workflows waiting` no longer prints `handover`, because a pause writes none.
- Every failed run starts the helper once. For design and plan this is new. This repository's logs hold 13 such failures.
- A lock that cannot be removed is named in the final message and by exit 5, no longer in the comment on the issue. The failure row and the statistics no longer record the cause `lock-failed` for it, because they are written before the lock is released. They still record that cause for a lock that another run holds.
- `bkit workflows waiting` shows at most the question's title for a debug or ship run that paused before the upgrade (Q4).

**New names:**

<!-- prettier-ignore -->
| Name | Kind | Meaning |
| --- | --- | --- |
| `bkit workflows pause` | command | Ends a run that the same workflow resumes later |
| `--prepare` | flag of `bkit workflows fail` | Does the work before the helper writes the handover (Q3) |
| `--no-push` | flag of both commands | Keeps the record in the worktree and pushes nothing |
| `--question-file` | flag of `bkit workflows pause` | The file with the open question, when no decision file holds it |
| `--session-dir` | flag of `bkit workflows pause` | The run's session folder, in which the question file must lie. `fail` has this flag today |
| `bkit-utility-failure-handover` | helper | Writes the handover of a failed run |
| `handoverMissing`, `planPause` | output fields | No current handover was found. The run paused because its plan has to change |
| `question` | field of the row `question-handover` | The text of the open question |
| `docs({fid}): {workflow} paused bkit [skip ci]` | commit subject | The saved record of a pause |

**Sensitive-file changes:** `NOT YET APPROVED`. The owner approved the behaviour, not this list of files. Each line below needs the owner's yes before the build changes the file.

- `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`: the shared Failure Path and Pause Path, and the reply `pause` to the question about a risky check
- `.bkit/core/workflows/bkit-build.md`: both paths. § Decision Pause: the option `Pause` in place of `Stop` in steps 2, 3, 4 and 6 (with `loop` = `Pause` and `record` = `pause`), and steps 7 and 8 lead to the Pause Path. § Resume with `planPause`, and a pause for a plan that has to change. The helper's new name
- `.bkit/core/workflows/bkit-debug.md`: both paths. `Pause` in place of `Stop` in § Loop Question steps 2 to 4, the CI-run question and the sensitive-file question, and § Loop Question steps 5 and 6 lead to the Pause Path. The helper's new name
- `.bkit/core/workflows/bkit-ship.md`: both paths. § Merge Question: `Pause` in place of `Stop` in steps 1 and 2, and steps 3 and 4 lead to the Pause Path. The helper's new name
- `.bkit/core/workflows/bkit-auto.md`: a Failure Path with one `bkit workflows fail` call
- `.bkit/core/prompts/bkit-debug-abort-handover.md`: moved to `.bkit/core/prompts/bkit-utility-failure-handover.md`, without the owner-Stop case
- `.bkit/instructions.md`: the shared clauses of both paths, the reply line and the helper's name in the prompt lists
- `.bkit/core/engine/commands/workflow/workflows.ts`: `scrubFailureFiles` also accepts one exact file for `auto`, `.worktrees/bkit-error-auto.md` in the main checkout. The manager check of `fail` also runs under `--prepare`. `waitingPause` knows `Pause`, and `stop` as the same word, so neither counts as an answer
- `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` and `.bkit/core/engine/commands/workflow/status.ts`: the readers of the owner's answers know `Pause`, and `stop` as the same word. A `Pause` stores no approved guard files, and an automatic `Pause` settles nothing in a live session
- `.bkit/core/engine/commands/workflow/summary.ts`: a manager's `Pause` on a guard-file question does not count as an approval of these files, as `Stop` does not today
- `.bkit/core/engine/commands/workflow/branches.ts`: `openPrNumber` is exported. The push rules stay as they are
- `.bkit/core/engine/ledgers/telemetry.ts` and the writers table in `.bkit/core/.bkit/jsonl.md`: the helper's new name in the list of agents that may record deferred work
- `.bkit/core/engine/audits/workflows/`: `workflow-shape.test.ts`, `ship-invariants.test.ts`, `question-option-format.test.ts`, `sensitive-files.test.ts`, `owner-wait-rows.test.ts`, `language-server-switch.test.ts`, `counter-prose-audit.test.ts` and `skip-ci-subject-audit.test.ts`. Each one checks the new steps, words or commit subject in place of the old ones, and no check becomes weaker. `owner-wait-rows.test.ts` checks that build's Pause Path calls `bkit workflows pause`, and a test of that command checks the row that the old prose wrote
- `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: the expected record line of debug's sensitive-file question holds `B) Pause` in place of `B) Stop`. Its checks on who may answer stay as they are
- `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: `LOOP_CHOSE` is `A) Pause` in place of `A) Stop`. Its verdict checks stay as they are
- `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: the waiting runs it builds get a `question-handover` row with the question and lose the field `handover`. What the cloud gate must decide for each of them stays the same
- `.bkit/core/engine/commands/workflow/workflows.test.ts`, `workflows.integration.test.ts` and `workflows-close.test.ts` in the same folder: existing cases check `fail` and `pause` in place of `workflows handover`, the new order with the lock released last, `handoverMissing` in place of `handoverNeeded`, and that `fail` accepts `auto`. The cases on refused pushes, open pull requests, shared checkouts and the managed hand-off stay
- `.bkit/core/engine/commands/workflow/decisions.test.ts`, `open-decision.test.ts`, `review.integration.test.ts`, `summary.test.ts`, `plans.test.ts` and `status.test.ts` in the same folder: a case that compares text the engine writes expects `Pause`. A case with a decision file or row written by hand keeps `Stop`
- `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/render/trackers.test.ts` with the snapshots: the helper's new name and the new steps
- `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md`: the line that forbids `workflows handover --push` forbids `fail` and `pause` without `--no-push`
- `dist/**`, `.bkit/version` and the installed copies on all five hosts: rebuilt from the files above
- `.bkit/core/engine/commands/workflow/counters.ts` and `.bkit/core/engine/commands/workflow/worktrees.ts`: one comment each that says `Stop`, above `continuedByOwner` and above `rebuildFromRow`, says `Pause`. A comment change only: no code in either file changes

**Not changed:** the CI workflows, `.husky/pre-push` and the word limits in `scripts/gate/bkit-text-ceiling.json`. The workflows stand exactly at their limit today, so Task 7 has no room to add words. **If** it passes a limit → the build stops and gives the manager the exact old and new counts. The manager may approve that raise within the rule in `.agents/rules.md` § Manager Rules (at most 250 words per issue). Above that, the owner decides.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Model choices:** May `bkit upgrade` rename the helper in a project's own model choices? A project can pick its own model for each helper. After the rename, a choice made under the old name matches nothing: bkit reports it as unknown and uses the default model. The fix is one entry in the list of renamed helpers (`RENAMED_AGENTS` in `.bkit/core/engine/install/modules/core.ts`), a test and a row in `docs/migrations.md`. In this repository it rewrites one file, `.bkit/prompts.md`. → The owner decides, because only the owner approves a migration.
  - A) Rename it during the upgrade — the project's choice keeps working, for one more entry in an existing migration
  - B) Leave it — nothing is migrated, and each project fixes its own row after the warning
  - Recommended: A) Rename it — step 7: bkit did the same for `bkit-build-plan-execute`, and the upgrade matches the old name by exact text
  - Default if unanswered: the plan stops at Gate 1 until you answer, because the rule `bkit migrations` needs your yes first. The tasks are written for A. With B, the entry, its test, its matrix row and the row in `docs/migrations.md` leave Task 2
- **Q2 — Runs that wait during the upgrade:** What happens to a run that waits at a question which still offers `Stop`? The engine reads that word in the decision file and in the step log. With no care, a loop question would come back without an explanation for its option, or the resumed run would fail. In this clone's `dev`, five runs read as open and hold 15 such decision files. None of these five waits, because their issues are closed. Two runs in other worktrees do wait at a question with `Stop` (30 December 2026): `1334-owner-waits-idle` and `1435-close-remaining-gaps`. → The owner decides, because the rule `bkit migrations` allows no fallback to an old name without approval.
  - A) Read `stop` as `Pause` in one place — a typed `stop` has to count as `Pause` anyway, so the same function reads the old option too, and no file is rewritten
  - B) Rewrite the waiting runs during the upgrade — the engine reads one word only, but an upgrade cannot reach a run that waits on another branch, worktree or computer
  - C) Do nothing — every waiting question has to be answered before the upgrade, or its run fails when it resumes
  - Recommended: A) One reader — step 3 rules out B, because an upgrade cannot reach those branches, and step 4 lowers C, goal "Runs finish unattended"
  - Default if unanswered: the plan stops at Gate 1 until you answer, because the same rule needs your yes first. The tasks are written for A. With B or C, a typed `stop` still counts as `Pause`, and the test on a waiting question leaves Task 1
- **Assumption, Q3 — Preparing a failure** (answered by the manager, 30 December 2026: A)**:** One call, `bkit workflows fail --prepare`, does three of the issue's steps before the helper writes the handover: it cleans the error text, asks whether the manager takes over, undoes an unfinished rebase and lists the files left behind, always in that order. In the issue's order the rebase is gone before the manager can rescue the run. Step: 4, goal "Engine over agents". Runner-up: B, three steps in the workflows, in the corrected order. It lost because it needs two more calls in each of five workflows, and an agent can get the order wrong. Evidence: decision `1375-one-preparing-call-before-the-failure-handover`. An owner answer overrides it. → With B, Task 5 changes `bkit counters escalate` instead, and Task 7 writes the three steps.
- **Assumption, Q4 — Old question texts** (answered by the manager, 30 December 2026: A)**:** bkit no longer shows the full text of a question when a debug or ship run paused before the upgrade. Such a run kept its question only in its old handover. It still waits, and its workflow asks the question again when it resumes. Until then `bkit workflows waiting` shows at most the question's title. No run log on this branch holds a pause of that kind. Step: 1, the rule `bkit migrations`, which keeps old layouts out of the engine. Evidence: `.agents/rules.md` § Repo Authoring. An owner answer overrides it. → With B, `waitingPause` in Task 4 also reads the file that the old row's field `handover` names, with one more test and matrix row.
- **Assumption, Q5 — A wrong step number in debug** (answered by the manager, 30 December 2026: B)**:** This plan does not correct the step number that debug records when it stops on its own at its loop question (5, where the question names 6). The issue does not ask for it (`Scope discipline`), and the number changes nothing in how a run behaves. Step: 1. Evidence: `docs/failures.jsonl`, key `debug-loop-question-records-step-5-for-automatic-stop-engine-says-6`, which stays open. An owner answer overrides it. → With A, Task 7 also sets `LOOP_STEP` to 6 in § Loop Question of `bkit-debug.md`.
- **Assumption** `[check this first]`**:** Nothing commits between the helper and `bkit workflows fail`, so Git shows the new handover as a change. → If something commits there, `fail` calls a good handover missing and does not post it.
- **Assumption** `[check this first]`**:** `git rebase --abort` restores tracked files, so `fail --prepare` can put back the error text and add the lost rows of `status.jsonl` afterwards. → If the undo keeps such files, the step adds nothing. If it fails half-way, the error text in the comment can be old.
- **Assumption:** #1374 lands first, with answer A or B to its question Q80 (https://github.com/cbartens/bkit/issues/1374#issuecomment-8227214127). → With A, Task 8 falls away as a whole: #1374 then judges a handover by its dates, and a handover written before the failure row passes that check. With B, Task 8 moves the row that #1374 adds to `bkit workflows handover` into `fail`. Without Task 8 the row would disappear with the command.
- **Assumption:** a wait for the owner opens on an `owner-pause` row, also after #1334 lands. → `bkit workflows pause` writes that row when a question is open and no wait is. If #1334 opens waits on another row, `pause` has to write that one, or the time figures count the wait as idle.
- **Assumption:** the row type `question-handover` in `status.jsonl` keeps its name. → #1211 writes it when a run stops at a question, and a new name would make open runs lose their place, or need a migration.
- **Assumption:** the step label `abort-handover` in the `bkit context diff` call becomes `failure-handover`. → No engine code outside the tests names it. If a script outside this repository filters on it, that filter finds nothing.
- **Assumption:** no ledger rows on a pause. → A paused run holds its open failures and deferred work in its own files, and its later steps record them. If the run never resumes, those rows are missing.
- **Assumption:** finished answers keep the word `Stop`. → The engine never rewrites `status.jsonl`. A reader that knows only `Pause` would count an old `Stop` as a normal answer, so all readers use the one function of Q2.
- **Assumption:** the name `Decision Pause` stays for the build step that asks a question. → The build keeps running there until the owner chooses `Pause`. A new name would change many files with no effect on a run.
- **Assumption:** the manager's question about its own limit keeps `Stop` (`counters.ts`). → That answer ends the run as failed, so `Pause` would be wrong.
- **Assumption:** a plan that changes during a paused build keeps the numbers and the ticks of its finished tasks. → A finished task that gets a new number is built again, and a new task under an old number can be skipped. The same is true today when a plan changes between two runs.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

- **Smallest approach: remove only the helper call from the three Stop steps.** It leaves out the handover for failures, a pause for design and plan, and the shared steps. It gives up five of the seven success criteria. The plan does not take it, because the owner chose the larger change (decision `workflow-runs-end-through-close-fail-or-pause`, issue § Smallest fix).
- **The issue's six failure steps as written.** Rejected for one preparing call (Q3): step 4, goal "Engine over agents". The order of three of the steps has one right answer.
- **`bkit counters escalate` prints `fail` outside a managed run** (the issue's Task 2). Dropped: with Q3 answered A no workflow calls that command on the Failure Path, so the change would serve no success criterion. `bkit workflows fail` already skips the manager check when no managed run is active. With answer B to Q3 the change comes back into Task 5.
- **Judge a handover by its file time alone** (the issue's edge case). Extended: step 3, because a fresh checkout gives an old file a new time (decision `1375-current-handover-is-an-uncommitted-one`).
- **Read an open question from the run's rows alone** (the issue's Task 1). Extended with `--question-file`: step 3, because two of debug's questions write no row when nobody can answer (decision `1375-open-question-text-comes-from-a-file`).
- **Send a paused build back to Step 4 for good.** Rejected: step 4, goal "Quality code out". Step 7 takes the first group with an open task that its log does not show as done, so a group with finished code but no verification could be passed over (decision `1375-plan-pause-resumes-where-it-stopped`).
- **Rename the commit subject `aborted`.** Not taken: it would change a guard test for no success criterion. A pause gets its own subject, because a paused run is not aborted.
- **Move the error file into the session folder.** Not taken: step 7. Two decisions already place it, `958-failure-error-file-in-log-folder` and `958-auto-error-file-in-worktrees-folder`, and `fail` can read it at both places. A failure before the log folder exists therefore posts no error text, as today.
- **Let the old command write the field `question` until it goes.** Not taken: step 6. The cases that need it move to `pause` in Task 4, so the old command gets no change that is deleted again.
- **For a later phase:** #1382 saves the run's files before the commit. The shared function `saveRunRecord` from Task 3 is the one place where it can do that.

## Out of Scope

The first five rows are the issue's items, word for word. The last row comes from the manager's notes.

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Reading the handover. #1374 puts it into the next run's input file. | `Exempt`: this plan writes and pushes the handover, and the next run's input is another job. `docs/deferrals.jsonl`, key `1375-oos-reading-the-handover` | #1374 |
| What a handover says, apart from the removed owner-Stop case. | `Exempt`: the sections stay useful as they are. Key `1375-oos-handover-content` | A follow-up issue, when a reader misses something |
| The manager of a managed run. #1366 lets it restart from its notes without a handover. | `Exempt`: the manager is not one of the five workflows. Key `1375-oos-manager-of-a-managed-run` | #1366 (closed) |
| Which questions pause a run, and who may answer them. The one addition is a build whose plan has to change. | `Exempt`: the plan changes how a run pauses, not when. Key `1375-oos-which-questions-pause-a-run` | A follow-up issue |
| The successful ending. #1377 gives it one command, `bkit workflows close`. | `Exempt`: a run that finishes uses neither new command. Key `1375-oos-successful-ending` | #1377 |
| Saving run logs outside Git | `Exempt`: the record stays in the branch, as today. Key `1375-oos-run-logs-outside-git` | #1382 |

## Suggested Scope Expansion

None of these is in the plan. Each one joins only through a decision of the owner.

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| `bkit workflows waiting` uses workflow names from `status.jsonl` without checking them | `docs/deferrals.jsonl`, key `1211-unattended-runs-wait-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2061-c2059dc1` (`LOW`) | Task 4: `waitingPause` stops reading the handover file, which removes the path part of the finding | Close the row after Task 4 if its other part is gone too, else keep it deferred |
| Debug records step 5 for an automatic `Stop`, and the engine says step 6 | `docs/failures.jsonl`, key `debug-loop-question-records-step-5-for-automatic-stop-engine-says-6` | Task 7 edits the same block in `bkit-debug.md` § Loop Question | Leave it out (Q5, answered by the manager): the issue does not ask for it, and the row stays open |
| A refused ship FAILED record is lost with a cloud container | `docs/deferrals.jsonl`, key `639-refused-ship-failed-record-lost-in-cloud-container` (`LOW`) | Task 6: `fail` lands ship's record | Keep deferred: it needs a place to store the record outside the container |
| A resume that runs Step 3 again moves the resume point back to Step 4 | Audit finding `friction-21`, #1196 | Task 4: `status resume` | Keep deferred: it is one line in `step-table.ts` with its own test. A finished Step 4 moves the resume point in the same way, so the check on `planPause` runs only `tests plan-check`, which writes no step row |
| `decisions apply --by=rerun` always credits the owner | Audit finding `friction-66`, #1196 | Task 1 edits the same file | Keep deferred: it is about who answered, not about how a run ends |
| The comment in `bkit-cloud.yml` calls a paused run an "answered handover", and the one in `.husky/pre-push` names the "abort handover" | Found while planning | Task 9 updates the other documents | Keep as they are: both are protected files, the text is only a comment, and the behaviour stays right |
| The Failure Path drops the feature id and the month while they are not held (first half of Task 3 of #1430) | #1430 | Task 7 rewrites the same text | Nothing more to add: this plan's own edge case on a run without a lock needs the same flags dropped, so Task 7 does it. #1430 then drops that half |
| `hasOpenOwnerPause` ends a wait only on an `owner-answer` row, not on a `decision-answer` row | #1334, `decisions.ts` | Task 1 edits the same file, and Task 3 writes the `owner-pause` row | Keep separate: it decides which answers count, not how a run ends |
| Git calls time out under load in the tests of `bkit workflows handover` | `docs/failures.jsonl`, key `workflows-test-flush-refused-twice-git-timeout-under-load`, #1328 | Task 9 moves these cases | Keep separate: #1328 finds the cause. The row's test name goes out of date when the cases move |

## Security & Privacy

- [ ] **User Input** — the new flags are checked before anything is written: `--open-pr` is a number or `none`, `--question-file` is a regular file in the run's session folder, and `--worktree` is a checkout of this repository. The question goes through the same cleaning as the output of `bkit workflows waiting` before it is stored or posted. Task 3 builds both checks on the question and tests them.
- [ ] **PII** — the comment of `fail` quotes the error text only after `scrubFailureFiles` has cleaned it. The error files stay at today's places. For `auto` alone the function also accepts `.worktrees/bkit-error-auto.md` in the main checkout, by its exact path. Every other check on that file stays.

The other rows do not apply: no new route, database table, role, redirect, webhook, secret or environment variable. Three limits stay as they are: neither command pushes to a branch with an open pull request, a shared checkout lands only the run's own record, and `fail` keeps its own manager check (exit 8).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and the manifest and lockfile are in sync. This plan adds no package.
- [ ] **Dependency Versions:** outdated dependencies and the toolchain and stack CLI versions are checked. `pnpm bkit:deps:outdated` names `lint-staged`, `oxlint`, `@types/node`, `cross-spawn` and `vite`, and none of them blocks this build. Node 24.24.0, pnpm 10.34.9, `gh` 2.102.0 and Git 2.56.0 meet what `package.json` asks for.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to the files is confirmed, and missing user information is listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** the relevant `docs/knowledge.jsonl` and `docs/decisions.jsonl` rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index (a missing or starter-only document never stops the plan), and the plan's strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** #849, #1374, #1316, #1334 and #1401 have landed on `dev`, and this branch has merged them. Then check each task's function, heading and step names again before the first test is written.

### Conditional

- [ ] **Secrets & Env Vars:** not triggered, because the plan adds no credential.
- [ ] **Schema State:** the `status.jsonl` row `question-handover` is checked against `.bkit/core/.bkit/workflows.md` § `status.jsonl` — workflow state SoT, which holds its shape. There is no database.
- [ ] **Architecture & UI:** the new prompt sits where `docs/architecture.md` § File placement puts specialist prompts. There is no UI.
- [ ] **Observability:** each new log line follows `docs/observability.md` § `[bkit-workflows]` prefix.
- [ ] **Deployments & Setup:** the commits of both endings carry `bkit [skip ci]`, and the push rules for a branch with an open pull request follow `docs/deployments.md`.
- [ ] **Notifications:** not triggered, because the plan adds no alert.

### 🔒 Gate 1: Prerequisites Check

Only a recorded owner `decision-answer` row counts as reviewed.

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` box records owner review and does not stop the build.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` box records owner review and does not stop the build.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` box records owner review and does not stop the build.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — one prompt moves, commands change | `docs/architecture.md` § File placement | covered | None. The engine code stays in `.bkit/core/engine/`, the prompt in `.bkit/core/prompts/`. |
| Technology | `docs/technology.md` | yes — engine code and compiled output | `docs/technology.md` § Conventions | covered | None. `dist/` is rebuilt with the source, and the installed copies are refreshed. |
| Security | `docs/security.md` | yes — tracker comments, saved error text, word limits | `docs/security.md` §§ Trust boundaries, Workflow comment ownership, Word ceiling update | covered | None. |
| Testing | `docs/testing.md` | yes — every task | `docs/testing.md` §§ Tiers this project has, Which tier does a behaviour need?, Test first, Authoring rule test coverage, Key test files | covered | Its rows on `workflows handover`, on the owner Stop and on the changed test files are updated in Task 9. |
| Observability | `docs/observability.md` | yes — new log lines | `docs/observability.md` §§ Log Format, `[bkit-workflows]` prefix | partial | The section lists only `close`. Task 9 adds the lines of `fail` and `pause`. |
| Data schema | `docs/data-schema.md` | yes — one status field | `docs/data-schema.md`, the `Status` rows, and `.bkit/core/.bkit/workflows.md` § `status.jsonl` — workflow state SoT | partial | Only the second file describes `question-handover`. Task 3 adds the new field there. |
| Deployments | `docs/deployments.md` | yes — push rules and the FAILED landing | `docs/deployments.md`, the sentences on a refused ship FAILED flush and on `[skip ci]` heads | covered | Both name the old command or the abort handover. Task 9 updates them. |
| Migrations | `docs/migrations.md` | yes — Q1 | `docs/migrations.md`, the row on `bkit-build-plan-tasks` | covered | Task 2 adds a row, when Q1 is answered A. |
| Authoring | `.bkit/authoring.md` | yes — workflows, prompt and docs | `.bkit/core/.bkit/authoring.md` § Human questions | covered | It holds the `Stop` option and its example. Task 7 changes both. |
| Design | `docs/design.md` | no — no UI | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The feature uses the run's step log `status.jsonl`. It adds one optional field and no row type. Only answer B to Q80 of #1374 brings a further row, whose shape #1374 defines.

### Data Schema Usage

- **Input (Read):** `workflow-started.at`, `owner-pause`, `owner-answer`, `decision-counts`, `decision-answer`, `question-handover`, `step-done`
- **Output (Write):** `workflow-failed`, `question-handover`, `owner-pause`, `run-commits`, `engine-action` (the posted comment), and the `outcome` row in `.bkit/stats.jsonl`

### Data Schema Changes

- **ADD:** `question-handover.question` (optional text): the open question, when no decision file holds it. A build that paused because its plan has to change has neither a question nor an open decision file.
- **REMOVE:** `question-handover.handover`, because a pause writes no handover. An old row that has the field is still read, and the field is ignored.
- **ADD (output only, not stored):** `planPause` in `bkit status resume`, and `handoverMissing` in `bkit workflows fail` in place of `handoverNeeded`.
- **Only with answer B to Q80 (Task 8; this line goes with that task):** the row that ties a failure handover to its run, written by `fail`.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Save and push a run's record | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'function handoverVerb\|landFailedRecord\|appendRunCommits'`, `git grep 'workflows handover'`, `docs/capabilities.md` | `handoverVerb` does all of it and also posts | EXTEND | Its saving part becomes the function `saveRunRecord`, which `pause` and `fail` share. |
| End a failed run in one call | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'function failVerb\|failState\|deriveFailureCause\|scrubFailureFiles'` | `failVerb` records, posts and labels, and it pushes nothing | EXTEND | It calls `saveRunRecord` and releases the lock last. |
| Prepare a failure (clean, manager check, undo, list) | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'abortRebase\|strayPaths\|checkEscalateCap'`, `git grep 'counters escalate'` | `failVerb` holds the first three, and `handoverVerb --list-stray` the last | EXTEND | A `--prepare` flag of `failVerb` runs the four in order. |
| Know before the first write whether a pull request is open | `.bkit/core/engine/commands/workflow/branches.ts` | `grep -n 'openPrNumber'` | `openPrNumber`, private, called inside `pushBranch` | EXTEND | It is exported, and both endings ask before they write. |
| One comment with the error and the handover | `.bkit/core/engine/commands/workflow/issues.ts` | `grep -n 'function buildComment'`, `git grep 'Workflow Handover'` | `buildComment` takes one kind and a `bodyFile` | EXTEND | `kind: failure` adds the handover section when a handover is given. |
| Resume a build whose plan had to change | `.bkit/core/engine/commands/workflow/status.ts` | `grep -n 'verificationRecovery\|resumePoint'` in `status.ts` and `step-table.ts` | `bkit status resume` finds the step and knows other special cases | EXTEND | One more output field, `planPause`. |
| Read the answer `Pause`, and `stop` as the same | `.bkit/core/engine/commands/workflow/open-decision.ts` | `grep -n 'Stop'` over the engine's workflow commands | Separate patterns and word checks in `open-decision.ts`, `decisions.ts`, `summary.ts` and `workflows.ts`, `isAutomaticStop` (also used by `status.ts`), and `optionAnswer` | EXTEND | One exported function replaces the patterns, and `isAutomaticStop` finds both words. |
| Know that nobody answered, and time the wait | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'owner-pause\|hasOpenOwnerPause\|headlessRun'` over the engine's workflow commands | `hasOpenOwnerPause` in `decisions.ts`, `headlessRun` in `runtime.ts`, and `ownerStops` in `time-split.ts`, which reads the rows | EXTEND | `pauseVerb` uses the first two and writes the row that the third one already reads. |
| Refuse an unfinished handover | `.bkit/core/engine/commands/workflow/workflows.ts` | `grep -n 'placeholderLines'` | `placeholderLines` in `steps.ts` finds leftover `PENDING` lines | EXTEND | `failVerb` calls it. |
| Write a failure handover in any workflow | `.bkit/core/prompts/bkit-utility-failure-handover.md` | `git grep 'abort-handover'`, `ls .bkit/core/prompts`, `docs/capabilities.md` | `.bkit/core/prompts/bkit-debug-abort-handover.md` does the job under the old name | NEW | Reason (c): the candidate is a `Supersession Inventory` `DELETE`. The file moves with `git mv`, because the owner decided the new name. |
| Keep a project's model choice after the rename | `.bkit/core/engine/install/modules/core.ts` | `grep -n 'RENAMED_AGENTS'` | `RENAMED_AGENTS` and `migrateModelOverrideAgentNames` | EXTEND | One more entry (Q1). |
| Count handovers in the harvest | `scripts/harvest/bkit-harvest.mjs` | `git grep 'debug-abort-handover' scripts` | The table counts the old name only | EXTEND | It adds the counts of both names, because old runs keep the old one. |
| The same Failure Path and Pause Path in five workflows | `.bkit/instructions.md` | `grep -n 'failure-path\|workflow-stop\|check-harm-stop'` | The shared clauses `workflow-stop-route`, `workflow-stop-writes-handover` and the two `workflow-review-check-harm-stop` clauses | EXTEND | The clauses carry the new text, and old wording goes under `retired`. |

## Architecture & Component Changes

**Ledger rows:** `1375-one-preparing-call-before-the-failure-handover`, `1375-current-handover-is-an-uncommitted-one`, `1375-open-question-text-comes-from-a-file`, `1375-plan-pause-resumes-where-it-stopped`, `1375-oos-reading-the-handover`, `1375-oos-handover-content`, `1375-oos-manager-of-a-managed-run`, `1375-oos-which-questions-pause-a-run`, `1375-oos-successful-ending`, `1375-oos-run-logs-outside-git`

### Database Migrations

None. bkit has no database. The one file migration is the subject of Q1.

### How a run ends

**Failure Path, the same steps in all five workflows:**

1. Write the error text to the workflow's error file, where it lies today (`Error files` below). **If** no log folder is held → write no file. **If** the lock token or the worktree is not held → step 5.
2. Run `bkit workflows fail --prepare`. It cleans the error files, asks whether a manager takes over (exits 3, 8 and 17, routed as today), undoes an unfinished rebase or merge, and lists the files outside the run's logs. It writes no row and releases nothing. **If** the manager declines or the owner stops the rescue → run it again with `--escalate-declined`, so that the undo and the list still happen, and keep that flag for step 5.
3. Remove the listed files that this run left behind by mistake, never on a shared branch.
4. Write the run's diff, then start `@bkit-utility-failure-handover`. **If** it fails → go on.
5. **If** `SUMMARY_VERDICT` = FAIL → read the summary file now, because ship's landing can remove the worktree. Run `bkit workflows fail --post` once. Exits 3, 6, 8, 17 and 80 were refused before any write and are routed as today. Every other exit goes to step 6.
6. **Skip if** `ISSUE_ID` is empty. **If** `tracker.done` = false → post the comment from `commentFile` through the tracker MCP. **If** `labelsWrite.done` = false → apply the printed labels and state through the tracker MCP.
7. End with the final message. Line 1 is the no-issue warning, when one was emitted. Then comes the summary word for word when `SUMMARY_VERDICT` = FAIL, then the printed `message`, and last `Next step:` when one is held. **STOP**.

**Pause Path, the same steps in all five:**

1. **If** a question is open and no decision file holds it → write it to `{SESSION_DIR}/open-question.md`, whether or not somebody answered. A build whose plan has to change has no question.
2. Run `bkit workflows pause --post` once. Exit 80 is routed as on the Failure Path.
3. Apply step 6 of the Failure Path to the printed comment and labels.
4. End with the final message: the no-issue warning as line 1 when one was emitted, the resume line, the printed `message`, and last `Next step:` when one is held. **STOP**.

**Flags of one workflow:** the steps stay the same word for word, because each workflow names its own flags in one line in front of them:

- **All workflows:** drop each flag whose value is not held yet: `--fid`, `--month`, `--token`, `--worktree`, `--session-dir`, `--error-file`, `--stderr-file` and `--next-step`. The engine refuses a placeholder without a value, and then the issue would never hear about an early failure.
- **Build:** add `--no-push` to `fail` and to `pause` while `PUBLISH` is false or not held yet.
- **Debug and ship:** `--max-exceeded`, as today. **Ship:** `--pr`, as today.

**Error files** stay where two decisions put them (`958-failure-error-file-in-log-folder` and `958-auto-error-file-in-worktrees-folder`): `{LOG_DIR}/{workflow}-error.md` in design, plan, build and debug, `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-error.md` in ship, and `.worktrees/bkit-error-auto.md` in auto. Without a log folder, `--error-file` is dropped.

**Failure Path of `bkit-auto`:** write the error text to `.worktrees/bkit-error-auto.md`, with the last 20 lines of a failed command's error output in the same file, run `bkit workflows fail --workflow=auto --post` once, then steps 6 and 7. It holds no summary, so that part of step 7 does not apply.

**Order inside `fail`:** the refusals, a rebase that is still open, the failure row and the statistics row, commit and push, the comment, the labels, the receipt of the comment, and last the lock, the session folder and the marker files. After the refusals, the last three run even when an earlier part fails or throws an unexpected error. From the failure row on, the lock no longer keeps another run out, because `liveReason` in `locks.ts` counts the lock of a finished run as free. That is no worse than today, where the lock goes before the row, and `releaseLock` leaves a lock alone that a new run has taken.

- **Refusals of `fail`, all before the first row:** wrong flags (`--post` without `--step-number` included), the manager check with a missing episode or setting, and an open pull request that is unknown.
- **`commentFile`** lies in the `tmp/` folder of the checkout that the call runs from, not in the session folder, so the workflow can still read it after `fail` has removed the session folder.

**Order inside `pause`:** the refusals (wrong flags, a question file that fails its checks, run over, no question outside build, open pull request unknown), the `owner-pause` row, the `question-handover` row once per pause, commit and push, the comment when nobody answered, the label, the receipt, and last the lock. The label, the receipt and the lock release also run when an earlier part fails.

- **`owner-pause`:** `pause` writes the row when a question is open and no wait is open yet. The time figures count a wait for the owner only from this row. It carries the `reason` and `point` of the question (`merge` for ship's Merge Question, `loop` for debug's Loop Question, else `decision`), so that who may answer stays the same. A build paused for its plan gets no such row, because no answer would ever close it.
- **Where `reason` comes from:** `loop` or `merge` only when both are true, else `decision`, which only the owner may answer:
  - The automatic `decision-answer` of that point (`debug.fix`, `debug.soak` or `ship.merge`) is newer than the last finished step.
  - The text in `--question-file` holds the question title that this answer recorded (`Q1 — Fix`, `Q1 — Soak` or `Q1 — Merge`). The file alone decides nothing, because the Pause Path writes it for these questions too. Debug's CI-run question and sensitive-file question have other titles, so an earlier loop answer in the log never lets the manager answer them.
- **Did somebody answer?** `pause` reads it from the run before it writes its own rows, and needs no flag. In an unattended run (`headlessRun`) nobody did. In a live session somebody did when an `owner-answer` row, or a `decision-answer` row by the owner or the manager, comes after the newest row that opened a question or finished a step (`owner-pause`, `decision-counts`, an automatic `decision-answer`, `step-done`). An answer to an earlier question therefore never hides a later one that is still open.

**When a call asks about an open pull request:** only when it would push a feature branch. A failed ship, a shared checkout, `--no-push`, a run without a lock and `auto` never ask. Ship's pause pushes its feature branch, so it asks.

### Engine commands

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** the file exists and holds every function named here.
- `saveRunRecord` (new function, taken out of `handoverVerb`): feature branch, shared checkout, ship's landing on `dev`, and `--no-push`, which leaves the record in the kept worktree and links nothing. It also saves the receipt of the comment.
- `pauseVerb` (new) and the spec `pause` in `workflowsCommand`, with the flags `--workflow`, `--fid`, `--issue`, `--month`, `--token`, `--worktree`, `--no-push`, `--open-pr`, `--label`, `--question-file`, `--session-dir` and `--post`. `--session-dir` names the folder that `--question-file` must lie in, and `pause` does not delete it. `pause` hides no field in its text output, so the exact list in `text-omit-audit.test.ts` stays as it is.
- `failVerb`: the order above, with `--prepare`, `--worktree`, `--no-push` and `--open-pr`. It prints `handoverMissing`, `message` and what `handoverVerb` prints about the push. `--max-exceeded` stays, because it records why the run failed.
- `failVerb` counts a handover as current only when Git shows it as uncommitted, it is not older than the run's start, and `placeholderLines` finds no `PENDING` line in it. Any other handover counts as missing.
- `failState`: it reads the lock's holder before it writes the row, and releases the lock after the comment. A lock that cannot be removed then shows in exit 5 and the message, no longer in the comment, which is already posted.
- `abortRebase` under `--prepare`: when it undoes a rebase or merge, it leaves `.rebase-failed` in the run's log folder, also when none was there, so that the later call still records `rebase-conflict`.
- `waitingPause`: the question comes from the decision file, the `question` field, the last `owner-pause` row, or the last `decision-answer` row, in that order, and never from a handover file. A build paused for its plan is not reported as waiting. An unattended job does not go on by itself after such a pause: the gate in `bkit-cloud.yml` starts no agent while the issue carries `bkit:question` without a recorded answer. A person removes the label and starts the build again once the plan has changed.
- What marks a wait: a `question-handover` row after the last finished step, or the receipt of its comment (`engine-action`). A decision file with an open question marks one too, as today. An `owner-pause` row alone marks none, as today, because the chat that asked may still be open. A handover file marks none.
- `workflowName` accepts `auto` for `fail` only. `scrubFailureFiles` accepts one more file for `auto` alone: `.worktrees/bkit-error-auto.md` in the main checkout.
- `handoverVerb`, its spec and the output field `handover` of `waiting` go.
- Whatever `handoverVerb` prints when the task starts stays in the output of both endings, for example `localDev` from #849.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `openPrNumber` exists and is private. It is exported.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** `buildComment` exists. `kind: failure` adds the link and the text of the handover under `### Workflow Handover`, or the line that it is missing.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** `bkit status resume` exists. It prints `planPause`: true when the newest `question-handover` row of an open build has no question, no decision is open and no step followed, apart from the setup steps that every resume repeats (`build-start-workflow` and `build-worktree-setup`, marked `setup` in `step-table.ts`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`, `open-decision.ts`, `summary.ts`, `status.ts`

- **Existence Check:** all four exist and read or print `Stop`.
- The option is `Pause — the run waits here; the next run resumes here`. `decisions route` prints `pause`, and `handoverShow` goes.
- One exported function in `open-decision.ts` says whether an answer or option is `Pause`, and reads `stop` as the same (Q2). Every reader of that word uses it:
  - `open-decision.ts`: `isAutomaticStop`, `itemProblem` (the options of the loop question) and `routeProblem`
  - `decisions.ts`: `debugLoopQuestion` and `applyRecommendations`, and in `decisionsCommand` the commands `counts`, `apply` (the check on the network allowlist and the list of approved guard files), `record` and `route`
  - `summary.ts`: `earlierGuardFix` and the two checks on guard files in `buildSummary`
  - `workflows.ts`: the four patterns in `waitingPause`
- `isAutomaticStop` becomes `isAutomaticPause` and finds both `Pause — recommended; applied without asking`, which the engine writes from now on, and the same row with `Stop` from an older run. If it knew only one word, a pause that nobody chose would count as an answer, and the next live session would not ask the question again. `status.ts` uses it under the new name.
- The code of `counters.ts` stays unchanged: `formatEscalateOwnerQuestion` keeps `Stop`, and its internal `recommend: "stop"` is never shown. Only the comment above `continuedByOwner` changes its word, and in `worktrees.ts` only the comment above `rebuildFromRow`.

### Workflows, prompt and shared wording

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`

- **Existence Check:** all five exist, each with a `Failure Path` section.
- Both paths, as above. These places lead to the Pause Path:
  - **Design** Step 8 and **plan** Step 6: the answer to the question about a risky check.
  - **Build:** § Decision Pause steps 7 and 8, and a plan that has to change, at any step. `PAUSE_HANDOVER_SHOW` goes. When `planPause` is true, § Resume runs only the command of Step 4 sub-step 1 (`tests plan-check`), not that sub-step's own route. It writes no step row, so the resume point stays. Exit 0 → the printed step. Any other exit → the Pause Path again.
  - **Debug:** § Loop Question steps 5 and 6, the CI-run question in Step 2 and the sensitive-file question in Step 6, asked or not.
  - **Ship:** § Merge Question steps 3 and 4.
- These places change the word `Stop` to `Pause`, together with the values they compare. Without them a paused build would run on, because the engine prints `pause` where the workflow waits for `stop`:
  - **Build** § Decision Pause: the default effect and every option list in step 2, the automatic answer and `loop` = `Pause` in step 3, the owner's answer in step 4, and the loop answer and `record` = `pause` in step 6.
  - **Debug:** § Loop Question steps 2 to 4 (with `LOOP_CHOSE` = `A) Pause`), the option and the reply line of the CI-run question, and the option, the reply line and the `--runner-up` text of the sensitive-file question.
  - **Ship** § Merge Question: the automatic answer and `--chose="A) Pause"` in step 1, and the question, the options, the recommendation and the reply line in step 2.
- Unchanged: `Stop` in Step 1 of every workflow, a lock held by a healthy run, and the design interview.

#### [MODIFY] `.bkit/core/workflows/bkit-auto.md`

- **Existence Check:** the file exists. Its Failure Path is one `bkit workflows fail --workflow=auto` call in place of the comment and the label call, and it starts no helper. The fallback through the tracker MCP stays.

#### [new] `.bkit/core/prompts/bkit-utility-failure-handover.md`

- **Reuse Check:** `Reuse Inventory` row "Write a failure handover in any workflow", reason (c).
- The old prompt under its new name, for failures only. It says that the failure row is not in the step log yet and that the error file names the cause. Its headings and its limit of 500 tokens stay.

#### [DELETE] `.bkit/core/prompts/bkit-debug-abort-handover.md`

- Replaced by the new name.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists. Clauses for both paths, the reply line `"pause" ends here; the next run resumes here.`, and the helper's new name in every list of prompts. The pattern `bkit-utility-*` now matches the helper too, so each such list is checked: the helper carries the same rules as before.

### Install, ledgers and harvest

#### [MODIFY] `.bkit/core/engine/install/modules/core.ts`, `.bkit/core/engine/ledgers/telemetry.ts`, `scripts/harvest/bkit-harvest.mjs`

- **Existence Check:** `RENAMED_AGENTS`, `DEFERRAL_WRITERS` and the column `Abort handovers` exist.
- The entry of Q1, the new writer name, and the sum of both names under the heading `Failure handovers`.

### Places the issue does not list

<!-- prettier-ignore -->
| Place | Why it matters | Task |
| --- | --- | --- |
| `scripts/harvest/bkit-harvest.mjs` | It counts by the old helper name, so the number would fall to 0 with no error | 2 |
| `scripts/harvest/fixtures/five-hosts-stats.md` | It is a stored report with the heading `Abort handovers` three times, and the harvest test compares the new report with it | 2 |
| `.bkit/core/engine/tools/instructions.test.ts` | It opens the old prompt by path | 2 |
| `.bkit/core/.bkit/jsonl.md`, the writers table | `telemetry.test.ts` compares it with `DEFERRAL_WRITERS`, so both change in one task | 2 |
| `.bkit/core/engine/render/trackers.test.ts` and the five files in `.bkit/core/engine/render/__snapshots__/` | They hold the helper's name and the rendered old steps | 2 (name), 7 (steps) |
| `owner-wait-rows.test.ts`, `language-server-switch.test.ts` and `counter-prose-audit.test.ts` in `.bkit/core/engine/audits/workflows/` | They check the old step numbers and the old handover call. `counter-prose-audit.test.ts` also reads the recommended `Stop` in `decisions.ts` | 7, and 1 for that last case |
| `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Two of its cases run the engine's loop question, and the others read the workflow text | 1 (engine), 7 (text) |
| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | It holds debug's record line with `B) Stop` word for word | 7 |
| `.bkit/core/engine/commands/workflow/summary.ts` and `status.ts` | They also read the word `Stop` | 1 |
| `docs/data-schema.md` | It describes what a `Stop` stores | 1 |
| `.bkit/core/.bkit/README.md` | It describes the recommended `Stop` and its handover | 7 |
| `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts` | It names the old command beside two commit subjects, and the pause adds a third | 3 (new subject), 9 (old command) |
| `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | It builds waiting runs with a `handover` field, and one of them is found only through the handover file | 4 |
| `.bkit/core/engine/commands/workflow/workflows-close.test.ts` | It calls `workflows handover --list-stray` once and expects `handoverNeeded` | 6, and 9 for that call |
| `.bkit/core/.bkit/cloud.md` | It names the old command and tells the reader to answer on the "decision/handover" | 9 |
| `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md` | They forbid `workflows handover --push` by name. bkit does not generate them, so each one is edited | 9 |
| Generated copies on all five hosts: `.claude/`, `.cursor/`, `.opencode/`, `.codex/agents/bkit-debug-abort-handover.toml`, `.agents/skills/` and `.agents/plugins/bkit/` | The upgrade writes them and has to remove the old helper file on each host | 4 and 9, the last task of each group |

History keeps the old names: `CHANGELOG.md`, `docs/decisions.jsonl`, `docs/deferrals.jsonl`, `docs/failures.jsonl`, `docs/plans/**`, `docs/audits/**`, `.bkit/stats.jsonl`, `.bkit/stats.md` and `.bkit/issues.jsonl`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts` (`bkit workflows handover`) | `pauseVerb`, `failVerb` and `saveRunRecord` in the same file | DELETE | The workflows are its only callers, and an upgrade replaces them together with the engine. |
| `.bkit/core/prompts/bkit-debug-abort-handover.md` | `.bkit/core/prompts/bkit-utility-failure-handover.md` | DELETE | The owner decided the new name, because every workflow uses the helper. |
| The describe block `owner Stop writes full handover` in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | `the five workflows carry the same Failure Path and Pause Path` and `every Pause answer leads to the Pause Path` | DELETE | A pause writes no handover, so the block checks steps that no longer exist. |
| The tests of `bkit workflows handover` in `.bkit/core/engine/commands/workflow/workflows.test.ts` | The same cases against `fail` and `pause` | DELETE | Task 4 moves the cases on a waiting question, and Task 9 moves every other case that `saveRunRecord` still serves. Only the cases of flags that are gone are removed. |
| The clause `workflow-review-check-harm-stop-line` in `.bkit/instructions.md` | The clause of the shared reply line | DELETE | Its text would be the same as the new reply line. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `.bkit/core/.bkit/workflows.md` | § Failure Path, § Decision Pause, § Ask points, § Concurrency lock, § Comment Lifecycle, § Rebase Conflict Tiering, the label tables, the commit subjects and the `question-handover` rows |
| `.bkit/core/.bkit/authoring.md` | § Human questions: the `Pause` option, the reply line and the example. The example that quotes the helper's file name |
| `.bkit/core/.bkit/cli.md` | The commands `fail` and `pause`, no `handover` (generated by `pnpm cli:sync`) |
| `.bkit/core/.bkit/cloud.md` | The two sentences on `workflows handover` and on answering a waiting run |
| `.bkit/core/.bkit/jsonl.md` | The helper's new name in the writers table, and `Stop` in the answer rules |
| `.bkit/core/.bkit/pipeline.md` | The helper's new name, and that it runs after every failure |
| `.bkit/core/.bkit/prompts.md` | Every row that names the helper |
| `.bkit/core/.bkit/trackers.md` | The rows on the waiting handover and on the abort handover |
| `.bkit/core/.bkit/README.md` | The paragraph on ask points: a recommended `Pause` ends the run without a handover |
| `docs/data-schema.md` | `Stop` in the `guardFiles` row becomes `Pause` |
| `docs/deployments.md` | The refused ship FAILED landing and the `[skip ci]` heads name `workflows fail` |
| `docs/testing.md` | The rows of the changed test files |
| `docs/observability.md` | § `[bkit-workflows]` prefix: the lines of `fail` and `pause` |
| `docs/migrations.md` | One row for the renamed helper (Q1 answered A) |
| `docs/decisions.jsonl` | Four rows, written with this plan |

## Rollback Strategy

Code-only — `git revert` sufficient.

<!-- prettier-ignore -->
| Axis | Action | Notes |
| --- | --- | --- |
| **Code** | `git revert` of the landing commit on `dev`, then `pnpm build` and `bkit upgrade` in this repository | The old engine still reads the new rows, because `question-handover` keeps its name and ignores the new field. |
| **Risk window** | A run that is open while bkit goes back | A run paused with `Pause` reads as answered to the old engine, which knows only `Stop`. Finish or pause open runs before a rollback. |
| **Model choices** | Rename the row in `.bkit/prompts.md` back by hand | Only for a project that chose its own model for the helper (Q1 answered A). |

## Agent Execution Runbook

**Implementation Tasks:**

<!-- bkit:group 1 start -->

### TASK GROUP 1: The word, the helper's name and the pause

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Teach the engine the word `Pause`
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: one exported function that knows `Pause`, and `stop` as the same word, for answers and for option lists (Q2). `itemProblem` and `routeProblem` use it. A question that still offers `Stop` is shown again with `Pause`
  - **UPDATE:** `isAutomaticStop` in `.bkit/core/engine/commands/workflow/open-decision.ts`: rename it to `isAutomaticPause`, and let it find the automatic answer with either word, so that a pause that nobody chose never counts as an answer in a live session
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the option becomes `Pause — the run waits here; the next run resumes here`, the questions say `Pause here instead of …`, the route and the `record` value `stop` become `pause`, and `handoverShow` goes from `decisions counts` and `decisions check`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: every reader that `Architecture & Component Changes` names uses the shared function. A `Pause` stores no approved guard files and passes the check on the network allowlist, as `Stop` does today
  - **UPDATE:** `earlierGuardFix` in `.bkit/core/engine/commands/workflow/summary.ts`: use the shared function in place of its own pattern
  - **UPDATE:** `buildSummary` in `.bkit/core/engine/commands/workflow/summary.ts`: the same for its two checks on guard files
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: call `isAutomaticPause`
  - **UPDATE:** `waitingPause` in `.bkit/core/engine/commands/workflow/workflows.ts`: the shared function in place of its four patterns
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.ts`: the comment above `continuedByOwner` says `Pause` in place of `Stop`. A comment change only
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.ts`: the comment above `rebuildFromRow` says `Pause` in place of `Stop`. A comment change only
  - **UPDATE:** `docs/data-schema.md`: `Stop` in the `guardFiles` row becomes `Pause`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: `Stop` in the answer rules becomes `Pause`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: the cases on text that the engine writes (loop question, options, recommendation, automatic answer, route, `handoverShow`) expect the new words. The cases with a decision file or a row written by hand keep `Stop`, as proof that the old word is still read
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: the cases stay on `Stop` as that proof. The case on an automatic answer in a live session runs with both words
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the same rule. Only a case that compares text the engine writes changes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/review.integration.test.ts`: the same rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: the same rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/plans.test.ts`: the same rule
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: the same rule
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: `LOOP_CHOSE` becomes `A) Pause`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: the case that reads the recommended option in `decisions.ts` expects `Pause`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: the two cases on debug's loop question run `bkit decisions counts --loop=soak` and expect `Pause`. The cases on workflow text stay until Task 7
  - **DONE WHEN:** the five tests below pass, the loop question offers `Pause`, and no reader in these files matches the word `Stop` by its own pattern. `Stop` stays in `formatEscalateOwnerQuestion`. With answer B or C to Q2, the shared function knows `stop` only as a typed answer, and the seeded cases change to `Pause`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `prints the Pause option and no handoverShow` fails on the old option and field being printed
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `a Pause on a guard-file question stores no approved files` fails on the files being stored as approved
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a typed stop counts as Pause` fails on the answer matching no option
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a waiting question that still offers Stop reads as Pause` fails on the question being shown with the option `Stop`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `an automatic Pause leaves the question open in a live session` fails on the question counting as answered

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Rename the helper to `bkit-utility-failure-handover`
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **CREATE:** `.bkit/core/prompts/bkit-utility-failure-handover.md`: the old prompt moved with `git mv`, for failures only. Remove the owner-Stop case, its output section and the caller's resume line. Say that the failure row is not in the step log yet
  - **DELETE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: the old name
  - **UPDATE:** `DEFERRAL_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`: the new name
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the new name in the writers table, in the same task, because `telemetry.test.ts` compares the two lists
  - **UPDATE:** `RENAMED_AGENTS` in `.bkit/core/engine/install/modules/core.ts`: the entry from the old to the new name, only when the owner answered Q1 with A
  - **UPDATE:** `docs/migrations.md`: one row for that entry
  - **UPDATE:** `.bkit/instructions.md`: the new name in every list of prompts. The pattern `bkit-utility-*` now matches the helper too, so check that it carries the same rules as before
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the helper's name where it is started, so that no commit starts a missing helper
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: every row that names the helper
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: the column adds the counts of both names, under the heading `Failure handovers`
  - **UPDATE:** `scripts/harvest/fixtures/five-hosts-stats.md`: the heading `Abort handovers` becomes `Failure handovers` in its three tables, and nothing else, because the harvest test compares the new report with this stored one. `.gitignore` names the folder, so a plain `rg` skips the file
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: the path of the prompt in the case on the output cap
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the helper's name in the existing cases. Their steps stay until Task 7
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: the helper's name in the case on the owner Stop, then refresh the snapshots
  - **DONE WHEN:** the four tests below pass, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no difference, `pnpm test:harvest` passes, and the old prompt file is gone
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `renames the failure handover helper in Model Overrides` fails on the old name staying in the row
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `upgrade removes the old failure helper file on every host` fails on the old helper file still being there on each of the five hosts
    - `scripts/harvest/bkit-harvest.test.mjs` `counts handovers under the old and the new helper name` fails on the runs of the new name not being counted
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `the failure handover helper may write deferrals` fails on the new name being refused as a writer

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add `bkit workflows pause`
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/security.md`: § Workflow comment ownership
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: move the code that saves and pushes the record into `saveRunRecord`, and call it from there until Task 9 removes the command
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: the command `pause` with the flags and the order in `Architecture & Component Changes`. The label, the receipt and the lock release run also when the push or the comment fails. A lock that cannot be removed gives exit 5, and the message names it and a failed push
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: `pause` checks `--question-file` before it writes anything. The file must be a regular file directly in the session folder of `--session-dir`, opened without following a link. Its text is cleaned like the output of `bkit workflows waiting` before it goes into the row or the comment
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: `pause` finds out from the run whether somebody answered, and writes the `owner-pause` row when a question is open and no wait is, both as `Order inside pause` describes. The row's `reason` is `loop` or `merge` only under the two conditions there, else `decision`
  - **UPDATE:** `hasOpenOwnerPause` in `.bkit/core/engine/commands/workflow/decisions.ts`: export it, so that `pause` uses the same rule for an open wait. The rule itself stays
  - **UPDATE:** `openPrNumber` in `.bkit/core/engine/commands/workflow/branches.ts`: export it, so that `pause` asks before it writes, and only when it would push a feature branch
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `question-handover` rows get the field `question` and lose `handover`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts`: the commit subject of a pause joins the list of subjects that carry `bkit [skip ci]`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the ten tests below pass, and one `pause` call saves the record, sets `bkit:question`, posts the question only when nobody answered, and releases the lock last, also when the push or the comment fails
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause saves the record, sets the waiting label, releases the lock and leaves the run open` fails on the command `pause` being unknown (exit 2), so nothing is pushed and the lock stays
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause posts the open question once, and only when nobody answered` fails on the command `pause` being unknown, so no comment is posted. One case has an owner's answer to an earlier question, and the question is still posted
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause releases the lock when the push or the comment fails` fails on the command `pause` being unknown, so the lock is still held
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause --no-push leaves the remote unchanged` fails on the command `pause` being unknown, so no pause row is kept in the worktree
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `pause refuses a run that is over, and a run other than a build with no question` fails on the command `pause` being unknown, so the refusal does not name the run as over or the question as missing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `pause has written nothing when the open pull request is unknown` fails on the command `pause` being unknown, with exit 2 in place of 80
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `pause refuses a question file outside the session folder` fails on the command `pause` being unknown, so the refusal does not name the file
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `pause removes a secret from the question before it stores or posts it` fails on the command `pause` being unknown, so no cleaned question is in `status.jsonl` or in the comment
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `pause records the start of the owner's wait when none is open` fails on the command `pause` being unknown, so no `owner-pause` row is written. The cases check `reason`: `loop` for debug's open loop question, and `decision` for an unattended debug run at its sensitive-file question with an earlier loop answer in the log
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `pause names a lock it cannot remove, and a failed push too` fails on the command `pause` being unknown, with exit 2 in place of 5 and no message about the lock

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Find a paused run again without its handover
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need?
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: a build may call `pause` with no open question, because its plan has to change
  - **UPDATE:** `waitingPause` in `.bkit/core/engine/commands/workflow/workflows.ts`: take the question from the decision file, the `question` field, the last `owner-pause` row or the last `decision-answer` row, never from a handover file. A `question-handover` row after the last finished step, or the receipt of its comment, marks the wait, and an `owner-pause` row alone does not. Do not report a build paused for its plan as waiting: a person removes the label `bkit:question` and starts an unattended build again once the plan has changed, and `bkit-cloud.yml` stays as it is. The output field `handover` of `bkit workflows waiting` goes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: `status resume` prints `planPause`. It ignores the setup steps that every resume repeats, because their rows are written again after the pause and before the build asks
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: the existing cases that expect the handover text as the question, the field `handover`, or a handover file as the mark of a wait. They call `pause` or seed a `question-handover` row with `question`, and check the same routing
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: the waiting runs get a `question-handover` row with `question` and no field `handover`. The routing case on an answered debug wait gets the row it lacks today
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm bkit:generate`, which also rebuilds `dist/`, the snapshots and the installed copies. A unit test compares the command list with the engine, so the gate of this group needs it
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** the three tests below pass, no code reads a handover file to find a question, and `pnpm bkit:gate:static-unit-integration` passes for the group while the workflows still call the old command
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a build pauses with no open question` fails on the command `pause` being unknown, so no pause row is written. It then checks that `waiting` does not report that build
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting shows the recorded question and never a handover file` fails on the text of a handover file being shown as the question
    - `.bkit/core/engine/commands/workflow/status.test.ts` `a build paused for its plan names the plan check on resume` fails on `planPause` being absent. It seeds the rows of both setup steps after the pause, as a real resume writes them

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: The failure, the five workflows and the old command

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Prepare a failure in one call
  - **READ:** `docs/security.md`: § Trust boundaries
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: `--prepare` cleans the error files, runs the manager check, undoes an unfinished rebase or merge, and lists the stray files with `strayPaths`, in that order. It writes no row and releases nothing. With `--escalate-declined` it passes the manager check and does the rest
  - **UPDATE:** `abortRebase` in `.bkit/core/engine/commands/workflow/workflows.ts`: under `--prepare`, keep the error files and add back the rows of `status.jsonl` that the undo dropped. Leave `.rebase-failed`, and write it when the undone rebase or merge had none, so that the later `fail` still records the cause
  - **DEPENDS ON:** 3
  - **DONE WHEN:** the four tests below pass, and one `fail --prepare` call leaves the run open, its lock held and its tree without an unfinished rebase
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --prepare goes on outside a managed run` fails on the flag `--prepare` being unknown (exit 2), so the rebase is still open and no file is listed
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --prepare stops in a managed run before it undoes or lists anything` fails on the flag `--prepare` being unknown, with exit 2 in place of 8
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --prepare keeps the error text and the run's new rows when it undoes a rebase` fails on the flag `--prepare` being unknown, so the rebase is still open
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail records the rebase conflict that fail --prepare undid` fails on the flag `--prepare` being unknown, so the first of its two calls exits 2

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Let `bkit workflows fail` finish the whole failure
  - **READ:** `docs/security.md`: § Trust boundaries
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the order inside `fail`, with `--worktree`, `--no-push` and `--open-pr`. Ship lands its record on `dev` through `landFailedRecord`, as `--flush` does today. Print `handoverMissing` in place of `handoverNeeded`
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: every refusal comes before the first row. That includes `--post` without `--step-number`, which is refused only after the state is written today. Ask about an open pull request only when the call would push a feature branch
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: a handover is current only when Git shows it as uncommitted, it is not older than the run's start, and `placeholderLines` from `steps.ts` finds no `PENDING` line in it. This is the correction that the row `ship-handover-posted-with-pending-text` in `docs/failures.jsonl` asks for
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the lock's holder first, and release the lock and clear the marker files last, also after an unexpected error. A lock that cannot be removed gives exit 5, and the message names it and a failed push
  - **UPDATE:** `scrubFailureFiles` in `.bkit/core/engine/commands/workflow/workflows.ts`: for `auto` alone, also accept `.worktrees/bkit-error-auto.md` in the main checkout. The places of all other error files stay
  - **UPDATE:** `workflowName` in `.bkit/core/engine/commands/workflow/workflows.ts`: `fail` alone accepts `auto`, without a run
  - **UPDATE:** `buildComment` in `.bkit/core/engine/commands/workflow/issues.ts`: `kind: failure` adds the handover, or the line that it is missing. It links the handover only when the record was pushed
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the case that `fail` rejects `auto` now expects it to pass. The managed hand-off cases stay as they are. Of the ten tests below, only the one on `--no-push` passes a new flag. Today's command refuses an unknown flag before anything else, and the others would then fail for another reason than the one named
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows-close.test.ts`: the cases that expect the old order or `handoverNeeded`
  - **DEPENDS ON:** 3, 5
  - **DONE WHEN:** the ten tests below pass, and one `fail` call ends a failed run with or without a handover file. `commentFile` can still be read after the session folder is gone
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail pushes the record with the handover and posts one comment` fails on the record not being pushed
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail finishes without a current handover and says it is missing` fails on the comment not naming the missing handover, for no file, an old file and a file with `PENDING` text
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail releases the lock last, also when the push or the comment fails` fails on nothing being pushed, and on the lock being gone already when the comment is posted
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail --no-push leaves the remote unchanged` fails on the flag being refused, so no failure row is kept in the worktree
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a failed ship lands one commit on dev, and a refused landing still releases the lock` fails on no commit reaching `dev`, or on the message not naming the unsaved record
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a refused fail has written nothing` fails on a failure row being written although the open pull request is unknown or `--step-number` is missing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `an old handover counts as missing after a fresh checkout` fails on `handoverMissing` being absent from the output, and on the comment not saying that the handover is missing
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail accepts auto without a run` fails on `auto` being refused as a workflow name
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail names a lock it cannot remove, and a failed push too` fails on the output holding no `message` that names them
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail releases the lock when an error follows the failure row` fails on the lock being gone already when the error occurs. It checks that the lock is still held at that moment and gone at the end

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Give all workflows the same two endings
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **READ:** `docs/security.md`: § Word ceiling update
  - **UPDATE:** `.bkit/instructions.md`: one clause for each step of the Failure Path and the Pause Path. The clauses `workflow-stop-route`, `workflow-stop-writes-handover`, `workflow-stop-agent-fallback`, `workflow-stop-push-record`, `workflow-stop-release-lock`, `workflow-stopped-by-owner`, `workflow-no-workflows-fail`, `workflow-review-check-harm-stop` and `workflow-review-check-harm-stop-line` change or go, with the old wording under `retired`. The reply line is `"pause" ends here; the next run resumes here.` Then run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: both paths. The reply `pause` in Step 8 leads to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: both paths. The reply `pause` in Step 6 leads to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: both paths. § Decision Pause steps 7 and 8 lead to the Pause Path, and `PAUSE_HANDOVER_SHOW` and the second `owner-pause` write go, because `bkit workflows pause` writes that row. A plan that has to change leads to the Pause Path from any step. When `planPause` is true, § Resume runs only the command of Step 4 sub-step 1 (`tests plan-check`), which writes no step row. Exit 0 → the printed step, any other exit → the Pause Path again
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: § Decision Pause steps 2, 3, 4 and 6 use `Pause` in place of `Stop`, with `loop` = `Pause` and `record` = `pause`. The line in front of the two paths passes `--no-push` while `PUBLISH` is false or not held yet
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: both paths. § Loop Question steps 5 and 6, the CI-run question in Step 2 and the sensitive-file question in Step 6 lead to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: § Loop Question steps 2 to 4, the CI-run question and the sensitive-file question use `Pause` in place of `Stop`, with `LOOP_CHOSE` = `A) Pause`
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: both paths, with `Next step:` kept. § Merge Question steps 3 and 4 lead to the Pause Path. The summary verdict is read before the `fail` call
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: § Merge Question steps 1 and 2 use `Pause` in place of `Stop`, with `--chose="A) Pause"`
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: the Failure Path is one `bkit workflows fail --workflow=auto` call, with the error file at `.worktrees/bkit-error-auto.md`, the fallback through the tracker MCP and the no-issue warning
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: § Human questions, with the `Pause` option, the reply line and the example
  - **UPDATE:** `.bkit/core/.bkit/README.md`: the paragraph on ask points
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the cases of the old steps, and without the describe block `owner Stop writes full handover`. The two cases on a held build that never pushes stay and check `--no-push` on `fail` and `pause`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: the existing cases on the options and reply lines in the text of build's Decision Pause, debug's CI-run question, Loop Question and sensitive-file question, and ship's Merge Question
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts`: the expected `decisions record` line of debug's sensitive-file question holds `B) Pause` in place of `B) Stop`. Who may answer stays the same
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the cases on the flush and on the Merge Question
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: the new word and the Pause Path
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the case on Decision Pause step 7 checks that the Pause Path calls `bkit workflows pause`. The test of Task 3 on the owner's wait checks the row itself
  - **UPDATE:** `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`: the steps of the Failure Path
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: a headless `Pause` in the tests loop reaches the Pause Path
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: the case on the owner Stop, then refresh the five snapshots
  - **DEPENDS ON:** 1, 2, 4, 6
  - **DONE WHEN:** the five tests below pass, no workflow calls `workflows handover`, a run in progress offers `Pause`, no option or reply line promises a handover, and `pnpm bkit:text:ceiling check` passes. **If** a limit is passed → stop and give the manager the exact old and new counts, as `Breaking Changes & Naming Review` describes under `Not changed`. `Stop` stays in Step 1 and in the design interview
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the five workflows carry the same Failure Path and Pause Path` fails on the workflows having different steps, or on one of them lacking the tracker fallback, the summary after a FAIL verdict or the no-issue warning
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every Pause answer leads to the Pause Path` fails on design and plan ending without a pause call, and on build still waiting for `record` = `stop`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `auto fails through workflows fail and starts no helper` fails on the separate comment and label calls
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a build whose plan has to change pauses from any step and checks the plan on resume` fails on the build having no such route. It also checks that the route on `planPause` names `tests plan-check` and no `steps finish`
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `questions offer Pause and name no handover` fails on the old option text

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Record which run a failure handover belongs to (only with answer B to Q80 of #1374; with answer A, before the build starts, remove this task, its matrix row and the line `Only with answer B to Q80` in `Data Schema Integration`, and change `DEPENDS ON` of Task 9 to `7`)
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: write the row that #1374 defines, with its name and fields, when a current handover is saved with the record. Write no row when the handover is missing
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: it no longer writes that row
  - **DEPENDS ON:** 6
  - **DONE WHEN:** the test below passes, and the reader that #1374 adds finds the row that `fail` wrote
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail records the run its handover belongs to` fails on no such row being written

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** Remove `bkit workflows handover`, update the docs and try both endings
  - **READ:** `docs/testing.md`: § Key test files
  - **READ:** `docs/security.md`: § Trust boundaries
  - **DELETE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the command, its flags and its spec
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: move the cases that `saveRunRecord` still serves (refused landing on `dev`, open pull request, shared checkout, run commits) to `fail` and `pause`, and remove the cases of flags that are gone. The cases on a push that `dev` refuses can time out on a loaded machine. That is the known failure `workflows-test-flush-refused-twice-git-timeout-under-load` (#1328): run such a case again alone
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows-close.test.ts`: the call of `workflows handover --list-stray` becomes `workflows fail --prepare`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts`: the descriptions that name the old command name `fail`
  - **UPDATE:** `.claude/commands/manage.md`: the line that forbids `workflows handover --push` forbids `fail` and `pause` without `--no-push`
  - **UPDATE:** `.cursor/commands/manage.md`: the same line
  - **UPDATE:** `.opencode/commands/manage.md`: the same line
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same line
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same line
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the sections in `Documentation Updates`
  - **UPDATE:** `.bkit/core/.bkit/cloud.md`: the two sentences in `Documentation Updates`
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: the helper's name, and that it runs after every failure
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: the rows on both handovers
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: the example that quotes the helper's file name
  - **UPDATE:** `docs/deployments.md`: the refused ship landing and the `[skip ci]` heads
  - **UPDATE:** `docs/testing.md`: the rows of the changed test files
  - **UPDATE:** `docs/observability.md`: § `[bkit-workflows]` prefix, with the lines of `fail` and `pause`
  - **UPDATE:** `dist/cli.js`: run `pnpm bkit:generate`, which rebuilds `dist/`, `.bkit/core/.bkit/cli.md`, the snapshots and the installed copies. Then check that the old helper file is gone on all five hosts
  - **DEPENDS ON:** 7, 8
  - **DONE WHEN:** the two tests below pass, and `bkit check` passes. In a throwaway repository with the packed tarball installed, a failed plan and a failed build each leave a pushed handover and one comment, and a pause followed by a resume continues at the same question. The build's log quotes the output of that trial
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `nothing names workflows handover` fails on the command and its mentions still being there
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `nothing names bkit-debug-abort-handover` fails on the docs that still name it

<!-- bkit:task 9 end -->

<!-- bkit:group 2 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

**Integration Shape (advice):** one pull request or landing for both groups is needed. After Group 1 alone every gate passes, but the engine already prints `pause` while the build workflow still waits for `stop`, so a paused build would run on.

**Why each group's gate passes alone:** no test compares the words that the engine prints with the text of a workflow. Two test files check both, `counter-prose-audit.test.ts` and `question-option-format.test.ts`. They check the engine's option and the workflow's option in separate statements, so Task 1 changes the ones on the engine and Task 7 the ones on the text. Each task also changes the existing tests that it breaks, and the last task of each group rebuilds the generated files.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** the tests listed under `UPDATE:` in Tasks 1, 2, 3, 4, 6, 7 and 9 check the new behaviour. This project has no E2E tests.
- [ ] **Build Configuration:** `pnpm bkit:check:dist` passes, so `dist/` matches the source.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** both endings run against a real Git remote in a temporary folder: with a push, with a refused push, with `--no-push`, with a failed comment, and without a handover. A failed ship lands on `dev` there.
- [ ] **Shared wording:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no difference, and `pnpm bkit:lint:prose` and `pnpm bkit:text:ceiling check` pass.
- [ ] **Harvest:** `pnpm test:harvest` passes.
- [ ] **Run all tests:** `pnpm test` passes.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** Start a build, and answer `pause` at its first question. The issue shows `bkit:question` and gets no new comment. Start the build again: it asks the same question.
- [ ] **Step 2:** Tell a running build that the plan has to change. The run ends with `bkit:question` and without `bkit:failed`. Change the plan and start the build again: it checks the plan first, then goes on at the step it left.
- [ ] **Step 3:** Open an issue whose run failed after the change. It has one comment with the error and the handover, and the link opens the file on GitHub.
