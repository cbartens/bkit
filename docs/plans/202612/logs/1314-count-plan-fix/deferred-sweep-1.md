Verdict: PASS
Failures: 0
Lazy: 0

<!-- verdict:end -->

# Deferred Sweep

## Planned vs Delivered

Plan reviewed: `docs/plans/202612/1314-count-plan-fix-plan.md` against branch diff `d8816d06053ce4bae286deec8e075268bf103432..bf08aaae9c5810ba4fac2f1c79dabe55f8b903d2` (worktree HEAD `bf08aaae9c5810ba4fac2f1c79dabe55f8b903d2`).

Independent checks executed in this worktree:

- Unit tests (`pnpm bkit:test:file .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts`): exit 0, 3 files passed, 511/511 tests passed (`counters.test.ts` 118, `steps.test.ts` 320, `tasks.test.ts` 73).
- Compiled output freshness (`node scripts/gate/bkit-check-dist.mjs --ref=HEAD`): exit 0 (`dist/commands/workflow/counters.js`, `dist/commands/workflow/tasks.js`, and `dist/commands/workflow/steps.js` match source).
- Disabled-tests scan (`node dist/cli.js branches scan-diff --disabled-tests --base=d8816d06053ce4bae286deec8e075268bf103432`): exit 0, `found: false`, `paths: []`, `disabled: []`.
- Full build gate evidence in `docs/plans/202612/logs/1314-count-plan-fix/run-tests-2.md` (`pnpm bkit:gate:static-unit-integration`): PASS, 0 failures (static, unit, bats, awake, and 74 integration files / 2901 tests).

<!-- prettier-ignore -->
| Plan Item | Intended Deliverable | Status | Source & Test Evidence |
| --- | --- | --- | --- |
| TASK 1 / Success Criteria 1, 2, 4 | Count substantive non-tick edits to the active run's plan in `loopProgress` for `build-plan-verify` and `build-plan-verify-holistic` when comparable failures drop, keeping `SOURCE_PATHS`, `build.tests`, `decisions skip`, unchanged/higher counts, other-plan edits, latest-unchanged, and unknown/incomparable behavior intact; document coverage in `docs/testing.md`; rebuild `dist/commands/workflow/counters.js`. | Delivered | `.bkit/core/engine/commands/workflow/counters.ts:45,797-841` (`changed` supplements `sourceChanged` only for `build` verify/holistic with strictly lower failures and checkbox normalization `/^(\s*- )\[[ xX]\]/gm`); `.bkit/core/engine/commands/workflow/open-decision.ts:770-841` untouched in branch diff; `.bkit/core/engine/commands/workflow/decisions.ts:1125` consumes `loopProgress`; `docs/testing.md:66`; `dist/commands/workflow/counters.js` verified fresh; both matrix tests pass in `.bkit/core/engine/commands/workflow/counters.test.ts:16-163`. |
| TASK 2 / Success Criteria 3, 5 | Contain `--plan`, `--green`, and `--decision` inputs against `ctx.cwd` in `readPlan` and `preparePlanTick`, and prevalidate verification inputs in `steps finish` (`build-plan-verify`, `build-plan-verify-holistic`) before content reads, `bkit:generate`, staging, ticks, status rows, or commits, exiting `EXIT.USAGE` (2) on escapes while accepting in-checkout absolute paths; update `docs/security.md`; rebuild `dist/commands/workflow/tasks.js` and `dist/commands/workflow/steps.js`. | Delivered | `.bkit/core/engine/commands/workflow/tasks.ts:68-115,662-663` (`containedPlanInput`, `readPlan`, `preparePlanTick`); `.bkit/core/engine/commands/workflow/steps.ts:128,1534-1537,1553-1556` (prevalidation of `--plan`, `--green`, and expanded `fill(green, attempt)`, while unsupported `--decision` exits 2 at flag parse before `finish`); `docs/security.md:65`; `dist/commands/workflow/tasks.js` and `dist/commands/workflow/steps.js` verified fresh; matrix tests pass in `.bkit/core/engine/commands/workflow/steps.test.ts:66-171` and `.bkit/core/engine/commands/workflow/tasks.test.ts:33-105`. |
| TASK 3 | Commit group verification rows in temporary Git fixture before checking `sourceChangedSinceVerify` is `false` while running full matrix through `counters progress` and `decisions counts`. | Delivered | `.bkit/core/engine/commands/workflow/counters.test.ts:90-160` (`planProgressMatrix(false)` commits `status.jsonl`, retains `sourceChangedSinceVerify` `false` assertion, and exercises both public commands; passes). |
| TASK 4 | Commit whole-build verification rows in the same fixture before checking `sourceChangedSinceVerify` is `false` while running full matrix through both commands. | Delivered | `.bkit/core/engine/commands/workflow/counters.test.ts:90-163` (`planProgressMatrix(true)` commits `status.jsonl`, retains `sourceChangedSinceVerify` `false` assertion, and exercises both public commands; passes). |
| TASK 5 | Pass supported `--plan` and `--green` paths for both verification finish positive controls, keep rejecting unsupported `--decision`, and verify decision containment through `preparePlanTick` without adding a new flag. | Delivered | `.bkit/core/engine/commands/workflow/steps.test.ts:66-171` (`assertDecisionPreparationRefused` verifies exit 2 unknown flag and `preparePlanTick` refusal with zero outside reads; positive controls use in-checkout absolute `--plan` and `--green` for both verification steps; passes). |
| TASK 6 | Reject resolved targets entering `.git` (case-insensitive) or crossing a strict descendant directory containing `.git` (nested linked worktrees under `.worktrees/` or submodules) with `EXIT.USAGE` (2) before reads or ticks while allowing callers running inside a linked worktree; rebuild `dist/commands/workflow/tasks.js`. | Delivered | `.bkit/core/engine/commands/workflow/tasks.ts:91-102` (segment and descendant `.git` guard on `realTarget`); `dist/commands/workflow/tasks.js` verified fresh; `.bkit/core/engine/commands/workflow/tasks.test.ts:110-156` and `.bkit/core/engine/commands/workflow/steps.test.ts:177-238` pass. |
| TASK 7 | Accept absolute paths that canonicalize inside the active checkout's canonical root (`fs.realpathSync.native ?? fs.realpathSync`) through symlinked checkout prefixes or case variants, while continuing to reject relative lexical traversals, outside absolute paths, external file symlinks, and external symlinked parents with exit 2; rebuild `dist/commands/workflow/tasks.js`. | Delivered | `.bkit/core/engine/commands/workflow/tasks.ts:77-90` (lexical check scoped to relative arguments, canonical root and ancestor realpath checks); `dist/commands/workflow/tasks.js` verified fresh; `.bkit/core/engine/commands/workflow/tasks.test.ts:158-190` and `.bkit/core/engine/commands/workflow/steps.test.ts:240-276` pass. |
| TASK 8 | Resolve the plan's Git tree path with POSIX `/` separators relative to `git rev-parse --show-toplevel` so `git show` reads historical plan blobs in root, nested subdirectory, and Windows checkouts while returning `false` on absent/unreadable blobs; rebuild `dist/commands/workflow/counters.js`. | Delivered | `.bkit/core/engine/commands/workflow/counters.ts:808-830` (canonical `gitTop` + `top`, relative containment check, POSIX separator join before `git show`); `dist/commands/workflow/counters.js` verified fresh; `.bkit/core/engine/commands/workflow/counters.test.ts:166-277` passes (including nested tick-only control). |

