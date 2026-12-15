## Session Prompt — this run's, newer than everything below

/bkit-build #1000 publish=false

## Issue description — oldest

### Narrative

#### Why

A check of the v6.2 close-out (2026-11-17) counted the `**If**` / `**Else if**` / `**Else**` lines in `bkit-build.md`: 278 at v6.1.1, 321 at the review commit `716f8f762`, 342 on `dev` at `138a8e9e1`. Commit `f5aa56aad` alone added 13. Each of those 13 reads a value the engine (the `bkit` command line tool the workflow calls) had already worked out, and decides on it a second time in prose.

The build has three fix loops (a fix loop: run a check, and when it fails, have an agent fix the code and run the check again): the task-group loop (Step 8), the whole-feature loop (Step 10) and the test loop (Steps 9 and 12). The engine already describes all three in one table, `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`. The workflow file still writes each loop out by hand. Step 10 grew from 16 to 27 condition lines and is now a third hand-written copy of the same loop (finding G4 in [Review since v6.1.1: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964)).

### Tasks

#### What changes

- A new engine command, for example `bkit loops next --loop=verify|holistic|tests [--group=N]`, built on the existing `LOOPS` table. It prints:
  - `next`: `fix`, `pause`, `continue` or `failure`
  - the pause question, when `next` is `pause`
  - `attempt` and `gateVerdict`, also on a resume
  - `repeatLine` (the line that tells the fix agent which tests keep failing) and `gateCommand` (the check to run next)
- Steps 8, 9, 10 and 12 share one written-out shape: run, finish, `loops next`, follow `next`.
- Deleted from `bkit-build.md`:
  - Step 10's sub-steps 7-12, which mirror Step 8
  - Step 8 sub-step 11's eight-way route (`:796-813`)
  - the two places that read `GATE_VERDICT` back on a resume (Step 9 `:845-850`, Step 10 `:974-986`)
  - the two `HOLISTIC_ATTEMPT` resume checks inside Step 10 (`:939`, `:979`)
  - the "exit 81 means end the turn and re-run" rule repeated in each exit list; it stays once, in the header Commands bullet (`:36`), and the copy at `.bkit/core/.bkit/workflows.md:259` goes

### Success Criteria

#### Done when

- Unit tests cover every `next` value for each of the three loops, including a resume at each sub-step.
- No step in `bkit-build.md` reads back or re-decides a value `loops next` printed.
- Steps 8, 9 and 10 each have fewer condition lines than at `138a8e9e1` (26, 19 and 27).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

## Risk

A resume in the middle of a loop. That is where the hand-written copies differ today, so the tests have to pin it before the prose is deleted.

## Related

