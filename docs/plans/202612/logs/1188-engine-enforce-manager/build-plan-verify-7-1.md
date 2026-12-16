Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 31, 32, 33
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 7

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Verified Group 7 (`Tasks 30, 31, 32, 33`) against `build-diff-7-1.md`, `build-brief-7-1.md`, `build-plan-tests-7-log.md`, `build-plan-tasks-7-log.md`, `build-tests-green-7-1.md`, `build-plan-current.md`, and `build-decision-1-1.md` (which only records Q1 acceptance for Group 3 Task 10).
- Checks run (load average < 10 before each run):
  - `unit` (Vitest on `.bkit/core/engine/ledgers/status.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`): 3 files passed, 426 tests passed.
  - `pnpm typecheck`: `tsc --noEmit` passed; `tsc -p tsconfig.test.json` failed with 2 errors in Task 30's two `TEST FIRST` tests (`status.test.ts:1246` `TS2304: Cannot find name 'StatusRow'`; `workflows.test.ts:3346` `TS2339: Property 'list' does not exist on type '{}'`).
  - `oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings` and `prettier --check` on the 6 changed source/test files: 0 warnings, 0 errors.
- **Task 30 (not satisfied — 2 fixable gaps):** Implementation in `.bkit/core/engine/ledgers/status.ts:627-636` (`activeRunStatusRows` excludes `idx < startedIdx` when `rowMs === startMs`), `.bkit/core/engine/commands/workflow/workflows.ts:1420-1425` (`lastOfType` sorts by `tsCompare(a.at, b.at)`), and rebuilt `dist/ledgers/status.js` + `dist/commands/workflow/workflows.js` satisfy the behavioural `DONE WHEN`, and both `TEST FIRST` tests passed red → green at runtime. However, `build-plan-tasks-7-log.md` reported `Verdict: FAIL` with two `BLOCKED — TASK 30` entries because both Task 30 `TEST FIRST` tests fail `pnpm typecheck` (`tsc -p tsconfig.test.json`); `BLOCKED` log lines never satisfy a task. Both test-type errors are `Fixable: true` (via takeover).
- **Task 31 (satisfied):** `continuedByOwnerEscalate` in `.bkit/core/engine/commands/workflow/counters.ts:419-446` (and `dist/commands/workflow/counters.js`) checks `lastPause` across the entire active run (`lastPause > lastGrant && run[lastPause]?.reason === "escalate" && lastOwnerAnswer > lastPause`), and its `TEST FIRST` test in `counters.test.ts` went red → passed with clean typecheck/lint.
- **Task 32 (satisfied):** `grantCommandFilePath` in `.bkit/core/engine/commands/workflow/counters.ts:261-291` checks containment against `checkoutRoot(cwd)`, `checkoutRoot(displayCwd)`, and `mainCheckout` with path-segment boundary checks and emits POSIX relative `--file` paths from `displayCwd`; `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts:626-636` passes `displayCwd: ctx.cwd`. Both `TEST FIRST` tests typecheck and pass cleanly.
- **Task 33 (satisfied):** `continuedByOwnerEscalate` in `.bkit/core/engine/commands/workflow/counters.ts:419-446` (and `dist/commands/workflow/counters.js`) rejects grants when the active run already has `workflow-failed` or `workflow-done` for `workflow` or a later non-escalate `owner-pause`, and its `TEST FIRST` test in `counters.test.ts` went red → passed with clean typecheck/lint.
- **Test-first audit (`build-tests-green-7-1.md`):** `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. `Already landed` entries (no gap):
  - Task 32 `.bkit/core/engine/commands/workflow/counters.test.ts` `counters escalate keeps --file relative without leaking checkout root across linked worktrees` — passed at red and accepted by tests step: Group 6 Task 26 already updated `grantCommandFilePath` in `.bkit/core/engine/commands/workflow/counters.ts:261-291` to check `mainCheckout` containment and emit a cwd-relative POSIX `--file` path across linked worktrees.
  - Task 32 `.bkit/core/engine/commands/workflow/workflows.test.ts` `workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout` — passed at red and accepted by tests step: Group 6 Task 26 already updated `failVerb` in `.bkit/core/engine/commands/workflow/workflows.ts:630-635` to pass `displayCwd: ctx.cwd` and `grantCommandFilePath` in `.bkit/core/engine/commands/workflow/counters.ts:261-291` to format `--file` relative to `displayCwd` without leaking the checkout root.

## Identified Gaps Log
TASK 30: `.bkit/core/engine/ledgers/status.test.ts:1246` `activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started` fails `pnpm typecheck` (`tsc -p tsconfig.test.json`) with `TS2304: Cannot find name 'StatusRow'` (`type StatusRow` is not imported in `status.test.ts`; logged `BLOCKED` in `build-plan-tasks-7-log.md`, fixable via takeover) — Fixable: true
TASK 30: `.bkit/core/engine/commands/workflow/workflows.test.ts:3346` `workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds` fails `pnpm typecheck` (`tsc -p tsconfig.test.json`) with `TS2339: Property 'list' does not exist on type '{}'` on `outcomeFrac?.unsticks?.list.map(...)` (logged `BLOCKED` in `build-plan-tasks-7-log.md`, fixable via takeover) — Fixable: true
