# End Every Workflow The Same Way Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

Issue [#1375](https://github.com/cbartens/bkit/issues/1375), size L, planned in managed run #1147. There is no design document, so the issue text, its five comments and the manager's notes for this plan are the source. Of the December friction audit in the input, only finding `friction-28` belongs here.

**Settled by the owner** (`docs/decisions.jsonl`, keys `workflow-runs-end-through-close-fail-or-pause` and `owner-stop-writes-no-handover`): the commands `fail` and `pause`, a handover for every failure and none for a pause, the same steps in all workflows, `Stop` becomes `Pause`, and the helper's name `bkit-utility-failure-handover`.

**Where the code differs from the issue text** (checked on this branch, which has local `dev` merged in):

- **Design and plan no longer fail on `stop`.** Their question about a risky check releases the lock and ends the run. It does not save the record, push it or set the `bkit:question` label. Task 4 closes that gap.
- **The rebase cannot be undone before the manager is asked.** A run that the manager rescues still needs its conflict state. Task 2 asks first and undoes second, in one call.
- **The file time does not prove that a handover is current.** A fresh checkout gives an old file a new time. Task 2 uses Git as well.
- **The run's rows do not hold every open question.** Two of debug's questions write no row when nobody can answer. Task 1 lets `pause` take the text from a file.
- **More files name the old command, the old helper or the old answer than the issue lists.** `Architecture & Component Changes` names them.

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

The first 14 rows are the issue's, word for word. The rows after them are added by this plan.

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
| A workflow other than build calls `pause` with no open question, or the run is already over | Refused, and nothing is written. |
| The lock cannot be removed and the push also failed | Exit 5, and the message names both. |
| A run failed before it had a lock or a log folder | Only the last call runs. It posts the error and the label, and writes no handover, row or commit. |
| A run that waits during an upgrade still offers `Stop` | Read as `Pause`, as Q2 option A describes. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test. The rows from the issue keep their words. One of them is replaced: `counters escalate` outside a managed run routes to `fail`. The Failure Path no longer calls that command, so the row on `fail --prepare` tests the same behaviour where it now happens.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `pause` saves the record, sets the label, releases the lock and leaves the run open | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| `pause` posts the open question only when nobody answered, and only once | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| `pause` releases the lock when the push fails | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| `pause` works for a build with no open question | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 1 |
| `pause` is refused for a finished run, and outside build without an open question, and writes nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 1 |
| `status resume` prints `planPause` for a build that paused because its plan has to change, and keeps the step it left | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 1 |
| `fail` pushes the record with the handover and posts one comment | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| `fail` finishes without a handover, and with an old one, and says it is missing | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| `fail` releases the lock last, also when the push fails | Integration | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` | 2 |
| A refused `fail` has written nothing | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `fail --prepare` goes on outside a managed run, and inside one it asks the manager before it undoes anything | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `fail --prepare` keeps the error text and the run's new rows when it undoes a rebase | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| An old handover counts as missing after a fresh checkout | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `fail` accepts `auto` without a run and quotes its error file from the session folder | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 2 |
| `bkit upgrade` renames the helper in a project's own model choices | Integration | `.bkit/core/engine/install/modules/core.integration.test.ts` | 3 |
| The harvest counts handovers under the old and the new helper name | Unit | `scripts/harvest/bkit-harvest.test.mjs` | 3 |
| The renamed helper may still record deferred work | Unit | `.bkit/core/engine/ledgers/telemetry.test.ts` | 3 |
| The five workflows carry the same Failure Path and the same Pause Path | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| Every `Pause` answer in the five workflows leads to the Pause Path | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `bkit-auto` fails through `workflows fail` and starts no helper | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| A build whose plan has to change takes the Pause Path from any step and checks the changed plan on resume | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| The questions offer `Pause`, and no option or reply line promises a handover | Unit | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | 5 |
| The decision commands print the `Pause` option and no `handoverShow` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 5 |
| A typed `stop` counts as `Pause` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| A run that waits during an upgrade and still offers `Stop` is asked again with `Pause` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 5 |
| `fail` records which run its handover belongs to (only with answer B to Q80 of #1374) | Unit | `.bkit/core/engine/commands/workflow/workflows.test.ts` | 6 |
| No workflow, prompt, `manage` file or doc names `workflows handover`, and the command is gone | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |
| No workflow, prompt or bkit doc names `bkit-debug-abort-handover` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 7 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

**What changes for a project that uses bkit:**

- The helper `bkit-debug-abort-handover` is renamed to `bkit-utility-failure-handover`, because every workflow uses it, not only debug.
- `bkit workflows handover` is removed, with all its flags. The workflows are its only callers, and an upgrade replaces them together with the engine.
- The answer `Stop` becomes `Pause` in every question that a running workflow asks. `bkit decisions route` prints `pause` in place of `stop`.
- `bkit workflows fail` prints `handoverMissing` in place of `handoverNeeded`. It now also commits, pushes, and releases the lock last.
- `bkit decisions counts` and `bkit decisions check` no longer print `handoverShow`.
- `bkit workflows waiting` no longer prints `handover`, because a pause writes none.
- Every failed run starts the helper once. For design and plan this is new. This repository's logs hold 13 such failures.
- A lock that cannot be removed is named in the final message and by exit 5, no longer in the comment on the issue.

**New names:**

<!-- prettier-ignore -->
| Name | Kind | Meaning |
| --- | --- | --- |
| `bkit workflows pause` | command | Ends a run that the same workflow resumes later |
| `--prepare` | flag of `bkit workflows fail` | Does the work before the helper writes the handover (Q3) |
| `--question-file` | flag of `bkit workflows pause` | The file with the open question, when no decision file holds it |
| `bkit-utility-failure-handover` | helper | Writes the handover of a failed run |
| `handoverMissing`, `planPause` | output fields | No current handover was found. The run paused because its plan has to change |
| `question` | field of the row `question-handover` | The text of the open question |
| `docs({fid}): {workflow} paused bkit [skip ci]` | commit subject | The saved record of a pause |

**Sensitive-file changes:** `NOT YET APPROVED`. The owner approved the behaviour, not this list of files. Each line below needs the owner's yes before the build changes the file.

- `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`: the shared Failure Path and Pause Path, and the reply `pause` to the question about a risky check
- `.bkit/core/workflows/bkit-build.md`: both paths, § Decision Pause steps 7 and 8, § Resume with `planPause`, and a pause for a plan that has to change
- `.bkit/core/workflows/bkit-debug.md`: both paths, § Loop Question steps 5 and 6, the CI-run question and the sensitive-file question
- `.bkit/core/workflows/bkit-ship.md`: both paths and § Merge Question steps 3 and 4
- `.bkit/core/workflows/bkit-auto.md`: a Failure Path with one `bkit workflows fail` call
- `.bkit/core/prompts/bkit-debug-abort-handover.md`: moved to `.bkit/core/prompts/bkit-utility-failure-handover.md`, without the owner-Stop case
- `.bkit/instructions.md`: the shared clauses of both paths, the reply line and the helper's name in the prompt lists
- `.bkit/core/engine/commands/workflow/workflows.ts`: `scrubFailureFiles` also accepts the two error files in the run's session folder, and the manager check of `fail` also runs under `--prepare`
- `.bkit/core/engine/commands/workflow/open-decision.ts` and `.bkit/core/engine/commands/workflow/decisions.ts`: the readers of the owner's answers know `Pause`, and `stop` as the same word
- `.bkit/core/engine/ledgers/telemetry.ts`: the helper's new name in the list of agents that may record deferred work
- `.bkit/core/engine/audits/workflows/`: `workflow-shape.test.ts`, `ship-invariants.test.ts`, `question-option-format.test.ts`, `sensitive-files.test.ts`, `owner-wait-rows.test.ts`, `language-server-switch.test.ts`, `counter-prose-audit.test.ts` and `skip-ci-subject-audit.test.ts`. Each one checks the new steps, words or commit subject in place of the old ones, and no check becomes weaker
- `.bkit/core/engine/tools/instructions.test.ts` and `.bkit/core/engine/render/trackers.test.ts` with the snapshots: the helper's new name and the new steps
- `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md` and `.agents/plugins/bkit/skills/manage/SKILL.md`: the line that forbids `workflows handover --push` forbids `fail` and `pause` without `--no-push`
- `dist/**`, `.bkit/version` and the installed copies on all five hosts: rebuilt from the files above

**Not changed:** the CI workflows, `.husky/pre-push`, `.bkit/core/engine/commands/workflow/counters.ts` and the word limits in `scripts/gate/bkit-text-ceiling.json`. The workflows should get shorter. If a limit is still passed, the build stops and asks for that exact number.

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
  - Default if unanswered: the plan stops at Gate 1 until you answer, because the rule `bkit migrations` needs your yes first. The tasks are written for A. With B, the entry, its test, its matrix row and the row in `docs/migrations.md` leave Task 3
- **Q2 — Runs that wait during the upgrade:** What happens to a run that waits at a question which still offers `Stop`? The engine reads that word in the decision file and in the step log. With no care, a loop question would come back without an explanation for its option, or the resumed run would fail. In this clone's `dev`, five runs read as open and hold 15 such decision files. → The owner decides, because the rule `bkit migrations` allows no fallback to an old name without approval.
  - A) Read `stop` as `Pause` in one place — a typed `stop` has to count as `Pause` anyway, so the same function reads the old option too, and no file is rewritten
  - B) Rewrite the waiting runs during the upgrade — the engine reads one word only, but an upgrade cannot reach a run that waits on another branch, worktree or computer
  - C) Do nothing — every waiting question has to be answered before the upgrade, or its run fails when it resumes
  - Recommended: A) One reader — step 3 rules out B, because an upgrade cannot reach those branches, and step 4 lowers C, goal "Runs finish unattended"
  - Default if unanswered: the plan stops at Gate 1 until you answer, because the same rule needs your yes first. The tasks are written for A. With B or C, a typed `stop` still counts as `Pause`, and the test on a waiting question leaves Task 5
- **Q3 — Preparing a failure:** May one call do three of the issue's steps before the helper writes the handover? The issue lists them one by one: undo an unfinished rebase, ask whether the manager takes over, list files left behind. In that order the rebase is gone before the manager can rescue the run. If the manager check moves first as its own step, the run stops there before anything has removed secrets from the saved error text. → The owner decides, because the issue asks for a review of exactly these steps.
  - A) One call, `bkit workflows fail --prepare` — it cleans the error text, asks for the manager, undoes the rebase and lists the files, always in that order
  - B) Three steps in the workflows, in the corrected order — closer to the issue's text, with two more calls in each of five workflows, and `bkit counters escalate` has to clean the error text as well
  - Recommended: A) One call — step 4, goal "Engine over agents": the order has one right answer, and an agent cannot get it wrong
  - Default if unanswered: the plan assumes A
- **Assumption** `[check this first]`**:** Nothing commits between the helper and `bkit workflows fail`, so Git shows the new handover as a change. → If something commits there, `fail` calls a good handover missing and does not post it.
- **Assumption** `[check this first]`**:** `git rebase --abort` restores tracked files, so `fail --prepare` can put back the error text and add the lost rows of `status.jsonl` afterwards. → If the undo keeps such files, the step adds nothing. If it fails half-way, the error text in the comment can be old.
- **Assumption:** #1374 lands first, with answer A or B to its question Q80 (https://github.com/cbartens/bkit/issues/1374#issuecomment-8227214127). → With A, Task 6 falls away as a whole: #1374 then judges a handover by its dates, and a handover written before the failure row passes that check. With B, Task 6 moves the row that #1374 adds to `bkit workflows handover` into `fail`. Without Task 6 the row would disappear with the command.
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
- **The issue's six failure steps as written.** Rejected for one preparing call (Q3): step 4, goal "Engine over agents". The order of three of the steps has one right answer. The question stays open for the owner.
- **`bkit counters escalate` prints `fail` outside a managed run** (the issue's Task 2). Dropped: with Q3 answered A no workflow calls that command on the Failure Path, so the change would serve no success criterion. `bkit workflows fail` already skips the manager check when no managed run is active. With answer B to Q3 the change comes back into Task 2.
- **Judge a handover by its file time alone** (the issue's edge case). Extended: step 3, because a fresh checkout gives an old file a new time (decision `1375-current-handover-is-an-uncommitted-one`).
- **Read an open question from the run's rows alone** (the issue's Task 1). Extended with `--question-file`: step 3, because two of debug's questions write no row when nobody can answer (decision `1375-open-question-text-comes-from-a-file`).
- **Send a paused build back to Step 4 for good.** Rejected: step 4, goal "Quality code out". Step 7 takes the first group with an open task that its log does not show as done, so a group with finished code but no verification could be passed over (decision `1375-plan-pause-resumes-where-it-stopped`).
- **Rename the commit subject `aborted`.** Not taken: it would change a guard test for no success criterion. A pause gets its own subject, because a paused run is not aborted.
- **For a later phase:** #1382 saves the run's files before the commit. The shared function `saveRunRecord` from Task 1 is the one place where it can do that.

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
| `bkit workflows waiting` uses workflow names from `status.jsonl` without checking them | `docs/deferrals.jsonl`, key `1211-unattended-runs-wait-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-2061-c2059dc1` (`LOW`) | Task 1: `waitingPause` stops reading the handover file, which removes the path part of the finding | Close the row after Task 1 if its other part is gone too, else keep it deferred |
| Debug records step 5 for an automatic `Stop`, and the engine says step 6 | `docs/failures.jsonl`, key `debug-loop-question-records-step-5-for-automatic-stop-engine-says-6` | Task 4 edits the same block in `bkit-debug.md` § Loop Question | Fold in: one number in a block that changes anyway |
| A refused ship FAILED record is lost with a cloud container | `docs/deferrals.jsonl`, key `639-refused-ship-failed-record-lost-in-cloud-container` (`LOW`) | Task 2: `fail` lands ship's record | Keep deferred: it needs a place to store the record outside the container |
| A resume that runs Step 3 again moves the resume point back to Step 4 | Audit finding `friction-21`, #1196 | Task 1: `status resume` | Keep deferred: it is one line in `step-table.ts` with its own test, and no task here depends on it |
| `decisions apply --by=rerun` always credits the owner | Audit finding `friction-66`, #1196 | Task 5 edits the same file | Keep deferred: it is about who answered, not about how a run ends |
| The comment in `bkit-cloud.yml` calls a paused run an "answered handover", and the one in `.husky/pre-push` names the "abort handover" | Found while planning | Task 7 updates the other documents | Keep as they are: both are protected files, the text is only a comment, and the behaviour stays right |

## Security & Privacy

- [ ] **User Input** — the new flags are checked before anything is written: `--open-pr` is a number or `none`, `--question-file` is a regular file in the run's session folder, and `--worktree` is a checkout of this repository. The question goes through the same cleaning as the output of `bkit workflows waiting` before it is stored or posted.
- [ ] **PII** — the comment of `fail` quotes the error text only after `scrubFailureFiles` has cleaned it. The error file may now also lie in the run's own session folder, named exactly `{workflow}-error.md`. Every other check on that file stays.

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
| Testing | `docs/testing.md` | yes — every task | `docs/testing.md` §§ Tiers this project has, Which tier does a behaviour need?, Test first, Authoring rule test coverage, Key test files | covered | Its rows on `workflows handover`, on the owner Stop and on the changed test files are updated in Task 7. |
| Observability | `docs/observability.md` | yes — new log lines | `docs/observability.md` §§ Log Format, `[bkit-workflows]` prefix | partial | The section lists only `close`. Task 7 adds the lines of `fail` and `pause`. |
| Data schema | `docs/data-schema.md` | yes — one status field | `docs/data-schema.md`, the `Status` rows, and `.bkit/core/.bkit/workflows.md` § `status.jsonl` — workflow state SoT | partial | Only the second file describes `question-handover`. Task 1 adds the new field there. |
| Deployments | `docs/deployments.md` | yes — push rules and the FAILED landing | `docs/deployments.md`, the sentences on a refused ship FAILED flush and on `[skip ci]` heads | covered | Both name the old command or the abort handover. Task 7 updates them. |
| Migrations | `docs/migrations.md` | yes — Q1 | `docs/migrations.md`, the row on `bkit-build-plan-tasks` | covered | Task 3 adds a row, when Q1 is answered A. |
| Authoring | `.bkit/authoring.md` | yes — workflows, prompt and docs | `.bkit/core/.bkit/authoring.md` § Human questions | covered | It holds the `Stop` option and its example. Task 5 changes both. |
| Design | `docs/design.md` | no — no UI | none | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

The feature uses the run's step log `status.jsonl`. It adds one optional field and no row type. Only answer B to Q80 of #1374 brings a further row, whose shape #1374 defines.

### Data Schema Usage

- **Input (Read):** `workflow-started.at`, `owner-pause`, `owner-answer`, `decision-counts`, `decision-answer`, `question-handover`, `step-done`
- **Output (Write):** `workflow-failed`, `question-handover`, `run-commits`, `engine-action` (the posted comment), and the `outcome` row in `.bkit/stats.jsonl`

### Data Schema Changes

- **ADD:** `question-handover.question` (optional text): the open question, when no decision file holds it. A build that paused because its plan has to change has neither a question nor an open decision file.
- **REMOVE:** `question-handover.handover`, because a pause writes no handover. An old row that has the field is still read, and the field is ignored.
- **ADD (output only, not stored):** `planPause` in `bkit status resume`, and `handoverMissing` in `bkit workflows fail` in place of `handoverNeeded`.
- **Only with answer B to Q80:** the row that ties a failure handover to its run, written by `fail`.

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
| Read the answer `Pause`, and `stop` as the same | `.bkit/core/engine/commands/workflow/open-decision.ts` | `grep -n 'Stop'` over the engine's workflow commands | Eight separate patterns in four files, and `optionAnswer` | EXTEND | One exported function replaces the patterns. |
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

1. Write the error text to `{LOG_DIR}/{workflow}-error.md`, or to `{SESSION_DIR}/{workflow}-error.md` while the log folder is not held. **If** the lock token or the worktree is not held → step 5.
2. Run `bkit workflows fail --prepare`. It cleans the error files, asks whether a manager takes over (exits 3, 8 and 17, routed as today), undoes an unfinished rebase or merge, and lists the files outside the run's logs. It writes no row and releases nothing.
3. Remove the listed files that this run left behind by mistake, never on a shared branch.
4. Write the run's diff, then start `@bkit-utility-failure-handover`. **If** it fails → go on.
5. Run `bkit workflows fail --post` once. Exits 6, 8, 17 and 80 were refused before any write and are routed as today. Every other exit goes to step 6.
6. Add the printed `message`, then **STOP**.

**Pause Path, the same steps in all five:**

1. **If** nobody could be asked and no decision file holds the question → write it to `{SESSION_DIR}/open-question.md`.
2. Run `bkit workflows pause --post` once. Exit 80 is routed as on the Failure Path.
3. End the chat with the resume line, the printed `message`, and `Next step:` when one is held. **STOP**.

**Order inside `fail`:** the refusals (wrong flags, manager check, open pull request unknown), a rebase that is still open, the failure row and the statistics row, commit and push, the comment, the labels, the receipt of the comment, and last the lock, the session folder and the marker files. After the refusals, the last three run even when an earlier part fails.

**Order inside `pause`:** the refusals (wrong flags, run over, no question outside build, open pull request unknown), the `question-handover` row once per pause, commit and push, the comment when nobody answered, the label, the receipt, and last the lock.

### Engine commands

#### [MODIFY] `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** the file exists and holds every function named here.
- `saveRunRecord` (new function, taken out of `handoverVerb`): feature branch, shared checkout, ship's landing on `dev`, and `--no-push`, which leaves the record in the kept worktree and links nothing. It also saves the receipt of the comment.
- `pauseVerb` (new) and the spec `pause` in `workflowsCommand`, with the flags `--workflow`, `--fid`, `--issue`, `--month`, `--token`, `--worktree`, `--no-push`, `--open-pr`, `--label`, `--question-file` and `--post`.
- `failVerb`: the order above, with `--prepare`, `--worktree`, `--no-push` and `--open-pr`. It prints `handoverMissing`, `message` and what `handoverVerb` prints about the push. `--max-exceeded` stays, because it records why the run failed.
- `failState`: it reads the lock's holder before it writes the row, and releases the lock after the comment. A lock that cannot be removed then shows in exit 5 and the message, no longer in the comment, which is already posted.
- `waitingPause`: the question comes from the decision file, the `question` field, the last `owner-pause` row, or the last `decision-answer` row, in that order, and never from a handover file. A build paused for its plan is not reported as waiting.
- `workflowName` accepts `auto` for `fail` only. `scrubFailureFiles` accepts `{workflow}-error.md` and `{workflow}-stderr.md` in the run's session folder.
- `handoverVerb`, its spec and the output field `handover` of `waiting` go.
- Whatever `handoverVerb` prints when the task starts stays in the output of both endings, for example `localDev` from #849.

#### [MODIFY] `.bkit/core/engine/commands/workflow/branches.ts`

- **Existence Check:** `openPrNumber` exists and is private. It is exported.

#### [MODIFY] `.bkit/core/engine/commands/workflow/issues.ts`

- **Existence Check:** `buildComment` exists. `kind: failure` adds the link and the text of the handover under `### Workflow Handover`, or the line that it is missing.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** `bkit status resume` exists. It prints `planPause`: true when the newest `question-handover` row of an open build has no question, no decision is open and no step followed.

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`, `open-decision.ts`, `summary.ts`, `status.ts`

- **Existence Check:** all four exist and read or print `Stop`.
- The option is `Pause — the run waits here; the next run resumes here`. `decisions route` prints `pause`, and `handoverShow` goes.
- One exported function in `open-decision.ts` says whether an answer or option is `Pause`, and reads `stop` as the same (Q2). The patterns in the four files and in `waitingPause` use it. `isAutomaticStop` keeps its name, because old rows are what it finds.
- `counters.ts` stays unchanged: `formatEscalateOwnerQuestion` keeps `Stop`, and its internal `recommend: "stop"` is never shown.

### Workflows, prompt and shared wording

#### [MODIFY] `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md`

- **Existence Check:** all five exist, each with a `Failure Path` section.
- Both paths, as above. These places lead to the Pause Path:
  - **Design** Step 8 and **plan** Step 6: the answer to the question about a risky check.
  - **Build:** § Decision Pause steps 7 and 8, and a plan that has to change, at any step. `PAUSE_HANDOVER_SHOW` goes. § Resume runs Step 4's plan check first when `planPause` is true.
  - **Debug:** § Loop Question steps 5 and 6, the CI-run question in Step 2 and the sensitive-file question in Step 6, asked or not.
  - **Ship:** § Merge Question steps 3 and 4.
- Unchanged: `Stop` in Step 1 of every workflow, a lock held by a healthy run, and the design interview.

#### [MODIFY] `.bkit/core/workflows/bkit-auto.md`

- **Existence Check:** the file exists. Its Failure Path is one `bkit workflows fail --workflow=auto` call in place of the comment and the label call, and it starts no helper.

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
| `scripts/harvest/bkit-harvest.mjs` | It counts by the old helper name, so the number would fall to 0 with no error | 3 |
| `.bkit/core/engine/tools/instructions.test.ts` | It opens the old prompt by path | 3 |
| `.bkit/core/engine/render/trackers.test.ts` and the five files in `.bkit/core/engine/render/__snapshots__/` | They hold the rendered old steps | 4 |
| `owner-wait-rows.test.ts`, `language-server-switch.test.ts` and `counter-prose-audit.test.ts` in `.bkit/core/engine/audits/workflows/` | They check the old step numbers and the old handover call | 4 |
| `.bkit/core/engine/commands/workflow/summary.ts` and `status.ts` | They also read the word `Stop` | 5 |
| `.bkit/core/.bkit/README.md` and `docs/data-schema.md` | They describe the recommended `Stop` and its handover | 5 |
| `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts` | It names the old command beside two commit subjects, and the pause adds a third | 7 |
| `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` | It builds waiting runs with a `handover` field | 7 |
| `.bkit/core/.bkit/cloud.md` | It names the old command and tells the reader to answer on the "decision/handover" | 7 |
| `.claude/commands/manage.md`, `.cursor/commands/manage.md`, `.opencode/commands/manage.md`, `.agents/skills/manage/SKILL.md`, `.agents/plugins/bkit/skills/manage/SKILL.md` | They forbid `workflows handover --push` by name. bkit does not generate them, so each one is edited | 7 |
| Generated copies on all five hosts: `.claude/`, `.cursor/`, `.opencode/`, `.codex/agents/bkit-debug-abort-handover.toml`, `.agents/skills/` and `.agents/plugins/bkit/` | The upgrade writes them and has to remove the old helper file on each host | 7 |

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
| The tests of `bkit workflows handover` in `.bkit/core/engine/commands/workflow/workflows.test.ts` | The same cases against `fail` and `pause` | DELETE | Task 7 moves every case that `saveRunRecord` still serves, and removes only the cases of flags that are gone. |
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

### TASK GROUP 1: Two commands that end every run

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Add `bkit workflows pause`
  - **READ:** `docs/testing.md`: § Which tier does a behaviour need? and § Test first
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/security.md`: § Workflow comment ownership
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: move the code that saves and pushes the record into `saveRunRecord`, and call it from there until Task 7 removes the command
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: the command `pause` with the flags and the order in `Architecture & Component Changes`. The label, the receipt and the lock release run also when the push or the comment fails
  - **UPDATE:** `waitingPause` in `.bkit/core/engine/commands/workflow/workflows.ts`: take the question from the decision file, the `question` field, the last `owner-pause` row or the last `decision-answer` row, never from a handover file. Do not report a build paused for its plan as waiting
  - **UPDATE:** `openPrNumber` in `.bkit/core/engine/commands/workflow/branches.ts`: export it, so that `pause` asks before it writes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: `status resume` prints `planPause`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `question-handover` rows get the field `question` and lose `handover`
  - **DONE WHEN:** the six tests below pass, and one `pause` call saves the record, sets `bkit:question`, posts the question only when nobody answered, and releases the lock last
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause saves the record, sets the waiting label, releases the lock and leaves the run open` fails on the command being unknown, so nothing is pushed and the lock stays
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause posts the open question once, and only when nobody answered` fails on no comment being posted
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `pause releases the lock when the push fails` fails on the lock still being held
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `a build pauses with no open question` fails on no pause row being written
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `pause refuses a run that is over, and a run other than a build with no question` fails on the refusal not naming the reason
    - `.bkit/core/engine/commands/workflow/status.test.ts` `a build paused for its plan names the plan check on resume` fails on `planPause` being absent

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Let `bkit workflows fail` finish the whole failure
  - **READ:** `docs/security.md`: § Trust boundaries
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the order inside `fail`, with `--worktree`, `--no-push`, `--open-pr` and `--prepare`. Ship lands its record on `dev` through `landFailedRecord`, as `--flush` does today. A handover is current only when Git shows it as uncommitted and it is not older than the run's start. Print `handoverMissing` in place of `handoverNeeded`
  - **UPDATE:** `failState` in `.bkit/core/engine/commands/workflow/workflows.ts`: read the lock's holder first, and release the lock and clear the marker files last
  - **UPDATE:** `abortRebase` in `.bkit/core/engine/commands/workflow/workflows.ts`: under `--prepare`, keep the error files and add back the rows of `status.jsonl` that the undo dropped. Leave `.rebase-failed`, so that the later `fail` still records the cause
  - **UPDATE:** `scrubFailureFiles` in `.bkit/core/engine/commands/workflow/workflows.ts`: also accept the two error files of the workflow directly in the run's session folder
  - **UPDATE:** `workflowName` in `.bkit/core/engine/commands/workflow/workflows.ts`: `fail` alone accepts `auto`, without a run
  - **UPDATE:** `buildComment` in `.bkit/core/engine/commands/workflow/issues.ts`: `kind: failure` adds the handover, or the line that it is missing. It links the handover only when the record was pushed
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`: the case that `fail` rejects `auto` now expects it to pass. The managed hand-off cases stay as they are
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows-close.test.ts`: the cases that expect the old order or `handoverNeeded`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** the eight tests below pass, and one `fail` call ends a failed run with or without a handover file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail pushes the record with the handover and posts one comment` fails on the record not being pushed
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail finishes without a current handover and says it is missing` fails on the comment not naming the missing handover
    - `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `fail releases the lock last, also when the push fails` fails on the lock being released before the push
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `a refused fail has written nothing` fails on a failure row being written although the open pull request is unknown
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --prepare stops in a managed run before it undoes or lists anything` fails on the rebase being undone before the manager is asked
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail --prepare keeps the error text and the run's new rows when it undoes a rebase` fails on the new rows being lost
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail accepts auto without a run` fails on `auto` being refused as a workflow name
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `an old handover counts as missing after a fresh checkout` fails on the old handover being posted again

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Rename the helper to `bkit-utility-failure-handover`
  - **READ:** `docs/architecture.md`: § File placement
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **CREATE:** `.bkit/core/prompts/bkit-utility-failure-handover.md`: the old prompt moved with `git mv`, for failures only. Remove the owner-Stop case, its output section and the caller's resume line. Say that the failure row is not in the step log yet
  - **DELETE:** `.bkit/core/prompts/bkit-debug-abort-handover.md`: the old name
  - **UPDATE:** `DEFERRAL_WRITERS` in `.bkit/core/engine/ledgers/telemetry.ts`: the new name
  - **UPDATE:** `RENAMED_AGENTS` in `.bkit/core/engine/install/modules/core.ts`: the entry from the old to the new name, only when the owner answered Q1 with A
  - **UPDATE:** `docs/migrations.md`: one row for that entry
  - **UPDATE:** `.bkit/instructions.md`: the new name in every list of prompts. The pattern `bkit-utility-*` now matches the helper too, so check that it carries the same rules as before
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: the helper's name where it is started, so that no commit starts a missing helper
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: the same
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: the same
  - **UPDATE:** `.bkit/core/.bkit/prompts.md`: every row that names the helper
  - **UPDATE:** `scripts/harvest/bkit-harvest.mjs`: the column adds the counts of both names, under the heading `Failure handovers`
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: the path of the prompt in the case on the output cap
  - **DONE WHEN:** the three tests below pass, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports no difference, and the old prompt file is gone
  - **TEST FIRST:**
    - `.bkit/core/engine/install/modules/core.integration.test.ts` `renames the failure handover helper in Model Overrides` fails on the old name staying in the row
    - `scripts/harvest/bkit-harvest.test.mjs` `counts handovers under the old and the new helper name` fails on the runs of the new name not being counted
    - `.bkit/core/engine/ledgers/telemetry.test.ts` `the failure handover helper may write deferrals` fails on the new name being refused as a writer

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Give all workflows the same two endings
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **READ:** `docs/security.md`: § Word ceiling update
  - **UPDATE:** `.bkit/instructions.md`: one clause for each step of the Failure Path and the Pause Path. The clauses `workflow-stop-route`, `workflow-stop-writes-handover`, `workflow-stop-agent-fallback`, `workflow-stop-push-record`, `workflow-stop-release-lock`, `workflow-stopped-by-owner`, `workflow-no-workflows-fail`, `workflow-review-check-harm-stop` and `workflow-review-check-harm-stop-line` change or go, with the old wording under `retired`. The reply line is `"pause" ends here; the next run resumes here.` Then run `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/workflows/bkit-design.md`: both paths. The reply `pause` in Step 8 leads to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-plan.md`: both paths. The reply `pause` in Step 6 leads to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: both paths. § Decision Pause steps 7 and 8 lead to the Pause Path, and `PAUSE_HANDOVER_SHOW` and the second `owner-pause` write go. A plan that has to change leads to the Pause Path from any step. § Resume runs Step 4's plan check first when `planPause` is true, and then goes to the printed step
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: both paths. § Loop Question steps 5 and 6, the CI-run question in Step 2 and the sensitive-file question in Step 6 lead to the Pause Path
  - **UPDATE:** `.bkit/core/workflows/bkit-ship.md`: both paths, with `Next step:` kept. § Merge Question steps 3 and 4 lead to the Pause Path. The summary verdict is read before the `fail` call
  - **UPDATE:** `.bkit/core/workflows/bkit-auto.md`: the Failure Path is one `bkit workflows fail --workflow=auto` call
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the cases of the old steps, and without the describe block `owner Stop writes full handover`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`: the cases on the flush and on the Merge Question
  - **UPDATE:** `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: the case on Decision Pause step 7
  - **UPDATE:** `.bkit/core/engine/audits/workflows/language-server-switch.test.ts`: the steps of the Failure Path
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: a headless `Pause` in the tests loop reaches the Pause Path
  - **UPDATE:** `.bkit/core/engine/render/trackers.test.ts`: the case on the owner Stop, then refresh the five snapshots
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** the four tests below pass, no workflow calls `workflows handover`, and `pnpm bkit:text:ceiling check` passes with the limits unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the five workflows carry the same Failure Path and Pause Path` fails on the workflows having different steps
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `every Pause answer leads to the Pause Path` fails on design and plan ending without a pause call
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `auto fails through workflows fail and starts no helper` fails on the separate comment and label calls
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a build whose plan has to change pauses from any step and checks the plan on resume` fails on the build having no such route

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Change the word the owner sees from `Stop` to `Pause`
  - **READ:** `docs/testing.md`: § Authoring rule test coverage
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: the option becomes `Pause — the run waits here; the next run resumes here`, the route `stop` becomes `pause`, and `handoverShow` goes from `decisions counts` and `decisions check`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: one exported function that knows `Pause`, and `stop` as the same word, for answers and for option lists (Q2). A question that still offers `Stop` is shown again with `Pause`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.ts`: use that function in place of its own patterns
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: the same
  - **UPDATE:** `waitingPause` in `.bkit/core/engine/commands/workflow/workflows.ts`: the same
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: § Human questions, with the `Pause` option, the reply line and the example
  - **UPDATE:** `.bkit/core/.bkit/README.md`: the paragraph on ask points
  - **UPDATE:** `docs/data-schema.md`: `Stop` in the `guardFiles` row
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: the new word and the Pause Path
  - **UPDATE:** `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the new option in its loop answers
  - **DEPENDS ON:** 4
  - **DONE WHEN:** the four tests below pass, a run in progress offers `Pause`, and no option or reply line promises a handover. `Stop` stays in Step 1, in the design interview and in `formatEscalateOwnerQuestion`
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/question-option-format.test.ts` `questions offer Pause and name no handover` fails on the old option text
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `prints the Pause option and no handoverShow` fails on the old option and field being printed
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a typed stop counts as Pause` fails on the answer matching no option
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `a waiting question that still offers Stop reads as Pause` fails on the old option being unknown

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Remove the old command and update the docs

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** Record which run a failure handover belongs to (only with answer B to Q80 of #1374; with answer A, remove this task and its matrix row before the build starts)
  - **UPDATE:** `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: write the row that #1374 defines, with its name and fields, when a current handover is saved with the record. Write no row when the handover is missing
  - **UPDATE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: it no longer writes that row
  - **DONE WHEN:** the test below passes, and the reader that #1374 adds finds the row that `fail` wrote
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/workflows.test.ts` `fail records the run its handover belongs to` fails on no such row being written

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Remove `bkit workflows handover`, update the docs and try both endings
  - **READ:** `docs/testing.md`: § Key test files
  - **READ:** `docs/security.md`: § Trust boundaries
  - **DELETE:** `handoverVerb` in `.bkit/core/engine/commands/workflow/workflows.ts`: the command, its flags and its spec
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: move the cases that `saveRunRecord` still serves (refused landing on `dev`, open pull request, shared checkout, run commits) to `fail` and `pause`, and remove the cases of flags that are gone
  - **UPDATE:** `.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts`: the callers and the subject of a pause
  - **UPDATE:** `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`: waiting runs without the field `handover`
  - **UPDATE:** `.claude/commands/manage.md`: the line that forbids `workflows handover --push` forbids `fail` and `pause` without `--no-push`
  - **UPDATE:** `.cursor/commands/manage.md`: the same line
  - **UPDATE:** `.opencode/commands/manage.md`: the same line
  - **UPDATE:** `.agents/skills/manage/SKILL.md`: the same line
  - **UPDATE:** `.agents/plugins/bkit/skills/manage/SKILL.md`: the same line
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the sections in `Documentation Updates`
  - **UPDATE:** `.bkit/core/.bkit/cloud.md`: the two sentences in `Documentation Updates`
  - **UPDATE:** `.bkit/core/.bkit/jsonl.md`: the writers table and the answer rules
  - **UPDATE:** `.bkit/core/.bkit/pipeline.md`: the helper's name, and that it runs after every failure
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: the rows on both handovers
  - **UPDATE:** `.bkit/core/.bkit/authoring.md`: the example that quotes the helper's file name
  - **UPDATE:** `docs/deployments.md`: the refused ship landing and the `[skip ci]` heads
  - **UPDATE:** `docs/testing.md`: the rows of the changed test files
  - **UPDATE:** `docs/observability.md`: § `[bkit-workflows]` prefix, with the lines of `fail` and `pause`
  - **UPDATE:** `dist/cli.js`: run `pnpm bkit:generate`, which rebuilds `dist/`, `.bkit/core/.bkit/cli.md`, the snapshots and the installed copies. Then check that the old helper file is gone on all five hosts
  - **DEPENDS ON:** 5, 6
  - **DONE WHEN:** the two tests below pass, and `bkit check` passes. In a throwaway repository with the packed tarball installed, a failed plan and a failed build each leave a pushed handover and one comment, and a pause followed by a resume continues at the same question. The build's log quotes the output of that trial
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `nothing names workflows handover` fails on the command and its mentions still being there
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `nothing names bkit-debug-abort-handover` fails on the docs that still name it

<!-- bkit:task 7 end -->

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

**Integration Shape (advice):** one pull request or landing for both groups is best. After Group 1 alone, the workflows no longer call the old command, but the docs still name it.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `bkit check` pass.
- [ ] **Test Synchronization:** the tests listed under `UPDATE:` in Tasks 2, 3, 4, 5 and 7 check the new behaviour. This project has no E2E tests.
- [ ] **Build Configuration:** `pnpm bkit:check:dist` passes, so `dist/` matches the source.
- [ ] **Integration (`.bkit/core/engine/commands/workflow/workflows.integration.test.ts`):** both endings run against a real Git remote in a temporary folder: with a push, with a refused push, and without a handover.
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
