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

**Compatibility with `#1000`, `#1192`, `#1216`, `#907`, `#979`, `#980`, and `#1138`:**

- `#1013` builds on [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) (`docs/plans/202612/1000-build-one-engine-plan.md`), whose implementation is on `dev` (`85f238021`). `bkit-build.md` Steps 8 and 10 hold `gateVerdict` from its `bkit loops next` calls, and that command reads `loopProgress`.
- `#1013` keeps two rules that `counters.ts` applies on top of `loopProgress`:
  - [#1192 — Fix loops raise model or effort when a round does not help](https://github.com/cbartens/bkit/issues/1192): `loopTier` reads `trend` and picks the stronger fixer on `stuck`, on `worse` or on a test that fails again. A wrong `worse` therefore also raises the fixer today. Task 2 corrects the trend and leaves the `loopTier` code unchanged.
  - [#1216 — Holistic fix that edits only the plan counts as no progress](https://github.com/cbartens/bkit/issues/1216): for `build-plan-verify` and `build-plan-verify-holistic`, the `changed` helper inside `loopProgress` counts an edit to the run's plan file as a change when the problem count fell. Task 2 keeps using that helper.
- `#907` (`docs/plans/202612/907-fix-loops-drop-plan.md`) and `#1138` (`docs/plans/202612/1138-debug-fetch-context-plan.md`) touch adjacent lines in `counters.ts` (`loopProgress` strategy fields) and `bkit-debug.md` (Step 3 `context-tests-local` artifact naming and Steps 6-7 strategy reads). `#1013` adds no strategy fields and leaves Step 3's artifact filename flag (`{TEST_ARTIFACT_FLAG}`) untouched beyond dropping `--verdict`, `{FAILURES_FLAG}`, and `--scope` from `steps finish`, so `#1013` composes cleanly on rebase in any landing order.
- `#1013` lands before [#1005 — Workflows: close and pull-request steps print their route](https://github.com/cbartens/bkit/issues/1005), as the owner's build order already says. Under owner decision `1005-keep-debug-step3-and-auto-exits-in-1005` (17 December 2026), `#1005` owns the rest of `/bkit-debug` Step 3 (sub-step 1's `scope` / `failures` hold and ``Decide `TEST_VERDICT` `` block, and the routing in sub-steps 3-6), the **Loop Question**, `Resume`, `Limits`, `Failure Path`, and `bkit loops next --workflow=debug`. In `bkit-debug.md`, `#1013` changes only Step 3 sub-step 2's `steps finish` call.

Today `/bkit-build` and `/bkit-debug` still leave two deterministic test-round judgements to workflow prose or a brittle count rule:

1. **Test-step completion trusts orchestrator flags:** in `bkit-build.md` Steps 8 (`build-group-gate`), 10 (`build-holistic-gate`), and 12 (`build-run-tests`) — and in `bkit-debug.md` Step 3 (`debug-run-tests`) — the workflow decides `TEST_VERDICT` / `GATE_VERDICT` from exit codes and passes `--verdict`, `--scope`, and `--failures` back to `bkit steps finish`, even though `bkit tests run` already wrote the authoritative `test-run` row to `status.jsonl`.
2. **Fix-loop progress compares total failure counts against round 1:** `counters.ts` (`loopTrend` / `loopProgress`) compares the first comparable round's `failures` with the last round's. A fix that resolves test A while exposing tests B and C reads as `worse` (or `stuck` for 1 → 1), and a fix that makes a broken file compile so three real tests run reads as `worse`, pausing the run with recommendation `Stop`.

**Related Issues:**

- #750 — Area: Workflows, delegation and decisions (open) — https://github.com/cbartens/bkit/issues/750
- #753 — Area: Workflow engine, dispatch and resume (closed) — https://github.com/cbartens/bkit/issues/753
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (closed) — https://github.com/cbartens/bkit/issues/907
- #979 — Debug: fix attempts never reset when a later run starts (closed) — https://github.com/cbartens/bkit/issues/979
- #980 — Debug: a reproduced bug that tests do not catch ends as PASS (open) — https://github.com/cbartens/bkit/issues/980
- #1000 — Build: one engine command decides each fix-loop round (closed) — https://github.com/cbartens/bkit/issues/1000
- #1005 — Workflows: close and pull-request steps print their route (open) — https://github.com/cbartens/bkit/issues/1005
- #1002 — Build: one planned-test lock instead of four mechanisms (closed) — https://github.com/cbartens/bkit/issues/1002
- #1012 — Project Goals audit: where bkit falls short, and what to change (open) — https://github.com/cbartens/bkit/issues/1012
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #1049 — Step base: the LOW leftovers from the 1018 review (open) — https://github.com/cbartens/bkit/issues/1049
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1138 — Debug Fetch Context does not vary or re-fetch on later fix rounds (open) — https://github.com/cbartens/bkit/issues/1138
- #1192 — Fix loops raise model or effort when a round does not help (closed) — https://github.com/cbartens/bkit/issues/1192
- #1216 — Holistic fix that edits only the plan counts as no progress (closed) — https://github.com/cbartens/bkit/issues/1216

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

After each test round, in build and in debug, `bkit steps finish` reads the verdict, scope and failures from the recorded `test-run` row instead of taking them from the workflow. A fix round that makes an earlier failing test pass counts as progress, even when it exposes new failures.

### Success Criteria

- For the build's and debug's test steps (`build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`), `bkit steps finish` reads verdict, scope, and failures from the `test-run` row of the same step and attempt, refuses when the row is missing, and rejects `--verdict`; the `--verdict` flag on test steps and `bkit-build.md`'s "Decide `TEST_VERDICT`" lines are gone.
- Progress compares the sets of failing test names against the previous comparable round (not round 1): when at least one test that failed in the previous round now passes ("A fixed, B exposed") and source code changed, the round counts as progress (`closing`), while the existing cap on rounds still ends a loop that goes in circles.
- `bkit-build.md` and `bkit-debug.md` are shorter than before the change, and `.bkit/core/.bkit/workflows.md` is updated in the same change.

### Process Sketch

- **WHEN** `bkit-build.md` (Steps 8, 10, or 12) or `bkit-debug.md` (Step 3) finishes a test step via `bkit steps finish` **→ THEN** `steps finish` looks up the active run's latest `test-run` row for that step and attempt, populates `verdict`, `scope`, and `failures` on the `step-done` row without `--verdict`, `--scope`, or `--failures` flags, and exits `2` (`EXIT.USAGE`) if `--group` is missing on `build-group-gate`, if the `test-run` row is absent or malformed, or if `--verdict`, `--scope`, `--field=scope=...`, or `--failures` is passed.
- **WHEN** a fix round runs between two comparable test or gated-verify rounds **→ THEN** `loopProgress` compares the latest round's `test-run` `{ verdict, failedTests }` (treating `verdict === "PASS"` as `[]`) against the immediately preceding comparable round: if at least one previously failing test now passes and source code changed — or an unnamed `FAIL` `test-run` row compiles into named test cases or `PASS`, or verify-gap counts fall under an unchanged gate — `trend` is `closing` even when newly exposed tests raise the total failure count.
- **IF** none of the previous round's failing tests now passes (or a test passed with zero source code diff) **→ THEN** `loopProgress` reports `worse` when new failing tests appeared (including a `PASS`-to-`FAIL` gate regression or a regression from named tests to a pre-test compile failure) and `stuck` when the failing test set and verify gaps are unchanged (or `codeChanged` is `false`), while the loop's `maxAttempts` cap still terminates alternating A/B cycles.

### Concrete Example

**Setup:** A developer runs `/bkit-debug #42` (`DEBUG_MODE = NORMAL`, `REPRO = false`, `debug.fix.maxAttempts = 2`, `debug.fix.ask = true`) on a branch where round 1 fails on `src/auth.test.ts > rejects expired token`.

**Steps:**

1. Step 3 round 1 runs `bkit tests run` (exit `1`, writing `test-run` attempt `1` with `verdict: "FAIL"`, `failures: 1`, `failedTests: ["src/auth.test.ts > rejects expired token"]`), then runs `bkit steps finish --file="{STATUS}" --workflow=debug --step=debug-run-tests --field=source=local --field=ciGeneration=0 --attempt=next --derived-artifact=... --clamp-log=debug-run-tests:1 --commit=none --number=3 --post --title="Run Tests"` → System derives `verdict: "FAIL"`, `scope`, and `failures: 1` from the `test-run` row, and Step 3's routing sends the run to Step 4 → Step 6 → Step 7.
2. Step 7 fixes token expiry, which unblocks downstream handler execution and exposes two latent failures (`src/session.test.ts > refreshes cookie` and `src/session.test.ts > clears state`). Step 3 round 2 runs `bkit tests run` (`failures: 2`, `failedTests` holding the two session tests and no longer `rejects expired token`) and finishes via `steps finish` → `loopProgress` sees `rejects expired token` from round 1 now passes and source code changed, and computes `trend: closing` (`1 → 2`) instead of `worse`.
3. Step 7 fixes both session tests; Step 3 round 3 runs `bkit tests run` (exit `0`, `verdict: "PASS"`, `failures: 0`), `steps finish` records `verdict: "PASS"` and `failures: 0` from the `test-run` row, and the run goes on to Step 9 (`Push Remediation`) → Step 10 → Step 11.

**Outcome:** Neither `bkit-build.md` nor `bkit-debug.md` passes `--verdict` / `--scope` / `--failures` on test steps, and `bkit-build.md` no longer computes `TEST_VERDICT`; the "1 → 2 failures because A passed and B, C were exposed" round reads as `closing` instead of `worse`.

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
| A verify or holistic fix changes only the run's plan file and the problem count falls (`#1216`) | `codeChanged` stays `true` and `trend` stays `closing`, because the `changed` helper counts the plan edit. A change of checkboxes alone still does not count. |
| The trend picks the next fixer (`#1192`) | "A fixed, B and C exposed" with no test failing again keeps the normal fixer. `stuck`, `worse` or a test that fails again raises it. |
| `bkit steps finish` called on `build-group-gate`, `build-holistic-gate`, `build-run-tests`, or `debug-run-tests` without a matching valid `test-run` row, without `--group` on `build-group-gate`, or with `--verdict`, `--scope`, `--field=scope=...`, or `--failures` | Exits `2` (`EXIT.USAGE`) with a command-specific stderr diagnostic, without a completion row, tracker post, or commit; existing engine-call telemetry remains unchanged. Present overrides are refused even when their values are empty, and `--allowed` cannot admit a `CONCERNS`, unknown, or null test verdict. A 0-changed-files gate run still succeeds because `bkit tests run` writes a `PASS` `test-run` row with `failures: 0` and no `artifact`. |
| CI or executed local `test-run` row with `verdict: "FAIL"` and `failures: null` (count unknown, including a runner crash without counted failures) | `bkit steps finish` derives `verdict: "FAIL"`, `scope: round.scope`, and `failures: undefined` (omitted from `step-done`), matching `failuresProblem` and CI selection checks without requiring a `{FAILURES_FLAG}` shell conditional; a gate that could not run has a null verdict and cannot finish the step. |
| `tests run` cannot select or execute a gate, cannot publish its output, or waits for the tests lock | Preserve the command's existing exits: `3` for no declared gate, `4` for a could-not-run result (null verdict, not `FAIL`), `5` for artifact/output failure, and `81` for a confirmed lock wait (no `test-run` row). Workflow completion proceeds only after exits `0` or `1`; exit `81` uses the existing header retry rule, and other errors use `Failure Path`. |
| A completion call contains an unknown, duplicate, missing-value, or unsubstituted flag | Shared `parseFlags` still refuses it before `finish` runs, using its existing exit and diagnostic; syntactically valid test-step overrides reach the new command-specific `EXIT.USAGE` check. No shared parser or non-test verdict vocabulary changes. |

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
| `bkit counters progress` keeps the normal fixer when a prior failing test now passes and no test fails again, and raises it when none passes | Unit | `.bkit/core/engine/commands/workflow/counters.test.ts` | 2 |
| `bkit-build.md` and `bkit-debug.md` omit `--verdict`, `--scope`, and `--failures` on all test-step `steps finish` calls, and `bkit-build.md` omits ``Decide `TEST_VERDICT` `` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Build test blocks advance to completion only on `tests run` exit `0` or `1`, retain the header's confirmed-lock-wait retry for `81`, and route no-gate, could-not-run, and artifact/output errors to `Failure Path` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| Multi-round `/bkit-debug` simulation finishes local and CI `debug-run-tests` rounds without `--verdict` or `--scope` | Integration | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` | 3 |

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
| `loopProgress` (`bkit counters progress` and `bkit decisions counts --loop`) (`counters.ts`) | Switches progress comparison from round-1 failure counts (`rounds[0]` vs `last`) to failing-test name sets against the immediately preceding comparable round (`prev` vs `last`), mapping `verdict === "PASS"` `test-run` rows (`failedTests` omitted) to `[]`, marking a round `closing` when >= 1 prior failing test now passes with source changes (or an unnamed `FAIL` `test-run` row compiles into named test cases or `PASS`, or verify gaps fall under an unchanged gate), and updating `trendLine` to reference the previous round. `loopTier` (`#1192`) picks the fixer from the same `trend`, so a round that fixes a test no longer raises the fixer only because other tests appeared | `bkit loops next` (`build`), `bkit counters progress` (its `tier`, `agent` and `rowTrend` included), `bkit decisions counts`, `counters.test.ts`, `decisions.test.ts` | Output JSON keys (`rounds`, `counts`, `gateCounts`, `codeChanged`, `minutesPerRound`, `trend`, `trendLine`, `recommend`) and `LoopTrend` enum values (`first-round`, `closing`, `stuck`, `worse`, `unknown`) remain unchanged; frozen `maxAttempts` caps still bound cyclic loops. |
| `.bkit/core/workflows/bkit-build.md` and `.bkit/core/workflows/bkit-debug.md` | Deletes `--verdict` / `--scope` / `--failures` flags on test-step finishes in both workflows (`bkit-debug.md` Step 3 sub-step 2 only), and deletes ``Decide `TEST_VERDICT` `` in `bkit-build.md` (holding `gateVerdict` as `GATE_VERDICT` from `bkit loops next` in `bkit-build.md` Steps 8 and 10) | Rendered host workflows (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) and markdown-invariant tests (`workflow-shape.test.ts`, `debug-ci-evidence.integration.test.ts`) | Host mirrors and `.none.txt` snapshots regenerate in Task 4; both workflow files become strictly shorter. |

**Naming review:**

- No new names: `#1013` adds no command, flag or output key. It removes the test-step overrides on `bkit steps finish` and keeps every `loopProgress` output key.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Progress keeps the plan-only rule of `#1216` and the stronger-fixer rule of `#1192` as they are, and only the round they compare against changes. → If the trend also had to choose the fixer differently, `loopTier` would need its own change and tests.
- **Assumption:** Removing `--verdict` (along with manual `--scope`, `--field=scope=...`, and `--failures` overrides) on `bkit steps finish` applies uniformly across all four `test-run`-backed workflow steps (`build-group-gate`, `build-holistic-gate`, `build-run-tests`, and `debug-run-tests`), while non-test steps (`build-summary`, `debug-summary`, `design-summary`, `plan-summary`, `ship-summary`, `ship-regression-guard`, `ship-merge-pr`) and `bkit steps done` keep `--verdict` unchanged. → If an external script called `bkit steps finish --step=debug-run-tests --verdict=...` (or `--field=scope=...`), it would exit `2` (`EXIT.USAGE`) just like build's test steps.
- **Assumption:** Adjacent work in `#907` (`docs/plans/202612/907-fix-loops-drop-plan.md`) and `#1138` (`docs/plans/202612/1138-debug-fetch-context-plan.md`) keeps `loopProgress`'s non-strategy return fields and Step 3's `{TEST_ARTIFACT_FLAG}` contract intact until rebased together. → If `#907` alters `loopProgress`'s non-strategy return shape, or `#1138` replaces Step 3's `{TEST_ARTIFACT_FLAG}` flag form, Task 2 and Task 3 would conflict or overwrite that behavior unless rebased onto the landed contract first.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Alternative | Why rejected |
| --- | --- |
| Compare failing test sets against round 1 (`rounds[0]`) and require zero round-1 failures to remain | Rejected by the 2026-11-17 owner decisions: fixing 1 of 3 round-1 failures on round 2 and another on round 3 is genuine step-by-step progress, and comparing against the immediately preceding comparable round judges each fix attempt on what it just accomplished while `maxAttempts` stops cycles. |
| Remove `--verdict` only on `build-run-tests` while keeping `--verdict` on `build-group-gate`, `build-holistic-gate`, or `debug-run-tests` | Leaves orchestrator-supplied test verdicts on three of the four `test-run`-backed steps and preserves `bkit-debug.md`'s `Decide TEST_VERDICT` block, violating the outcome that both build and debug read test verdicts from `test-run` rows in the engine. |

**Recommendations for a future phase:**

- Once `#1013` lands clean engine-owned test verdict reading and routing, build test-hardening checks (detecting newly skipped, deleted, or silenced tests) in `tests.ts` / `steps.ts` per `1013-test-quality-hardening-post-1013`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Blocking newly skipped, deleted, or silenced tests during workflow test steps | `Exempt` — explicitly declared out of scope in `#1013` § Constraints and non-goals because the owner ordered clean engine verdict reading and round routing ahead of test-quality hardening; no `Success Criteria` or `Derived Test Matrix` row depends on it | Follow-up test-hardening cycle; deferral `1013-test-quality-hardening-post-1013` |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Unify `/bkit-build`'s `verify`, `holistic`, and `tests` fix loops on `bkit loops next` (`#1000`) | `#1000 — Build: one engine command decides each fix-loop round` (`docs/plans/202612/1000-build-one-engine-plan.md`) | `loop-defs.ts`, `loops.ts`, `counters.ts`, `bkit-build.md` Steps 8, 9, 10, 12 | Nothing to add: `#1000` is on `dev`, and `#1013`'s `bkit-build.md` Steps 8 and 10 hold the `gateVerdict` its `bkit loops next` prints. |
| Drop `STANDARD / PIVOT / FINAL` strategy labels across engine, workflows, and prompts (`#907`) | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (`docs/plans/202612/907-fix-loops-drop-plan.md`) | `counters.ts` (`loopProgress`), `bkit-debug.md` Steps 6-7, `.bkit/core/.bkit/workflows.md` | Keep separate; `#907` already has an approved plan on `dev`, and `#1013` adds no strategy fields, so both merge cleanly in either order. |
| Key `/bkit-debug` Step 3 and Step 4 context artifacts on `{DEBUG_ATTEMPT}-{NORMAL_ATTEMPT}` (`#1138`) | `#1138 — Debug Fetch Context does not vary or re-fetch on later fix rounds` (`docs/plans/202612/1138-debug-fetch-context-plan.md`) | `bkit-debug.md` Step 3 `context-tests-local` artifact flag and `debug-ci-evidence.integration.test.ts` | Keep separate; `#1138` already has an approved plan on `dev`, and `#1013` preserves Step 3's `{TEST_ARTIFACT_FLAG}` path shape. |
| Treat `source: ci` test rounds with different `ciGeneration` values as distinct scopes in `loopProgress` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-counters-ts-435` (`OPEN`, `LOW`) | `counters.ts` `loopProgress` same-scope round matching | Keep deferred; `ci:<runId>` already changes whenever `runId` changes, and re-attempting the same `runId` across generations is a separate edge case outside `#1013`. |
| Verify CI `test-run` `failures` against `selection.failedJobCount` on `debug-run-tests` | `docs/deferrals.jsonl` key `912-debug-loop-question-challenge-low-bkit-core-engine-ledgers-status-ts-338` (`OPEN`, `LOW`) | `steps.ts` `debug-run-tests` CI `test-run` `failures` verification | Keep deferred (`LOW` challenge finding outside `#1013`'s verdict-derivation scope). |
| Normalize local `test-run` `round.artifact` path matching in `steps finish` | `docs/deferrals.jsonl` key `1056-finish-derived-artifact-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1499` (`OPEN`, `LOW`) | `steps.ts` local `test-run` artifact path matching (`allArtifacts.includes(round.artifact)`) | Keep deferred (`LOW` challenge finding). |
| Zero-changed-file `build-group-gate` artifact handling in `tests run` and `steps finish` | `docs/deferrals.jsonl` key `951-build-repeat-whole-challenge-low-bkit-core-engine-commands-workflow-tests-ts-1795` (`OPEN`, `LOW`) | `tests.ts` and `steps.ts` 0-changed-files `build-group-gate` artifact handling | Keep deferred (`bkit-build.md` omits `--derived-artifact` when `GATE_ARTIFACT` is empty, and Task 1 preserves that path). |
| Tighten `CORE_ROW_KEYS` `--field` guard across all `steps.ts` leftovers (`#1049`) | [#1049 — Step base: the LOW leftovers from the 1018 review](https://github.com/cbartens/bkit/issues/1049); `docs/deferrals.jsonl` key `1018-subagent-commits-makes-challenge-low-bkit-core-engine-commands-workflow-steps-ts-452` (`OPEN`, `LOW`) | `steps.ts` `CORE_ROW_KEYS` `--field` guard (Task 1 rejects `--field=scope=...` specifically on `TEST_RUN_STEPS`) | Keep separate (`#1049` tracks all five `#1018` `LOW` leftovers together). |
| Align `steps finish` `bkit:generate` and `bkit:graph:refresh` staging boundary | `docs/deferrals.jsonl` key `1051-build-code-step-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1426` (`OPEN`, `LOW`) | `steps.ts` `finish` `bkit:generate` / `bkit:graph:refresh` staging order | Keep deferred (pending owner decision; Task 4 works around the index refresh explicitly). |
| Reconcile code-step planned-test edits with owner `Fix now` answers | `docs/failures.jsonl` key `960-build-code-step-edits-planned-tests-vs-owner-fix-now` (`OPEN`, `MEDIUM`) | `steps.ts` `finish` planned-test lock checks outside `TEST_RUN_STEPS` derivation | Keep separate. |
| Surface handover `not pushed` message on exits 9 and 11 in `bkit-debug.md` Failure Path step 5 | `docs/failures.jsonl` key `debug-failure-path-handover-exit-9-11-no-not-pushed-line` (`OPEN`) | `bkit-debug.md` Failure Path | Keep separate; `#1013` does not touch `bkit-debug.md` Failure Path. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or external user input. `bkit steps finish` narrows accepted CLI flags on test steps by rejecting `--verdict`, `--scope`, and `--failures` overrides in favour of validated `status.jsonl` `test-run` rows, and `loopProgress` runs `git diff --quiet` via `runGit` argv arrays (`docs/security.md` § Input validation).

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and `package.json` and `pnpm-lock.yaml` are in sync (no new dependencies added).
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` and toolchain versions checked (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`); dev-dependency updates exist (`@vitest/coverage-v8` and `vitest` `5.1.0` → `5.1.1`, `lint-staged` `17.6.0` → `17.6.2`, `oxlint-tsgolint` `7.0.2006` → `7.0.2008`, `oxlint` `1.92.0` → `1.95.0`, `prettier` `3.9.10` → `3.10.1`, `@types/node` `24.19.2` → `26.6.6`, `vite` `6.4.5` → `8.3.8`), none blocking this TypeScript / Markdown change.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all target files in `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/`, and `docs/` is confirmed; all owner design and progress questions from the issue were settled on 2026-11-17 and 2026-12-01 (`1013-debug-test-routing-shares-loops-next`), and remaining assumptions are listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** active `docs/knowledge.jsonl` (including `384-status-hole-detector-derives-expected-set-from-source-md`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, and `plan-test-first-gt-separator-splits-as-junit-suite-path`), `docs/decisions.jsonl` (including `1013-debug-test-routing-shares-loops-next` and `1013-fix-round-progress-is-any-earlier-failure-gone`), `docs/failures.jsonl`, and `docs/deferrals.jsonl` rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's test strategy matches `docs/testing.md`. Each source is recorded in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None open. `docs/plans/202612/1000-build-one-engine-plan.md` ([#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000)) is built and on `dev`.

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
| Security | `docs/security.md` | yes — CLI flag validation (`--verdict` refusal) and `runGit` argv safety | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection; current `steps.ts` `finish` flag and row checks | covered | Task 1 rejects supplied test-step overrides, including `--field=scope=...`, independently of the general verdict allow-list and shared parser. |
| Testing | `docs/testing.md` | yes — `Unit` vs `Integration` tier selection and test-inventory rows | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Which tier does a behaviour need?, § Key test files | partial | Task 1 covers malformed/non-result rows and supplied scope overrides in `steps.test.ts`; update inventory descriptions for `steps.test.ts`, `gate-rerun.integration.test.ts`, `counters.test.ts`, `workflow-shape.test.ts`, and `debug-ci-evidence.integration.test.ts` in Task 4. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` checkout records and append-only ledger write rules | `docs/data-schema.md` § Checkout records; `.bkit/jsonl.md` § Write Idiom | covered | None — no new `status.jsonl` row type or field is introduced. |
| Workflows & CLI catalogs | `.bkit/workflows.md` | yes — `/bkit-build` test-step finishes, `§ Ask points` `Progress report`, `/bkit-debug` Step 3 test-step finish, and `.bkit/cli.md` | `.bkit/core/.bkit/workflows.md` § Status, § Ask points, § `/bkit-build`, § `/bkit-debug`; `.bkit/core/.bkit/cli.md` | partial | Update `.bkit/core/.bkit/workflows.md` and regenerate `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`) in Task 4. |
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
| Remove `--verdict`, `--scope`, and `--failures` from build and debug test-step finishes and ``Decide `TEST_VERDICT` `` from build, and sync instruction/ceiling gates | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json` | `git grep -n -e 'TEST_VERDICT' -e 'steps finish.*--verdict' -e 'counters progress' -- .bkit/core/workflows/ .bkit/instructions.md` | Steps 8, 10, and 12 in `bkit-build.md`; Step 3 sub-step 2 in `bkit-debug.md`; `.bkit/instructions.md`; `scripts/gate/bkit-text-ceiling.json` | EXTEND | Update `bkit-build.md` Steps 8, 10 (holding `gateVerdict` as `GATE_VERDICT` from `loops next`), and 12 and `bkit-debug.md` Step 3 sub-step 2 in place, hand-edit the zero-carrier and single-carrier clauses and stale local lines in `.bkit/instructions.md` before `pnpm instructions:sync`, and stage the counted workflow changes, run `pnpm bkit:text:ceiling lower`, stage the generated record, and run `pnpm bkit:text:ceiling check`. |
| Update workflow/CLI/testing documentation, capability diagrams, render snapshots, compiled `dist/`, and host mirrors | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` | `git grep -n -e 'debug-run-tests' -e 'build-run-tests' -e 'loopProgress' -- .bkit/core/.bkit/ docs/testing.md` | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`), `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` (`bkit-graphify.sh`), and `render/trackers.test.ts` | EXTEND | Update `.bkit/core/.bkit/workflows.md` (followed by `pnpm instructions:sync`) and `docs/testing.md`, run `pnpm cli:sync` for `.bkit/core/.bkit/cli.md`, rebuild `dist/`, update `.none.txt` render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` from the working tree, and run `node dist/cli.js upgrade`. |

## Architecture & Component Changes

Edits apply only to canonical sources under `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and project-owned `docs/testing.md`. Generated `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, compiled `dist/`, and installed host mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are refreshed in Task 4.

**Ledger rows:** `1013-debug-test-routing-shares-loops-next`, `1013-fix-round-progress-is-any-earlier-failure-gone`, `1013-steps-finish-reads-test-run-verdict-scope-failures`, `1013-loop-progress-compares-previous-round-failed-tests`, `1013-test-quality-hardening-post-1013`

### Database Migrations

None — bkit has no database, and `status.jsonl` remains backward-compatible with zero file-rewrite migrations.

### Engine Test-Step Finish & Set-Based Fix-Loop Progress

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
  - Replace `first` (`comparable[0]`, round 1) with `prev` = `comparable.at(-2)`: the immediately preceding round with the last round's scope and gate state. Keep the `comparable` filter, and drop the three-round condition on `prev`.
  - Compute `codeChanged` as `changed(prev, last)` rather than `changed(first, last)`, and delete the `latestUnchanged` second check, which this comparison replaces. Keep the `changed` helper as it is: a raw `SOURCE_PATHS` diff would drop the plan-only rule of `#1216`.
  - Leave `loopTrend` unchanged, because `challenge.ts` calls it too, and leave `loopTier` unchanged, because it follows the new `trend` (`#1192`).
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

### Workflows, Shared Instructions & Audit Tests

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- **Step 8 (`build-group-gate`, which `Gate rerun` enters at sub-step 8) and Step 10 (`build-holistic-gate`, which `Gate rerun` enters at sub-step 5):** drop `verdict as GATE_VERDICT, scope as TEST_SCOPE` from the `tests run` hold lines (keeping `artifact` as `GATE_ARTIFACT`), drop `--verdict={GATE_VERDICT} --scope="{TEST_SCOPE}"` from `steps finish --step=build-group-gate` and `steps finish --step=build-holistic-gate`, and hold `gateVerdict` as `GATE_VERDICT` on Steps 8 and 10's `bkit loops next` calls so `Decision Pause` step 2 (`:172`, ``**If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL``) still runs `bkit tests base` on red gates.
- **Step 12 (`build-run-tests`):** delete ``Hold `scope` as `TEST_SCOPE` and `failures` as `TEST_FAILURES`.``, replace the ``Decide `TEST_VERDICT`:`` block with exit routing only (`0` or `1` → sub-step 3; other errors → `Failure Path`, with confirmed lock waits handled by the existing header rule), delete `{FAILURES_FLAG}`, and drop `--verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}"` from `steps finish --step=build-run-tests` (keeping Gate 8 and Gate 12 checklist items intact). Steps 8 and 10 retain the same result-versus-command-error distinction; a recorded row alone does not authorize finishing after exit `3`, `4`, or `5`.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** the file exists.
- **Step 3 — Run Tests (`:437-498`), sub-step 2:** drop `--verdict={TEST_VERDICT}`, `{FAILURES_FLAG}`, and `--scope="{TEST_SCOPE}"` from `bkit steps finish --step=debug-run-tests`, and delete the `{FAILURES_FLAG}` definition sentence.
- Leave the rest of `bkit-debug.md` to `#1005`: Step 3 sub-step 1 (its `scope` / `failures` hold and ``Decide `TEST_VERDICT` `` block), sub-steps 3-6, **Loop Question**, `Resume`, `Limits` and `Failure Path`. Sub-step 1 keeps holding `failures` as `TEST_FAILURES` with no reader until `#1005` deletes that line.

#### [MODIFY] `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** both files exist.
- Hand-edit `.bkit/instructions.md` to remove the zero-carrier clause `workflow-failures-flag` and the single-carrier clauses `workflow-test-scope-decide` and `workflow-test-verdict-fail` (only `bkit-debug` Step 3 sub-step 1 still carries them, below `SHARED_MIN.workflow = 2`, until `#1005` rewrites that sub-step), moving `bkit-debug`'s lines of those two clauses to `## Local Instructions` so `bkit-debug.md` itself stays unchanged. Delete removed `bkit-build` / `bkit-debug` lines from `## Local Instructions`, verify with `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, and run `pnpm instructions:sync`.
- Stage the intended counted workflow edits after instruction sync, run `pnpm bkit:text:ceiling lower`, stage the generated `scripts/gate/bkit-text-ceiling.json` together with those edits, and run `pnpm bkit:text:ceiling check`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`, `.bkit/core/engine/commands/workflow/counters.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`

- **Existence Check:** all five test files exist (alongside `decisions.test.ts`, `verdict-vocabulary.test.ts`, `status-holes.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, and `agent-text-ceiling.test.ts` verified or updated as needed).
- Update `workflowRowFields()` (using `TEST_RUN_STEPS`) and test-completion suites in `steps.test.ts` (`:797-955`, `:1606-1631`, `:4294-4347`) and `gate-rerun.integration.test.ts` (`:112-190`); update `loopProgress` / `trendLine` tests (including gated `verify` / `holistic` `PASS`↔`FAIL` cases) in `counters.test.ts`; update workflow markdown invariants in `workflow-shape.test.ts` (`:505-549`, `:2810-2834`); and update `debug-ci-evidence.integration.test.ts` (`:441` included) to finish test rounds without `--verdict` / `--scope`.

### Catalogs, Documentation & Generated Mirrors

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

- **Existence Check:** all five files exist.
- Update `.bkit/core/.bkit/workflows.md` (`§ Status`, `§ Ask points` `Progress report` table, and `/bkit-build` Steps 8/10/12), then re-run `pnpm instructions:sync` so `.bkit/instructions.md` `## Authoring Rules` stays synced.
- Run `pnpm cli:sync` for `.bkit/core/.bkit/cli.md` verb summaries and flags (`steps finish`), update `docs/testing.md` inventory rows, rebuild `dist/`, update `.none.txt` render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` from the working tree via `bkit-graphify.sh build && register` (re-running after any `bkit:generate` index refresh), and run `node dist/cli.js upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Orchestrator-passed `--verdict`, `--scope`, `--failures`, and ``Decide `TEST_VERDICT` `` blocks on test steps in `.bkit/core/workflows/bkit-build.md` (Steps 8, 10, 12) and `.bkit/core/workflows/bkit-debug.md` (Step 3) | Automatic `test-run` row derivation and `--verdict` / `--scope` / `--field=scope=...` / `--failures` refusal in `.bkit/core/engine/commands/workflow/steps.ts` (`stepsCommand.verbs.finish`) | DELETE | Reads `verdict`, `scope`, and `failures` directly from the authoritative `test-run` row of the same step and attempt, eliminating model-supplied test verdicts. |
| Round-1 failure-count comparison in `loopProgress()` (`.bkit/core/engine/commands/workflow/counters.ts`) | Previous-round `failedTests` set comparison (with gated `PASS`↔`FAIL` handling and previous-round count fallback) in `.bkit/core/engine/commands/workflow/counters.ts` | DELETE | Prevents "A fixed, B exposed", compile-recovery, and cleared-gate rounds from misclassifying progress as `stuck` or `worse`. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Updated `1013-steps-finish-reads-test-run-verdict-scope-failures` and `1013-loop-progress-compares-previous-round-failed-tests` (referencing `1013-fix-round-progress-is-any-earlier-failure-gone`) alongside `1013-debug-test-routing-shares-loops-next`. |
| `docs/deferrals.jsonl` | Recorded `1013-test-quality-hardening-post-1013` (`reason: "scope-declared"`). |
| `.bkit/core/.bkit/workflows.md` | Update `§ Status`, `§ Ask points` (`Progress report` table), and `/bkit-build` Steps 8/10/12 for engine-read test verdicts and previous-round failing-test set progress (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Run `pnpm cli:sync` to sync `steps finish` verb summaries and flags (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/instructions.md` | Hand-remove the zero-carrier clause `workflow-failures-flag`, remove the single-carrier clauses `workflow-test-scope-decide` and `workflow-test-verdict-fail` (moving `bkit-debug`'s lines to Local Instructions), and delete removed local lines, then run `pnpm instructions:sync` (and re-run after editing `.bkit/core/.bkit/workflows.md`). |
| `scripts/gate/bkit-text-ceiling.json` | Stage the intended counted workflow edits after instruction sync, run `pnpm bkit:text:ceiling lower`, stage the generated `scripts/gate/bkit-text-ceiling.json` together with those edits, and run `pnpm bkit:text:ceiling check`. |
| `docs/testing.md` | Update test-inventory descriptions for `steps.test.ts`, `gate-rerun.integration.test.ts`, `counters.test.ts`, `workflow-shape.test.ts`, and `debug-ci-evidence.integration.test.ts`. |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol counts and capability diagrams from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (re-running after any unstaged `bkit:generate` index refresh). |

## Rollback Strategy

Code-only — `git revert` sufficient. Neither `bkit steps finish` nor `bkit loops next` introduces a new `status.jsonl` row type or schema migration, so runs started before or after the change leave standard `status.jsonl` rows that require no file cleanup on revert.

## Agent Execution Runbook

**Integration shape (advice only):** one PR for all four tasks is fine, and packing all four tasks into one group ensures `steps.ts`, `counters.ts`, `bkit-build.md`, `bkit-debug.md`, and the catalog/mirror sync land together before the group gate runs.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); existing assertions outside the new `TEST FIRST` blocks are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Derive test-step verdicts from `test-run` rows and judge progress by prior-round failing test sets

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

- [ ] **TASK 2:** Switch `loopProgress` in `counters.ts` to previous-round failing-test set comparison
  - **READ:** `docs/plans/202612/1000-build-one-engine-plan.md`: how `bkit loops next` reads `loopProgress`'s `trend`, `trendLine`, and `recommend`
  - **READ:** `docs/architecture.md`: workflow command and `status.jsonl` query boundaries
  - **READ:** `docs/security.md`: § Input validation and `runGit` argv safety
  - **READ:** `docs/testing.md`: unit test conventions for `counters.test.ts`
  - **READ:** `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions counts --loop` caller expectations on `loopProgress` (`trend`, `trendLine`, `recommend`)
  - **UPDATE:** `loopProgress` in `.bkit/core/engine/commands/workflow/counters.ts`: select the immediately preceding comparable round (`prev`) instead of the first one, compute `codeChanged` with the existing `changed(prev, last)` helper so a plan-only verify or holistic fix still counts (`#1216`), leave `loopTrend` and `loopTier` unchanged, compare active-run `test-run` `failedTests` sets (`closing` when >= 1 prior failure passes with source changes or when an unnamed test-step failure compiles into named test cases; `stuck` on unchanged sets or zero source diff; `worse` on strict supersets or test-to-unnamed regressions; `unknown` when truncated `failedTests` hide whether a test passed), fall back to `loopTrend([prev, last], codeChanged)` when neither round carries `failedTests`, and update `trendLine` to cite the previous round
  - **UPDATE:** `.bkit/core/engine/commands/workflow/counters.test.ts`: add unit tests for previous-round failing-test set progress ("A fixed, B exposed", multi-round chains, compile-to-tests recovery, test-to-compile regression, truncated sets, and zero-diff passes) and update existing `trendLine` assertions for previous-round wording
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `loopProgress` compares failing test sets against the previous comparable round (`"A fixed, B exposed"` and compile recovery return `closing` on code change), the existing plan-only test (`loopProgress reports trend closing when a plan-only fix reduces verify failures`) and the existing fixer `tier` tests still pass, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks A fixed and B exposed as closing when at least one prior failing test now passes and code changed` fails on `loopProgress` returning `worse` or `stuck` when `failures` rises from 1 to 2 after round 1's failing test passes
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress compares against the immediately preceding comparable round rather than round 1` fails on round 3 (`["B"]` after round 1 `["A", "B"]` and round 2 `["B"]`) returning `closing` by comparing against round 1 instead of `stuck` against round 2
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks unnamed-to-named compile recovery as closing on code change, named-to-unnamed regressions as worse, and truncated sets as unknown` fails on `loopProgress` treating compile-to-3-failures as `worse`, treating named-test-to-compile failure as `closing`, or claiming `closing` on a `failedTestsTruncated` set
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `loopProgress marks unchanged failing sets and zero-diff passes as stuck and superset failing sets as worse` fails on `loopProgress` returning `closing` without source changes or misclassifying unchanged vs superset `failedTests`
    - `.bkit/core/engine/commands/workflow/counters.test.ts` `counters progress keeps the normal fixer when a prior failing test now passes and raises it when none does` fails on `tier: "raised"` after a round that fixes test A and exposes tests B and C, because the count rose from 1 to 2

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Update `bkit-build.md` and `bkit-debug.md` to use engine-derived test verdicts, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow and integration tests
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only
  - **READ:** `docs/testing.md`: unit and integration test rules for `workflow-shape.test.ts` and `debug-ci-evidence.integration.test.ts`
  - **READ:** `testsCommand.verbs.run` in `.bkit/core/engine/commands/workflow/tests.ts`: result exits `0` / `1`, command-error exits `3` / `4` / `5`, and confirmed-lock-wait exit `81`
  - **READ:** `.bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts`: `EXEMPT_COMPUTED` rules for `TEST_VERDICT` and `GATE_VERDICT`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: drop `--verdict={GATE_VERDICT} --scope="{TEST_SCOPE}"` (and unused `GATE_VERDICT` / `TEST_SCOPE` holds on `tests run`) from Steps 8 (`build-group-gate`) and 10 (`build-holistic-gate`), and delete `Hold scope as TEST_SCOPE and failures as TEST_FAILURES.`, `Decide TEST_VERDICT:`, `{FAILURES_FLAG}`, and `--verdict={TEST_VERDICT} {FAILURES_FLAG} --scope="{TEST_SCOPE}"` from Step 12 (`build-run-tests`), preserving exit-only routing so only `tests run` exits `0` or `1` advance to completion, the header handles confirmed lock waits, and command errors enter `Failure Path`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: drop `--verdict={TEST_VERDICT}`, `{FAILURES_FLAG}`, and `--scope="{TEST_SCOPE}"` from Step 3 sub-step 2's `steps finish` call, delete the `{FAILURES_FLAG}` definition sentence, and leave the rest of the file unchanged
  - **UPDATE:** `.bkit/instructions.md`: remove the `workflow-failures-flag` clause, remove the single-carrier `workflow-test-scope-decide` and `workflow-test-verdict-fail` clauses (moving `bkit-debug`'s lines to `## Local Instructions`), and run `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: Stage the intended counted workflow edits after instruction sync, run `pnpm bkit:text:ceiling lower`, stage the generated `scripts/gate/bkit-text-ceiling.json` together with those edits, and run `pnpm bkit:text:ceiling check`.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: update build Step 12 and debug Step 3 sub-step 2 shape assertions and add tests verifying removal of test-step `--verdict` / `--scope` / `--failures` and of build's `Decide TEST_VERDICT`, preservation of build's result-versus-command-error exit routing, a shorter line count in `bkit-build.md`, and a shorter word count in `bkit-debug.md`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: update round helper and add integration tests exercising flagless `steps finish --step=debug-run-tests` on local and CI rounds
  - **DEPENDS ON:** 1
  - **DONE WHEN:** neither `bkit-build.md` nor `bkit-debug.md` passes `--verdict`, `--scope`, or `--failures` on test steps, `bkit-build.md` contains no ``Decide `TEST_VERDICT` ``, build's test blocks finish only after `tests run` exits `0` or `1` (confirmed lock waits retain the header retry; command errors enter `Failure Path`), `bkit-build.md` has fewer lines and words and `bkit-debug.md` fewer words than before the change, `pnpm instructions:sync` and `pnpm bkit:text:ceiling check` pass, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build.md and bkit-debug.md omit --verdict, --scope, and --failures on test-step finishes and bkit-build.md omits Decide TEST_VERDICT` fails on any `steps finish` call for `build-group-gate`, `build-holistic-gate`, `build-run-tests`, or `debug-run-tests` passing `--verdict`, `--scope`, or `--failures`, or on `bkit-build.md` keeping `Decide TEST_VERDICT`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `build test blocks preserve result and command-error exit routing without deciding a verdict` fails on a workflow-decided `TEST_VERDICT` remaining in `bkit-build.md`, its removal also deleting the route that admits only `tests run` exits `0` / `1` to completion, or changing the header lock-wait retry and command-error `Failure Path` routes
    - `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` `multi-round debug simulation finishes local and CI test rounds without --verdict or --scope` fails on `steps finish --step=debug-run-tests` rejecting local or CI rounds in a real temporary consumer repo

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update `.bkit/core/.bkit/workflows.md` and `docs/testing.md`, regenerate `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, compiled `dist/`, render snapshots, and host mirrors, and verify drift-free install output
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `docs/technology.md`: § Build & Output and § Conventions
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `§ Status`, `§ Ask points` (`Progress report` table), and `/bkit-build` Steps 8/10/12 to document engine-derived test verdicts and previous-round `failedTests` set comparison
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate CLI command and flag reference via `pnpm cli:sync`
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `steps.test.ts`, `counters.test.ts`, `workflow-shape.test.ts`, and `debug-ci-evidence.integration.test.ts`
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
- [ ] **Unit (`steps.test.ts`, `counters.test.ts`, `workflow-shape.test.ts`):** isolated temporary-directory tests cover `test-run` verdict/scope/failures derivation, `--verdict` / `--scope` / `--field=scope=...` / `--failures` refusal, missing `--group` and malformed `test-run` refusal, previous-round `failedTests` set comparison ("A fixed, B exposed", multi-round chains, compile recovery, gated `verify`/`holistic` `PASS`↔`FAIL` and verify-gap reductions, truncated sets).
- [ ] **Integration (`gate-rerun.integration.test.ts`, `debug-ci-evidence.integration.test.ts`):** temporary-checkout simulations exercise flagless `steps finish` across `build-holistic-gate` reruns and CI/local `debug-run-tests` rounds without mocks.
- [ ] **Apply local migrations:** Not applicable — bkit has no database or file-rewrite upgrade migrations.
- [ ] **Run all tests:** `pnpm test:coverage:unit`, `pnpm bkit:test:bats`, and `pnpm test:integration` pass.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1:** After `pnpm build`, set `BKIT_CLI="$(git rev-parse --show-toplevel)/dist/cli.js"` in the producer, create a scratch git repository under `tmp/` with two commits modifying a source file (`src/app.ts`), seed `status.jsonl` with a `workflow-started` row (`workflow: "debug"`), round 1 (`test-run` + `step-done` on `debug-run-tests` at commit 1 failing `a.test.ts > test A`), a completed `debug-failure-remediate` `step-done` row, and round 2 (`test-run` + `step-done` on `debug-run-tests` at commit 2 passing `test A` while failing `b.test.ts > test B` and `b.test.ts > test C`), then from the scratch checkout run `node "$BKIT_CLI" counters progress --file=<status.jsonl> --workflow=debug --check=debug-run-tests --fix=debug-failure-remediate --json` and confirm it reports `trend: "closing"`, `counts: "1 → 2"`, and a `trendLine` that names the previous round.
- [ ] **Step 2:** In the same scratch directory, run `node "$BKIT_CLI" steps finish --file=<status.jsonl> --workflow=build --step=build-run-tests --attempt=1 --verdict=PASS --commit=none` (and again with `--field=scope=unit` in place of `--verdict=PASS`) and confirm both exit `2` refusing CLI overrides on test steps, then omit those flags, seed a `build-run-tests` `test-run` row (`attempt: 1`, `verdict: "PASS"`, `failures: 0`, `scope: "pnpm bkit:gate:static-unit"`), re-run `steps finish`, and confirm the written `step-done` row carries `verdict: "PASS"`, `failures: 0`, and `scope: "pnpm bkit:gate:static-unit"`.
