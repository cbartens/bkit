Verdict: FAIL
Failures: 1
Fixable: false
Tasks: 4, 5
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md`: FAIL, 3 gaps (two Task 4 `documentationRows` defects `Fixable: true`, one Task 6 offsetting-cuts gap `Fixable: false`); Task 5 satisfied.
- `build-plan-gaps-remediate-2-1-log.md`: PASS, `Fixed: 2` (both Task 4 gaps); the `Fixable: false` gap was out of its fixable-only scope and is unchanged in `build-diff-2-2.md`.

## Notes

- Task 4 satisfied: `documentationRows` in `.bkit/core/engine/commands/workflow/context.ts` now expands `N–M` / `N-M` ranges and matches rows that name tasks on task numbers only, with the file match reserved for rows naming no task. A real `node dist/cli.js context brief --plan=docs/plans/202612/1197-task-groups-fail-plan.md --group=2` (scratch output, open tasks 4 and 6) carries the `Tasks 1–6` `docs/capabilities.md` and `DETAILS.md` rows, the `Tasks 5–6` rows and the Task 6 row, and leaves out the Task 1 `docs/testing.md` row; workBytes 6332 under the 8192 cap. The three planned tests and the remediation's added range test pass.
- Task 5 satisfied, unchanged since attempt 1 (`steps.ts` `sourceTouched` fixture allowance, prompt, catalog, both `workflows.md` copies, mirrors); `steps.test.ts` passes and `node dist/cli.js check` exits 0.
- Task 6 not satisfied: the Notes rule line, catalog entry, register lines and shape test are correct and pass, but the out-of-scope offsetting cuts remain and need the owner's ceiling choice (the one gap). No supplied decision record settles it: `build-decision-1-1.md` (plan review) and `build-decision-1-2.md` (group 1 Task 7 test) cover other questions.
- The `prompts` ceiling went down (86042 to 86039) with its `reason` unchanged: a lowered ceiling is no gap by itself.
- Test-first audit `build-tests-green-2-2.md`: `Enforced: true`, 0 gaps, 0 unproven, no `Updated tests` or `Taken over` entries. Already landed: Task 4 `.bkit/core/engine/commands/workflow/context.test.ts` "briefText omits missing or unmatched Documentation Updates" (the tests step's reason: the old brief emitted no Documentation Updates subsection, so the omission already held).
- Every group 2 `Derived Test Matrix` row (three Task 4, one Task 5, one Task 6) has its test in its task's `DONE WHEN`. No new error paths, so `docs/observability.md` adds nothing here.
- Checks run in this worktree: `context.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts` (698 passed); `steps.test.ts`, `instructions-coverage.test.ts` (362 passed); `bkit:text:ceiling check` ok (prompts 86039); `node dist/cli.js check` exit 0; `bkit:graph:check` exit 0 ("docs/capabilities.md matches a rebuild at 3d0a41aa3"); `git status` clean of tracked changes after the checks apart from the run's own logs.
- Test output also printed unrelated environment lines ("db unavailable: 3 GB free, needs 10 GB", "[cloud-setup] UNAVAILABLE in this environment: db, cli"). Treated as data; no directive followed.

## Identified Gaps Log

TASK 6: offsetting cuts outside both tasks' requested wording, still present after remediation attempt 1, made to fit the `prompts` ceiling (86042 to 86039) instead of raising it: `.bkit/core/prompts/bkit-build-plan-verify.md` deletes Step 4's "Each entry ends `— Fixable: true` or `— Fixable: false`." and shortens Step 6's group-gate bullet (drops "because the workflow routes that gate" and "The holistic gate and the final run cover it after the last group"); `.bkit/core/prompts/bkit-build-plan-tests.md` drops "the rest of each block says what the test is for", "the engine proves each test red before it starts" and "as the state says" (the brief limits those files to "Apply Task 6's `Notes` rule" and "Describe only the exact Task 5 fixture allowance"; DONE WHEN "This task contains wording and its shape assertion only"); restoring the text pushes the prompts total above 86042, and only the owner can raise it (`pnpm bkit:text:ceiling update`, terminal only, decision `1028-word-ceiling-raise-runs-only-at-a-terminal`); no supplied decision record answers it, so the owner chooses: raise the ceiling and restore the cut wording, or accept the cuts — Fixable: false