- [Model-independent orchestrators](https://github.com/cbartens/bkit/issues/905): the umbrella this belongs under.
- [Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels](https://github.com/cbartens/bkit/issues/907): once the labels go, `finalSpent` and `nextStrategy` can be deleted, along with the stale comment at `.bkit/core/engine/ledgers/status.ts:520-524` and the line at `.bkit/core/.bkit/workflows.md:1081`.
- [Bookkeeping: the engine keeps what the orchestrator remembers](https://github.com/cbartens/bkit/issues/910).

Line numbers are for `dev` at `138a8e9e1`.

**Audit provenance:** [#964 — Review: tech debt findings and consolidation work](https://github.com/cbartens/bkit/issues/964).

### Derived Test Matrix

No separate test matrix was recorded in this issue.

## Issue comment — posted 2026-11-24T07:45:27.000Z

2026-11-24 · Tracker organisation

Filed [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) as a **Task** under [#753 — Area: Development coordination](https://github.com/cbartens/bkit/issues/753) in [v6.3](https://github.com/cbartens/bkit/milestone/19).

The original finding retains its audit provenance in both directions. [#964](https://github.com/cbartens/bkit/issues/964).

Former parent: [#964](https://github.com/cbartens/bkit/issues/964).

Status: Backlog · Priority: Medium · Size: S.

Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080).

<!-- tracker-organisation-1080-20261124 -->

## Issue comment — posted 2026-11-24T23:37:24.000Z

2026-11-25 · Aligned this description with the well-defined change headings in [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080). The original evidence and discussion remain available here.

<!-- bkit-guide-form-alignment-20261125 -->

## Issue comment — posted 2026-12-01T14:12:02.000Z

Landed the reviewed `/bkit-plan` for [#1000 — Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000) locally on `dev` at `55d62ab0a` (unpushed while v6.3 builds; worktree and branch pruned).

- **Plan:** `docs/plans/202612/1000-build-one-engine-plan.md` (1 cohesive group / 4 tasks / 20 `TEST FIRST` tests)
- **Verification:** Independent review (`rev-1000-3`) **PASS** (0 CRITICAL, 0 HIGH, 0 MEDIUM, 0 LOW; aligned with `#1102` and `#1002`); `bkit tests plan-check --existence=refuse --ledger-rows` = 0 problems / 0 existence findings; Prettier & Vale 0 errors; `ledger-integrity.test.ts` 31/31 passed.
- **Open Question `Q1`:** Recommended Option A (`bkit loops next` carries zero strategy fields while `bkit-build.md` stays compatible with live `dev` so `#907` and `#1000` can merge in either order) is the default — please confirm at Gate 1 before `/bkit-build #1000`.

## Issue comment — posted 2026-12-13T09:08:00.000Z

Size changed from S to M on the board (13 December 2026). The reviewed plan (`docs/plans/202612/1000-build-one-engine-plan.md`) adds a new engine command, `bkit loops next`, with 20 tests. It also rewrites the fix loops in Steps 8, 9, 10 and 12 of `bkit-build.md`. Under the Size Scale in `docs/templates/bkit-audit-issues.md` that is at least "few files in one package", which is M.

## Plan — docs/plans/202612/1000-build-one-engine-plan.md — last committed 2026-12-15T04:20:29.000Z

<!-- bkit:anchor
baseSha: 83e58cddf868fe9964a90ed0a387936d1efa2aa0
baseRef: origin/dev
bkitVersion: 6.2.0
bkitLatest: 6.2.0
-->

Verdict: PASS

<!-- verdict:end -->

# Build: one engine command decides each fix-loop round Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstream dependencies:** None — this plan covers all of `#1000` in a single cohesive task group, and no parent design exists.

**Compatibility with `#907` and `dev` (`83e58cddf`), and downstream `#1013`:**

- `#907` (`docs/plans/202612/907-fix-loops-drop-plan.md`) has landed its reviewed plan on `dev` at `83e58cddf`, while its code PR has not yet merged (`steps.ts` `ROW_FIELDS` and the fix prompts on `dev` still expect `strategy` / `Strategy`). `#1000` keeps clean build compatibility with `dev` today while aligning `bkit loops next` with `#907`'s retired `STANDARD / PIVOT / FINAL` labels: `bkit loops next` emits zero strategy fields (`strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`) and computes `repeatLine` directly from `status.jsonl` `test-run` rows, while `bkit-build.md` Steps 9, 13, and 14 keep only the minimal `Strategy` read required by `steps.ts` on `dev` until `#907` removes it (and drop `repeatTests` from `status route` so nothing reads back what `loops next` printed). Whether `#1000` lands before or after `#907`, `bkit loops next`'s CLI contract stays unchanged.
- Downstream `#1013` (`Tests in workflows: engine reads the verdict and routes the round`) is blocked by `#1000` and will extend or reuse this loop router for `/bkit-debug` (`debug-run-tests` → `fix` / `soak` / `pause` / `continue` / `failure`). Pure loop metadata (`FixLoop`, `LOOPS`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`) moves into a zero-command-import leaf `.bkit/core/engine/commands/workflow/loop-defs.ts` (re-exported by `loops.ts`) so `counters.ts`, `status.ts`, `decisions.ts`, and `loops.ts` stay cycle-free, and `bkit loops next` accepts `--workflow` (defaulting to `build`), `--loop`, `--group`, `--outbox`, and `--bkit`, emitting a uniform output schema (`next`, `maxExceeded`, `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatTests`, `repeatLine`, `gateCommand`, and structured pause fields when `next` = `pause`).

**Related Issues:**

- #753 — Area: Development coordination (open) — https://github.com/cbartens/bkit/issues/753
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (open) — https://github.com/cbartens/bkit/issues/907
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #965 — Build fix loop: one engine-decided rule for resume, skip and re-test (closed) — https://github.com/cbartens/bkit/issues/965
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1001 — Build: the engine routes the Decision Pause answer (open) — https://github.com/cbartens/bkit/issues/1001
- #1013 — Tests in workflows: engine reads the verdict and routes the round (open) — https://github.com/cbartens/bkit/issues/1013
- #1067 — Engine writes the fix strategy and checks that code steps changed code (open) — https://github.com/cbartens/bkit/issues/1067
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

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

- Unit tests cover every `next` value for each of the three loops, including a resume at each sub-step.
- No step in `bkit-build.md` reads back or re-decides a value `loops next` printed.
- Steps 8, 9 and 10 each have fewer condition lines than at `138a8e9e1` (26, 19 and 27).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.

### Process Sketch

- **WHEN** Step 8 (`verify`), Step 10 (`holistic`), or Step 12 (`tests`) finishes its check and gate rows and runs `bkit loops next --loop=verify|holistic|tests [--group=N]` **→ THEN** the engine reads `status.jsonl`, the latest report header, and the loop's frozen allowance, prints `next` (`continue`, `fix`, `pause`, or `failure`) alongside `maxExceeded`, `attempt`, `gateVerdict`, `repeatLine`, `gateCommand`, and any pause fields, and the workflow follows `next` (passing `--max-exceeded` on **Failure Path** when `maxExceeded` = `true`) without re-checking verdicts, counts, or limits in prose.
- **WHEN** `bkit loops next` returns `next: fix` on `verify` or `holistic` **→ THEN** both loops enter Step 9 (`Plan Gaps Remediate`), pass the engine-printed `repeatLine`, `gateCommand`, and `scope` to `@bkit-build-plan-gaps-remediate` (or restore loosened tests first when `loosened` != `none`), finish the fix row, and call `bkit loops next` again to route either `continue` (back to Step 8 for `verify` or Step 7 for `holistic`) or `pause` when explicit `Fixed: 0` is recorded or no source file changed.
- **WHEN** `bkit loops next` returns `next: pause` on any of the three loops **→ THEN** it prints `pauseQuestion` (`VERIFY_GAPS` or `TESTS_LOOP`), `pauseStep`, `pausePoint`, `pauseLoop` (clearing `PAUSE_LOOP` when `null`), `pauseMax`, `pauseAttempt`, and `sourceChanged`, and **Decision Pause** uses those printed values directly.
- **IF** a build run stops mid-loop and resumes at Step 8, Step 9 (`verify` or `holistic` retry), Step 10 (including an open holistic `gateRerun` pause or a completed `Gate rerun` gate row), Step 12, Step 13, or Step 14 **→ THEN** `status resume`, `openDecision`, and `bkit loops next` restore `attempt`, `gateVerdict` (`SKIPPED` when no gate row ran for that attempt), `loosened`, `repeatLine`, and `gateCommand` (returning `next: continue` after a green post-decision `Gate rerun`) from persisted state without workflow file-existence checks, dead prose overrides, or duplicate `counters derive` / `status route` read-backs.
- **IF** a `tests run` or `branches push` block in `bkit-build.md` exits 81 because the tests lock is held **→ THEN** the single `exit 81 → end turn, re-run block` rule in the header `**Commands:**` bullet governs the retry, with no per-step duplicate lines in `bkit-build.md` or duplicate workflow re-run prose in `.bkit/core/.bkit/workflows.md` (`§ Architectural Patterns` — `**Tests-lock wait**`).

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a two-group plan where Group 1 passes, Group 2 passes verification, and Step 10's holistic check finds one fixable cross-group integration gap while `build-holistic-gate` fails on `src/router.test.ts` (`routes retry round`). After the session disconnects during a `Try again` Decision Pause and resumes, the developer re-runs `/bkit-build`.

**Steps:**

1. Step 10 sub-steps 1-6 run `@bkit-build-plan-verify` (holistic, attempt 1) and `build-holistic-gate` (attempt 1, `FAIL`), then sub-step 7 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System prints `next: fix`, `maxExceeded: false`, `attempt: 1`, `gateVerdict: FAIL`, `scope: "fixable only"`, `repeatLine: ""` (first failure of `routes retry round`), and `gateCommand: "Holistic gate: \"/repo/node_modules/.bin/bkit\" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix ..."`, routing straight to Step 9 with `LOOP` = `holistic`.
2. Step 9 invokes `@bkit-build-plan-gaps-remediate` with `Mode: Holistic` and the printed `gateCommand` and `scope`, commits `build-plan-gaps-remediate-holistic` attempt 1 (`Fixed: 0`, no source edits), and runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` → System detects zero source diff and `Fixed: 0`, and prints `next: pause`, `pauseQuestion: VERIFY_GAPS`, `pauseStep: 10`, `pausePoint: build.holistic`, `pauseLoop: holistic`, `pauseMax: 2`, `pauseAttempt: 1` (completed holistic fix count), `sourceChanged: false`.
3. The owner answers `Try again` (`DECISION_ROUTE = retry`), the session interrupts after `build-decision` commits, and the next `/bkit-build` resumes → `status resume` places the run at Step 9 (`step: build-plan-gaps-remediate-holistic`), Step 9 runs `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"`, receives `next: fix`, `attempt: 1`, `gateVerdict: FAIL`, `repeatLine: "Repeat tests: routes retry round"`, and `gateCommand` without reading files or calling `status route --step=build-holistic-gate`, fixes the integration bug, and routes `continue` → Step 7 → Step 10 → `next: continue` → Step 11.

**Outcome:** Step 10's duplicate remediation sub-steps (7-12), its two `HOLISTIC_ATTEMPT` resume checks, both `GATE_VERDICT` resume read-backs, Step 8's eight-way prose route, and the five per-step `exit 81` lines are gone from `bkit-build.md`; Steps 8, 9, and 10 each sit well below their `138a8e9e1` condition counts (`< 26`, `< 19`, and `< 27` occurrences and `< 26`, `< 14`, and `< 24` condition lines); and every mid-loop resume state is decided by `bkit loops next`.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Last task group passes `build-plan-verify` so Step 8 skips `build-group-gate` (no gate row for attempt `K`) | `bkit loops next --loop=verify --group=N` sees no `build-group-gate` `step-done` row for attempt `K`, emits `gateVerdict: SKIPPED`, `gateCommand: ""`, and `next: continue`. |
| Resume into Step 9 (`verify` or `holistic`) after a `build-decision` `route: retry` row when the paused attempt wrote no gate row vs a red gate row | `bkit loops next` inspects active-run rows in chronological order, detects `build-decision` `route: retry` after the check/fix row, returns `next: fix`, `attempt: K`, `gateVerdict: SKIPPED` when no gate row exists for attempt `K` or `PASS` / `FAIL` when one exists, and builds `gateCommand` (with resolved `--bkit`) only when `gateVerdict` = `FAIL`. |
| Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` recorded under attempt `K` after a `build-decision` `route: verify \| holistic \| retry` row whose non-loop items are all settled via `Accept` / `Accept (assumed)`) | `bkit loops next` sees the settled decision before the re-run gate row, returns `next: continue` when the re-run gate `PASS`es (replacing the dead prose `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides), and routes purely on the red gate against the loop's round allowance when the re-run gate `FAIL`s. |
| Resume into an open holistic red-gate pause (`gateRerun: true`, `rerunFrom: holistic`) | `openDecision` parses `Holistic attempt` from the decision file header into `holisticAttempt`, so `Open decision` step 1 holds `HOLISTIC_ATTEMPT` before jumping to Step 10 sub-step 5 without a Step 10 `counters derive` check. |
| Resume in the `tests` loop after `build-decision` `route: retry` (at Step 13) or after `build-failure-diagnose` (at Step 14) | `bkit loops next --loop=tests` returns `next: fix`, `attempt: K`, `gateVerdict: FAIL`, and `repeatLine` from `build-run-tests` `test-run` rows, so neither Step 13 nor Step 14 calls `counters derive` or re-reads `repeatTests`. |
| Step 9 `verify` round where `build-plan-verify` header sets `Loosened` != `none` | `bkit loops next --loop=verify --group=N` returns `next: fix` with `loosened` set to the header value; Step 9 runs its `@bkit-build-plan-tests` restore sub-step and re-runs Step 8 without invoking `@bkit-build-plan-gaps-remediate`. |
| Post-fix Step 9 round (`build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic`, including a second fix after `route: retry`) makes zero source edits or records explicit `Fixed: 0` | `bkit loops next` sees the completed fix row chronologically after any prior retry decision, reads `Fixed` from `artifacts[0]` (treating an absent `Fixed:` header as non-zero for forward compatibility with `#1067`) and checks source diff since that fix step, returning `next: pause` (`pauseStep: 9` for `verify`, `pauseStep: 10` for `holistic`, `pauseAttempt` equal to the completed round count, `pauseLoop` set when `gateVerdict` = `FAIL`, `sourceChanged: false` or `true`). |
| Holistic `CONCERNS` verdict with `failures: 0` (group-count concern only) and `gateVerdict` != `FAIL` | `bkit loops next --loop=holistic` treats the round as clean and returns `next: continue` (Step 11), whereas `verify` `CONCERNS` with `K < max` returns `next: fix` and at `K = max` returns `next: pause`. |
| Limit, fixability, and headless parity across `verify`, `holistic`, and `tests` | On `verify`, `K > max` or (`K = max` with `verifyVerdict = PASS` + red gate) returns `next: pause` (`pauseLoop: "verify"`) when `ask` is effective and `next: failure` (`maxExceeded: true`) when `ask` is `false` or headless, whereas `verifyVerdict = CONCERNS \| FAIL` at `K = max` or `FAIL` with `Fixable: false` at `K < max` returns `next: pause` (`pauseLoop: null` when `ask` is `false` / headless or `K < max`) so `decisions apply --by=headless` settles open gaps; on `holistic`, `fixCount + 1 > max` returns `pause` (`ask` effective, `pauseLoop: "holistic"`, `pauseAttempt: fixCount`) or `failure` (`maxExceeded: true`), `gateVerdict != FAIL` + `Fixable: false` returns `pause` (`pauseLoop: null`), and `gateVerdict = FAIL` within `fixCount + 1 <= max` returns `fix`; on `tests`, `K >= max` returns `pause` (`ask` effective) or `failure` (`maxExceeded: true`), and `stuck` / `worse` trend at `K < max` returns `pause` even when `ask` is `false`. |
| Invalid flags or unreadable state (`--loop`, `--group`, missing `--outbox` on red gate, missing/malformed `status.jsonl`, or missing check row) | `bkit loops next` exits 2 (`EXIT.USAGE`) on unknown `--loop`, missing `--group` on `verify`, unexpected `--group` on `holistic` / `tests`, or missing `--outbox` when `gateVerdict = FAIL`; exits 3 (`EXIT_NO_STATUS`) when `status.jsonl` is missing or malformed; and exits 4 (`EXIT_NO_OWN_ROW`) when the active run or required check row is absent. |
| Pre-`#907` and post-`#907` `status.jsonl` compatibility | `bkit loops next` reads `test-run` `failedTests` directly and emits `repeatTests` and `repeatLine` with zero `strategy`, `nextStrategy`, or `finalSpent` fields, tolerating historical `strategy` properties on `step-done` rows. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `loop-defs.ts` exports `LOOPS`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep` with zero command-module imports so `counters.ts`, `status.ts`, `decisions.ts`, and `loops.ts` stay cycle-free | Unit | `.bkit/core/engine/commands/workflow/loop-defs.test.ts` | 1 |
| `bkit loops next --loop=verify` routes `continue`, `fix`, `pause` (including headless open-gap pauses at `K = max` and `Fixable: false` at `K < max`), and `failure` (`maxExceeded: true`), emitting `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatLine`, and `--bkit`-resolved `gateCommand` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next --loop=holistic` routes `continue` (including `CONCERNS` with 0 failures), `fix` (including red gate with `Fixable: false`), `pause`, and `failure` (`maxExceeded: true`) against holistic fix-round limits | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next --loop=tests` routes `continue`, `fix`, `pause` (on `stuck` / `worse` trend regardless of `ask`, or used-up limit with `ask` on), and `failure` (`maxExceeded: true` at used-up limit with `ask` off or headless) | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next` routes post-fix `verify` and `holistic` rounds (including post-retry fixes and absent `Fixed:` headers) to `continue` when source changed and `Fixed != 0`, and to `pause` (`pauseStep: 9` vs `10`, `pauseAttempt` = completed rounds) when `Fixed = 0` or source is unchanged | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `bkit loops next` rejects unknown `--loop` values, missing `--group` on `verify`, unexpected `--group` on `holistic` or `tests`, and missing `--outbox` on a red gate with exit 2, and exits 3 / 4 on missing `status.jsonl` or check rows | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 1 |
| `COMMANDS` registers `bkit loops next` (with `loop-defs.ts` in `HELPER_SOURCES`) and conforms to all flag, camelCase output, help, and exit-code conventions | Unit | `.bkit/core/engine/commands/conventions.test.ts` | 1 |
| Mid-loop resume on `verify` (at Step 8 after verify or gate, at Step 9 after `build-decision` `route: retry` with or without a gate row, and after `build-plan-gaps-remediate`) restores `attempt`, `gateVerdict` (`SKIPPED` / `PASS` / `FAIL`), `loosened`, `repeatLine`, and `gateCommand` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| Mid-loop resume on `holistic` (after holistic verify before gate, after holistic gate, and at Step 9 after `build-decision` `route: retry` with or without a gate row) restores `attempt`, `gateVerdict`, `repeatLine`, and `gateCommand` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` after a settled `build-decision` `verify`, `holistic`, or `retry` row) returns `next: continue` on `PASS` and routes purely on round allowance on `FAIL` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| Mid-loop resume on `tests` (after `build-run-tests`, at Step 13 after `build-decision` `route: retry`, at Step 14 after `build-failure-diagnose`, and after `build-failure-remediate`) restores `attempt`, `gateVerdict: FAIL`, and `repeatLine` | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `bkit loops next` emits zero `strategy`, `nextStrategy`, `lastStrategy`, or `finalSpent` keys on both fresh and legacy `status.jsonl` logs | Unit | `.bkit/core/engine/commands/workflow/loops.test.ts` | 2 |
| `resumePoint` places holistic `retry` decisions at Step 9 (`build-plan-gaps-remediate-holistic`, `Plan Gaps Remediate`) and completed holistic fix rows at Step 7 (`build-plan-tasks`), while `runProgress` keeps `build-plan-gaps-remediate-holistic` ungrouped at its post-group position across multi-group plans | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 2 |
| `openDecision` extracts `holisticAttempt` from `Holistic attempt:` decision headers so holistic `gateRerun` resumes hold `HOLISTIC_ATTEMPT` without a Step 10 `counters derive` check | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 2 |
| `bkit-build.md` Steps 8, 9, 10, and 12 route via `bkit loops next` (keeping literal `--step=` fences in Step 9 and passing `--max-exceeded` on `next: failure`), and no step in `bkit-build.md` reads back or re-decides a value `loops next` printed | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-build.md` Steps 8, 9, and 10 each have strictly fewer `**If**` / `**Else if**` / `**Else**` occurrences than at `138a8e9e1` (`< 26`, `< 19`, and `< 27`) and strictly fewer condition-bearing lines (`< 26`, `< 14`, and `< 24`) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-build.md` Step 10 deletes sub-steps 7-12, both `HOLISTIC_ATTEMPT` resume checks, and both `GATE_VERDICT` resume read-backs | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 3 |
| `bkit-build.md` states the `exit 81` end-turn re-run rule once in header `**Commands:**` (repeating it in no step exit list), and `.bkit/core/.bkit/workflows.md` drops the duplicate workflow re-run prose in `§ Architectural Patterns` (`**Tests-lock wait**`) | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 3 |
| `bkit loops next` builds the exact `--bkit`-resolved `Group gate` and `Holistic gate` `tests run` commands handed to `@bkit-build-plan-gaps-remediate`, which re-runs them on exit 81 | Unit | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | 3 |
| `bkit-build.md` routes `verify`, `holistic`, and `tests` via `bkit loops next` with zero `counters route` calls while keeping every ask point (`build.verify`, `build.holistic`, `build.tests`) and build attempt counter (`VERIFY_ATTEMPT`, `HOLISTIC_ATTEMPT`, `TEST_ATTEMPT`) live and verified | Unit | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | 3 |

### 👤 ✅ Human Confirmation

- [x] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit loops next` (new CLI noun/verb) and `loop-defs.ts` leaf | Extracts pure `FixLoop`, `LOOPS`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep` into zero-command-import `.bkit/core/engine/commands/workflow/loop-defs.ts` (re-exported by `loops.ts`) and adds `bkit loops next --file=<status.jsonl> [--workflow=build] --loop=verify\|holistic\|tests [--group=N] [--outbox=<dir>] [--bkit=<path>]` (`use: "workflow"`), printing `next`, `maxExceeded`, `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatTests`, `repeatLine`, `gateCommand`, and pause fields (`pauseQuestion`, `pauseLoop`, `pauseStep`, `pausePoint`, `pauseMax`, `pauseAttempt`, `sourceChanged`) with zero `strategy` / `nextStrategy` / `finalSpent` keys | `.bkit/core/workflows/bkit-build.md` Steps 8, 9, 10, 12, 13, 14; `counters.ts`, `status.ts`, `decisions.ts`; downstream `#1013` | Additive CLI command with zero ESM import cycles; `CLASSIC_VERBS` has no `"loops"` collision, `pnpm cli:sync` documents it in `.bkit/core/.bkit/cli.md`, and `#1013` can extend `LOOPS` with `--workflow=debug` without breaking build callers. |
| `OpenDecision` (`open-decision.ts`, `workflows.ts`) | Adds `holisticAttempt: number \| null` parsed from `Holistic attempt:` in decision file headers (exposed under `openDecision` by `bkit workflows start`) | `bkit-build.md` `Resume` (`Open decision` step 1), `workflows.ts` (`start` output help), `open-decision.test.ts`, and `workflows.test.ts` | Additive property (`null` when the decision header has no `Holistic attempt:` line); eliminates Step 10 sub-step 5's `HOLISTIC_ATTEMPT` resume check on `gateRerun`. |
| `WORKFLOW_STEPS.build` and `runProgress` (`step-table.ts`) | Moves `build-plan-gaps-remediate-holistic` from `number: 10, title: "Plan Verify Holistic"` to `number: 9, title: "Plan Gaps Remediate"` (keeping `step: "build-plan-gaps-remediate-holistic"` and `resumeAt: "build-plan-tasks"`), and updates `runProgress()` to match `input.step` first (falling back to `input.number` when `input.step` is absent from `WORKFLOW_STEPS`) and keep `build-plan-gaps-remediate-holistic` ungrouped (`grouped = false`) at its post-group position | `bkit status resume`, `runProgress` (`steps.ts`), `status-holes.ts`, `step-table.test.ts`, `workflow-shape.test.ts`, and `bkit-build.md` Step 9 | Existing and new `status.jsonl` rows keep the exact step key `build-plan-gaps-remediate-holistic`; holistic `retry` decisions resume cleanly at Step 9 (`Plan Gaps Remediate`) while multi-group `progressLine` keeps its post-group percentage without a bogus `· Group 1 of N` suffix. |
| `.bkit/core/workflows/bkit-build.md` | Replaces hand-written fix-loop branches in Steps 8, 9, 10, and 12 with `bkit loops next`, merges Step 10's holistic remediation (sub-steps 7-12) into Step 9 (keeping literal `--step=` fences with `--number=9` and two separate `Create:` lines), updates `Failure Path` (`--max-exceeded` on `maxExceeded = true`), deletes dead `Gate rerun` verdict overrides, Step 8's eight-way route, both `GATE_VERDICT` and `HOLISTIC_ATTEMPT` resume read-backs, and the five per-step `exit 81` lines | Rendered host workflows (`.claude/`, `.cursor/`, `.codex/`, `.opencode/`, `.agents/`) and markdown-invariant tests (`workflow-shape.test.ts`, `local-gate-audit.test.ts`, `counter-prose-audit.test.ts`, `verdict-vocabulary.test.ts`, `status-holes.test.ts`, `steps.test.ts`) | Host mirrors and `.none.txt` render snapshots regenerate via `node dist/cli.js upgrade` and `vitest -u` in Task 4; invariant tests and `.bkit/instructions.md` update in Task 3 alongside `bkit-build.md`. |

**Naming review:**

- Noun `loops` and verb `next` (`bkit loops next --loop=verify|holistic|tests [--group=N] [--outbox=<dir>] [--bkit=<path>]`) match `commands/workflow/loops.ts` (`loop-defs.ts` leaf alongside `loops.ts`, mirroring `plan-blocks.ts` / `plans.ts` and `test-blocks.ts` / `tests.ts`) and the issue contract (`kebab-case` flags, `camelCase` output keys per `conventions.test.ts`).
- Output keys: `next` (`continue|fix|pause|failure`), `maxExceeded`, `attempt`, `gateVerdict` (`PASS|FAIL|SKIPPED`), `loosened`, `scope`, `repeatTests`, `repeatLine`, `gateCommand`, `pauseQuestion`, `pauseLoop`, `pauseStep`, `pausePoint`, `pauseMax`, `pauseAttempt`, `sourceChanged`.

### 👤 ✅ Human Confirmation

- [x] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Q1 — Landing order with strategy-label removal:** Should this change stay compatible with the current integration branch so it can merge either before or after the separate change that removes retry strategy labels?
  - A) Stay compatible with the current integration branch — the new loop command omits all strategy labels, while the build workflow keeps the existing strategy read on fix steps until the label-removal change merges
  - B) Require the label-removal change to merge first — the build workflow drops strategy reads at the same time, blocking this build until that pull request lands
  - Recommended: A) Stay compatible with the current integration branch — both pull requests can build and merge in either order without changing the new loop command's contract
  - Default if unanswered: the plan assumes A
- **Assumption:** Step 9 (`Plan Gaps Remediate`) executes both task-group gap remediation (`--loop=verify`, writing `build-plan-gaps-remediate`) and whole-feature gap remediation (`--loop=holistic`, writing `build-plan-gaps-remediate-holistic`) once Step 10's duplicate sub-steps 7-12 are deleted, keeping both `status.jsonl` row step names intact. → If `build-plan-gaps-remediate-holistic` were renamed to `build-plan-gaps-remediate`, `run-facts.ts`, `summary.ts`, `step-table.ts` (`resumeAt: "build-plan-tasks"`), and `build.holistic` attempt counting would conflate per-group and whole-feature fix rounds.
- **Assumption:** `bkit loops next` distinguishes post-check routing, mid-loop `retry` / post-diagnose resume, and post-fix progress routing from persisted `status.jsonl` rows and committed report headers (`Fixable`, `Loosened`, `Fixed`) without requiring workflow-held memory. → If a step called `bkit loops next` before `bkit steps finish` recorded the round's `step-done` row, `loops next` would read the previous attempt's row instead of the just-finished attempt.
- **Assumption:** In `bkit-build.md`, the five per-step `- **If** exit 81 → end turn, re-run this block.` lines (Steps 8, 10, 12, 15, and 16) are deleted because header `**Commands:**` (`:36`) already states `exit 81 → end turn, re-run block`, while Step 16 sub-step 6 (`**If** exit 80 **or** 81 → **CI wait turn-loop** → re-run this block.`) stays because `runs dispatch` exit 81 runs the `runs wait` + `runs handoff` poll loop rather than a bare block re-run. → If Step 16 sub-step 6 dropped `**CI wait turn-loop**`, a blocked `runs dispatch` sleep would re-run `dispatch` without recording a `runs handoff` poll.

### 👤 ✅ Human Confirmation

- [x] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Alternative | Why rejected |
| --- | --- |
| Extend `bkit status route` or `bkit counters route` with fix-loop routing instead of adding `bkit loops next` | `status route` is a per-step field reader and `counters route` is a generic counter-vs-max comparator used by `plan` and `ship`; putting check+gate+header+diff+progress loop state machines into `bkit loops next` on `LOOPS` keeps each noun single-purpose and gives `#1013` a clean home for debug test-loop routing. |
| Keep Step 10 sub-steps 9-12 in `bkit-build.md` and only replace sub-steps 7-8 with `bkit loops next` | Leaves a second copy of `@bkit-build-plan-gaps-remediate` invocation, `steps finish` exit-11 handling, and post-fix no-progress routing in `bkit-build.md`, violating the issue requirement to delete Step 10 sub-steps 7-12. |
| Emit `strategy` / `nextStrategy` from `bkit loops next` until `#907` merges | Introduces retired strategy fields onto a brand-new CLI contract that `#907` (`83e58cddf`) would immediately break; keeping `bkit loops next` free of strategy fields avoids churn in both landing orders. |
| Require an explicit `--after-fix` flag on Step 9's post-remediation `bkit loops next` call | The active run's ordered `status.jsonl` rows already show whether the latest loop event is the check/gate round, a `build-decision` `retry` resume, `build-failure-diagnose`, or the completed fix step for that attempt, so inferring the position from `status.jsonl` prevents flag mismatch bugs on resume. |

**Recommendations for a future phase:**

- In `#1013` (`Tests in workflows: engine reads the verdict and routes the round`), add `debug`'s `fix` and `soak` entries to `LOOPS` (keyed by `--workflow=debug --loop=fix|soak`) so `/bkit-debug` Step 3 reuses `bkit loops next` instead of adding a parallel debug router.
- Once `#907` merges, delete the remaining `status route --require=strategy` lines in `bkit-build.md` Steps 9, 13, and 14 and swap `loops.ts`'s internal `repeatStrategy(...).repeatTests` call to `repeatTests(...)`.

## Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Deleting `Strategy`, `nextStrategy`, `lastStrategy`, `finalSpent`, the stale strategy comment in `.bkit/core/engine/ledgers/status.ts`, and the `STANDARD → PIVOT → FINAL` ladder prose in `.bkit/core/.bkit/workflows.md` | `Exempt` — `bkit loops next` already emits zero strategy fields, and removing strategy plumbing across `status.ts`, `counters.ts`, `decisions.ts`, `steps.ts`, `issues.ts`, `run-facts.ts`, five workflows, and twelve prompts is an independent multi-file cycle with its own approved plan | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (`docs/plans/202612/907-fix-loops-drop-plan.md`) |
| Moving `build-run-tests` verdict derivation into `bkit steps finish`, switching `loopProgress` from failure counts to failing-test name sets, and replacing `/bkit-debug` Step 3's hand-matched route table | `Exempt` — `#1000` unifies `/bkit-build`'s three fix loops on `bkit loops next` without changing test-verdict ingestion or `/bkit-debug` routing, which is tracked as a separate downstream multi-workflow cycle blocked by `#1000` | `#1013 — Tests in workflows: engine reads the verdict and routes the round` (https://github.com/cbartens/bkit/issues/1013) |

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Drop `STANDARD / PIVOT / FINAL` strategy labels across engine, workflows, and prompts (`#907`) | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (`docs/plans/202612/907-fix-loops-drop-plan.md`) | `bkit-build.md` Steps 9, 10, 13, 14, `ledgers/status.ts`, `.bkit/core/.bkit/workflows.md` | Keep separate; `#907` already has an approved plan on `dev` (`83e58cddf`), and `#1000` keeps `bkit loops next` strategy-free so both land cleanly in either order. |
| Engine-owned test verdict, set-based `loopProgress`, and `/bkit-debug` Step 3 routing (`#1013`) | `#1013 — Tests in workflows: engine reads the verdict and routes the round` (https://github.com/cbartens/bkit/issues/1013) | `loop-defs.ts`, `loops.ts`, `counters.ts`, `bkit-build.md` Step 12, `bkit-debug.md` Step 3 | Keep separate; `#1013` is blocked by `#1000` and will extend `LOOPS` / `bkit loops next` once `#1000` lands. |
| Deduplicate per-step `exit 81 → end turn, re-run this block` lines in `bkit-debug.md` and `bkit-ship.md` | `local-gate-audit.test.ts` lines 260-307; `#964 — Tech debt review` (https://github.com/cbartens/bkit/issues/964) | Header `**Commands:**` bullet and `local-gate-audit.test.ts` | Keep separate; `#1000` scopes `exit 81` deduplication to `bkit-build.md` and `.bkit/core/.bkit/workflows.md` per the issue tasks. |
| Engine-persisted orchestrator bookkeeping across steps (`#910`) | `#910 — Bookkeeping: the engine keeps what the orchestrator remembers` (https://github.com/cbartens/bkit/issues/910) | `bkit-build.md` held variables (`GROUP`, `CHALLENGE_ROUND`, `PUBLISH`) | Keep separate; `#1000` eliminates fix-loop bookkeeping variables (`HOLISTIC_VERDICT`, `HOLISTIC_FAILURES`, `HOLISTIC_FIXABLE`, `HOLISTIC_ROUNDS`, `TEST_ROUNDS`, `TEST_TREND`, `LIMIT_ASK`) via `bkit loops next`, while non-loop state belongs to `#910`. |
| Persist borrowed takeover caller/return targets across interruptions (`1038-pending-takeover-interruption`) | `docs/deferrals.jsonl` (`OPEN`, `MEDIUM`) | `.bkit/core/workflows/bkit-build.md` § Pending takeovers, `.bkit/core/engine/commands/workflow/step-table.ts` `resumePoint` | Keep deferred; persisting borrowed takeover caller/return targets needs a dedicated design decision outside `#1000`. |
| Short-circuit resumed `DECIDED` / `ASSUMED` pauses with zero undecided questions (`903-build-owner-s-challenge-low-bkit-core-workflows-bkit-build-md-196`) | `docs/deferrals.jsonl` (`OPEN`, `LOW`) | `.bkit/core/workflows/bkit-build.md` `Decision Pause` step 4 | Keep deferred; Decision Pause answer short-circuiting belongs to [#1001 — Build: the engine routes the Decision Pause answer](https://github.com/cbartens/bkit/issues/1001) or a focused follow-up rather than fix-loop unification. |
| Scope `status.jsonl` run boundaries per workflow rather than last overall run (`58-status-jsonl-run-boundary-keys-on-last-run-overall`) | `docs/deferrals.jsonl` (`TRIAGED`, `MEDIUM`) | `.bkit/core/workflows/bkit-build.md`, `ledgers/status.ts` active-run boundaries read by `bkit loops next` | Keep deferred; cross-workflow run-boundary semantics belong to `status.jsonl` substrate work, not `#1000`. |
| Engine-written fix strategy and `steps finish` source-diff verification (`#1067`) | [#1067 — Engine writes the fix strategy and checks that code steps changed code](https://github.com/cbartens/bkit/issues/1067) (`OPEN`) | `.bkit/core/workflows/bkit-build.md` Steps 9/14, `Fixed:` header reading, `branches scan-diff --code` | Keep separate; `#1067` is blocked by `#907` and spans `steps finish` and prompts across both `/bkit-build` and `/bkit-debug` (`bkit loops next` treats an absent `Fixed:` header as non-zero so `#1067` stays compatible). |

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
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` and toolchain versions checked (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`); dev-dependency updates exist (`@vitest/coverage-v8` and `vitest` `5.1.0` → `5.1.1`, `lint-staged` `17.6.0` → `17.6.2`, `oxlint-tsgolint` `7.0.2006` → `7.0.2008`, `oxlint` `1.92.0` → `1.95.0`, `prettier` `3.9.10` → `3.10.1`, `@types/node` `24.19.2` → `26.6.6`, `vite` `6.4.5` → `8.3.8`), none blocking this TypeScript / Markdown change.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all target files in `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/`, and `docs/` is confirmed; landing-order alignment with `#907` is surfaced in `Open Questions & Assumptions` (`Q1`, defaulting to `A`).
- [ ] **Project Context:** active `docs/knowledge.jsonl` (including `bkit-generate-graph-refresh-reads-index-not-worktree`, `agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `bkit-runtime-shim-state-does-not-survive-bash-call-boundary`, and `384-status-hole-detector-derives-expected-set-from-source-md`), `docs/decisions.jsonl` (including `467-gate-checks-run-inside-steps-finish` and `907-fix-loops-drop-plan.md` context), `docs/failures.jsonl`, and `docs/deferrals.jsonl` rows are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's test strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None required under `Q1=A` (`#1000` builds cleanly against `dev` at `83e58cddf` while keeping `bkit loops next` free of strategy labels so `#907`, `docs/plans/202612/907-fix-loops-drop-plan.md`, can merge either before or after `#1000`).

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
| Components | `docs/components.md` | yes — workflow engine dispatch, retry/resume coordination, and Build workflow responsibilities | `docs/components.md` § Primary workflows, § Component breakdown | covered | None. |
| Capabilities | `docs/capabilities.md` | yes — check registered capability owners and module symbol counts before editing `commands/` | `docs/capabilities.md` § Register, § Import-time side effects, § Architecture — packages | covered | Symbol counts in `docs/capabilities.md` and `DETAILS.md` change when `loop-defs.ts` / `loops.ts` / `counters.ts` / `open-decision.ts` add or export symbols; refresh in Task 4 via `bkit-graphify.sh build && register`. |
| Technology | `docs/technology.md` | yes — TypeScript `dist/` compilation, Vitest unit conventions, Prettier/Vale/Oxlint static checks | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — CLI flag validation and `execFileSync` / `runGit` subprocess safety | `docs/security.md` § Input validation, § Shell Injection | covered | None. |
| Testing | `docs/testing.md` | yes — unit vs integration tier rubric and test-file inventory descriptions | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, lines 953-995 | covered | Inventory rows for `loop-defs.test.ts` (new), `loops.test.ts`, `step-table.test.ts`, `open-decision.test.ts`, `workflow-shape.test.ts`, `local-gate-audit.test.ts`, and `counter-prose-audit.test.ts` need adding/updating in Task 4. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` checkout records and append-only ledger rules | `docs/data-schema.md` § Checkout records; `.bkit/jsonl.md` § Write Idiom | covered | None — `bkit loops next` adds no new `status.jsonl` row type. |
| Workflows & CLI catalogs | `.bkit/workflows.md` | yes — `/bkit-build` step catalog, `§ Decision Pause`, exit-81 prose, and `.bkit/cli.md` generated command tables | `.bkit/core/.bkit/workflows.md` § Architectural Patterns, § Shared Header Anatomy, § `/bkit-build`; `.bkit/core/.bkit/cli.md` | covered | `.bkit/core/.bkit/workflows.md` `§ Architectural Patterns` (`**Tests-lock wait**`, `:109`) still repeats the exit-81 workflow re-run prose alongside `§ Shared Header Anatomy` (`**Commands**`, `:239`) and describes hand-routed Steps 8/9/10/12; `.bkit/core/.bkit/cli.md` needs `pnpm cli:sync` for `bkit loops next` and `openDecision.holisticAttempt` in Task 4. |
| UI design | `docs/design.md` | no — CLI and workflow markdown change with no UI | `none` | none | None. |
| Observability | `docs/observability.md` | no — no runtime logging, telemetry schema, or alert changes | `none` | none | None. |
| Deployments & setup | `docs/deployments.md` | no — no CI workflow, branch-protection, or setup changes | `none` | none | None. |
| Noise | `docs/noise.md` | no — no muted signals or threshold changes | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. `bkit loops next` is read-only over `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, committed verify/remediate markdown headers (`Fixable`, `Loosened`, `Fixed`), and decision headers (`Holistic attempt`), writing no new event types or columns.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `workflow-started` rows (`limits` frozen ask settings), `allowance-granted` rows (`point`, `group`), `step-done` rows (`build-group-start`, `build-plan-verify`, `build-group-gate`, `build-plan-gaps-remediate`, `build-plan-verify-holistic`, `build-holistic-gate`, `build-plan-gaps-remediate-holistic`, `build-run-tests`, `build-failure-diagnose`, `build-failure-remediate`, `build-decision`), `test-run` rows (`step`, `attempt`, `verdict`, `failures`, `failedTests`), verify/remediate artifact headers (`Fixable`, `Loosened`, `Fixed`), and `build-decision-{RUN}-{DECISION}.md` header `Holistic attempt`.
- **Output (Write):** None (`bkit loops next` is purely read-only).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Keep pure fix-loop table (`FixLoop`, `LOOPS`, `loopGateStep`, `fixTestStep`, `gatedCheckStep`) in a zero-command-import leaf module | `.bkit/core/engine/commands/workflow/loop-defs.ts` | `git grep -n 'loops\.js' -- .bkit/core/engine/`; `docs/capabilities.md` § Import-time side effects | `.bkit/core/engine/commands/workflow/loops.ts` (imported by `counters.ts`, `status.ts`, and `decisions.ts`) | NEW | Reason (b): extending `.bkit/core/engine/commands/workflow/loops.ts` in place with `loopsCommand` requires importing `counters.ts`, `status.ts`, and `step-base.ts`, breaking `loops.ts`'s zero-cycle leaf contract and creating ESM circular dependencies with its callers `counters.ts`, `status.ts`, and `decisions.ts`. |
| Unit-test the extracted `loop-defs.ts` leaf helper module required by `conventions.test.ts` | `.bkit/core/engine/commands/workflow/loop-defs.test.ts` | `git grep -n -e HELPER_SOURCES -e untested -- .bkit/core/engine/commands/conventions.test.ts` | `.bkit/core/engine/commands/workflow/loops.test.ts` (tests `loops.ts`) | NEW | Reason (b): `conventions.test.ts` requires every `.ts` file in `commands/workflow/` to have a sibling `<name>.test.ts` file; repurposing `loops.test.ts` alone would break `conventions.test.ts` (`command sources -> each have a test file next to them`) once `loop-defs.ts` is extracted alongside `loops.ts`. |
| Describe and decide each fix-loop round (`next`, `maxExceeded`, pause fields, `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatLine`, `gateCommand`) and register `bkit loops next` | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/registry.ts` | `git grep -l -e LOOPS -e fixTestStep -e loopGateStep -e gatedCheckStep -- .bkit/core/engine/`; `docs/capabilities.md` § Register | `loops.ts`; `loopProgress()`, `frozenAskSetting()`, `askSetting()`, `grantCount()`, and `SOURCE_PATHS` in `counters.ts`; `repeatStrategy()` in `ledgers/status.ts`; `stepBase()` in `step-base.ts`; `decisionHeader()` / `foldDecision()` in `open-decision.ts`; `resolveBkitBinary()` in `repo.ts`; `COMMANDS` in `commands/registry.ts` | EXTEND | Export `SOURCE_PATHS` and a frozen-limit + effective-`ask` helper from `counters.ts`, point `counters.ts`, `status.ts`, and `decisions.ts` at `./loop-defs.js`, implement `loopsCommand` (`bkit loops next`) in `loops.ts`, and register `loopsCommand` in `commands/registry.ts`. |
| Restore mid-loop resume state for holistic `gateRerun` pauses and Step 9 holistic `retry` resumes while preserving multi-group progress | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`, `.bkit/core/engine/commands/workflow/step-table.ts` | `git grep -n -e verifyAttempt -e testAttempt -e build-plan-gaps-remediate-holistic -e runProgress -- .bkit/core/engine/` | `OpenDecision` / `openDecision()` in `open-decision.ts`, `workflowsCommand` (`start` output) in `workflows.ts`, and `WORKFLOW_STEPS.build` / `runProgress()` / `DECISION_ROUTES.build` in `step-table.ts` | EXTEND | Add `holisticAttempt: num("Holistic attempt")` to `OpenDecision` / `openDecision()` and `workflows.ts` `start` output docs, move `build-plan-gaps-remediate-holistic` to Step 9 (`Plan Gaps Remediate`) in `WORKFLOW_STEPS.build`, and keep it ungrouped in `runProgress()`. |
| Unify `bkit-build.md` Steps 8, 9, 10, and 12 around `bkit loops next`, delete duplicate holistic remediation, resume read-backs, and per-step `exit 81` lines, and sync instruction/ceiling gates | `.bkit/core/workflows/bkit-build.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json` | `git grep -n -e 'exit 81' -e 'counters route' -e HOLISTIC_ATTEMPT -e GATE_VERDICT -- .bkit/core/workflows/bkit-build.md`; `scripts/gate/bkit-text-ceiling.mjs` | Existing Steps 8, 9, 10, 12, 13, 14, `Resume`, `Failure Path`, and `Decision Pause` in `bkit-build.md`, `.bkit/instructions.md`, and `scripts/gate/bkit-text-ceiling.json` | EXTEND | Rewrite Steps 8, 9, 10, 12, 13, and 14 in `bkit-build.md` to call `bkit loops next` and follow `next`, update `Failure Path` (`--max-exceeded`) and `Gate rerun`, delete Step 10 sub-steps 7-12, Step 8's eight-way route, both `GATE_VERDICT` read-backs, both `HOLISTIC_ATTEMPT` resume checks, and the five per-step `exit 81` lines, and update `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`. |
| Update workflow/CLI/testing documentation, capability diagrams, render snapshots, compiled `dist/`, and host mirrors | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` | `git grep -n -e 81 -e 'loops\.test\.ts' -e 'Plan Verify Holistic' -- .bkit/core/.bkit/ docs/testing.md`; `tools/cli-doc.ts` | `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md` (`pnpm cli:sync`), `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` (`bkit-graphify.sh`), and `render/trackers.test.ts` | EXTEND | Remove duplicate exit-81 workflow re-run prose in `.bkit/core/.bkit/workflows.md` (`§ Architectural Patterns`) and update `/bkit-build` loop documentation, run `pnpm cli:sync` for `.bkit/core/.bkit/cli.md`, update `docs/testing.md` inventory rows, refresh `docs/capabilities.md`, `DETAILS.md`, and `.none.txt` snapshots, rebuild `dist/`, and run `node dist/cli.js upgrade`. |

## Architecture & Component Changes

Edits apply only to canonical sources under `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and project-owned `docs/testing.md`. Generated `.bkit/core/.bkit/cli.md`, `docs/capabilities.md`, `DETAILS.md`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, compiled `dist/`, and installed host mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are refreshed through their respective scripts and `node dist/cli.js upgrade`.

**Ledger rows:** `1000-loops-next-unifies-build-fix-loops`, `1000-step-9-shared-verify-and-holistic-remediation`, `1000-strategy-label-cleanup-owned-by-907`, `1000-debug-test-loop-routing-owned-by-1013`

### Database Migrations

None — bkit has no database, and `status.jsonl` / decision-file formats remain backward-compatible with zero file-rewrite migrations.

### Engine Fix-Loop Router & Resume Helpers

Extracts the zero-command-import loop table into `loop-defs.ts`, implements `bkit loops next` in `loops.ts`, wires holistic `gateRerun` attempt recovery into `openDecision`, and moves holistic gap remediation to Step 9 in `WORKFLOW_STEPS.build` while keeping multi-group `runProgress` intact.

#### [NEW] `.bkit/core/engine/commands/workflow/loop-defs.ts`

- **Reuse Check:** `Reuse Inventory` row 1, reason (b) — placing `loopsCommand` inside `loops.ts` while `counters.ts`, `status.ts`, and `decisions.ts` import `loops.ts` creates ESM circular dependencies.
- Holds pure `FixLoop`, `LOOPS` (`verify`, `holistic`, `tests` extended with `workflow: "build"`, `pauseStep`, `afterFixPauseStep`, `pauseQuestion`, `countStep`, and `gateCommandLabel`), `OTHER_FIX_TESTS`, `loopGateStep()`, `fixTestStep()`, and `gatedCheckStep()`, with zero imports from `commands/workflow/*`.

#### [NEW] `.bkit/core/engine/commands/workflow/loop-defs.test.ts`

- **Reuse Check:** `Reuse Inventory` row 2, reason (b) — `conventions.test.ts` requires every `.ts` file in `commands/workflow/` to have a sibling `<name>.test.ts` file.
- Tests `LOOPS`, `loopGateStep()`, `fixTestStep()`, and `gatedCheckStep()` and asserts `loop-defs.ts` carries zero relative command-module imports.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** all three files exist.
- Point `counters.ts`, `status.ts`, and `decisions.ts` imports at `./loop-defs.js` instead of `./loops.js`.
- Export `SOURCE_PATHS` and a frozen-limit + effective-`ask` helper (`resolvePointLimit`, wrapping `frozenAskSetting`, `askSetting`, `grantCount`, and `headlessRun`) from `counters.ts` so `loops.ts` reads frozen run allowances and source pathspecs without duplicating logic.

#### [MODIFY] `.bkit/core/engine/commands/workflow/loops.ts`

- **Existence Check:** the file exists.
- Re-export `loop-defs.ts` exports and export `loopsCommand: CommandSpec` (`noun: "loops"`, `verbs: { next }`, `use: "workflow"`), accepting `--file` (required), `--workflow` (optional, default `"build"`), `--loop` (required: `verify | holistic | tests`), `--group` (required on `verify`, rejected with `EXIT.USAGE` on ungrouped loops), `--outbox` (optional; required with `EXIT.USAGE` when `gateVerdict === "FAIL"`), and `--bkit` (optional, defaulting to `resolveBkitBinary(checkoutRoot)` so `gateCommand` never emits an unexpanded literal `"{BKIT}"` placeholder), declaring `EXIT_NO_STATUS` (`3`) and `EXIT_NO_OWN_ROW` (`4`) in `exitCodes`.
- Output schema (both `key: value` text and `--json`, with zero `strategy`, `nextStrategy`, `lastStrategy`, or `finalSpent` fields):
  - `next`: `"continue" | "fix" | "pause" | "failure"`
  - `maxExceeded`: `boolean` (`true` when `next === "failure"`, `false` otherwise, preserving `Failure Path`'s `--max-exceeded` handover contract)
  - `attempt`: positive integer for the active check/test round
  - `gateVerdict`: `"PASS" | "FAIL" | "SKIPPED"` (`"SKIPPED"` when no gate row ran for `attempt`, eliminating workflow file-existence probes)
  - `loosened`: string from the verify report's `Loosened:` header via `artifacts[0]` (`"none"` when absent or not applicable)
  - `scope`: `"fixable only"` when `verify` fails with fixable gaps or on any `holistic` fix round, else `""`
  - `repeatTests`: `string[]` of repeated failing test names from `status.jsonl` `test-run` rows
  - `repeatLine`: `"Repeat tests: <comma-separated names>"` when `repeatTests` is non-empty, else `""`
  - `gateCommand`: full `Group gate: "<resolved --bkit>" tests run ... --log="<outbox>/..."` or `Holistic gate: "<resolved --bkit>" tests run ... --log="<outbox>/..."` Context line when `gateVerdict === "FAIL"` (deriving `groupBase` from `build-group-start` for `verify` and `run` from `runNumber` for `holistic`), else `""`
  - Pause fields (non-null when `next === "pause"`, null otherwise): `pauseQuestion` (`"VERIFY_GAPS" | "TESTS_LOOP"`), `pauseLoop` (`"verify" | "holistic" | "tests" | null`), `pauseStep` (`8 | 9 | 10 | 12`), `pausePoint` (`"build.verify" | "build.holistic" | "build.tests"`), `pauseMax` (effective limit including `allowance-granted` rows), `pauseAttempt` (completed round count passed to `decisions counts --attempt`: `attempt` on `verify` / `tests`, completed `build-plan-gaps-remediate-holistic` count on `holistic`), and `sourceChanged` (`boolean | null`).
- State transitions handled from chronological `status.jsonl` row order in the active run (locating verify, remediate, and decision files via each `step-done` row's `artifacts[0]`):
  1. **Mid-loop resume (`build-decision` `route: "retry"` chronologically after the latest check/gate/fix row, or `build-failure-diagnose` before `build-failure-remediate`):** returns `next: "fix"` with restored `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatTests`, `repeatLine`, and `gateCommand`.
  2. **Post-`Gate rerun` (`build-group-gate` or `build-holistic-gate` for `attempt` chronologically after a `build-decision` `route: "verify" | "holistic" | "retry"` row whose non-loop items `Q2..Qn` are all settled via `Accept` / `Accept (assumed)` in `open-decision.ts`):** returns `next: "continue"` when `gateVerdict === "PASS"`, and evaluates rule 4 with settled verify gaps (`verifyVerdict = "PASS"`) when `gateVerdict === "FAIL"`.
  3. **Post-fix (`build-plan-gaps-remediate` or `build-plan-gaps-remediate-holistic` chronologically after the check/gate row and any prior `retry` decision for `attempt`):** reads `Fixed` from `artifacts[0]` (treating an absent `Fixed:` header as non-zero for `#1067` compatibility) and checks source diff since `stepBase` via `runGit` (`SOURCE_PATHS`: `stepBase === null` or `git diff --quiet` exit `0` → `sourceChanged = false`, exit `1` → `true`, `status > 1` or `!found` → `CommandError`); returns `next: "pause"` (`pauseStep: 9` for `verify`, `10` for `holistic`, `pauseAttempt` = completed rounds, `pauseLoop` set when `gateVerdict === "FAIL"`) when `!sourceChanged || fixed === 0`, else `next: "continue"`. (`build-failure-remediate` as latest row returns `next: "continue"`.)
  4. **Post-check (`build-plan-verify` / `build-group-gate`, `build-plan-verify-holistic` / `build-holistic-gate`, or `build-run-tests`):** evaluates clean completion (`continue`), exact `bkit-build.md` limit/fixability/headless parity (`verify` compares `K` vs `max` and still pauses with `pauseLoop: null` on open `CONCERNS` / `FAIL` gaps at `K = max` or `Fixable: false` at `K < max`, returning `failure` + `maxExceeded: true` on `K > max` or red-gate-only `K = max` when `ask` is `false` / headless; `holistic` compares `fixCount + 1` vs `max` with `pauseAttempt: fixCount` and fixes red gates even when `Fixable: false`; `tests` compares `K` vs `max` and pauses on `stuck` / `worse` `loopProgress` trend regardless of `ask`), else `fix`.

#### [MODIFY] `.bkit/core/engine/commands/registry.ts`

- **Existence Check:** the file exists.
- Import `loopsCommand` from `./workflow/loops.js` and add it to `COMMANDS`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/workflows.ts`

- **Existence Check:** both files exist.
- Add `holisticAttempt: number | null` to `OpenDecision`, populate `holisticAttempt: num("Holistic attempt")` in `openDecision()` alongside `verifyAttempt` and `testAttempt`, and add `holisticAttempt` to `workflowsCommand.verbs.start.output.openDecision` in `workflows.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** the file exists.
- Update `build-plan-gaps-remediate-holistic` in `WORKFLOW_STEPS.build` from `number: 10, title: "Plan Verify Holistic"` to `number: 9, title: "Plan Gaps Remediate"`, keeping `step: "build-plan-gaps-remediate-holistic"` and `resumeAt: "build-plan-tasks"`.
- Update `runProgress()` to match `input.step` ahead of `input.number` when provided — falling back (`??`) to `input.number` when `input.step` is absent from `WORKFLOW_STEPS` (e.g., `build-decision` from `steps.ts:695`) — and treat `build-plan-gaps-remediate-holistic` as ungrouped (`grouped = false`) at its post-group progress position (`6 + 3 * groups.length + 1`), preventing multi-group percentage rollbacks or `· Group 1 of N` labels.

### Build Workflow, Shared Instructions & Audit Tests

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- **Resume (`:50-82`), Limits (`:118`), Failure Path (`:129`), and Decision Pause (`:209-385`):**
  - Remove `- **If** step = build-plan-gaps-remediate-holistic → Step 10 sub-step 9.` from `Resume` (`status resume` now returns `number: 9`, `step: build-plan-gaps-remediate-holistic`).
  - In `Open decision` step 1 (`:59`), also hold `holisticAttempt` as `HOLISTIC_ATTEMPT`; in `Gate rerun` step 5 (`:80-81`), drop the dead `VERIFY_VERDICT = PASS` and `HOLISTIC_VERDICT = PASS` assignments (`bkit loops next` handles post-`Gate rerun` directly).
  - Update `**Limits:**` (`:118`) and `Failure Path` step 1 (`:129`) so `--max-exceeded` is passed when `bkit loops next` printed `maxExceeded` = `true` (`next` = `failure`).
  - In `Decision Pause` step 2 (`:209`), pass `--attempt={PAUSE_ATTEMPT}` on `--loop` `decisions counts` calls (falling back to the held attempt on an uncounted legacy pause); in step 6 (`:336,348`), name `--point=build.verify` and `--point=build.tests` explicitly alongside `--point=build.holistic`; in step 7 (`:377-378`), route both `From: verify` and `From: holistic` `retry` decisions to Step 9 (`LOOP` = `verify` or `holistic`).
- **Step 8 — Plan Verify:** remove `- **If** exit 81 → end turn, re-run this block.` (`:846`), drop the prose `GATE_VERDICT = SKIPPED` assignments, and replace sub-steps 10-12 (including sub-step 11's eight-way route) with one `bkit loops next --file="{STATUS}" --workflow=build --loop=verify --group={GROUP} --outbox="{OUTBOX}" --bkit="{BKIT}"` sub-step (clearing `PAUSE_LOOP` when `pauseLoop` is `null`) that follows `LOOP_NEXT` (`continue` → Step 7 without asking, `fix` → `LOOP` = `verify` → Step 9, `pause` → **Decision Pause**, **else** → **Failure Path**).
- **Step 9 — Plan Gaps Remediate:** serve both `LOOP = verify` and `LOOP = holistic` while keeping Step 9 under `< 19` condition occurrences and `< 14` condition lines. On resume (`LOOP` not held), set `LOOP` from `status resume`'s `step` (`holistic` when `build-plan-gaps-remediate-holistic`, else `verify`), run `bkit loops next` once (with `--bkit="{BKIT}"` and `--outbox="{OUTBOX}"`), and hold `attempt` as `VERIFY_ATTEMPT` (`verify`) or `HOLISTIC_ATTEMPT` (`holistic`) along with `gateVerdict`, `loosened`, `scope`, `repeatLine`, and `gateCommand` (deleting the `VERIFY_ATTEMPT`, `VERIFY_VERDICT`, file-existence, and `GATE_VERDICT` read-back blocks at `:895-909`). Keep the loosened-test restore sub-step when `VERIFY_LOOSENED` != `none`, read only `nextStrategy` from literal `status route --step=build-plan-gaps-remediate --group={GROUP} --require=strategy` (`verify`) or `status route --step=build-plan-gaps-remediate-holistic --require=strategy` (`holistic`), invoke `@bkit-build-plan-gaps-remediate` with pre-formatted `{REPEAT_LINE}`, `{GATE_COMMAND}`, `Scope`, and **two separate `Create:` lines** (one per artifact path for `build-plan-gaps-remediate` and `build-plan-gaps-remediate-holistic` so `verdict-vocabulary.test.ts`'s `artifactProducers()` sees both artifacts), finish via literal fenced `steps finish --step=build-plan-gaps-remediate ... --number=9` (`verify`) or `steps finish --step=build-plan-gaps-remediate-holistic ... --number=9` (`holistic`), then run `bkit loops next` (clearing `PAUSE_LOOP` when `pauseLoop` is `null`) and follow `LOOP_NEXT` (`continue` → Step 7 for `holistic` or Step 8 for `verify`, `pause` → **Decision Pause**, **else** → **Failure Path**).
- **Step 10 — Plan Verify Holistic:** delete the first `HOLISTIC_ATTEMPT` resume check in sub-step 5 (`:996-1000`), delete `- **If** exit 81 → end turn, re-run this block.` (`:1006`), delete sub-steps 7-12 (`:1014-1069`, including the holistic prose route, the second `HOLISTIC_ATTEMPT` resume check, the `GATE_VERDICT` resume read-back, and the duplicate holistic remediation sub-steps), update Gate 10 bullets for shared Step 9 remediation, and add sub-step 7 calling `bkit loops next --file="{STATUS}" --workflow=build --loop=holistic --outbox="{OUTBOX}" --bkit="{BKIT}"` (clearing `PAUSE_LOOP` when `pauseLoop` is `null`) and following `LOOP_NEXT` (`continue` → Step 11, `fix` → `LOOP` = `holistic` → Step 9, `pause` → **Decision Pause**, **else** → **Failure Path**).
- **Step 12 — Run Tests, Step 13 — Failure Diagnose, Step 14 — Failure Remediate, Step 15, and Step 16:** delete `- **If** exit 81 → end turn, re-run this block.` from Step 12 (`:1174`), Step 15 (`:1309`), and Step 16 (`:1412`), leaving the rule once in header `**Commands:**` (`:36`) and keeping Step 16 sub-step 6's `**CI wait turn-loop**` (`:1464`). Replace Step 12 sub-step 4 with `bkit loops next --file="{STATUS}" --workflow=build --loop=tests` (`continue` → Step 15, `fix` → Step 13, `pause` → **Decision Pause**, **else** → **Failure Path**). In Steps 13 and 14, restore unheld `TEST_ATTEMPT` (and `{REPEAT_LINE}` in Step 13) via `bkit loops next --file="{STATUS}" --workflow=build --loop=tests` instead of `counters derive` / `repeatTests`.

#### [MODIFY] `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** both files exist.
- Remove `workflow-strategy-held`, `workflow-repeat-tests-context`, and `workflow-test-verdict-pass` from `## Clauses` in `.bkit/instructions.md` (moving `bkit-debug.md`'s lines to `## Local Instructions` so no clause drops below `SHARED_MIN.workflow = 2` or triggers `retired` auto-rewrites on `bkit-build.md`), drop `bkit-build` from `workflow-tests-lock-wait` `carriers`, drop `bkit-build` from `carriers` and add `- except: bkit-build` on `workflow-limits` and `workflow-max-exceeded`, update `## Local Instructions` via `pnpm instructions:sync`, and lower `workflows.ceiling` in `scripts/gate/bkit-text-ceiling.json` to match the reduced working-tree word count while keeping its `reason` string.

#### [MODIFY] `.bkit/core/engine/commands/conventions.test.ts`, `.bkit/core/engine/commands/workflow/loops.test.ts`, `.bkit/core/engine/commands/workflow/step-table.test.ts`, `.bkit/core/engine/commands/workflow/open-decision.test.ts`, `.bkit/core/engine/commands/workflow/workflows.test.ts`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`, `.bkit/core/engine/checks/status-holes.test.ts`

- **Existence Check:** all nine test files exist.
- Replace `commands/workflow/loops.ts` with `commands/workflow/loop-defs.ts` in `HELPER_SOURCES` in `conventions.test.ts`; add unit, post-`Gate rerun`, and mid-loop resume tests in `loops.test.ts`, `step-table.test.ts` (including multi-group `runProgress` and updating `:354-369, 402-414`), and `open-decision.test.ts`; update `workflows.test.ts:581-596` (strict `.toEqual` on `r.json.openDecision`) for `holisticAttempt: null`; add a holistic Step 9 branch regression check and update `reports an untaken route arm as unexercised` (`:1539-1563`, switching from Step 12's removed branched `counters route` to another real branched call in `bkit-build.md` such as Step 8's branched `tests plan-check` / `tests run` or Step 5's branched `steps finish`) in `status-holes.test.ts`; and update `workflow-shape.test.ts` (`Decision Pause` holistic retry route at `:583-604` updating `:599` `Step 10 sub-step 9` → `Step 9`, `sharedStepNumbers`, `commentNumberProblems`, `status route --require=strategy`, `fix loops ask only when the last round made no progress` at `:2799-2809`, `rendered build planned-test lock` at `:3116-3131` updating `:3121` `toHaveLength(4)` → `3`, `build gaps-fix source checks` at `:3264-3288`, Step 8/9/10/12 shape assertions at `:1201-1323, 3240-3261`, and Steps 8/9/10 condition occurrences `< 26`/`< 19`/`< 27` and lines `< 26`/`< 14`/`< 24`), `local-gate-audit.test.ts` (`:163, 263-338, 488-503, 558-598`), and `counter-prose-audit.test.ts` (`:240-257, 402-468, 801-820`).

### Catalogs, Documentation & Generated Mirrors

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

- **Existence Check:** all five files exist.
- Trim the duplicate workflow `exit 81` re-run prose in `.bkit/core/.bkit/workflows.md` `§ Architectural Patterns` (`**Tests-lock wait**`, `:109`) while keeping `§ Shared Header Anatomy` (`**Commands**`, `:239`), and update `/bkit-build` Steps 8, 9, 10, 12, 13, 14 and `§ Decision Pause` to describe `bkit loops next` and shared Step 9 remediation.
- Run `pnpm cli:sync` to add `### loops` (`bkit loops next`) and `openDecision.holisticAttempt` to `.bkit/core/.bkit/cli.md`, update `.bkit/core/.bkit/cli.md` and `docs/testing.md` prose/inventory rows (`loop-defs.test.ts` included), rebuild `dist/`, update `.none.txt` render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` from the working tree via `bkit-graphify.sh build && register`, and run `node dist/cli.js upgrade`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Hand-written fix-loop routing in `.bkit/core/workflows/bkit-build.md` (Step 8 sub-step 11 eight-way route, Step 9 and Step 10 `branches scan-diff` no-progress routes, Step 10 sub-steps 7-12 holistic copy, and Step 12 `counters route` + `counters progress` route) | `bkit loops next` in `.bkit/core/engine/commands/workflow/loops.ts` (`loop-defs.ts` leaf) and shared Step 9 in `.bkit/core/workflows/bkit-build.md` | DELETE | Eliminates three diverging prose copies of the same loop state machine and reduces condition occurrences and lines in Steps 8, 9, and 10 below their `138a8e9e1` counts. |
| Mid-loop resume read-backs and dead `Gate rerun` prose overrides in `.bkit/core/workflows/bkit-build.md` (`Gate rerun` `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS`, Step 9 `VERIFY_ATTEMPT` / `VERIFY_VERDICT` / `GATE_VERDICT` blocks, Step 10's two `HOLISTIC_ATTEMPT` checks and `GATE_VERDICT` block, and Steps 13-14 `TEST_ATTEMPT` `counters derive` blocks) | `bkit loops next` in `.bkit/core/engine/commands/workflow/loops.ts` and `holisticAttempt` on `OpenDecision` in `.bkit/core/engine/commands/workflow/open-decision.ts` | DELETE | Restores `attempt`, `gateVerdict` (`SKIPPED` and post-`Gate rerun` included), `loosened`, `repeatLine`, and `gateCommand` from persisted state in one engine call without workflow file probes. |
| Per-step `- **If** exit 81 → end turn, re-run this block.` lines in `.bkit/core/workflows/bkit-build.md` (Steps 8, 10, 12, 15, 16) and duplicate workflow re-run prose in `.bkit/core/.bkit/workflows.md` (`§ Architectural Patterns` — `**Tests-lock wait**`, `:109`) | Header `**Commands:**` bullet (`:36`) in `.bkit/core/workflows/bkit-build.md` and `§ Shared Header Anatomy` `**Commands**` row (`:239`) in `.bkit/core/.bkit/workflows.md` | DELETE | States the `exit 81` turn-end retry rule once in the shared Protocol header instead of repeating it on every test and push exit list in `bkit-build.md`. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Record `1000-loops-next-unifies-build-fix-loops` and `1000-step-9-shared-verify-and-holistic-remediation` (updated during review merge). |
| `docs/deferrals.jsonl` | Record `Exempt` `own-cycle` boundary rows `1000-strategy-label-cleanup-owned-by-907` and `1000-debug-test-loop-routing-owned-by-1013` (completed during planning). |
| `.bkit/core/.bkit/workflows.md` | Trim the duplicate workflow `exit 81` re-run prose in `§ Architectural Patterns` (`**Tests-lock wait**`, `:109`) while keeping `§ Shared Header Anatomy` (`**Commands**`, `:239`), and update `/bkit-build` Steps 8-10, 12-14, and `§ Decision Pause` to reflect `bkit loops next` and shared Step 9 remediation (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Run `pnpm cli:sync` to add `### loops` (`bkit loops next`) and `openDecision.holisticAttempt`, and update `status.jsonl` reader prose in `.bkit/core/.bkit/workflows.md` / `cli.md` (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/instructions.md` | Remove `workflow-strategy-held`, `workflow-repeat-tests-context`, and `workflow-test-verdict-pass` from `## Clauses`, drop `bkit-build` from `workflow-tests-lock-wait` `carriers`, except `bkit-build` on `workflow-limits` and `workflow-max-exceeded`, and run `pnpm instructions:sync`. |
| `scripts/gate/bkit-text-ceiling.json` | Lower `workflows.ceiling` to the new `bkit-build.md` working-tree word total while keeping its `reason` string. |
| `docs/testing.md` | Add test-inventory row for `loop-defs.test.ts` and update rows for `loops.test.ts`, `step-table.test.ts`, `open-decision.test.ts`, `workflow-shape.test.ts`, `local-gate-audit.test.ts`, and `counter-prose-audit.test.ts`. |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol counts and capability diagrams via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check`. |

## Rollback Strategy

Code-only — `git revert` sufficient. `bkit loops next` writes no new `status.jsonl` event types, and Step 9 preserves both `build-plan-gaps-remediate` and `build-plan-gaps-remediate-holistic` step keys on disk, so runs started before or after the change leave standard `status.jsonl` rows that require no file migration on revert.

## Agent Execution Runbook

**Integration shape (advice only):** one PR for all four tasks is fine, and packing all four tasks into one group ensures `loop-defs.ts`, `bkit loops next`, the mid-loop resume helpers, `bkit-build.md`, and the workflow/catalog sync land together before the group gate runs.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); existing assertions outside the new `TEST FIRST` blocks are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Build `bkit loops next`, pin mid-loop resumes, and unify `bkit-build.md` fix loops

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Extract zero-cycle `loop-defs.ts`, implement `bkit loops next` for check and post-fix rounds across `verify`, `holistic`, and `tests`, and register `loopsCommand` in `COMMANDS`
  - **CREATE:** `.bkit/core/engine/commands/workflow/loop-defs.ts`: zero-command-import `FixLoop`, `LOOPS` (extended with routing metadata), `OTHER_FIX_TESTS`, `loopGateStep`, `fixTestStep`, and `gatedCheckStep`
  - **CREATE:** `.bkit/core/engine/commands/workflow/loop-defs.test.ts`: unit tests covering `LOOPS` helpers and asserting zero command-module imports in `loop-defs.ts`
  - **READ:** `docs/architecture.md`: CLI command dispatch and `commands/registry.ts` boundaries
  - **READ:** `docs/security.md`: § Input validation and § Shell Injection (`runGit` argv safety)
  - **READ:** `docs/testing.md`: unit test conventions for `loop-defs.test.ts`, `loops.test.ts`, and `conventions.test.ts`
  - **READ:** `docs/data-schema.md`: `status.jsonl` record conventions
  - **READ:** `repeatStrategy` in `.bkit/core/engine/ledgers/status.ts`: repeated failing test extraction across `test-run` rows
  - **READ:** `stepBase` in `.bkit/core/engine/commands/workflow/step-base.ts`: commit baseline before a fix step's row
  - **READ:** `resolveBkitBinary` in `.bkit/core/engine/commands/workflow/repo.ts`: default `--bkit` binary path resolution
  - **READ:** `decisionHeader` in `.bkit/core/engine/commands/workflow/open-decision.ts`: zero-cycle markdown header parsing for `artifacts[0]`
  - **UPDATE:** `SOURCE_PATHS` in `.bkit/core/engine/commands/workflow/counters.ts`: export `SOURCE_PATHS` and a frozen-limit + effective-`ask` helper (`frozenAskSetting` / `askSetting` / `grantCount` / `headlessRun`), and import `./loop-defs.js`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.ts`: import `fixTestStep` and `gatedCheckStep` from `./loop-defs.js`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: import `LOOPS` and `loopGateStep` from `./loop-defs.js`
  - **UPDATE:** `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: re-export `loop-defs.ts` symbols and export `loopsCommand` (`bkit loops next`) accepting `--file`, `--workflow`, `--loop`, `--group`, `--outbox`, and `--bkit`, computing `next`, `maxExceeded`, `attempt`, `gateVerdict`, `loosened`, `scope`, `repeatTests`, `repeatLine`, `gateCommand`, and pause fields with exact `bkit-build.md` limit/fixability/headless parity
  - **UPDATE:** `COMMANDS` in `.bkit/core/engine/commands/registry.ts`: register `loopsCommand`
  - **UPDATE:** `HELPER_SOURCES` in `.bkit/core/engine/commands/conventions.test.ts`: replace `commands/workflow/loops.ts` with `commands/workflow/loop-defs.ts` in `HELPER_SOURCES` and add the planned convention test for `bkit loops next`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: add unit tests covering `continue`, `fix`, `pause`, and `failure` (`maxExceeded: true`) across `verify`, `holistic`, and `tests`, post-fix `Fixed` / source-diff routing (including absent `Fixed:` and post-retry fixes), and CLI flag / status error validation
  - **DONE WHEN:** `loop-defs.ts` has zero command-module imports, `bkit loops next` is registered in `COMMANDS` without ESM cycles (`pnpm exec tsx .bkit/core/engine/cli.ts loops next --help` exits 0), emits `next` (`continue|fix|pause|failure`), `maxExceeded`, `attempt`, `gateVerdict` (`PASS|FAIL|SKIPPED`), `loosened`, `scope`, `repeatTests`, `repeatLine`, `--bkit`-resolved `gateCommand`, and pause fields across `verify`, `holistic`, and `tests`, rejects invalid `--loop` / `--group` / missing-`--outbox` combinations with exit 2 (and missing status/rows with exit 3 / 4), and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/loop-defs.test.ts .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/conventions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loop-defs.test.ts` `loop-defs exports LOOPS and gate helpers with zero command-module imports` fails on `loop-defs.ts` being absent or importing from `commands/workflow/`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes verify rounds across continue, fix, pause, and failure with gateCommand and repeatLine` fails on `bkit loops next --loop=verify` not being implemented or returning wrong `next`, `maxExceeded`, `--bkit`-resolved `gateCommand`, `repeatLine`, or headless open-gap `pause` values
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes holistic rounds across continue, fix, pause, and failure using holistic fix-round limits` fails on `bkit loops next --loop=holistic` not treating 0-failure `CONCERNS` as clean, not fixing a red gate when `Fixable: false`, or miscounting `build-plan-gaps-remediate-holistic` rounds
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes tests rounds across continue, fix, pause on stuck or worse trend, and failure at limit` fails on `bkit loops next --loop=tests` not routing `stuck` / `worse` trends to `pause` regardless of `ask` or used-up allowances to `pause` / `failure` (`maxExceeded: true`)
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next routes post-fix verify and holistic rounds to continue on code changes or pause when Fixed is 0 or source is unchanged` fails on post-remediation `bkit loops next` calls not detecting explicit `Fixed: 0`, unchanged source files, or `pauseStep: 10` / `pauseAttempt` on holistic pauses
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next rejects unknown loops, missing group on verify, and unexpected group on holistic or tests` fails on invalid `--loop`, `--group`, or missing red-gate `--outbox` flags not exiting 2 (or missing `status.jsonl` / check rows not exiting 3 / 4)
    - `.bkit/core/engine/commands/conventions.test.ts` `registered commands include bkit loops next with workflow conventions` fails on `loops` missing from `COMMANDS`, `loops.ts` remaining in `HELPER_SOURCES`, or `loop-defs.ts` missing from `HELPER_SOURCES`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Pin and implement mid-loop resume and post-`Gate rerun` recovery across `bkit loops next`, `openDecision`, `workflows.ts`, and `step-table.ts` (`WORKFLOW_STEPS.build` and `runProgress`)
  - **READ:** `docs/architecture.md`: workflow resume and decision state boundaries
  - **READ:** `docs/testing.md`: unit test conventions for `loops.test.ts`, `step-table.test.ts`, and `open-decision.test.ts`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.ts`: handle chronological mid-loop resume after `build-decision` `route: retry` (on `verify`, `holistic`, and `tests`), post-`Gate rerun` (`build-group-gate` / `build-holistic-gate` after a settled `build-decision` `route: verify | holistic | retry` row returning `next: continue` on `PASS` and routing purely on round allowance on `FAIL`), and after `build-failure-diagnose` (Step 14 resume), and omit all strategy keys on fresh and legacy `status.jsonl` logs
  - **UPDATE:** `OpenDecision` in `.bkit/core/engine/commands/workflow/open-decision.ts`: add `holisticAttempt: number | null`
  - **UPDATE:** `openDecision` in `.bkit/core/engine/commands/workflow/open-decision.ts`: parse `Holistic attempt` header into `holisticAttempt` so holistic `gateRerun` resumes hold `HOLISTIC_ATTEMPT` directly
  - **UPDATE:** `workflowsCommand` in `.bkit/core/engine/commands/workflow/workflows.ts`: add `holisticAttempt` to `start`'s `output.openDecision` help string
  - **UPDATE:** `WORKFLOW_STEPS` in `.bkit/core/engine/commands/workflow/step-table.ts`: move `build-plan-gaps-remediate-holistic` to `number: 9, title: "Plan Gaps Remediate"`, keeping `resumeAt: "build-plan-tasks"`
  - **UPDATE:** `runProgress` in `.bkit/core/engine/commands/workflow/step-table.ts`: match `input.step` ahead of `input.number` when provided — falling back (`??`) to `input.number` when `input.step` is absent from `WORKFLOW_STEPS` (e.g., `build-decision` from `steps.ts:695`) — and keep `build-plan-gaps-remediate-holistic` ungrouped (`grouped = false`) at its post-group progress position
  - **UPDATE:** `.bkit/core/engine/commands/workflow/loops.test.ts`: add mid-loop resume, post-`Gate rerun`, and strategy-free output tests across `verify`, `holistic`, and `tests`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: update existing holistic `retry` assertions (`:354-369, 402-414`) from `number: 10` to `number: 9` and add multi-group `runProgress` and `resumePoint` tests for `build-plan-gaps-remediate-holistic`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: add test verifying `openDecision` parses `Holistic attempt` into `holisticAttempt`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/workflows.test.ts`: update the strict `.toEqual` assertion on `r.json.openDecision` (`:581-596`) to include `holisticAttempt: null`
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit loops next` restores `attempt`, `gateVerdict` (`SKIPPED|PASS|FAIL`), `loosened`, `scope`, `repeatLine`, and `gateCommand` across every mid-loop resume and post-`Gate rerun` point of `verify`, `holistic`, and `tests` with zero strategy fields, `openDecision` returns `holisticAttempt` (documented in `workflows.ts`), `resumePoint` places holistic `retry` decisions at Step 9 (`build-plan-gaps-remediate-holistic`) while `runProgress` keeps it ungrouped at its post-group position, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume` fails on a resumed `verify` `retry` decision not returning `next: fix` with restored `attempt`, `gateVerdict`, `loosened`, `repeatLine`, and `gateCommand`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume` fails on a resumed `holistic` `retry` decision not returning `next: fix` with restored `attempt`, `gateVerdict`, `repeatLine`, and `gateCommand`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance` fails on a same-attempt `PASS` gate row after a settled `build-decision` `verify` / `holistic` / `retry` row re-routing to `fix` or `pause` instead of `continue`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next restores tests attempt, gateVerdict FAIL, and repeatLine when resumed at Step 13 retry or Step 14 after diagnose` fails on `loops next --loop=tests` not returning `next: fix`, `attempt`, `gateVerdict: FAIL`, and `repeatLine` after `build-decision` `retry` or `build-failure-diagnose`
    - `.bkit/core/engine/commands/workflow/loops.test.ts` `loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs` fails on strategy keys appearing in `bkit loops next` output or legacy `strategy` rows causing an error
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `resumePoint places holistic retry decisions at Step 9 Plan Gaps Remediate and runProgress keeps holistic fixes ungrouped after all groups` fails on `build-plan-gaps-remediate-holistic` reporting `number: 10` or `runProgress` formatting a multi-group holistic fix with `Group 1 of`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `openDecision parses Holistic attempt from a holistic pause header for gateRerun resume` fails on `openDecision` omitting `holisticAttempt` when `Holistic attempt:` is present

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Unify `bkit-build.md` Steps 8, 9, 10, 12, 13, and 14 on `bkit loops next`, delete Step 10 sub-steps 7-12, resume read-backs, and repeated `exit 81` lines, sync `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`, and update workflow audit tests
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting, § Workflows Only, § Before You Save
  - **READ:** `docs/testing.md`: markdown-invariant test rules for `workflow-shape.test.ts`, `local-gate-audit.test.ts`, `counter-prose-audit.test.ts`, and `status-holes.test.ts`
  - **READ:** `.bkit/core/engine/checks/status-holes.ts`: step section and literal `--step=` contract derivation rules
  - **READ:** `.bkit/core/engine/commands/workflow/steps.test.ts`: `workflowRowFields` literal `--step=` fence parity checks
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: route Steps 8, 9, 10, and 12 via `bkit loops next` (passing `--bkit="{BKIT}"` and `--outbox="{OUTBOX}"` on `verify` / `holistic` and clearing `PAUSE_LOOP` when `pauseLoop` is `null`); merge holistic remediation into Step 9 keeping literal fenced `--step=build-plan-gaps-remediate` and `--step=build-plan-gaps-remediate-holistic` (`--number=9`) calls, two separate `Create:` lines (one per artifact path so `verdict-vocabulary.test.ts`'s `artifactProducers()` sees both), and `VERIFY_ATTEMPT` / `HOLISTIC_ATTEMPT` holds; update `**Limits:**` (`:118`) and `Failure Path` (`:129`, `--max-exceeded` when `maxExceeded` = `true`); remove dead `VERIFY_VERDICT = PASS` / `HOLISTIC_VERDICT = PASS` overrides in `Gate rerun` (`:80-81`); delete Step 10 sub-steps 7-12, Step 8 sub-step 11's eight-way route, both `GATE_VERDICT` resume read-backs, both `HOLISTIC_ATTEMPT` resume checks, and the five per-step `exit 81` lines; hold `holisticAttempt` in `Open decision` step 1; restore unheld `TEST_ATTEMPT` / `{REPEAT_LINE}` in Steps 13-14 via `bkit loops next --loop=tests`; and pass explicit `--point=build.verify` and `--point=build.tests` on `counters grant`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: trim the duplicate workflow `exit 81` re-run prose in `§ Architectural Patterns` (`**Tests-lock wait**`, `:109`) so `§ Shared Header Anatomy` (`**Commands**`, `:239`) is its single workflow home
  - **UPDATE:** `.bkit/instructions.md`: remove `workflow-strategy-held`, `workflow-repeat-tests-context`, and `workflow-test-verdict-pass` from `## Clauses` (moving `bkit-debug.md` lines to `## Local Instructions`), drop `bkit-build` from `workflow-tests-lock-wait` `carriers`, drop `bkit-build` from `carriers` and add `- except: bkit-build` on `workflow-limits` and `workflow-max-exceeded`, and run `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower `workflows.ceiling` directly to the new working-tree word count while preserving `reason`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three planned tests covering `bkit loops next` routing (no re-read or re-decision, `--max-exceeded` wiring, literal Step 9 `--step=` fences), Steps 8/9/10 condition occurrences (`< 26`, `< 19`, `< 27`) and condition lines (`< 26`, `< 14`, `< 24`), and deletion of Step 10 sub-steps 7-12 and resume read-backs, updating `Decision Pause` holistic retry route (`:583-604`, `:599` `Step 10 sub-step 9` → `Step 9`), `sharedStepNumbers` (`:1072-1077`), `status route --require=strategy` (`:1634-1660`), `fix loops ask only when the last round made no progress` (`:2799-2809`), `rendered build planned-test lock` (`:3116-3131`, updating `:3121` `toHaveLength(4)` → `3` for the shared Step 9 `exit 11` line), `build gaps-fix source checks` (`:3264-3288`), and Step 8/9/10/12 shape assertions (`:1201-1323, 3240-3261`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts`: add the two planned tests enforcing single-home `exit 81` in `bkit-build.md` / `.bkit/core/.bkit/workflows.md` and `loops next` `--bkit`-resolved `Group gate` / `Holistic gate` command generation, updating `:163, 263-338, 488-503, 558-598`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: add the planned test and update `counterNames`, `named`, and `9. holistic loop wiring` (`:240-257, 402-468, 801-820`) for `bkit loops next` and `counters grant`
  - **UPDATE:** `.bkit/core/engine/checks/status-holes.test.ts`: add a holistic Step 9 branch regression check confirming `deriveContract` and `check` report zero `evidenceHoles` or `unexpected` entries, and update `reports an untaken route arm as unexercised` (`:1539-1563`) to assert against another real branched call in `bkit-build.md` (such as Step 8's branched `tests plan-check` / `tests run` or Step 5's branched `steps finish`) now that Step 12's `counters route` is replaced by unconditional `bkit loops next`
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** Steps 8, 9, 10, and 12 in `.bkit/core/workflows/bkit-build.md` follow `run → finish → loops next → follow next` with zero steps re-reading or re-deciding values `loops next` printed, Step 8 has `< 26` condition occurrences and `< 26` lines, Step 9 has `< 19` condition occurrences and `< 14` lines, Step 10 has `< 27` condition occurrences and `< 24` lines (with sub-steps 7-12, both `HOLISTIC_ATTEMPT` checks, and both `GATE_VERDICT` read-backs removed), `exit 81 → end turn, re-run` appears once in `bkit-build.md` (`:36`), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values` fails on `bkit-build.md` missing `loops next` calls, missing `--max-exceeded` wiring on `maxExceeded`, or still re-deciding verdicts, limits, or `repeatTests` in prose
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1` fails on Step 8 having `>= 26` occurrences or `>= 26` lines, Step 9 having `>= 19` occurrences or `>= 14` lines, or Step 10 having `>= 27` occurrences or `>= 24` lines
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `Step 10 deletes sub-steps 7-12, HOLISTIC_ATTEMPT resume checks, and GATE_VERDICT resume read-backs` fails on Step 10 still containing sub-steps 7-12, `HOLISTIC_ATTEMPT` resume checks, or `GATE_VERDICT` resume read-backs in Step 9 or Step 10
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `bkit-build.md states the exit 81 end-turn re-run rule once in Commands and repeats it in no step exit list` fails on `bkit-build.md` still repeating `exit 81 → end turn, re-run` in step exit lists or `.bkit/core/.bkit/workflows.md` `§ Architectural Patterns` retaining the duplicate workflow re-run prose
    - `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` `loops next supplies the bkit-resolved Group gate and Holistic gate commands that Step 9 passes to gaps-remediate` fails on `bkit loops next` not producing the exact `--bkit`-resolved `Group gate` and `Holistic gate` `tests run` commands or Step 9 not passing `{GATE_COMMAND}`
    - `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` `bkit-build routes verify, holistic, and tests via loops next with zero counters route calls while keeping ask points and attempt counters live` fails on `bkit-build.md` still calling `counters route` (or missing `loops next`) or `build.verify`, `build.holistic`, `build.tests`, `VERIFY_ATTEMPT`, `HOLISTIC_ATTEMPT`, or `TEST_ATTEMPT` losing audit coverage

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Update `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md`, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors
  - **READ:** `docs/architecture.md`: `dist/` compilation and host-mirror rendering boundaries
  - **READ:** `docs/technology.md`: build, Prettier, table-check, and Vale conventions
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `.bkit/core/engine/tools/cli-doc.ts`: generated region contract for `.bkit/core/.bkit/cli.md`
  - **READ:** `.bkit/core/engine/render/trackers.test.ts`: `none`-tracker workflow snapshot test
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `/bkit-build` Steps 8, 9, 10, 12, 13, 14 and `§ Decision Pause` (`Try again`, `Then`, `Resume`) to document `bkit loops next` and shared Step 9 group/holistic remediation
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: run `pnpm cli:sync` to add `### loops` (`bkit loops next`) and `openDecision.holisticAttempt`, and update workflow state reader prose
  - **UPDATE:** `docs/testing.md`: add test-inventory row for `loop-defs.test.ts` and update rows for `loops.test.ts`, `step-table.test.ts`, `open-decision.test.ts`, `workflow-shape.test.ts`, `local-gate-audit.test.ts`, and `counter-prose-audit.test.ts`
  - **UPDATE:** `.bkit/instructions.md`: run `pnpm instructions:sync` after `.bkit/core/.bkit/*.md` updates
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh embedded capability diagram symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 3
  - **DONE WHEN:** `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `node dist/cli.js help >/dev/null`, `node dist/cli.js loops next --help >/dev/null`, `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, `pnpm bkit:test:file .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts`, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` (re-run after any `bkit:generate` index snapshot), `pnpm bkit:text:ceiling check`, `node dist/cli.js upgrade`, `node dist/cli.js check` (zero `DRIFT DETECTED`), and `pnpm bkit:gate:static-unit-integration` all exit 0
  - **TEST FIRST:** n/a — documentation, generated CLI and capability catalogs, render snapshots, compiled `dist/` output, and regenerated host mirrors

<!-- bkit:task 4 end -->

<!-- bkit:group 1 end -->

### 🔒 Gate 2: Code Implementation Check

- [ ] **No bolt-on:** every `[NEW]` file traces to a `Reuse Inventory` `NEW` row.
- [ ] **Extensions landed:** every `EXTEND` landed in the artifact its row names.
- [ ] **No gate weakened:** no gate was weakened.
- [ ] **Red before code:** the tests step recorded every planned test of the group red, or as an `updated` existing test, before its code step ran. A later task that names an earlier task's test takes it over: the build reports the takeover and does not refuse it.
- [ ] **Tests unchanged:** every planned test case matches the lines its red row recorded, or a code step's `BLOCKED` line names the change for the owner.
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
- [ ] **Fix-Loop & Resume Unit Tests (`loop-defs.test.ts`, `loops.test.ts`, `step-table.test.ts`, `open-decision.test.ts`, `workflows.test.ts`, `conventions.test.ts`):** verify zero-command-import `loop-defs.ts`, every `next` value (`continue`, `fix`, `pause`, `failure` with `maxExceeded`) across `verify`, `holistic`, and `tests`, post-fix `Fixed` / diff checks, strategy-free output on fresh and legacy logs, `holisticAttempt` header parsing, multi-group `runProgress`, post-`Gate rerun`, and mid-loop resume at every sub-step.
- [ ] **Workflow, Gate, Counter & Instruction Audits (`workflow-shape.test.ts`, `local-gate-audit.test.ts`, `counter-prose-audit.test.ts`, `verdict-vocabulary.test.ts`, `steps.test.ts`, `status-holes.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `cli-doc.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`):** verify Steps 8, 9, 10, and 12 follow `bkit loops next` without re-deciding printed values, Steps 8/9/10 condition occurrences (`< 26`/`< 19`/`< 27`) and condition lines (`< 26`/`< 14`/`< 24`) sit below `138a8e9e1`, `exit 81` appears once in `bkit-build.md` `**Commands:**`, and CLI/instruction/ceiling/snapshot checks pass.
- [ ] **Workflow Integration (`gate-rerun.integration.test.ts`, `planned-test-lock.integration.test.ts`, `progress.integration.test.ts`):** verify end-to-end gate re-run, holistic remediation, and loop progress integration suites remain green.
- [ ] **Build Configuration:** `tsconfig.json` and `tsconfig.test.json` keep test-only files excluded from `dist/`, verified by `pnpm bkit:check:dist`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 — Scratch-consumer dogfood:** Run `pnpm build`, install `node dist/cli.js install --claude --codex --cursor --antigravity --opencode=opencode-zen` in a fresh scratch directory, verify `node dist/cli.js loops next --help` prints all flags, camelCase output keys, and exit codes, and confirm the rendered `bkit-build` workflow files across all five hosts pass `node dist/cli.js check`.
- [ ] **Step 2 — Historical log smoke check:** Run `node dist/cli.js loops next --file=docs/plans/202611/logs/891-build-gate-stuck/status.jsonl --workflow=build --loop=verify --group=1 --json` against a committed historical build log and confirm exit 0, valid `next` / `attempt` / `gateVerdict` / `repeatLine` output, and zero `strategy` or `nextStrategy` keys.
