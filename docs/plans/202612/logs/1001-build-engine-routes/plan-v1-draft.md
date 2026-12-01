# Build: the engine routes the Decision Pause answer Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.

## Context & Goals

**Workstream dependencies:** None — this plan covers all of `#1001` in one cohesive 5-task group, and no parent design exists.

**Sequencing & downstream contract note:** Since `#1001` was filed against `dev` at `138a8e9e1`, commit `724848c61` (`#958`) replaced `bkit decisions compose` with `bkit decisions counts` and moved the orchestrator-supplied `Source changed` header into `--source-changed`. Four defects from the v6.2 close-out review, Debug's prose Loop Question, and two `#978` takeover-group routing gaps remain open:

1. **Duplicated Decision Pause routing:** Where each Decision Pause answer sends `/bkit-build` still lives in three places: `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`, prose steps 6-7 in `.bkit/core/workflows/bkit-build.md`, and `.bkit/core/.bkit/workflows.md` § Decision Pause.
2. **Double task ticking:** Accepting a `From: verify` pause on the `continue` path runs `bkit tasks tick --decision` in Decision Pause step 6 and runs the same command a second time in step 7.
3. **Disagreeing pause-settled rules:** `.bkit/core/engine/commands/workflow/open-decision.ts` (`skipProblem`) requires `From` in `verify|holistic`, `Q1` loop question answered `Decide`, non-rejected `Accept` items, no `Gate: FAIL`, and `Source changed` equal to `"false"` (refusing when missing), whereas `.bkit/core/engine/commands/workflow/summary.ts` matches loop items by title, ignores `rejected` and `Gate: FAIL` on all-`Accept` pauses, and treats a missing `Source changed` header as settled.
4. **Orchestrator-supplied `Source changed`:** `bkit decisions counts` still accepts `--source-changed` from the orchestrator instead of deriving whether source files changed since the verified commit from the repository's own git diff.
5. **Pending takeover-group skips (`#978`, `be6ead57c`):** When a holistic fix round in Step 10 adds a takeover group and pauses, routing `"continue"` jumps to Step 11 (`Build Challenge`) and resuming a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic`) records only the takeover group's red tests before jumping to Step 10 sub-step 5, leaving the takeover group's code unbuilt in both paths instead of routing to Step 7 (`Plan Execute`) first.
6. **Prose Loop Question in `/bkit-debug`:** `.bkit/core/workflows/bkit-debug.md` constructs its `fix` and `soak` `Q1` loop questions in 25 lines of workflow prose from `bkit counters progress`, whereas `/bkit-build` delegates loop progress and `Q1` rendering to `bkit decisions counts --loop`.

This plan consolidates pause settlement in `open-decision.ts`, makes `decisions counts` and `skipProblem` compute `Source changed` directly from git, adds `bkit decisions route` with an explicit flag and JSON/text output contract for `/bkit-build` and downstream `#909`, routes pending takeover groups to Step 7 first on both holistic `"continue"` and holistic gate re-run resume, and extends `bkit decisions counts --loop` to `/bkit-debug`'s `fix` and `soak` loops without emitting strategy labels (staying aligned with `#907`).

**Related Issues:**

- #753 — Area: Workflow engine, dispatch and resume (open) — https://github.com/cbartens/bkit/issues/753
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #957 — Workflows: skip re-running checks when answers change nothing (closed) — https://github.com/cbartens/bkit/issues/957
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #978 — Build: no path for a later task to change an earlier planned test (closed) — https://github.com/cbartens/bkit/issues/978
- #1001 — Build: the engine routes the Decision Pause answer (open) — https://github.com/cbartens/bkit/issues/1001
- #1080 — How to organise work in the tracker (open) — https://github.com/cbartens/bkit/issues/1080

---

## 👤 ⚠️ Acceptance Scenario

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> This is the feature's testable contract. The implementation, the tests and the verification all follow from what you confirm here, so a mistake here carries into every later step.
>
> **You only need 👤-marked sections** (Acceptance Scenario, Breaking Changes, Open Questions & Assumptions). The agent handles the rest.

### Narrative

When a `/bkit-build` run settles or resumes a Decision Pause, or when `/bkit-debug` reaches its Loop Question, the `bkit decisions` CLI computes source-change state, allowance grants, single-pass task ticks, challenge-round state, loop questions, and the exact next workflow step and sub-step from engine state instead of workflow prose. Answering `"continue"` or resuming a red holistic gate when a takeover group is pending sends the build to Step 7 first so no takeover task is skipped.

### Success Criteria

- Unit tests cover every route in `DECISION_ROUTES` through the new command, and a case where the header says "no source change" but the diff says otherwise (the engine's own reading wins).
- `DECISION_ROUTES` is the only copy of the route table.
- The Decision Pause section has fewer condition lines than at `138a8e9e1` (76).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.
- `"continue"` after a holistic pause and a gate re-run on resume (`gateRerun` = `true`, `rerunFrom` = `holistic`) both route to Step 7 first when a takeover group is pending, and `/bkit-debug`'s Loop Question composes `Q1` through `bkit decisions counts --loop`.

### Process Sketch

- **WHEN** `/bkit-build` writes a `From: verify` or `From: holistic` decision file and runs `bkit decisions counts --decision=<file>` **→ THEN** the engine computes `sourceChanged` itself from the git diff since the active run's latest verify row (rejecting `--source-changed`), and `bkit decisions skip` and `bkit decisions route` let a live source diff override any file header claiming `Source changed: false`.
- **WHEN** the owner (or `--by=headless`) settles a Decision Pause and `/bkit-build` runs `bkit decisions route --file=<file>` **→ THEN** the engine validates that the pause is settled, applies `counters grant` when the loop limit is used up, ticks accepted tasks once on `continue` using the file's `From` and `Group`, updates `challengeRound` / `challengeDone`, and prints `route` plus the target `step`, `number`, and `subStep` from `DECISION_ROUTES`.
- **IF** a holistic fix round added a pending takeover group before a holistic pause is answered `"continue"`, or before a resumed run re-runs a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic` via `status resume` and `bkit decisions route --rerun`) **→ THEN** the engine routes to Step 7 (`build-plan-tasks`, sub-step 1) first instead of skipping straight to Step 11 or Step 10 sub-step 5.
- **WHEN** `bkit workflows summary` evaluates whether a `verify` or `holistic` Decision Pause settles earlier `FAIL` rows **→ THEN** it calls the shared `settledPause` helper in `open-decision.ts`, refusing pauses with missing `Source changed`, `Gate: FAIL`, rejected assumed accepts, or non-`Decide` loop answers on all-`Accept` pauses.
- **WHEN** `/bkit-debug` enters **Loop Question** for `fix` or `soak` and runs `bkit decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}` **→ THEN** the engine returns `askNow: false` when progress is closing (or first-round/unknown within the limit) and renders the strategy-free `## Progress` and `**Q1 — Fix|Soak:**` prompt lines in `show` when stuck, worse, or over the soak limit.

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a 1-group feature. Group 1's `build-plan-verify` (attempt 1) passes, then Step 10's holistic fix round (`build-plan-gaps-remediate-holistic`) contradicts a Group 1 planned test so `steps finish` appends takeover Group 2 (`TASK 2`, unticked, tests not recorded red yet) and commits only plan/log updates (`Fixed: 0`, no source file changed since `build-plan-verify-holistic`), pausing at `build-decision-1-1.md` (`From: holistic`, `Q1` gap item).

**Steps:**

1. Decision Pause step 2 runs `bkit decisions counts --decision="docs/plans/202612/logs/feat/build-decision-1-1.md"` (with no `--source-changed` flag) → System diffs working tree and `HEAD` against `build-plan-verify-holistic`'s `parentSha`, records `sourceChanged: false` on `decision-counts`, and validates the file via `bkit decisions check`.
2. Owner answers `A` (`Accept`) to `Q1`, and Decision Pause step 6 records the answer via `bkit decisions apply --by=owner` and runs `bkit decisions route --file="docs/plans/202612/logs/feat/build-decision-1-1.md"` → System ticks accepted holistic tasks once (`tasks tick --decision` without `--group`), detects takeover Group 2 pending via `pendingTakeoverGroup`, resolves `DECISION_ROUTES` with `pendingTakeover: true`, and emits `route: "continue"`, `step: "build-plan-tasks"`, `number: 7`, `subStep: 1`, `pendingTakeovers: false`.
3. Decision Pause records `steps finish --step=build-decision --field=route=continue` and jumps directly to Step 7 sub-step 1 → System briefs Group 2, writes `TASK 2`'s test, records its red, implements `TASK 2`'s code, verifies Group 2 in Step 8, re-runs Step 10 cleanly, and advances to Step 11 (`Build Challenge`).

