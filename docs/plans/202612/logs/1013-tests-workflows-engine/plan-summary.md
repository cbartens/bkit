Verdict: CONCERNS
Failures: 0
<!-- verdict:end -->

# Plan Summary

## Verdict

CONCERNS

- 1 deferral(s) from this run remain open

## Decisions Taken Without You

None

## Steps

<!-- prettier-ignore -->
| Step | Verdict | Failures | Attempts | Artifact |
| --- | --- | --- | --- | --- |
| plan-start-workflow | - | - | 1 | - |
| plan-worktree-setup | - | - | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-input-1.md` |
| plan-generate | - | - | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-generate-check.md` |
| plan-fetch-context | - | - | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/related-deferrals.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/related-failures.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 15 | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-review-1.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-review-2.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-scope-check.md` |
| plan-apply-review | PASS | - | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-update-check.md` |

## Resolved Findings

- plan-review CONCERNS, resolved by plan-apply-review

## Assessment History

<!-- prettier-ignore -->
| Step | Verdict | Attempt | Artifact |
| --- | --- | --- | --- |
| plan-start-workflow | - | - | - |
| plan-worktree-setup | - | - | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-input-1.md` |
| plan-generate | - | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-v1-draft.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-generate-check.md` |
| plan-fetch-context | - | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/related-deferrals.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/related-failures.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-related-issues.md` |
| plan-review | CONCERNS | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-review-1.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-review-2.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-scope-check.md` |
| plan-apply-review | PASS | 1 | `docs/plans/202612/logs/1013-tests-workflows-engine/plan-v2-reviewed.md`, `docs/plans/202612/logs/1013-tests-workflows-engine/plan-update-check.md` |

## Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

After each test round, in build and in debug, one engine call reads the recorded `test-run` row and prints the verdict and the next step. The workflow follows what it printed.

### Success Criteria

