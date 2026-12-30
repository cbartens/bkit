Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 5 deferral(s) from this run remain open

## Decisions Taken Without You

- `1375-one-preparing-call-before-the-failure-handover`. Decided by step 2.
- `1375-current-handover-is-an-uncommitted-one`. Decided by step 3.
- `1375-open-question-text-comes-from-a-file`. Decided by step 3.
- `1375-plan-pause-resumes-where-it-stopped`. Decided by step 4, goal: Runs finish unattended.

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1375-end-every-workflow/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1375-end-every-workflow/related-deferrals.md`, `docs/plans/202612/logs/1375-end-every-workflow/related-failures.md`, `docs/plans/202612/logs/1375-end-every-workflow/related-knowledge.md`, `docs/plans/202612/logs/1375-end-every-workflow/related-decisions.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-related-issues.md` |
| plan-review | CONCERNS | 19 | 1 | `docs/plans/202612/logs/1375-end-every-workflow/plan-review-1.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-review-2.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1375-end-every-workflow/plan-v2-reviewed.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1375-end-every-workflow/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1375-end-every-workflow/plan-v1-draft.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1375-end-every-workflow/related-deferrals.md`, `docs/plans/202612/logs/1375-end-every-workflow/related-failures.md`, `docs/plans/202612/logs/1375-end-every-workflow/related-knowledge.md`, `docs/plans/202612/logs/1375-end-every-workflow/related-decisions.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1375-end-every-workflow/plan-review-1.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-review-2.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1375-end-every-workflow/plan-v2-reviewed.md`, `docs/plans/202612/logs/1375-end-every-workflow/plan-update-check.md` |

## Acceptance Scenario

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

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Model choices:** May `bkit upgrade` rename the helper in a project's own model choices? A project can pick its own model for each helper. After the rename, a choice made under the old name matches nothing: bkit reports it as unknown and uses the default model. The fix is one entry in the list of renamed helpers (`RENAMED_AGENTS` in `.bkit/core/engine/install/modules/core.ts`), a test and a row in `docs/migrations.md`. In this repository it rewrites one file, `.bkit/prompts.md`. → The owner decides, because only the owner approves a migration.
  - A) Rename it during the upgrade — the project's choice keeps working, for one more entry in an existing migration
  - B) Leave it — nothing is migrated, and each project fixes its own row after the warning
  - Recommended: A) Rename it — step 7: bkit did the same for `bkit-build-plan-execute`, and the upgrade matches the old name by exact text
  - Default if unanswered: the plan stops at Gate 1 until you answer, because the rule `bkit migrations` needs your yes first. The tasks are written for A. With B, the entry, its test, its matrix row and the row in `docs/migrations.md` leave Task 2
- **Q2 — Runs that wait during the upgrade:** What happens to a run that waits at a question which still offers `Stop`? The engine reads that word in the decision file and in the step log. With no care, a loop question would come back without an explanation for its option, or the resumed run would fail. In this clone's `dev`, five runs read as open and hold 15 such decision files. → The owner decides, because the rule `bkit migrations` allows no fallback to an old name without approval.
  - A) Read `stop` as `Pause` in one place — a typed `stop` has to count as `Pause` anyway, so the same function reads the old option too, and no file is rewritten
  - B) Rewrite the waiting runs during the upgrade — the engine reads one word only, but an upgrade cannot reach a run that waits on another branch, worktree or computer
  - C) Do nothing — every waiting question has to be answered before the upgrade, or its run fails when it resumes
  - Recommended: A) One reader — step 3 rules out B, because an upgrade cannot reach those branches, and step 4 lowers C, goal "Runs finish unattended"
  - Default if unanswered: the plan stops at Gate 1 until you answer, because the same rule needs your yes first. The tasks are written for A. With B or C, a typed `stop` still counts as `Pause`, and the test on a waiting question leaves Task 1
- **Q3 — Preparing a failure:** May one call do three of the issue's steps before the helper writes the handover? The issue lists them one by one: undo an unfinished rebase, ask whether the manager takes over, list files left behind. In that order the rebase is gone before the manager can rescue the run. If the manager check moves first as its own step, the run stops there before anything has removed secrets from the saved error text. → The owner decides, because the issue asks for a review of exactly these steps.
  - A) One call, `bkit workflows fail --prepare` — it cleans the error text, asks for the manager, undoes the rebase and lists the files, always in that order
  - B) Three steps in the workflows, in the corrected order — closer to the issue's text, with two more calls in each of five workflows, and `bkit counters escalate` has to clean the error text as well
  - Recommended: A) One call — step 4, goal "Engine over agents": the order has one right answer, and an agent cannot get it wrong
  - Default if unanswered: the plan assumes A
- **Q4 — Old question texts:** May bkit still show the text of a question when a debug or ship run paused before the upgrade? Such a run kept its question only in its old handover, and the new engine no longer looks for questions there. The run itself is safe: it still waits, and its workflow asks the question again when it resumes. Only the notice of an unattended job (`bkit workflows waiting`) would lack the text until then. No run log on this branch holds a pause of that kind. → The owner decides, because the rule `bkit migrations` allows no reading of an old layout without approval.
  - A) Leave it — the notice says that the run waits, with the question's title when a row holds it, and the engine reads one layout only
  - B) Read the old handover for these runs — the notice shows the full question, for one more reader of an old layout that stays in the engine
  - Recommended: A) Leave it — step 1: the rule `bkit migrations` keeps old layouts out of the engine, and nothing fails or writes wrong data without this reader
  - Default if unanswered: the plan assumes A. With B, `waitingPause` in Task 4 also reads the file that the old row's field `handover` names, with one more test and matrix row
- **Q5 — A wrong step number in debug:** Should this plan also correct one number that debug writes into its log? When debug stops on its own at its loop question, it records step 5 as the reason for the choice, but the question itself names step 6. The number changes nothing in how a run behaves (`docs/failures.jsonl`, key `debug-loop-question-records-step-5-for-automatic-stop-engine-says-6`). → The owner decides, because it adds work that the issue does not ask for.
  - A) Correct it here — one number in § Loop Question of `bkit-debug.md`, in a block that Task 7 changes anyway
  - B) Leave it out — the row stays open, and a later change to debug corrects it
  - Recommended: A) Correct it here — step 6: the log then agrees with the question, and no other change has to open the same block again
  - Default if unanswered: the plan assumes B, because work joins this plan only through the owner. With A, Task 7 also sets `LOOP_STEP` to 6 in that block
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

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1375
```

Or, to address the reasons first: `/bkit-plan #1375`
