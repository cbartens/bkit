Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

All five tasks in Group 3 (Tasks 6–10) satisfy their `DONE WHEN` and `TEST FIRST` criteria against `build-brief-3-1.md` and `build-diff-3-1.md`, within the configured plan caps (5 tasks and 10 `TEST FIRST` tests in the group; at most 3 tests across 2 files per task):

- **TASK 6:** `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` restricts open-task reuse via `takeoverGroups` (`g.title === TAKEOVER_GROUP_TITLE || g.tasks.some((t) => named.has(t.task))`) and `isPureTakeoverTask` (`takeoverGroups.has(t.group) && (named.has(t.task) || PURE_TAKEOVER_TITLE.test(t.title))`). Regular future groups never receive `build-takeover` rows and keep their own Group Loop schedule, while conflicting pure-takeover destinations fail before writing `planFile` or `status.jsonl`. `.bkit/core/.bkit/workflows.md` and `.bkit/workflows.md` match the pure-takeover reuse rule. Aligns with owner decision `build-decision-1-1.md` Q1 (`Fix now` — Option (1), `assumed: false`; Q2 belongs to Task 15 in Group 4).
- **TASK 7:** `addTakeoverTasks` filters `DEPENDS ON` targets with `plan.tasks.some((t) => t.task === e.task && t.group <= group)` (matching `checkPlanText`'s `dep.group > t.group` check) and validates generated plan text against `checkPlanText(text, caps)` for any new `field`, `depends`, `cap`, or `matrix` problem before writing `planFile` or `status.jsonl`.
- **TASK 8:** Both `addTakeoverTasks` (`tasks.ts`) and the code-step lock (`steps.ts`) compare task order by `parsePlanBlocks(...).tasks` index via `taskOrder` / `isLaterTask` (with numeric fallback only when absent from the plan), so later-group lower-numbered tasks are reused and earlier-group higher-numbered Decision Pause tasks are never treated as later owners.
- **TASK 9:** Both the code-step owner collapse (`steps.ts`) and batch deduplication (`tasks.ts`) match test identity with `path.posix.normalize` and `sameTestName`, collapsing suite-path to bare-name takeover chains to one entry from the latest owner in plan order, allocating one takeover task and one `build-takeover` row, and remaining idempotent on retry.
- **TASK 10:** `.bkit/core/workflows/bkit-build.md` § Pending takeovers (and all rendered host mirrors: `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, plus `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and `.bkit/instructions.md`) loops back (`Re-run from step 1.`) until `pending` is `null`; `pendingTakeovers` / `pendingTakeoverGroups` returns pending takeover groups in ascending group order (and `.bkit/core/.bkit/cli.md` / `.bkit/cli.md` match); and `addTakeoverTasks` checks `pendingTakeoverGroups(original, statusPath).some((g) => g.group === lastGroup)` so it still packs into an unrecorded last takeover group when an earlier takeover group is also pending.

**Test-first audit (`build-tests-green-3-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`, no `Updated tests` or `Already landed` entries. Two `Taken over` tests (both from Task 1 by Task 6, recorded `red` after rewrite and `passed` at green):
- `.bkit/core/engine/commands/workflow/tasks.test.ts` `"a takeover reuses an open later task whose TEST FIRST already names the test"` — rewritten to assert that regular planned `TASK 2` is not reused and pure takeover `TASK 3` is created and reused idempotently on replay; satisfies Task 6 `DONE WHEN` and `Derived Test Matrix`.
- `.bkit/core/engine/commands/workflow/tasks.test.ts` `"a conflicting takeover allocation preserves the plan and status"` — rewritten to assert that regular planned tasks in different groups do not conflict while open pure takeover tasks in different groups throw `takeover allocation conflict` with byte-identical `plan.md` and `status.jsonl`; satisfies Task 6 `DONE WHEN` and `Derived Test Matrix`.

**Verification checks run:** Named-file Vitest unit and integration suites (`pnpm bkit:test:file` on `tasks.test.ts` 64/64, `steps.test.ts` 240/240, `planned-test-lock.integration.test.ts` 13/13, `workflow-shape.test.ts` 352/352 — 669/669 passed); `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` clean; `node dist/cli.js check` clean (0 writes, 0 blockers); `pnpm bkit:text:ceiling check` ok (prompts 77181, workflows 56731); `dist/commands/workflow/tasks.js` and `dist/commands/workflow/steps.js` match sources.

## Identified Gaps Log

None
