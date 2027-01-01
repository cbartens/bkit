Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Build Summary

## Verdict

CONCERNS

- Built from a plan you haven't reviewed
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/tasks.ts:1013
- build-challenge round 1: LOW .bkit/core/engine/commands/workflow/tests.ts:2752
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/tests.ts:2772
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/tasks.ts:1013
- build-challenge round 2: LOW .bkit/core/engine/commands/workflow/tests.ts:2752
- build-challenge round 2: LOW .bkit/core/prompts/bkit-build-plan-tasks.md:131
- build-challenge round 2: LOW .bkit/core/.bkit/workflows.md:50
- build-challenge round 3: LOW .bkit/core/workflows/bkit-build.md:48
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/tests.ts:2772
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/tasks.ts:1013
- build-challenge round 3: LOW .bkit/core/engine/commands/workflow/tests.ts:2752
- build-challenge round 3: LOW .bkit/core/prompts/bkit-build-plan-tasks.md:131
- build-challenge round 3: LOW .bkit/core/.bkit/workflows.md:50
- Q1 in docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-1.md answered by the manager, not the owner: Plan review — picked A) Accept; runner-up B Stop: it holds a build whose plan and protected edits the owner has already approved; decided at step 7
- Q1 in docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md answered by the manager, not the owner: Task 7 — .bkit/core/prompts/bkit-build-plan-tasks.md — Sensitive files — picked B) Fix now; runner-up Accept: it keeps four proven or possible faults that this change causes or widens, one of them HIGH, which only the owner could accept; decided at step 4
- Q2 in docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md answered by the manager, not the owner: Task 8 — .bkit/core/engine/commands/workflow/tests.ts — Sensitive files — picked B) Fix now; runner-up Accept: it keeps four proven or possible faults that this change causes or widens, one of them HIGH, which only the owner could accept; decided at step 4
- Q3 in docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md answered by the manager, not the owner: Task 9 — .bkit/core/prompts/bkit-build-plan-tasks.md — Sensitive files — picked B) Fix now; runner-up Accept: it keeps four proven or possible faults that this change causes or widens, one of them HIGH, which only the owner could accept; decided at step 4
- Q4 in docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md answered by the manager, not the owner: Task 10 — .bkit/core/workflows/bkit-build.md — Sensitive files — picked B) Fix now; runner-up Accept: it keeps four proven or possible faults that this change causes or widens, one of them HIGH, which only the owner could accept; decided at step 4
- Q1 in docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-3.md answered by the manager, not the owner: Task 11 — .bkit/core/workflows/bkit-build.md — Sensitive files — picked B) Fix now; runner-up A) Accept: it leaves a fault that our own round 1 fix caused; decided at step 4
- 6 deferral(s) from this run remain open

Plan tasks: 11 of 11 ticked in `docs/plans/202612/1401-helpers-stall-recover-plan.md`.

Publish: held

Docs: not synced (ship syncs on landing)

## Decisions Taken Without You

- Plan review: Built from a plan you haven't reviewed (no owner review recorded).
- build.sensitive-file Q1 — Plan review: taken as A) Accept — The owner approved every listed edit on 30 December 2026 (Q43 A, Q44 D, Q45 A, Q46 A, Q47 A), and the plan is byte for byte the one that landed on dev with those answers (manager, managed-run, LOCAL). Decided by step 7. Not confirmed: ship reports it and defers it. (`docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-1.md`)
- build.sensitive-file Q1 — Task 7 — .bkit/core/prompts/bkit-build-plan-tasks.md — Sensitive files: taken as B) Fix now — Each listed edit adds a safeguard inside the approved issue, loosens no check and changes no existing assertion; the word counts stay within Q45 A (manager, managed-run, LOCAL). Decided by step 4, goal: Quality code out. (`docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md`)
- build.sensitive-file Q2 — Task 8 — .bkit/core/engine/commands/workflow/tests.ts — Sensitive files: taken as B) Fix now — Each listed edit adds a safeguard inside the approved issue, loosens no check and changes no existing assertion; the word counts stay within Q45 A (manager, managed-run, LOCAL). Decided by step 4, goal: Quality code out. (`docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md`)
- build.sensitive-file Q3 — Task 9 — .bkit/core/prompts/bkit-build-plan-tasks.md — Sensitive files: taken as B) Fix now — Each listed edit adds a safeguard inside the approved issue, loosens no check and changes no existing assertion; the word counts stay within Q45 A (manager, managed-run, LOCAL). Decided by step 4, goal: Quality code out. (`docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md`)
- build.sensitive-file Q4 — Task 10 — .bkit/core/workflows/bkit-build.md — Sensitive files: taken as B) Fix now — Each listed edit adds a safeguard inside the approved issue, loosens no check and changes no existing assertion; the word counts stay within Q45 A (manager, managed-run, LOCAL). Decided by step 4, goal: Quality code out. (`docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md`)
- build.sensitive-file Q1 — Task 11 — .bkit/core/workflows/bkit-build.md — Sensitive files: taken as B) Fix now — Without the working folder a workflow can stop another build's test run or start a helper beside a command that still runs. The filtered list shows only the processes in the helper's checkout. The two changed assertions are as strict as before, and no check is loosened. (manager, managed-run, LOCAL). Decided by step 4, goal: Quality code out. (`docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-3.md`)

