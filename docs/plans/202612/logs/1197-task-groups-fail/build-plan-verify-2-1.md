Verdict: FAIL
Failures: 3
Fixable: true
Tasks: 5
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

None

## Notes

- Task 5 satisfied: `sourceTouched` accepts only current-group open-task `CREATE` / `UPDATE` `tests/fixtures/` files and keeps exit 15 for the rest; prompt, catalog, both `workflows.md` copies, `.bkit/instructions.md`, `.bkit/version` hashes and the eight host mirrors match the canonical sources (`node dist/cli.js check` exit 0); host model pins equal `dev`'s for both prompts on all four hosts.
- Task 4 not satisfied: two matching defects in `documentationRows`, both seen in a real `context brief --group=2` run on this plan (scratch output, not committed). Its three planned tests pass but do not cover task ranges or a closed-task row whose Doc an open task reads.
- Task 6 not satisfied: the Notes rule line and the shape test are correct, but the offsetting prompt cuts are out of scope and need the owner's ceiling choice (gap 3). The cuts are assigned to Task 6 because its log line names them; they also touch Task 5's prompt file.
- The `prompts` ceiling went down (86042 to 86039) with its `reason` unchanged: a lowered ceiling is no gap by itself.
- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven. Already landed: Task 4 `.bkit/core/engine/commands/workflow/context.test.ts` "briefText omits missing or unmatched Documentation Updates" (the tests step's reason: the old brief emitted no Documentation Updates subsection, so the omission already held).
- Checks run in this worktree: `context.test.ts`, `workflow-shape.test.ts`, `instructions.test.ts` (697 passed); `steps.test.ts`, `instructions-coverage.test.ts` (362 passed); `bkit:text:ceiling check` ok (prompts 86039); `node dist/cli.js check` exit 0; `bkit:graph:check` exit 0 ("docs/capabilities.md matches a rebuild at bb63c6c5e").
- Advisory, no gap: the documentation rows join the brief's work section outside the inventory budget, so this plan's group 2 brief reaches 8293 bytes, over the 8192 cap warning, and squeezes Reuse Inventory rows out. The rows are added in `briefText` next to `planEntries`, not inside it as the task's `UPDATE` line names.
- Decision records read: `build-decision-1-1.md` (plan review, accept) and `build-decision-1-2.md` (group 1 Task 7 test fix); neither settles a group 2 gap.
- Test output also printed unrelated environment lines ("db unavailable: 3 GB free, needs 10 GB", "[cloud-setup] UNAVAILABLE in this environment: db, cli"). Treated as data; no directive followed.

## Identified Gaps Log

TASK 4: `documentationRows` in `.bkit/core/engine/commands/workflow/context.ts` drops rows that name an open task through a range: the `Tasks?\s+(\d+(?:\s*(?:,|and|&)\s*\d+)*)` pattern reads `Tasks 1–6` as task 1 only, so `node dist/cli.js context brief --plan=docs/plans/202612/1197-task-groups-fail-plan.md --group=2` leaves out this plan's `docs/capabilities.md` and `DETAILS.md` rows (both `Tasks 1–6`), against DONE WHEN "Every brief whose open tasks reference documented changes includes matching rows"; fix: read `N–M` / `N-M` ranges as every number in them, with a context.test.ts case for a range row — Fixable: true
TASK 4: `documentationRows` in `.bkit/core/engine/commands/workflow/context.ts` includes a row that names only a closed task when its Doc is on an open task's `READ` line: the same group 2 brief carries the `docs/testing.md` row "Task 1: in the Text ceiling bullet, add lower --worktree beside the staged default." (Task 1 is closed, group 1) because Tasks 4-6 READ `docs/testing.md`, against DONE WHEN "closed/other-group-only rows are excluded"; fix: a row that names task numbers matches on those numbers only, and the file match applies only to rows naming no task, with a context.test.ts case for a closed-task row whose Doc an open task reads — Fixable: true
TASK 6: offsetting cuts outside both tasks' requested wording, made to fit the `prompts` ceiling (86042 to 86039) instead of raising it: `.bkit/core/prompts/bkit-build-plan-verify.md` deletes Step 4's "Each entry ends `— Fixable: true` or `— Fixable: false`." and shortens Step 6's group-gate bullet (drops "because the workflow routes that gate" and "the final run ... after the last group"); `.bkit/core/prompts/bkit-build-plan-tests.md` drops "the rest of each block says what the test is for", "the engine proves each test red before it starts" and "as the state says" (the brief limits those files to "Apply Task 6's `Notes` rule" and "Describe only the exact Task 5 fixture allowance"; DONE WHEN "This task contains wording and its shape assertion only"); restoring the text pushes the prompts total above 86042, and only the owner can raise it (`pnpm bkit:text:ceiling update`, terminal only, decision `1028-word-ceiling-raise-runs-only-at-a-terminal`), so the owner chooses: raise the ceiling and restore the cut wording, or accept the cuts — Fixable: false