## Blocking Deferrals

None

## Test Coverage Review

None

Scan verification: `node dist/cli.js branches scan-diff --disabled-tests --base=d8816d06053ce4bae286deec8e075268bf103432` exited 0 with `found: false`, `paths: []`, `disabled: []`. Independent corroboration across all changed test files (`git diff d8816d06053ce4bae286deec8e075268bf103432..bf08aaae9c5810ba4fac2f1c79dabe55f8b903d2 -- '*.test.*'`, covering `counters.test.ts`, `steps.test.ts`, and `tasks.test.ts`) confirmed only 2 deleted lines total (import statements at `tasks.test.ts:17,23` expanded to import `vi` and `containedPlanInput`), zero removed tests or assertions, and zero added skip/only/todo/xfail/skipIf disabling markers.

## Exempt Deferrals

### Plan-declared out-of-scope and non-goal items

- **Keep `SOURCE_PATHS`, the tests loop (`build-run-tests`), and `decisions skip` (`sourceChangedSinceVerify`) unchanged** — Status: `Exempt`. Leaves plan-only progress outside `build.tests` and `decisions skip`. Declared before build in `docs/plans/202612/1314-count-plan-fix-plan.md` § `Out of Scope` and owner scope approval `Q25 A` (`docs/plans/202612/logs/1314-count-plan-fix/build-input-1.md`). `reason`: `scope-declared`.
- **No new sandbox, repository-wide scan, or race-proof filesystem layer** — Status: `Exempt`. Leaves TOCTOU filesystem races and inputs outside the listed task/verification boundaries uncovered. Declared before build in `docs/plans/202612/1314-count-plan-fix-plan.md` § `Out of Scope` and § `Alternative Approaches & Recommendations` (`Q26 A` in `build-input-1.md`). `reason`: `scope-declared`.
- **Retain normal review, test, and retry limits with no additional attempt, model judgement, or additional protected edits** — Status: `Exempt`. Leaves loop budgets and broader protected surfaces unchanged. Declared before build in `docs/plans/202612/1314-count-plan-fix-plan.md` § `Out of Scope` and § `Alternative Approaches & Recommendations` (`Q25 A` / `Q26 A` in `build-input-1.md`). `reason`: `scope-declared`.
- **No publishing or branch landing inside the build run** — Status: `Exempt`. Leaves PR/push/landing to the post-build ship/landing step. Declared before build in `docs/plans/202612/1314-count-plan-fix-plan.md` § `Verification Plan` and `build-input-1.md` (`publish=false`). `reason`: `scope-declared`.

### Advisory plan preconditions and build-process steps

