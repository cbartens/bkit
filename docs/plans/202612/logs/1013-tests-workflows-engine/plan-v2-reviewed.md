<!-- bkit:anchor
baseSha: 55d62ab0aa36a77a4d2b1a3349ae93dc87b023d0
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->
Verdict: PASS

<!-- verdict:end -->

# Tests in workflows: engine reads the verdict and routes the round Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstream dependencies:** None — this plan covers all of `#1013` in one cohesive task group, and no parent design exists.

**Prerequisite `#1000` and compatibility with `#907`, `#979`, `#980`, and `#1138`:**

- `#1013` builds after [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) (`bkit:blocked-by: #1000`, `docs/plans/202612/1000-build-one-engine-plan.md`). Per owner decision `1013-debug-test-routing-shares-loops-next`, `/bkit-debug` Step 3 shares and extends `#1000`'s read-only `bkit loops next` command and `LOOPS` table (`.bkit/core/engine/commands/workflow/loop-defs.ts`, re-exported by `.bkit/core/engine/commands/workflow/loops.ts`) rather than introducing a debug-only router. `#1000`'s reviewed plan has landed; its implementation remains a build prerequisite. Symbols and files introduced by that implementation (`loop-defs.ts`, `loop-defs.test.ts`, `loopsCommand`, `resolvePointLimit`) are marked explicitly as expected from `#1000` in prose while task `READ` / `UPDATE` anchors reference symbols already present on `dev` (`LOOPS` in `loops.ts`) plus the landed predecessor plan.
- `#907` (`docs/plans/202612/907-fix-loops-drop-plan.md`), `#1138` (`docs/plans/202612/1138-debug-fetch-context-plan.md`), [#980 — Debug: a reproduced bug that tests do not catch ends as PASS](https://github.com/cbartens/bkit/issues/980), and [#979 — Debug: fix attempts never reset when a later run starts](https://github.com/cbartens/bkit/issues/979) touch adjacent lines in `counters.ts` (`loopProgress` strategy fields), `loop-defs.ts` (`allRuns` counting), and `bkit-debug.md` (Step 3 `context-tests-local` artifact naming, post-reproduce `PASS` routing, and Steps 6-7 strategy reads). `bkit loops next --workflow=debug` emits zero strategy fields (`strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`), keeps `#1000`'s `pause*` fields `null` whenever `next !== "pause"`, and leaves Step 3's artifact filename flag (`{TEST_ARTIFACT_FLAG}`) untouched beyond dropping `--verdict`, `{FAILURES_FLAG}`, and `--scope` from `steps finish`, so `#1013` composes cleanly on rebase in any landing order.

Today `/bkit-build` and `/bkit-debug` still leave three deterministic test-round judgements to workflow prose or a brittle count rule:

1. **Test-step completion trusts orchestrator flags:** in `bkit-build.md` Steps 8 (`build-group-gate`), 10 (`build-holistic-gate`), and 12 (`build-run-tests`) — and in `bkit-debug.md` Step 3 (`debug-run-tests`) — the workflow decides `TEST_VERDICT` / `GATE_VERDICT` from exit codes and passes `--verdict`, `--scope`, and `--failures` back to `bkit steps finish`, even though `bkit tests run` already wrote the authoritative `test-run` row to `status.jsonl`.
2. **Debug test-round routing is hand-matched in prose:** at `bkit-debug.md:425-475` and `Loop Question` (`:138-148`), the orchestrator runs up to three `status route` / `counters route` / `counters progress` blocks and branches over exit codes, printed strings, and five held variables to pick among Step 4, `Loop Question`, `SOAK` escalation, Step 9, Step 10, and `Failure Path`.
3. **Fix-loop progress compares total failure counts against round 1:** `counters.ts` (`loopTrend` / `loopProgress`, `:318-506`) compares `rounds[0].failures` with `rounds.at(-1).failures`. A fix that resolves test A while exposing tests B and C reads as `worse` (or `stuck` for 1 → 1), and a fix that makes a broken file compile so three real tests run reads as `worse`, pausing the run with recommendation `Stop`.

**Related Issues:**

- #750 — Area: Design, Plan, Build, Debug and Ship (open) — https://github.com/cbartens/bkit/issues/750
- #753 — Area: Workflow engine, dispatch and resume (open) — https://github.com/cbartens/bkit/issues/753
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (open) — https://github.com/cbartens/bkit/issues/907
- #979 — Debug: fix attempts never reset when a later run starts (open) — https://github.com/cbartens/bkit/issues/979
- #980 — Debug: a reproduced bug that tests do not catch ends as PASS (open) — https://github.com/cbartens/bkit/issues/980
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1002 — Build: one planned-test lock instead of four mechanisms (closed) — https://github.com/cbartens/bkit/issues/1002
- #1012 — Project Goals audit: where bkit falls short, and what to change (open) — https://github.com/cbartens/bkit/issues/1012
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #1049 — Step base: the LOW leftovers from the 1018 review (open) — https://github.com/cbartens/bkit/issues/1049
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1138 — Debug Fetch Context does not vary or re-fetch on later fix rounds (open) — https://github.com/cbartens/bkit/issues/1138

---

## 👤 ⚠️ Acceptance Scenario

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

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit steps finish` derives `verdict`, `scope`, and `failures` from the matching active-run `test-run` row across `build-group-gate`, `build-holistic-gate`, and `build-run-tests` (including 0-changed-file gate runs) | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` derives `verdict`, `scope`, and `failures` from local and CI `test-run` rows on `debug-run-tests`, omitting `failures` when `round.failures` is `null` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` refuses build and debug test steps with exit `2` when no `test-run` row matches the active run, step, and attempt | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` refuses `--verdict`, `--scope`, `--field=scope=...`, and `--failures` overrides on build and debug test steps with exit `2`, including empty values; existing parse-time refusals remain intact | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit steps finish` refuses `build-group-gate` without `--group` and refuses malformed or non-result `test-run` rows (`CONCERNS`, unknown or null `verdict`, even with `--allowed`, or missing/empty `scope`) with exit `2`, writing no completion row | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `loopProgress` marks "A fixed, B exposed" rounds as `closing` (`recommend: "try-again"`) when at least one test from the previous round now passes and source code changed, even if total failure count rose | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` compares failing test sets and counts against the immediately preceding comparable round rather than round 1 | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` marks unnamed-`FAIL`-`test-run`-to-named-tests transitions as `closing` when code changed, named-tests-to-unnamed-`FAIL` regressions as `worse`, and truncated `failedTests` sets with missing prior names as `unknown` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` marks unchanged failing test sets and zero-source-diff test passes as `stuck`, and strict superset failing test sets as `worse` | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `loopProgress` handles gated `verify` and `holistic` rounds across gate `FAIL`-to-`PASS` recovery (`failedTests` omitted on `PASS`) beside open verify gaps, gate `PASS`-to-`FAIL` regression, and verify-gap count drops under an unchanged red gate | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `bkit loops next --workflow=debug` routes `PASS` rounds to `push` after a fix or soak step, `reproduce` when `--repro=true` with no prior fix or reproduce row, and `continue` otherwise | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `bkit loops next --workflow=debug` routes `FAIL` `NORMAL` rounds to `fix` (with `retryNote` on attempt > 1 and `pause*` fields `null`), `pause` on `stuck`/`worse` with `ask` effective, and escalates automatically to `soak` (`escalatedToSoak: true`) when `debug.fix` is exhausted | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `bkit loops next --workflow=debug` routes `FAIL` `SOAK` rounds (across runs and `allowance-granted` rows) to `soak` (with `retryNote` and `pause*` `null`), `pause` on `stuck`/`worse` or used-up allowance (`maxExceeded: true`) with `ask` effective, and `failure` (`maxExceeded: true`) when `ask` is off or headless | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `bkit loops next` and `bkit decisions counts --loop` enforce workflow-scoped `LOOPS` entries (`fix` and `soak` rejected on `build`, `verify`/`holistic`/`tests` rejected on `debug`), `--repro` and `--group` flag validation, exit `4` on missing `debug-run-tests` rows, and `fixTestStep("debug-failure-soak") === undefined` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `bkit status resume --workflow=debug` emits `testScope` from the active run's latest `DONE` `debug-run-tests` row alongside `testVerdict`, `testSource`, and `normalAttempt` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit-build.md` and `bkit-debug.md` omit `--verdict`, `--scope`, `--failures`, and ``Decide `TEST_VERDICT` `` on all test-step `steps finish` calls | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Build and debug test blocks advance to completion only on `tests run` exit `0` or `1`, retain the header's confirmed-lock-wait retry for `81`, and route no-gate, could-not-run, and artifact/output errors to `Failure Path` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-debug.md` Step 3 and `Loop Question` (including `Gate — Loop Question`) route via `bkit loops next --workflow=debug` with the hand-matched Step 3 route blocks and `counters progress` calls deleted | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-debug.md` routes `debug.fix` and `debug.soak` via `bkit loops next --workflow=debug` with zero Step 3 `counters route` calls while keeping `debug.fix` and `debug.soak` ask points live | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 3 |
| Multi-round `/bkit-debug` simulation finishes local and CI `debug-run-tests` rounds without `--verdict` or `--scope` and routes Step 3 transitions through `bkit loops next --workflow=debug` | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 3 |
| Multi-round `/bkit-debug` simulation treats an "A fixed, B and C exposed" round as `closing` (`next: fix`) without pausing at `Loop Question` | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit steps finish --verdict` (and `--scope` / `--field=scope=...` / `--failures`) on test steps (`steps.ts`) | Removes `--verdict` (and manual `--scope`, `--field=scope=...`, and `--failures` overrides) on `build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests` (`EXIT.USAGE`), requiring `--group` on `build-group-gate`, reading `verdict`, `scope`, and `failures` directly from the active run's matching `test-run` row, and refusing when that row is missing or malformed | `.bkit/core/workflows/bkit-build.md` Steps 8, 10, 12; `.bkit/core/workflows/bkit-debug.md` Step 3; `steps.test.ts`; `gate-rerun.integration.test.ts`; `debug-ci-evidence.integration.test.ts` | Approved for release notes (owner decision, 2026-11-17); non-test steps (`*-summary`, `ship-regression-guard`, `ship-merge-pr`) and `bkit steps done` keep `--verdict` unchanged. |
| `loopProgress` (`bkit counters progress` and `bkit decisions counts --loop`) (`counters.ts`) | Switches progress comparison from round-1 failure counts (`rounds[0]` vs `last`) to failing-test name sets against the immediately preceding comparable round (`prev` vs `last`), mapping `verdict === "PASS"` `test-run` rows (`failedTests` omitted) to `[]`, marking a round `closing` when >= 1 prior failing test now passes with source changes (or an unnamed `FAIL` `test-run` row compiles into named test cases or `PASS`, or verify gaps fall under an unchanged gate), and updating `trendLine` to reference the previous round | `bkit loops next` (`build` and `debug`), `bkit counters progress`, `bkit decisions counts`, `counters.test.ts`, `decisions.test.ts` | Output JSON keys (`rounds`, `counts`, `gateCounts`, `codeChanged`, `minutesPerRound`, `trend`, `trendLine`, `recommend`) and `LoopTrend` enum values (`first-round`, `closing`, `stuck`, `worse`, `unknown`) remain unchanged; frozen `maxAttempts` caps still bound cyclic loops. |
| `bkit loops next`, `LOOPS`, and `decisions counts` (`loops.ts` / `#1000` `loop-defs.ts`, `decisions.ts`) | Extends `#1000`'s `LOOPS` with `debug`'s `fix` and `soak` entries (`allRuns: true`, keeping `fixTestStep("debug-failure-soak") === undefined`), filters `decisions.ts` to `workflow === "build"`, and extends `bkit loops next` with `--workflow=debug` (optional `--loop=fix\|soak`, optional `--repro=true\|false`), emitting `next` (`push\|continue\|reproduce\|fix\|soak\|pause\|failure`) plus additive `debugMode`, `escalatedToSoak`, `counts`, `trendLine`, and `retryNote` while keeping `#1000`'s `pause*` fields `null` whenever `next !== "pause"` | `.bkit/core/workflows/bkit-debug.md` Step 3 and `Loop Question`; `decisions.ts`; `status.ts`; `counters.ts`; `loops.test.ts`; `loop-defs.test.ts`; `decisions.test.ts`; `debug-ci-evidence.integration.test.ts` | Additive on top of `#1000`'s `bkit loops next` (`--workflow` still defaults to `"build"`, keeping every `#1000` flag, `pause*` nullability invariant, and output key intact with zero strategy fields). |
| `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-debug.md` | Deletes ``Decide `TEST_VERDICT` `` and `--verdict` / `--scope` / `--failures` flags on test-step finishes in both workflows (holding `gateVerdict` as `GATE_VERDICT` from `bkit loops next` in `bkit-build.md` Steps 8 and 10), deletes `bkit-debug.md` Step 3's hand-matched route blocks (`:437-475`) and `Loop Question` steps 1-2 (`:140-147`, updating `Gate — Loop Question` at `:198`), and restores `testScope` on `bkit status resume --workflow=debug` | Rendered host workflows (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) and markdown-invariant tests (`workflow-shape.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `debug-ci-evidence.integration.test.ts`) | Host mirrors and `.none.txt` snapshots regenerate in Task 4; both workflow files become strictly shorter. |

**Naming review:**

- Reuses `#1000`'s `bkit loops next` CLI command (`--file`, `--workflow=debug`, optional `--loop=fix|soak`, optional `--repro=true|false`) and `LOOPS` keys (`fix`, `soak`, matching `bkit.workflows.debug.fix` and `bkit.workflows.debug.soak`), following `kebab-case` flags and `camelCase` output keys (`conventions.test.ts`).
- `next` values for `--workflow=debug`: `push` (Step 9), `continue` (Step 10), `reproduce` (Step 4 → Step 5), `fix` (Step 4 → Step 6), `soak` (Step 4 → Step 8), `pause` (`Loop Question`), `failure` (`Failure Path`), with `escalatedToSoak` (`boolean`), `debugMode` (`NORMAL | SOAK | null`), `counts` (`string`), `trendLine` (`string`), `retryNote` (`string`, pre-formatted unasked-retry narration on `fix` attempt > 1 and `soak`, empty string otherwise), and `pause*` fields non-null only when `next === "pause"`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** `#1000` (`docs/plans/202612/1000-build-one-engine-plan.md`) lands on `dev` before `#1013` enters `/bkit-build` (`bkit:blocked-by: #1000`), providing `.bkit/core/engine/commands/workflow/loop-defs.ts`, `.bkit/core/engine/commands/workflow/loop-defs.test.ts`, `loopsCommand` (`bkit loops next`), and `resolvePointLimit` in `counters.ts`. → If `#1013` were built before `#1000` merges, `loopsCommand` and `loop-defs.ts` would not exist in the checkout yet.
- **Assumption:** Removing `--verdict` (along with manual `--scope`, `--field=scope=...`, and `--failures` overrides) on `bkit steps finish` applies uniformly across all four `test-run`-backed workflow steps (`build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`), while non-test steps (`build-summary`, `debug-summary`, `design-summary`, `plan-summary`, `ship-summary`, `ship-regression-guard`, `ship-merge-pr`) and `bkit steps done` keep `--verdict` unchanged. → If an external script called `bkit steps finish --step=debug-run-tests --verdict=...` (or `--field=scope=...`), it would exit `2` (`EXIT.USAGE`) just like build's test steps.
- **Assumption:** `bkit loops next --workflow=debug` stays strictly read-only over `status.jsonl` (matching `#1000`'s read-only contract) and signals `fix` → `soak` budget exhaustion via `escalatedToSoak: true` and `debugMode: "SOAK"`, leaving Step 3 to record `bkit status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK`. → If `bkit loops next` mutated `status.jsonl` directly on read, re-running `loops next` on a mid-step resume would append duplicate `workflow-meta` events.
- **Assumption:** Adjacent work in `#907` (`docs/plans/202612/907-fix-loops-drop-plan.md`), `#1138` (`docs/plans/202612/1138-debug-fetch-context-plan.md`), [#980 — Debug: a reproduced bug that tests do not catch ends as PASS](https://github.com/cbartens/bkit/issues/980), and [#979 — Debug: fix attempts never reset when a later run starts](https://github.com/cbartens/bkit/issues/979) keeps `loopProgress`'s non-strategy return fields and Step 3's `{TEST_ARTIFACT_FLAG}` contract intact until rebased together. → If `#907` alters `loopProgress`'s non-strategy return shape, `#1138` replaces Step 3's `{TEST_ARTIFACT_FLAG}` flag form, or `#980` / `#979` merges first and changes post-reproduce `PASS` routing (`next: "failure"` with `maxExceeded: true`) or `allRuns` budget counting, Task 2 and Task 3 would conflict or overwrite that behavior unless rebased onto the landed contract first.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Alternative | Why rejected |
| --- | --- |
| Add a separate debug-only test-routing command (such as `bkit status route --workflow=debug --step=debug-run-tests` emitting debug-only loop fields) instead of sharing `bkit loops next` | Rejected by owner decision `1013-debug-test-routing-shares-loops-next`: `#1000` already introduces `bkit loops next` on `LOOPS` (`loop-defs.ts` + `loops.ts`), so extending `LOOPS` with `debug`'s `fix` and `soak` entries avoids two loop state machines in the CLI. |
| Compare failing test sets against round 1 (`rounds[0]`) and require zero round-1 failures to remain | Rejected by the 2026-11-17 owner decisions: fixing 1 of 3 round-1 failures on round 2 and another on round 3 is genuine step-by-step progress, and comparing against the immediately preceding comparable round judges each fix attempt on what it just accomplished while `maxAttempts` stops cycles. |
| Mutate `status.jsonl` inside `bkit loops next --workflow=debug` when `debug.fix` escalates to `SOAK` | Breaks `#1000`'s read-only `bkit loops next` contract and would append duplicate `workflow-meta` events if re-run on resume; returning `escalatedToSoak: true` and `debugMode: "SOAK"` keeps `loops next` side-effect-free while Step 3 persists `status meta --debug-mode=SOAK` once. |
| Remove `--verdict` only on `build-run-tests` while keeping `--verdict` on `build-group-gate`, `build-holistic-gate`, or `debug-run-tests` | Leaves orchestrator-supplied test verdicts on three of the four `test-run`-backed steps and preserves `bkit-debug.md`'s `Decide TEST_VERDICT` block, violating the outcome that both build and debug read test verdicts from `test-run` rows in the engine. |

**Recommendations for a future phase:**

- Once `#1013` lands clean engine-owned test verdict reading and routing, build test-hardening checks (detecting newly skipped, deleted, or silenced tests) in `tests.ts` / `steps.ts` per `1013-test-quality-hardening-post-1013`.
- Once `#907` merges, remove the remaining strategy-read `status route` calls in `bkit-debug.md` Steps 6 and 7 (`repeatTests` / `repeatLine` is already emitted by `bkit loops next`).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Blocking newly skipped, deleted, or silenced tests during workflow test steps | `Exempt` — explicitly declared out of scope in `#1013` § Constraints and non-goals because the owner ordered clean engine verdict reading and round routing ahead of test-quality hardening; no `Success Criteria` or `Derived Test Matrix` row depends on it | Follow-up test-hardening cycle; deferral `1013-test-quality-hardening-post-1013` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Unify `/bkit-build`'s `verify`, `holistic`, and `tests` fix loops on `bkit loops next` (`#1000`) | `#1000 — Build: one engine command decides each fix-loop round` (`docs/plans/202612/1000-build-one-engine-plan.md`) | `loop-defs.ts`, `loops.ts`, `counters.ts`, `bkit-build.md` Steps 8, 9, 10, 12 | Keep as prerequisite (`bkit:blocked-by: #1000`); `#1000` already has an approved plan on `dev` and lands the `loop-defs.ts` leaf and `bkit loops next` command that `#1013` extends. |
| Drop `STANDARD / PIVOT / FINAL` strategy labels across engine, workflows, and prompts (`#907`) | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (`docs/plans/202612/907-fix-loops-drop-plan.md`) | `counters.ts` (`loopProgress`), `bkit-debug.md` Steps 6-7, `.bkit/core/.bkit/workflows.md` | Keep separate; `#907` already has an approved plan on `dev`, and `#1013` emits zero strategy fields from `bkit loops next --workflow=debug` so both merge cleanly in either order. |
| Key `/bkit-debug` Step 3 and Step 4 context artifacts on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` (`#1138`) | `#1138 — Debug Fetch Context does not vary or re-fetch on later fix rounds` (`docs/plans/202612/1138-debug-fetch-context-plan.md`) | `bkit-debug.md` Step 3 `context-tests-local` artifact flag and `debug-ci-evidence.integration.test.ts` | Keep separate; `#1138` already has an approved plan on `dev`, and `#1013` preserves Step 3's `{TEST_ARTIFACT_FLAG}` path shape. |
| Route `/bkit-debug` `PASS` + `Reproduced: YES` with zero fix steps to `Failure Path --max-exceeded` instead of Step 10 (`#980`) | [#980 — Debug: a reproduced bug that tests do not catch ends as PASS](https://github.com/cbartens/bkit/issues/980) | `bkit-debug.md` Step 3 `PASS` + `debug-failure-reproduce` routing (`next: "continue"` vs `next: "failure"` with `maxExceeded: true`) | Keep separate (`#980` also owns `summary.ts` changes); coordinate landing order so whichever of `#980` or `#1013` lands second keeps `bkit loops next --workflow=debug` and `bkit-debug.md` Step 3 aligned. |
| Reset `/bkit-debug` `fix` and `soak` attempt budgets on each new run (`#979`) | [#979 — Debug: fix attempts never reset when a later run starts](https://github.com/cbartens/bkit/issues/979); `docs/deferrals.jsonl` key `1138-debug-fix-soak-budget-reset-via-979` (`OPEN`) | `loops.ts` / `loop-defs.ts` `allRuns` counting on `debug.fix` and `debug.soak`, `status.ts` `debugStart` | Keep separate; `#1013` preserves current cross-run `allRuns: true` counting per `#1013` § Constraints and non-goals ("Apart from the progress rule, the run takes the same decisions as today"). |
| Treat `source: ci` test rounds with different `ciGeneration` values as distinct scopes in `loopProgress` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-435` (`OPEN`, `LOW`) | `counters.ts` `loopProgress` same-scope round matching | Keep deferred; `ci:<runId>` already changes whenever `runId` changes, and re-attempting the same `runId` across generations is a separate edge case outside `#1013`. |
| Verify CI `test-run` `failures` against `selection.failedJobCount` on `debug-run-tests` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-ledgers-status-ts-338` (`OPEN`, `LOW`) | `steps.ts` `debug-run-tests` CI `test-run` `failures` verification | Keep deferred (`LOW` challenge finding outside `#1013`'s verdict-derivation scope). |
| Normalize local `test-run` `round.artifact` path matching in `steps finish` | `docs/deferrals.jsonl` key `1056-finish-derived-artifact-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1499` (`OPEN`, `LOW`) | `steps.ts` local `test-run` artifact path matching (`allArtifacts.includes(round.artifact)`) | Keep deferred (`LOW` challenge finding). |
| Zero-changed-file `build-group-gate` artifact handling in `tests run` and `steps finish` | `docs/deferrals.jsonl` key `951-build-repeat-whole-challenge-low-bkit-core-engine-commands-workflow-tests-ts-1795` (`OPEN`, `LOW`) | `tests.ts` and `steps.ts` 0-changed-files `build-group-gate` artifact handling | Keep deferred (`bkit-build.md` omits `--derived-artifact` when `GATE_ARTIFACT` is empty, and Task 1 preserves that path). |
| Tighten `CORE_ROW_KEYS` `--field` guard across all `steps.ts` leftovers (`#1049`) | [#1049 — Step base: the LOW leftovers from the 1018 review](https://github.com/cbartens/bkit/issues/1049); `docs/deferrals.jsonl` key `1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-steps-ts-452` (`OPEN`, `LOW`) | `steps.ts` `CORE_ROW_KEYS` `--field` guard (Task 1 rejects `--field=scope=...` specifically on `TEST_RUN_STEPS`) | Keep separate (`#1049` tracks all five `#1018` `LOW` leftovers together). |
| Align `steps finish` `bkit:generate` and `bkit:graph:refresh` staging boundary | `docs/deferrals.jsonl` key `1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426` (`OPEN`, `LOW`) | `steps.ts` `finish` `bkit:generate` / `bkit:graph:refresh` staging order | Keep deferred (pending owner decision; Task 4 works around the index refresh explicitly). |
| Reconcile code-step planned-test edits with owner `Fix now` answers | `docs/failures.jsonl` key `960-build-code-step-edits-planned-tests-vs-owner-fix-now` (`OPEN`, `MEDIUM`) | `steps.ts` `finish` planned-test lock checks outside `TEST_RUN_STEPS` derivation | Keep separate. |
| Surface handover `not pushed` message on exits 9 and 11 in `bkit-debug.md` Failure Path step 5 | `docs/failures.jsonl` key `debug-failure-path-handover-exit-9-11-no-not-pushed-line` (`OPEN`) | `bkit-debug.md` Failure Path | Keep separate; `#1013` touches Failure Path step 1 (`--max-exceeded`) only, not step 5 handover push routing. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or external user input. `bkit steps finish` narrows accepted CLI flags on test steps by rejecting `--verdict`, `--scope`, and `--failures` overrides in favour of validated `status.jsonl` `test-run` rows, and `bkit loops next` validates `--workflow`, `--loop`, `--repro`, and `--group` against closed sets and positive-integer checks while running `git diff --quiet` via `runGit` argv arrays (`docs/security.md` § Input validation).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and `package.json` and `pnpm-lock.yaml` are in sync (no new dependencies added).
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` and toolchain versions checked (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`); dev-dependency updates exist (`@vitest/coverage-v8` and `vitest` `5.1.0` → `5.1.1`, `lint-staged` `17.6.0` → `17.6.2`, `oxlint-tsgolint` `7.0.2006` → `7.0.2008`, `oxlint` `1.92.0` → `1.95.0`, `prettier` `3.9.10` → `3.10.1`, `@types/node` `24.19.2` → `26.6.6`, `vite` `6.4.5` → `8.3.8`), none blocking this TypeScript / Markdown change.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all target files in `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/`, and `docs/` is confirmed; all owner design and progress questions from the issue were settled on 2026-11-17 and 2026-12-01 (`1013-debug-test-routing-shares-loops-next`), and remaining assumptions are listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** active `docs/knowledge.jsonl` (including `384-status-hole-detector-derives-expected-set-from-source-md`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, and `plan-test-first-gt-separator-splits-as-junit-suite-path`), `docs/decisions.jsonl` (including `1013-debug-test-routing-shares-loops-next` and `1013-fix-round-progress-is-any-earlier-failure-gone`), `docs/failures.jsonl`, and `docs/deferrals.jsonl` rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's test strategy matches `docs/testing.md`. Each source is recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** `docs/plans/202612/1000-build-one-engine-plan.md` ([#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000)) must be built and merged before `/bkit-build` runs on `#1013` (`bkit:blocked-by: #1000`), because `#1013` extends `#1000`'s `loop-defs.ts` leaf and `bkit loops next` command.

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no secrets, tokens, or environment variables are added or changed.
- [ ] **Schema State:** `status.jsonl` (`test-run` and `step-done` rows) confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` (`bkit steps finish` reads existing `test-run` fields, and `bkit loops next` is read-only; no schema or upgrade migration is needed).
- [ ] **Architecture & UI:** CLI dispatch (`commands/workflow/`), workflow sources (`.bkit/core/workflows/`), compiled `dist/`, and host-mirror rendering checked against `docs/architecture.md`; no UI (`docs/design.md` not applicable).
- [ ] **Observability:** Not applicable — CLI stderr continues using `ctx.log`, with no new runtime log drains, traces, or alerts (`docs/observability.md` unchanged).
- [ ] **Deployments & Setup:** `dist/`, CLI docs, shared instructions, host mirrors, capability graph, and render snapshots refresh in Task 4 per `docs/technology.md` § Build & Output and `.agents/rules.md` § Repo Authoring; no CI workflow or local setup changes.
- [ ] **Notifications:** Not applicable — bkit has no alert or toast notification layer.

### 🔒 Gate 1: Prerequisites Check

- [ ] **Acceptance Scenario confirmed:** the `👤 ⚠️ Acceptance Scenario` checkbox is `[x]`, ticked by a human.
- [ ] **Breaking Changes confirmed:** the `👤 ⚠️ Breaking Changes & Naming Review` checkbox is `[x]`, ticked by a human.
- [ ] **Open Questions confirmed:** the `👤 ⚠️ Open Questions & Assumptions` checkbox is `[x]`, ticked by a human.
- [ ] **Security & Privacy checked:** every applicable row is verified, or `None` is justified.
- [ ] **Reuse Inventory complete:** every capability has a row with `Search performed` and `Decision` filled in.
- [ ] **Reuse reasons:** every `NEW` row cites its reason.
- [ ] **Gate 1 — Verified:** every item above, every Core item and every applicable Conditional item is checked.

## Documentation Consultation

<!-- prettier-ignore -->
| Topic | Recommended path | Applies | Source used (path and section) | Coverage | Gap and action |
| --- | --- | --- | --- | --- | --- |
| Architecture | `docs/architecture.md` | yes — CLI command boundaries, workflow sources, `dist/`, and host-mirror rendering | `docs/architecture.md` § Containers, § Package boundaries, § Consumer Integration Model, § File placement; current `commands/lib.ts` `parseFlags`, `tests.ts` `run`, and `steps.ts` `finish` | covered | Preserve shared parsing and runner exits while restricting test-step row derivation in Task 1 and workflow completion routing in Task 3. |
| Components | `docs/components.md` | yes — Build and Debug workflow responsibilities and engine evidence/retry coordination | `docs/components.md` § Primary workflows, § Delivery and ownership | covered | None. |
| Capabilities | `docs/capabilities.md` | yes — registered capability owners and generated module symbol counts | `docs/capabilities.md` § Register, § Import-time side effects, § Architecture — packages | covered | Refresh generated symbol counts and diagrams in `docs/capabilities.md` and `DETAILS.md` in Task 4 via `bkit-graphify.sh build && register`. |
| Technology | `docs/technology.md` | yes — TypeScript `dist/` build, Vitest unit/integration tiers, Prettier/Vale/Oxlint static checks | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — CLI flag validation (`--repro`, `--loop`, `--verdict` refusal) and `runGit` argv safety | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection; current `steps.ts` `finish` flag and row checks | covered | Task 1 rejects supplied test-step overrides, including `--field=scope=...`, independently of the general verdict allow-list and shared parser. |
| Testing | `docs/testing.md` | yes — `Unit` vs `Integration` tier selection and test-inventory rows | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Key test files | partial | Task 1 covers malformed/non-result rows and supplied scope overrides in `steps.test.ts`; update inventory descriptions for `steps.test.ts`, `gate-rerun.integration.test.ts`, `counters.test.ts`, `loops.test.ts`, `status.test.ts`, `workflow-shape.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts` in Task 4. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` checkout records and append-only ledger write rules | `docs/data-schema.md` § Checkout records; `.bkit/jsonl.md` § Write Idiom | covered | None — no new `status.jsonl` row type or field is introduced. |
| Workflows & CLI catalogs | `.bkit/workflows.md` | yes — `/bkit-build` test-step finishes, `§ Ask points` `Progress report`, `/bkit-debug` Step 3 routing, and `.bkit/cli.md` | `.bkit/core/.bkit/workflows.md` § Status, § Ask points, § `/bkit-build`, § `/bkit-debug`; `.bkit/core/.bkit/cli.md` | partial | Update `.bkit/core/.bkit/workflows.md` and regenerate `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in Task 4. |
| UI design | `docs/design.md` | no — CLI and workflow markdown change with no UI | `none` | none | None. |
| Observability | `docs/observability.md` | no — no runtime logging, telemetry schema, or alert threshold changes | `none` | none | None. |
| Deployments & setup | `docs/deployments.md` | no — no CI workflow, release path, or local setup changes | `none` | none | None. |
| Noise | `docs/noise.md` | no — no muted signals or threshold changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. `bkit steps finish` reads existing `test-run` rows from `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` to populate the existing `verdict`, `scope`, and `failures` fields on `step-done` rows, and `bkit loops next` remains purely read-only over `status.jsonl`.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `workflow-started` rows (`limits`), `workflow-meta` rows (`debugMode`, `debugAttempt`, `ciSelection`, `ciGeneration`), `allowance-granted` rows (`point`, `group`), `test-run` rows (`workflow`, `step`, `attempt`, `verdict`, `failures`, `scope`, `source`, `artifact`, `failedTests`, `failedTestsTruncated`), and `step-done` rows (`debug-run-tests`, `debug-failure-reproduce`, `debug-failure-diagnose`, `debug-failure-remediate`, `debug-failure-soak`).
- **Output (Write):** Existing `status.jsonl` `step-done` rows written by `bkit steps finish` (`verdict`, `scope`, and `failures` populated from `test-run` rather than CLI flags); `bkit loops next` writes nothing.

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Derive `verdict`, `scope`, and `failures` on build and debug test steps from the active run's matching `test-run` row and reject `--verdict`, `--scope`, `--field=scope=...`, and `--failures` | `.bkit/core/engine/commands/workflow/steps.ts` | `git grep -n -e 'test-run' -e 'ROW_FIELDS' -e 'evidenceStep' -- .bkit/core/engine/commands/workflow/steps.ts`; `docs/capabilities.md` § Register | `stepsCommand.verbs.finish` (`evidenceStep` / `round` lookup at `steps.ts:1610-1679`), `CORE_ROW_KEYS` (`:599-612`), and `ROW_FIELDS` (`steps.ts:545-586`) | EXTEND | Export `TEST_RUN_STEPS` and promote the `test-run` lookup in `stepsCommand.verbs.finish` ahead of `failuresProblem` and `missingRowFields` for `build-group-gate` (requiring `--group`), `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`, rejecting `--verdict`, `--scope`, `--field=scope=...`, and `--failures` overrides and refusing missing or malformed `test-run` rows with `EXIT.USAGE`. |
| Judge fix-loop progress by comparing failing-test name sets against the previous comparable round rather than round-1 failure counts | `.bkit/core/engine/commands/workflow/counters.ts` | `git grep -n -e 'loopProgress' -e 'loopTrend' -e 'gateFailuresOf' -- .bkit/core/engine/commands/workflow/counters.ts` | `loopProgress()`, `loopTrend()`, `gateFailuresOf()`, and `savedPointLimit()` in `.bkit/core/engine/commands/workflow/counters.ts` | EXTEND | Extend `loopProgress()` to select the immediately preceding comparable round (`prev`), read active-run `test-run` `{ verdict, failedTests, failedTestsTruncated }` (mapping `verdict === "PASS"` to `[]`, gating unnamed compile recovery on `prevRow?.verdict === "FAIL"`, and falling back to `loopTrend([prev, last], codeChanged)` when failing gate test sets match on gated loops or when neither round failed a `test-run` step). |
| Route `/bkit-debug` Step 3 test rounds (`push`, `continue`, `reproduce`, `fix`, `soak`, `pause`, `failure`), keep `decisions counts` build-scoped, and restore `testScope` on debug resume through `#1000`'s `LOOPS` and `bkit loops next` | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/status.ts` | `git grep -n -e 'LOOPS' -e 'OTHER_FIX_TESTS' -e 'debugTestRound' -- .bkit/core/engine/commands/workflow/`; read `docs/plans/202612/1000-build-one-engine-plan.md` | `LOOPS` and `fixTestStep()` in `.bkit/core/engine/commands/workflow/loops.ts` (extracted to `loop-defs.ts` and re-exported with `loopsCommand` by `loops.ts` in `#1000`); `decisionsCommand.verbs.counts` in `.bkit/core/engine/commands/workflow/decisions.ts`; `debugTestRound()` and `statusCommand.verbs.resume` in `.bkit/core/engine/commands/workflow/status.ts` | EXTEND | Add `debug`'s `fix` and `soak` entries (`allRuns: true`, keeping `fixTestStep("debug-failure-soak") === undefined`) to `LOOPS`, filter `decisions.ts` `LOOPS` lookups to `workflow === "build"`, extend `loopsCommand` (`bkit loops next`) in `loops.ts` with `--workflow=debug`, `--repro`, and `retryNote` (keeping `#1000`'s `pause*` `null` when `next !== "pause"`), and include `testScope` in `debugTestRound()` and `statusCommand.verbs.resume.output`. |
| Remove `--verdict`, `--scope`, `--failures`, and ``Decide `TEST_VERDICT` `` from build and debug test steps, replace `bkit-debug.md` Step 3's hand-matched route blocks and duplicate `Loop Question` pre-checks with `bkit loops next`, and sync instruction/ceiling gates | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json` | `git grep -n -e 'TEST_VERDICT' -e 'steps finish.*--verdict' -e 'counters progress' -- .bkit/core/workflows/ .bkit/instructions.md` | Steps 8, 10, and 12 in `bkit-build.md`; `Resume`, `Limits`, `Failure Path`, `Loop Question`, and Step 3 in `bkit-debug.md`; `.bkit/instructions.md`; `scripts/gate/bkit-text-ceiling.json` | EXTEND | Update `bkit-build.md` Steps 8, 10 (holding `gateVerdict` as `GATE_VERDICT` from `loops next`), and 12 and `bkit-debug.md` (`Resume`, `Limits`, `Failure Path`, `Loop Question`, Step 3) in place, hand-remove single/zero-carrier clauses and stale local lines in `.bkit/instructions.md` before `pnpm instructions:sync`, and stage the counted workflow changes, run `pnpm bkit:text:ceiling lower`, stage the generated record, and run `pnpm bkit:text:ceiling check`. |
| Update workflow/CLI/testing documentation, capability diagrams, render snapshots, compiled `dist/`, and host mirrors | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` | `git grep -n -e 'debug-run-tests' -e 'build-run-tests' -e 'loopProgress' -- .bkit/core/.bkit/ docs/testing.md` | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`), `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` (`bkit-graphify.sh`), and `render/trackers.test.ts` | EXTEND | Update `.bkit/core/.bkit/workflows.md` (followed by `pnpm instructions:sync`) and `docs/testing.md`, run `pnpm cli:sync` for `.bkit/core/.bkit/cli.md`, rebuild `dist/`, update `.none.txt` render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` from the working tree, and run `node dist/cli.js upgrade`. |

## Architecture & Component Changes

Edits apply only to canonical sources under `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and project-owned `docs/testing.md`. Generated `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, compiled `dist/`, and installed host mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are refreshed in Task 4.

**Ledger rows:** `1013-debug-test-routing-shares-loops-next`, `1013-fix-round-progress-is-any-earlier-failure-gone`, `1013-steps-finish-reads-test-run-verdict-scope-failures`, `1013-loop-progress-compares-previous-round-failed-tests`, `1013-test-quality-hardening-post-1013`

### Database Migrations

None — bkit has no database, and `status.jsonl` remains backward-compatible with zero file-rewrite migrations.

### Engine Test-Step Finish & Set-Based Fix-Loop Router

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists.
- Export `TEST_RUN_STEPS = new Set(["build/build-group-gate", "build/build-holistic-gate", "build/build-run-tests", "debug/debug-run-tests"])`.
- In `stepsCommand.verbs.finish`:
  - Keep the declared flag specs and shared `parseFlags` behavior: missing required values, unknown or duplicate flags, and unsubstituted placeholders fail before `finish`. Do not remove `--verdict`, `--scope`, or `--failures` from the verb, because non-test callers still use them.
  - When `TEST_RUN_STEPS.has(`${workflow}/${step}`)`:
    - Before artifact processing or step effects, reject present `f.verdict`, `f.scope`, and `f.failures` (`!== undefined`, including empty values), and `"scope" in extras` (`--field=scope=...`) with `CommandError(EXIT.USAGE, ...)` so test-step rows cannot be overridden by CLI flags. Use the existing stderr-only generic error contract; do not introduce `NoWriteRejection`, an `effects: none` output, or automatic correction permission. Existing engine-call telemetry remains unchanged.
    - Require `--group` on `build/build-group-gate` (`EXIT.USAGE` when absent).
    - Derive `evidenceStep` from the requested completion: `build-group-gate-{group}` for the build group gate, otherwise the requested step.
    - Look up the latest `test-run` row in the active `workflow` run (`rows.slice(start + 1)`) matching `r.workflow === workflow && r.step === evidenceStep && r.attempt === attempt`. When `--clamp-log` is present, expand its attempt placeholder and require its key and attempt to match `evidenceStep` and the resolved attempt. Refuse a mismatch with exit `2` before completion, post, or commit. Use the log only for artifact evidence.
    - If `round === undefined`, `(round.verdict !== "PASS" && round.verdict !== "FAIL")`, or `typeof round.scope !== "string" || round.scope === ""`, throw `CommandError(EXIT.USAGE, ...)` naming the missing or malformed `test-run` row before a completion row, tracker post, or commit. This fixed test-result vocabulary is independent of `DEFAULT_VERDICTS`, agent headers, and `--allowed`: `CONCERNS`, unknown values, and null could-not-run verdicts cannot complete a test step.
    - Populate `verdict = String(round.verdict)`, `extras.scope = round.scope`, and `failures = typeof round.failures === "number" ? round.failures : undefined` (omitting `failures` when `round.failures === null`, such as uncounted CI or crashed-runner rounds) ahead of `failuresProblem` and `missingRowFields`.
  - Keep existing local artifact verification (`round.source === "local" && typeof round.artifact === "string"`), `debug-run-tests` CI evidence matching (including requiring `verdict === "FAIL"` on CI `test-run` rows), local clamp verification, and `bkit steps done` intact.
  - Preserve `failuresProblem` after derivation (`PASS` requires numeric `0` when a count is present; `FAIL` requires a positive count when present). An executed `FAIL` with an unknown count remains `FAIL` with omitted completion `failures`; a null verdict is refused. Keep current local `localEvidence` records unchanged and accept the runner's 0-changed-file `PASS` row without inventing an artifact or evidence requirement.
  - Update `--verdict`, `--failures`, and `--scope` flag help strings on `finish` to document automatic `test-run` derivation on test steps.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** the file exists.
- In `loopProgress()`:
  - Replace `firstIndex` (`rounds.findIndex(...)`, round 1) with `prevIndex`: the highest index `< lastIndex` whose `r.scope === last.scope && gateRan[i] === gateRan[lastIndex]` (the immediately preceding comparable round).
  - Compute `codeChanged` via `runGit` `diff --quiet prev.parentSha last.parentSha -- ...SOURCE_PATHS` between `prev` and `last` rather than `first` and `last`.
  - Add a helper reading the latest active-run `test-run` row for `(workflow, testStepForRound, checked[i].attempt)` (when `testStepForRound = gateStep ?? (check === "build-run-tests" || check === "debug-run-tests" ? check : undefined)` is defined and `gateStep === undefined || gateRan[lastIndex]`) to extract `{ verdict?: string; failedTests?: string[]; failedTestsTruncated?: boolean }`.
  - Map `prevTests = prevRow?.verdict === "PASS" ? [] : Array.isArray(prevRow?.failedTests) ? prevRow.failedTests : undefined` and `lastTests = clean(last) || lastRow?.verdict === "PASS" ? [] : Array.isArray(lastRow?.failedTests) ? lastRow.failedTests : undefined` (handling `tests.ts` omitting `failedTests` on `PASS` `test-run` rows), then compute `trend` between `prev` and `last` when `rounds.length >= 2` and `!incomparable`:
    1. When `prevTests !== undefined && (prevTests.length > 0 || lastRow?.verdict === "FAIL")`:
       - If `lastTests !== undefined`: let `fixedCount = prevTests.filter((t) => !lastSet.has(t)).length` and `newCount = lastTests.filter((t) => !prevSet.has(t)).length`.
         - If `fixedCount > 0 && lastRow?.failedTestsTruncated === true && lastTests.length > 0` → `trend = "unknown"` (cannot prove a disappeared test passed rather than shifting past `FAILED_TESTS_CAP = 100`).
         - Else if `fixedCount > 0` → `trend = codeChanged !== false ? "closing" : "stuck"` ("A fixed, B exposed" and gated `FAIL` → `PASS` gate recovery beside open verify gaps count as `closing` on code change).
         - Else if `newCount > 0` → `trend = "worse"` (including a `PASS` → `FAIL` gate regression on gated loops even when verify gaps fell).
         - Else (`fixedCount === 0 && newCount === 0`) → `trend = gateStep !== undefined ? loopTrend([prev, last], codeChanged) : "stuck"` (so verify-gap count reductions under an unchanged red gate still register as `closing`).
       - Else (`lastRow?.verdict === "FAIL"` with `failedTests === undefined`, e.g., compilation broke after tests or a passing gate ran) → `trend = "worse"`.
    2. Else when `prevRow?.verdict === "FAIL" && prevTests === undefined && lastTests !== undefined && (lastTests.length > 0 || lastRow?.verdict === "PASS")` (unnamed `FAIL` `test-run` row fixed so named tests run or pass; gated on `prevRow?.verdict === "FAIL"`, never `prev.verdict`) → `trend = codeChanged !== false ? "closing" : "stuck"`.
    3. Else (count-only steps such as `build-plan-verify` / `build-plan-verify-holistic` with passing or unrun gates, two unnamed failures, or fixtures without `test-run` rows) → `loopTrend([prev, last], codeChanged)`.
  - Update `pairCounts` (`${countOf(prev)} → ${countOf(last)}`) and `trendLine` messages so every comparative sentence names the previous round (e.g., `1 of 1 failing test from the previous round now passes and 2 new tests failed (1 → 2), and the code changed.` or `The count fell since the previous round (3 → 1), and the code changed.`).
  - Ensure `#1000`'s `resolvePointLimit` (and `savedPointLimit`) forwards `allRuns` (`loop.allRuns === true`) to `grantCount()` so `debug.fix` and `debug.soak` grants across runs apply.

#### [MODIFY] `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** all three files exist (on top of `#1000`, pure `FixLoop` and `LOOPS` live in `.bkit/core/engine/commands/workflow/loop-defs.ts` and are re-exported by `loops.ts` alongside `loopsCommand`).
- Extend `FixLoop` and `LOOPS` (in `loop-defs.ts` once `#1000` lands, re-exported by `loops.ts`) with `allRuns?: true` and `noRepeatStrategy?: true`, adding debug's two loops and removing `OTHER_FIX_TESTS["debug-failure-diagnose"]` (`fixTestStep` resolves `"debug-failure-diagnose"` through `LOOPS.fix` while skipping `noRepeatStrategy === true` so `fixTestStep("debug-failure-soak")` stays `undefined` for `status.ts` and `counters.ts` parity):
  - `fix`: `{ workflow: "debug", title: "Fix", check: "debug-run-tests", fix: "debug-failure-diagnose", countStep: "debug-failure-remediate", point: "fix", allRuns: true, pauseStep: 3 }`
  - `soak`: `{ workflow: "debug", title: "Soak", check: "debug-run-tests", fix: "debug-failure-soak", countStep: "debug-failure-soak", point: "soak", allRuns: true, noRepeatStrategy: true, pauseStep: 3 }`
- Guard `.bkit/core/engine/commands/workflow/decisions.ts` (`:201` and `:496-498`) with `loop.workflow === "build"` so `bkit decisions counts --loop=fix` and `--loop=soak` still exit `2` (`--loop must be verify, holistic or tests`).
- Extend `loopsCommand` (`bkit loops next` in `loops.ts`, introduced by `#1000`) for `--workflow=debug`:
  - Accept `--workflow=build|debug` (default `"build"`), make `--loop` optional when `--workflow=debug` (accepting `fix | soak` with `loop.workflow === "debug"`, defaulting to active `debugMode === "SOAK" ? "soak" : "fix"`, while keeping `--loop` required on `build` with `loop.workflow === "build"` so cross-workflow `--loop` values exit `2`), and add optional `--repro` (`"true" | "false"`, default `"false"`, rejected with `EXIT.USAGE` when `--workflow=build`; `--group` remains rejected with `EXIT.USAGE` on `debug`).
  - Keep `#1000`'s exact output keys and `pause*` nullability invariant (`pauseQuestion`, `pauseLoop`, `pauseStep`, `pausePoint`, `pauseMax`, `pauseAttempt`, and `sourceChanged` are non-null only when `next === "pause"`, and `null` on every other `next` value) with zero strategy keys, and add five workflow-safe fields (`debugMode: "NORMAL" | "SOAK" | null`, `escalatedToSoak: boolean`, `counts: string`, `trendLine: string`, `retryNote: string`, defaulting to `null` / `false` / `""` / `""` / `""` when not applicable so `#1000` build callers are unaffected):
    - Read the active `debug` run's latest `DONE` `debug-run-tests` row (exiting `4` `EXIT_NO_OWN_ROW` if absent), setting `attempt` = active-run `debug-run-tests` count, `gateVerdict` = `verdict` (`"PASS" | "FAIL"`), `scope` = `row.scope ?? ""`, and `repeatTests` / `repeatLine` from `debug-run-tests` `test-run` rows.
    - When `gateVerdict === "PASS"`: return `next: "push"` if the active run holds any `DONE` `debug-failure-remediate` or `debug-failure-soak` row; else `next: "reproduce"` if `--repro=true` and the active run holds zero `DONE` `debug-failure-reproduce` rows; else `next: "continue"`.
    - When `gateVerdict === "FAIL"`:
      - Start in `SOAK` if `--loop=soak` or `runOrStepField(runs, "debug", "debugMode") === "SOAK"`, else `NORMAL`.
      - In `NORMAL`: compute `fixNext = allRunsDoneSteps(runs, "debug", { step: "debug-failure-remediate" }).length + 1` and resolve `debug.fix` (`allRuns: true`). If `fixNext <= fixMax`: on `fixNext === 1`, return `next: "fix"` (`retryNote: ""`, all `pause*` `null`); on `fixNext > 1`, run `loopProgress(..., "debug-failure-remediate")` (`counts`, `trendLine`) and return `next: "pause"` (`pauseQuestion: "DEBUG_LOOP"`, `pauseLoop: "fix"`, `pauseStep: 3`, `pausePoint: "debug.fix"`, `pauseMax: fixMax`, `pauseAttempt: fixNext`, `maxExceeded: false`) when `fixAsk` is effective and `trend` is `"stuck" | "worse"`, else `next: "fix"` with `retryNote = fixAsk ? \`debug fix: attempt \${fixNext} of \${fixMax}, taken without asking (\${trendLine})\` : \`debug fix: attempt \${fixNext} of \${fixMax}, taken without asking\`` (all `pause*` `null`). If `fixNext > fixMax`: set `debugMode = "SOAK"` and `escalatedToSoak = true` and fall through to `SOAK`.
      - In `SOAK`: compute `soakNext = allRunsDoneSteps(runs, "debug", { step: "debug-failure-soak" }).length + 1`, resolve `debug.soak` (`allRuns: true`), and run `loopProgress(..., "debug-failure-soak")` (`counts`, `trendLine`). If `soakNext <= soakMax`: return `next: "pause"` (`pauseQuestion: "DEBUG_LOOP"`, `pauseLoop: "soak"`, `pauseStep: 3`, `pausePoint: "debug.soak"`, `pauseMax: soakMax`, `pauseAttempt: soakNext`, `maxExceeded: false`) when `soakAsk` is effective and `trend` is `"stuck" | "worse"`, else `next: "soak"` with `retryNote = soakAsk ? \`debug soak: attempt \${soakNext} of \${soakMax}, taken without asking (\${trendLine})\` : \`debug soak: attempt \${soakNext} of \${soakMax}, taken without asking\`` (all `pause*` `null`). If `soakNext > soakMax`: return `next: "pause"` (`pauseQuestion: "DEBUG_LOOP"`, `pauseLoop: "soak"`, `pauseStep: 3`, `pausePoint: "debug.soak"`, `pauseMax: soakMax`, `pauseAttempt: soakNext`, `maxExceeded: true`) when `soakAsk` is effective, else `next: "failure"` (`maxExceeded: true`, all `pause*` `null`).
- In `debugTestRound()` and `statusCommand.verbs.resume.output` (`.bkit/core/engine/commands/workflow/status.ts`), add `testScope: typeof last?.scope === "string" ? last.scope : null` (and its `--help` output description) so `bkit status resume --workflow=debug` restores `TEST_SCOPE` alongside `TEST_VERDICT`, `TEST_SOURCE`, and `NORMAL_ATTEMPT`.

### Workflows, Shared Instructions & Audit Tests

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- **Step 8 (`build-group-gate`, which `Gate rerun` enters at sub-step 8) and Step 10 (`build-holistic-gate`, which `Gate rerun` enters at sub-step 5):** drop `verdict as GATE_VERDICT, scope as TEST_SCOPE` from the `tests run` hold lines (keeping `artifact` as `GATE_ARTIFACT`), drop `--verdict={GATE_VERDICT} --scope="{TEST_SCOPE}"` from `steps finish --step=build-group-gate` and `steps finish --step=build-holistic-gate`, and hold `gateVerdict` as `GATE_VERDICT` on Steps 8 and 10's `bkit loops next` calls so `Decision Pause` step 2 (`:172`, ``**If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL``) still runs `bkit tests base` on red gates.
- **Step 12 (`build-run-tests`):** delete ``Hold `scope` as `TEST_SCOPE` and `failures` as `TEST_FAILURES`.``, replace the ``Decide `TEST_VERDICT`:`` block with exit routing only (`0` or `1` → sub-step 3; other errors → `Failure Path`, with confirmed lock waits handled by the existing header rule), delete `{FAILURES_FLAG}`, and drop `--verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}"` from `steps finish --step=build-run-tests` (keeping Gate 8 and Gate 12 checklist items intact). Steps 8 and 10 retain the same result-versus-command-error distinction; a recorded row alone does not authorize finishing after exit `3`, `4`, or `5`.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** the file exists.
- **`Resume` (`:52`), `Limits` (`:96`), and `Failure Path` (`:108`):** hold `testScope` as `TEST_SCOPE` alongside `TEST_VERDICT`, `TEST_SOURCE`, and `NORMAL_ATTEMPT` on `status resume`; update `**Limits:**` and `Failure Path` step 1 to reference `bkit loops next` (`--max-exceeded` when `bkit loops next` printed `maxExceeded` = `true` on `next` = `failure`).
- **`Loop Question` (`:138-202`):** delete steps 1 and 2 (`LOOP_ASK` short-circuit and duplicate `counters progress` call, both now decided inside `bkit loops next --workflow=debug`), renumber steps 3-6 to 1-4, update internal step cross-references (`step 5` at `:179` → `step 3`, `step 6` at `:189` → `step 4`), update `Gate — Loop Question` (`:198`) from `(`counters progress`)` to `(`bkit loops next`)`, and read `LOOP_POINT`, `LOOP_ATTEMPT`, `LOOP_MAX`, `LOOP_LIMIT`, `LOOP_COUNTS`, and `LOOP_TREND_LINE` from Step 3's `bkit loops next` output.
- **Step 3 — Run Tests (`:414-482`):**
  - Sub-step 1: after `bkit tests run`, delete ``Hold `scope` as `TEST_SCOPE` and `failures` as `TEST_FAILURES`.`` and delete ``Decide `TEST_VERDICT`:`` (`exit 0 **or** 1 → sub-step 2`; `exit 81 → end turn, re-run this block`; `Else → Failure Path`, routing exit `0` **or** `1` to sub-step 2 and **else** to **Failure Path** while header `**Commands:**` covers `exit 81`), keeping `source` (`TEST_SOURCE`), `ciGeneration` (`CI_GENERATION`), and `TEST_ARTIFACT_FLAG`.
  - Sub-step 2: drop `--verdict={TEST_VERDICT}`, `{FAILURES_FLAG}`, and `--scope="{TEST_SCOPE}"` from `bkit steps finish --step=debug-run-tests`.
  - Sub-step 3 (replacing old sub-steps 3-6 at `:437-475`): run `"{BKIT}" loops next --file="{STATUS}" --workflow=debug --repro={REPRO}`, hold `next` as `LOOP_NEXT`, `gateVerdict` as `TEST_VERDICT`, `scope` as `TEST_SCOPE`, `escalatedToSoak` as `ESCALATED_TO_SOAK`, `maxExceeded` as `LOOP_LIMIT`, `pauseLoop` as `LOOP_POINT`, `pauseAttempt` as `LOOP_ATTEMPT`, `pauseMax` as `LOOP_MAX`, `counts` as `LOOP_COUNTS`, `trendLine` as `LOOP_TREND_LINE`, and `retryNote` as `RETRY_NOTE`; if `ESCALATED_TO_SOAK` = `true`, run `"{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-mode=SOAK >/dev/null || exit 1` and set `DEBUG_MODE` = `SOAK`; then route on `LOOP_NEXT` (`push` → Step 9, `continue` → Step 10, `reproduce` → Step 4, `fix` **or** `soak` → narrate `{RETRY_NOTE}` when `RETRY_NOTE` is non-empty → Step 4, `pause` → **Loop Question** → Step 4, **else** → **Failure Path`), keeping zero bare `*_ATTEMPT` tokens in workflow prose.

#### [MODIFY] `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** both files exist.
- Hand-edit `.bkit/instructions.md` to remove zero-carrier clauses (`workflow-test-scope-decide`, `workflow-test-verdict-fail`, `workflow-failures-flag`) and post-`#1000` single-carrier clauses (`workflow-limits`, `workflow-max-exceeded`, `workflow-else-max-retry` dropping below `SHARED_MIN.workflow = 2`, moving `bkit-ship`'s lines to `## Local Instructions`), delete removed `bkit-build` / `bkit-debug` lines from `## Local Instructions`, verify with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, and run `pnpm instructions:sync`.
- Stage the intended counted workflow edits after instruction sync, run `pnpm bkit:text:ceiling lower`, stage the generated `scripts/gate/bkit-text-ceiling.json` together with those edits, and run `pnpm bkit:text:ceiling check`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`, `.bkit/core/engine/commands/workflow/loops.test.ts`, `.bkit/core/engine/commands/workflow/status.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/question-option-format.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`

- **Existence Check:** all nine test files exist (alongside `#1000`'s `loop-defs.test.ts`, `decisions.test.ts`, `verdict-vocabulary.test.ts`, `status-holes.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, and `agent-text-ceiling.test.ts` verified or updated as needed).
- Update `workflowRowFields()` (using `TEST_RUN_STEPS`) and test-completion suites in `steps.test.ts` (`:797-955`, `:1606-1631`, `:4294-4347`) and `gate-rerun.integration.test.ts` (`:112-190`); update `loopProgress` / `trendLine` tests (including gated `verify` / `holistic` `PASS`↔`FAIL` cases) in `counters.test.ts`; add `--workflow=debug` and workflow-scoped `LOOPS` / `decisions counts` tests in `loops.test.ts` (and `loop-defs.test.ts` post-`#1000`) plus `testScope` in `status.test.ts`; update workflow markdown invariants in `workflow-shape.test.ts` (`:505-549`, `:2810-2834`), `question-option-format.test.ts` (`:711`, step `3` → `1`), and `counter-prose-audit.test.ts`; and update `debug-ci-evidence.integration.test.ts` (`:441` included) to finish test rounds without `--verdict` / `--scope` and route rounds via `bkit loops next --workflow=debug`.

### Catalogs, Documentation & Generated Mirrors

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

- **Existence Check:** all five files exist.
- Update `.bkit/core/.bkit/workflows.md` (`§ Status`, `§ Ask points` `Progress report` table, `/bkit-build` Steps 8/10/12, and `/bkit-debug` `Resume` `testScope`, Step 3, and `Ladder + cutover`), then re-run `pnpm instructions:sync` so `.bkit/instructions.md` `## Authoring Rules` stays synced.
- Run `pnpm cli:sync` for `.bkit/core/.bkit/cli.md` verb summaries and flags (`steps finish` and `loops next --workflow=debug --repro`), update `docs/testing.md` inventory rows, rebuild `dist/`, update `.none.txt` render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` from the working tree via `bkit-graphify.sh build && register` (re-running after any `bkit:generate` index refresh), and run `node dist/cli.js upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Orchestrator-passed `--verdict`, `--scope`, `--failures`, and ``Decide `TEST_VERDICT` `` blocks on test steps in `.bkit/core/workflows/bkit-build.md` (Steps 8, 10, 12) and `.bkit/core/workflows/bkit-debug.md` (Step 3) | Automatic `test-run` row derivation and `--verdict` / `--scope` / `--field=scope=...` / `--failures` refusal in `.bkit/core/engine/commands/workflow/steps.ts` (`stepsCommand.verbs.finish`) | DELETE | Reads `verdict`, `scope`, and `failures` directly from the authoritative `test-run` row of the same step and attempt, eliminating model-supplied test verdicts. |
| Hand-matched test-round routing blocks in `.bkit/core/workflows/bkit-debug.md` (Step 3 sub-steps 3-6 at `:437-475` and `Loop Question` pre-check steps 1-2 at `:140-147`) and `OTHER_FIX_TESTS["debug-failure-diagnose"]` in `.bkit/core/engine/commands/workflow/loops.ts` (`loop-defs.ts` after `#1000`) | `LOOPS.fix`, `LOOPS.soak`, and `bkit loops next --workflow=debug` in `.bkit/core/engine/commands/workflow/loops.ts` (`loop-defs.ts` leaf after `#1000`) | DELETE | Replaces up to three subprocess calls and five-way prose branching after every debug test round with one read-only `bkit loops next` call. |
| Round-1 failure-count comparison in `loopProgress()` (`.bkit/core/engine/commands/workflow/counters.ts:441-506`) | Previous-round `failedTests` set comparison (with gated `PASS`↔`FAIL` handling and previous-round count fallback) in `.bkit/core/engine/commands/workflow/counters.ts` | DELETE | Prevents "A fixed, B exposed", compile-recovery, and cleared-gate rounds from misclassifying progress as `stuck` or `worse`. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Updated `1013-steps-finish-reads-test-run-verdict-scope-failures` and `1013-loop-progress-compares-previous-round-failed-tests` (referencing `1013-fix-round-progress-is-any-earlier-failure-gone`) alongside `1013-debug-test-routing-shares-loops-next`. |
| `docs/deferrals.jsonl` | Recorded `1013-test-quality-hardening-post-1013` (`reason: "scope-declared"`). |
| `.bkit/core/.bkit/workflows.md` | Update `§ Status`, `§ Ask points` (`Progress report` table), `/bkit-build` Steps 8/10/12, and `/bkit-debug` `Resume` (`testScope`), Step 3, and `Ladder + cutover` for engine-read test verdicts, previous-round failing-test set progress, and `bkit loops next --workflow=debug` (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Run `pnpm cli:sync` to sync `steps finish` and `bkit loops next --workflow=debug --repro` verb summaries and flags (`statusCommand.verbs.resume.output` documents `testScope` in `--help`; mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/instructions.md` | Hand-remove zero-carrier (`workflow-test-scope-decide`, `workflow-test-verdict-fail`, `workflow-failures-flag`) and single-carrier (`workflow-limits`, `workflow-max-exceeded`, `workflow-else-max-retry` → `bkit-ship` Local Instructions) clauses and deleted local lines, then run `pnpm instructions:sync` (and re-run after editing `.bkit/core/.bkit/workflows.md`). |
| `scripts/gate/bkit-text-ceiling.json` | Stage the intended counted workflow edits after instruction sync, run `pnpm bkit:text:ceiling lower`, stage the generated `scripts/gate/bkit-text-ceiling.json` together with those edits, and run `pnpm bkit:text:ceiling check`. |
| `docs/testing.md` | Update test-inventory descriptions for `steps.test.ts`, `gate-rerun.integration.test.ts`, `counters.test.ts`, `loops.test.ts`, `status.test.ts`, `workflow-shape.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts`. |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol counts and capability diagrams from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (re-running after any unstaged `bkit:generate` index refresh). |

## Rollback Strategy

Code-only — `git revert` sufficient. Neither `bkit steps finish` nor `bkit loops next` introduces a new `status.jsonl` row type or schema migration, so runs started before or after the change leave standard `status.jsonl` rows that require no file cleanup on revert.

## Agent Execution Runbook

**Integration shape (advice only):** one PR for all four tasks is fine (built on `dev` after `#1000` merges), and packing all four tasks into one group ensures `steps.ts`, `counters.ts`, `loops.ts` (`loop-defs.ts` leaf), `bkit-build.md`, `bkit-debug.md`, and the catalog/mirror sync land together before the group gate runs.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); existing assertions outside the new `TEST FIRST` blocks are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Derive test-step verdicts from `test-run` rows, judge progress by prior-round failing test sets, and route `/bkit-debug` Step 3 via `bkit loops next`

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Derive `verdict`, `scope`, and `failures` from active-run `test-run` rows in `bkit steps finish` across build and debug test steps, refusing missing rows and removing `--verdict` on test steps
  - **READ:** `docs/architecture.md`: CLI command dispatch and `status.jsonl` ownership boundaries
  - **READ:** `docs/security.md`: § Input validation for CLI flag refusal
  - **READ:** `.bkit/core/engine/commands/lib.ts`: `parseFlags`, `CommandError`, and `structuredError` define parse-time refusals and the stderr-only generic error contract; leave shared parsing and correction permissions unchanged
  - **READ:** `testsCommand.verbs.run` in `.bkit/core/engine/commands/workflow/tests.ts`: `PASS` / `FAIL` / null verdicts, unknown failure counts, local / CI evidence, 0-changed-file success, and exits `3`, `4`, `5`, and `81`
  - **READ:** `docs/testing.md`: unit test conventions for `steps.test.ts`
  - **READ:** `docs/data-schema.md`: `status.jsonl` checkout record conventions
  - **READ:** `ROW_FIELDS` in `.bkit/core/engine/commands/workflow/steps.ts`: required `attempt` and `scope` row fields on `build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`
  - **UPDATE:** `stepsCommand` in `.bkit/core/engine/commands/workflow/steps.ts`: on `build/build-group-gate`, `build/build-holistic-gate`, `build/build-run-tests`, and `debug/debug-run-tests`, reject present `--verdict`, `--scope`, `--field=scope=...`, and `--failures` (including empty values) with generic `CommandError(EXIT.USAGE, ...)`, resolve `evidenceStep` from the requested step and group (`build-group-gate-{group}` for the build group gate, otherwise `step`), reject a mismatched clamp step or attempt and use matching logs only for artifact evidence, require `--group` on `build-group-gate` and a matching active-run `test-run` row for `(workflow, evidenceStep, attempt)` with exactly `PASS` or `FAIL` and non-empty string `scope` regardless of `--allowed` (`EXIT.USAGE` when absent or malformed), populate `verdict`, `extras.scope`, and numeric `failures` (omitting `null` failure counts) before `failuresProblem` and `missingRowFields`, preserve local / CI evidence checks and shared parser behavior, and update `finish` flag help strings
  - **UPDATE:** `workflowRowFields` in `.bkit/core/engine/commands/workflow/steps.test.ts`: recognize engine-derived `scope` on `build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests` without `--scope` flags on workflow lines, update test-step completion fixtures (`localFinishFixture`, `ciFinishFixture`, 0-changed-file `build-group-gate`, and `build-holistic-gate`), and add unit tests for `test-run` derivation and missing-row / `--verdict` refusals
  - **DONE WHEN:** `bkit steps finish` populates `verdict`, `scope`, and `failures` from the active run's matching `test-run` row on all four test steps (handling `failures: null` and 0-changed-file gate runs cleanly), exits `2` with the matching stderr diagnostic and no completion row, tracker post, or commit when `--group` is missing on `build-group-gate`, the `test-run` row is missing or malformed (including `CONCERNS` or null verdicts regardless of `--allowed`), or `--verdict` / `--scope` / `--field=scope=...` / `--failures` is passed (including empty values), `workflowRowFields()` matches `ROW_FIELDS` without `--scope` in workflow prose, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/steps.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish derives verdict, scope, and failures from the matching test-run row across build-group-gate, build-holistic-gate, and build-run-tests` fails on `steps finish` requiring `--verdict` or `--scope` or leaving `verdict` null when omitted on build test steps
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish derives verdict, scope, and failures from local and CI test-run rows on debug-run-tests including null failure counts` fails on `steps finish` leaving `verdict` or `scope` unset or misreading `failures: null` on `debug-run-tests` without `--verdict` and `--scope`
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses build and debug test steps with exit 2 when no test-run row matches the active run, step, and attempt` fails because a flagless build call with no matching `test-run` row exits `1` with `row would miss scope` and writes no `step-done` row, while the test requires exit `2` for missing evidence with no completion, post, or commit. In the same case seed groups 1 and 2 with opposite verdicts at the same attempt. Request group 2 with group 1’s clamp reference, then with a group 2 reference for an earlier attempt. Require exit `2` and no completion, post, or commit for both. With the correct clamp reference, verify group 2 completes with its own verdict.
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses --verdict, --scope, and --failures on build and debug test steps with exit 2` fails on `steps finish` accepting `--verdict` (or manual `--scope` / `--field=scope=...` / `--failures` overrides, including empty values) on `build-run-tests`, `build-group-gate`, `build-holistic-gate`, or `debug-run-tests`; also assert the command-specific stderr diagnostic and absence of completion/post/commit, preserving parser diagnostics for malformed flags
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses missing group and malformed or non-result test-run rows before completing test steps` fails on `steps finish` completing `build-group-gate` without `--group`, accepting a `CONCERNS`, unknown, or null verdict (even with `--allowed`), or accepting missing/empty `scope`; assert exit `2` and no completion row, tracker post, or commit
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `workflowRowFields recognizes engine-derived scope on build and debug test steps without --scope flags` fails on `workflowRowFields` omitting `scope` when a test-step `steps finish` line carries no `--scope=` flag

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Switch `loopProgress` in `counters.ts` to previous-round failing-test set comparison, extend `#1000`'s `LOOPS` and `bkit loops next` (`loops.ts`) for `--workflow=debug`, and expose `testScope` on debug resume
  - **READ:** `docs/plans/202612/1000-build-one-engine-plan.md`: prerequisite `loop-defs.ts` leaf, `bkit loops next` CLI flags, and strategy-free camelCase output schema
  - **READ:** `docs/architecture.md`: workflow command and `status.jsonl` query boundaries
  - **READ:** `docs/security.md`: § Input validation and `runGit` argv safety
  - **READ:** `docs/testing.md`: unit test conventions for `counters.test.ts` and `loops.test.ts`
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions counts --loop` caller expectations on `loopProgress` (`trend`, `trendLine`, `recommend`)
  - **UPDATE:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: select the immediately preceding comparable round (`prev`) instead of `rounds[0]`, diff `prev.parentSha`..`last.parentSha` against `SOURCE_PATHS` for `codeChanged`, compare active-run `test-run` `failedTests` sets (`closing` when >= 1 prior failure passes with source changes or when an unnamed test-step failure compiles into named test cases; `stuck` on unchanged sets or zero source diff; `worse` on strict supersets or test-to-unnamed regressions; `unknown` when truncated `failedTests` hide whether a test passed), fall back to `loopTrend([prev, last], codeChanged)` when neither round carries `failedTests`, and update `trendLine` to cite the previous round
  - **UPDATE:** `savedPointLimit` in `.bkit/core/engine/commands/workflow/counters.ts`: forward `allRuns` (`loop.allRuns === true`) through `#1000`'s `resolvePointLimit` helper so `debug.fix` and `debug.soak` grants across runs apply
  - **UPDATE:** `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: add `debug`'s `fix` and `soak` entries (`allRuns: true`, `pauseStep: 3`, removing `OTHER_FIX_TESTS["debug-failure-diagnose"]`) in `#1000`'s `loop-defs.ts` leaf (re-exported by `loops.ts`), and extend `#1000`'s `loopsCommand` (`bkit loops next`) in `loops.ts` with `--workflow=debug` (optional `--loop=fix|soak|tests`, optional `--repro=true|false`) emitting `next` (`push|continue|reproduce|fix|soak|pause|failure`), `gateVerdict`, `attempt`, `scope`, `repeatTests`, `repeatLine`, `debugMode`, `escalatedToSoak`, `maxExceeded`, `counts`, `trendLine`, and pause fields
  - **UPDATE:** `debugTestRound` in `.bkit/core/engine/commands/workflow/status.ts`: return `testScope` from the active run's latest `DONE` `debug-run-tests` row alongside `testVerdict`, `testSource`, and `normalAttempt`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: add unit tests for previous-round failing-test set progress ("A fixed, B exposed", multi-round chains, compile-to-tests recovery, test-to-compile regression, truncated sets, and zero-diff passes) and update existing `trendLine` assertions for previous-round wording
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: add unit tests for `bkit loops next --workflow=debug` across `PASS` (`push`, `reproduce`, `continue`), `FAIL` `NORMAL` (`fix`, `pause`, and automatic `soak` escalation), and `FAIL` `SOAK` (`soak`, `pause`, limit `pause` with `maxExceeded: true`, and headless `failure`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add unit test verifying `bkit status resume --workflow=debug` returns `testScope` from the active run's latest `DONE` `debug-run-tests` row
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `loopProgress` compares failing test sets against the previous comparable round (`"A fixed, B exposed"` and compile recovery return `closing` on code change), `bkit loops next --workflow=debug` routes every `PASS` and `FAIL` (`fix` and `soak`, including cross-run budgets and `allowance-granted` rows) state cleanly with zero strategy fields, `bkit status resume --workflow=debug` emits `testScope`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks A fixed and B exposed as closing when at least one prior failing test now passes and code changed` fails on `loopProgress` returning `worse` or `stuck` when `failures` rises from 1 to 2 after round 1's failing test passes
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress compares against the immediately preceding comparable round rather than round 1` fails on round 3 (`["B"]` after round 1 `["A", "B"]` and round 2 `["B"]`) returning `closing` by comparing against round 1 instead of `stuck` against round 2
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks unnamed-to-named compile recovery as closing on code change, named-to-unnamed regressions as worse, and truncated sets as unknown` fails on `loopProgress` treating compile-to-3-failures as `worse`, treating named-test-to-compile failure as `closing`, or claiming `closing` on a `failedTestsTruncated` set
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse` fails on `loopProgress` returning `closing` without source changes or misclassifying unchanged vs superset `failedTests`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next with workflow debug routes PASS rounds across push, reproduce, and continue` fails on `bkit loops next --workflow=debug` rejecting `--workflow=debug` or `--repro` or returning wrong `next` across fixed, unfixed `--repro=true`, and unfixed `--repro=false` / post-reproduce `PASS` rounds
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next with workflow debug routes FAIL fix rounds across fix, stuck or worse pause, and automatic soak escalation` fails on `bkit loops next --workflow=debug` not skipping `Loop Question` on attempt 1 or `closing` progress, not pausing on `stuck` / `worse` with `ask` on, or not setting `escalatedToSoak: true` and `debugMode: SOAK` when `debug.fix` is exhausted
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next with workflow debug routes FAIL soak rounds across soak, stuck or worse pause, limit pause, and headless failure` fails on `bkit loops next --workflow=debug` not honoring cross-run `debug.soak` allowances and grants or returning wrong `next` / `maxExceeded` values
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume for debug emits testScope from the latest DONE debug-run-tests row` fails on `bkit status resume --workflow=debug` omitting `testScope` when resuming past Step 3

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `bkit-build.md` and `bkit-debug.md` to use engine-derived test verdicts and `bkit loops next --workflow=debug`, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow and integration tests
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only
  - **READ:** `docs/testing.md`: unit and integration test rules for `workflow-shape.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts`
  - **READ:** `testsCommand.verbs.run` in `.bkit/core/engine/commands/workflow/tests.ts`: result exits `0` / `1`, command-error exits `3` / `4` / `5`, and confirmed-lock-wait exit `81`
  - **READ:** `.bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts`: `EXEMPT_COMPUTED` rules for `TEST_VERDICT` and `GATE_VERDICT`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop `--verdict={GATE_VERDICT} --scope="{TEST_SCOPE}"` (and unused `GATE_VERDICT` / `TEST_SCOPE` holds on `tests run`) from Steps 8 (`build-group-gate`) and 10 (`build-holistic-gate`), and delete `Hold scope as TEST_SCOPE and failures as TEST_FAILURES.`, `Decide TEST_VERDICT:`, `{FAILURES_FLAG}`, and `--verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}"` from Step 12 (`build-run-tests`), preserving exit-only routing so only `tests run` exits `0` or `1` advance to completion, the header handles confirmed lock waits, and command errors enter `Failure Path`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: hold `testScope` as `TEST_SCOPE` on `Resume`, update `Limits` and `Failure Path` step 1 (`--max-exceeded` from `bkit loops next`), delete `Loop Question` pre-check steps 1-2 (`:140-147`, renumbering steps 3-6 to 1-4), delete `Decide TEST_VERDICT:` and `--verdict` / `{FAILURES_FLAG}` / `--scope` from Step 3 sub-steps 1-2, and replace Step 3 sub-steps 3-6 (`:437-475`) with one `bkit loops next --file="{STATUS}" --workflow=debug --repro={REPRO}` sub-step (recording `status meta --debug-mode=SOAK` when `escalatedToSoak` = `true`)
  - **UPDATE:** `.bkit/instructions.md`: update or retire `TEST_VERDICT`, `Limits`, and `max-exceeded` shared/local workflow lines via `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: Stage the intended counted workflow edits after instruction sync, run `pnpm bkit:text:ceiling lower`, stage the generated `scripts/gate/bkit-text-ceiling.json` together with those edits, and run `pnpm bkit:text:ceiling check`.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update Step 3 / Step 12 / `Loop Question` shape assertions and add tests verifying removal of test-step `--verdict` / `--scope` / `--failures` / `Decide TEST_VERDICT`, preservation of result-versus-command-error exit routing, and shorter line counts in both `bkit-build.md` and `bkit-debug.md`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: update debug counter-routing assertions so `debug.fix` and `debug.soak` are verified through `bkit loops next --workflow=debug` with zero Step 3 `counters route` calls
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: update round helper and add integration tests exercising flagless `steps finish --step=debug-run-tests`, `bkit loops next --workflow=debug`, and "A fixed, B exposed" multi-round `closing` progression
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** neither `bkit-build.md` nor `bkit-debug.md` contains ``Decide `TEST_VERDICT` `` or passes `--verdict`, `--scope`, or `--failures` on test steps, their test blocks finish only after `tests run` exits `0` or `1` (confirmed lock waits retain the header retry; command errors enter `Failure Path`), `bkit-debug.md` Step 3 and `Loop Question` route via `bkit loops next --workflow=debug`, both `bkit-build.md` and `bkit-debug.md` have fewer lines and words than before the change, `pnpm instructions:sync` and `pnpm bkit:text:ceiling check` pass, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md and bkit-debug.md omit --verdict, --scope, --failures, and Decide TEST_VERDICT on test-step finishes` fails on any `steps finish` call for `build-group-gate`, `build-holistic-gate`, `build-run-tests`, or `debug-run-tests` passing `--verdict`, `--scope`, or `--failures` or keeping `Decide TEST_VERDICT`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build and debug test blocks preserve result and command-error exit routing without deciding a verdict` fails on workflow-decided `TEST_VERDICT` remaining, its removal also deleting the route that admits only `tests run` exits `0` / `1` to completion, or changing the header lock-wait retry and command-error `Failure Path` routes
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug.md Step 3 and Loop Question route via bkit loops next --workflow=debug and shrink line counts in both workflows` fails on `bkit-debug.md` Step 3 keeping `counters route` or `Loop Question` keeping `counters progress`, or either workflow failing to shrink in line count
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `bkit-debug.md routes debug.fix and debug.soak through bkit loops next with zero Step 3 counters route calls` fails on `bkit-debug.md` Step 3 calling `counters route` instead of `bkit loops next --workflow=debug`
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `multi-round debug simulation finishes local and CI test rounds without --verdict or --scope and routes rounds via bkit loops next` fails on `steps finish --step=debug-run-tests` or `bkit loops next --workflow=debug` rejecting local or CI rounds in a real temporary consumer repo
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `debug simulation treats A fixed and B exposed as closing progress without triggering a stuck Loop Question` fails on `bkit loops next --workflow=debug` returning `next: pause` instead of `next: fix` when round 1's failing test passes and two new failures appear in round 2

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update `.bkit/core/.bkit/workflows.md` and `docs/testing.md`, regenerate `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, compiled `dist/`, render snapshots, and host mirrors, and verify drift-free install output
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `§ Status`, `§ Ask points` (`Progress report` table), `/bkit-build` Steps 8/10/12, and `/bkit-debug` Step 3 + `Ladder + cutover` to document engine-derived test verdicts, previous-round `failedTests` set comparison, and `bkit loops next --workflow=debug`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate CLI command and flag reference via `pnpm cli:sync`
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `steps.test.ts`, `counters.test.ts`, `loops.test.ts`, `status.test.ts`, `workflow-shape.test.ts`, `counter-prose-audit.test.ts`, and `debug-ci-evidence.integration.test.ts`
  - **UPDATE:** `docs/capabilities.md`: refresh generated symbol counts and capability diagrams via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh embedded capability diagram via `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`, `dist/`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, and all host mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are regenerated and in sync (`pnpm build`, `node dist/cli.js upgrade`, `pnpm bkit:graph:check`, `node dist/cli.js check`, and `pnpm bkit:gate:static` all exit `0`) and the mandatory fresh-consumer CLI check under Automated Tests passes, including inspection of the consumer status row.
  - **TEST FIRST:** n/a — documentation, generated catalog, snapshot, and mirror refresh verified by static and drift gates

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded.
- [ ] **Unproven tests:** each planned test with no proven red is cleared only by a human-committed `TEST EXCEPTION` field.
- [ ] **Gate 2 — Verified:** every box above is checked.

**Mandatory Tasks (Testing & Documentation):**

- [ ] **Verify test coverage against Derived Test Matrix:** each row's test is in one task's `DONE WHEN`.
- [ ] **Sweep existing tests:** broken tests are fixed, so the group gate can pass.
- [ ] **Sweep new tests:** every test a task's `DONE WHEN` names exists and passes.
- [ ] **Verify observability:** errors are logged and traced as `docs/observability.md` describes.
- [ ] **Update documentation:** the affected docs are rewritten to match.

### 🔒 Gate 3: Testing & Documentation Check

- [ ] **Docs updated:** every `Documentation Updates` row is done.
- [ ] **Docs index accurate:** `.agents/docs.md` is accurate.
- [ ] **Gate 3 — Verified:** every box above is checked.

## Verification Plan

### Automated Tests

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass with exit `0`.
- [ ] **Fresh-consumer CLI check (Task 4):** Run `pnpm build` in the producer, set `BKIT_CLI="$(git rev-parse --show-toplevel)/dist/cli.js"`, and confirm the file exists before entering a fresh Git consumer under `tmp/`. Make an initial consumer commit and create `docs/plans/202612/logs/fixture/status.jsonl` with an active `build` workflow-started row and an attempt-1 `build-run-tests` test-run row recording `verdict: "PASS"`, `scope: "unit"`, and `failures: 0`. From the consumer run `node "$BKIT_CLI" steps finish --workflow=build --step=build-run-tests --attempt=1 --file=docs/plans/202612/logs/fixture/status.jsonl --commit=none`. Require exit `0`, read the consumer file back, and verify exactly one new `step-done` with the matching workflow, step, attempt, verdict, scope, and failures. Record its consumer-relative path and observed fields as Task 4 evidence.
- [ ] **Test Synchronization:** `.bkit/core/engine/render/trackers.test.ts` `.none.txt` snapshots and existing unit/markdown-invariant/integration suites (`steps.test.ts`, `gate-rerun.integration.test.ts`, `counters.test.ts`, `decisions.test.ts`, `status.test.ts`, `loops.test.ts`, `loop-defs.test.ts`, `workflow-shape.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `verdict-vocabulary.test.ts`, `status-holes.test.ts`, `agent-text-ceiling.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `debug-ci-evidence.integration.test.ts`) pass together.
- [ ] **Build Configuration:** `tsconfig.json` excludes `**/*.test.ts` and `**/*.integration.test.ts` from `dist/`, verified by `pnpm build` and `pnpm bkit:check:dist`.
- [ ] **Unit (`steps.test.ts`, `counters.test.ts`, `loops.test.ts`, `status.test.ts`, `workflow-shape.test.ts`, `question-option-format.test.ts`, `counter-prose-audit.test.ts`):** isolated temporary-directory tests cover `test-run` verdict/scope/failures derivation, `--verdict` / `--scope` / `--field=scope=...` / `--failures` refusal, missing `--group` and malformed `test-run` refusal, previous-round `failedTests` set comparison ("A fixed, B exposed", multi-round chains, compile recovery, gated `verify`/`holistic` `PASS`↔`FAIL` and verify-gap reductions, truncated sets), and `bkit loops next --workflow=debug` across `PASS`, `fix`, `soak`, and workflow-scoped `LOOPS` / `decisions counts` validation.
- [ ] **Integration (`gate-rerun.integration.test.ts`, `debug-ci-evidence.integration.test.ts`):** temporary-checkout simulations exercise flagless `steps finish` across `build-holistic-gate` reruns and CI/local `debug-run-tests` rounds, `bkit loops next --workflow=debug`, and multi-round "A fixed, B exposed" continuation without mocks.
- [ ] **Apply local migrations:** Not applicable — bkit has no database or file-rewrite upgrade migrations.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** After `pnpm build`, set `BKIT_CLI="$(git rev-parse --show-toplevel)/dist/cli.js"` in the producer, create a scratch git repository under `tmp/` with two commits modifying a source file (`src/app.ts`), seed `status.jsonl` with a `workflow-started` row (`workflow: "debug"`), round 1 (`test-run` + `step-done` on `debug-run-tests` at commit 1 failing `a.test.ts > test A`), a completed `debug-failure-remediate` `step-done` row, and round 2 (`test-run` + `step-done` on `debug-run-tests` at commit 2 passing `test A` while failing `b.test.ts > test B` and `b.test.ts > test C`), then from the scratch checkout run `node "$BKIT_CLI" counters progress --file=<status.jsonl> --workflow=debug --check=debug-run-tests --fix=debug-failure-remediate --json` and `node "$BKIT_CLI" loops next --file=<status.jsonl> --workflow=debug --json` and confirm `counters progress` reports `trend: "closing"` while `loops next` reports `next: "fix"`, `counts: "1 → 2"`, non-empty `trendLine` and `retryNote`, and `pauseAttempt: null`.
- [ ] **Step 2:** In the same scratch directory, run `node "$BKIT_CLI" steps finish --file=<status.jsonl> --workflow=build --step=build-run-tests --attempt=1 --verdict=PASS --commit=none` (and again with `--field=scope=unit` in place of `--verdict=PASS`) and confirm both exit `2` refusing CLI overrides on test steps, then omit those flags, seed a `build-run-tests` `test-run` row (`attempt: 1`, `verdict: "PASS"`, `failures: 0`, `scope: "pnpm bkit:gate:static-unit"`), re-run `steps finish`, and confirm the written `step-done` row carries `verdict: "PASS"`, `failures: 0`, and `scope: "pnpm bkit:gate:static-unit"`.
