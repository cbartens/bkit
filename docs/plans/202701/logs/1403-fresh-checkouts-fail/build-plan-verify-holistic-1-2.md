Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2.

## Integration Gaps

0. What was checked between the groups and with the code around them:

- **Tasks 4 and 5, `worktrees.ts`:** the task 5 filter sits inside task 4's check for a clean `dev`, before any fetch or switch. Ship's condition, `main`, a detached checkout and debug are unchanged.
- **Step 1 and setup:** by reading, the comment body file and `.bkit/friction.jsonl` are the only files Step 1 of design, plan and build can leave in the checkout. The workflow lock is covered by the `.gitignore` block bkit ships, session files go under the git folder, and `steps gate` writes no file. A tracked ledger with changes is committed before setup runs.
- **Tasks 1 and 4:** the switch happens in the main checkout, where setup does no install, so the setup script does not run there. This matches the plan and `.bkit/core/.bkit/workflows.md`.
- **Exit codes:** no new code. The build workflow routes 0 and 3 by name and sends the rest to the Failure Path.
- **Task 2:** `push-gate.ts` starts its gate through `runGateUnderLock`, which loads `.envrc` through `loadGateEnv`. Nothing in this branch's diff touches those files.
- **Docs:** `workflows.md` and `README.md` describe the setup script and the two left-out files as the code behaves.

## Previously Attempted

- `build-plan-verify-holistic-1-1.md`: `PASS`, for group 1 only, before task 5 was added.
- `build-plan-verify-2-1.md`: `FAIL`, no recorded approval for task 5's seven protected files. Closed by `build-decision-1-2.md`, as `build-plan-verify-2-2.md` (`PASS`) records.
- There are no gap-remediation logs.

## Notes

- **Checks run here, all exit 0:** `worktrees.integration.test.ts` 128 passed and 3 skipped, `worktrees.test.ts` 139, `instructions.test.ts` 154, `tests.test.ts` 344, `push-gate.test.ts` 37, `gate-env.test.ts` 10, `pnpm typecheck`, `pnpm bkit:text:ceiling check`, and Prettier on the three `worktrees` source and test files and `docs/testing.md`. All nine planned tests passed by name. The three skipped tests cover an excludes file and directory names that differ only in case.
- **Existing tests:** the only removed test line is the title that task 4 allows to change. No assertion changed.
- **Task 2:** landed before this build in `ed08117af`, `0e6adebaa` and `af288d0d7`, all in `HEAD`.
- **Copies:** the seven hashes checked in `.bkit/version` match their files, and the `Check secrets first` bullet is the same text in every carrier checked.
- **Not run:** the compiled CLI in a scratch repository (excluded by this check's instructions), a real cloud session on `dev`, and a real project that builds its packages in the setup script. Those outcomes are judged from tests with a stub package manager and from reading. `dist/commands/workflow/worktrees.js` was compared with the source by reading, not by a build.
- **Approval, tasks 1, 3 and 4:** `build-decision-1-1.md`, `Accept` by `manager` (assumed, not the owner's acceptance). `bkit decisions answers` now prints `approvedSensitive: null` for it, because task 5 added entries to the plan's list after the answer. Checked against the plan as it stood before task 5, the same engine function returns all 15 entries, and the accepted list equals that plan list word for word. So the approval stands.
- **Effect of that `null` on later steps:** a later step that reads only `approvedSensitive` will find no approval for the files of tasks 1, 3 and 4. Point it to this note.
- **Approval, task 5:** `build-decision-1-2.md`, Q1 to Q7 each `Fix now` by `manager`, not assumed, one per file. Those files have not changed since `4f62d089a`, the commit the manager read.
- **`Breaking Changes confirmed`** is unticked in the plan. The two records above carry the approvals.
- **Text limit:** `prompts` rises from 90062 to 90110 with a changed `reason`, and `managerRaises` gains `"1403": 48`, under `build-decision-1-1.md`.
- **Unproven tests (the owner answers them at the end of the build):** task 2 `.bkit/core/engine/commands/workflow/tests.test.ts` "a gate starts through direnv when .envrc exists"; task 2 `.bkit/core/engine/commands/ci/push-gate.test.ts` "the push gate starts through direnv when .envrc exists". Both pass now; no failing run was recorded before the code.
- **Before landing:** `.husky/pre-push` still holds the four short-check lines for this branch (`e96090726`). The plan keeps them by owner decision (Q18 A), and the manager removes them before the code lands. The owner's tracker comment was not opened.
- **Deferred, outside the tasks' `DONE WHEN`:** `1403-adopt-linked-worktree-switches-main-checkout`, `1403-adopted-cloud-clone-skips-setup-script` (needs an owner decision) and `1403-untracked-friction-file-blocks-switch`, all `LOW` and named in the plan.
- **Files outside the task fields:** `DETAILS.md` and `docs/capabilities.md` (refreshed graph), `docs/deferrals.jsonl` (the three rows above) and `.bkit/friction.jsonl` (11 rows on failed tracker comments).

## Identified Gaps Log

None