- **Un-ticked `- [ ] Breaking Changes confirmed` checkbox in the plan file** — Status: `Exempt`. Located in `docs/plans/202612/1314-count-plan-fix-plan.md` § `Breaking Changes & Naming Review`. Direct owner approval for the plan and its listed protected edits was recorded in `docs/plans/202612/logs/1314-count-plan-fix/build-decision-1-1.md` (`PLAN_REVIEW`, owner answer `A`) and `build-input-1.md` (`Q51 A`). Advisory plan-precondition bookkeeping per sweep Process step 6.
- **Standalone built-CLI scratch-consumer exercise** — Status: `Exempt`. Noted in `docs/plans/202612/1314-count-plan-fix-plan.md` § `Verification Plan`. The build ran `pnpm bkit:gate:static-unit-integration`, `bkit-check-dist.mjs`, and real-filesystem/Git Vitest tests, without a separate recorded `node dist/cli.js` scratch-consumer log. Advisory build-process step per sweep Process step 6.

### Deferral ledger adjudication (`docs/deferrals.jsonl`)

Read-only note on `bkit ledgers triage`: `bkit ledgers triage --fid=1314-count-plan-fix --plan=docs/plans/202612/1314-count-plan-fix-plan.md` was **not executed** against this worktree because this sweep is read-only (host rule: do not modify tracked files while independent review runs) and static analysis of `.bkit/core/engine/commands/workflow/ledgers.ts:2906-2923,3105-3142` shows executing it would mutate tracked `docs/deferrals.jsonl` by appending two erroneous `unjustified` / `TRIAGED` rows for predecessor `#1216` `out-of-goal` deferrals (`docs/deferrals.jsonl:848-849`) whose `references` point to `#1314` as the implementing issue and whose `key` prefix (`1216-holistic-fix-edits-challenge-out-of-goal-...`) does not match `triageDeferrals`'s `1314-...` prefix exemption. Ledger integrity was verified read-only via `node dist/cli.js ledgers query --ledger=deferrals --status=OPEN --brief --limit=500` (paged to `nextCursor: null`; `coverage.status: clean`, 972 lines, 0 malformed) and `git grep -n "1314" docs/deferrals.jsonl`.

- **`1314-count-plan-fix-challenge-low-bkit-core-engine-commands-workflow-tasks-ts-651-c867f79d`** — Status: `Exempt`. Located at `docs/deferrals.jsonl:870` (`status: "OPEN"`, `severity: "LOW"`, `by: { workflow: "build", step: "build-challenge" }`, `references: ["1314-count-plan-fix"]`). Leaves companion `status.jsonl` read by `readDecision` in `preparePlanTick` (`.bkit/core/engine/commands/workflow/tasks.ts`) without `containedPlanInput` (requires a planted symlink inside the checkout; rated `LOW` under `.agents/rules.md` § Threat model). `reason`: `low-severity` (exempt per `.bkit/jsonl.md` § Deferral Reason and `ledgers.ts:3101-3104`).
- **`1314-count-plan-fix-challenge-out-of-goal-bkit-core-engine-commands-workflow-steps-ts-1533-af8fa1f4`** — Status: `Exempt`. Located at `docs/deferrals.jsonl:871` (`status: "OPEN"`, `severity: "MEDIUM"`, `by: { workflow: "build", step: "build-challenge" }`, `references: ["1314-count-plan-fix"]`). Leaves `steps finish --plan` on `build-plan-tests` / `CODE_STEPS` (`.bkit/core/engine/commands/workflow/steps.ts:1533`) and exported `addTakeoverTasks` (`.bkit/core/engine/commands/workflow/tasks.ts`) outside `#1314`'s `build-plan-verify` / `build-plan-verify-holistic` scope. `reason`: `out-of-goal` (exempt per `.bkit/jsonl.md` § Deferral Reason and `ledgers.ts:3105-3115`).
- **`1314-count-plan-fix-challenge-low-bkit-core-engine-commands-workflow-tasks-ts-669-c867f79d`** — Status: `Exempt`. Located at `docs/deferrals.jsonl:872` (`status: "OPEN"`, `severity: "LOW"`, `by: { workflow: "build", step: "build-challenge" }`, `references: ["1314-count-plan-fix"]`). Re-emitted copy of the same `readDecision` companion `status.jsonl` finding after Group 2 shifted the line from `tasks.ts:651` to `tasks.ts:669`. `reason`: `low-severity` (exempt per `.bkit/jsonl.md` § Deferral Reason and `ledgers.ts:3101-3104`).

Informational note on predecessor `#1216` rows referencing `#1314` (not deferrals of `#1314`):

- `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` (`docs/deferrals.jsonl:848`, `status: "TRIAGED"`, `reason: "out-of-goal"`) and `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-steps-ts-2133-6dcd2a78` (`docs/deferrals.jsonl:849`, `status: "TRIAGED"`, `reason: "out-of-goal"`) are the two upstream `#1216` deferrals that `#1314` implements and satisfies. They are ready for closure (`CLOSED`) once `#1314` lands.

## Lazy Deferrals

None

## Handover Notes

None

