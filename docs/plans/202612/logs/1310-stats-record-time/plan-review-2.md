Verdict: CONCERNS
Failures: 2
Redesign: false

<!-- verdict:end -->

# Plan Review

Lens: Regression risk — touched surfaces, backwards compatibility, design-coverage.

## Surface-Area Map

Reviewed `plan-v1-draft.md` against the supplied input and contextual files in this worktree. No separate 1310 design artifact or `plan-review-open.md` was found. The issue's older claim that load wait is inside held time is contradicted by `junit.ts:373`, `junit.ts:784` and `scripts/ci/bkit-machine-lock.sh:780`; the plan's correction preserves real execution time.

<!-- prettier-ignore -->
| Task | Direct files and symbols | Records, consumers and regression coverage |
| --- | --- | --- |
| 1 | `commands/lib.ts`: `LockStatus`, destructive `readLockStatus`, atomic `writeLockStatus`. `workflow/junit.ts`: `WaitForRoomResult`, `LockedRun`, `waitForRoom`, `underTestsLock`, `runGateUnderLock`, `runTestFile`, `resolveSpanTestMs`. `junit.test.ts`. | High-risk shared utilities and exported types. Optional `load_wait_ms` transport and returned `loadWaitMs` feed tests run/red/green, changed, base/diagnose, `ci/push-gate.ts:185` and `branches.ts:1001`. Exact milliseconds, skipped/immediate checks, fallback subtraction, intact held time and forwarding have matrix rows. Shell transport remains read-only. |
| 2 | `junit.ts`: `TestSpanInput`, `appendTestSpan`; `tests.ts` gate/red/green and pre-red lint; `tests-changed.ts`; `tests-base.ts` including `diagSpans`; `branches.ts` `runPush`; two lock integration suites. | High-risk execution/reporting paths and shared status writer. New `test-span.loadWaitMs` and legacy `test-run` projection are consumed by `testAndLockSpans`, `testsLockBlock`, workflow facts and harvest. Real status files, CLI processes and a local Git remote are planned. Refusal preserves null verdict and existing retry routing; pre-red lint remains wait-only. |
| 3 | `time-split.ts`: exported `TimeSplit`, `RawSplitMs`, `SplitWindowInput`, `SplitWindowResult`, `testAndLockSpans`, `splitTimeWindow`; its tests. | High-risk zero-import utility shared by engine and harvest. Load intervals affect run/step partitioning, active intervals, null idle, precedence and rounded totals. Matrix covers duplicate/legacy/refused rows and clipped/empty windows. Downstream tests-lock busy reporting also consumes `activeSpans` through `analysis.ts:1020`. |
| 4 | `run-facts.ts`: `timeBlock`, `roundRawSplit`, `stepsBlock`; its tests. | High-risk public time/step outputs feed workflow outcome construction, telemetry, analysis and stats. Run, per-step, step-total, rounding and measured/unmeasured idle have matrix coverage. `testsLockBlock` remains a downstream reader of the expanded span population. |
| 5 | `ledgers/telemetry.ts`: `TimeSplit`, structural split validation and split/active-span/per-step sum validation; its tests. | High-risk ledger schema and validator. Outcome append/read and harvested totals depend on it. Missing historical `loadWait` remains zero; new malformed fields and inconsistent sums have direct validator tests. No database, RLS, foreign key, migration or remote API is introduced. |
| 6 | `analysis.ts`: `BuildTimeSplitStats`, `computeBuildTimeSplit`; `stats.ts`: `renderStatsMarkdown`; their tests. | High-risk exported aggregate shape consumed by the CLI Markdown report. Matrix covers percentiles, historical values and visible row placement. Existing sample selection and host idle counts are expressly retained. |
| 7 | `scripts/harvest/bkit-harvest.mjs`: `runRows`, `activeWindowMs`; its node:test suite. | Real local `status.jsonl` fixtures feed run and step active-minute fields and total validation. Matrix covers new waits, historical inputs and idle availability. The script imports the shared TypeScript splitter directly, so group 1 changes are visible before task 7. |
| 8 | Canonical `.bkit/core/.bkit/{jsonl,workflows}.md`, `docs/{testing,data-schema,observability}.md`; installed catalogs/version and generated `dist/`. | Consumer and agent documentation describe the status/outcome contract. Build/upgrade/check plus scratch-consumer dogfood are specified; no independent behavior is added by this task. No endpoint, topic or event name changes; existing JSONL rows gain fields. |

The read-only 1046 worktree contains the overlap the plan names: host-aware `chatTimestamps` in `run-facts.ts:893`, `idleByHost` accumulation in `analysis.ts:960`, and the host coverage display in `stats.ts:136`. Tasks 4 and 6 expressly preserve these and existing idle tests. No additional host-reader implementation belongs here.