## Manager Unsticks

Episodes: 1 (1 commit row).

<!-- prettier-ignore -->
| Episode | Step | Effort | Model | Commits | Files | Why |
| --- | --- | --- | --- | --- | --- | --- |
| `2027-01-01T08:38:13Z` | build-plan-verify | unchanged → unchanged | unchanged → unchanged | `the commit that adds this row, on top of bf56ee56d031a7a09a9367fcc544346441c787d0` | `.bkit/core/engine/commands/workflow/tests.ts, .bkit/core/engine/commands/workflow/tests.test.ts, .bkit/core/engine/commands/workflow/tasks.ts, .bkit/core/.bkit/cli.md, .bkit/cli.md, docs/failures.jsonl` | Finding 1 (MEDIUM) of the landing review: bkit tests progress crashes with ENOTDIR at tests.ts:2751 when a helper replaces a tracked folder with a file |

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| build-start-workflow | - | - | 1 | - |
| build-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-input-1.md` |
| build-branch-sync | - | - | 1 | - |
| build-plan-convert | - | - | 1 | `docs/plans/202612/1401-helpers-stall-recover-plan.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-check.md` |
| build-decision | - | - | 3 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-3.md` |
| build-plan-current | CONCERNS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-current.md` |
| build-install-skills | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-install-skills.md` |
| build-group-start (group 1) | - | - | 1 | - |
| build-plan-tests (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-1-1.md` |
| build-takeover | - | - | 1 | `docs/plans/202612/1401-helpers-stall-recover-plan.md` |
| build-plan-tasks (group 1) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-1-log.md` |
| build-plan-tests (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-2-1.md` |
| build-plan-verify (group 1) | PASS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-1-1.md` |
| build-group-gate (group 1) | PASS | - | 2 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-group-gate-1-1-rerun.md` |
| build-group-start (group 2) | - | - | 1 | - |
| build-plan-tasks (group 2) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 0 | 3 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | - | 3 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-2.md` |
| build-group-start (group 3) | - | - | 1 | - |
| build-plan-tests (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-3-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-2.md` |
| build-group-start (group 4) | - | - | 1 | - |
| build-plan-tests (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-4-1.md` |
| build-challenge | CONCERNS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-2.md` |
| build-run-tests | PASS | 0 | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/run-tests-1.md` |

## Resolved Findings

- build-plan-current CONCERNS, resolved by build-plan-verify
- build-challenge round 1: HIGH .bkit/core/prompts/bkit-build-plan-tasks.md:130, resolved by build-plan-verify (group 3, task 7)
- build-challenge round 1: MEDIUM .bkit/core/engine/commands/workflow/tests.ts:2751, resolved by build-plan-verify (group 3, task 8)
- build-challenge round 1: MEDIUM .bkit/core/prompts/bkit-build-plan-tasks.md:131, resolved by build-plan-verify (group 3, task 9)
- build-challenge round 1: MEDIUM .bkit/core/workflows/bkit-build.md:48, resolved by build-plan-verify (group 3, task 10)
- build-challenge round 2: MEDIUM .bkit/core/workflows/bkit-build.md:142, resolved by build-plan-verify (group 4, task 11)

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| build-start-workflow | - | - | - |
| build-worktree-setup | - | - | `docs/plans/202612/logs/1401-helpers-stall-recover/build-input-1.md` |
| build-branch-sync | - | - | - |
| build-plan-convert | - | 1 | `docs/plans/202612/1401-helpers-stall-recover-plan.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-check.md` |
| build-decision | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-1.md` |
| build-plan-current | CONCERNS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-current.md` |
| build-install-skills | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-install-skills.md` |
| build-group-start (group 1) | - | - | - |
| build-plan-tests (group 1) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-1-log.md` |
| build-tests-red (group 1) | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-1-1.md` |
| build-takeover | - | - | `docs/plans/202612/1401-helpers-stall-recover-plan.md` |
| build-plan-tasks (group 1) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-1-log.md` |
| build-plan-tests (group 2) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-2-log.md` |
| build-tests-red (group 2) | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-2-1.md` |
| build-plan-verify (group 1) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-1-1.md` |
| build-group-gate (group 1) | FAIL | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-group-gate-1-1.md` |
| build-group-gate (group 1) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-group-gate-1-1-rerun.md` |
| build-group-start (group 2) | - | - | - |
| build-plan-tasks (group 2) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-2-log.md` |
| build-plan-verify (group 2) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-2-1.md` |
| build-plan-verify-holistic | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-holistic-1-1.md` |
| build-holistic-gate | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-holistic-gate-1-1.md` |
| build-challenge | CONCERNS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-2.md` |
| build-decision | - | 2 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-2.md` |
| build-group-start (group 3) | - | - | - |
| build-plan-tests (group 3) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-3-log.md` |
| build-tests-red (group 3) | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-3-1.md` |
| build-plan-tasks (group 3) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-3-log.md` |
| build-plan-verify (group 3) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-3-1.md` |
| build-plan-verify-holistic | PASS | 2 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-holistic-1-2.md` |
| build-holistic-gate | PASS | 2 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-holistic-gate-1-2.md` |
| build-challenge | CONCERNS | 2 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-2.md` |
| build-decision | - | 3 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-decision-1-3.md` |
| build-group-start (group 4) | - | - | - |
| build-plan-tests (group 4) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tests-4-log.md` |
| build-tests-red (group 4) | - | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-tests-red-4-1.md` |
| build-plan-tasks (group 4) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-tasks-4-log.md` |
| build-plan-verify (group 4) | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-4-1.md` |
| build-plan-verify-holistic | PASS | 3 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-plan-verify-holistic-1-3.md` |
| build-holistic-gate | PASS | 3 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-holistic-gate-1-3.md` |
| build-challenge | CONCERNS | 3 | `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-1.md`, `docs/plans/202612/logs/1401-helpers-stall-recover/build-challenge-2.md` |
| build-run-tests | PASS | 1 | `docs/plans/202612/logs/1401-helpers-stall-recover/run-tests-1.md` |

## Challenge

- Task 7 — HIGH — ticked (`docs/plans/202612/1401-helpers-stall-recover-plan.md`)
- Task 8 — MEDIUM — ticked (`docs/plans/202612/1401-helpers-stall-recover-plan.md`)
- Task 9 — MEDIUM — ticked (`docs/plans/202612/1401-helpers-stall-recover-plan.md`)
- Task 10 — MEDIUM — ticked (`docs/plans/202612/1401-helpers-stall-recover-plan.md`)
- Task 11 — MEDIUM — ticked (`docs/plans/202612/1401-helpers-stall-recover-plan.md`)
- LOW, deferred: 1401-helpers-stall-recover-challenge-low-bkit-core-engine-commands-workflow-tasks-ts-1013-8ff6fe12 — LOW build challenge finding at .bkit/core/engine/commands/workflow/tasks.ts:1013: A plan names `app/[slug]/page.tsx`, and `bkit tasks currency` prints the diff of the unrelated `app/s/page.tsx` under it. Done when: each `files` entry holds the diff of its own path and of no other, also for a path with `[`, `]`, `*` or `?` in its name and for a file that became a folder
- LOW, deferred: 1401-helpers-stall-recover-challenge-low-bkit-core-engine-commands-workflow-tests-ts-2752-caa619a6 — LOW build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:2752: A helper keeps editing files inside a Git submodule, and the timer counts it as idle and stops it. Done when: each new edit to a file inside a submodule of the helper's checkout changes the fingerprint and restores an unspent budget, and a submodule that stays dirty without a new edit does not
- LOW, deferred: 1401-helpers-stall-recover-challenge-low-bkit-core-engine-commands-workflow-tests-ts-2772-e804961f — LOW build challenge finding at .bkit/core/engine/commands/workflow/tests.ts:2772: Two timer checks run at the same moment, one sees the other's half-written snapshot, and a hung helper gets its whole budget back. Done when: the temporary file of a helper snapshot never counts as activity, whether it is empty, complete or already gone, so an idle helper is charged while another helper's snapshot is being written; any other new file still restores the budget
- LOW, deferred: 1401-helpers-stall-recover-challenge-low-bkit-core-prompts-bkit-build-plan-tasks-md-131-bea3698b — LOW build challenge finding at .bkit/core/prompts/bkit-build-plan-tasks.md:131: A helper logs a command that has its own single quotes around a variable, the shell fills the value in, and the secret is committed with the report. Done when: the four prompts, the clause `helper-run-log-line` and the local entry of `bkit-build-plan-tasks` in `.bkit/instructions.md` ask for the `RUN` line in a form in which the shell fills in nothing, whatever quotes the command holds (for example a here-document with a quoted `'EOF'`), and the copies on the five hosts match. The planned test `every run log line leaves out environment values` holds the exact text `echo '…'>>`, so the fix takes that test over. The prompts have used 199 of the 200 words that the owner approved ("Q45 A"), so a longer wording needs a new approval of the count.
- LOW, deferred: 1401-helpers-stall-recover-challenge-low-bkit-core-bkit-workflows-md-50-d6579b31 — LOW build challenge finding at .bkit/core/.bkit/workflows.md:50: A chat follows the catalog's timer command, keeps the helper snapshot in the run's log folder, and the computer's name and the user's home path are committed. Done when: § Helper fallback accounting in `.bkit/core/.bkit/workflows.md`, and its copy `.bkit/workflows.md`, say to keep the snapshot in the private session folder, outside the checkout, and to remove it when the helper has ended, as `bkit-build.md` does.
- LOW, deferred: 1401-helpers-stall-recover-challenge-low-bkit-core-workflows-bkit-build-md-48-d688bf01 — LOW build challenge finding at .bkit/core/workflows/bkit-build.md:48: A project lies in a folder named `Büro` or `app[1]`, the search for a stopped helper's leftover commands prints nothing although one still runs, and the workflow starts the new helper beside it. Done when: in all six places the command also finds a process whose checkout path holds `[`, `]` or a non-ASCII letter, in a shell with no locale set, and still prints no full command lines. The clause `workflow-provider-stop` and the copies on the five hosts match. The Jira header of `bkit-build` stays under 20,000 characters (it has 19,996 now), and the workflows stay within the 400 words of "Q45 A" (103 are left). The planned test of TASK 11 holds the exact text of the command, so this task takes that test over. The words of these files were approved one by one (`build-decision-1-3.md` Q1), so the change needs a new approval.

## Tests

- Attempt 1: PASS, failures 0, ran `pnpm bkit:gate:changed (106 changed files)`

## Tests that changed hands

- TASK 2 → TASK 6: `progress counts new report lines but not the run journal` changed hands, not proven failing
- TASK 1 → TASK 11: `every workflow routes a helper the provider stopped` recorded failing
- TASK 6 added by the build: takes over `progress counts new report lines but not the run journal` in `.bkit/core/engine/commands/workflow/tests.test.ts` from TASK 2 — build-plan-tasks in group 1 changed the recorded planned test from TASK 2 at blob e52c685c5a52df71600d9d7ec70fde2c445f7a56

## Risks and Action Items

None

## Notes

- **Snapshot timing gap, left as is:** when two timer checks run at the same moment, one can see the other's half-written snapshot and give an idle helper its whole budget back. A reviewer reproduced it 4 times in 60 rounds of two checks at the same moment. It can happen more than once, so it delays the stop but does not prevent it.
- **Limit of the folder filter, moved commands:** `lsof -d cwd | grep "{WORKTREE_PATH}"` misses a command that has moved to another folder, such as a test process in a temporary folder.
- **Limit of the folder filter, main checkout:** a build that runs in the main checkout also sees the processes of the worktrees below it, so only the rule to stop nothing but the helper's own commands protects them.
- **Limit of the folder filter, special folder names:** the filter can print nothing although a command still runs, when the folder's path holds square brackets, or an accented letter in a shell with no locale set. Challenge round 3 found this (LOW), and `docs/deferrals.jsonl` holds it.
- **Wording fix beside the tasks:** the header comment of `.bkit/core/engine/commands/workflow/tasks.ts`, its `currency` summary and `.bkit/core/.bkit/cli.md` now say that `bkit tasks currency` prints each path's diff once, under `files`. Text only.
- **Who runs `bkit:test:rules`:** the code helper no longer runs the script `bkit:gate:static`, and `bkit:test:rules` is part of it. This build's gates ran `bkit:gate:changed`, which does not run that script: 8 of its 17 test files ran in Step 12, and the other 9 ran by name afterwards. Of those 9, 8 files passed and `no-node-modules-symlink.test.ts` failed on `scripts/gate/bkit-gate-changed.test.mjs`. Both files are the same on `dev`, so the failure does not come from this build; `docs/failures.jsonl` holds it as `gate-changed-test-links-node-modules-outside-the-allowlist`.
- **Packed package check:** PASS. bkit 6.4.0, packed from this branch and installed in an empty project with all five hosts: `bkit install`, `bkit upgrade` and `bkit check` exit 0, and the installed copies hold the new wording.

## Skills

<!-- prettier-ignore -->
| Group | Given | Read |
| --- | --- | --- |
| 1 | `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` | `.agents/skills/test-driven-development/SKILL.md`, `.agents/skills/vitest/SKILL.md`, `.agents/skills/node/SKILL.md`, `.agents/skills/verification-before-completion/SKILL.md` |

## Recommended Next Step

```text
/bkit-ship #1401
```