**Outcome:** `bkit-build.md` executes zero prose routing branches or duplicate `tasks tick` calls, `DECISION_ROUTES` owns the step mapping, and takeover Group 2 is built and verified before Step 11 runs.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Decision file header (including old-layout header) claims `Source changed: false`, while git diff since the active run's latest verify row changed a source file | `sourceChangedSinceVerify` returns `true`; `decisions counts` records `sourceChanged: true`, and `skipProblem`, `decisions skip`, and `decisions route` refuse `continue` and route to `verify` or `holistic` re-verification instead. |
| Caller passes retired `--source-changed` flag to `bkit decisions counts` | CLI rejects `--source-changed` as an unknown flag with exit 2 (`EXIT.USAGE`). |
| `bkit decisions route` is called on an `OPEN` (unsettled) pause without `--rerun`, or on a file failing `pauseProblem` | Refuses with exit 6 (`EXIT_BAD_DECISION`), writes no grant or plan tick, and prints `problem`. |
| `From: challenge` pause has all listed `Fixable: false` items answered `Accept`, while `challenge merge` also wrote an open `Fixable: true` `**Round:**` task to the plan | `bkit decisions route` inspects `header.Plan`, sees the unticked `**Round:**` task, sets `route: "fix"` (`step: "build-plan-tasks"`, `number: 7`, `subStep: 1`), and advances `challengeRound` (or sets `challengeDone: true` at `challengeMax`). |
| Used-up `verify`, `holistic`, or `tests` loop reaches `bkit decisions route` twice before a new round runs | First call appends one `allowance-granted` row (`granted: true`); second call sees `value < limit.max` (`below-limit`), appends nothing (`granted: false`), and ticks no already-ticked task twice (`ticked: []`). |
| Holistic pause with pending takeover group is resumed at an `OPEN` red-gate pause (`gateRerun` = `true`, `rerunFrom` = `holistic`) | `bkit status resume` emits `gateRerun: true`, `rerunFrom: "holistic"`, `step: "build-plan-tasks"`, `number: 7`, and `bkit decisions route --rerun` emits `route: "holistic"`, `step: "build-plan-tasks"`, `number: 7`, `subStep: 1`, `pendingTakeovers: false` so Step 7 runs both tests and code for the takeover group. |
| Verify pause with pending takeover group in a higher-numbered group is routed via `retry` (`gateRerun` = `true`, `rerunFrom` = `verify`) or `--rerun` | `bkit decisions route` emits `step: "build-group-gate"`, `number: 8`, `subStep: 8`, `pendingTakeovers: true` so `§ Pending takeovers` records the takeover group's red tests before the group gate re-runs, leaving the takeover group's code for the Group Loop's next pass. |
| All-`Accept` pause in `bkit workflows summary` is missing `Source changed`, carries `Gate: FAIL`, has a `rejected: true` assumed accept, or has `Q1` loop answered `Try again` | `settledPause` in `open-decision.ts` returns `null`, so `summary.ts` leaves the prior `FAIL` rows unresolved in exact agreement with `skipProblem`. |
| `/bkit-debug` runs `bkit decisions counts --loop=fix` or `--loop=soak` when `trend` is `closing` vs `stuck` / `worse` vs `attempt > max` | Returns `askNow: false` (no owner stop) when `attempt <= max` and `trend` is not `stuck` or `worse`; returns `askNow: true` and strategy-free `show` lines (`**Q1 — Fix:**` or `**Q1 — Soak:**`, including starting-soak wording on `soak` attempt 1 and used-up-limit wording when `attempt > max`). |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `settledPause` and `isPauseSettled` in `open-decision.ts` enforce one shared rule across missing `Source changed`, `Gate: FAIL`, `rejected` items, `Q1` `Decide`, and `verify` `Fix now` tasks | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `skipProblem` refuses `continue` when the decision header says `Source changed: false` while the live source diff is `true` | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `buildSummary` delegates pause resolution to `settledPause`, refusing all-`Accept` pauses that omit `Source changed`, carry `Gate: FAIL`, or hold `rejected` items | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 1 |
| `bkit decisions counts` derives `sourceChanged` from the git diff since the latest verify row and rejects `--source-changed` (exit 2) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `bkit decisions skip` refuses `continue` when a decision header says no source change (`Source changed: false`) while git diff shows modified source | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `bkit decisions route` covers every route in `DECISION_ROUTES` (`fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, `continue`) and ticks accepted `verify` and `holistic` tasks once | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit decisions route` applies `counters grant` on used-up `verify`, `holistic`, and `tests` loops and computes `challengeRound` and `challengeDone` (including open `**Round:**` plan tasks) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit decisions route` overrides a decision header claiming `Source changed: false` when git diff shows a source change since verify | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit decisions route` sends holistic `continue` and holistic `--rerun` (`gateRerun` = `true`, `rerunFrom` = `holistic`) to Step 7 (`build-plan-tasks`, sub-step 1) when a takeover group is pending | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `DECISION_ROUTES` and `resolveDecisionTarget` resolve `summary` and route holistic `continue` and holistic resume to `build-plan-tasks` (Step 7) when `pendingTakeover` is `true` | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 2 |
| `bkit status resume` routes `gateRerun` = `true`, `rerunFrom` = `holistic` to Step 7 (`build-plan-tasks`) when a takeover group is pending | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit status resume` routes a recorded `build-decision` row with `route` = `continue` from holistic to Step 7 (`build-plan-tasks`) while a takeover group is pending | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit decisions counts --loop=fix` and `--loop=soak` return `askNow: false` on closing progress and render `Q1` with zero strategy lines when `stuck` or `worse` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `bkit decisions counts --loop=soak` renders starting-soak `Q1` on attempt 1 and used-up-limit `Q1` when `attempt > max` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `bkit-build.md` Decision Pause delegates routing, grants, and task ticking to `bkit decisions route` with no prose route table, second `tasks tick`, or `--source-changed` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `bkit-build.md` Decision Pause has fewer condition lines than 76 (`138a8e9e1`), and `DECISION_ROUTES` in `step-table.ts` is the sole copy of the route table across workflows and `.bkit/workflows.md` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |
| `bkit-debug.md` Loop Question composes `Q1` through `bkit decisions counts --loop` instead of inline `counters progress` question prose | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 4 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit decisions counts` | Removes `--source-changed` (exits 2 on unknown flag), computes `sourceChanged` from git on `From: verify\|holistic`, makes `--decision` optional when `--loop=fix\|soak`, and adds `askNow`, `trend`, and `trendLine` to `--loop=fix\|soak` output | `.bkit/core/workflows/bkit-build.md` (Decision Pause step 2), `.bkit/core/workflows/bkit-debug.md` (Loop Question), and `decisions.test.ts` | `decisions counts` is `use: workflow` (internal); both workflows and `decisions.test.ts` update in the same group. |
| `bkit decisions route` (new verb) | Adds `--file` (required), `--rerun` (optional), and `--root` (optional), emitting `{ file, status, from, group, route, step, number, subStep, title, pendingTakeovers, granted, ticked, challengeRound, challengeDone }` | `.bkit/core/workflows/bkit-build.md` (Decision Pause and Resume **Gate rerun**) and downstream `#909` | Explicit CLI flag and JSON/key-value contract documented in `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/workflows.md`. |
| `open-decision.ts` and `summary.ts` pause settlement | Exports `isPauseSettled` and `settledPause` in `open-decision.ts` and replaces `summary.ts`'s inline pause filter so all-`Accept` pauses missing `Source changed`, carrying `Gate: FAIL`, or holding `rejected` items no longer settle `FAIL` rows | `bkit workflows summary`, `bkit decisions skip`, `bkit decisions route`, `summary.test.ts`, and downstream `#909` | Pre-`#957` unit test fixtures in `summary.test.ts` that omitted `Source changed: false` are updated in Task 1 alongside new agreement tests. |
| `bkit status resume` and `DECISION_ROUTES` | Adds `summary` to `DECISION_ROUTES` and routes holistic `continue` and `gateRerun` = `true`, `rerunFrom` = `holistic` to `build-plan-tasks` (Step 7) when a takeover group is pending | `.bkit/core/workflows/bkit-build.md` Resume, `status.test.ts`, and `step-table.test.ts` | Preserves existing behaviour whenever no takeover group is pending, and closes both `#978` takeover-skip paths when one is pending. |

**Naming review:** `bkit decisions route` matches `bkit status route` and `bkit counters route`; `isPauseSettled`, `settledPause`, `pendingTakeoverGroup`, and `resolveDecisionTarget` match the existing `pauseStatus`, `skipProblem`, and `resumePoint` naming in `open-decision.ts` and `step-table.ts`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Because commit `724848c61` (`#958`) renamed Build's `bkit decisions compose` command to `bkit decisions counts`, `/bkit-debug`'s Loop Question switches to `bkit decisions counts --loop=fix|soak` rather than re-introducing a parallel `compose` verb. → If an external caller or downstream spec literally invokes `bkit decisions compose`, the CLI will reject `compose` as an unknown verb instead of aliasing it to `counts`.
- **Assumption:** `bkit decisions counts` and `skipProblem` measure `Source changed` for `From: verify` (scoped to `Group`) and `From: holistic` from the `parentSha` of the active run's latest `build-plan-verify` or `build-plan-verify-holistic` `step-done` row across `SOURCE_PATHS` (everything outside `docs/plans`, `docs/*.jsonl`, and `.bkit/*.jsonl`, including untracked source files), leaving `sourceChanged` unset (`null`) when no verify row or valid commit exists so `skipProblem` refuses to skip re-verification. → If a manual commit edited source files before `build-plan-verify` started, those edits were already part of the verified diff and rightly read `sourceChanged: false`; any source edit committed or left in the working tree after `build-plan-verify` started reads `sourceChanged: true`.
- **Assumption:** `bkit decisions route` applies `counters grant`, ticks accepted tasks on `continue`, computes `challengeRound` / `challengeDone`, and prints `route`, `step`, `number`, `subStep`, and `pendingTakeovers`, while `bkit steps finish --workflow=build --step=build-decision` remains the step-commit and tracker-comment boundary immediately after it. → If `bkit decisions route` folded `steps finish` inside itself, `status-holes.ts`'s `steps finish --step=build-decision` parser and `--comment-body` MCP fallback routing in `bkit-build.md` would break.
- **Assumption:** For `/bkit-debug`'s `--loop=fix` and `--loop=soak` modes in `bkit decisions counts`, `show` omits any `Strategy:` line even if `#1001` lands before `#907`. → If `#907` lands before `#1001`, only Build's `pauseDisplay` / `loopRow.progress` lines in `decisions.ts` touch nearby code, and Debug's loop output already matches `#907`'s label-free contract.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Alternative | Why rejected |
| --- | --- |
| Add a separate `bkit decisions compose` verb for `/bkit-debug` instead of extending `bkit decisions counts --loop` | `#958` (`724848c61`) replaced `decisions compose` with `decisions counts` for `/bkit-build`, and `workflow-shape.test.ts` explicitly forbids `decisions compose` in workflows; extending `decisions counts --loop` keeps one verb and one `loopQuestionLines` renderer across both workflows. |
| Keep `--source-changed` on `bkit decisions counts` as an optional override alongside the git diff scan | Preserves the `#964` E1 trust hole where an orchestrator flag can claim `false` after source changed; deriving `sourceChanged` solely from git closes the hole completely. |
| Keep `PAUSE_RULES` item/header logic in `summary.ts` and only patch `if (source === undefined) continue` | Leaves `summary.ts` and `open-decision.ts` duplicating loop-item detection (`i.title === rule.loop` vs `loopItemOf`), `Gate: FAIL` handling, and `rejected` checks; one shared `settledPause` helper in `open-decision.ts` eliminates future drift and prepares downstream `#909`. |
| Handle `#978` holistic takeover routing with extra `**If**` lines in `bkit-build.md` | Directly contradicts the goal of shrinking Decision Pause condition lines and leaves `bkit status resume` and `DECISION_ROUTES` unaware of pending takeover groups. |

**Recommendations for a future phase:**

- Unblock `#909 — Build ignores the plan's unticked human-confirmation boxes` (https://github.com/cbartens/bkit/issues/909) on top of `bkit decisions route` and `open-decision.ts`'s `isPauseSettled` / `settledPause` exports once `#1001` lands.
- Coordinate rebase order with `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (https://github.com/cbartens/bkit/issues/907) on `decisions.ts` and `.bkit/core/.bkit/workflows.md`.

## Out of Scope

None.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Enforce plan human-confirmation boxes in `/bkit-build` (`#909`) | `#909 — Build ignores the plan's unticked human-confirmation boxes` (https://github.com/cbartens/bkit/issues/909) | `bkit decisions route`, `open-decision.ts` (`isPauseSettled` / `settledPause`), and `bkit-build.md` Decision Pause | Keep separate; `#909` is blocked by `#1001` and builds directly on the `decisions route` and `open-decision.ts` contract delivered here. |
| Remove `STANDARD`, `PIVOT`, and `FINAL` strategy labels across Build and Debug (`#907`) | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (https://github.com/cbartens/bkit/issues/907) | `.bkit/core/engine/commands/workflow/decisions.ts`, `counters.ts`, `bkit-build.md`, `bkit-debug.md`, and `.bkit/core/.bkit/workflows.md` | Keep separate in `#907`; Task 3 already omits strategy lines from Debug's `--loop=fix\|soak` output so both plans stay aligned. |
| Close open deferral `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381` (`Verify`-titled gap item mistaken for loop question in `summary.ts`) | `docs/deferrals.jsonl` key `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381` | `.bkit/core/engine/commands/workflow/summary.ts` pause-settlement check replaced in Task 1 | Task 1 fixes the underlying defect via `loopItemOf(items, hasLoop)` in `settledPause`; close the deferral row in `/bkit-ship` Step 5 (`@bkit-ship-deferred-sweep`) once `#1001` merges. |
| Clarify non-loop `Q1` owner apply note in `bkit-build.md` (`958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290`) | `docs/deferrals.jsonl` key `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290` | `.bkit/core/workflows/bkit-build.md` Decision Pause step 6 `decisions apply --by=owner` | Keep separate; `decisions apply --by=owner --answer=Q1=...` already maps `Q1` to the orchestrator's first item when `hasLoop` is `false`. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new routes, DB writes, secrets, or user input. Removing `--source-changed` from `bkit decisions counts` and checking the live git diff in `decisions counts`, `decisions skip`, and `decisions route` closes the `#964` E1 trust gap where an orchestrator-authored header could suppress re-verification after source edits.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and `package.json` and `pnpm-lock.yaml` are in sync (no new dependencies added).
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` and toolchain versions checked (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`); minor/major dev-dependency updates exist (`@vitest/coverage-v8` and `vitest` `5.1.0` → `5.1.1`, `lint-staged` `17.6.0` → `17.6.2`, `oxlint-tsgolint` `7.0.2006` → `7.0.2008`, `oxlint` `1.92.0` → `1.95.0`, `prettier` `3.9.10` → `3.10.1`, `@types/node` `24.19.2` → `26.6.6`, `vite` `6.4.5` → `8.3.8`), none blocking this TypeScript and Markdown change.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all target files in `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and `docs/` is confirmed; assumptions are listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** active `docs/knowledge.jsonl` rows (`agent-text-ceiling-requires-word-neutral-workflow-and-prompt-edits-in-unstaged-subagent-steps`, `bkit-generate-graph-refresh-reads-index-not-worktree`, `instructions-store-clause-text-and-local-entries-need-hand-edits`, `renumbering-a-workflow-leaves-instructions-md-local-entries-stale`), `docs/decisions.jsonl` (`907-fix-loops-drop-strategy-labels` and `1001-decisions-route-owns-pause-routing`), `docs/deferrals.jsonl` (`903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381` and `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290`), and `docs/plans/202612/907-fix-loops-drop-plan.md` are read.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's test strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (`#957`, `#958`, `#978`, and `#989` have already landed on `dev`; `#907` is independent and aligned by omitting strategy fields from Debug's `--loop` output).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or service-account roles are introduced.
- [ ] **Schema State:** persistent `status.jsonl` event records (`decision-counts`, `allowance-granted`, `step-done` `build-decision`) are confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` (existing row shapes preserved; no upgrade migration required).
- [ ] **Architecture & UI:** package, import-cycle, `dist/`, and host-mirror boundaries are checked against `docs/architecture.md` (`open-decision.ts` and `step-table.ts` keep zero imports from command modules); no UI (`docs/design.md` not applicable).
- [ ] **Observability:** Not applicable — no new runtime log prefixes, telemetry drains, or alert thresholds are introduced (`docs/observability.md` unchanged).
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
| Architecture | `docs/architecture.md` | yes — engine command, shared helper, `dist/`, and host-mirror boundaries | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § File placement | covered | None. |
| Components | `docs/components.md` | yes — workflow coordination, Decision Pause, and engine check responsibilities | `docs/components.md` § Primary workflows, § Component breakdown | covered | None. |
| Capabilities | `docs/capabilities.md` | yes — verify capability owners and symbol-graph drift rules before editing engine modules | `docs/capabilities.md` § Register, § Architecture — packages | covered | Refresh generated symbol counts in `docs/capabilities.md` and `DETAILS.md` in Task 5 after adding engine exports. |
| Technology | `docs/technology.md` | yes — TypeScript build (`dist/`), Vitest unit conventions, Prettier/Vale/table gates | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — CLI flag validation and untrusted-header defense (`Source changed` derived by engine, not trusted from orchestrator input) | `docs/security.md` § Input validation, § Untrusted Content & Prompt Injection | covered | None. |
| Testing | `docs/testing.md` | yes — tier rubric (`Static`, `Unit`, `Integration`) and inventory rows for `decisions.test.ts`, `open-decision.test.ts`, `step-table.test.ts`, `status.test.ts`, `summary.test.ts`, and `workflow-shape.test.ts` | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, lines 795-796, 891, 953, 991 | covered | Update `docs/testing.md` test-inventory rows in Task 5 to reflect `bkit decisions route`, shared `settledPause`, pending-takeover resume routing, and Debug `decisions counts --loop`. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` `decision-counts`, `allowance-granted`, and `step-done` rows | `docs/data-schema.md` § Checkout records; `.bkit/jsonl.md` § Ledgers & Writers, § Write Idiom | covered | None — no JSONL schema change or upgrade migration is needed. |
| Workflows, CLI & authoring catalogs | `.bkit/workflows.md` | yes — Decision Pause and Loop Question workflow documentation, CLI verb table, and shared instruction store | `.bkit/core/.bkit/workflows.md` § Status, § `/bkit-build`, § Decision Pause, § Ask points; `.bkit/core/.bkit/cli.md` § `decisions`; `.bkit/authoring.md` § All Agent-Read Files, § Prompts and Workflows; `.bkit/trackers.md` § Issue shapes | covered | Remove the duplicated route table and `--source-changed` notes in `.bkit/core/.bkit/workflows.md` and sync `.bkit/core/.bkit/cli.md` and `.bkit/instructions.md` in Tasks 4-5. |
| UI design | `docs/design.md` | no — CLI and workflow Markdown change with no UI | `none` | none | None. |
| Observability | `docs/observability.md` | no — no runtime log prefix, trace, or alert changes | `none` | none | None. |
| Deployments & setup | `docs/deployments.md` | no — no CI workflow, release path, or local setup changes | `none` | none | None. |
| Noise | `docs/noise.md` | no — no signal downgrades or muted alerts | `none` | none | None. |

Carry each required read and each doc update into the runbook task that needs it (`READ:` and `UPDATE:` lines).

## Data Schema Integration

bkit has no database. Workflow pause state lives in `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`decision-counts`, `decision-answer`, `allowance-granted`, `build-takeover`, `build-tests-red`, and `step-done` rows) alongside `build-decision-{RUN}-{DECISION}.md` and `docs/plans/{YYYYMM}/{FID}-plan.md`. Existing event row schemas remain unchanged.

### Data Schema Usage

- **Input (Read):** `status.jsonl` `step-done` rows (`build-plan-verify`, `build-plan-verify-holistic`, `build-challenge`, `build-decision`, `build-takeover`, `build-tests-red`), `decision-counts` rows, `decision-answer` rows, and `allowance-granted` rows; `build-decision-{RUN}-{DECISION}.md` headers and items; `docs/plans/{YYYYMM}/{FID}-plan.md` task blocks.
- **Output (Write):** `status.jsonl` `decision-counts` rows (with engine-computed `sourceChanged` for `verify` and `holistic`, and no row written for Debug's file-less `--loop=fix|soak` calls), `allowance-granted` rows (via `bkit decisions route` when a used-up loop continues), and `[x]` task box updates in `docs/plans/{YYYYMM}/{FID}-plan.md` (via `bkit decisions route` on `continue`).

### Data Schema Changes

None.

## Reuse Inventory

<!-- prettier-ignore -->
| Capability | File | Search performed | Existing candidates | Decision | Justification |
| --- | --- | --- | --- | --- | --- |
| Share one pause-settled check and cycle-free pending-takeover lookup across `decisions`, `status`, `tasks`, and `summary` | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/tasks.ts` | `git grep -n 'skipProblem\|pauseStatus\|pendingTakeovers' -- .bkit/core/engine/commands/workflow/`; `docs/capabilities.md` § Register | `pauseStatus()`, `skipProblem()`, `loopItemOf()` in `open-decision.ts`; `PAUSE_RULES` loop in `summary.ts`; `pendingTakeovers()` in `tasks.ts` | EXTEND | Export `isPauseSettled()`, `settledPause()`, and cycle-free `pendingTakeoverGroup()` from `open-decision.ts` (which imports only `ledgers/status.ts` and `plan-blocks.ts`), and replace `summary.ts`'s inline pause filter and `tasks.ts`'s private helper with calls to `open-decision.ts`. |
| Compute `Source changed` inside the engine from git diff instead of `--source-changed` | `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/open-decision.ts` | `git grep -n 'SOURCE_PATHS\|sourceChanged\|scan-diff' -- .bkit/core/engine/commands/workflow/` | `SOURCE_PATHS` + `runGit` diff check in `counters.ts` (`:80-85, 449-459`); `decisions counts` and `skipProblem` in `decisions.ts` / `open-decision.ts` | EXTEND | Add `sourceChangedSinceVerify()` in `decisions.ts` diffing `SOURCE_PATHS` (tracked + untracked) from the active run's latest `build-plan-verify` / `build-plan-verify-holistic` `parentSha`, drop `--source-changed` from `decisions counts`, and feed live `sourceChanged` into `skipProblem` and `decisions route`. |
| Route settled and `--rerun` Decision Pauses, grants, single-pass task ticks, challenge rounds, and `#978` pending takeovers through `DECISION_ROUTES` | `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/tasks.ts` | `git grep -n 'DECISION_ROUTES\|resumePoint\|challengeRound\|grantCount' -- .bkit/core/engine/commands/workflow/` | `DECISION_ROUTES` and `resumePoint()` in `step-table.ts`; `pointLimit()` / `ALLOWANCE_ROW` in `counters.ts`; `tasks tick --decision` in `tasks.ts`; `status resume` in `status.ts` | EXTEND | Complete `DECISION_ROUTES` (`summary` + pending-takeover `holistic` / `continue` / `retry` targets) and `resolveDecisionTarget()` in `step-table.ts`, export reusable `tickDecisionTasks()` from `tasks.ts` and `grantLoopAllowance()` from `counters.ts`, wire `pendingTakeover` into `status resume`, and add the `route` verb to `decisionsCommand` in `decisions.ts`. |
| Compose `/bkit-debug`'s `fix` and `soak` Loop Questions in `bkit decisions counts --loop` without strategy labels | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'LOOPS\|loopQuestionLines\|Loop Question' -- .bkit/core/engine/commands/workflow/ .bkit/core/workflows/` | `LOOPS` in `loops.ts`; `loopProgress()` in `counters.ts`; `loopQuestionLines()` and `decisions counts` in `decisions.ts` | EXTEND | Add `fix` and `soak` entries (`workflow: "debug"`) to `LOOPS` in `loops.ts` and extend `decisions counts` in `decisions.ts` to support file-less Debug `--loop=fix\|soak` calls returning `askNow`, `trend`, `trendLine`, `loopRecommended`, and strategy-free `show` lines. |
| Replace workflow prose routing, duplicate task ticks, Debug Loop Question prose, and duplicated docs, and refresh catalogs, ceilings, graphs, and mirrors | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` | `git grep -l 'decisions skip\|DECISION_ROUTES\|Loop Question' -- .bkit/core/ .bkit/instructions.md docs/testing.md` | Existing `Decision Pause` and `Gate rerun` sections in `bkit-build.md`, `Loop Question` in `bkit-debug.md`, `.bkit/instructions.md`, `bkit-text-ceiling.json`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md` | EXTEND | Update workflows, instruction store, workflow ceiling, and docs in place, then run `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `trackers.test.ts -u`, `bkit-graphify.sh build && register`, and `node dist/cli.js upgrade`. |

## Architecture & Component Changes

Edits apply only to canonical sources under `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and project-owned `docs/testing.md`; `docs/capabilities.md` and `DETAILS.md` are refreshed via `scripts/graphify/bkit-graphify.sh build && register`, and compiled `dist/`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, and installed host mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are regenerated via `pnpm build` and `node dist/cli.js upgrade`.

**Ledger rows:** `1001-decisions-route-owns-pause-routing`

### Database Migrations

None — bkit has no database, and `status.jsonl` row shapes remain backward-compatible.

### Engine Pause Settlement, Diff Scan & Routing (`open-decision.ts`, `step-table.ts`, `decisions.ts`, `counters.ts`, `tasks.ts`, `status.ts`, `summary.ts`)

Unifies pause-settlement and pending-takeover detection in `open-decision.ts`, derives `Source changed` from git, makes `DECISION_ROUTES` the sole routing table (including `#978` takeover-group cases), exposes `bkit decisions route`, and extends `bkit decisions counts --loop` to `/bkit-debug`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** the file exists.
- Import `parsePlanBlocks` from `./plan-blocks.js` (pure parser with zero command imports, preserving `open-decision.ts`'s cycle-free contract).
- Export `isPauseSettled(source: DecisionSource, rel?: string): boolean` returning `pauseStatus(source, rel) !== "OPEN"`.
- Update `skipProblem(source: DecisionSource, rel?: string, opts?: { sourceChanged?: boolean | null }): string | null` so when `opts?.sourceChanged === true` it returns `'Source changed is "true", not false'` even if a file header wrote `Source changed: false`.
- Export `PauseSettlement` (`{ kind: "accepted"; from: "verify" | "holistic"; group: number | null } | { kind: "fix-now"; from: "verify"; group: number; fixTasks: number[] }`) and `settledPause(source: DecisionSource, rel?: string, opts?: { sourceChanged?: boolean | null }): PauseSettlement | null` built on the same `foldDecision`, `loopItemOf`, `ACCEPTED`, `Gate`, and `Source changed` checks as `skipProblem`.
- Export `pendingTakeoverGroup(planText: string, statusRows: readonly StatusRow[]): { group: number; tasks: number[] } | null` reading `build-takeover` and `build-tests-red` rows from `statusRows` plus `parsePlanBlocks(planText)` so `tasks.ts`, `status.ts`, and `decisions.ts` share one takeover detector without circular imports.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** the file exists.
- Replace `PAUSE_RULES`'s inline item/title/header loop (`summary.ts:550-576`) with `settledPause(read, rel)` from `./open-decision.js`, keeping `taskVerified` checks for `{ kind: "fix-now" }` and settling `PAUSE_SETTLES[settlement.from]` only when `settledPause` returns non-null.

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** the file exists.
- Add `summary: "build-summary"` to `DECISION_ROUTES.build.routes` so every Decision Pause route (`fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, `continue`) lives in `DECISION_ROUTES`.
- Export `DecisionTarget` (`{ step: string; number: number; subStep: number; title: string; pendingTakeovers: boolean }`) and `resolveDecisionTarget(workflow, route, opts: { from?: string | null; priorStep?: string | null; gateRerun?: boolean; rerunFrom?: string | null; pendingTakeover?: boolean })`:
  - `continue` on `holistic` (or holistic prior step) routes to `build-plan-tasks` (Step 7, `subStep: 1`) when `pendingTakeover` is `true`, else `build-challenge` (Step 11, `subStep: 1`).
  - `holistic` routes to `build-plan-tasks` (Step 7, `subStep: 1`) when `pendingTakeover` is `true`, `build-holistic-gate` (Step 10, `subStep: 5`) when `gateRerun && rerunFrom === "holistic"`, else `build-plan-verify-holistic` (Step 10, `subStep: 1`).
  - `verify` routes to `build-group-gate` (Step 8, `subStep: 8`, `pendingTakeovers: Boolean(pendingTakeover)`) when `gateRerun && rerunFrom === "verify"`, else `build-plan-verify` (Step 8, `subStep: 1`).
  - `retry` routes to `build-group-gate` (Step 8, `subStep: 8`, `pendingTakeovers: Boolean(pendingTakeover)`) when `gateRerun && rerunFrom === "verify"`; `build-plan-tasks` (Step 7, `subStep: 1`) when `gateRerun && rerunFrom === "holistic" && pendingTakeover`; `build-holistic-gate` (Step 10, `subStep: 5`) when `gateRerun && rerunFrom === "holistic"`; else `build-plan-gaps-remediate` (Step 9, `subStep: 1`), `build-plan-gaps-remediate-holistic` (Step 10, `subStep: 9`), or `build-failure-diagnose` (Step 13, `subStep: 1`).
  - `fix` → `build-plan-tasks` (Step 7, `subStep: 1`); `tests` → `build-run-tests` (Step 12, `subStep: 1`); `summary` → `build-summary` (Step 15, `subStep: 1`).
- Update `resumePoint(runs, workflow, challengeMax, opts?: { pendingTakeover?: boolean })` to pass `pendingTakeover` into `DECISION_ROUTES` resolution, and export `nextChallengeState(steps, challengeMax, routedFix: boolean): { challengeRound: number; challengeDone: boolean }`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists.
- In `status resume`: resolve the active build run's plan file (`open?.plan` or `docs/plans/{YYYYMM}/{FID}-plan.md`), compute `pendingTakeover` via `pendingTakeoverGroup`, pass `{ pendingTakeover }` to `resumePoint()`, and when `gateRerun` is `true` with `rerunFrom === "holistic"` and `pendingTakeover` is `true`, emit `step: "build-plan-tasks"`, `number: 7`, `title: "Plan Execute"`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** the file exists.
- Export `SOURCE_PATHS` and a helper `grantLoopAllowance(opts: { file: string; cwd: string; workflow: string; from: "verify" | "holistic" | "tests"; group?: number }): { granted: boolean; reason: string | null; value: number; max: number; grants: number }` sharing the exact `pointLimit` + `ALLOWANCE_ROW` logic of `bkit counters grant` (`VERIFY_ATTEMPT` on `build-plan-verify:current` with `--group` for `verify`, `HOLISTIC_ATTEMPT` on `build-plan-gaps-remediate-holistic:next` for `holistic`, `TEST_ATTEMPT` on `build-run-tests:current` for `tests`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

- **Existence Check:** the file exists.
- Delegate `pendingTakeovers` to `pendingTakeoverGroup` in `./open-decision.js`, and export `tickDecisionTasks(cwd: string, planFile: string, decisionFile: string, group?: number): number[]` sharing the exact validation and single-pass `[x]` rewrite of `bkit tasks tick --decision`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/loops.ts`

- **Existence Check:** the file exists.
- Add `workflow: "build" | "debug"` to `FixLoop` and add `fix` (`workflow: "debug"`, `title: "Fix"`, `check: "debug-run-tests"`, `fix: "debug-failure-remediate"`, `point: "fix"`) and `soak` (`workflow: "debug"`, `title: "Soak"`, `check: "debug-run-tests"`, `fix: "debug-failure-soak"`, `point: "soak"`) to `LOOPS`, keeping `fixTestStep` and `gatedCheckStep` scoped to Build's loops (`OTHER_FIX_TESTS` unchanged for `debug-failure-diagnose`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** the file exists.
- Add `sourceChangedSinceVerify(cwd: string, statusPath: string, from: string, group?: number): boolean | null` checking `git diff --quiet <verifyParentSha> -- <SOURCE_PATHS>` plus untracked files outside excluded paths from the active run's latest `build-plan-verify` (for `verify` + `group`) or `build-plan-verify-holistic` (for `holistic`) `step-done` row.
- Update `decisions counts`:
  - Remove the `--source-changed` flag; for Build (`--decision` given, required when `--loop` is absent or a Build loop), automatically compute `sourceChanged` via `sourceChangedSinceVerify` when `header.From` is `verify` or `holistic`.
  - Support Debug loops (`--loop=fix` or `--loop=soak` with `--file`, `--attempt`, `--max`, and no `--decision`), writing no `decision-counts` row and emitting `{ file: null, questions: 0, askNow, trend: p.trend, trendLine: p.trendLine, loopRecommended, gateRerun: false, rerunFrom: null, show }` with zero strategy lines in `show` (`## Progress` omits `Strategy:`, aligned with `#907`).
- Update `decisions skip`: pass live `sourceChangedSinceVerify` into `skipProblem` so a modified working tree or commit since verify always refuses `continue` even if a header says `Source changed: false`.
- Add verb `decisions route`:
  - Flags: `--file` (required), `--rerun` (boolean, optional), `--root` (string, optional).
  - Validates settled pause via `isPauseSettled` (or `gateRerun` when `--rerun` is set; exits `EXIT_BAD_DECISION` = `6` on an unsettled or invalid decision file, `EXIT.USAGE` = `2` on invalid `--rerun` / missing `From` / missing `Group` / missing `Plan`, `EXIT_NO_STATUS` = `3` on missing or malformed `status.jsonl`).
  - Computes `route` (`fix | retry | continue | holistic | verify | summary | tests`), checking open unticked `**Round:**` tasks in `header.Plan` on `From: challenge` and live `sourceChangedSinceVerify` on `continue`.
  - When not `--rerun`: calls `grantLoopAllowance` for `From` in `verify | holistic | tests`, and calls `tickDecisionTasks` once when `route === "continue"` (`group` passed for `verify`, omitted for `holistic`).
  - Computes `pendingTakeover` via `pendingTakeoverGroup`, resolves `{ step, number, subStep, title, pendingTakeovers }` via `resolveDecisionTarget` (`DECISION_ROUTES`), computes `{ challengeRound, challengeDone }` via `nextChallengeState`, and emits `{ file, status, from, group, route, step, number, subStep, title, pendingTakeovers, granted, ticked, challengeRound, challengeDone }`.

### Workflows, Instruction Store, Catalogs & Mirrors

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- Remove `sourceChanged` / `SOURCE_CHANGED` holds from **Resume** (`:59`), Step 8 (`:860`), Step 9 (`:951`), and Step 10 (`:1025, :1061`), and remove `--source-changed={SOURCE_CHANGED}` from Decision Pause step 2 (`:210`).
- Update **Resume** → **Gate rerun** (`:74-82`) to call `"{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --rerun`, run `§ Pending takeovers` only when `pendingTakeovers` = `true`, run `steps finish --step=build-decision --field=route={DECISION_ROUTE}` and `decisions apply --by=rerun`, and jump to Step `{NEXT_STEP}` sub-step `{NEXT_SUBSTEP}` (setting `VERIFY_VERDICT` = `PASS` for Step 8 sub-step 8 and `HOLISTIC_VERDICT` = `PASS` for Step 10 sub-step 5).
- In `## 🤖 Decision Pause`: replace steps 6-7's prose route selection, `decisions skip`, 3-way `counters grant`, 2-way `tasks tick`, duplicate step-7 `tasks tick`, `CHALLENGE_ROUND` / `CHALLENGE_DONE` arithmetic, and 11-branch prose route table (`:311-386`) with `"{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`, hold `route` as `DECISION_ROUTE`, `number` as `NEXT_STEP`, `subStep` as `NEXT_SUBSTEP`, `pendingTakeovers` as `RUN_PENDING_TAKEOVERS`, `challengeRound` as `CHALLENGE_ROUND`, and `challengeDone` as `CHALLENGE_DONE`, clear `PAUSE_LOOP`, run `steps finish --workflow=build --step=build-decision ... --field=route={DECISION_ROUTE}`, run `§ Pending takeovers` when `RUN_PENDING_TAKEOVERS` = `true`, and jump to Step `{NEXT_STEP}` sub-step `{NEXT_SUBSTEP}` (renumbering former steps 8-9 to 7-8). Update `### 🔒 Gate — Decision Pause` accordingly.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** the file exists.
- In `## 🤖 Loop Question` (`:141-165`), replace `bkit counters progress` and the prose `**Q1 — Fix|Soak:**` builder with `"{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}`, returning without asking when `askNow` = `false` and showing `show`, one line summarising the newest `debug-failure-diagnose-*.md` or `debug-failure-soak-*-log.md`, and the reply line when `askNow` = `true`. Update `### 🔒 Gate — Loop Question` to reference `decisions counts --loop`.

#### [MODIFY] `.bkit/instructions.md` and `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** both files exist.
- Update `## Local Instructions` entries for `bkit-build.md` and `bkit-debug.md` (and the `**Re-runs follow answers**` table row) in `.bkit/instructions.md`, run `pnpm instructions:sync`, and lower `workflows.ceiling` in `scripts/gate/bkit-text-ceiling.json` to match the new working-tree word count while preserving `reason`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

- **Existence Check:** all five files exist.
- Remove the duplicated prose route mapping in `.bkit/core/.bkit/workflows.md` (`:321` and `:1019-1021`), point to `DECISION_ROUTES` in `commands/workflow/step-table.ts` and `bkit decisions route`, remove `--source-changed` references (`:1007, :1009`), document pending-takeover routing to Step 7 on holistic `continue` and holistic gate re-run, and update Debug Loop Question notes to `bkit decisions counts --loop`.
- Sync `.bkit/core/.bkit/cli.md` via `pnpm cli:sync`, update `docs/testing.md` test-inventory rows, rebuild `dist/`, update `.none.txt` workflow render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` via `bkit-graphify.sh build && register`, and run `node dist/cli.js upgrade` and `node dist/cli.js check`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Prose route selection, `decisions skip` branch, `counters grant` branches, `tasks tick` branches, and 11-line route table in `.bkit/core/workflows/bkit-build.md` Decision Pause steps 6-7 (`:311-386`) and duplicated route list in `.bkit/core/.bkit/workflows.md` (`:321, :1021`) | `DECISION_ROUTES` and `resolveDecisionTarget` in `.bkit/core/engine/commands/workflow/step-table.ts` invoked via `bkit decisions route` | DELETE | Keeps `DECISION_ROUTES` as the sole route table and removes both the prose branches and the duplicate verify `tasks tick` call. |
| `--source-changed` CLI flag on `bkit decisions counts` (`.bkit/core/engine/commands/workflow/decisions.ts`) and `SOURCE_CHANGED` holds in `.bkit/core/workflows/bkit-build.md` | `sourceChangedSinceVerify` in `.bkit/core/engine/commands/workflow/decisions.ts` | DELETE | Engine computes `Source changed` directly from git diff since the verified commit instead of trusting orchestrator flags or headers. |
| Inline `PAUSE_RULES` item/title/header settlement filter in `.bkit/core/engine/commands/workflow/summary.ts` (`:550-576`) | `settledPause` and `isPauseSettled` in `.bkit/core/engine/commands/workflow/open-decision.ts` | DELETE | Eliminates divergence between `summary.ts` and `open-decision.ts` on missing `Source changed`, `Gate: FAIL`, `rejected` items, and loop-question identification. |
| Inline `counters progress` + prose `**Q1 — Fix\|Soak:**` builder in `.bkit/core/workflows/bkit-debug.md` Loop Question (`:141-165`) | `bkit decisions counts --loop=fix\|soak` in `.bkit/core/engine/commands/workflow/decisions.ts` and `loops.ts` | DELETE | Shares one engine loop-question renderer across `/bkit-build` and `/bkit-debug` without strategy labels. |

## Documentation Updates

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Record `1001-decisions-route-owns-pause-routing` (completed during planning). |
| `.bkit/core/.bkit/workflows.md` | Remove the duplicated prose route list (`:321, :1021`) and `--source-changed` prose (`:1007, :1009`), point Decision Pause routing to `DECISION_ROUTES` in `step-table.ts` and `bkit decisions route`, document pending-takeover routing to Step 7 on holistic `continue` and holistic gate re-run, and update `/bkit-debug` Loop Question notes to `bkit decisions counts --loop` (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Sync `decisions` verb table via `pnpm cli:sync` (`decisions route`, `decisions counts` without `--source-changed` and with `fix\|soak`) (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/instructions.md` | Update `## Local Instructions` for `bkit-build.md` and `bkit-debug.md` plus the `**Re-runs follow answers**` row, and run `pnpm instructions:sync`. |
| `scripts/gate/bkit-text-ceiling.json` | Lower `workflows.ceiling` to match the new working-tree word total while preserving `reason`. |
| `docs/testing.md` | Update unit-test inventory rows for `decisions.test.ts`, `open-decision.test.ts`, `step-table.test.ts`, `status.test.ts`, `summary.test.ts`, and `workflow-shape.test.ts`. |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol counts via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` after adding engine helpers and verb exports. |

## Rollback Strategy

Code-only — `git revert` sufficient. No database or file-rewrite migration runs on `bkit upgrade`, and `status.jsonl` row shapes (`decision-counts`, `decision-answer`, `allowance-granted`, `step-done`) remain unchanged on disk.

## Agent Execution Runbook

**Integration shape (advice only):** one PR for all five tasks is fine, and keeping all five tasks in one group ensures the engine commands (`decisions route`, `decisions counts`, `settledPause`, `DECISION_ROUTES`), workflow edits (`bkit-build.md`, `bkit-debug.md`), catalog updates (`.bkit/core/.bkit/workflows.md`), and `workflow-shape.test.ts` land together before the group gate runs.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); existing tests and fixtures outside `TEST FIRST` (such as pre-`#957` `summary.test.ts` fixtures omitting `Source changed: false` and `--source-changed` callers in `decisions.test.ts` and `workflow-shape.test.ts`) are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Route Decision Pause answers and Debug Loop Questions in the engine

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Share pause-settlement and pending-takeover helpers in `open-decision.ts`, wire `summary.ts` to `settledPause`, and compute `Source changed` from git in `decisions counts` and `decisions skip`
  - **READ:** `docs/architecture.md`: engine command and cycle-free module boundaries
  - **READ:** `docs/data-schema.md`: `status.jsonl` event record conventions
  - **READ:** `docs/security.md`: untrusted header and CLI flag validation rules
  - **READ:** `docs/testing.md`: unit test conventions for `open-decision.test.ts`, `summary.test.ts`, and `decisions.test.ts`
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: task block and `TEST FIRST` parsing
  - **UPDATE:** `SOURCE_PATHS` in `.bkit/core/engine/commands/workflow/counters.ts`: export `SOURCE_PATHS` for reuse by `decisions.ts`
  - **UPDATE:** `skipProblem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: accept optional `{ sourceChanged?: boolean | null }` so live git diff `true` overrides any `Source changed: false` header, and export `isPauseSettled`, `settledPause` (`PauseSettlement`), and cycle-free `pendingTakeoverGroup`
  - **UPDATE:** `PAUSE_RULES` in `.bkit/core/engine/commands/workflow/summary.ts`: replace the inline item/title/header loop in `buildSummary` with `settledPause(read, rel)` from `open-decision.ts`
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: add `sourceChangedSinceVerify` diffing `SOURCE_PATHS` (plus untracked source files) from the active run's latest `build-plan-verify` / `build-plan-verify-holistic` `parentSha`, remove `--source-changed` from `decisions counts`, and pass live `sourceChanged` into `decisions skip`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: add the two planned tests covering `settledPause` / `isPauseSettled` and live-diff override in `skipProblem`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add the planned test and update legacy all-`Accept` pause fixtures to carry `Source changed: false` and `Q1` loop layout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the two planned tests and remove `--source-changed` from existing `decisions counts` test calls
  - **DONE WHEN:** `open-decision.ts` exports `isPauseSettled`, `settledPause`, and `pendingTakeoverGroup` with zero command-module imports, `summary.ts` delegates pause settlement to `settledPause`, `bkit decisions counts` computes `sourceChanged` from git and rejects `--source-changed` (exit 2), `bkit decisions skip` refuses `continue` when git shows source changes even if a header says `Source changed: false`, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, Q1 Decide, and verify Fix now tasks` fails on `settledPause` or `isPauseSettled` being missing or accepting missing `Source changed` or `rejected` items
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `skipProblem refuses continue when the decision header says Source changed false while the live source diff is true` fails on `skipProblem` trusting `Source changed: false` in the header when `sourceChanged` is `true`
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items` fails on `buildSummary` still resolving `FAIL` rows for an all-`Accept` pause missing `Source changed` or carrying `Gate: FAIL` or `rejected` items
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed` fails on `decisions counts` accepting `--source-changed` or omitting diff-derived `sourceChanged`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions skip refuses continue when a decision header says no source change while git diff shows modified source` fails on `decisions skip` returning `route: continue` despite modified source files since verify

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add `bkit decisions route` and takeover-aware `DECISION_ROUTES` and `bkit status resume` routing
  - **READ:** `docs/architecture.md`: CLI verb dispatch and module boundaries
  - **READ:** `docs/testing.md`: unit test conventions for `decisions.test.ts`, `step-table.test.ts`, and `status.test.ts`
  - **UPDATE:** `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `summary: "build-summary"`, export `resolveDecisionTarget` and `nextChallengeState`, and update `resumePoint` to route holistic `continue` and holistic decisions to `build-plan-tasks` (Step 7) when `pendingTakeover` is `true`
  - **UPDATE:** `pointLimit` in `.bkit/core/engine/commands/workflow/counters.ts`: export `grantLoopAllowance` sharing `counters grant`'s `ALLOWANCE_ROW` logic for `verify`, `holistic`, and `tests`
  - **UPDATE:** `tasksCommand` in `.bkit/core/engine/commands/workflow/tasks.ts`: delegate `pendingTakeovers` to `pendingTakeoverGroup` and export `tickDecisionTasks` sharing `tasks tick --decision`'s single-pass `[x]` rewrite
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: pass `pendingTakeover` from `pendingTakeoverGroup` into `resumePoint` in `status resume` and emit `step: "build-plan-tasks"`, `number: 7`, `title: "Plan Execute"` when `gateRerun` is `true`, `rerunFrom` is `"holistic"`, and `pendingTakeover` is `true`
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: add verb `route` (`--file`, `--rerun`, `--root`) applying `grantLoopAllowance`, single-pass `tickDecisionTasks` on `continue`, open `**Round:**` challenge-task detection, `nextChallengeState`, live `sourceChangedSinceVerify`, and `resolveDecisionTarget`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the four planned tests covering all `DECISION_ROUTES`, grants and challenge state, header-vs-diff override, and pending-takeover Step 7 routing
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: add the planned test covering `summary` and `pendingTakeover` routing in `DECISION_ROUTES` and `resumePoint`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add the two planned tests covering `status resume` pending-takeover Step 7 routing on `gateRerun` = `true`, `rerunFrom` = `holistic` and on recorded holistic `continue` rows
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit decisions route` handles every route in `DECISION_ROUTES` (`fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, `continue`) plus `--rerun`, grants used-up allowances, ticks accepted `verify` and `holistic` tasks once, updates `challengeRound` and `challengeDone`, overrides `Source changed: false` when git shows source edits, routes holistic `continue` and holistic gate re-run (`status resume` and `decisions route --rerun`) to Step 7 (`build-plan-tasks`, sub-step 1) when a takeover group is pending, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route covers every route in DECISION_ROUTES and ticks accepted verify and holistic tasks once` fails on `decisions route` being missing or failing to emit `route`, `step`, `number`, `subStep`, and single-pass `ticked` tasks across `fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, and `continue`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route grants allowance on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone` fails on `decisions route` not writing `allowance-granted` rows or not advancing `challengeRound` / `challengeDone` (including open `**Round:**` plan tasks)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route overrides a header claiming no source change when git diff shows a source change since verify` fails on `decisions route` emitting `continue` instead of `verify` or `holistic` when source changed since verify
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic continue and holistic --rerun to Step 7 when a takeover group is pending` fails on `decisions route` emitting Step 11 or Step 10 sub-step 5 instead of Step 7 (`build-plan-tasks`, `subStep: 1`) when a takeover group is pending
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic continue and holistic resume to build-plan-tasks when pendingTakeover is true` fails on `DECISION_ROUTES` lacking `summary` or returning `build-challenge` instead of `build-plan-tasks` when `pendingTakeover` is `true`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover group is pending` fails on `status resume` emitting Step 10 instead of `step: build-plan-tasks` and `number: 7` when `gateRerun` is `true`, `rerunFrom` is `holistic`, and a takeover group is pending
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume routes a recorded build-decision row with route=continue from holistic to Step 7 while a takeover group is pending` fails on `status resume` emitting `build-challenge` (Step 11) instead of `build-plan-tasks` (Step 7) while a takeover group is pending

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Extend `bkit decisions counts --loop` to compose `/bkit-debug`'s `fix` and `soak` loop questions without strategy labels
  - **READ:** `docs/architecture.md`: shared workflow loop helpers
  - **READ:** `docs/testing.md`: unit test conventions for `decisions.test.ts`
  - **UPDATE:** `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: add `workflow: "build" | "debug"` to `FixLoop` and register `fix` (`debug-run-tests` / `debug-failure-remediate`) and `soak` (`debug-run-tests` / `debug-failure-soak`) keeping `fixTestStep` and `gatedCheckStep` scoped to Build loops
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: allow file-less `--loop=fix|soak` calls on `decisions counts` (`--file`, `--attempt`, `--max`, no `--decision`), emitting `askNow`, `trend`, `trendLine`, `loopRecommended`, and strategy-free `show` lines (`debug {point}: attempt ...`, `## Progress` without `Strategy:`, and `**Q1 — Fix|Soak:**` via `loopQuestionLines`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the two planned tests covering Debug `fix` and `soak` loop composition and strategy-free `show` output
  - **DEPENDS ON:** 2
  - **DONE WHEN:** `bkit decisions counts --loop=fix` and `--loop=soak` run without `--decision`, write no `decision-counts` row, return `askNow: false` when `attempt <= max` and `trend` is not `stuck` or `worse`, and emit strategy-free `show` lines with `**Q1 — Fix:**` / `**Q1 — Soak:**` (including starting-soak wording on `soak` attempt 1 and used-up-limit wording when `attempt > max`), and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=fix and --loop=soak return askNow false on closing progress and render Q1 with zero strategy lines when stuck or worse` fails on `decisions counts` rejecting `--loop=fix` or `--loop=soak` without `--decision` or emitting `Strategy:` in `show`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 when attempt exceeds max` fails on `--loop=soak` omitting starting-soak wording on attempt 1 or used-up-limit wording when `attempt > max`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Replace prose Decision Pause routing and duplicate ticks in `bkit-build.md`, switch `bkit-debug.md` Loop Question to `bkit decisions counts --loop`, sync `.bkit/instructions.md`, and lower `scripts/gate/bkit-text-ceiling.json`
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Prompts and Workflows, § Output Formatting
  - **READ:** `docs/testing.md`: workflow-shape and text-ceiling test conventions
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: remove `SOURCE_CHANGED` holds and `--source-changed`, update **Resume** → **Gate rerun** to call `decisions route --rerun`, replace Decision Pause steps 6-7's prose routing, `decisions skip`, `counters grant`, duplicate `tasks tick`, and route table with `bkit decisions route --file=...` + `steps finish --step=build-decision`, renumber steps 8-9 to 7-8, and update `### 🔒 Gate — Decision Pause`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: replace **Loop Question** steps 2-3's `counters progress` + inline `**Q1 — Fix|Soak:**` prose with `bkit decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}`, and update `### 🔒 Gate — Loop Question`
  - **UPDATE:** `.bkit/instructions.md`: update `## Local Instructions` for `bkit-build.md` and `bkit-debug.md` plus `**Re-runs follow answers**`, and run `pnpm instructions:sync`
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: lower `workflows.ceiling` directly to the new working-tree word count while preserving `reason`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three planned tests and update existing Decision Pause `decisions skip` / `tasks tick` and Debug Loop Question `counters progress` assertions to match `decisions route` and `decisions counts --loop`
  - **DEPENDS ON:** 2, 3
  - **DONE WHEN:** `bkit-build.md` Decision Pause calls `bkit decisions route`, contains no `--source-changed`, no `decisions skip`, no `tasks tick`, no prose route table, and fewer condition lines than 76 (`138a8e9e1`), `bkit-debug.md` Loop Question calls `bkit decisions counts --loop={LOOP_POINT}`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route with no prose route table, second tasks tick, or --source-changed` fails on `bkit-build.md` Decision Pause still calling `decisions skip` or `tasks tick` or passing `--source-changed` instead of `decisions route`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause has fewer condition lines than 76 and DECISION_ROUTES is the sole copy of the route table` fails on `bkit-build.md` Decision Pause condition lines not being below 76 or prose route tables remaining in `bkit-build.md` or `.bkit/core/.bkit/workflows.md`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug Loop Question composes Q1 through decisions counts --loop instead of inline counters progress prose` fails on `bkit-debug.md` Loop Question still building `**Q1 —` in prose from `counters progress` instead of calling `decisions counts --loop`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Update `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md`, rebuild `dist/`, refresh `docs/capabilities.md`, `DETAILS.md`, and render snapshots, and re-render all host mirrors
  - **READ:** `docs/architecture.md`: `dist/` and host-mirror regeneration rules
  - **READ:** `docs/technology.md`: build, formatting, prose-lint, and table-check conventions
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.test.ts`: `none`-tracker workflow snapshot verification
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: remove the duplicated Decision Pause route list (`:321, :1021`) and `--source-changed` notes (`:1007, :1009`), document `bkit decisions route`, `DECISION_ROUTES`, and pending-takeover routing to Step 7 on holistic `continue` and holistic gate re-run, and update Debug Loop Question notes to `bkit decisions counts --loop`
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `decisions` verb table via `pnpm cli:sync`
  - **UPDATE:** `docs/testing.md`: update unit-test inventory rows for `decisions.test.ts`, `open-decision.test.ts`, `step-table.test.ts`, `status.test.ts`, `summary.test.ts`, and `workflow-shape.test.ts`
  - **UPDATE:** `.bkit/instructions.md`: sync catalog copies via `pnpm instructions:sync` after `.bkit/core/.bkit/*.md` updates
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh embedded capability diagram symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh register`
  - **DEPENDS ON:** 4
  - **DONE WHEN:** after the Group 1 commit lands, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` is re-run if `steps finish`'s staged-index `bkit:generate` reverted unstaged graph counts, and `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, `pnpm bkit:test:file .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts`, `pnpm bkit:graph:check`, `pnpm bkit:text:ceiling check`, `node dist/cli.js upgrade`, `node dist/cli.js check` (zero drift), and `pnpm bkit:gate:static` all pass
  - **TEST FIRST:** n/a — documentation, generated catalogs, compiled `dist/` output, and regenerated host mirrors and render snapshots

<!-- bkit:task 5 end -->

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

- [ ] **Full Local Gate Suite:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass with zero drift, and `pnpm bkit:text:ceiling check` and `pnpm bkit:graph:check` exit 0.
- [ ] **Decision & Settlement Unit Tests (`open-decision.test.ts`, `decisions.test.ts`, `summary.test.ts`, `tasks.test.ts`):** verify shared `settledPause` / `isPauseSettled`, git-derived `sourceChanged` overriding headers claiming no source change, single-pass `tickDecisionTasks`, `grantLoopAllowance`, every `DECISION_ROUTES` route through `bkit decisions route`, and strategy-free Debug `--loop=fix|soak` question composition.
- [ ] **Resume & Route Table Unit Tests (`step-table.test.ts`, `status.test.ts`, `status-holes.test.ts`):** verify `DECISION_ROUTES` completeness (`summary` included), pending-takeover Step 7 routing on holistic `continue` and `gateRerun` = `true`, `rerunFrom` = `holistic`, and clean `status-holes.ts` evaluation on `build-decision`.
- [ ] **Workflow, Instruction, Snapshot & Ceiling Invariants (`workflow-shape.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `cli-doc.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`):** verify `DECISION_ROUTES` is the sole copy of the route table, `bkit-build.md` Decision Pause has fewer condition lines than 76 with no second `tasks tick` or `--source-changed`, `bkit-debug.md` Loop Question uses `bkit decisions counts --loop`, and all synced catalogs and `.none.txt` snapshots match.
- [ ] **Integration Suite (`planned-test-lock.integration.test.ts`, `workflows.integration.test.ts`):** verify takeover-group execution and workflow summaries pass end to end.
- [ ] **Build Configuration:** `tsconfig.json` and `tsconfig.test.json` keep `*.test.ts` and `*.integration.test.ts` excluded from `dist/`, verified by `pnpm bkit:check:dist`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 1 — Scratch-consumer dogfood:** Run `pnpm build`, install `node dist/cli.js install --claude --codex --cursor --antigravity --opencode` in a temporary directory, and confirm the rendered `bkit-build` and `bkit-debug` workflow files route Decision Pause answers via `bkit decisions route`, compose Debug Loop Questions via `bkit decisions counts --loop`, and pass `node dist/cli.js check`.
- [ ] **Step 2 — CLI smoke on `decisions route` and `decisions counts --loop`:** Run `node dist/cli.js decisions route --help` and `node dist/cli.js decisions counts --help` in the scratch consumer and verify the documented flags and JSON output fields match `.bkit/cli.md`.