- For the build's and debug's test steps (`build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`), `bkit steps finish` reads verdict, scope, and failures from the `test-run` row of the same step and attempt, refuses when the row is missing, and rejects `--verdict`; the `--verdict` flag on test steps and the "Decide `TEST_VERDICT`" lines are gone.
- `bkit loops next --workflow=debug` (shared with `#1000`'s `bkit loops next` built on `LOOPS`) prints `next` plus the loop fields, and the hand-matched routing blocks at `bkit-debug.md:425-475` (and duplicate `Loop Question` pre-checks at `:140-147`) are deleted.
- Progress compares the sets of failing test names against the previous comparable round (not round 1): when at least one test that failed in the previous round now passes ("A fixed, B exposed") and source code changed, the round counts as progress (`closing`), while the existing cap on rounds still ends a loop that goes in circles.
- `bkit-build.md` and `bkit-debug.md` are shorter than before the change, and `.bkit/core/.bkit/workflows.md` is updated in the same change.

### Process Sketch

- **WHEN** `bkit-build.md` (Steps 8, 10, or 12) or `bkit-debug.md` (Step 3) finishes a test step via `bkit steps finish` **→ THEN** `steps finish` looks up the active run's latest `test-run` row for that step and attempt, populates `verdict`, `scope`, and `failures` on the `step-done` row without `--verdict`, `--scope`, or `--failures` flags, and exits `2` (`EXIT.USAGE`) if `--group` is missing on `build-group-gate`, if the `test-run` row is absent or malformed, or if `--verdict`, `--scope`, `--field=scope=...`, or `--failures` is passed.
- **WHEN** a fix round runs between two comparable test or gated-verify rounds **→ THEN** `loopProgress` compares the latest round's `test-run` `{ verdict, failedTests }` (treating `verdict === "PASS"` as `[]`) against the immediately preceding comparable round: if at least one previously failing test now passes and source code changed — or an unnamed `FAIL` `test-run` row compiles into named test cases or `PASS`, or verify-gap counts fall under an unchanged gate — `trend` is `closing` even when newly exposed tests raise the total failure count.
- **IF** none of the previous round's failing tests now passes (or a test passed with zero source code diff) **→ THEN** `loopProgress` reports `worse` when new failing tests appeared (including a `PASS`-to-`FAIL` gate regression or a regression from named tests to a pre-test compile failure) and `stuck` when the failing test set and verify gaps are unchanged (or `codeChanged` is `false`), while the loop's `maxAttempts` cap still terminates alternating A/B cycles.
- **WHEN** `bkit-debug.md` Step 3 finishes `debug-run-tests` and calls `bkit loops next --file="{STATUS}" --workflow=debug --repro={REPRO}` **→ THEN** the engine reads the recorded round and `LOOPS` (`fix` and `soak` across all runs), emits `next` (`push`, `continue`, `reproduce`, `fix`, `soak`, `pause`, or `failure`) alongside `gateVerdict`, `attempt`, `scope`, `debugMode`, `escalatedToSoak`, `maxExceeded`, `counts`, `trendLine`, `retryNote` (pre-formatted unasked-retry narration on `fix` attempt > 1 and `soak`), and `#1000`-compatible `pause*` fields (`null` whenever `next !== "pause"`), and Step 3 follows `next` directly (recording `status meta --debug-mode=SOAK` when `escalatedToSoak` = `true`).
- **IF** `bkit loops next --workflow=debug` returns `next: pause` (either `stuck` / `worse` trend with `ask` effective, or used-up `debug.soak` allowance with `ask` effective and `maxExceeded: true`) **→ THEN** `Loop Question` asks the owner directly using the engine-printed `pauseLoop`, `pauseAttempt`, `pauseMax`, `maxExceeded`, `counts`, and `trendLine` without re-running `counters progress`.

### Concrete Example

**Setup:** A developer runs `/bkit-debug #42` (`DEBUG_MODE = NORMAL`, `REPRO = false`, `debug.fix.maxAttempts = 2`, `debug.fix.ask = true`) on a branch where round 1 fails on `src/auth.test.ts > rejects expired token`.

**Steps:**

1. Step 3 round 1 runs `bkit tests run` (exit `1`, writing `test-run` attempt `1` with `verdict: "FAIL"`, `failures: 1`, `failedTests: ["src/auth.test.ts > rejects expired token"]`), then runs `bkit steps finish --file="{STATUS}" --workflow=debug --step=debug-run-tests --field=source=local --field=ciGeneration=0 --attempt=next --derived-artifact=... --clamp-log=debug-run-tests:1 --commit=none --number=3 --post --title="Run Tests"` → System derives `verdict: "FAIL"`, `scope`, and `failures: 1` from the `test-run` row, then `bkit loops next --file="{STATUS}" --workflow=debug --repro=false` prints `next: fix`, `gateVerdict: FAIL`, `attempt: 1`, `debugMode: NORMAL`, `escalatedToSoak: false`, `retryNote: ""`, `pauseAttempt: null`, routing straight to Step 4 → Step 6 → Step 7.
2. Step 7 fixes token expiry, which unblocks downstream handler execution and exposes two latent failures (`src/session.test.ts > refreshes cookie` and `src/session.test.ts > clears state`). Step 3 round 2 runs `bkit tests run` (`failures: 2`, `failedTests` holding the two session tests and no longer `rejects expired token`), finishes via `steps finish`, and runs `bkit loops next --file="{STATUS}" --workflow=debug --repro=false` → System sees `rejects expired token` from round 1 now passes and source code changed, computes `trend: closing` (`1 → 2`), and prints `next: fix`, `attempt: 2`, `retryNote: "debug fix: attempt 2 of 2, taken without asking (...)"`, `pauseAttempt: null`, `pauseMax: null`, narrating `{RETRY_NOTE}` and routing to Step 4 without stopping at `Loop Question`.
3. Step 7 fixes both session tests; Step 3 round 3 runs `bkit tests run` (exit `0`, `verdict: "PASS"`, `failures: 0`), `steps finish` records `verdict: "PASS"` and `failures: 0` from the `test-run` row, and `bkit loops next --file="{STATUS}" --workflow=debug --repro=false` sees completed `debug-failure-remediate` rows in the active run and prints `next: push`, `gateVerdict: PASS`, routing straight to Step 9 (`Push Remediation`) → Step 10 → Step 11.

**Outcome:** Neither `bkit-build.md` nor `bkit-debug.md` computes `TEST_VERDICT` or passes `--verdict` / `--scope` / `--failures` on test steps; the "1 → 2 failures because A passed and B, C were exposed" round continues unattended as `closing` instead of pausing as `worse`; and `bkit-debug.md` Step 3 replaces four multi-command routing sub-steps with one `bkit loops next` call.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| "A fixed, B and C exposed" (`prev` failed `["A"]`, `last` failed `["B", "C"]`, `codeChanged = true`) | At least one test from `prev` (`"A"`) is absent from `last`'s `failedTests`, so `loopProgress` returns `trend: "closing"` and `recommend: "try-again"` even though `failures` rose `1 → 2`. |
| Multi-round chain (`round 1: ["A", "B"]` → `round 2: ["B"]` → `round 3: ["B"]`) | Round 3 compares against round 2 (`prev`), not round 1: zero tests from round 2 passed in round 3, so round 3 returns `trend: "stuck"` (even though `"A"` from round 1 is still passing). |
| Alternating A/B loop (`round 1: ["A"]` → `round 2: ["B"]` → `round 3: ["A"]`) | Round 2 (`"A"` fixed) and round 3 (`"B"` fixed) each read `closing` relative to the previous round, and the frozen `maxAttempts` cap terminates or pauses the loop once the round budget is spent. |
| Compile/static failure in round 1 (`prevRow.verdict: "FAIL"`, no `failedTests`) fixed in round 2 so tests run and expose 3 named failures or pass (`codeChanged = true`) | `loopProgress` checks `prevRow?.verdict === "FAIL"` (on the `test-run` row, never `prev.verdict` on a verify row) and returns `trend: "closing"` instead of `worse`. |
| Named test failure in round 1 (`failedTests: ["A"]`) followed by a compile/syntax break in round 2 (`lastRow.verdict: "FAIL"`, `failedTests` absent) | `loopProgress` does not treat missing `failedTests` on a `FAIL` `test-run` row as `"A"` passing; it returns `trend: "worse"` (`recommend: "stop"`). |
| Gated `verify` / `holistic` `PASS`↔`FAIL` transitions (`tests.ts` omits `failedTests` on `PASS` `test-run` rows) and verify-gap changes under an unchanged red gate | `lastRow.verdict === "PASS"` maps to `lastTests = []` so clearing a failing gate beside open verify gaps returns `closing` (on code change); a `PASS` → `FAIL` gate regression (`prevRow.verdict === "PASS"`, `lastRow.verdict === "FAIL"`) returns `worse` even if verify gaps fell; and when failing gate test sets are identical (`fixedCount === 0 && newCount === 0`), gated loops fall back to `loopTrend([prev, last], codeChanged)` so verify-gap reductions still return `closing`. |
| Truncated `failedTests` (`failedTestsTruncated: true` at `FAILED_TESTS_CAP = 100`) where a prior name disappears from the capped list | Because the missing name may have shifted past index 100 rather than passing, `loopProgress` returns `trend: "unknown"` (`recommend: null`) instead of claiming `closing` or pausing as `worse`. |
| Test from `prev` passes in `last`, but `codeChanged === false` (flaky pass with zero source diff) | `loopProgress` returns `trend: "stuck"` (`recommend: "stop"`), preserving the source-change requirement. |
| Count-only check steps (`build-plan-verify`, `build-plan-verify-holistic` with passing or unrun gates) | `loopProgress` falls back to count comparison against the previous comparable round (`prev` vs `last`, not `rounds[0]`), updating `trendLine` to say `since the previous round`. |
| `bkit steps finish` called on `build-group-gate`, `build-holistic-gate`, `build-run-tests`, or `debug-run-tests` without a matching valid `test-run` row, without `--group` on `build-group-gate`, or with `--verdict`, `--scope`, `--field=scope=...`, or `--failures` | Exits `2` (`EXIT.USAGE`) with a command-specific stderr diagnostic, without a completion row, tracker post, or commit; existing engine-call telemetry remains unchanged. Present overrides are refused even when their values are empty, and `--allowed` cannot admit a `CONCERNS`, unknown, or null test verdict. A 0-changed-files gate run still succeeds because `bkit tests run` writes a `PASS` `test-run` row with `failures: 0` and no `artifact`. |
| CI or executed local `test-run` row with `verdict: "FAIL"` and `failures: null` (count unknown, including a runner crash without counted failures) | `bkit steps finish` derives `verdict: "FAIL"`, `scope: round.scope`, and `failures: undefined` (omitted from `step-done`), matching `failuresProblem` and CI selection checks without requiring a `{FAILURES_FLAG}` shell conditional; a gate that could not run has a null verdict and cannot finish the step. |
| `tests run` cannot select or execute a gate, cannot publish its output, or waits for the tests lock | Preserve the command's existing exits: `3` for no declared gate, `4` for a could-not-run result (null verdict, not `FAIL`), `5` for artifact/output failure, and `81` for a confirmed lock wait (no `test-run` row). Workflow completion proceeds only after exits `0` or `1`; exit `81` uses the existing header retry rule, and other errors use `Failure Path`. |
| A completion call contains an unknown, duplicate, missing-value, or unsubstituted flag | Shared `parseFlags` still refuses it before `finish` runs, using its existing exit and diagnostic; syntactically valid test-step overrides reach the new command-specific `EXIT.USAGE` check. No shared parser or non-test verdict vocabulary changes. |
| `/bkit-debug` `NORMAL` fix budget exhausted on a `FAIL` round (`fixNext > debug.fix.maxAttempts`) | `bkit loops next --workflow=debug` escalates in one call (`debugMode: "SOAK"`, `escalatedToSoak: true`) and evaluates `debug.soak` immediately (`soak`, `pause`, or `failure`), while Step 3 persists `status meta --debug-mode=SOAK`. |
| `/bkit-debug` `PASS` round across all three post-test histories (after fix/soak, unfixed with `--repro=true` before reproduce, and unfixed with `--repro=false` or after reproduce) | `bkit loops next --workflow=debug` returns `next: "push"` (→ Step 9), `next: "reproduce"` (→ Step 4), or `next: "continue"` (→ Step 10) respectively. |

## Open Questions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** `#1000` (`docs/plans/202612/1000-build-one-engine-plan.md`) lands on `dev` before `#1013` enters `/bkit-build` (`bkit:blocked-by: #1000`), providing `.bkit/core/engine/commands/workflow/loop-defs.ts`, `.bkit/core/engine/commands/workflow/loop-defs.test.ts`, `loopsCommand` (`bkit loops next`), and `resolvePointLimit` in `counters.ts`. → If `#1013` were built before `#1000` merges, `loopsCommand` and `loop-defs.ts` would not exist in the checkout yet.
- **Assumption:** Removing `--verdict` (along with manual `--scope`, `--field=scope=...`, and `--failures` overrides) on `bkit steps finish` applies uniformly across all four `test-run`-backed workflow steps (`build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`), while non-test steps (`build-summary`, `debug-summary`, `design-summary`, `plan-summary`, `ship-summary`, `ship-regression-guard`, `ship-merge-pr`) and `bkit steps done` keep `--verdict` unchanged. → If an external script called `bkit steps finish --step=debug-run-tests --verdict=...` (or `--field=scope=...`), it would exit `2` (`EXIT.USAGE`) just like build's test steps.
- **Assumption:** `bkit loops next --workflow=debug` stays strictly read-only over `status.jsonl` (matching `#1000`'s read-only contract) and signals `fix` → `soak` budget exhaustion via `escalatedToSoak: true` and `debugMode: "SOAK"`, leaving Step 3 to record `bkit status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK`. → If `bkit loops next` mutated `status.jsonl` directly on read, re-running `loops next` on a mid-step resume would append duplicate `workflow-meta` events.
- **Assumption:** Adjacent work in `#907` (`docs/plans/202612/907-fix-loops-drop-plan.md`), `#1138` (`docs/plans/202612/1138-debug-fetch-context-plan.md`), [#980 — Debug: a reproduced bug that tests do not catch ends as PASS](https://github.com/cbartens/bkit/issues/980), and [#979 — Debug: fix attempts never reset when a later run starts](https://github.com/cbartens/bkit/issues/979) keeps `loopProgress`'s non-strategy return fields and Step 3's `{TEST_ARTIFACT_FLAG}` contract intact until rebased together. → If `#907` alters `loopProgress`'s non-strategy return shape, `#1138` replaces Step 3's `{TEST_ARTIFACT_FLAG}` flag form, or `#980` / `#979` merges first and changes post-reproduce `PASS` routing (`next: "failure"` with `maxExceeded: true`) or `allRuns` budget counting, Task 2 and Task 3 would conflict or overwrite that behavior unless rebased onto the landed contract first.

## Risks and Action Items

None

## Recommended Next Step

```text
/bkit-build #1013
```

Or, to address the reasons first: `/bkit-plan #1013`
