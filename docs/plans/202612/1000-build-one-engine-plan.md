<!-- bkit:anchor
baseSha: 8de1c7fac9c0440db790f0191e64cebd30daf2aa
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.3.0
-->

Verdict: PASS
<!-- verdict:end -->

# Build: one engine command decides each fix-loop round Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context

**[Q75 amendment](https://github.com/cbartens/bkit/issues/1000#issuecomment-7972061942) — review pending.** This replaces Q70’s test-only scope. At `c3d8ba93d`, Group 3 verified its tasks but exhausted 2/2 rounds with zero grants. The gate reported 57 failures across 30 distinct cases in four files, zero also failing on the base. Keep Decision 4’s Stop, handover and `manual-finish-1.md`. This proposal authorizes no implementation, replay, gate, allowance or test change. Existing verdicts and confirmations describe earlier work.

**Order for clearing the Group 3 stop**

1. Review this plan. Separately obtain owner approval for **Unstick by hand** before Step 8 re-entry. Bound that approval to the blocking subset of Task 15 below, its failing examples, required synchronized outputs and targeted verification. This does not start Group 4.
2. Preserve the raw Group 3 gate log and map its 30 distinct failures to Task 15’s four audit files. First restore the missing Limits grant and Step 4 reset. For each remaining failure, distinguish a genuine defect from an obsolete audit. Repair only the routing, comparison, repeat-input or trend behavior needed to clear these cases, with a failing example before each engine edit. Update only obsolete assertions among the 30 while retaining every name, permission and behavior. Leave independent improvements to Group 4. Stop for review if a locked case, wider scope or a weaker check would be needed.
3. Under that separate approval, verify the four affected files and any changed router cases. Save before/after evidence and outstanding checks in a new manual report, `docs/plans/202612/logs/1000-build-one-engine/manual-finish-2.md`. Before each fix, record in that report the failing output of each Task 15 `TEST FIRST` test the repair turns green, and commit the report before the fix. Preserve `manual-finish-1.md`, all prior reds, Decision 4 and the handover. The manual repair itself grants no exception, and makes no manual status changes, task or gate ticks, allowance or gate replay. A targeted pass cannot clear the gate.
4. Return to the recorded Step 8 pause. Only a separate direct owner decision there can authorize the engine’s gate-first retry. Keep 2/2 and zero grants until the engine records an authorized decision. If the gate remains red, follow its actual route within the existing limits. Never enter Group 4 on a failed gate.
5. After the gate passes and the engine opens Group 4, reconcile the manual diff against Task 15. Run its normal test-first checks, including the separate verify and holistic replay, then Task 16’s complete validation. Preserve all four resume cases, no-strategy output and the debug boundary. Keep passing controls unchanged and never undo work to manufacture a red. Task 15's `TEST EXCEPTION` covers the seven `TEST FIRST` tests the manual repair turns green before Group 4 starts. A planned test with no proven red does not stop the build mid-run: it becomes one owner question at the end of the build. The exception means that question is not asked for these seven tests, because `manual-finish-2.md` records each one's failing output before its fix.

**Plan caps (`bkit.workflows.plan.tasks`):** 5 tasks and 25 `TEST FIRST` tests per group; 10 tests across 3 test files per task. The amended plan has four groups and 17 tasks.

**Word budget.** Keep `scripts/gate/bkit-text-ceiling.json` unchanged at 57,422 workflow words, down 1,090 from 58,512. Preserve its reason and all other limits. Measure before and after on staged canonical sources with `pnpm bkit:text:ceiling check`. Stop for owner direction if the check or mandatory lowering would require a ceiling edit. Real word growth goes to the owner, who raises the ceiling with `pnpm bkit:text:ceiling update`. Historical figures and edit directions below confer no authority.

**Workstream dependencies.** No parent design. Group 4 depends on the unresolved Group 3 gate.

**Reconciliation against live `dev` (`13c03b95f` / `8de1c7fac`), `#907` compatibility (`Q1=A`), and downstream `#1013`:**

- **Exhausted limits (`#1180`):** Live `bkit-build.md` deleted `LIMIT_ASK` and routes every exhausted `verify`, `holistic`, and `tests` limit to **Decision Pause** (where `bkit decisions apply --by=headless --point=...` takes `Decide` or `Stop` → step 7 handover when `ask` is `false` or headless). `bkit loops next` follows this contract: exhausted limits always return `next: pause` (never an unattended `Failure Path` or `maxExceeded` flag), while `next: failure` handles unexpected or unrecognized check verdicts.
- **Decision routing, step numbers, and resume contracts (`#1001`, `#1155`, `#1216`, `#1230`, `#1231`):**
  - `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts` already carries `workflow: "build" | "debug"`, all five loops (`verify`, `holistic`, `tests`, `fix`, `soak`), and `buildLoops()`. Moving pure loop metadata into a zero-command-import leaf `.bkit/core/engine/commands/workflow/loop-defs.ts` preserves all five loops and keeps build-only routing fields optional so debug loops stay untouched; `bkit loops next --workflow=build` rejects `fix` and `soak` with exit 2.
  - `SOURCE_PATHS`, `checkoutOf`, `resolveGroupStartSha`, `runPlanPath`, `decisionHeader`, and `gateRerunAtCounts` live in `open-decision.ts` (`decisions route` and `status resume` continue to own `settledPause` and `loopAutoStopped`). `loops.ts` imports those helpers directly, exports `limitOf` from `counters.ts`, recognizes both post-`Gate rerun` paths matching `summary.ts` (`gateRerunPause`: resumed `decisions route --rerun` `by: "rerun"` rows and in-session `route: "retry"` `gateRerunAtCounts` pauses), uses `resolveGroupStartSha` when deriving `groupBase` for `gateCommand` (`#1230`), counts edits to the run's plan file (`runPlanPath`) alongside `SOURCE_PATHS` on post-fix verify/holistic progress checks (`#1216`), and treats `build-decision` `route: fix` after `build-run-tests` as a Step 14 resume (`#1155`).
  - Moving `build-plan-gaps-remediate-holistic` to Step 9 in `WORKFLOW_STEPS.build` also updates `decisions route` in `decisions.ts` (dropping its hardcoded `subStep = 8` for `build-plan-gaps-remediate-holistic` while keeping `gateRerun` `subStep = 7` / `4`), derives `pauseStep` from `WORKFLOW_STEPS.build` so parallel step-number work stays aligned, and removes dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides from **Decision Pause** step 6.
  - All nine repeated `- **If** exit 81 → end turn, re-run this block.` lines in `bkit-build.md` (Steps 7, 8, 9, 10, 12, 15, and 16, including `#1225`'s four `tests red` / `tests green` sites) are deleted so header `**Commands:**` (`:36`) is the single home in `bkit-build.md`, while `.bkit/core/.bkit/workflows.md` keeps the machine 1-minute load-limit explanation without repeating the workflow re-run prose.
- **Landing-order compatibility (`Q1=A`) on current dev:** `repeatTests` in `ledgers/status.ts` replaces the retired `repeatStrategy` helper. Use the existing no-strategy workflow and helper directly; add no `status route --require=strategy` reads or strategy fields. Continue to tolerate historical strategy properties in stored rows. Downstream `#1013` owns debug routing.
- **Authoring discipline:** All edits to `.bkit/core/workflows/bkit-build.md` and `.bkit/core/.bkit/workflows.md` enforce `.bkit/core/.bkit/authoring.md` (§ Which Sections Apply): plain, complete sentences without telegraphic fragments, one instruction per bullet (no `;` chaining), conditions on their own lines (no conditions, routes, or second instructions inside `()`), single-home rules routed through `.bkit/instructions.md` § Clauses where shared by 2+ shipped files, and zero unnecessary prose or duplicated templates.

**Related Issues:**

- #753 — Area: Development coordination (open) — https://github.com/cbartens/bkit/issues/753
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (open) — https://github.com/cbartens/bkit/issues/907
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #964 — Review: tech debt findings and consolidation work (open) — https://github.com/cbartens/bkit/issues/964
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1001 — Build: the engine routes the Decision Pause answer (closed) — https://github.com/cbartens/bkit/issues/1001
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #1067 — Engine writes the fix strategy and checks that code steps changed code (open) — https://github.com/cbartens/bkit/issues/1067
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080
- #1155 — Ask owner before changing CI and sensitive project files (closed) — https://github.com/cbartens/bkit/issues/1155
- #1180 — One decision order for all agents, Project Goals break ties (closed) — https://github.com/cbartens/bkit/issues/1180
- #1216 — Count plan-only verify/holistic fixes as progress and fold verify task ticking into steps finish (closed) — https://github.com/cbartens/bkit/issues/1216
- #1225 — Enforce machine 1-minute load limit in bkit test commands and pre-push (closed) — https://github.com/cbartens/bkit/issues/1225

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

A check of the v6.2 close-out (2026-11-17) counted the `**If**` / `**Else if**` / `**Else**` lines in `bkit-build.md`: 278 at v6.1.1, 321 at the review commit `716f8f762`, 342 on `dev` at `138a8e9e1`. Commit `f5aa56aad` alone added 13. Each of those 13 reads a value the engine (the `bkit` command line tool the workflow calls) had already worked out, and decides on it a second time in prose.

The build has three fix loops (a fix loop: run a check, and when it fails, have an agent fix the code and run the check again): the task-group loop (Step 8), the whole-feature loop (Step 10) and the test loop (Steps 9 and 12). The engine already describes all three in one table, `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`. The workflow file still writes each loop out by hand. Step 10 grew from 16 to 27 condition lines and is now a third hand-written copy of the same loop (finding G4 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)).

### Success Criteria

#### Q75 repair criteria

- Limits explicitly names `bkit decisions route` as the sole allowance grant. Step 4 clears `PAUSE_LOOP` before plan review, so numbering starts at Q1 without loop count flags. Preserve the existing Limits assertion verbatim.
- A completed matching repair outranks an older gate rerun. Its progress and error rules below apply to both loops and both answer paths. A later check starts a new round.
- Only `tests` pauses early on a `stuck` or `worse` trend. Keep the frozen maxima, grant accounting, exhausted pauses, fixability and gate rules. Steps 9 and 13 receive the exact nonempty `Repeat tests:` line once, including after resume.
- Keep both locked contracts below. Verify every failure in the four audit files against actual behavior before updating obsolete expectations. Preserve permissions and gate eligibility in both remediation branches.

- Unit tests cover every `next` value for each of the three loops, including a resume at each sub-step.
- The four added resume cases each have their own test, using real local Git and persisted decision/status files at the boundary:
  - `decisions route` recovers a `From: verify|holistic` pause with an unresolvable verification commit and no `Fix now` / `Try again` answer, with or without a folded `Source changed` header; it prints `recovery: true` and writes neither an allowance row nor a task tick (`1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-1316-60e22347`, Task 3).
  - `status resume` prints `gateRerun: false` and `rerunFrom: null` whenever `verificationRecovery` is non-null and preserves today's values otherwise (`1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-status-ts-977-461d23d3`, Task 2).
  - An interruption between `decisions route --rerun` and `steps finish`, with only the `rerun` answer since the last `decision-counts` row and no naming `build-decision` row, resumes directly into the gate re-run. `status resume` prints `gateRerun: true` using pre-answer state from `gateRerunAtCounts`, and Gate rerun step 1 describes this path without claiming the pause stays `OPEN` (`1001-build-engine-routes-challenge-low-bkit-core-workflows-bkit-build-md-75-347c4673`, Tasks 2 and 4).
  - `supersededPause` supersedes a holistic pause only for a higher `Holistic attempt`, and a pause without an attempt header survives verification rows in its creation second so `openDecision` finds it on resume (`1001-build-engine-routes-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-898-7baf98a1`, Task 3).
- No step in `bkit-build.md` reads back or re-decides a value `loops next` printed.
- Steps 8, 9 and 10 each have fewer condition lines than at `138a8e9e1` (26, 19 and 27).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Process Sketch

- **WHEN** Step 8 (`verify`), Step 10 (`holistic`), or Step 12 (`tests`) finishes its check and gate rows and runs `bkit loops next --loop=verify|holistic|tests [--group=N]` **→ THEN** the engine reads `status.jsonl`, the committed artifact header, and the loop's frozen allowance, prints `next` (`continue`, `fix`, `pause`, or `failure`) alongside `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatLine`, `gateCommand`, and pause fields, and the workflow follows `next` without re-checking verdicts, counts, or limits in prose.
- **WHEN** `bkit loops next` returns `next: fix` on `verify` or `holistic` **→ THEN** both loops enter Step 9 (`Plan Gaps Remediate`), pass the engine-printed nonempty `repeatLine` and `scope`, adding the labelled `gateCommand` only for a failed gate (keeping `--who="{HELPER_WHO}"` under configured fallback) to `@bkit-build-plan-gaps-remediate` (or restore loosened tests first when `loosened` != `none`), finish the fix row, and call `bkit loops next` again to route either `continue` (Step 8 for `verify` or Step 7 for `holistic`) or `pause` when explicit `Fixed: 0` is recorded or neither source files nor the run's plan file changed.
- **WHEN** `bkit loops next` returns `next: pause` on any of the three loops (including any exhausted allowance, regardless of `ask` or headless mode) **→ THEN** it prints `pauseQuestion` (`VERIFY_GAPS` or `TESTS_LOOP`), `pauseStep` (derived from `WORKFLOW_STEPS.build`), `pausePoint`, `pauseLoop` (cleared when `null`), `pauseMax`, and `pauseAttempt`, and **Decision Pause** uses those printed values directly.
- **IF** a build run stops mid-loop and resumes at Step 8, Step 9 (`verify` or `holistic` `retry`), Step 10 (including an open holistic `gateRerun` pause or a completed `Gate rerun` gate row), Step 12, Step 13, or Step 14 (including after `build-failure-diagnose` or after a sensitive-file `route: fix` decision on `build-run-tests`) **→ THEN** `status resume`, `openDecision`, `decisions route`, and `bkit loops next` restore `attempt`, `gateVerdict` (`SKIPPED` when no gate row ran for that attempt), `loosened`, `repeatLine`, and `gateCommand` from persisted state without workflow file-existence probes, dead `Gate rerun` verdict overrides, or duplicate `counters derive` / `status route` read-backs.
- **IF** a `tests run`, `tests red`, `tests green`, or `branches push` block in `bkit-build.md` exits 81 because the tests lock is held or machine 1-minute load exceeds its limit **→ THEN** the single `exit 81 → end turn, re-run block` rule in header `**Commands:**` governs the retry, with no per-step duplicate lines in `bkit-build.md` and no duplicate workflow re-run prose in `.bkit/core/.bkit/workflows.md` (`§ Architectural Patterns` — `**Tests-lock wait**`).

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a two-group plan where Group 1 passes, Group 2 passes verification, and Step 10's holistic check finds one fixable cross-group integration gap while `build-holistic-gate` fails on `src/router.test.ts` (`routes retry round`). After the session disconnects during a `Try again` Decision Pause and resumes, the developer re-runs `/bkit-build`.

**Steps:**

1. Step 10 sub-steps 1-5 run `@bkit-build-plan-verify` (holistic, attempt 1) and `build-holistic-gate` (attempt 1, `FAIL`), then sub-step 6 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System prints `next: fix`, `attempt: 1`, `gateVerdict: FAIL`, `scope: "fixable only"`, `repeatLine: ""` (first failure of `routes retry round`), and `gateCommand: "\"/repo/node_modules/.bin/bkit\" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix ..."`, routing straight to Step 9 with `LOOP` = `holistic`.
2. Step 9 invokes `@bkit-build-plan-gaps-remediate` with `Mode: Holistic` and the printed `gateCommand` and `scope`, commits `build-plan-gaps-remediate-holistic` attempt 1 (`Fixed: 0`, neither source nor plan edited), and runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System detects zero source/plan diff and `Fixed: 0`, and prints `next: pause`, `pauseQuestion: VERIFY_GAPS`, `pauseStep: 10`, `pausePoint: build.holistic`, `pauseLoop: holistic`, `pauseMax: 2`, `pauseAttempt: 1` (completed holistic fix count).
3. The owner answers `Try again` (`decisions route` returns `route: retry`, `step: build-plan-gaps-remediate-holistic`, `number: 9`, `subStep: 1`), the session interrupts after `build-decision` commits, and the next `/bkit-build` resumes → `status resume` places the run at Step 9 (`step: build-plan-gaps-remediate-holistic`), Step 9 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"`, receives `next: fix`, `attempt: 1`, `gateVerdict: FAIL`, `repeatLine: "Repeat tests: routes retry round"`, and `gateCommand` without reading files or calling `status route --step=build-holistic-gate`, fixes the integration bug, and routes `continue` → Step 7 → Step 10 → `next: continue` → Step 11.

**Outcome:** Step 10's duplicate holistic remediation sub-steps (8-11), its two `HOLISTIC_ATTEMPT` resume checks, both `GATE_VERDICT` resume read-backs, Step 8's eight-way prose route, the dead `Gate rerun` verdict overrides in Decision Pause step 6, and all nine per-step `exit 81` lines are gone from `bkit-build.md`; Steps 8, 9, and 10 sit well below their `138a8e9e1` condition counts (`< 26`, `< 19`, and `< 27` occurrences and `< 26`, `< 14`, and `< 24` condition lines); and every check, post-fix, and mid-loop resume state is decided by `bkit loops next`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Last task group passes `build-plan-verify` so Step 8 skips `build-group-gate` (no gate row for attempt `K`) | `bkit loops next --loop=verify --group=N` sees no `build-group-gate` `step-done` row for attempt `K`, emits `gateVerdict: SKIPPED`, an unused executable `gateCommand`, and `next: continue`. |
| Rebased `build-group-start` row whose raw `parentSha` is no longer on `HEAD` | `bkit loops next --loop=verify --group=N` resolves `groupBase` through `resolveGroupStartSha` (matching `status.ts`) before formatting `gateCommand`, so `--changed-since=<sha>` always points at an ancestor of `HEAD`. |
| Post-fix `verify` or `holistic` round edits only the run's plan file (`docs/plans/{YYYYMM}/{FID}-plan.md`) with `Fixed != 0`, vs editing neither source nor plan, vs recording explicit `Fixed: 0` | `bkit loops next` checks `SOURCE_PATHS` first and falls back to the run's plan file (`runPlanPath`); a plan-only edit with `Fixed != 0` (including an absent `Fixed:` header for `#1067` compatibility) returns `next: continue`, whereas neither changing or explicit `Fixed: 0` returns `next: pause` (`pauseStep: 9` for `verify`, `10` for `holistic`, `pauseAttempt` = `attempt` on `verify`, completed holistic fix rounds on `holistic`, `pauseLoop` set when `gateVerdict = FAIL`). |
| Exhausted allowances on `verify`, `holistic`, or `tests` under both `ask: true` and `ask: false` (default) / headless mode | Under `#1180`, every exhausted allowance returns `next: pause` (`pauseLoop: "verify" \| "holistic" \| "tests"`, `pauseQuestion: "VERIFY_GAPS" \| "TESTS_LOOP"`) so **Decision Pause** asks when `ask` is `true` in a session or takes the recommendation via `bkit decisions apply --by=headless` when `ask` is `false` or headless; `bkit loops next` never routes an exhausted limit to `next: failure`. |
| Unrecognized or malformed check verdict on `build-plan-verify`, `build-plan-verify-holistic`, or `build-run-tests` | `bkit loops next` returns `next: failure` (preserving the workflow's `**Else** → **Failure Path**` branch on unexpected check verdicts across all three loops). |
| Resume into Step 9 (`verify` or `holistic`) after `build-decision` `route: retry` when the paused attempt wrote no gate row vs a red gate row | `bkit loops next` inspects active-run rows chronologically, detects `build-decision` `route: retry` after the check/fix row, returns `next: fix`, `attempt: K`, `gateVerdict: SKIPPED` (when no gate row exists for attempt `K`) or `PASS` / `FAIL`, and builds `--bkit`-resolved `gateCommand` for each verdict. Step 9 forwards it only on `FAIL`. |
| Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` recorded under attempt `K` after either a resumed `decisions route --rerun` `decision-answer` with `by: "rerun", q: 1` before `build-decision` `route: verify \| holistic` or an in-session `build-decision` `route: retry` whose `gateRerunAtCounts` is `true`) | `bkit loops next` matches `summary.ts` (`gateRerunPause`) across both paths (catching resumed mixed holistic pauses whose gap items settled after `decision-counts` as well as in-session `Try again` reruns), returns `next: continue` when the re-run gate `PASS`es (replacing the dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides in Decision Pause step 6), and routes purely on the red gate against the loop's round allowance when the re-run gate `FAIL`s. |
| Resume into an open holistic red-gate pause (`gateRerun: true`, `rerunFrom: holistic`) | `openDecision` parses `Holistic attempt` from the decision file header into `holisticAttempt`, so `Open decision` step 1 holds `HOLISTIC_ATTEMPT` before jumping to Step 10 sub-step 4 without a Step 10 `counters derive` check. |
| Resume in the `tests` loop after `build-decision` `route: retry` (Step 13), after `build-decision` `route: fix` on `build-run-tests` (Step 14 sensitive-file `Fix now`, `#1155`), or after `build-failure-diagnose` (Step 14) | `bkit loops next --loop=tests` returns `next: fix`, `attempt: K`, `gateVerdict: FAIL`, and `repeatLine` from `build-run-tests` `test-run` rows across all three resume shapes, so neither Step 13 nor Step 14 calls `counters derive` or re-reads `repeatTests`. |
| Step 9 `verify` round where `build-plan-verify` header sets `Loosened != none` | `bkit loops next --loop=verify --group=N` returns `next: fix` with `loosened` set to the header value; Step 9 runs its `@bkit-build-plan-tests` restore sub-step and re-runs Step 8 without invoking `@bkit-build-plan-gaps-remediate`. |
| Holistic `CONCERNS` verdict with `failures: 0` (group-count concern only) and `gateVerdict != FAIL` | `bkit loops next --loop=holistic` treats the round as clean and returns `next: continue` (Step 11), whereas `verify` `CONCERNS` with `K < max` returns `next: fix` and at `K = max` returns `next: pause`. |
| Invalid flags or unreadable state (`--workflow`, `--loop`, debug loop names `fix`/`soak` on `--workflow=build`, missing `--group` on `verify`, unexpected `--group` on `holistic`/`tests`, missing `--outbox` on a red gate, missing/malformed `status.jsonl`, or missing check row) | `bkit loops next` exits 2 (`EXIT.USAGE`) on unknown `--workflow`, unknown or non-build `--loop` (`fix`, `soak`), missing `--group` on `verify`, unexpected `--group` on `holistic` / `tests`, or missing `--outbox` when `gateVerdict = FAIL`; exits 3 (`EXIT_NO_STATUS`) when `status.jsonl` is missing or malformed; and exits 4 (`EXIT_NO_OWN_ROW`) when the active run or required check row is absent. |
| Pre-`#907` and post-`#907` `status.jsonl` compatibility (`Q1=A`) | `bkit loops next` reads `test-run` `failedTests` directly and emits `repeatTests` and `repeatLine` with zero `strategy`, `nextStrategy`, `lastStrategy`, or `finalSpent` fields, tolerating historical `strategy` properties on `step-done` rows. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loop-defs.ts` exports all five `LOOPS` entries (`verify`, `holistic`, `tests`, `fix`, `soak`), `buildLoops`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep` with zero command-module imports so `counters.ts`, `status.ts`, `decisions.ts`, and `loops.ts` stay cycle-free | Unit | `.bkit/core/engine/commands/workflow/loop-defs.test.ts` | 1 |
| `bkit loops next --loop=verify` routes `continue`, `fix`, `pause` (including exhausted limits under both `ask: true` and `ask: false`, and `Fixable: false`), and `failure` (unrecognized check verdict), emitting `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatLine`, and `--bkit`-resolved `gateCommand` using `resolveGroupStartSha` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next --loop=holistic` routes `continue` (including `CONCERNS` with 0 failures), `fix` (including red gate with `Fixable: false`), `pause` (exhausted holistic fix-round limits under both `ask: true` and `ask: false`), and `failure` (unrecognized check verdict) | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next --loop=tests` routes `continue`, `fix`, `pause` (on `stuck` / `worse` trend or used-up limit under both `ask: true` and `ask: false`), and `failure` (unrecognized test verdict) | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next` routes post-fix `verify` and `holistic` rounds to `continue` when source OR the run's plan file changed with `Fixed != 0` (including absent `Fixed:`), and to `pause` (`pauseStep: 9` vs `10`, `pauseAttempt` = completed rounds) when `Fixed = 0` or neither changed | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next` rejects unknown `--workflow`, unknown or debug `--loop` (`fix`, `soak`), missing `--group` on `verify`, unexpected `--group` on `holistic` or `tests`, and missing `--outbox` on a red gate with exit 2, exits 3 / 4 on missing `status.jsonl` or check rows, and throws `CommandError` when post-fix `git diff` fails (`status > 1` or `!found`) | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `COMMANDS` registers `bkit loops next` (with `loop-defs.ts` in `HELPER_SOURCES`) and conforms to all flag, camelCase output, help, and exit-code conventions | Unit | `.bkit/core/engine/commands/conventions.test.ts` | 1 |
| Mid-loop resume on `verify` (at Step 8 after verify or gate, at Step 9 after `build-decision` `route: retry` with or without a gate row, and after `build-plan-gaps-remediate`) restores `attempt`, `gateVerdict` (`SKIPPED` / `PASS` / `FAIL`), `loosened`, `repeatLine`, and `gateCommand` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| Mid-loop resume on `holistic` (after holistic verify before gate, after holistic gate, and at Step 9 after `build-decision` `route: retry` with or without a gate row) restores `attempt`, `gateVerdict`, `repeatLine`, and `gateCommand` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` after either a resumed `decisions route --rerun` `decision-answer` `by: "rerun", q: 1` before `build-decision` `route: verify` or `holistic` — including a mixed holistic pause settled after `decision-counts` — or an in-session `build-decision` `route: retry` whose `gateRerunAtCounts` is `true`) returns `next: continue` on `PASS` and routes purely on round allowance on `FAIL` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| Mid-loop resume on `tests` (after `build-run-tests`, at Step 13 after `build-decision` `route: retry`, at Step 14 after `build-decision` `route: fix` sensitive-file approval, at Step 14 after `build-failure-diagnose`, and after `build-failure-remediate`) restores `attempt`, `gateVerdict: FAIL`, and `repeatLine` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `bkit loops next` emits zero `strategy`, `nextStrategy`, `lastStrategy`, or `finalSpent` keys on both fresh and legacy `status.jsonl` logs | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `resumePoint` places holistic `retry` decisions at Step 9 (`build-plan-gaps-remediate-holistic`, `Plan Gaps Remediate`), preserves passing group-gate Step 7 resume and `openTakeover` redirection, and `runProgress` keeps `build-plan-gaps-remediate-holistic` ungrouped at its post-group position across multi-group plans | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 3 |
| `decisions route` routes holistic `retry` pauses to `{ step: "build-plan-gaps-remediate-holistic", number: 9, subStep: 1 }` while preserving `gateRerun` `subStep: 7` (verify) and `subStep: 4` (holistic) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `openDecision` extracts `holisticAttempt` from `Holistic attempt:` decision headers so holistic `gateRerun` resumes hold `HOLISTIC_ATTEMPT` without a Step 10 `counters derive` check | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| `decisions route recovers missing verification commits without an allowance or tick` covers verify and holistic, with and without folded `Source changed`, and no `Fix now` / `Try again`; real Git and decision/status files prove `recovery: true` and no persisted allowance or plan tick | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `status resume suppresses gate rerun during verification recovery` proves `gateRerun: false` / `rerunFrom: null` for non-null recovery and unchanged routing otherwise against real persisted run state | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `status resume reruns the gate after a lone rerun answer before build-decision finish` proves `gateRerun: true` from `gateRerunAtCounts` pre-answer state after the real route command, with only a rerun answer since counts and no naming build-decision row; Gate rerun step 1 describes this state | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `openDecision preserves same-attempt holistic pauses and same-second headerless pauses` uses real files and timestamps to prove only a higher `Holistic attempt` supersedes, while a headerless pause survives a same-second verification row | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 3 |
| `bkit-build.md` Steps 8, 9, 10, and 12 route via `bkit loops next` (keeping literal `--step=` fences in Step 9, helper-fallback `--who="{HELPER_WHO}"`, sensitive-file `Read:` / `APPROVED_SENSITIVE`, and `NEXT_STEP` headers), and no step in `bkit-build.md` reads back or re-decides a value `loops next` printed | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `bkit-build.md` Steps 8, 9, and 10 each have strictly fewer `**If**` / `**Else if**` / `**Else**` occurrences than at `138a8e9e1` (`< 26`, `< 19`, and `< 27`) and strictly fewer condition-bearing lines (`< 26`, `< 14`, and `< 24`) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `bkit-build.md` Step 10 deletes sub-steps 8-11, both `HOLISTIC_ATTEMPT` resume checks, both `GATE_VERDICT` resume read-backs, and Decision Pause step 6's dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `bkit-build.md` states the `exit 81` end-turn re-run rule once in header `**Commands:**` (repeating it in none of the 9 `tests run` / `tests red` / `tests green` / `branches push` exit lists and never shadowing 81 with `exit >= 2`), and `.bkit/core/.bkit/workflows.md` drops the duplicate workflow re-run prose in `§ Architectural Patterns` (`**Tests-lock wait**`) while keeping the load-limit explanation | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 4 |
| `bkit loops next` builds the exact `--bkit`-resolved `Group gate` and `Holistic gate` `tests run` commands handed to `@bkit-build-plan-gaps-remediate`, which re-runs them on exit 81 | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 4 |
| `bkit-build.md` routes `verify`, `holistic`, and `tests` via `bkit loops next` with zero `counters route` calls and zero unattended `Failure Path` on used-up limits while keeping every ask point (`build.verify`, `build.holistic`, `build.tests`) and build attempt counter (`VERIFY_ATTEMPT`, `HOLISTIC_ATTEMPT`, `TEST_ATTEMPT`) live and verified | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 4 |
| `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 6 |
| `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 7 |
| `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 8 |
| `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 9 |
| `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 17 |
| `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 10 |
| `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists` | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 11 |
| `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 12 |
| `every clause reaches the cut-off of one surface it applies to` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 13 |
| `the removed clauses stay on record, and the cut-off skips them` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 14 |
| `retired strategy clauses stay recorded and synced carriers match instructions.md` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 14 |
| `latest matching repair supersedes a gate rerun in both build loops` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 15 |
| `post-fix progress includes intermediate commits since the preceding step` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 15 |
| `post-fix comparison errors survive an empty diff and Fixed 0` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 15 |
| `only tests pause early on stuck or worse progress` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 15 |
| `repeatLine preserves the Repeat tests prefix and ordered names across resume` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 15 |
| `plan review clears a stale loop before entering Decision Pause` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| `gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| `bkit-build Limits line names decisions route as the allowance grant` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 15 |
| `holistic Step 9 replay accounts for both remediation branches` | Unit | `.bkit/core/engine/checks/status-holes.test.ts` | 15 |
| `decisions check refuses a verify or holistic pause without its attempt line` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 19 |
| Take over loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance from TASK 17 | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 20 |
| Take over decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps from TASK 9 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 21 |
| Take over latest matching repair supersedes a gate rerun in both build loops from TASK 15 | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 22 |
| decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 23 |
| bkit-build.md exit 81 re-run outranks every step route Else | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 24 |
| `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 25 |
| `bkit-build.md exit 81 re-run outranks every step route Else` | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 26 |
| status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 27 |
| bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing | Unit | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` | 28 |
| status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 29 |
| bkit-auto Commands bullet routes no exit 80 to gh MCP fallback | Unit | `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` | 30 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** Fresh owner review required for the four added resume cases. The owner confirmed the prior revision on 2026-12-16.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit loops next` (new CLI noun/verb) and `loop-defs.ts` leaf | Extracts pure five-loop metadata (`FixLoop`, `LOOPS` covering `verify`, `holistic`, `tests`, `fix`, `soak`, `buildLoops`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`) into zero-command-import `.bkit/core/engine/commands/workflow/loop-defs.ts` (re-exported by `loops.ts`) and adds `bkit loops next --file=<status.jsonl> [--workflow=build] --loop=verify\|holistic\|tests [--group=N] [--outbox=<dir>] [--bkit=<path>]` (`use: "workflow"`), printing `next` (`continue\|fix\|pause\|failure`), `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatTests`, `repeatLine`, `gateCommand`, and pause fields (`pauseQuestion`, `pauseLoop`, `pauseStep`, `pausePoint`, `pauseMax`, `pauseAttempt`) with zero strategy fields | `.bkit/core/workflows/bkit-build.md` Steps 8, 9, 10, 12, 13, 14; `counters.ts`, `status.ts`, `decisions.ts`; downstream `#1013` | Additive CLI command with zero ESM import cycles; `CLASSIC_VERBS` has no `"loops"` collision, `pnpm cli:sync` documents it in `.bkit/core/.bkit/cli.md`, `--workflow=build` rejects `fix` and `soak` with exit 2, and `#1013` can add `--workflow=debug` without breaking build callers. |
| `OpenDecision` (`open-decision.ts`, `workflows.ts`) | Adds `holisticAttempt: number \| null` parsed from `Holistic attempt:` in decision file headers (exposed under `openDecision` by `bkit workflows start`) | `bkit-build.md` `Resume` (`Open decision` step 1), `workflows.ts` (`start` output help), `open-decision.test.ts`, and `workflows.test.ts` | Additive property (`null` when the decision header has no `Holistic attempt:` line); eliminates Step 10 sub-step 4's `HOLISTIC_ATTEMPT` resume check on `gateRerun`. |
| `WORKFLOW_STEPS.build`, `runProgress` (`step-table.ts`), and `decisions route` (`decisions.ts`) | Moves `build-plan-gaps-remediate-holistic` from `number: 10, title: "Plan Verify Holistic"` to `number: 9, title: "Plan Gaps Remediate"` (keeping `step: "build-plan-gaps-remediate-holistic"` and `resumeAt: "build-plan-tasks"`), updates `runProgress()` to match `input.step` first and keep `build-plan-gaps-remediate-holistic` ungrouped (`grouped = false`) at its post-group position, and drops `decisions route`'s hardcoded `subStep = 8` for `build-plan-gaps-remediate-holistic` (`number: 9, subStep: 1`) while preserving `gateRerun` `subStep: 7 / 4` | `bkit status resume`, `bkit decisions route`, `runProgress` (`steps.ts`), `status-holes.ts`, `step-table.test.ts`, `decisions.test.ts`, `workflow-shape.test.ts`, and `bkit-build.md` Step 9 | Existing and new `status.jsonl` rows keep the exact step key `build-plan-gaps-remediate-holistic`; holistic `retry` decisions resume cleanly at Step 9 sub-step 1 while multi-group `progressLine` keeps its post-group percentage without a bogus `· Group 1 of N` suffix. |
| `.bkit/core/workflows/bkit-build.md` | Replaces hand-written fix-loop branches in Steps 8, 9, 10, and 12 with `bkit loops next`, merges Step 10's holistic remediation (sub-steps 8-11) into Step 9 (keeping literal `--step=` fences with `--number=9`, helper-fallback `--who="{HELPER_WHO}"`, sensitive-file `Read:`, and two separate `Create:` lines), aligns `**Limits:**` and `Failure Path` with `#1180`, removes Decision Pause step 6's dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides, deletes Step 8's eight-way route, both `GATE_VERDICT` and `HOLISTIC_ATTEMPT` resume read-backs, and all nine per-step `exit 81` lines | Rendered host workflows (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) and markdown-invariant tests (`workflow-shape.test.ts`, `local-gate-audit.test.ts`, `counter-prose-audit.test.ts`, `verdict-vocabulary.test.ts`, `status-holes.test.ts`, `steps.test.ts`, `sensitive-files.test.ts`) | Host mirrors and `.none.txt` render snapshots regenerate via `node dist/cli.js upgrade` and `vitest -u` in Task 5; invariant tests and `.bkit/instructions.md` update in Task 4 alongside `bkit-build.md`. |

**Naming review:**

- Noun `loops` and verb `next` (`bkit loops next --loop=verify|holistic|tests [--group=N] [--outbox=<dir>] [--bkit=<path>]`) match `commands/workflow/loops.ts` (`loop-defs.ts` leaf alongside `loops.ts`, mirroring `plan-blocks.ts` / `plans.ts` and `test-blocks.ts` / `tests.ts`) and the issue contract (`kebab-case` flags, `camelCase` output keys per `conventions.test.ts`).
- Output keys: `next` (`continue|fix|pause|failure`), `attempt`, `gateVerdict` (`PASS|FAIL|SKIPPED`), `loosened`, `scope`, `repeatTests`, `repeatLine`, `gateCommand`, `pauseQuestion`, `pauseLoop`, `pauseStep`, `pausePoint`, `pauseMax`, `pauseAttempt`.

#### Proposed Task 15 work before Group 3 re-entry

Q75 covers planning only. Separate owner approval is required for the exact blocking subset below. Keep the 57,422-word ceiling and its file unchanged. Preserve all recorded tests, names, permissions, limits and coverage. Generate only outputs required by the approved source diff. Stop on unrelated changes.

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-build.md`: name `bkit decisions route` in Limits and clear `PAUSE_LOOP` before Step 4 plan review.
- `.bkit/instructions.md`: synchronize only the corresponding Build entries.
- `.bkit/core/engine/commands/workflow/loops.ts`: only for reproduced blockers, prioritize the latest matching repair, measure from the preceding step, propagate comparison errors, emit `Repeat tests:` and restrict early trend pauses to tests.
- `.bkit/core/engine/commands/workflow/loops.test.ts`: add only the Task 15 failing examples needed before those router fixes.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: retain the Limits assertion, pin the Step 4 reset and reconcile obsolete expectations among the 17 failures for routing, recovery, counts and repeat inputs.
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: reconcile the 10 gate and retry failures while checking both scopes, labels, pass history, all nine exit 81 sites and close recovery.
- `.bkit/core/engine/checks/status-holes.test.ts`: reconcile only the two failures for Step 12 route evidence and calls outside numbered steps.
- `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: verify the common approval read reaches plan execution and both repair branches after a later decision in the one failing case.
- `dist/commands/workflow/loops.js`: compile only the approved router changes if needed.
- `.agents/skills/bkit-build/SKILL.md`: regenerate the Build workflow changes only.
- `.agents/plugins/bkit/skills/bkit-build/SKILL.md`: synchronize the same Build skill.
- `.claude/commands/bkit-build.md`: render the same Build changes for Claude.
- `.cursor/commands/bkit-build.md`: render the same Build changes for Cursor.
- `.opencode/commands/bkit-build.md`: render the same Build changes for OpenCode.
- `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh only the matching Build snapshot.
- `.bkit/version`: refresh the managed hashes of the changed Build command copies on the branch as merged with `dev`. Task 16 merges `dev` again and runs the upgrade migration before its final refresh.

#### Later Group 4 work outside this proposal

Task 15’s separate two-branch replay, remaining caller checks and independent repairs wait for normal Group 4 entry. Task 16 retains documentation, CLI and workflow catalogs, their mirrors and hashes, capability outputs, drift checks and full gates. This list grants no permission for later work.

#### Holistic round 1 fix and Task 19

**Sensitive-file changes:**

- `.bkit/core/workflows/bkit-build.md`: line 906 (commit `d7106f0cf`) reads `- Keep \`LOOP\` unless a \`step\` printed: then holistic for \`build-plan-gaps-remediate-holistic\`, else verify.` Approved by the owner (Q154 A, 26 December 2026).
- `.bkit/instructions.md`: the matching Build entry for that line only. Approved by the owner (Q154 A, 26 December 2026).
- `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`: the re-rendered host copies of that line only. Approved by the owner (Q154 A, 26 December 2026).
- `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the matching snapshot line only. Approved by the owner (Q154 A, 26 December 2026).
- `.bkit/version`: the managed hashes of the re-rendered copies above. Approved by the owner (Q154 A, 26 December 2026).
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the check that pins the line 906 wording. Approved by the owner (Q154 A, 26 December 2026).
- `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: line 1146, the `Verify attempt: 1` / `Holistic attempt: 1` header in the saved pause fixture. Approved by the owner (Q155 B, 26 December 2026).
- `.bkit/core/engine/commands/workflow/decisions.ts` and `.bkit/core/engine/commands/workflow/open-decision.ts`: Task 19's attempt-line rule for `bkit decisions check` only. Approved by the owner (Q155 B, 26 December 2026).
- `.bkit/core/engine/commands/workflow/decisions.test.ts`: Task 19's new test, plus the attempt line added to existing verify or holistic pause fixtures that the new rule refuses, with no assertion changed. Approved by the owner (Q155 B, 26 December 2026).
- `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: only the attempt line added to existing verify or holistic pause fixtures that the new rule refuses, with no assertion changed. Approved by the owner (Q155 B, 26 December 2026).
- `.bkit/core/engine/commands/workflow/status.test.ts` (through the `attemptedPause` helper), `.bkit/core/engine/commands/workflow/tasks.test.ts`, `.bkit/core/engine/commands/workflow/loops.test.ts` and `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`: the same attempt-line-only fixture change, with no assertion changed. Approved by the owner (Q161 A, 26 December 2026).

#### Challenge round 1 fixes (Tasks 23 and 24)

The owner approved these entries exactly as [Q168](https://github.com/cbartens/bkit/issues/1000#issuecomment-8092561708) words them. This approval does not cover a raise of the workflows word limit.

**Sensitive-file changes:**

- `.bkit/core/engine/commands/workflow/decisions.ts` (around line 1813): Task 23's rule only. A repeated `bkit decisions route --rerun` exits 0 and routes on to the gate without writing a second answer. Approved by the owner (Q168 A, 26 December 2026).
- `dist/commands/workflow/decisions.js`: compiled from that change only. Approved by the owner (Q168 A, 26 December 2026).
- `.bkit/core/engine/commands/workflow/status.test.ts`: one new Task 23 test, written red first. Approved by the owner (Q168 A, 26 December 2026).
- `.bkit/core/workflows/bkit-build.md`: Task 24's one sentence on the header `Commands` line only. The exit 81 re-run comes before any step's `Route`, its `Else` included. Approved by the owner (Q168 A, 26 December 2026).
- `.bkit/instructions.md`: the matching Build entry only. Approved by the owner (Q168 A, 26 December 2026).
- `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md` and `.opencode/commands/bkit-build.md`: the re-rendered copies of that sentence only. Approved by the owner (Q168 A, 26 December 2026).
- `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the matching snapshot line only. Approved by the owner (Q168 A, 26 December 2026).
- `.bkit/version`: the managed hashes of those copies. Approved by the owner (Q168 A, 26 December 2026).
- `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: one new Task 24 check that pins the sentence. Approved by the owner (Q168 A, 26 December 2026).

[Q172](https://github.com/cbartens/bkit/issues/1000#issuecomment-8094495288) widens Task 24 to the shared `workflow-commands` clause:

- `.bkit/instructions.md`: Task 24's sentence in the `workflow-commands` clause only. Approved by the owner (Q172 A, 26 December 2026).
- `.bkit/core/workflows/bkit-auto.md`, `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/workflows/bkit-design.md`, `.bkit/core/workflows/bkit-plan.md`, `.bkit/core/workflows/bkit-ship.md`: the synced clause sentence only. Approved by the owner (Q172 A, 26 December 2026).
- `.agents/skills/bkit-{auto,build,debug,design,plan,ship}/SKILL.md`, `.agents/plugins/bkit/skills/bkit-{auto,build,debug,design,plan,ship}/SKILL.md`, `.claude/commands/bkit-{auto,build,debug,design,plan,ship}.md`, `.cursor/commands/bkit-{auto,build,debug,design,plan,ship}.md`, `.opencode/commands/bkit-{auto,build,debug,design,plan,ship}.md`: the re-rendered copies of that sentence only. Approved by the owner (Q172 A, 26 December 2026).
- `.bkit/core/engine/render/__snapshots__/bkit-{build,debug,design,plan,ship}.none.txt`: the matching snapshot lines only. Approved by the owner (Q172 A, 26 December 2026).
- `.bkit/version`: the managed hashes of those copies. Approved by the owner (Q172 A, 26 December 2026).
- `dist/commands/workflow/decisions.js`, `dist/commands/workflow/open-decision.js`: compile only Task 19's change. Approved by the owner (Q155 B, 26 December 2026).
- `.bkit/core/.bkit/cli.md`, `.bkit/cli.md` and `.bkit/version`: only the `decisions check` help text that `pnpm cli:sync` regenerates for Task 19, and the matching managed hash. Approved by the owner (Q155 B, 26 December 2026).

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** the owner approves the 16 protected files in the `Sensitive-file changes` list above, under Q78 A and Q117 A. The manual repair may change only those files, only as each entry says. No ceiling edit is proposed. The owner also approves the entries under `Holistic round 1 fix and Task 19`, under Q154 A and Q155 B (26 December 2026), only as each entry says.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Landing order with strategy-label removal:** Should this change stay compatible with the current integration branch so it can merge either before or after the separate change that removes retry strategy labels? → Resolved by the owner at Gate 1.
  - A) Stay compatible with the current integration branch — the new loop command omits all retry strategy labels, while the build workflow keeps the existing minimal strategy read on fix steps until the label-removal change merges
  - B) Require the label-removal change to merge first — the build workflow drops strategy reads at the same time, blocking this build until that pull request lands
  - Recommended: A) Stay compatible with the current integration branch — step 5 (`Decision order`): both pull requests can build and merge in either order without changing the new loop command's contract (`bkit loops next`)
  - Default if unanswered: the plan assumes A
- **Assumption:** Step 9 (`Plan Gaps Remediate`) executes both task-group gap remediation (`--loop=verify`, writing `build-plan-gaps-remediate`) and whole-feature gap remediation (`--loop=holistic`, writing `build-plan-gaps-remediate-holistic`) once Step 10's duplicate sub-steps 8-11 are deleted, keeping both `status.jsonl` row step names intact and updating `decisions route` in `decisions.ts` to emit `number: 9, subStep: 1` for `build-plan-gaps-remediate-holistic`. → If `build-plan-gaps-remediate-holistic` were renamed or `decisions route` kept `subStep = 8`, `summary.ts`, `step-table.ts`, `decisions route` jumps, and `build.holistic` attempt counting would break.
- **Assumption:** Under `#1180`, every exhausted `verify`, `holistic`, or `tests` allowance in `/bkit-build` routes to **Decision Pause** (`next: pause`) regardless of `ask` or headless mode, while `next: failure` is returned only when a check row carries an unrecognized verdict. → If `bkit loops next` routed exhausted limits to `next: failure`, it would regress `#1180` and fail `counter-prose-audit.test.ts` (`build exhausted limits take their recommendation without asking`).
- **Assumption:** `bkit loops next` infers post-check routing, mid-loop `retry` / sensitive-file `fix` / post-diagnose resume, post-`Gate rerun`, and post-fix progress routing from persisted `status.jsonl` rows and committed report headers (`Fixable`, `Loosened`, `Fixed`) without requiring workflow-held memory. → If a workflow step called `bkit loops next` before `bkit steps finish` recorded the round's `step-done` row, `loops next` would read the previous attempt's row instead of the just-finished attempt.
- **Assumption:** In `bkit-build.md`, all nine repeated `- **If** exit 81 → end turn, re-run this block.` lines (Steps 7, 8, 9, 10, 12, 15, and 16, covering `tests run`, `tests red`, `tests green`, and `branches push`) are deleted because header `**Commands:**` (`:36`) already states `exit 81 → end turn, re-run block`, `tests green` routes `exit 0 or 1` / `Else` instead of `exit >= 2` so `81` is never shadowed, and Step 16 sub-step 6 (`**If** exit 80 **or** 81 → **CI wait turn-loop** → re-run this block.`) stays because `runs dispatch` exit 81 runs the `runs wait` + `runs handoff` poll loop rather than a bare block re-run. → If Step 16 sub-step 6 dropped `**CI wait turn-loop**`, a blocked `runs dispatch` sleep would re-run `dispatch` without recording a `runs handoff` poll; if `tests green` kept `exit >= 2 → Failure Path` without an explicit `exit 81` arm, an exit-81 load wait could be misrouted to **Failure Path**.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above. _(Confirmed by owner on 2026-12-16)_

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Alternative | Why rejected |
| --- | --- |
| **Smallest alternative (not taken — settled by `#1000` issue scope, `Decision order` step 3):** Replace only Step 8 sub-step 10, Step 10 sub-step 7, and Step 12 sub-step 4's `counters route` blocks with `bkit loops next`, leaving Step 10 sub-steps 8-11 inline and keeping the resume read-backs and per-step `exit 81` lines | Leaves out deletion of Step 10's duplicate holistic remediation copy, both `HOLISTIC_ATTEMPT` and `GATE_VERDICT` resume read-backs, and the repeated `exit 81` lines; gives up `#1000`'s required Step 9 and Step 10 condition reductions and single-home retry wording. The plan takes the full `#1000` consolidation instead. |
| Extend `bkit status route` or `bkit counters route` with fix-loop routing instead of adding `bkit loops next` | `Decision order` step 5 (maintainability): `status route` is a per-step field reader and `counters route` is a generic counter-vs-max comparator used by `plan` and `ship`; putting check+gate+header+diff+progress loop state machines into `bkit loops next` on `LOOPS` keeps each noun single-purpose and gives `#1013` a clean home for debug test-loop routing. |
| Route exhausted build limits to `next: failure` (`maxExceeded: true`) when `ask` is `false` or headless | `Decision order` step 1 / step 3 (settled by `#1180` and `counter-prose-audit.test.ts:876-904`): `#1180` deleted `LIMIT_ASK` and requires every exhausted build limit to reach **Decision Pause** so `decisions apply --by=headless` takes `Decide` or `Stop` → handover. |
| Deduplicate only the five `tests run` / `branches push` `exit 81` lines in `bkit-build.md`, leaving the four `#1225` `tests red` / `tests green` `exit 81` lines in place | `Decision order` step 3 and step 6 (goals: **Fewer tokens**, **One home per fact**): `#1000` requires stating the `exit 81` retry rule once in header `**Commands:**`; removing all nine copies and avoiding `exit >= 2` shadowing on `tests green` keeps every wait-eligible block in `bkit-build.md` consistent. |
| Emit `strategy` / `nextStrategy` from `bkit loops next` until `#907` merges | `Decision order` step 5 (maintainability): introduces retired strategy fields onto a brand-new CLI contract that `#907` would immediately break; keeping `bkit loops next` free of strategy fields avoids churn in both landing orders (`Q1=A`). |
| Require an explicit `--after-fix` flag on Step 9's post-remediation `bkit loops next` call | `Decision order` step 5 (maintainability) and goal **Engine over agents**: the active run's chronological `status.jsonl` rows already distinguish check/gate rounds, `build-decision` `retry` / sensitive-file `fix` resumes, `build-failure-diagnose`, and completed fix steps, so inferring position from `status.jsonl` prevents flag mismatch bugs on resume. |

**Recommendations for a future phase:**

- In `#1013` (`Tests in workflows: engine reads the verdict and routes the round`), wire `--workflow=debug --loop=fix|soak` into `bkit loops next` on top of the existing `fix` and `soak` entries in `loop-defs.ts` so `/bkit-debug` Step 3 reuses the same command (`Decision order` step 5 and goal **Engine over agents**).
- The historical `#907` follow-up recommendation is superseded on current dev: reuse `repeatTests` directly and preserve the existing no-strategy workflow.
- In a focused follow-up under `#964`, deduplicate per-step `exit 81` lines in `bkit-debug.md` and `bkit-ship.md` once `bkit-build.md` proves single-home `**Commands:**` coverage (`Decision order` step 6, goals: **Fewer tokens**, **One home per fact**).

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` or `pulled in` | Where it belongs |
| --- | --- | --- |
| Deleting `Strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`, the stale strategy comment in `.bkit/core/engine/ledgers/status.ts`, and the `STANDARD → PIVOT → FINAL` ladder prose in `.bkit/core/.bkit/workflows.md` | `Exempt` — `bkit loops next` already emits zero strategy fields, and removing strategy plumbing across `status.ts`, `counters.ts`, `decisions.ts`, `steps.ts`, `issues.ts`, `run-facts.ts`, five workflows, and twelve prompts is an independent multi-file cycle with its own approved plan | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (`docs/plans/202612/907-fix-loops-drop-plan.md`) |
| Moving `build-run-tests` verdict derivation into `bkit steps finish`, switching `loopProgress` from failure counts to failing-test name sets, and replacing `/bkit-debug` Step 3's hand-matched route table | `Exempt` — `#1000` unifies `/bkit-build`'s three fix loops on `bkit loops next` without changing test-verdict ingestion or `/bkit-debug` routing, which is tracked as a separate downstream multi-workflow cycle blocked by `#1000` | `#1013 — Tests in workflows: engine reads the verdict and routes the round` (https://github.com/cbartens/bkit/issues/1013) |
| Removing per-step `exit 81` repetition from `.bkit/core/workflows/bkit-debug.md` or `.bkit/core/workflows/bkit-ship.md` | `Exempt` — `#1000` scopes single-home `exit 81` deduplication to `bkit-build.md` and `.bkit/core/.bkit/workflows.md`; deduplicating debug and ship workflows is outside `#1000`'s build-workflow scope (`docs/deferrals.jsonl` key `1000-exit-81-dedup-outside-build-scope`) | `#964 — Review: tech debt findings and consolidation work` (https://github.com/cbartens/bkit/issues/964) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Drop `STANDARD / PIVOT / FINAL` strategy labels across engine, workflows, and prompts (`#907`) | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (`docs/plans/202612/907-fix-loops-drop-plan.md`) | `bkit-build.md` Steps 9, 13, 14, `ledgers/status.ts`, `.bkit/core/.bkit/workflows.md` | Keep separate; `#907` already has an approved plan, and `#1000` keeps `bkit loops next` strategy-free so both land cleanly in either order (`Q1=A`). |
| Engine-owned test verdict, set-based `loopProgress`, and `/bkit-debug` Step 3 routing (`#1013`) | `#1013 — Tests in workflows: engine reads the verdict and routes the round` (https://github.com/cbartens/bkit/issues/1013) | `loop-defs.ts`, `loops.ts`, `counters.ts`, `bkit-build.md` Step 12, `bkit-debug.md` Step 3 | Keep separate; `#1013` is blocked by `#1000` and will extend `bkit loops next` with `--workflow=debug` once `#1000` lands. |
| Deduplicate per-step `exit 81 → end turn, re-run this block` lines in `bkit-debug.md` and `bkit-ship.md` | `local-gate-audit.test.ts` lines 397-456; `#964 — Review: tech debt findings and consolidation work` (https://github.com/cbartens/bkit/issues/964) | Header `**Commands:**` bullet and `local-gate-audit.test.ts` | Keep separate; `#1000` scopes `exit 81` deduplication to `bkit-build.md` and `.bkit/core/.bkit/workflows.md` per the issue tasks. |
| Engine-persisted orchestrator bookkeeping across steps (`#910`) | `#910 — Bookkeeping: the engine keeps what the orchestrator remembers` (https://github.com/cbartens/bkit/issues/910) | `bkit-build.md` held variables (`GROUP`, `CHALLENGE_ROUND`, `PUBLISH`) | Keep separate; `#1000` eliminates fix-loop bookkeeping variables (`HOLISTIC_VERDICT`, `HOLISTIC_FAILURES`, `HOLISTIC_FIXABLE`, `HOLISTIC_ROUNDS`, `TEST_ROUNDS`, `TEST_TREND`) via `bkit loops next`, while non-loop state belongs to `#910`. |
| Engine-written fix strategy and `steps finish` source-diff verification (`#1067`) | [#1067 — Engine writes the fix strategy and checks that code steps changed code](https://github.com/cbartens/bkit/issues/1067) (`OPEN`) | `.bkit/core/workflows/bkit-build.md` Steps 9/14, `Fixed:` header reading | Keep separate; `#1067` is blocked by `#907` and spans `steps finish` and prompts across both `/bkit-build` and `/bkit-debug` (`bkit loops next` treats an absent `Fixed:` header as non-zero so `#1067` stays compatible). |
| Fix lone `--fix-task` flag on headless `Fix now` (`bkit-build-lone-fix-task-flag-reads-as-owner-stamp`), owner-accept decision invocation (`bkit-build-owner-accept-decision-row-unwritable`), `decisions-fix-task-keeps-headless-answerer`, and `planned-test-lock.integration.test.ts` `supersededPause` mtime flakiness | `docs/failures.jsonl` (`OPEN`; `related-failures.md` was truncated to 4 of 10 rows) | `.bkit/core/workflows/bkit-build.md` `Decision Pause` step 5, `.bkit/core/engine/commands/workflow/open-decision.ts` (`supersededPause`) | Keep separate; unrelated pre-existing Decision Pause / timestamp bugs outside fix-loop routing in Steps 8-14. |
| `1216-holistic-fix-edits-challenge-out-of-goal-bkit-core-engine-commands-workflow-counters-ts-514-ef41d8cb` (`OPEN`, `MEDIUM`) | `docs/deferrals.jsonl` (`related-deferrals.md`) | `.bkit/core/engine/commands/workflow/counters.ts` (`loopProgress`) and `open-decision.ts` (`SOURCE_PATHS`) when verify/holistic plan-only fixes reduce failures | Keep deferred; requires an owner decision on separating non-tick plan edits in `loopProgress` without breaking `decisions skip`. |
| `1001-build-engine-routes-challenge-low-bkit-core-workflows-bkit-build-md-75-347c4673` | 2026-12-21 issue revision | Gate rerun interruption and `status resume` | Pulled into Tasks 2 and 4 by the newer issue description, with its own regression test. |
| `1180-rules-one-decision-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-698-6180b6f1` (`OPEN`, `LOW`) | `docs/deferrals.jsonl` (`related-deferrals.md`) | `.bkit/core/engine/commands/workflow/decisions.ts:698` (`repeatStop` dropping `Decide` on repeat used-up pauses with gap items) | Keep deferred; loop-question option composition is separate from `bkit loops next` routing. |
| `1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-213` (`OPEN`, `LOW`) | `docs/deferrals.jsonl` (`related-deferrals.md`) | `.bkit/core/workflows/bkit-build.md:213` (`VERIFY_GAPS` item precedence between `Fixable: true` and `forbids it`) | Keep deferred; Decision Pause item-authoring precedence is outside `#1000`. |
| `1038-pending-takeover-interruption` (`OPEN`, `MEDIUM`) | `docs/deferrals.jsonl` (`related-deferrals.md`) | `.bkit/core/engine/commands/workflow/step-table.ts` (`resumePoint`) and `.bkit/core/workflows/bkit-build.md` (`Pending takeovers`) | Keep deferred; needs a dedicated scheduling decision for borrowed takeover interruptions. |
| `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-183`, `-197`, and `-bkit-build-md-290` (`OPEN`, `LOW`) | `docs/deferrals.jsonl` (`related-deferrals.md`) | `.bkit/core/engine/commands/workflow/open-decision.ts` (`statusOf`, `startedBeforeMarker`) and `.bkit/core/workflows/bkit-build.md` (`Decision Pause`) | Keep deferred; low-severity Decision Pause edge cases outside fix-loop unification. |
| `1215-verifiers-flag-owner-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-87-11654c45` (`OPEN`, `LOW`) | `docs/deferrals.jsonl` (`related-deferrals.md`) | `scripts/gate/bkit-text-ceiling.json` edit-guard policy | Keep deferred; requires owner choice on honor-system vs write-protected ceiling records. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new HTTP routes, database tables, secrets, or external inputs. `bkit loops next` is a read-only local CLI verb (`use: "workflow"`), validates `--loop`, `--workflow`, and `--group` against closed sets / positive-integer checks, runs `git diff --quiet` via `runGit` (`execFileSync`-equivalent argv array, never `execSync` shell interpolation per `docs/security.md` § Shell Injection), and writes no files or credentials.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and `package.json` and `pnpm-lock.yaml` are in sync (no new dependencies added).
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` and toolchain versions checked (`node v24.22.0`, `pnpm 10.34.9`, `git 2.56.0`); updates exist (`cross-spawn` `7.1.2` → `8.0.0`, `@vitest/coverage-v8` and `vitest` `5.1.0` → `5.1.2`, `lint-staged` `17.6.0` → `17.7.0`, `oxlint-tsgolint` `7.0.2006` → `7.0.2009`, `oxlint` `1.92.0` → `1.97.0`, `prettier` `3.9.10` → `3.10.2`, `@types/node` `24.19.2` → `26.6.11`, `vite` `6.4.5` → `8.4.2`), none blocking this TypeScript / Markdown change.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all target files in `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and `docs/` is confirmed; landing-order alignment with `#907` is surfaced in `Open Questions & Assumptions` (`Q1`, defaulting to `A`).
- [ ] **Project Context:** active `docs/knowledge.jsonl` (including `384-status-hole-detector-derives-expected-set-from-source-md`, `bkit-runtime-shim-state-does-not-survive-bash-call-boundary`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, and `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`), `docs/decisions.jsonl` (including `1000-loops-next-unifies-build-fix-loops` and `1000-step-9-shared-verify-and-holistic-remediation`), `docs/failures.jsonl`, and `docs/deferrals.jsonl` rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's test strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None required under `Q1=A` (`#1000` builds cleanly against `dev` at `13c03b95f` / `8de1c7fac` while keeping `bkit loops next` free of strategy labels so `#907`, `docs/plans/202612/907-fix-loops-drop-plan.md`, can merge either before or after `#1000`).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no secrets, tokens, or environment variables are added or changed.
- [ ] **Schema State:** `status.jsonl` and decision-file header state confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` (`bkit loops next` is read-only over existing `status.jsonl` rows and decision/report headers; no schema or upgrade migration needed).
- [ ] **Architecture & UI:** CLI registration (`commands/registry.ts`), workflow source (`.bkit/core/workflows/bkit-build.md`), compiled `dist/`, and host-mirror rendering checked against `docs/architecture.md`; no UI (`docs/design.md` not applicable).
- [ ] **Observability:** Not applicable — CLI stderr uses `ctx.log` (`[bkit-loops]` via `conventions.test.ts`), with no new runtime log drains, traces, or alerts (`docs/observability.md` unchanged).
- [ ] **Deployments & Setup:** Not applicable — no CI workflow, release pipeline, or developer setup changes.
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
| Architecture | `docs/architecture.md` | yes — CLI command placement, `commands/registry.ts`, `dist/`, and host-mirror boundaries | `docs/architecture.md` § Containers, § Package boundaries, § Consumer Integration Model, § File placement | covered | None. |
| Areas | `docs/areas.md` | yes — primary workflows and completion-checked-by-code responsibilities | `docs/areas.md` § Repository purpose, § Primary workflows, § Delivery and ownership | covered | None. |
| Capabilities | `docs/capabilities.md` | yes — check registered capability owners and module symbol counts before editing `commands/` | `docs/capabilities.md` § Register, § Import-time side effects, § Architecture — packages | covered | Symbol counts in `docs/capabilities.md` and `DETAILS.md` change when `loop-defs.ts` / `loops.ts` / `counters.ts` / `decisions.ts` / `open-decision.ts` add or export symbols; refresh in Task 5 via `bkit-graphify.sh build && register`. |
| Technology | `docs/technology.md` | yes — TypeScript `dist/` compilation, Vitest unit conventions, Prettier/Vale/Oxlint static checks | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — CLI flags, subprocess safety and protected word budget | `docs/security.md` § Input validation, § Shell Injection, § Word ceiling update; `scripts/gate/bkit-text-ceiling.json` | covered | See Context for the unchanged ceiling. |
| Testing | `docs/testing.md` | yes — unit vs integration tier rubric and test-file inventory descriptions | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Counter derivation test coverage, § Key test files | covered | Add `loop-defs.test.ts` and update `loops.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, and `workflows.test.ts` (`:986`, adding `holisticAttempt` to `openDecision`) in `§ Key test files`, plus `counter-prose-audit.test.ts` (`:803`) and `sensitive-files.test.ts` (`:806`, if wording names both passes) in `§ Counter derivation test coverage` (and any prose mentions of `workflow-shape.test.ts` / `local-gate-audit.test.ts`) in Task 5. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` checkout records and append-only ledger rules | `docs/data-schema.md` § Checkout records | covered | None — `bkit loops next` adds no new `status.jsonl` row type. |
| Workflows & CLI catalogs | `.bkit/workflows.md` | yes — `/bkit-build` step catalog, `§ Decision Pause`, exit-81 prose, and `.bkit/cli.md` generated command tables | `.bkit/core/.bkit/workflows.md` § Architectural Patterns (`:113`), § Header bullets (`:244`), § `/bkit-build` (`:976-1026`); `.bkit/core/engine/tools/cli-doc.ts` | covered | `.bkit/core/.bkit/workflows.md` `§ Architectural Patterns` (`**Tests-lock wait**`, `:113`) repeats the workflow re-run prose alongside `§ Header bullets` (`**Commands**`, `:244`) and describes hand-routed Steps 8/9/10/12; `.bkit/core/.bkit/cli.md` needs `pnpm cli:sync` for `bkit loops next` and `openDecision.holisticAttempt` in Task 5. |
| Authoring rules | `.bkit/authoring.md` | yes — authoring rules for `.bkit/core/workflows/*.md` and `.bkit/core/.bkit/*.md` | `.bkit/core/.bkit/authoring.md` § Which Sections Apply, § All Agent-Read Files, § Docs, § Prompts and Workflows, § Output Formatting, § Workflows Only, § Before You Save | covered | Carry into Task 4 and Task 5 `READ:` lines so all workflow and catalog edits follow complete sentences, single-instruction bullets, conditions on own lines, and shared-clause routing. |
| UI design | `docs/design.md` | no — CLI and workflow markdown change with no UI | `none` | none | None. |
| Observability | `docs/observability.md` | no — no runtime logging, telemetry schema, or alert changes | `none` | none | None. |
| Deployments & setup | `docs/deployments.md` | no — no CI workflow, branch-protection, or setup changes | `none` | none | None. |
| Local setup | `docs/setup.md` | no — no developer setup or environment variable changes | `none` | none | None. |
| Noise | `docs/noise.md` | no — no muted signals or threshold changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. `bkit loops next` is read-only over `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, committed verify/remediate markdown headers (`Fixable`, `Loosened`, `Fixed`), and decision headers (`Holistic attempt`), writing no new event types or columns.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `workflow-started` rows (`limits` frozen ask settings), `allowance-granted` rows (`point`, `group`), `step-done` rows (`build-group-start`, `build-plan-verify`, `build-group-gate`, `build-plan-gaps-remediate`, `build-plan-verify-holistic`, `build-holistic-gate`, `build-plan-gaps-remediate-holistic`, `build-run-tests`, `build-failure-diagnose`, `build-failure-remediate`, `build-decision`), `decision-counts` / `decision-answer` rows (via `open-decision.ts` `gateRerunAtCounts`), `test-run` rows (`step`, `attempt`, `verdict`, `failures`, `failedTests`), verify/remediate artifact headers (`Fixable`, `Loosened`, `Fixed`), and `build-decision-{RUN}-{DECISION}.md` header `Holistic attempt`.
- **Output (Write):** None (`bkit loops next` is purely read-only).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Keep pure five-loop table (`FixLoop`, `LOOPS` covering `verify`, `holistic`, `tests`, `fix`, `soak`, `buildLoops`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`) in a zero-command-import leaf module | `.bkit/core/engine/commands/workflow/loop-defs.ts` | `git grep -n 'loops\.js' -- .bkit/core/engine/`; `docs/capabilities.md` § Import-time side effects | `.bkit/core/engine/commands/workflow/loops.ts` (imported by `counters.ts`, `status.ts`, and `decisions.ts`) | NEW | Reason (b): extending `.bkit/core/engine/commands/workflow/loops.ts` in place with `loopsCommand` requires importing `counters.ts`, `status.ts`, `open-decision.ts`, `step-table.ts`, and `step-base.ts`, breaking `loops.ts`'s zero-cycle leaf contract and creating ESM circular dependencies with its callers `counters.ts`, `status.ts`, and `decisions.ts`. |
| Unit-test the extracted `loop-defs.ts` leaf helper module required by `conventions.test.ts` | `.bkit/core/engine/commands/workflow/loop-defs.test.ts` | `git grep -n -e HELPER_SOURCES -- .bkit/core/engine/commands/conventions.test.ts` | `.bkit/core/engine/commands/workflow/loops.test.ts` (tests `loops.ts`) | NEW | Reason (b): `conventions.test.ts` requires every `.ts` file in `commands/workflow/` to have a sibling `<name>.test.ts` file; keeping only `loops.test.ts` would break `conventions.test.ts` once `loop-defs.ts` is extracted alongside `loops.ts`. |
| Describe and decide each build fix-loop round (`next`, `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatTests`, `repeatLine`, `gateCommand`, and pause fields) and register `bkit loops next` | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/registry.ts` | `git grep -n 'loops\.js' -- .bkit/core/engine/`; `git grep -n '^export ' -- .bkit/core/engine/commands/workflow/open-decision.ts`; `docs/capabilities.md` § Register | `loops.ts`; `limitOf()` / `loopProgress()` / `askPoint()` in `counters.ts`; `SOURCE_PATHS` / `checkoutOf()` / `resolveGroupStartSha()` / `runPlanPath()` / `decisionHeader()` / `gateRerunAtCounts()` in `open-decision.ts`; `repeatTests()` in `ledgers/status.ts`; `stepBase()` in `step-base.ts`; `resolveBkitBinary()` in `repo.ts`; `WORKFLOW_STEPS` in `step-table.ts`; `COMMANDS` in `commands/registry.ts` | EXTEND | Export `limitOf` from `counters.ts`, point `counters.ts`, `status.ts`, and `decisions.ts` at `./loop-defs.js`, implement `loopsCommand` (`bkit loops next`) in `loops.ts` reusing `open-decision.ts` / `counters.ts` / `step-table.ts` helpers, and register `loopsCommand` in `commands/registry.ts`. |
| Restore mid-loop resume state for holistic `gateRerun` pauses and Step 9 holistic `retry` resumes while preserving multi-group progress and `decisions route` alignment | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n -e openDecision -e build-plan-gaps-remediate-holistic -- .bkit/core/engine/commands/workflow/` | `OpenDecision` / `openDecision()` in `open-decision.ts`, `workflowsCommand` (`start` output) in `workflows.ts`, `WORKFLOW_STEPS.build` / `runProgress()` in `step-table.ts`, and `decisions route` in `decisions.ts` | EXTEND | Add `holisticAttempt: num("Holistic attempt")` to `OpenDecision` / `openDecision()` and `workflows.ts` `start` output docs, move `build-plan-gaps-remediate-holistic` to Step 9 (`Plan Gaps Remediate`) in `WORKFLOW_STEPS.build`, keep it ungrouped in `runProgress()`, and drop `decisions route`'s hardcoded `subStep = 8` for `build-plan-gaps-remediate-holistic` in `decisions.ts`. |
| Unify `bkit-build.md` Steps 8, 9, 10, and 12 around `bkit loops next`, delete duplicate holistic remediation, resume read-backs, dead `Gate rerun` overrides, and all nine per-step `exit 81` lines, and sync instruction/ceiling gates | `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json` | `git grep -n 'exit 81' -- .bkit/core/workflows/bkit-build.md`; `git grep -n 'counters route' -- .bkit/core/workflows/bkit-build.md`; `cat scripts/gate/bkit-text-ceiling.json` | Existing Steps 7-16, `Resume`, `Limits`, `Failure Path`, and `Decision Pause` in `bkit-build.md`, `.bkit/instructions.md`, and `scripts/gate/bkit-text-ceiling.json` | EXTEND | Rewrite Steps 8, 9, 10, 12, 13, and 14 in `bkit-build.md` around `bkit loops next` following `.bkit/core/.bkit/authoring.md` (holding all printed loop variables and clearing `PAUSE_LOOP`), align `**Limits:**` and `Failure Path` with `#1180`, delete Step 10 sub-steps 8-11, Step 8's eight-way route, both `GATE_VERDICT` and `HOLISTIC_ATTEMPT` read-backs, Decision Pause step 6's dead verdict overrides, and all nine per-step `exit 81` lines, hand-update `.bkit/instructions.md` (`## Clauses` and `## Local Instructions` → `#### bkit-build`) and run `pnpm instructions:sync`. |
| Update workflow/CLI/testing documentation, capability diagrams, render snapshots, compiled `dist/`, and host mirrors | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` | `git grep -n '81' -- .bkit/core/.bkit/workflows.md`; `docs/testing.md` lines 798-986; `.bkit/core/engine/tools/cli-doc.ts` | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`), `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` (`bkit-graphify.sh`), and `render/trackers.test.ts` | EXTEND | Trim duplicate workflow `exit 81` re-run prose in `.bkit/core/.bkit/workflows.md` (`:113`) while keeping the `#1225` load-limit explanation, update `/bkit-build` Steps 8-10, 12-14, and `§ Decision Pause` while preserving landed `#1001`/`#1155`/`#1180`/`#1216` documentation, run `pnpm cli:sync`, update `docs/testing.md` inventory rows, refresh `docs/capabilities.md`, `DETAILS.md`, and `.none.txt` snapshots, rebuild `dist/`, and run `node dist/cli.js upgrade`. |
| Missing-commit pause recovery without grants or task ticks | `.bkit/core/engine/commands/workflow/decisions.ts` | `rg -l -g '*.ts' 'verificationRecovery' .bkit/core/engine/commands/workflow`; capped symbol search for `pauseSourceChanged` and reads of `recover` / route; existing command-unit fixtures in `decisions.test.ts`; no framework router for this persisted protocol | Existing `recover`, `pauseSourceChanged` and decision routing | EXTEND | Task 3 extends the existing route and tests; no second recovery implementation. |
| Recovery-safe resume and gate rerun after a lone rerun answer | `.bkit/core/engine/commands/workflow/status.ts` | `rg -l -g '*.ts' 'gateRerunAtCounts' .bkit/core/engine/commands/workflow`; capped `verificationRecovery` / `gateRerun` symbol search and resume emit read; `status.test.ts` command runner and real temp-file fixtures; no framework resume primitive | Existing `verificationRecovery`, `gateRerunAtCounts`, and resume emit | EXTEND | Task 2 changes existing resume routing and lands two distinct non-mock boundary tests. |
| Attempt- and timestamp-safe pause supersession | `.bkit/core/engine/commands/workflow/open-decision.ts` | `rg -l -g '*.ts' 'supersededPause' .bkit/core/engine/commands/workflow`; capped symbol search and full function read; existing `open-decision.test.ts` filesystem fixtures; Node filesystem timestamps already used | Existing `supersededPause` and `openDecision` | EXTEND | Task 3 fixes the shared predicate in place and preserves callers. |

## Architecture & Component Changes

**Revision history.** Tasks 2 and 3 retain the four resume cases. Task 4 retains interruption recovery. Q75 supersedes earlier ceiling-edit instructions and the two output assumptions resolved below.

Edits apply only to canonical sources under `.bkit/core/`, `.bkit/instructions.md`, and project-owned `docs/testing.md`. Generated `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, compiled `dist/`, and installed host mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are refreshed through their respective scripts and `node dist/cli.js upgrade`.

**Ledger rows:** `1000-loops-next-unifies-build-fix-loops`, `1000-step-9-shared-verify-and-holistic-remediation`, `1000-strategy-label-cleanup-owned-by-907`, `1000-debug-test-loop-routing-owned-by-1013`, `1000-exit-81-dedup-outside-build-scope`

### Database Migrations

None — bkit has no database, and `status.jsonl` / decision-file formats remain backward-compatible with zero file-rewrite migrations.

### Engine Fix-Loop Router & Resume Helpers

Extracts the zero-command-import five-loop table into `loop-defs.ts`, implements `bkit loops next` in `loops.ts` reusing landed `open-decision.ts`, `counters.ts`, and `step-table.ts` helpers, wires holistic `gateRerun` attempt recovery into `openDecision`, moves holistic gap remediation to Step 9 in `WORKFLOW_STEPS.build`, and aligns `decisions route` and `runProgress`.

#### [NEW] `.bkit/core/engine/commands/workflow/loop-defs.ts`

- **Reuse Check:** `Reuse Inventory` row 1, reason (b) — placing `loopsCommand` inside `loops.ts` while `counters.ts`, `status.ts`, and `decisions.ts` import `loops.ts` creates ESM circular dependencies.
- Holds pure `FixLoop` (keeping `workflow: "build" | "debug"` and optional build-only routing metadata such as `pauseQuestion`, `gateCommandLabel`, and `afterFixPauseStepKind` so debug loops `fix` and `soak` need no build-only fields), `LOOPS` (`verify`, `holistic`, `tests`, `fix`, `soak`), `buildLoops()`, `OTHER_FIX_TESTS`, `loopGateStep()`, `fixTestStep()`, and `gatedCheckStep()`, with zero imports from `commands/workflow/*`.

#### [NEW] `.bkit/core/engine/commands/workflow/loop-defs.test.ts`

- **Reuse Check:** `Reuse Inventory` row 2, reason (b) — `conventions.test.ts` requires every `.ts` file in `commands/workflow/` to have a sibling `<name>.test.ts` file.
- Tests all five `LOOPS` entries (`verify`, `holistic`, `tests`, `fix`, `soak`), `buildLoops()`, `loopGateStep()`, `fixTestStep()`, and `gatedCheckStep()`, and asserts `loop-defs.ts` carries zero relative command-module imports.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** all three files exist.
- Point `counters.ts` (`:35`), `status.ts` (`:48`), and `decisions.ts` (`:54`) imports at `./loop-defs.js` instead of `./loops.js`.
- Export `limitOf` from `counters.ts` (`:626`) so `loops.ts` reuses frozen run allowances (`frozenAskSetting` / `askSetting` / `grantCount` / `headlessRun`) without duplicating logic.
- In `decisions.ts` (`:1559`), remove `else if (target === "build-plan-gaps-remediate-holistic") subStep = 8;` so `decisions route` emits `{ step: "build-plan-gaps-remediate-holistic", number: 9, subStep: 1 }` once holistic remediation moves to Step 9, while preserving `gateRerun` `subStep = 7` (verify) and `subStep = 4` (holistic) at `:1558`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/loops.ts`

- **Existence Check:** the file exists.
- Re-export `loop-defs.ts` exports (`type FixLoop`, `LOOPS`, `buildLoops`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`) and export `loopsCommand: CommandSpec` (`noun: "loops"`, `verbs: { next }`, `use: "workflow"`).
- Accepts `--file` (required), `--workflow` (optional, default `"build"`; rejects unknown workflows with exit 2), `--loop` (required: `verify | holistic | tests` for `--workflow=build`; rejects unknown names and debug loops `fix` / `soak` with exit 2), `--group` (required on `verify`, rejected with `EXIT.USAGE` on ungrouped loops), `--outbox` (optional; required with `EXIT.USAGE` when `gateVerdict === "FAIL"`), and `--bkit` (optional, defaulting to `resolveBkitBinary(checkoutRoot)` so `gateCommand` never emits a literal `"{BKIT}"` placeholder), declaring `EXIT_NO_STATUS` (`3`) and `EXIT_NO_OWN_ROW` (`4`) in `exitCodes`.
- Output schema (both `key: value` text and `--json`, with zero `strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`, `maxExceeded`, or unused `sourceChanged` fields):
  - `next`: `"continue" | "fix" | "pause" | "failure"`
  - `attempt`: positive integer for the active check/test round
  - `gateVerdict`: `"PASS" | "FAIL" | "SKIPPED"` (`"SKIPPED"` when no gate row ran for `attempt`, eliminating workflow file-existence probes)
  - `loosened`: string from the verify report's `Loosened:` header via `artifacts[0]` (`"none"` when absent or not applicable)
  - `scope`: `"fixable only"` when `verify` fails with fixable gaps or on any `holistic` fix round, else `""`
  - `repeatTests`: `string[]` of repeated failing test names from `status.jsonl` `test-run` rows
  - `repeatLine`: `"Repeat tests: <comma-separated names>"` when `repeatTests` is non-empty, else `""`
  - `gateCommand` is the executable command alone for verify and holistic with workflow inputs, including PASS and SKIPPED. Keep resolved binary, quoted paths, base, gate, attempt, log, status, workflow, step and prior-pass scope. Preserve the red-gate `--outbox` error. The tests loop emits `""`.
  - Pause fields (non-null when `next === "pause"`, null otherwise): `pauseQuestion` (`"VERIFY_GAPS" | "TESTS_LOOP"`), `pauseLoop` (`"verify" | "holistic" | "tests" | null`), `pauseStep` (derived from `WORKFLOW_STEPS.build`: `8` / `9` for `verify`, `10` for `holistic`, `12` for `tests`), `pausePoint` (`"build.verify" | "build.holistic" | "build.tests"`), `pauseMax` (effective limit from `limitOf` including `allowance-granted` rows), and `pauseAttempt` (`attempt` on `verify` / `tests`, completed `build-plan-gaps-remediate-holistic` count on `holistic`).
- **Caller trace and proposed resolution of locked cases.** Keep the existing tests and output shape. No recorded-test change is requested.
  - `loops.ts` constructs a command whenever a gate step exists. Steps 8 and 10 supply outbox and binary. Step 9 restores them on retry and labels the command `Group gate` or `Holistic gate` only for FAIL. The verify routing and both retry tests in `loops.test.ts` inspect the command even without a red gate. Preserve availability and test forwarding independently. Removing metadata would break resume assertions without improving execution safety.
  - The Step 13/14 resume test in `loops.test.ts` includes a completed `build-failure-remediate` after a failed test. Its `fix` describes the previous failed check. Step 14 finishes into Step 12 and `step-table.ts` resumes at `build-run-tests`. Steps 13–14 only restore inputs. Step 12 routes on fresh results, where `continue` means Step 15. Preserve the fixture’s `fix` and prove no second repair or premature success. Do not force `fix` over a new result or exhausted allowance.
  - If evidence requires changing a recorded case, stop for separate review with its exact file, name, old failure, caller and proposed coverage. Use the engine’s test-first takeover, matching matrix row and fresh red/green evidence. Never edit it in a code step or use an exception.
- Evaluate the latest relevant active-run event for the same loop, group and attempt. These are chronological cases, not first-match priority over historical rows. Read evidence from the matching `step-done` artifacts.
  1. **Mid-loop resume (`build-decision` `route: "retry"` chronologically after the latest check/gate/fix row on `verify`/`holistic`/`tests`, `build-decision` `route: "fix"` chronologically after `build-run-tests` for Step 14 sensitive-file `Fix now` approval, or `build-failure-diagnose` before `build-failure-remediate`):** returns `next: "fix"` with restored `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatTests`, `repeatLine`, and `gateCommand`.
  2. **Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` for `attempt` chronologically after either path matching `summary.ts:249-313` `gateRerunPause`: (a) a resumed `decisions route --rerun` `decision-answer` row with `by: "rerun", q: 1` for that loop/group with `Source changed: false` before `build-decision` `route: "verify" | "holistic"`, catching mixed holistic pauses whose gap items settled after `decision-counts`, or (b) an in-session `Try again` `build-decision` `route: "retry"` row where `gateRerunAtCounts(scoped, decisionFile).gateRerun` is `true`):** returns `next: "continue"` when `gateVerdict === "PASS"`, and evaluates rule 4 with settled verify gaps (`verifyVerdict = "PASS"`) when `gateVerdict === "FAIL"`.
  3. **Post-fix.** When the matching verify or holistic repair follows the check and any rerun, evaluate it before rule 2. Use `stepBase({cwd, file, step: loop.fix})` to compare from the preceding step, including intermediate commits. Preserve takeover exclusions, uncommitted rows and rebased history. Never substitute `HEAD~1` or use the repair parent as the work boundary. Validate malformed repair parents separately to preserve the locked bad-SHA error. Check `SOURCE_PATHS` and the exact `runPlanPath(file)` via `runGit`. A missing baseline or failed comparison yields a command error, preserving exit 2 and `[bkit-loops] post-fix git diff failed` on Git failure, even with `Fixed: 0`. Only successful comparisons can route. Source or plan work continues unless `Fixed: 0`. Missing `Fixed` remains compatible. Otherwise pause at verify Step 9 or holistic Step 10 with the completed count and a loop question only for a red gate. For tests use the caller trace above.
  4. **Post-check (`build-plan-verify` / `build-group-gate`, `build-plan-verify-holistic` / `build-holistic-gate`, or `build-run-tests`):** returns `next: "failure"` if the check row's verdict is unrecognized (outside `PASS|CONCERNS|FAIL` for `verify`/`holistic`, or outside `PASS|FAIL` for `tests`). Otherwise evaluates clean completion (`continue`, including holistic `CONCERNS` with `failures === 0` and `gateVerdict !== "FAIL"`), exact `#1180` pause rules (`verify`: `K > max` or `K === max` → `pause` with `pauseLoop: "verify"` regardless of `ask` / headless, `FAIL` with `Fixable: false` at `K < max` → `pause` with `pauseLoop: null`; `holistic`: `fixCount + 1 > max` → `pause` with `pauseLoop: "holistic"` and `pauseAttempt: fixCount` regardless of `ask` / headless, `gateVerdict !== "FAIL"` + `Fixable: false` → `pause` with `pauseLoop: null`, `gateVerdict === "FAIL"` within `fixCount + 1 <= max` → `fix`; `tests`: `K >= max` → `pause` with `pauseLoop: "tests"` regardless of `ask` / headless, `stuck` / `worse` `loopProgress` trend at `K < max` → `pause` with `pauseLoop: "tests"`), else `fix`.

#### [MODIFY] `.bkit/core/engine/commands/registry.ts`

- **Existence Check:** the file exists.
- Import `loopsCommand` from `./workflow/loops.js` and add it to `COMMANDS`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** both files exist.
- Add `holisticAttempt: number | null` to `OpenDecision`, populate `holisticAttempt: num("Holistic attempt")` in `openDecision()` (`:1276-1291`) alongside `verifyAttempt` and `testAttempt`, and add `holisticAttempt` to `workflowsCommand.verbs.start.output.openDecision` in `workflows.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** the file exists.
- Update `build-plan-gaps-remediate-holistic` in `WORKFLOW_STEPS.build` (`:114-118`) from `number: 10, title: "Plan Verify Holistic"` to `number: 9, title: "Plan Gaps Remediate"`, keeping `step: "build-plan-gaps-remediate-holistic"` and `resumeAt: "build-plan-tasks"`.
- Update `runProgress()` (`:320-341`) to match `input.step` ahead of `input.number` when provided — falling back (`??`) to `input.number` when `input.step` is absent from `WORKFLOW_STEPS` (e.g., `build-decision`) — and treat `build-plan-gaps-remediate-holistic` as ungrouped (`grouped = false`) at its post-group progress position (`6 + 3 * groups.length + 1`), preventing multi-group percentage rollbacks or `· Group 1 of N` labels while preserving `resumePoint`'s `openTakeover` and `#1231` passing group-gate Step 7 resume logic.

### Build Workflow, Shared Instructions & Audit Tests

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- Every edited or added passage follows `.bkit/core/.bkit/authoring.md` (§ All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, § Before You Save): plain, complete sentences without telegraphic fragments, one instruction per bullet (no `;` instruction chaining), conditions on their own lines (never inside `()`), single-home rules, and dense wording that delivers concrete behavior without duplicated templates.
- **Resume (`:50-76`), Limits (`:113`), Failure Path (`:143-145`), and Decision Pause (`:180-358`):**
  - Remove `- **If** step = build-plan-gaps-remediate-holistic → Step 10 sub-step 8.` from `Resume` (`:56`), because `status resume` now returns `number: 9, step: build-plan-gaps-remediate-holistic`.
  - In `Open decision` step 1 (`:60`), also hold `holisticAttempt` as `HOLISTIC_ATTEMPT`.
  - Update `**Limits:**` (`:113`) to name `bkit loops next` (and `bkit counters max` for `.challenge`) and state `#1180`'s rule that used-up verify, holistic, or tests limits go to **Decision Pause** (taking each recommendation via `bkit decisions apply --by=headless` when `ask` is `false` or headless; hard blockers go to **Failure Path** headless). Restore the sole grant command and Step 4 reset specified in Q75.
  - In `Failure Path` step 1 (`:143, 145`), drop `--max-exceeded` (no build fix loop sends an exhausted limit to **Failure Path**).
  - In `Decision Pause` step 2 (`:231`), simplify loop `{COUNT_FLAGS}` to `--file="{STATUS}" --loop={PAUSE_LOOP} --attempt={PAUSE_ATTEMPT} --max={PAUSE_MAX}` (adding `--group={GROUP}` when `PAUSE_LOOP` = `verify`), eliminating `HOLISTIC_ROUNDS`. Always hold `pauseAttempt` as `PAUSE_ATTEMPT` and pass `{PAUSE_ATTEMPT}`, never writing bare `PAUSE_ATTEMPT` prose tokens (which `counter-prose-audit.test.ts:137-154` `findBareAttemptTokenViolations` refuses).
  - In `Decision Pause` step 6 (`:355-356`), remove the dead `VERIFY_VERDICT = PASS` and `HOLISTIC_VERDICT = PASS` assignments while keeping `run § Pending takeovers` and the jumps to `Step 8 sub-step 7` and `Step 10 sub-step 4`, and clear `PAUSE_LOOP` when leaving Decision Pause step 6 (and before entering non-loop pauses such as `CHALLENGE` at Step 11 sub-step 6 and `UNPROVEN` at Step 15 sub-step 1) so no earlier loop pause can leak `PAUSE_LOOP` into `Q2` numbering or `--loop=` flags.
- **Single-home `exit 81` (`:36`):** Delete all nine repeated `- **If** exit 81 → end turn, re-run this block.` lines (`:738, 790, 831, 914, 992, 1165, 1276, 1309, 1418`). On both `tests green` routes (Step 8 sub-step 2 and Step 15 sub-step 1), route `- **If** exit 0 **or** 1 → continue.` / `- **Else** → **Failure Path**.` so `exit >= 2` does not shadow `81`. Keep Step 16 sub-step 6's `**CI wait turn-loop**` (`:1470`).
- **Step 8 — Plan Verify:** Preserve `Code failure: NEXT_STEP = /bkit-debug {FID}.`, `steps finish --plan=... --green=...` task ticking, and group gate at sub-step 7. Drop the prose `GATE_VERDICT = SKIPPED` assignments and replace sub-steps 9-11 (including sub-step 10's prose route and `counters route`) with one sub-step calling `bkit loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"`, holding `next` as `LOOP_NEXT`, `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE`, and `gateCommand` as `GATE_COMMAND`, and routing on `LOOP_NEXT` (`continue` → clear `PAUSE_LOOP` → Step 7 without asking, `fix` → `LOOP` = `verify` → Step 9, `pause` → hold `pauseQuestion` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `pausePoint` as `PAUSE_POINT`, `pauseMax` as `PAUSE_MAX`, `pauseAttempt` as `PAUSE_ATTEMPT`, and `pauseLoop` as `PAUSE_LOOP`, clearing `PAUSE_LOOP` when `null` → **Decision Pause**, **else** → **Failure Path**).
- **Step 9 — Plan Gaps Remediate:** Serve both `LOOP = verify` and `LOOP = holistic` while keeping Step 9 strictly under `< 19` condition occurrences and `< 14` condition lines by using a `{GROUP_FLAG}` variable on Step 9's `bkit loops next` fences and declarative non-`**If**` mode wording (`For verify` / `For holistic` for `Context:` / `Read:` / `Create:` lines, and non-`**If**` wording for optional `{REPEAT_LINE}` / `{GATE_COMMAND}` / `{SCOPE}` Context fields) so every condition stays on its own line per `.bkit/core/.bkit/authoring.md` without burning condition-line budget. Preserve `Code failure: NEXT_STEP = /bkit-debug {FID}.`, helper-fallback `With configured fallback, add Helper identity: {HELPER_WHO} and append --who="{HELPER_WHO}" to its supplied gate.`, and the sensitive-file `Read:` line (`prior build-decision-{RUN}-*.md holding owner sensitive-file Fix now`) within 4 lines of ``Invoke `@bkit-build-plan-gaps-remediate` `` (the scan window of `sensitive-files.test.ts:229` `invokeReadLines`). On resume (`LOOP` not held), set `LOOP` from `status resume`'s `step` (`holistic` when `build-plan-gaps-remediate-holistic`, else `verify`), call `bkit loops next` once (with `--bkit="{BKIT}"`, `--outbox="{OUTBOX}"`, and `{GROUP_FLAG}`), and hold `attempt` (`VERIFY_ATTEMPT` / `HOLISTIC_ATTEMPT`), `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE`, and `gateCommand` as `GATE_COMMAND` (deleting `:879-893` and `:916-920`). Guard the loosened-test restore sub-step on BOTH `LOOP = verify` and `VERIFY_LOOSENED != none` so a prior group's `VERIFY_LOOSENED` never leaks into a holistic pass. Under `Q1=A`, reuse current dev's no-strategy workflow, with no strategy reader restored. Invoke `@bkit-build-plan-gaps-remediate` with nonempty `{REPEAT_LINE}`, `{SCOPE}` and a labelled `{GATE_COMMAND}` only on gate failure, and two separate `Create:` lines (one per artifact path so `verdict-vocabulary.test.ts` sees both). Finish via literal fenced `steps finish --step=build-plan-gaps-remediate ... --number=9` (`verify`) or `steps finish --step=build-plan-gaps-remediate-holistic ... --number=9` (`holistic`), keeping the single shared exit-11 re-ask. Replace the `branches scan-diff` no-progress block with `bkit loops next`, holding `gateVerdict` as `GATE_VERDICT` and routing `continue` (clear `PAUSE_LOOP` → Step 8 for `verify` or Step 7 for `holistic`), `pause` (hold all pause fields, clearing `PAUSE_LOOP` when `null` → **Decision Pause**), or **else** (**Failure Path**).
- **Step 10 — Plan Verify Holistic:** Preserve `Code failure: NEXT_STEP = /bkit-debug {FID}.`, `steps finish --plan=...` task ticking, and holistic gate at sub-step 4. Delete the `HOLISTIC_ATTEMPT` resume check in sub-step 4 (`:982-986`) and delete sub-steps 6-11 (`:1000-1056`, including the prose route, `counters route`, second `HOLISTIC_ATTEMPT` check, `GATE_VERDICT` read-back, and duplicate holistic remediation sub-steps). Add sub-step 6 calling `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"`, holding `next` as `LOOP_NEXT`, `gateVerdict` as `GATE_VERDICT`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE`, and `gateCommand` as `GATE_COMMAND`, and routing `continue` → clear `PAUSE_LOOP` → Step 11, `fix` → `LOOP` = `holistic` → Step 9, `pause` → hold all pause fields, clearing `PAUSE_LOOP` when `null` → **Decision Pause**, **else** → **Failure Path**. Update Gate 10 bullets for shared Step 9 remediation.
- **Step 12 — Run Tests, Step 13 — Failure Diagnose, and Step 14 — Failure Remediate:** Replace Step 12 sub-step 4 (`:1171-1188`) with `bkit loops next --file="{STATUS}" --workflow=build --loop=tests`, holding `next` as `LOOP_NEXT`, `gateVerdict` as `GATE_VERDICT`, and `repeatLine` as `REPEAT_LINE`, and routing `continue` → clear `PAUSE_LOOP` → Step 15, `fix` → Step 13, `pause` → hold all pause fields, clearing `PAUSE_LOOP` when `null` → **Decision Pause**, **else** → **Failure Path**. In Steps 13 and 14, restore unheld `TEST_ATTEMPT` (and `repeatLine` as `REPEAT_LINE` in Step 13) via `bkit loops next --file="{STATUS}" --workflow=build --loop=tests` instead of `counters derive` / `repeatTests`, preserving Step 14's `INVOCATION`, `APPROVED_SENSITIVE`, and `Code failure: NEXT_STEP` lines.

#### [MODIFY] `.bkit/instructions.md`

- **Existence Check:** the file exists.
- Preserve the fully retired `workflow-strategy-held` entry and debug-only inventory. Align changed local lines in `.bkit/instructions.md` and run `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm instructions:sync` until a second sync is clean.
- Read `scripts/gate/bkit-text-ceiling.json` only, and apply the unchanged word budget in Context. Keep retired strategy history and the debug-only count rule in their current homes.

#### [MODIFY] `.bkit/core/engine/commands/conventions.test.ts`, `.bkit/core/engine/commands/workflow/loops.test.ts`, `.bkit/core/engine/commands/workflow/step-table.test.ts`, `.bkit/core/engine/commands/workflow/decisions.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`, `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`, `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** all eleven test files exist.
- Replace `commands/workflow/loops.ts` with `commands/workflow/loop-defs.ts` in `HELPER_SOURCES` (`conventions.test.ts:178`).
- Add unit, dual-path post-`Gate rerun`, mid-loop resume, and sensitive-file `route: fix` tests in `loops.test.ts` (including asserting `pauseStep` against `WORKFLOW_STEPS.build` and covering post-fix `git diff` failure throwing `CommandError`), `step-table.test.ts` (updating `:439-454, 487-499` from `number: 10` to `number: 9` and adding multi-group `runProgress` / `#1231` / `openTakeover` assertions), `decisions.test.ts` (updating `:4551, 4788-4789` to `number: 9, subStep: 1`), `open-decision.test.ts` (`holisticAttempt`), and `workflows.test.ts:695-710` (strict `.toEqual` on `r.json.openDecision` adding `holisticAttempt: null`).
- Update `sensitive-files.test.ts` (`:224-234` and `:281-296`) for unified Step 9 (`plan-tasks` + shared Step 9 `gaps-remediate`, updating `:287` from `toBeGreaterThanOrEqual(3)` to `toBeGreaterThanOrEqual(2)` or verifying all `Read:` lines inside Step 9's single `Invoke` block so both verify and holistic passes carry `prior build-decision-{RUN}-*.md holding owner sensitive-file Fix now`).
- Update `status-holes.test.ts:1549-1573` (`reports an untaken route arm as unexercised`, switching from Step 12's removed branched `counters route` to another real branched call in `bkit-build.md` such as Step 8's branched `tests plan-check` / `tests run` or Step 5's branched `steps finish`) and add a holistic Step 9 branch regression check (focused on `evidenceHoles: []` and `unexpected: []`, since Step 8 sub-step 6's `→ sub-step 9` jump tags Step 8's `bkit loops next` as `branch: true` in `status-holes.ts:264, 666-677`, keeping replay `CLEAN`).
- Update `workflow-shape.test.ts` (Step 10/Step 9 `sharedStepNumbers` at `:1259-1264`, Decision Pause step 6 `gateRerun` at `:730-744` AND `:3769-3785` updating title and regex assertions to remove deleted `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides while keeping `decisions route` delegation and `Step 8 sub-step 7` / `Step 10 sub-step 4` jump checks, `status route --require=strategy` at `:1843-1869`, Step 8/9/10/12 shape assertions at `:1388-1508`, `fix loops ask only when the last round made no progress` at `:2999-3008`, `rendered build planned-test lock` at `:3248-3263` updating `toHaveLength(4)` → `3`, `build gaps-fix source checks` at `:3391-3558` preserving `verifyTickCommittedAtBoundary` while verifying `bkit loops next` replaces hand-written `branches scan-diff`, plus the three new `#1000` tests), `local-gate-audit.test.ts` (`:297, 397-487, 622-744`), and `counter-prose-audit.test.ts` (`:240-257, 402-468, 801-821, 876-890`).

### Catalogs, Documentation & Generated Mirrors

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

- **Existence Check:** all five files exist.
- Trim duplicate workflow `exit 81` re-run prose in `.bkit/core/.bkit/workflows.md` (`:113`) while keeping the `#1225` machine 1-minute load-limit explanation, `tests red`/`tests green` mention, and subagent retry note, and update `/bkit-build` Steps 8, 9, 10, 12, 13, 14 and `§ Decision Pause` (`:996-1026`) to document `bkit loops next` and shared Step 9 remediation while preserving landed `#1001` (`decisions route`), `#1155` (`Approved sensitive files`), `#1180` (exhausted-limit pause), and `#1216` (`steps finish --plan`, plan-only progress) documentation.
- Run `pnpm cli:sync` to add `### loops` (`bkit loops next`) and `openDecision.holisticAttempt` to `.bkit/core/.bkit/cli.md`, update `docs/testing.md` (adding `loop-defs.test.ts` and updating `loops.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, and `workflows.test.ts` `:986` in `§ Key test files`, plus `counter-prose-audit.test.ts` `:803` and checking `sensitive-files.test.ts` `:806` in `§ Counter derivation test coverage` and any earlier prose references to `workflow-shape.test.ts` / `local-gate-audit.test.ts` while preserving landed `#1001` / `#1216` / `#1155` descriptions), rebuild `dist/`, update `.none.txt` render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` from the working tree via `bkit-graphify.sh build && register` (as the final step after any `pnpm bkit:generate` run), and run `node dist/cli.js upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Hand-written fix-loop routing in `.bkit/core/workflows/bkit-build.md` (Step 8 sub-step 10 eight-way route, Step 9 and Step 10 `branches scan-diff` no-progress routes, Step 10 sub-steps 6-11 holistic copy, and Step 12 `counters route` + `counters progress` route) | `bkit loops next` in `.bkit/core/engine/commands/workflow/loops.ts` (`loop-defs.ts` leaf) and shared Step 9 in `.bkit/core/workflows/bkit-build.md` | DELETE | Eliminates three diverging prose copies of the same loop state machine and reduces condition occurrences and lines in Steps 8, 9, and 10 below their `138a8e9e1` counts. |
| Mid-loop resume read-backs and dead `Gate rerun` prose overrides in `.bkit/core/workflows/bkit-build.md` (Decision Pause step 6 `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS`, Step 9 `VERIFY_ATTEMPT` / `VERIFY_VERDICT` / `GATE_VERDICT` / `GROUP_BASE` blocks, Step 10's two `HOLISTIC_ATTEMPT` checks and `GATE_VERDICT` block, and Steps 13-14 `TEST_ATTEMPT` `counters derive` blocks) | `bkit loops next` in `.bkit/core/engine/commands/workflow/loops.ts` (reusing `gateRerunAtCounts`) and `holisticAttempt` on `OpenDecision` in `.bkit/core/engine/commands/workflow/open-decision.ts` | DELETE | Restores `attempt`, `gateVerdict` (`SKIPPED` and post-`Gate rerun` included), `loosened`, `repeatLine`, and `gateCommand` from persisted state in one engine call without workflow file probes. |
| All nine per-step `- **If** exit 81 → end turn, re-run this block.` lines in `.bkit/core/workflows/bkit-build.md` (Steps 7, 8, 9, 10, 12, 15, and 16) and duplicate workflow re-run prose in `.bkit/core/.bkit/workflows.md` (`§ Architectural Patterns` — `**Tests-lock wait**`, `:113`) | Header `**Commands:**` bullet (`:36`) in `.bkit/core/workflows/bkit-build.md` and `§ Header bullets` `**Commands**` row (`:244`) in `.bkit/core/.bkit/workflows.md` | DELETE | States the `exit 81` turn-end retry rule once in the shared Protocol header instead of repeating it on every test and push exit list in `bkit-build.md`, while preserving the machine 1-minute load-limit explanation in `.bkit/core/.bkit/workflows.md`. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Updated `1000-loops-next-unifies-build-fix-loops` (dual-path post-`Gate rerun` matching `summary.ts`) and `1000-step-9-shared-verify-and-holistic-remediation`. |
| `docs/deferrals.jsonl` | Existing `Exempt` `own-cycle` boundary rows `1000-strategy-label-cleanup-owned-by-907` and `1000-debug-test-loop-routing-owned-by-1013` remain current; added `scope-declared` row `1000-exit-81-dedup-outside-build-scope` for debug/ship `exit 81` deduplication. |
| `.bkit/core/.bkit/workflows.md` | Trim the duplicate workflow `exit 81` re-run prose in `§ Architectural Patterns` (`**Tests-lock wait**`, `:113`) while preserving the `#1225` load-limit explanation and `tests red`/`tests green` detail, and update `/bkit-build` Steps 8-10, 12-14, and `§ Decision Pause` (`:996-1026`) for `bkit loops next` and shared Step 9 remediation while preserving landed `#1001`/`#1155`/`#1180`/`#1216` docs (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Run `pnpm cli:sync` to add `### loops` (`bkit loops next`) and `openDecision.holisticAttempt` (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/instructions.md` | Keep retired history. Sync changed standing lines and preserve single-carrier local entries. |
| `scripts/gate/bkit-text-ceiling.json` | Read only. Follow Context’s word budget. |
| `docs/testing.md` | Add `loop-defs.test.ts` and update `loops.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, and `workflows.test.ts` (`:986`, adding `holisticAttempt`) in `§ Key test files`, plus `counter-prose-audit.test.ts` (`:803`) and `sensitive-files.test.ts` (`:806`, if wording names both passes) in `§ Counter derivation test coverage` and any earlier prose mentions of `workflow-shape.test.ts` / `local-gate-audit.test.ts`, preserving landed `#1001` / `#1155` / `#1216` descriptions. |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol counts and capability diagrams via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`. |

## Rollback Strategy

Code-only — `git revert` sufficient. `bkit loops next` writes no new `status.jsonl` event types, and Step 9 preserves both `build-plan-gaps-remediate` and `build-plan-gaps-remediate-holistic` step keys on disk, so runs started before or after the change leave standard `status.jsonl` rows that require no file migration on revert.

## Agent Execution Runbook

**Integration order.** Follow Context’s Group 3 stop procedure. Keep all 17 task numbers, group boundaries and required checks.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); existing assertions outside the new `TEST FIRST` blocks are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Build `bkit loops next`, align mid-loop resume and `decisions route`, and unify `bkit-build.md` fix loops

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Extract zero-cycle `loop-defs.ts`, implement `bkit loops next` for check and post-fix rounds across `verify`, `holistic`, and `tests`, and register `loopsCommand` in `COMMANDS` — gaps carried by TASK 6, TASK 7
  - **CREATE:** `.bkit/core/engine/commands/workflow/loop-defs.ts`: zero-command-import `FixLoop` (keeping `workflow: "build" | "debug"` and optional build-only routing metadata), `LOOPS` (`verify`, `holistic`, `tests`, `fix`, `soak`), `buildLoops`, `OTHER_FIX_TESTS`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep`
  - **READ:** `docs/architecture.md`: CLI command dispatch and `commands/registry.ts` boundaries
  - **READ:** `docs/security.md`: § Input validation and § Shell Injection (`runGit` argv safety)
  - **READ:** `docs/testing.md`: unit test conventions for `loop-defs.test.ts`, `loops.test.ts`, and `conventions.test.ts`
  - **READ:** `docs/data-schema.md`: `status.jsonl` record conventions
  - **READ:** `repeatTests` in `.bkit/core/engine/ledgers/status.ts`: current strategy-free repeated failing test extraction across `test-run` rows
  - **READ:** `stepBase` in `.bkit/core/engine/commands/workflow/step-base.ts`: commit baseline before a fix step's row
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: default `--bkit` binary path resolution
  - **READ:** `SOURCE_PATHS` in `.bkit/core/engine/commands/workflow/open-decision.ts`: code pathspecs, `checkoutOf`, `resolveGroupStartSha`, `runPlanPath`, and `decisionHeader`
  - **READ:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: step numbers for deriving `pauseStep`
  - **UPDATE:** `limitOf` in `.bkit/core/engine/commands/workflow/counters.ts`: export `limitOf` and import `fixTestStep`, `gatedCheckStep`, and `LOOPS` from `./loop-defs.js`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: import `fixTestStep` and `gatedCheckStep` from `./loop-defs.js`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: import `type FixLoop`, `LOOPS`, and `loopGateStep` from `./loop-defs.js`
  - **UPDATE:** `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: re-export `loop-defs.ts` symbols and export `loopsCommand` (`bkit loops next`) accepting `--file`, `--workflow` (default `build`, rejecting non-build loops `fix` / `soak`), `--loop`, `--group`, `--outbox`, and `--bkit`, deriving `groupBase` via `resolveGroupStartSha`, counting `SOURCE_PATHS` or `runPlanPath` diffs as post-fix progress (`#1216`), deriving `pauseStep` from `WORKFLOW_STEPS.build`, routing every exhausted allowance to `next: pause` regardless of `ask` / headless (`#1180`), returning `next: failure` on unrecognized check verdicts, and emitting zero strategy keys
  - **UPDATE:** `COMMANDS` in `.bkit/core/engine/commands/registry.ts`: register `loopsCommand`
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: replace `commands/workflow/loops.ts` with `commands/workflow/loop-defs.ts` in `HELPER_SOURCES` and add the planned convention test for `bkit loops next`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: add unit tests covering `continue`, `fix`, `pause` (under both `ask: true` and `ask: false` defaults, asserting `pauseStep` against `WORKFLOW_STEPS.build`), and `failure` (unrecognized verdict) across `verify`, `holistic`, and `tests`, `resolveGroupStartSha` rebased group-base resolution, post-fix code/plan-only/`Fixed: 0` routing, and CLI flag / workflow / status error validation including post-fix `git diff` failure throwing `CommandError`
  - **DONE WHEN:** `loop-defs.ts` preserves all five `LOOPS` entries with zero command-module imports, `bkit loops next` is registered in `COMMANDS` without ESM cycles (`pnpm exec tsx .bkit/core/engine/cli.ts loops next --help` exits 0), emits `next` (`continue|fix|pause|failure`), `attempt`, `gateVerdict` (`PASS|FAIL|SKIPPED`), `loosened`, `scope`, `repeatTests`, `repeatLine`, `--bkit`-resolved `gateCommand`, and pause fields (with `pauseStep` derived from `WORKFLOW_STEPS.build`) across `verify`, `holistic`, and `tests`, rejects unknown `--workflow`, non-build `--loop` (`fix`/`soak`), invalid `--group`, and missing red-gate `--outbox` with exit 2 (and missing status/rows with exit 3 / 4, plus throwing `CommandError` on post-fix `git diff` failures), and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/loop-defs.test.ts .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/conventions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loop-defs.test.ts` `loop-defs exports all five LOOPS entries and helpers with zero command-module imports` fails on `loop-defs.ts` being absent, missing `fix` / `soak` / `buildLoops`, or importing from `commands/workflow/`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine` fails on `bkit loops next --loop=verify` not being implemented, misrouting exhausted limits under `ask: false` to `failure`, not matching `pauseStep` to `WORKFLOW_STEPS.build`, ignoring `resolveGroupStartSha`, or omitting `--bkit`-resolved `gateCommand` / `repeatLine`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits` fails on `bkit loops next --loop=holistic` not treating 0-failure `CONCERNS` as clean, not fixing a red gate when `Fixable: false`, misrouting exhausted limits to `failure`, not matching `pauseStep` to `WORKFLOW_STEPS.build`, or miscounting `build-plan-gaps-remediate-holistic` rounds
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict` fails on `bkit loops next --loop=tests` not routing `stuck` / `worse` trends or used-up allowances under `ask: false` to `pause`, not matching `pauseStep` to `WORKFLOW_STEPS.build`, or not returning `failure` on an unrecognized test verdict
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` fails on post-remediation `bkit loops next` calls rejecting plan-only edits (`runPlanPath`), missing explicit `Fixed: 0` or no-diff pauses, or emitting wrong `pauseStep` (vs `WORKFLOW_STEPS.build`) / `pauseAttempt`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows` fails on unknown `--workflow`, `--loop=fix|soak` on build, invalid `--group`, or missing red-gate `--outbox` not exiting 2 (or missing `status.jsonl` / check rows not exiting 3 / 4, or post-fix `git diff` failure not throwing `CommandError`)
    - `.bkit/core/engine/commands/conventions.test.ts` `registered commands include bkit loops next with workflow conventions` fails on `loops` missing from `COMMANDS`, `loops.ts` remaining in `HELPER_SOURCES`, or `loop-defs.ts` missing from `HELPER_SOURCES`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Pin and implement mid-loop resume, sensitive-file `route: fix` Step 14 resume, post-`Gate rerun` recovery, and strategy-free output in `bkit loops next` — gaps carried by TASK 8
  - **READ:** `docs/testing.md`: unit test conventions for `loops.test.ts`
  - **READ:** `gateRerunAtCounts` in `.bkit/core/engine/commands/workflow/open-decision.ts`: shared pre-answer gate-rerun detection for in-session `Try again` pauses
  - **READ:** `gateRerunPause` in `.bkit/core/engine/commands/workflow/summary.ts`: dual-path `Gate rerun` detection covering both resumed `decisions route --rerun` (`decision-answer` `by: "rerun", q: 1`) and in-session `route: "retry"` `gateRerunAtCounts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: when verification recovery is non-null, emit `gateRerun: false` and `rerunFrom: null`; otherwise preserve existing routing except that a lone `rerun` answer since the latest counts, with no naming `build-decision` row, restores gate rerun from `gateRerunAtCounts` pre-answer state
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add the two distinct recovery-suppression and interrupted-rerun regressions from the matrix using real temporary Git repositories and persisted decision/status files, running the real route command before the interrupted-resume check
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: handle chronological mid-loop resume after `build-decision` `route: retry` (on `verify`, `holistic`, and `tests`), `build-decision` `route: fix` after `build-run-tests` (Step 14 sensitive-file `Fix now` approval, `#1155`), `build-failure-diagnose` before `build-failure-remediate`, and post-`Gate rerun` matching `summary.ts:249-313` (`build-group-gate` / `build-holistic-gate` after either a resumed `decisions route --rerun` `decision-answer` `by: "rerun", q: 1` before `build-decision` `route: verify | holistic` — including a mixed holistic pause settled after `decision-counts` — or an in-session `build-decision` `route: retry` where `gateRerunAtCounts` is `true`, returning `next: continue` on `PASS` and routing purely on round allowance on `FAIL`), emitting zero strategy keys on fresh and legacy `status.jsonl` logs
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: add mid-loop resume, sensitive-file `route: fix` resume, dual-path post-`Gate rerun` (including a resumed mixed holistic pause with `by: "rerun"`), and strategy-free output tests across `verify`, `holistic`, and `tests`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit loops next` restores `attempt`, `gateVerdict` (`SKIPPED|PASS|FAIL`), `loosened`, `scope`, `repeatLine`, and `gateCommand` across every mid-loop resume (including `route: retry`, sensitive-file `route: fix` after `build-run-tests`, and post-diagnose) and both post-`Gate rerun` paths (`by: "rerun"` resumed mixed pauses and in-session `gateRerunAtCounts`) of `verify`, `holistic`, and `tests` with zero strategy fields, `status resume` suppresses gate rerun during recovery and restores a lone rerun answer from pre-answer counts, both named `status.test.ts` regressions pass against real Git and persisted files, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/workflow/status.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume` fails on a resumed `verify` `retry` decision not returning `next: fix` with restored `attempt`, `gateVerdict`, `loosened`, `repeatLine`, and `gateCommand`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume suppresses gate rerun during verification recovery` fails on non-null verification recovery still printing a gate rerun or rerun origin, or ordinary resume losing its existing values
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume reruns the gate after a lone rerun answer before build-decision finish` fails on the persisted lone rerun answer preventing `gateRerun: true` before a naming build-decision row exists
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume` fails on a resumed `holistic` `retry` decision not returning `next: fix` with restored `attempt`, `gateVerdict`, `repeatLine`, and `gateCommand`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` fails on a same-attempt `PASS` gate row after either a resumed `by: "rerun"` mixed holistic `build-decision` row or an in-session `gateRerunAtCounts` `build-decision` row re-routing to `fix` or `pause` instead of `continue`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes` fails on `loops next --loop=tests` not returning `next: fix`, `attempt`, `gateVerdict: FAIL`, and `repeatLine` after `build-decision` `retry`, `build-decision` `fix` on `build-run-tests`, or `build-failure-diagnose`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs` fails on strategy keys appearing in `bkit loops next` output or legacy `strategy` rows causing an error

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Align `step-table.ts`, `decisions.ts` (`decisions route`), `open-decision.ts`, and `workflows.ts` with Step 9 holistic remediation and holistic `gateRerun` resume — gaps carried by TASK 9
  - **READ:** `docs/architecture.md`: workflow resume and decision state boundaries
  - **READ:** `docs/testing.md`: unit test conventions for `step-table.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, and `workflows.test.ts`
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: move `build-plan-gaps-remediate-holistic` to `number: 9, title: "Plan Gaps Remediate"`, keeping `resumeAt: "build-plan-tasks"` and preserving `resumePoint`'s `openTakeover` and `#1231` passing group-gate Step 7 resume
  - **UPDATE:** `runProgress` in `.bkit/core/engine/commands/workflow/step-table.ts`: match `input.step` ahead of `input.number` when provided (falling back to `input.number` when `input.step` is absent from `WORKFLOW_STEPS`) and keep `build-plan-gaps-remediate-holistic` ungrouped (`grouped = false`) at its post-group progress position
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove `else if (target === "build-plan-gaps-remediate-holistic") subStep = 8;` (`:1559`) so `decisions route` returns `{ step: "build-plan-gaps-remediate-holistic", number: 9, subStep: 1 }` while preserving `gateRerun` `subStep = 7` (verify) and `subStep = 4` (holistic)
  - **UPDATE:** `OpenDecision` in `.bkit/core/engine/commands/workflow/open-decision.ts`: add `holisticAttempt: number | null` and parse `Holistic attempt` in `openDecision` (`:1276-1291`)
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `holisticAttempt` to `start`'s `output.openDecision` help string
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: update existing holistic `retry` assertions (`:439-454, 487-499`) from `number: 10` to `number: 9` and add multi-group `runProgress` and `resumePoint` assertions for `build-plan-gaps-remediate-holistic`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: update existing holistic `retry` assertions (`:4551, 4788-4789`) from `number: 10` / `subStep: 8` to `number: 9` / `subStep: 1` and add the planned `decisions route` test
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: add test verifying `openDecision` parses `Holistic attempt` into `holisticAttempt`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: recover verify/holistic pauses with no resolvable verification commit and no `Fix now` / `Try again` answer independently of the folded `Source changed` header, emitting `recovery: true` without an allowance or plan tick
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: make `supersededPause` use `Holistic attempt` for holistic pauses and require a strictly later second for verification rows when the pause lacks an attempt header
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the distinct missing-commit recovery regression for both pause origins and both folded-header shapes using real Git, decision/status files and plan tick inspection
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: add the distinct same-attempt holistic and same-second headerless pause regression using real files and timestamps
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: update the strict `.toEqual` assertion on `r.json.openDecision` (`:695-710`) to include `holisticAttempt: null`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `resumePoint` places holistic `retry` decisions at Step 9 (`build-plan-gaps-remediate-holistic`) while `runProgress` keeps it ungrouped at its post-group position, `decisions route` emits `{ step: "build-plan-gaps-remediate-holistic", number: 9, subStep: 1 }` (and keeps `gateRerun` `subStep: 7 / 4`), `openDecision` parses `Holistic attempt` into `holisticAttempt` (documented in `workflows.ts`), the named missing-commit recovery test proves recovery with neither grant nor tick for both origins and folded-header shapes, the named supersession test preserves same-attempt holistic and same-second headerless pauses, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups` fails on `build-plan-gaps-remediate-holistic` reporting `number: 10` or `runProgress` formatting a multi-group holistic fix with `Group 1 of`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` fails on `decisions route` returning `number: 10` or `subStep: 8` for `build-plan-gaps-remediate-holistic`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision parses Holistic attempt from a holistic pause header for gateRerun resume` fails on `openDecision` omitting `holisticAttempt` when `Holistic attempt:` is present
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route recovers missing verification commits without an allowance or tick` fails on verify or holistic routing with an unresolved verification commit and no Fix now or Try again answer depending on the folded Source changed header, granting an allowance, ticking a task, or omitting recovery true
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision preserves same-attempt holistic pauses and same-second headerless pauses` fails on a same-or-lower holistic attempt or a verification row in a headerless pause's creation second hiding the open pause

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Unify `bkit-build.md` Steps 8, 9, 10, 12, 13, and 14 on `bkit loops next`, delete Step 10 sub-steps 8-11, resume read-backs, dead `Gate rerun` overrides, and all nine per-step `exit 81` lines, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow audit tests — gaps carried by TASK 10, TASK 11, TASK 12, TASK 13, TASK 14, TASK 15
  - **READ:** `.bkit/core/.bkit/authoring.md`: § Which Sections Apply, § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, and § Before You Save
  - **READ:** `docs/testing.md`: markdown-invariant test rules for `workflow-shape.test.ts`, `local-gate-audit.test.ts`, `counter-prose-audit.test.ts`, and `status-holes.test.ts`
  - **READ:** `.bkit/core/engine/checks/status-holes.ts`: step section and literal `--step=` contract derivation rules
  - **READ:** `.bkit/core/engine/commands/workflow/steps.test.ts`: `ROW_FIELDS` literal `--step=` fence parity checks
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: enforce `.bkit/core/.bkit/authoring.md` (complete sentences, one instruction per bullet without `;` chaining, conditions on their own lines never inside `()`, single-home wording) across all edited sections; route Steps 8, 9, 10, and 12 via `bkit loops next` (passing `--bkit="{BKIT}"` and `--outbox="{OUTBOX}"` on `verify` / `holistic`, holding `gateVerdict` as `GATE_VERDICT`, `loosened` as `VERIFY_LOOSENED`, `scope` as `SCOPE`, `repeatLine` as `REPEAT_LINE`, and `gateCommand` as `GATE_COMMAND` in Steps 8 and 10 and `gateVerdict` / `repeatLine` in Step 12 and Step 9 post-fix, holding `pauseAttempt` as `PAUSE_ATTEMPT` without ever writing bare `PAUSE_ATTEMPT` prose tokens, clearing `PAUSE_LOOP` whenever `pauseLoop` is `null`, on `continue`, on Decision Pause step 6 exit, and before non-loop pauses `CHALLENGE` at Step 11 sub-step 6 and `UNPROVEN` at Step 15 sub-step 1, and using `--attempt={PAUSE_ATTEMPT}` in Decision Pause step 2); merge holistic remediation into Step 9 using `{GROUP_FLAG}` on `loops next` fences and declarative non-`**If**` mode wording (`For verify` / `For holistic` for `Context:` / `Read:` / `Create:` and optional `{REPEAT_LINE}` / `{GATE_COMMAND}` / `{SCOPE}` lines) to stay comfortably under `< 14` condition lines, guarding the loosened-test restore branch on BOTH `LOOP = verify` and `VERIFY_LOOSENED != none`, keeping literal fenced `--step=build-plan-gaps-remediate` and `--step=build-plan-gaps-remediate-holistic` (`--number=9`), two separate `Create:` lines, helper-fallback `--who="{HELPER_WHO}"`, sensitive-file `Read:` within 4 lines of ``Invoke `@bkit-build-plan-gaps-remediate` ``, and `Code failure: NEXT_STEP` headers; update `**Limits:**` (`:113`) and `Failure Path` (`:143, 145`) for `#1180` (dropping `--max-exceeded` and `counters route` references); drop dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides in Decision Pause step 6 (`:355-356`); delete Step 10 sub-steps 8-11, Step 8 sub-step 10's eight-way route, both `GATE_VERDICT` resume read-backs, both `HOLISTIC_ATTEMPT` resume checks, and all nine per-step `exit 81` lines (`:738, 790, 831, 914, 992, 1165, 1276, 1309, 1418`, routing both `tests green` sites on `exit 0 or 1` / `Else` so `exit >= 2` never shadows `81` and keeping Step 16 sub-step 6's `**CI wait turn-loop**`); hold `holisticAttempt` in `Open decision` step 1; and restore unheld `TEST_ATTEMPT` / `{REPEAT_LINE}` in Steps 13-14 via `bkit loops next --loop=tests` while preserving Step 14's `INVOCATION` and `APPROVED_SENSITIVE` lines
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: trim the duplicate workflow `exit 81` re-run sentence in `§ Architectural Patterns` (`**Tests-lock wait**`, `:113`) while preserving the `#1225` machine 1-minute load-limit explanation, `tests red`/`tests green` mention, and subagent retry note
  - **UPDATE:** `.bkit/instructions.md`: follow the catalog rules above and preserve the retirement and carrier repairs in Tasks 13–14
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: replace Gate rerun step 1's claim that the pause stays OPEN with the lone-rerun-answer, no-build-decision resume path covered by Task 2's dedicated test
  - **READ:** `scripts/gate/bkit-text-ceiling.json`: historical reduction completed. Preserve the current limits under Q75.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three planned tests covering `bkit loops next` routing (no re-read or re-decision, literal Step 9 `--step=` fences, preserved helper-fallback / sensitive-file / `NEXT_STEP` lines), Steps 8/9/10 condition occurrences (`< 26`, `< 19`, `< 27`) and condition lines (`< 26`, `< 14`, `< 24`), and deletion of Step 10 sub-steps 8-11, resume read-backs, and dead `Gate rerun` overrides; update `Decision Pause` `gateRerun` (`:730-744`) AND `bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route` (`:3769-3785`, updating title and removing deleted `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` regex assertions while keeping `decisions route` delegation and `Step 8 sub-step 7` / `Step 10 sub-step 4` jump checks), `sharedStepNumbers` (`:1259-1264`), Step 8/9/10/12 shape assertions (`:1388-1508`), current no-strategy routing assertions, `fix loops ask only when the last round made no progress` (`:2999-3008`), `rendered build planned-test lock` (`:3248-3263`, `toHaveLength(4)` → `3`), and `build gaps-fix source checks` (`:3391-3558`, preserving `verifyTickCommittedAtBoundary` while checking `bkit loops next` replaces hand-written `branches scan-diff`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: add the two planned tests enforcing single-home `exit 81` in `bkit-build.md` / `.bkit/core/.bkit/workflows.md` (covering all 9 sites and non-shadowed `tests green` routes) and `loops next` `--bkit`-resolved `Group gate` / `Holistic gate` command generation; update `:297, 397-487, 622-744`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: add the planned test and update `named`, `counterNames`, `9. holistic loop wiring`, and `10. unattended loops and used-up limits` (`:240-257, 402-468, 801-821, 876-890`) for `bkit loops next`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: update `:224-234` and `:281-296` for unified Step 9 (`plan-tasks` + single unified Step 9 `gaps-remediate` invocation, updating `:287` from `toBeGreaterThanOrEqual(3)` to `toBeGreaterThanOrEqual(2)` or verifying every `Read:` line inside Step 9's `Invoke` block carries `prior build-decision-{RUN}-*.md holding owner sensitive-file Fix now`)
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add a holistic Step 9 branch regression check confirming `evidenceHoles: []` and `unexpected: []` (Step 8 sub-step 6's `→ sub-step 9` jump tags Step 8's `bkit loops next` as `branch: true` in `status-holes.ts:264, 666-677`, keeping replay `CLEAN`), and update `reports an untaken route arm as unexercised` (`:1549-1573`) to assert against another real branched call in `bkit-build.md` now that Step 12's `counters route` is replaced by unconditional `bkit loops next`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** Steps 8, 9, 10, and 12 in `.bkit/core/workflows/bkit-build.md` follow `run → finish → loops next → follow next` with zero steps re-reading or re-deciding values `loops next` printed, Step 8 has `< 26` condition occurrences and `< 26` lines, Step 9 has `< 19` condition occurrences and `< 14` lines, Step 10 has `< 27` condition occurrences and `< 24` lines (with sub-steps 8-11, both `HOLISTIC_ATTEMPT` checks, both `GATE_VERDICT` read-backs, and dead `Gate rerun` overrides removed), `exit 81 → end turn, re-run` appears once in `bkit-build.md` (`:36`), Gate rerun step 1 describes the lone-answer interruption path, the workflow count stays within Context’s unchanged ceiling, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` fails on `bkit-build.md` missing `loops next` calls or still re-deciding verdicts, limits, or `repeatTests` in prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1` fails on Step 8 having `>= 26` occurrences or `>= 26` lines, Step 9 having `>= 19` occurrences or `>= 14` lines, or Step 10 having `>= 27` occurrences or `>= 24` lines
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides` fails on Step 10 still containing holistic remediation sub-steps, `HOLISTIC_ATTEMPT` checks, `GATE_VERDICT` read-backs, or Decision Pause step 6 still assigning `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS`
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists` fails on `bkit-build.md` still repeating `exit 81 → end turn, re-run` in step exit lists, shadowing `81` with `exit >= 2`, or `.bkit/core/.bkit/workflows.md` retaining the duplicate workflow re-run sentence
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` fails on `bkit loops next` not producing the exact `--bkit`-resolved `Group gate` and `Holistic gate` `tests run` commands or Step 9 not passing `{GATE_COMMAND}`
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points, exhausted-limit pauses, and attempt counters live` fails on `bkit-build.md` still calling `counters route`, missing `loops next`, routing exhausted limits to `Failure Path`, or dropping `build.verify` / `build.holistic` / `build.tests` / `VERIFY_ATTEMPT` / `HOLISTIC_ATTEMPT` / `TEST_ATTEMPT` coverage

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Update `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md`, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors — gaps carried by TASK 16
  - **READ:** `docs/deferrals.jsonl`: the four `1001-build-engine-routes-challenge-low` keys named in Success Criteria, currently triaged into this issue
  - **UPDATE:** `docs/deferrals.jsonl`: after the four distinct regression tests pass, close those four existing keys through the supported append-only ledger command with their test evidence, as required by the newer ledger-check issue comment
  - **READ:** `docs/architecture.md`: `dist/` compilation and host-mirror rendering boundaries
  - **READ:** `docs/technology.md`: build, Prettier, table-check, and Vale conventions
  - **READ:** `.bkit/core/.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `.bkit/core/engine/tools/cli-doc.ts`: generated region contract for `.bkit/core/.bkit/cli.md`
  - **READ:** `.bkit/core/engine/render/trackers.test.ts`: `none`-tracker workflow snapshot test
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `/bkit-build` Steps 8, 9, 10, 12, 13, 14 and `§ Decision Pause` (`:996-1026`) to document `bkit loops next` and shared Step 9 remediation while preserving landed `decisions route`, `#1180` exhausted-limit pause, `#1216` folded task ticking and plan-only progress, and `#1155` Step 14 `Approved sensitive files` prose
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` to add `### loops` (`bkit loops next`) and `openDecision.holisticAttempt`
  - **UPDATE:** `docs/testing.md`: document the four new resume regressions in the existing command test inventory, including the two `status.test.ts` cases and the real local Git/filesystem boundary coverage
  - **UPDATE:** `docs/testing.md`: add `loop-defs.test.ts` and update `loops.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, and `workflows.test.ts` (`:986`, adding `holisticAttempt` to its `openDecision` description) in `§ Key test files`, plus `counter-prose-audit.test.ts` (`:803`) and check `sensitive-files.test.ts` (`:806`, if wording names both passes) in `§ Counter derivation test coverage` (and any earlier prose references to `workflow-shape.test.ts` / `local-gate-audit.test.ts`), while preserving landed `#1001`, `#1155`, `#1216`, and five-loop (`verify`, `holistic`, `tests`, `fix`, `soak`) documentation
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:sync` after `.bkit/core/.bkit/*.md` updates
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh embedded capability diagram symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `node dist/cli.js help >/dev/null`, `node dist/cli.js loops next --help >/dev/null`, `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, `pnpm bkit:test:file .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts`, `pnpm bkit:text:ceiling check`, `node dist/cli.js upgrade`, `node dist/cli.js check` (zero `DRIFT DETECTED`), `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (run as the final graph refresh after any `pnpm bkit:generate` call from `.bkit/core/prompts/bkit-build-plan-tasks.md:123` and before `steps finish`), and `pnpm bkit:gate:static-unit-integration` all exit 0
  - **TEST FIRST:** n/a — documentation, generated CLI and capability catalogs, render snapshots, compiled `dist/` output, and regenerated host mirrors

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Repair command fixtures

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Distinguish an empty fix from a source edit
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 1 and the evidence for decision Q2
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: Use an excluded non-plan path for the no-change branch and type the fixture keys. Preserve source and plan edits, absent and zero fixed counts, and both loops. Leave `SOURCE_PATHS` intact.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff` fails on a no-change fix continuing or a real edit being ignored — TASK 1’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Verify invalid input through the dispatcher
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 2 and the evidence for decision Q3
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: Retain every invalid input and missing-row assertion. Check exit 2 and `[bkit-loops] post-fix git diff failed` for the invalid commit through the dispatcher. Preserve handler errors.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows` fails on a wrong exit or missing diagnostic for any invalid invocation — TASK 1’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Exercise gate reruns with one engine-owned question
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 3 and the evidence for decision Q4
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: Remove the authored duplicate Q1. Keep the engine-owned question, persisted counts, both answer paths, both loops and green and red gate outcomes at each allowance boundary.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` fails on a green rerun pausing or a red rerun ignoring the round allowance — TASK 2’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 8 end -->

<!-- bkit:task 9 start -->

- [x] **TASK 9:** Start reruns with an unanswered question
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 4 and the evidence for decision Q5
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: Leave the gate-only loop unanswered before `--rerun`. Keep the answered retry case, Step 9 sub-step 1 and both rerun destinations (Step 8 sub-step 7 and Step 10 sub-step 4). Check the existing counts-based resume failure with a real verification commit.
  - **DEPENDS ON:** 3
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` fails on a wrong retry destination, a lost gate rerun or an extra allowance — TASK 3’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 9 end -->

<!-- bkit:task 17 start -->

- [x] **TASK 17:** Persist valid gate-only pauses at both allowance boundaries
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-gaps-remediate-2-1-log.md`: retain the original and takeover failures and distinguish the predicted holistic mismatch
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: gate-only counts at lines 321–329
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: In the named case only, persist Source changed and Gate exclusively in counts with Try again and Stop. Use one completed holistic repair before verification attempt 2 and align both gate rows with their verification attempt. Keep product and helpers unchanged.
  - **DEPENDS ON:** 8
  - **DONE WHEN:** All twelve combinations of verify or holistic, owner or rerun, and PASS/1 → continue, FAIL/2 → fix or FAIL/1 → pause pass with valid persisted data.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` fails on a green rerun pausing or a red rerun ignoring its allowance — TASK 8’s test, taken over to repair only its persisted fixture

<!-- bkit:task 17 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Verify workflow contracts and restore the instruction catalog

<!-- bkit:task 10 start -->

- [x] **TASK 10:** Separate eligibility from routing decisions
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 5 and the evidence for decision Q6
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: Check pre-routing gate eligibility independently. Reject repeated verdict, limit and repeat-test decisions after `loops next`. Verify both Step 9 finish commands, the quoted `NEXT_STEP`, helper identity, sensitive-file decision reads and Step 14 `APPROVED_SENSITIVE` handoff.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` fails on lost permissions or eligibility checks, missing command bindings or duplicate routing — TASK 4’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [x] **TASK 11:** Locate the first step at its actual heading depth
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 6 and the evidence for decision Q7
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: Match the existing Step 1 heading and keep the header-only exit 81 rule, all nine sites, both green checks and the ban on shadowing exit 81.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in none of its nine test or push exit lists` fails on a missing, duplicated or shadowed exit 81 rule — TASK 4’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 11 end -->

<!-- bkit:task 12 start -->

- [x] **TASK 12:** Validate executable gate commands and their labels separately
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 7 and the evidence for decision Q8
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-tests-green-1-2.md`: preserve the original failure and record the new test-first result separately
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: Parse both commands against the registered flags. Check resolved executable, gate, base, step, log, attempt, workflow, status and pass scope. Verify both labels and the actual command handoff in Step 9 Context.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** The named test passes with every listed expectation and the original behavior intact.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` fails on unsupported flags, wrong gate scope or a missing command or label in the handoff — TASK 4’s test, taken over to repair the fixture or assertion boundary

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Keep the question-reset instruction in one place
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 8 and the evidence for decision Q9
  - **UPDATE:** `.bkit/instructions.md`: Move the remaining debug-only `workflow-question-no-reset` wording to the local debug inventory. Keep count, grant and recovery behavior unchanged.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** The existing carrier threshold test passes unchanged.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `every clause reaches the cut-off of one surface it applies to` fails on a single-carrier active shared clause

<!-- bkit:task 13 end -->

<!-- bkit:task 14 start -->

- [x] **TASK 14:** Preserve retired strategy history
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 9 and the evidence for decision Q10
  - **UPDATE:** `.bkit/instructions.md`: Restore the fully retired `workflow-strategy-held` record from the pre-repair catalog. Preserve current repeat-test carriers and omit strategy fields from active commands.
  - **DEPENDS ON:** 4
  - **DONE WHEN:** Both retirement tests pass unchanged and instruction synchronization reports no drift.
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `the removed clauses stay on record, and the cut-off skips them` fails on lost retirement records
    - `.bkit/core/engine/tools/instructions.test.ts` `retired strategy clauses stay recorded and synced carriers match instructions.md` fails on a missing retired strategy clause or carrier drift

<!-- bkit:task 14 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Repair routing, align audits and validate the complete build

<!-- bkit:task 15 start -->

- [x] **TASK 15:** Repair round routing, align existing audits and replay both branches
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 10 and the evidence for decision Q11
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/manual-finish-1.md`: reconcile the 30 distinct failures against the repaired behavior. Keep all names and behavioral coverage. Stop on a remaining product defect or protected change.
  - **READ:** `.bkit/core/engine/commands/workflow/step-base.ts`: preceding-step resolution and fallback behavior
  - **READ:** `tests/fixtures/loop-router.ts`: persist real commits and chronological rows for both rerun paths
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: implement Q75 repair criteria and post-fix rules. Preserve executable metadata, dispatch diagnostics, earlier recovery cases and test limits.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: add the cases below without editing locked cases
  - **READ:** `.bkit/authoring.md`: apply all applicable sections and Before You Save. Run `pnpm instructions:show --file bkit-build.md` first.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: repair Limits and Step 4. Keep Step 9 gate labels conditional, repeat input exact and resume reads separate from routing.
  - **UPDATE:** `.bkit/instructions.md`: synchronize only affected catalog entries with `pnpm instructions:sync` as needed
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: Check both Step 12 route-arm evidence and recorded calls outside numbered steps. Preserve the separate two-branch Step 9 replay. Preserve gate eligibility, grants, pause clearing, interruption recovery, on-disk handoff, permissions and status evidence. Check Step 4 pause clearing and the Limits contract against actual behavior. Keep all recorded tests locked outside the tests step.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: retain the existing grant case, add the caller checks and review 17 cases for step numbers, limits, reruns, recovery, progress and repeat inputs. Retain the Limits assertion unchanged.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: review 10 cases for gate command scope, labels, bases, pass history, helper retries, exit 81 and close recovery. Keep all nine sites and both green checks.
  - **READ:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: verify the corresponding Task 4 contract and retain all existing behavioral coverage
  - **UPDATE:** `.bkit/core/engine/audits/workflows/sensitive-files.test.ts`: prove that plan execution and both shared remediation branches retain earlier owner approval after a later decision. Assert the common read and both branch inputs separately.
  - **DEPENDS ON:** 10, 11, 12, 13, 14
  - **DONE WHEN:** The affected workflow audits and both replay branches pass without weakening checks, changing unrelated prose or adding strategy reads. Both loops ignore stale reruns after a matching fix. A prior repair cannot override a newer check. Test both answer paths, intermediate source and plan commits, no work, missing and zero Fixed, failed comparisons, empty and repeated names, both ask modes and exact allowance boundaries. Preserve all twelve Task 17 outcomes. Limits names the sole grant, Step 4 clears stale state, only red commands reach both repair branches, and Step 14 resumes at a fresh Step 12. Keep helper identity, sensitive approval reads, condition budgets and all interruption safeguards.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `latest matching repair supersedes a gate rerun in both build loops` fails on a stale rerun overriding the later repair for either answer path, or a foreign group or attempt deciding this round
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix progress includes intermediate commits since the preceding step` fails on lost source or plan work before the repair parent, unrelated logs counting as work, or Fixed 0 continuing
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix comparison errors survive an empty diff and Fixed 0` fails on a missing baseline or failed source or plan comparison being reported as no change or success
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `only tests pause early on stuck or worse progress` fails on an early trend pause in verify or holistic, or a missed tests pause under either ask setting
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `repeatLine preserves the Repeat tests prefix and ordered names across resume` fails on a changed prefix, missing names, or a nonempty line without repeats
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Limits line names decisions route as the allowance grant` fails on a missing grant command or a direct counter grant (existing test, unchanged: the `it("bkit-build Limits line names decisions route as the allowance grant")` case in `workflow-shape.test.ts`)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan review clears a stale loop before entering Decision Pause` fails on Step 4 inheriting a previous loop, question offset or loop flags
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests` fails on a passed or skipped command reaching a helper, a missing red command or a stale test result routing after repair
    - `.bkit/core/engine/checks/status-holes.test.ts` `holistic Step 9 replay accounts for both remediation branches` fails on missing or unexpected evidence for valid verify and holistic routes
  - **TEST EXCEPTION:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `latest matching repair supersedes a gate rerun in both build loops` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix progress includes intermediate commits since the preceding step` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `post-fix comparison errors survive an empty diff and Fixed 0` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `only tests pause early on stuck or worse progress` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `repeatLine preserves the Repeat tests prefix and ordered names across resume` — the Q78 manual repair turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Limits line names decisions route as the allowance grant` — an existing, unchanged test; the Q78 manual repair restores the Limits grant it checks before Group 4 starts, and its failing output is recorded in `manual-finish-2.md`, committed before the fix (owner, 2026-12-24)
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `plan review clears a stale loop before entering Decision Pause` — the Q78 manual repair pins the Step 4 reset and turns it green before Group 4 starts; its failing output is recorded in `manual-finish-2.md`, committed before its fix (owner, 2026-12-24)

<!-- bkit:task 15 end -->

<!-- bkit:task 16 start -->

- [x] **TASK 16:** Verify the complete change and refresh the documentation
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-1-2.md`: gap 11 and the evidence for decision Q12
  - **UPDATE:** `docs/testing.md`: Finish Task 5’s catalog, documentation and generated-output checks using the worktree build. Keep full logs, distinguish failures of this change from unattributed tracker, clock and pack failures, and close the four deferred cases only with passing evidence.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: document the Q75 caller trace, progress errors, scope, grants and resume boundaries
  - **READ:** `.bkit/core/.bkit/cli.md`: verify `bkit loops next --file="{STATUS}" --workflow=build --loop={LOOP}` with `--group={GROUP}` only for verify and `--outbox="{OUTBOX}" --bkit="{BKIT}"` for verify and holistic. Keep the flag surface unchanged. Confirm `bkit decisions route` remains the grant command.
  - **READ:** `.bkit/version`: after approval, use only the feature build and `node dist/cli.js`. First merge local `dev` with `bkit branches sync --merge`, then run the upgrade migration (`node dist/cli.js upgrade`), which carries the `bkit.workflows.tasks` → `bkit.workflows.plan.tasks` rename. Then run Task 5’s sync and build checks and `pnpm bkit:generate`, which regenerates the Build copies and their hashes after the merge. Review `dist/commands/workflow/loops.js`, `.bkit/{cli,workflows}.md`, `.agents/{skills,plugins/bkit/skills}/bkit-build/SKILL.md`, `.{claude,cursor,opencode}/commands/bkit-build.md`, `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` and matching managed SHA-256 hashes in `.bkit/version`. Verify the capability outputs in Task 5, zero drift on a second sync, unchanged unrelated hashes and Context’s word budget. Never hand-edit generated copies.
  - **DEPENDS ON:** 5, 15
  - **DONE WHEN:** Task 5’s named checks, full required gate, generated outputs and zero-drift checks pass. Record measured savings and outstanding failures accurately.
  - **TEST FIRST:** n/a — documentation, generated outputs and final validation of the preceding tests

<!-- bkit:task 16 end -->

<!-- bkit:task 18 start -->

- [x] **TASK 18:** Close the four deferred findings and finish the test inventory
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-4-2.md`: both `TASK 16` lines of the Identified Gaps Log
  - **UPDATE:** `docs/deferrals.jsonl`: close each of the four `1001-build-engine-routes-challenge-low-*` keys (`...-decisions-ts-1316-60e22347`, `...-status-ts-977-461d23d3`, `...-bkit-build-md-75-347c4673`, `...-open-decision-ts-898-7baf98a1`) with `bkit ledgers append` under the same key. Cite each key's passing regression test, by file and test name, as the evidence. Never hand-edit the ledger.
  - **UPDATE:** `docs/testing.md`: add `holisticAttempt` to the `openDecision` description in the `commands/workflow/workflows.test.ts` row. In the `commands/workflow/open-decision.test.ts` row, document the `holisticAttempt` extraction and name the regression test `openDecision preserves same-attempt holistic pauses and same-second headerless pauses`.
  - **DEPENDS ON:** 16
  - **DONE WHEN:** `bkit ledgers query --ledger=deferrals` shows each of the four keys closed with its test evidence. `docs/testing.md` names `holisticAttempt` in both rows and the fourth open-decision regression test. The four regression tests pass.
  - **TEST FIRST:** n/a — ledger rows and documentation only; the four regression tests already exist and pass

<!-- bkit:task 18 end -->

<!-- bkit:task 19 start -->

- [x] **TASK 19:** Refuse a verify or holistic pause file that has no attempt line
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-gaps-remediate-holistic-2-1-log.md`: Gap 2, the pause fixture with no attempt header
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: `checkProblem` and every caller of it (`decisions check`, `decisions apply`, `openDecision` settling)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.ts`: the rule that `bkit decisions check` reports: a `From: verify` file with no `Verify attempt:` line, or a `From: holistic` file with no `Holistic attempt:` line, gets a `problem` naming the missing line. Files with any other `From:` are unchanged.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: `decisions check` exits 6 on that problem. Update the `check` summary and the `problem` output help.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the attempt line to existing verify or holistic pause fixtures that the new rule refuses. Change no assertion.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: the same fixture change, where needed
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the same fixture change, where needed
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: the same fixture change, where needed
  - **UPDATE:** `docs/testing.md`: name the new test in the `commands/workflow/decisions.test.ts` row
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate the `decisions check` entry with `pnpm cli:sync`
  - **DEPENDS ON:** 18
  - **DONE WHEN:** `bkit decisions check` exits 6 with a `problem` naming `Verify attempt:` on a `From: verify` file without it, and naming `Holistic attempt:` on a `From: holistic` file without it. Both files pass once the line is present. A `From: challenge` file without either line still passes. Every existing test passes with no assertion changed, and `dist/` and `.bkit/core/.bkit/cli.md` are rebuilt.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions check refuses a verify or holistic pause without its attempt line` fails on `decisions check` passing a `From: verify` file with no `Verify attempt:` line or a `From: holistic` file with no `Holistic attempt:` line

<!-- bkit:task 19 end -->

<!-- bkit:group 4 end -->

<!-- bkit:group 5 start -->

### TASK GROUP 5: Planned tests the build took over

<!-- bkit:task 20 start -->

- [x] **TASK 20:** Take over `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` from TASK 17
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` fails until TASK 19's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 17 at blob a5cccd3ae255b6e80eac6f4b3926acc4bf8436ed

<!-- bkit:task 20 end -->

<!-- bkit:task 21 start -->

- [x] **TASK 21:** Take over `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` from TASK 9
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps` fails until TASK 19's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 9 at blob 7ac8eeac8436b2aad9998f8666516f4effb395ab

<!-- bkit:task 21 end -->

<!-- bkit:task 22 start -->

- [x] **TASK 22:** Take over `latest matching repair supersedes a gate rerun in both build loops` from TASK 15
  - **DEPENDS ON:** 19
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/loops.test.ts` `latest matching repair supersedes a gate rerun in both build loops` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `latest matching repair supersedes a gate rerun in both build loops` fails until TASK 19's code exists: build-plan-tasks in group 4 changed the recorded planned test from TASK 15 at blob 9e7da90983222a98124832dbaac657b982c3832f

<!-- bkit:task 22 end -->

<!-- bkit:group 5 end -->

<!-- bkit:group 6 start -->

### TASK GROUP 6: Challenge round 1 findings

<!-- bkit:task 23 start -->

- [x] **TASK 23:** A build interrupted after Gate rerun step 1's `decisions route --rerun` and before `steps finish --step=build-decision` resumes into the Gate rerun steps, re-runs `decisions route --rerun`, which exits 2 on the now-settled pause, and ends in the Failure Path instead of re-running the gate
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1813` · **Round:** 1
  - **DONE WHEN:** Re-running `decisions route --rerun` on a pause whose only `decision-answer` since its latest `decision-counts` row is the engine's `by: "rerun"` Q1 answer, and which no `build-decision` row names, exits 0 and prints `route` / `record` = the pause's `From`, the resume `step` (`build-plan-verify` for verify, `build-plan-verify-holistic` for holistic) and `subStep` (Step 8 sub-step 7 for verify, Step 10 sub-step 4 for holistic) and `gateRerun: true`, writes no second `decision-answer` row and grants no allowance; the resumed run reaches the gate re-run. `.bkit/core/engine/commands/workflow/status.test.ts` `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` fails on the second `decisions route --rerun` (run right after `status resume` prints `gateRerun: true`, for `verify` and `holistic`) exiting 2 instead of 0 with `record` = `from`

<!-- bkit:task 23 end -->
<!-- bkit:task 24 start -->

- [x] **TASK 24:** Under machine load past the host wait budget, a group gate, holistic gate, final test run, `tests red` / `tests green` audit or close push exits 81, matches its step's explicit `Else → Failure Path` route, and an unattended build ends in the Failure Path instead of ending the turn and re-running the block
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:830` · **Round:** 1
  - **DONE WHEN:** `bkit-build.md` states once, in header `Commands`, that exit 81 ends the turn and re-runs the block before any step `Route` (its `Else` included) is matched, with no per-step 81 line restored, so all nine routed test and push blocks (the `branches push --mode=feature --require-ci` close push included) re-run on 81 and still take the Failure Path on any other unlisted exit. `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md exit 81 re-run outranks every step route Else` passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md exit 81 re-run outranks every step route Else` fails because header `Commands` states no precedence of the 81 re-run over a step `Route` while each of the eight routed test and push blocks still ends in `Else → Failure Path`

<!-- bkit:task 24 end -->

<!-- bkit:task 25 start -->

- [x] **TASK 25:** Take over the Task 23 test and correct its expected resume step names
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-6-2.md`: the Task 23 gaps
  - **READ:** `.bkit/core/engine/commands/workflow/step-table.ts`: the resume `step` names `decisions route` prints for a gate re-run
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: in the Task 23 test, expect `step` = `build-plan-verify` (verify) and `build-plan-verify-holistic` (holistic). Keep every other check: exit 0, `route` / `record` = `From`, `subStep` 7 and 4, `gateRerun: true`, no second `decision-answer` row, no `allowance-granted` row and no `build-decision` row.
  - **DEPENDS ON:** 23
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/status.test.ts` `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` expects the resume step names the engine prints, runs both the verify and holistic cases and all their checks, and passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer` fails on the repeated `decisions route --rerun` printing a `step` other than `build-plan-verify` (verify) or `build-plan-verify-holistic` (holistic), exiting non-zero, or writing a second answer, an allowance or a `build-decision` row

<!-- bkit:task 25 end -->

<!-- bkit:task 26 start -->

- [x] **TASK 26:** Take over the Task 24 test and correct its routed block count to nine
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-6-2.md`: the Task 24 gaps
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: in the Task 24 test, expect nine routed test and push blocks ending in `Else → Failure Path`, the `branches push --mode=feature --require-ci` close push included. Keep the header `Commands` precedence check and the check that no block restores its own exit 81 line.
  - **DEPENDS ON:** 24
  - **DONE WHEN:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md exit 81 re-run outranks every step route Else` expects nine routed blocks, keeps both other checks, and passes.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md exit 81 re-run outranks every step route Else` fails on a count other than nine routed `Else → Failure Path` blocks, a missing header precedence sentence, or a block that restores its own exit 81 line

<!-- bkit:task 26 end -->

<!-- bkit:group 6 end -->

<!-- bkit:group 7 start -->

### TASK GROUP 7: Challenge round 2 findings

<!-- bkit:task 27 start -->

- [x] **TASK 27:** A red-gate pause stopped automatically under default `ask: false` or headless CI (`decisions apply --by=headless`), then resumed into Gate rerun and interrupted between `decisions route --rerun` and `steps finish --step=build-decision`, fails to recover: `status resume` prints `gateRerun: false`, `decisions route --rerun` exits 2, and a CI-stopped `ask: true` run falling into Decision Pause step 6 `decisions route` grants an extra loop allowance without owner approval
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:436` · **Round:** 2
  - **DONE WHEN:** Both `interruptedGateRerun` (`.bkit/core/engine/commands/workflow/decisions.ts:431-436`) and `status resume` (`.bkit/core/engine/commands/workflow/status.ts:1192-1195`) exclude automatic `Stop` rows (`isAutomaticStop` exported from `.bkit/core/engine/commands/workflow/open-decision.ts:285`) when checking whether the pause's only effective `decision-answer` since its latest `decision-counts` row is `by: "rerun"` for `q: 1` (still returning non-matching when only an automatic `Stop` row exists or when an owner/non-stop answer exists). After `decisions apply --by=headless` writes an automatic `Stop` and a live `decisions route --rerun` is interrupted before `steps finish --step=build-decision`, `status resume` restores `gateRerun: true, rerunFrom: <from>` and a repeated `decisions route --rerun` exits 0 with `gateRerun: true`, `record: <from>`, no second `rerun` answer row and no `allowance-granted` row.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop` fails on `status resume` printing `gateRerun: false, rerunFrom: null` and the second `decisions route --rerun` exiting 2 when `decisions apply --by=headless` wrote an automatic `Stop` row before the first live `decisions route --rerun` (for `verify`, `holistic` and `tests`)

<!-- bkit:task 27 end -->
<!-- bkit:task 28 start -->

- [x] **TASK 28:** `bkit-auto` Step 1 `runs context` exits 80 when `gh` is missing or unauthenticated, and the header `Commands` rule now routes exit 80 to a non-existent `gh MCP fallback` section instead of the `Failure Path`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-auto.md:36` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/workflows/bkit-auto.md:36` (and all five rendered host mirrors) carries `.bkit/instructions.md:2736`'s second `workflow-commands` variant — keeping `exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included, unless the block's **Route** names its own exit 81 route` and omitting `exit 80 → mapped MCP tool (**gh MCP fallback**);` — matching `bkit-auto.md:48` (`**External tools:**`), with no `gh MCP fallback` reference anywhere in `bkit-auto.md` and `scripts/gate/bkit-text-ceiling.json` lowered via `bkit-text-ceiling.mjs lower` if the removed words drop the workflow total below the ceiling.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` `bkit-auto Commands bullet omits gh MCP fallback and exit 80 routing` fails on `.bkit/core/workflows/bkit-auto.md:36` containing `exit 80 → mapped MCP tool (**gh MCP fallback**);` even though `bkit-auto.md` has no `gh MCP fallback` section

<!-- bkit:task 28 end -->
<!-- bkit:task 29 start -->

- [x] **TASK 29:** After an interrupted gate rerun is superseded by a later verification (for example via `verificationRecovery`), `status resume` still scans the old `by: "rerun"` row without matching `openDecision`, emitting a phantom `gateRerun: true` that breaks resume on any later pause (`decisions route --rerun` exits 2) and misroutes an open holistic takeover to Step 7 when no pause is open
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/status.ts:1171` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/status.ts:1171-1201` enters its interrupted-gate-rerun lookup only when `open !== null` and scopes the `decision-answer`, `decision-counts` and `build-decision` artifact checks to `open.file` (matching by basename or normalized path, consistent with `decisions.ts:427`), so a superseded pause whose `by: "rerun"` row never got a `build-decision` `step-done` row never sets `gateRerun: true` when `open` is `null` or names a later pause file.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume ignores an unfinished rerun answer from a superseded pause when no pause or a newer pause is open` fails on `status resume` printing `gateRerun: true, rerunFrom: "verify"` after `build-decision-1-1.md`'s interrupted `by: "rerun"` pause is superseded by a higher-attempt `build-plan-verify` row, both with no open pause and with a newer `From: challenge` pause `build-decision-1-2.md` open

<!-- bkit:task 29 end -->
<!-- bkit:task 30 start -->

- [x] **TASK 30:** When `gh` is missing or unauthenticated during `/bkit-auto`, `bkit runs context` exits 80 and `bkit-auto.md`'s new `Commands` bullet routes exit 80 to `gh MCP fallback` instead of failing closed, letting an agent read raw PR bodies via GitHub MCP and dispatch `/bkit-ship` or `/bkit-debug` without `runs context`'s engine-enforced FID slug allowlist and OPEN-PR gate
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-auto.md:36` · **Round:** 2
  - **DONE WHEN:** `.bkit/core/workflows/bkit-auto.md:36` uses `.bkit/instructions.md:2736`'s auto-only `workflow-commands` variant (keeping the exit-81 precedence sentence and omitting `exit 80 → mapped MCP tool (**gh MCP fallback**);`), all five rendered `bkit-auto` mirrors and `.bkit/version` hashes are refreshed via `node dist/cli.js upgrade` (with `pnpm bkit:text:ceiling lower` matching the removed words and `pnpm instructions:sync` clean), and `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` fails if `bkit-auto.md` mentions `gh MCP fallback` or routes exit 80 in its `Commands` bullet.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts` `bkit-auto Commands bullet routes no exit 80 to gh MCP fallback` fails on `.bkit/core/workflows/bkit-auto.md:36` containing `exit 80 → mapped MCP tool (**gh MCP fallback**)`

<!-- bkit:task 30 end -->
<!-- bkit:group 7 end -->

<!-- bkit:group 8 start -->

### TASK GROUP 8: Refresh capability graph after Group 7

<!-- bkit:task 31 start -->

- [x] **TASK 31:** Refresh `docs/capabilities.md` and `DETAILS.md` after Group 7's engine edits
  - **READ:** `docs/plans/202612/logs/1000-build-one-engine/build-plan-verify-holistic-2-5.md`
  - **UPDATE:** `docs/capabilities.md`: refresh via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh alongside `docs/capabilities.md`
  - **DEPENDS ON:** 27
  - **DONE WHEN:** `docs/capabilities.md` and `DETAILS.md` reflect Group 7's `isAutomaticStop` export and imports (`decisions -> open_decision` and `status -> open_decision` edge counts), and `bash scripts/graphify/bkit-graphify.sh check-at HEAD` (or `pnpm bkit:graph:check` after staging) exits 0 with zero drift.
  - **TEST FIRST:** n/a — generated capability graph documentation only; verified by `bkit-graphify.sh check-at HEAD`

<!-- bkit:task 31 end -->
<!-- bkit:group 8 end -->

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration`, `node dist/cli.js help`, `node dist/cli.js loops next --help`, and `node dist/cli.js check` exit 0 with zero drift, and `pnpm bkit:text:ceiling check` and `pnpm bkit:graph:check` exit 0.
- [ ] **Fix-Loop & Resume Unit Tests (`loop-defs.test.ts`, `loops.test.ts`, `step-table.test.ts`, `decisions.test.ts`, `open-decision.test.ts`, `workflows.test.ts`, `conventions.test.ts`):** verify zero-command-import five-loop `loop-defs.ts`, every `next` value (`continue`, `fix`, `pause` under `ask: true` and `ask: false` with `pauseStep` matching `WORKFLOW_STEPS.build`, `failure` on bad verdict) across `verify`, `holistic`, and `tests`, `resolveGroupStartSha`, post-fix code/plan-only/`Fixed: 0`/git-diff-error checks, strategy-free output on fresh and legacy logs, `holisticAttempt` header parsing, multi-group `runProgress`, `decisions route` Step 9 `subStep: 1` (and `gateRerun` `subStep: 7 / 4`), dual-path post-`Gate rerun` (`by: "rerun"` and `gateRerunAtCounts`), and mid-loop resume at every sub-step (including Step 14 sensitive-file `route: fix`).
- [ ] **Workflow, Gate, Counter & Instruction Audits (`workflow-shape.test.ts`, `local-gate-audit.test.ts`, `counter-prose-audit.test.ts`, `verdict-vocabulary.test.ts`, `sensitive-files.test.ts`, `steps.test.ts`, `status-holes.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `cli-doc.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`):** verify Steps 8, 9, 10, and 12 follow `bkit loops next` without re-deciding printed values, Steps 8/9/10 condition occurrences (`< 26`/`< 19`/`< 27`) and condition lines (`< 26`/`< 14`/`< 24`) sit below `138a8e9e1`, `exit 81` appears once in `bkit-build.md` `**Commands:**`, and CLI/instruction/ceiling/snapshot checks pass.
- [ ] **Workflow Integration (`planned-test-lock.integration.test.ts`, `progress.integration.test.ts`, `tests-lock.integration.test.ts`):** verify end-to-end planned-test lock, loop progress, and tests-lock integration suites remain green.
- [ ] **Build Configuration:** `tsconfig.json` and `tsconfig.test.json` keep test-only files excluded from `dist/`, verified by `pnpm bkit:check:dist`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 — Scratch-consumer dogfood:** Run `pnpm build`, install `node dist/cli.js install --claude --codex --cursor --antigravity --opencode=opencode-zen` in a fresh scratch directory, verify `node dist/cli.js loops next --help` prints all flags, camelCase output keys, and exit codes, and confirm the rendered `bkit-build` workflow files across all five hosts pass `node dist/cli.js check`.
- [ ] **Step 2 — Historical log smoke check:** Run `node dist/cli.js loops next --file=docs/plans/202611/logs/891-build-gate-stuck/status.jsonl --workflow=build --loop=verify --group=1 --json` against a committed historical build log and confirm exit 0, valid `next` / `attempt` / `gateVerdict` / `repeatLine` output, and zero `strategy` or `nextStrategy` keys.