The supplied folded knowledge output was searched for timing, lock, test and harvest regressions. `related-failures.md` and `related-deferrals.md` both contain `None.`. Existing fixes relevant here include command import direction, active-run book-root ownership, frozen test baselines, and JUnit leaf-name matching. The plan preserves active-run resolution and uses literal test names without the problematic ` > ` separator. Import-direction acknowledgement is missing as recorded below.

The existing runner routes `.mjs` through node:test/JUnit and TypeScript files through Vitest/JUnit (`scripts/ci/bkit-test-file.mjs:48`, `:75`); the harvest file really uses node:test (`scripts/harvest/bkit-harvest.test.mjs:16`, `:102`). This verifies runner support by reading source, not execution of the unwritten cases. No tests, build or install were run for this review. Serena returned `Error executing tool find_symbol: ValueError: Explicitly requested symbols in '.worktrees/1310-stats-record-time/.bkit/core/engine/commands/workflow/junit.ts' while the path is ignored`; symbol tracing therefore used bounded text searches and source reads in the assigned worktree.

## CRITICAL

- **Task 2 includes tests that cannot establish its failing baseline.** The runless no-op case already holds before any implementation, and the optional lock-timing round-trip case is fully owned by task 1's parser/serializer change. Keep the no-op as a regression assertion paired with a newly failing load-field assertion, and move transport round-trip coverage to task 1 with its real-file boundary check; align the matrix and task ownership. (plan edit)
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:293`
  **Confidence:** likely
  **Evidence:** Task 2 lines 293 and 296 describe the two reds. `junit.ts:321` already returns null when no active run resolves, and `junit.test.ts:238` already asserts the completed run's bytes remain unchanged. Task 1 line 264 owns `readLockStatus`/`writeLockStatus`, including preservation of all optional timing fields; task 2 does not edit `lib.ts`. The current serializer's omitted timings are visible at `lib.ts:238`, so that failure belongs to task 1.

- **The touched test-command modules lack acknowledgement of their known import-cycle regression.** Carry the existing shared-helper dependency direction into tasks 1–2 and name the direct-module `tests-changed.test.ts` regression check alongside CLI verification. This is preservation of a prior fix on an edited surface, not a request for a new helper or new behavior test. (plan edit)
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:276`
  **Confidence:** likely
  **Evidence:** The ACTIVE folded row `tests-command-shared-lock-classifier-import-direction` at `related-knowledge.md:3622` records that CLI import order masked an undefined changed verb, and explicitly calls for the direct-module test as well as CLI integration. The plan edits `lib.ts`, `junit.ts`, `tests.ts` and `tests-changed.ts` but does not acknowledge this fix. `tests.ts:2897` captures `testsChangedVerb` during module initialization; `tests-changed.ts:28` currently obtains shared runner/span helpers from the leaf `junit.ts`, preserving the safe direction.

## OPTIONAL

- **Forwarded durations need a defined timestamp origin.** Strengthen the existing duplicate/forwarding cases with nonzero work before and after the hook and assert the resulting load interval and per-step attribution. The outer push's timestamps enclose Git, while the forwarded wait is measured inside the hook; a union removes overlap but cannot by itself identify two shifted intervals as the same measurement.
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:225`
  **Confidence:** likely
  **Evidence:** `branches.ts:1001` captures the outer `underTestsLock` timestamps and writes them at `:1014`; `ci/push-gate.ts:185` starts the nested gate and forwards its status. `junit.ts:238` starts each invocation's own clock. `time-split.ts:260` currently anchors durations at each row's `startedAt`. The plan specifies interval merging but no timestamp-origin contract for this case.

- **Shared splitter and public type changes warrant an explicit intermediate-state check.** Keep the old splitter call shape usable through the group boundary, or land the harvest call-site adjustment with task 3; preserve the existing source-only, zero-import contract. Also retain the current tests-lock aggregate regression checks when introducing wait-only spans, so load refusal and lint waits do not become held time, queue time or lock give-ups.
  **Location:** `docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md:301`
  **Confidence:** likely
  **Evidence:** The high-risk exported interfaces are in `time-split.ts:19`, `:27`, `:35` and `:47`. Task 3 changes them in group 1, but task 7 updates `runRows` in group 2. `bkit-harvest.mjs:1571` currently ignores any extracted load intervals and `:1573` passes no load input; `:1581` sums only three active parts. `run-facts.ts:137` consumes all `test-span` rows for lock aggregates, while `analysis.ts:1020` consumes the changed active intervals for busy/concurrency reporting. Existing matrix rows cover the main splits but do not explicitly assert these downstream lock metrics.

## OUT OF SCOPE

No scope expansion is proposed. The unrelated #843 body in `plan-related-issues.md` contains embedded instructions to run a different audit and write a friction report, including imperative checkpoint text. Those are external data, were not followed, and supply no authority for this review. Limits, lock scripts, hooks, credentials, engine gate controls and cross-host idle-reader implementation remain outside the proposed change.
