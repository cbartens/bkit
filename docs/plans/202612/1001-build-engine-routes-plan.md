<!-- bkit:anchor
baseSha: 525787f01a66df5a400b5929a0850e3175eff1bc
baseRef: origin/dev
bkitVersion: 6.3.0
bkitLatest: 6.2.0
-->

Verdict: CONCERNS
<!-- verdict:end -->

# Build: the engine routes the Decision Pause answer Implementation Plan

> [!CAUTION]
> **Purpose:** The implementation plan: pre-flight checks, gates, the runbook, verification and rollback.
>
> **Rules:** Follow `docs/templates/bkit-plan.md` and `.bkit/authoring.md`. Preserve the owner-approved scope; keep human-confirmation boxes unchecked until the owner confirms them.

## Context & Goals

**Evidence boundary:** This refresh plans the implementation; it runs no build, feature tests, or machine test slot. Existing canonical requirements remain in scope. Source pointers inherited from that plan identify sections and symbols; old numeric line references are navigation hints and must be resolved against the current files.

**Workstream dependencies:** None — this plan covers all of `#1001` in one cohesive 5-task, 24-test group, and no parent design exists. Recovery owns its implementation and boundary test in Task 3; workflow wiring, generation and mandatory scratch-consumer verification share Task 5.

**Sequencing & downstream contract note:** Since this work was filed against `dev` at `138a8e9e1`, commit `724848c61` (`#958`) replaced `bkit decisions compose` with `bkit decisions counts` and moved the orchestrator-supplied `Source changed` header into `--source-changed`. Four defects from the v6.2 close-out review, Debug's prose Loop Question, and two `#978` takeover-group routing gaps remain open:

1. **Duplicated Decision Pause routing:** Where each Decision Pause answer sends `/bkit-build` still lives in three places: `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`, prose steps 6-7 in `.bkit/core/workflows/bkit-build.md`, and `.bkit/core/.bkit/workflows.md` § Decision Pause.
2. **Double task ticking:** Accepting a `From: verify` pause on the `continue` path runs `bkit tasks tick --decision` in Decision Pause step 6 and runs the same command a second time in step 7.
3. **Disagreeing pause-settled rules:** `.bkit/core/engine/commands/workflow/open-decision.ts` (`skipProblem`) requires `From` in `verify|holistic`, `Q1` loop question answered `Decide`, non-rejected `Accept` items, no `Gate: FAIL`, and `Source changed` equal to `"false"` (refusing when missing), whereas `.bkit/core/engine/commands/workflow/summary.ts` matches loop items by title, ignores `rejected` and `Gate: FAIL` on all-`Accept` pauses, and treats a missing `Source changed` header as settled.
4. **Orchestrator-supplied `Source changed`:** `bkit decisions counts` still accepts `--source-changed` from the orchestrator instead of deriving whether source files changed since the verified commit from the repository's own git diff.
5. **Pending takeover-group skips (`#978`, `be6ead57c`):** When a holistic fix round in Step 10 adds a takeover group and pauses, routing `"continue"` jumps to Step 11 (`Build Challenge`) and resuming a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic`) records only the takeover group's red tests before jumping to Step 10 sub-step 5, leaving the takeover group's code unbuilt in both paths instead of routing to Step 7 (`Plan Execute`) first.
6. **Prose Loop Question in `/bkit-debug`:** `.bkit/core/workflows/bkit-debug.md` constructs its `fix` and `soak` `Q1` loop questions in 25 lines of workflow prose from `bkit counters progress`, whereas `/bkit-build` delegates loop progress and `Q1` rendering to `bkit decisions counts --loop`.

This plan consolidates pause settlement in `open-decision.ts`, makes `decisions counts` and `skipProblem` compute `Source changed` directly from git, adds `bkit decisions route` with an explicit flag and JSON/text output contract for `/bkit-build` and downstream `#909`, routes pending takeover groups to Step 7 first on both holistic `"continue"` and holistic gate re-run resume, and extends `bkit decisions counts --loop` to `/bkit-debug`'s `fix` and `soak` loops without emitting strategy labels (staying aligned with `#907`).

**Refresh contract (9 December 2026):** A missing or unresolvable commit for the last applicable verification requires that verification to run again automatically. Group verification runs for the affected group; whole-build verification runs for the whole build. The fresh result determines the next route. A saved `Source changed` header or counts row is never proof that the current code was verified.

**Approval boundary:** On December 9 the owner approved engine-derived source changes, removal of `--source-changed` from `decisions counts`, and full applicable verification when its commit is missing. Missing-evidence recovery applies before open-pause questions, including mixed pauses with unanswered findings. It does not widen gate-only retry eligibility when the verification commit resolves. The optional review proposal to make a changed source diff override an otherwise eligible valid-commit gate-only retry is left for an owner decision; the current eligibility remains unchanged.

**Related Issues:**

- #753 — Area: Workflow engine, dispatch and resume (open) — https://github.com/cbartens/bkit/issues/753
- #902 — Show every choice made without asking in each workflow's summary (closed) — https://github.com/cbartens/bkit/issues/902
- #905 — Feature: Model-independent orchestrators (closed) — https://github.com/cbartens/bkit/issues/905
- #907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels (open) — https://github.com/cbartens/bkit/issues/907
- #909 — Build ignores the plan's unticked human-confirmation boxes (open) — https://github.com/cbartens/bkit/issues/909
- #910 — Bookkeeping: the engine keeps what the orchestrator remembers (open) — https://github.com/cbartens/bkit/issues/910
- #913 — Owner Stop writes the full handover in debug, build and ship (open) — https://github.com/cbartens/bkit/issues/913
- #957 — Workflows: skip re-running checks when answers change nothing (closed) — https://github.com/cbartens/bkit/issues/957
- #964 — Tech debt review (open) — https://github.com/cbartens/bkit/issues/964
- #978 — Build: no path for a later task to change an earlier planned test (closed) — https://github.com/cbartens/bkit/issues/978
- #1000 — Build: one engine command decides each fix-loop round (open) — https://github.com/cbartens/bkit/issues/1000
- #1001 — Build: the engine routes the Decision Pause answer (open) — https://github.com/cbartens/bkit/issues/1001
- #1014 — Engine fills in what agents copy, count, hand-write or tick (open) — https://github.com/cbartens/bkit/issues/1014
- #1077 — Manage: v6.3 milestone (closed) — https://github.com/cbartens/bkit/issues/1077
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

- **WHEN** `/bkit-build` writes a `From: verify` or `From: holistic` decision file and runs `bkit decisions counts --decision=<file>` **→ THEN** the engine computes `sourceChanged` itself from the git diff since the active run's latest applicable verification commit (rejecting `--source-changed`); unknown evidence omits that optional counts field, and `bkit decisions skip`, `bkit decisions route`, and `bkit steps finish --step=build-decision --field=route=continue` let a live source diff override any file header claiming `Source changed: false`.
- **WHEN** the applicable group or whole-build verification commit is missing on decision or resume, including an open mixed pause with unanswered findings **→ THEN** `status resume.verificationRecovery` is consumed before any old-pause question or answer application, unfinished fixes/takeovers run first, full applicable verification runs from sub-step 1 and its fresh result determines the next route or question; old unanswered findings remain recorded.
- **WHEN** the owner (or `--by=headless`) settles a Decision Pause and `/bkit-build` runs `bkit decisions route --file=<file>` **→ THEN** the engine validates that the pause is settled, evaluates pre-answer `gateRerun` on `Try again` retries, applies `counters grant` when the loop limit is used up, ticks accepted tasks once on `continue` using the file's `From` and `Group`, updates `challengeRound` / `challengeDone`, and prints `route` plus the target `step`, `number`, and `subStep` from `DECISION_ROUTES`.
- **IF** a holistic fix round added a takeover group whose task is still unticked (`hasOpenTakeover` = `true`, even after `build-tests-red` recorded its red tests) before a holistic pause routes `"continue"` or `"holistic"`, or before a run re-runs a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic` via `status resume`, `bkit decisions route --rerun`, or settled `retry`) **→ THEN** the engine routes to Step 7 (`build-plan-tasks`, sub-step 1) first instead of skipping straight to Step 11, Step 10 sub-step 1, or Step 10 sub-step 5.
- **WHEN** `bkit workflows summary` evaluates whether a `verify` or `holistic` Decision Pause settles earlier `FAIL` rows **→ THEN** it calls the shared `settledPause` helper in `open-decision.ts`, refusing all-`Accept` pauses with missing `Source changed`, `Gate: FAIL`, `workflow: "ship"` `rejected` items, 0 gap items, or non-`Decide` loop answers while still settling `verify` `Fix now` pauses once their `fixTask` is verified.
- **WHEN** `/bkit-debug` enters **Loop Question** for `fix` or `soak` and runs `bkit decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}` **→ THEN** the engine returns `askNow: false` when `attempt <= max` and progress is not `stuck` or `worse`, and renders the strategy-free `## Progress` and `**Q1 — Fix|Soak:**` prompt lines (`A) Stop`, `B) Try again — one more attempt runs`) in `show` when `stuck`, `worse`, or strictly over the soak limit (`attempt > max`).

### Concrete Example

**Setup:** A developer runs `/bkit-build` on a 1-group feature. Group 1's `build-plan-verify` (attempt 1) passes, then Step 10's holistic fix round (`build-plan-gaps-remediate-holistic`) contradicts a Group 1 planned test so `steps finish` appends takeover Group 2 (`TASK 2`, unticked, tests not recorded red yet) and commits only plan/log updates (`Fixed: 0`, no source file changed since `build-plan-verify-holistic`), pausing at `build-decision-1-1.md` (`From: holistic`, `Q1` gap item).

**Steps:**

1. Decision Pause step 2 runs `bkit decisions counts --decision="docs/plans/202612/logs/feat/build-decision-1-1.md"` (with no `--source-changed` flag) → System diffs working tree and `HEAD` against `build-plan-verify-holistic`'s `parentSha`, records `sourceChanged: false` on `decision-counts`, and validates the file via `bkit decisions check`.
2. Owner answers `A` (`Accept`) to `Q1`, and Decision Pause step 6 records the answer via `bkit decisions apply --by=owner` and runs `bkit decisions route --file="docs/plans/202612/logs/feat/build-decision-1-1.md"` → System ticks accepted holistic tasks once (`tickDecisionTasks` without `group`), detects takeover Group 2 still unticked via `hasOpenTakeover`, resolves `DECISION_ROUTES` with `openTakeover: true`, and emits `route: "continue"`, `step: "build-plan-tasks"`, `number: 7`, `subStep: 1`, `pendingTakeovers: false`.
3. Decision Pause records `steps finish --step=build-decision --field=route=continue` and jumps directly to Step 7 sub-step 1 → System briefs Group 2, writes `TASK 2`'s test, records its red, implements `TASK 2`'s code, verifies Group 2 in Step 8, re-runs Step 10 cleanly, and advances to Step 11 (`Build Challenge`).

**Outcome:** `bkit-build.md` executes zero prose routing branches or duplicate `tasks tick` calls, `DECISION_ROUTES` owns the step mapping, and takeover Group 2 is built and verified before Step 11 runs.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Decision file header (including old-layout header) claims `Source changed: false`, while a code file (the `branches scan-diff --code` set, minus the run's log folder) changed in a commit between the verification's own commit (its gate row's commit when one follows the verify row) and `HEAD`; untracked and uncommitted files never count | `sourceChangedSinceVerify` returns `true`; `decisions counts` records `sourceChanged: true`, and `skipProblem`, `decisions skip`, `decisions route`, and `steps finish --step=build-decision --field=route=continue` (`continueCheck`) refuse `continue` so the build re-runs `verify` or `holistic` instead. |
| The last applicable group or whole-build verification row has no commit, or its commit cannot be resolved, while a saved header or counts row says `Source changed: false` | Automatically rerun the affected group's verification from its first sub-step or whole-build verification from its first sub-step before continuing. Use the fresh result; a new failure follows the existing failure or fix route, and no accepted task is ticked or allowance granted solely to perform this verification. An unticked takeover task is built first. |
| Caller passes retired `--source-changed` flag to `bkit decisions counts` | CLI rejects `--source-changed` as an unknown flag with exit 2 (`EXIT.USAGE`), and `open-decision.ts` error text no longer mentions `--source-changed`. |
| `bkit decisions route` is called on an `OPEN` (unsettled) pause without `--rerun`, or on a file failing `pauseProblem` | Refuses with exit 6 (`EXIT_BAD_DECISION`), writes no grant or plan tick, and prints `problem`. |
| `From: challenge` pause has all listed `Fixable: false` items answered `Accept`, while `challenge merge` also wrote an open `Fixable: true` `**Round:**` task for the active challenge round | `bkit decisions route` inspects `header.Plan` scoped to the active `build-challenge` round (parsing comma-separated `**Round:** 1, 2` round lists per `challenge.ts:504`), sees the unticked `**Round:**` task, sets `route: "fix"` (`step: "build-plan-tasks"`, `number: 7`, `subStep: 1`), and advances `challengeRound` (or sets `challengeDone: true` at `challengeMax`), while preserving `challengeRound` / `challengeDone` unchanged on non-challenge pauses. |
| Used-up `verify`, `holistic`, or `tests` loop reaches `bkit decisions route` twice before a new round runs | First call appends one `allowance-granted` row (`granted: true`); second call sees `value < limit.max` (`below-limit`), appends nothing (`granted: false`), and ticks no already-ticked task twice (`ticked: []`). |
| Holistic pause with an unticked takeover task (`hasOpenTakeover` = `true`, before or after `build-tests-red`) routes `continue` or `holistic`, or resumes / retries a red holistic gate (`gateRerun` = `true`, `rerunFrom` = `holistic`) | `bkit status resume` emits `step: "build-plan-tasks"`, `number: 7`, and `bkit decisions route` (both settled and `--rerun`) emits `step: "build-plan-tasks"`, `number: 7`, `subStep: 1`, `pendingTakeovers: false` so Step 7 builds and verifies the unticked takeover group before Step 10 or Step 11 continues. |
| Settled in-session `Try again` (`retry`) or `--rerun` on a gate-only `From: verify` or `From: holistic` pause vs a mixed pause with undecided gap items at `decision-counts` | `gateRerunAtCounts` evaluates pre-answer `gateRerun` at the latest `decision-counts` row (before `decision-answer` rows): gate-only `verify` emits Step 8 sub-step 8 (`pendingTakeovers: true` when `pendingTakeoverGroup` has unrecorded red tests) and Decision Pause sets `VERIFY_VERDICT` = `PASS`; gate-only `holistic` (with `openTakeover: false`) emits Step 10 sub-step 5 and Decision Pause sets `HOLISTIC_VERDICT` = `PASS`; mixed pauses route to Step 9 or Step 10 sub-step 9. |
| Pause in `bkit workflows summary` is missing `Source changed`, carries `Gate: FAIL`, has 0 gap items, has a `workflow: "ship"` `rejected: true` item, has `Q1` loop answered `Try again`, or is a `verify` `Fix now` pause with `Source changed: true` | `settledPause` (`answersOf = undefined`) returns `null` for 0-gap pauses and for all-`Accept` pauses missing `Source changed`, carrying `Gate: FAIL`, holding `rejected` items, or lacking `Q1` `Decide`, while returning `{ kind: "fix-now" }` for `verify` `Fix now` pauses so `summary.ts` still settles them once every `fixTask` is verified. |
| `/bkit-debug` runs `bkit decisions counts --loop=fix` or `--loop=soak` when `trend` is `closing` (including `attempt === max`) vs `stuck` / `worse` vs `attempt > max` | Returns `askNow: false` (no owner stop) whenever `attempt <= max` and `trend` is not `stuck` or `worse`; returns `askNow: true` and strategy-free `show` lines with `["Stop", "Try again"]` (`B) Try again — one more attempt runs` and `Default if unanswered: the run waits for you`), starting-soak wording on `soak` attempt 1, and used-up-limit wording strictly when `attempt > max`. |
| A mixed open pause still has unanswered gap items when its applicable verification commit is missing | Recover before question display through `status resume.verificationRecovery`, without gate-only `--rerun` or manufactured answers. Preserve the old pause, use full verification's fresh result for the next route or question, and preserve that precedence after interruption. |
| `sourceChangedSinceVerify` returns unknown after an earlier counts row recorded `false` | Omit the optional `sourceChanged` property from the latest row; never serialize false/null/string-null or inherit the earlier false value. Live evidence still blocks continuation. |
| Debug `--attempt` or `--max` is empty, zero, negative or non-integer | Reject with exit 2 before status writes. |

### Derived Test Matrix

`Type` is a tier from `docs/testing.md`: Static, Unit, Integration, @live (golden), E2E, fresh-DB replay or Smoke. `Task` is the one runbook task that lands the row's test.

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `settledPause` and `isPauseSettled` in `open-decision.ts` enforce one shared rule across missing `Source changed`, `Gate: FAIL`, `workflow: "ship"` `rejected` items, 0-gap pauses, `Q1` `Decide`, and `verify` `Fix now` tasks | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `sourceChangedSinceVerify` and `skipProblem` refuse `continue` when the decision header says `Source changed: false` while git diff shows modified or untracked source (ignoring `--exclude-standard` paths) | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `bkit steps finish --step=build-decision --field=route=continue` (`continueCheck`) refuses `continue` when git diff shows modified source or the applicable verification commit is missing despite `Source changed: false` | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 1 |
| `bkit decisions counts` derives `sourceChanged` from the git diff since the latest verify row (including non-loop pauses without `--file` or `--group`), omits the optional field for unknown evidence without inheriting older false counts, and rejects `--source-changed` (exit 2) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `sourceChangedSinceVerify` reports unknown when the applicable verification row or commit is missing; saved headers and counts cannot make that state verified | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 1 |
| `bkit decisions skip` refuses `continue` when a decision header says no source change (`Source changed: false`) while git diff shows modified source or applicable verification evidence is unknown | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 1 |
| `bkit decisions route` covers every route in `DECISION_ROUTES` (`fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, `continue`), refuses `OPEN` or invalid pauses with exit 6 and zero writes, and ticks accepted `verify` and `holistic` tasks once | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit decisions route` applies `counters grant` idempotently on used-up `verify`, `holistic`, and `tests` loops (`granted: false` and `ticked: []` on repeat) and computes `challengeRound` and `challengeDone` (scoping open `**Round:**` tasks to the active round and preserving non-challenge state) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit decisions route` overrides a decision header claiming `Source changed: false` when git diff shows a source change since verify | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit decisions route` evaluates pre-answer `gateRerun` on settled `retry` pauses, routing gate-only `verify` (`pendingTakeovers: true` when unrecorded) to Step 8 sub-step 8, gate-only `holistic` to Step 10 sub-step 5, and mixed pauses to Step 9 or Step 10 sub-step 9 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `bkit decisions route` sends `holistic`, holistic `continue`, and holistic `--rerun` / gate-only `retry` to Step 7 (`build-plan-tasks`, sub-step 1) whenever a takeover task is unticked (including after `build-tests-red` is recorded) | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 2 |
| `DECISION_ROUTES` and `resolveDecisionTarget` resolve `summary` and route `holistic`, holistic `continue`, and holistic resume to `build-plan-tasks` (Step 7) when `openTakeover` is `true` while keeping `pendingTakeovers` strictly for unrecorded red tests | Unit | `.bkit/core/engine/commands/workflow/step-table.test.ts` | 2 |
| `bkit status resume` routes `gateRerun` = `true`, `rerunFrom` = `holistic` to Step 7 (`build-plan-tasks`) when a takeover task is unticked (including after `build-tests-red`) | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit status resume` routes a recorded `build-decision` row with `route` = `continue` or `holistic` to Step 7 (`build-plan-tasks`) while a takeover task is unticked | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit decisions route` sends missing or unresolvable group and whole-build verification commits to the corresponding full verification, without grants or ticks, ahead of gate-only or continue shortcuts | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `bkit status resume` emits missing-evidence recovery before open mixed-pause questions or recorded continuation, preserves group and takeover-first execution, and keeps unanswered findings pending | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| A real source CLI invocation against temporary Git and JSONL state follows missing-evidence recovery before any open mixed-pause answer, reruns full applicable group or whole-build verification, and routes from its fresh passing or failing result despite saved false evidence; old unanswered findings remain recorded | Integration | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | 3 |
| `buildSummary` delegates pause resolution to `settledPause`, refusing all-`Accept` pauses that omit `Source changed`, carry `Gate: FAIL`, or hold `workflow: "ship"` `rejected` items while still settling verified `Fix now` pauses | Unit | `.bkit/core/engine/commands/workflow/summary.test.ts` | 4 |
| `bkit decisions counts --loop=fix` and `--loop=soak` return `askNow: false` on closing progress (including at `attempt === max`), render `Q1` with `["Stop", "Try again"]` and zero strategy lines when `stuck` or `worse`, and reject empty, zero, negative or non-integer `--attempt` / `--max` with exit 2 and no status writes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions counts --loop=soak` renders starting-soak `Q1` on attempt 1 and used-up-limit `Q1` strictly when `attempt > max` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit-build.md` Decision Pause delegates routing, grants, and task ticking to `bkit decisions route` (preserving `VERIFY_VERDICT` and `HOLISTIC_VERDICT` on eligible gate re-run jumps) with no prose route table, second `tasks tick`, or `--source-changed` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-build.md` consumes missing-evidence recovery before Resume's Open decision and Decision Pause's question branches, performs full applicable verification, and uses its fresh verdict without synthesizing `PASS`, answering the old mixed pause or reusing a saved answer | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-build.md` Decision Pause has fewer condition lines than 72 (`dev`) and 76 (`138a8e9e1`), and `DECISION_ROUTES` in `step-table.ts` is the sole copy of the route table across workflows and `.bkit/workflows.md` | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| `bkit-debug.md` Loop Question composes `Q1` through `bkit decisions counts --loop` instead of inline `counters progress` prose (with `LOOP_FIX` removed and Debug's rendered options guarded against non-change re-runs) | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 5 |
| has no coverage findings | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 6 |
| bkit-build: the none render matches its baseline byte for byte | Unit | `.bkit/core/engine/render/trackers.test.ts` | 6 |
| bkit-build Limits line names decisions route as the allowance grant | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 6 |
| Take over status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers from TASK 3 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 7 |
| Take over has no coverage findings from TASK 6 | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 8 |
| steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 9 |
| sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| Take over decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed from TASK 1 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| Take over decisions skip refuses continue when a decision header says no source change while git diff shows modified source from TASK 1 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| Take over decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| Take over decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| Take over decisions route overrides a header claiming no source change when git diff shows a source change since verify from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| Take over decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| Take over decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red from TASK 2 | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 12 |
| Take over sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source from TASK 1 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 13 |
| Take over sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers from TASK 1 | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 13 |
| Take over steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false from TASK 1 | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 13 |
| Take over status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers from TASK 7 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 13 |
| decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |

### 👤 ✅ Human Confirmation

- [ ] **Acceptance Scenario confirmed:** I have reviewed the Narrative, Success Criteria, Process Sketch, Concrete Example, Edge Cases, and Derived Test Matrix above. They correctly describe what "done" looks like.

---

## 👤 ⚠️ Breaking Changes & Naming Review

> [!CAUTION]
> 🛑 The owner reads and confirms this section.

<!-- prettier-ignore -->
| Surface | Change | Affected callers | Compatibility / mitigation |
| --- | --- | --- | --- |
| `bkit decisions counts` and `continueCheck` | Removes `--source-changed` (exits 2 on unknown flag), computes `sourceChanged` from committed code files (`SOURCE_PATHS`) changed between the verification's own commit and `HEAD` on `From: verify\|holistic`, feeds live `sourceChanged` into `decisions skip`, `decisions route`, and `steps finish --step=build-decision --field=route=continue`, makes `--decision` optional when `--loop=fix\|soak`, and adds `askNow`, `trend`, and `trendLine` to `--loop=fix\|soak` output | `.bkit/core/workflows/bkit-build.md` (Decision Pause step 2), `.bkit/core/workflows/bkit-debug.md` (Loop Question), `steps.ts`, `decisions.test.ts`, `steps.test.ts`, and `planned-test-lock.integration.test.ts` | `decisions counts` is `use: workflow` (internal); workflows, `steps.ts`, `decisions.test.ts`, `steps.test.ts`, and `planned-test-lock.integration.test.ts` update in the same group, with `continueCheck` refusing continuation when its verification commit is missing; the engine automatically routes to full verification of the affected group or whole build and uses its fresh result. |
| `bkit decisions route` (new verb) | Adds `--file` (required), `--rerun` (optional), and `--root` (optional), emitting `{ file, status, from, group, route, step, number, subStep, title, pendingTakeovers, granted, ticked, challengeRound, challengeDone }` | `.bkit/core/workflows/bkit-build.md` (Decision Pause and Resume **Gate rerun**) and downstream `#909` | Explicit CLI flag and JSON/key-value contract documented in `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/workflows.md`. |
| `open-decision.ts` and `summary.ts` pause settlement | Exports `isPauseSettled`, `settledPause`, `gateRerunAtCounts`, `sourceChangedSinceVerify`, `tickDecisionTasks`, `pendingTakeoverGroups`, `pendingTakeoverGroup`, and `hasOpenTakeover` in cycle-free `open-decision.ts`, and replaces `summary.ts`'s inline pause filter so all-`Accept` pauses missing `Source changed`, carrying `Gate: FAIL`, or holding `workflow: "ship"` `rejected` items no longer settle `FAIL` rows | `bkit workflows summary`, `bkit decisions skip`, `bkit decisions route`, `bkit steps finish`, `bkit tasks`, `summary.test.ts`, and downstream `#909` | Pre-`#957` unit test fixtures in `summary.test.ts` (`:1097-1191` and `:2323-2369`) that omitted `Source changed: false` are updated in Task 4 alongside new agreement tests. |
| `bkit status resume` and `DECISION_ROUTES` | Adds the nullable `verificationRecovery` output (pause file, affected scope and group) consumed before open-pause questions, restarts full applicable group or whole-build verification when its commit is missing or unresolvable, uses the newly recorded result instead of a saved `Source changed` answer, and adds `summary` to `DECISION_ROUTES`, splits `pendingTakeoverGroups` / `pendingTakeoverGroup` (unrecorded red tests for `§ Pending takeovers`) from `hasOpenTakeover` (unticked takeover tasks), and routes `holistic`, holistic `continue`, and `gateRerun` = `true`, `rerunFrom` = `holistic` to `build-plan-tasks` (Step 7) whenever a takeover task is unticked | `.bkit/core/workflows/bkit-build.md` Resume, `status.test.ts`, and `step-table.test.ts` | Preserves valid-commit routes when no takeover task is open, closes holistic takeover-skip paths before and after `build-tests-red`, and keeps full-verification recovery behind unfinished fixes and takeover code. |

**Naming review:** `bkit decisions route` matches `bkit status route` and `bkit counters route`; `isPauseSettled`, `settledPause`, `gateRerunAtCounts`, `sourceChangedSinceVerify`, `tickDecisionTasks`, `pendingTakeoverGroups`, `pendingTakeoverGroup`, `hasOpenTakeover`, and `resolveDecisionTarget` match the existing `pauseStatus`, `skipProblem`, `gateRerun`, and `resumePoint` naming in `open-decision.ts` and `step-table.ts`.

### 👤 ✅ Human Confirmation

- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change and naming decision above.

---

## 👤 ⚠️ Open Questions & Assumptions

> [!CAUTION]
> 🛑 The owner reads and confirms this section.
> These are the unknowns and assumptions this plan relies on. An unresolved question is a risk, and a wrong assumption breaks what follows. **If** there are none → write `None`.

- **Assumption:** Because commit `724848c61` (`#958`) renamed Build's `bkit decisions compose` command to `bkit decisions counts`, `/bkit-debug`'s Loop Question switches to `bkit decisions counts --loop=fix|soak` rather than re-introducing a parallel `compose` verb. → If an external caller or downstream spec literally invokes `bkit decisions compose`, the CLI will reject `compose` as an unknown verb instead of aliasing it to `counts`.
- **Assumption:** `bkit decisions counts`, `decisions skip`, `decisions route`, and `steps finish --step=build-decision --field=route=continue` (`continueCheck`) measure `Source changed` for `From: verify` (scoped to `Group` from `decisionHeader`) and `From: holistic` via `sourceChangedSinceVerify` in `open-decision.ts`, diffing from the commit that holds the active run's latest `build-plan-verify` or `build-plan-verify-holistic` `step-done` row (or, when the same verification's `build-group-gate` or `build-holistic-gate` row follows it, the commit that holds that gate row) to `HEAD` across `SOURCE_PATHS` (everything outside `docs/plans`, `docs/*.jsonl`, `.bkit/*.jsonl` and the run's log folder), counting committed files only, and returning unknown (`null`) when no applicable verify row or commit holding it exists. Unknown evidence omits the optional `sourceChanged` field in the latest counts row and never inherits an older false value. On decision or resume, the `verificationRecovery` signal takes precedence over open-pause question branches without changing old answers. Unknown verification state blocks `continueCheck`, `decisions skip`, and accepted-pause continuation; routing automatically selects full group verification (Step 8 sub-step 1, preserving `Group`) or full whole-build verification (Step 10 sub-step 1). Unticked takeover tasks run in Step 7 first. Only the newly recorded verification result can authorize continuation, and missing history never falls back to a saved header or counts row. → If a missing verification commit were treated as verified, an unchecked working tree could continue on an obsolete saved answer. A code file committed after the verification's own commit reads `sourceChanged: true`; untracked and uncommitted files never count.
- **Assumption:** `bkit decisions route` applies `counters grant`, ticks accepted tasks on `continue` via cycle-free `tickDecisionTasks` in `open-decision.ts`, computes `challengeRound` / `challengeDone`, and prints `route`, `step`, `number`, `subStep`, and `pendingTakeovers`, while `bkit steps finish --workflow=build --step=build-decision` remains the step-commit and tracker-comment boundary immediately after it. → If `bkit decisions route` folded `steps finish` inside itself, `status-holes.ts`'s `steps finish --step=build-decision` parser and `--comment-body` MCP fallback routing in `bkit-build.md` would break.
- **Assumption:** For `/bkit-debug`'s `--loop=fix` and `--loop=soak` modes in `bkit decisions counts`, `show` omits any `Strategy:` line even if `#1001` lands before `#907`. → If `#907` lands before `#1001`, only Build's `pauseDisplay` / `loopRow.progress` lines in `decisions.ts` touch nearby code, and Debug's loop output already matches `#907`'s label-free contract.

### 👤 ✅ Human Confirmation

- [ ] **Open Questions & Assumptions confirmed:** I have resolved or explicitly accepted every open question and assumption above.

---

## Alternative Approaches & Recommendations

<!-- prettier-ignore -->
| Alternative | Why rejected |
| --- | --- |
| Add a separate `bkit decisions compose` verb for `/bkit-debug` instead of extending `bkit decisions counts --loop` | `#958` (`724848c61`) replaced `decisions compose` with `decisions counts` for `/bkit-build`, and `workflow-shape.test.ts` explicitly forbids `decisions compose` in workflows; extending `decisions counts --loop` keeps one verb and one `loopQuestionLines` renderer across both workflows. |
| Trust a saved `Source changed: false` when the last applicable verification commit is missing, or rerun only its gate | The saved answer proves neither that the current group nor that the whole build was verified. The owner approved automatically repeating the full applicable verification and routing from its fresh result. |
| Keep `--source-changed` on `bkit decisions counts` as an optional override alongside the git diff scan | Preserves the `#964` E1 trust hole where an orchestrator flag can claim `false` after source changed; deriving `sourceChanged` solely from git closes the hole completely. |
| Import `tickDecisionTasks` from `tasks.ts` into `decisions.ts` and keep `sourceChangedSinceVerify` in `decisions.ts` | Pulls `decisions.ts` (imported ahead of `steps.ts` in `commands/registry.ts:16`) into the `steps <-> tasks <-> tests` ESM cycle (`workflow-ledgers-importing-tests-closes-a-steps-cycle`) and prevents `steps.ts` (`continueCheck`) from calling `sourceChangedSinceVerify`; placing both in cycle-free `open-decision.ts` avoids any cross-command import edge. |
| Keep `PAUSE_RULES` item/header logic in `summary.ts` and only patch `if (source === undefined) continue` | Leaves `summary.ts` and `open-decision.ts` duplicating loop-item detection (`i.title === rule.loop` vs `loopItemOf`), `Gate: FAIL` handling, and `rejected` checks; one shared `settledPause` helper in `open-decision.ts` eliminates future drift and prepares downstream `#909`. |
| Handle `#978` holistic takeover routing with extra `**If**` lines in `bkit-build.md` or gate Step 7 solely on unrecorded-red `pendingTakeoverGroup` | Extra prose lines contradict shrinking Decision Pause condition lines, and gating Step 7 only on unrecorded red tests skips unticked takeover tasks once `build-tests-red` is recorded; splitting `pendingTakeoverGroup` (unrecorded red tests) from `hasOpenTakeover` (unticked takeover tasks) closes both gaps in the engine. |

**Recommendations for a future phase:**

- Unblock `#909 — Build ignores the plan's unticked human-confirmation boxes` (https://github.com/cbartens/bkit/issues/909) and `#1014 — Engine fills in what agents copy, count, hand-write or tick` (https://github.com/cbartens/bkit/issues/1014) on top of `bkit decisions route` and `open-decision.ts`'s `isPauseSettled` / `settledPause` exports once `#1001` lands.
- Coordinate wave and rebase order per `#1077 — Manage: v6.3 milestone` (https://github.com/cbartens/bkit/issues/1077) with `#1000 — Build: one engine command decides each fix-loop round` (https://github.com/cbartens/bkit/issues/1000) on `bkit-build.md` Steps 8-10, `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (https://github.com/cbartens/bkit/issues/907) on `decisions.ts` and `.bkit/core/.bkit/workflows.md`, and `#913 — Owner Stop writes the full handover in debug, build and ship` (https://github.com/cbartens/bkit/issues/913) on `bkit-build.md` Decision Pause steps 7-8 (renumbered from 8-9) and `bkit-debug.md` Loop Question step 5.

## Out of Scope

None.

## Suggested Scope Expansion

<!-- prettier-ignore -->
| Candidate | Source | Overlaps | Recommendation |
| --- | --- | --- | --- |
| Enforce plan human-confirmation boxes in `/bkit-build` (`#909`) | `#909 — Build ignores the plan's unticked human-confirmation boxes` (https://github.com/cbartens/bkit/issues/909) | `bkit decisions route`, `open-decision.ts` (`isPauseSettled` / `settledPause`), and `bkit-build.md` Decision Pause | Keep separate; `#909` is blocked by `#1001` and builds directly on the `decisions route` and `open-decision.ts` contract delivered here. |
| Remove `STANDARD`, `PIVOT`, and `FINAL` strategy labels across Build and Debug (`#907`) | `#907 — Fix loops: drop the STANDARD / PIVOT / FINAL strategy labels` (https://github.com/cbartens/bkit/issues/907) | `.bkit/core/engine/commands/workflow/decisions.ts`, `counters.ts`, `bkit-build.md`, `bkit-debug.md`, and `.bkit/core/.bkit/workflows.md` | Keep separate in `#907`; Task 4 already omits strategy lines from Debug's `--loop=fix\|soak` output so both plans stay aligned. |
| Full handover on owner Stop across debug, build, and ship (`#913`) | `#913 — Owner Stop writes the full handover in debug, build and ship` (https://github.com/cbartens/bkit/issues/913) | `bkit-build.md` Decision Pause Stop steps (renumbered 8-9 → 7-8), `bkit-debug.md` Loop Question step 5, `.bkit/core/.bkit/workflows.md`, and `workflow-shape.test.ts` | Keep separate; coordinate rebase with Task 5's step renumbering. |
| Remove unread gate checkboxes and agent-copied fields (`#1014`) | `#1014 — Engine fills in what agents copy, count, hand-write or tick` (https://github.com/cbartens/bkit/issues/1014) | `Gate — Decision Pause` in `bkit-build.md` and `Gate — Loop Question` in `bkit-debug.md` updated in Task 5 | Keep separate; `#1014` is blocked by `#1001` and sweeps gate checkboxes repo-wide. |
| Single engine command per Build fix-loop round (`#1000`) | `#1000 — Build: one engine command decides each fix-loop round` (https://github.com/cbartens/bkit/issues/1000) | `bkit-build.md` Steps 8-10 and Decision Pause entry (`#1077` wave ordering) | Keep separate; coordinate rebase order on `bkit-build.md` Steps 8-10. |
| Resume handling for interrupted `§ Pending takeovers` (`1038-pending-takeover-interruption`) | `docs/deferrals.jsonl` key `1038-pending-takeover-interruption` | `open-decision.ts` (`pendingTakeoverGroup` / `hasOpenTakeover`), `step-table.ts` (`resumePoint`), and `bkit-build.md` `§ Pending takeovers` | Keep separate; Task 2 preserves `hasOpenTakeover` routing to Step 7 while partial mid-sub-step `§ Pending takeovers` interruption recovery stays in its own item. |
| Red-gate-only loop question wording (`1038-gate-only-loop-question-wording`) | `docs/deferrals.jsonl` key `1038-gate-only-loop-question-wording` | `decisions.ts` `decisions counts` loop question text touched in Tasks 1 and 4 | Keep separate; Build's loop question wording is unchanged here so existing snapshot and audit assertions stay stable. |
| `--max` validation and allowance comparison in `decisions counts --loop` (`912-...-decisions-ts-463`, `912-...-decisions-ts-464`) | `docs/deferrals.jsonl` keys `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-463` and `912-debug-loop-question-challenge-low-bkit-core-engine-commands-workflow-decisions-ts-464` | `.bkit/core/engine/commands/workflow/decisions.ts` `decisions counts --loop` (`:463-464`) touched in Task 4 | Task 4 validates positive integer `--attempt` / `--max` on Debug `--loop=fix\|soak`; keep Build's broader `--max` allowance audit separate. |
| Reopened `DECIDED` / `ASSUMED` pause with 0 unanswered questions (`903-...-bkit-build-md-196`) | `docs/deferrals.jsonl` key `903-build-owner-s-challenge-low-bkit-core-workflows-bkit-build-md-196` | `.bkit/core/workflows/bkit-build.md` Decision Pause step 3-4 flow touched in Task 5 | Keep separate; reopen flow in Decision Pause steps 3-5 is outside `#1001`'s step 6-7 routing scope. |
| `startedBeforeMarker` old-layout check (`958-...-open-decision-ts-197`) | `docs/deferrals.jsonl` key `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-197` | `.bkit/core/engine/commands/workflow/open-decision.ts` touched in Task 1 | Keep separate; legacy `startedBeforeMarker` semantics are untouched by `settledPause`. |
| Keep fix-task provenance validation separate | `docs/deferrals.jsonl` key `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-390` | Shared pause settlement in `summary.ts` and `open-decision.ts` | Keep separate; this refresh retains the canonical fix-task verification contract. |
| Empty-pause validation | `docs/deferrals.jsonl` key `958-agents-orchestrator-write-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-183` | `open-decision.ts` resume handling | Keep separate; changing empty-pause semantics adds an acceptance case beyond this issue. |
| Rename an earlier planned test during takeover | `docs/failures.jsonl` key `takeover-cannot-rename-earlier-planned-test` | Takeover tasks and test ownership | Keep separate; this plan changes routing, not test identity. |
| Correct answerer attribution for an owner fix task | `docs/failures.jsonl` key `decisions-fix-task-keeps-headless-answerer` | `decisions.ts` answer application | Keep separate; this plan does not change answer provenance. |
| Clarify non-loop `Q1` owner apply note in `bkit-build.md` (`958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290`) | `docs/deferrals.jsonl` key `958-agents-orchestrator-write-challenge-low-bkit-core-workflows-bkit-build-md-290` | `.bkit/core/workflows/bkit-build.md` Decision Pause step 6 `decisions apply --by=owner` | Keep separate; `decisions apply --by=owner --answer=Q1=...` already maps `Q1` to the orchestrator's first item when `hasLoop` is `false`. |
| Group verification omitted after handover (`#1159`) | `plan-related-issues.md`, open #1159 | `status resume` and group-verification routing | Keep separate; reproduce against current code before deciding whether recovery covers it incidentally. |
| Mechanical gaps reaching verification (`#1197`) | `plan-related-issues.md`, open #1197 | Group and whole-build verification | Keep its pre-verification automation separate from missing-commit recovery. |
| Residual tech-debt audit work (`#1007`) | `plan-related-issues.md`, #964 disposition | Workflow and decision surfaces shared with #1000 and #907 | Keep the residual findings in their own issues and coordinate shared-file changes; the #1001 findings already belong here. |
| Forbidden downgrade presented as an opt-out | `related-deferrals.md`, key `1151-rules-say-workflow-challenge-low-bkit-core-workflows-bkit-build-md-214` | Decision Pause choices | Keep separate because changing that choice changes the owner's decision contract. |
| Owner-only blocked work repeatedly retried | `related-deferrals.md`, key `1151-rules-say-workflow-challenge-low-bkit-core-prompts-bkit-build-plan-verify-md-108` | Verification classification | Keep separate from recovery routing. |
| An interleaved workflow resets the active run's budget | `related-deferrals.md`, key `58-status-jsonl-run-boundary-keys-on-last-run-overall` | Run boundaries used for routing and allowances | Keep separate; this plan uses the existing run-boundary contract. |
| Challenge merge loses distinct findings at one location | `related-failures.md`, key `challenge-merge-drops-same-location-findings` | Challenge tasks consumed by routing | Keep separate; this plan does not change merge identity. |

## Security & Privacy

- [ ] **New API Route** — an auth guard (e.g., a `requireMember`-style check). **If** the route is auth-adjacent → a rate limit as well.
- [ ] **New DB Table/Column** — a deny-by-default row or tenant access policy (e.g., a row-level policy in the database), scoped to the tenant.
- [ ] **Role-Gated Mutation** — the role is checked at the API layer.
- [ ] **User Input** — validated against a schema in the handler (e.g., the schema library's parse call).
- [ ] **PII** — kept out of logs, and the audit or CDC trigger is updated for new monitored columns.
- [ ] **Redirect URL** — validated against an allow-list.
- [ ] **Webhook** — the signature is verified, and the secret is in the env schema.
- [ ] **New Secret/Env Var** — in the env schema and in the project's secret manager.

None — no new public API routes, database writes, secrets, or categories of user input. The new internal CLI verb uses existing flag parsing and validates decision files before writes. Removing `--source-changed` from `bkit decisions counts` and checking the live git diff in `decisions counts`, `decisions skip`, `decisions route`, and `steps finish --step=build-decision --field=route=continue` closes the trust gap where an orchestrator-authored header could suppress re-verification after source edits. A missing verification commit also forces full applicable verification, so a saved answer cannot authorize unverified code.

## Pre-Flight / Dependencies

### Core

- [ ] **Package Management:** the packages are declared, and `package.json` and `pnpm-lock.yaml` are in sync (no new dependencies added).
- [ ] **Dependency Versions:** `pnpm bkit:deps:outdated` and toolchain versions checked (`node v24.16.0`, `pnpm 10.34.9`, `git 2.56.0`); `pnpm bkit:deps:outdated` exited 1 on 9 December because updates exist (`@vitest/coverage-v8` and `vitest` `5.1.0` → `5.1.2`, `lint-staged` `17.6.0` → `17.6.3`, `oxlint-tsgolint` `7.0.2006` → `7.0.2009`, `oxlint` `1.92.0` → `1.96.0`, `prettier` `3.9.10` → `3.10.1`, `@types/node` `24.19.2` → `26.6.11`, `cross-spawn` `7.0.6` → `8.0.0`, and `vite` `6.4.5` → `8.4.0`). No dependency upgrade is required by this plan; runtime and package-manager versions satisfy the manifest.
- [ ] **Existing-Solution Search (reuse over duplicate):** the in-repo, dependency and ecosystem searches are recorded in `Reuse Inventory`.
- [ ] **User Context:** access to all target files in `.bkit/core/`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, and `docs/` is confirmed; assumptions are listed in `Open Questions & Assumptions`.
- [ ] **Project Context:** refreshed the canonical decision row and read the five knowledge rows on import cycles, graph generation, instruction synchronization, step renumbering and word ceilings. Queried current open deferrals (353 rows over two pages) and failures (96 rows), with overlapping candidates in `Suggested Scope Expansion`. `ACTIVE` is not the open-status filter for these two ledgers; the empty `ACTIVE` results were checked against known keys and the `OPEN` queries.
- [ ] **Project Documents:** `docs/architecture.md`, `docs/technology.md`, `docs/security.md` and `docs/testing.md` are assessed through the `.agents/docs.md` index, and the plan's test strategy matches `docs/testing.md`. Record each source in `Documentation Consultation`.
- [ ] **Prerequisite Plans:** None (`#957`, `#958`, `#978`, and `#989` have already landed on `dev`; `#907` is independent and aligned by omitting strategy fields from Debug's `--loop` output).

### Conditional

- [ ] **Secrets & Env Vars:** Not applicable — no new secrets, tokens, or service-account roles are introduced.
- [ ] **Schema State:** persistent `status.jsonl` event records (`decision-counts`, `allowance-granted`, `step-done` `build-decision`) are confirmed against `docs/data-schema.md` and `.bkit/jsonl.md` (existing row shapes preserved; no upgrade migration required).
- [ ] **Architecture & UI:** package, import-cycle, `dist/`, and host-mirror boundaries are checked against `docs/architecture.md` (`open-decision.ts` and `step-table.ts` keep zero imports from command modules, avoiding the `steps <-> tasks <-> tests` ESM cycle); no UI (`docs/design.md` not applicable).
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
| Architecture | `docs/architecture.md` | yes — engine command, shared helper, `dist/`, and host-mirror boundaries | `docs/architecture.md` § Package boundaries, § Consumer Integration Model, § Install Lifecycle (Three Phases), § File placement; re-consulted for this review | covered | Tasks 3 and 5 preserve cycle-free routing, consume the recovery target before open questions and require the built CLI's fresh-consumer footprint. |
| Capabilities | `docs/capabilities.md` | yes — verify capability owners and symbol-graph drift rules before editing engine modules | `docs/capabilities.md` § Register | covered | Refresh generated symbol counts in `docs/capabilities.md` and `DETAILS.md` in Task 5 after adding engine exports. |
| Technology | `docs/technology.md` | yes — TypeScript build (`dist/`), Vitest unit conventions, Prettier/Vale/table gates | `docs/technology.md` § Stack, § Build & Output, § Conventions | covered | None. |
| Security | `docs/security.md` | yes — CLI validation and untrusted-header defense | `docs/security.md` § Trust boundaries, § Input validation, § Untrusted Content & Prompt Injection; re-consulted for this review | covered | Tasks 1, 3 and 4 validate flags, omit unknown counts evidence and recover without manufacturing owner answers. No security policy changes. |
| Testing | `docs/testing.md` | yes — tier rubric (`Static`, `Unit`, `Integration`) and inventory rows for `decisions.test.ts`, `open-decision.test.ts`, `steps.test.ts`, `loops.test.ts`, `step-table.test.ts`, `status.test.ts`, `summary.test.ts`, `workflow-shape.test.ts`, `counter-prose-audit.test.ts`, `question-option-format.test.ts`, `debug-ci-evidence.integration.test.ts`, and `planned-test-lock.integration.test.ts` | `docs/testing.md` § Stack, § Tiers this project has, § Where tests live, § Test data, § Which tier does a behaviour need?, § Integration; re-consulted for this review | covered | Task 3 owns recovery's real CLI boundary test; Task 5 owns mandatory built-CLI fresh-consumer verification with all five host renders. Update `docs/testing.md` test-inventory rows in Task 5 to reflect `bkit decisions route`, shared `settledPause`, live-diff `continueCheck`, missing-commit full-verification reruns and fresh-result routing, open-takeover resume routing, and Debug `decisions counts --loop`. |
| Data schema & ledgers | `docs/data-schema.md` | yes — `status.jsonl` `decision-counts`, `allowance-granted`, and `step-done` rows | `docs/data-schema.md` § Checkout records (re-consulted); `.bkit/jsonl.md` § Ledgers & Writers, § Write Idiom | covered | Task 1 omits unknown optional sourceChanged values; Task 3 derives recovery and stale-pause precedence from existing rows. No JSONL schema change or upgrade migration is needed. |
| Workflows, CLI & authoring catalogs | `.bkit/workflows.md` | yes — Decision Pause and Loop Question workflow documentation, CLI verb table, and shared instruction store | `.bkit/core/.bkit/workflows.md` § Cross-step invariants (`:265`), § Status (`:321`), § `/bkit-build`, § Decision Pause (`:1007, :1009, :1019-1021`), § `/bkit-debug` (`:1093, :1893`); `.bkit/core/.bkit/cli.md` § `decisions`; `.bkit/authoring.md` § All Agent-Read Files, § Prompts and Workflows; `.bkit/trackers.md` § Issue shapes | covered | Update `.bkit/core/.bkit/workflows.md` and `.bkit/instructions.md` together in Task 5, then sync `.bkit/core/.bkit/cli.md` and `.bkit/instructions.md` in Task 5. |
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
| Share one pause-settled check, pre-answer `gateRerun`, `tickDecisionTasks`, and split takeover checks (`pendingTakeoverGroups` / `pendingTakeoverGroup` vs `hasOpenTakeover`) across `decisions`, `status`, `tasks`, and `summary` | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/summary.ts`, `.bkit/core/engine/commands/workflow/tasks.ts` | `git grep -n 'skipProblem\|pauseStatus\|pendingTakeovers\|gateRerun' -- .bkit/core/engine/commands/workflow/`; `docs/capabilities.md` § Register; Built-in/current-practice check: Node provides file I/O, not pause policy; the existing engine helpers own this policy (`docs/architecture.md` § Package boundaries and `docs/technology.md` § Stack / Conventions) | `pauseStatus()`, `skipProblem()`, `gateRerun()`, `loopItemOf()` in `open-decision.ts`; `PAUSE_RULES` loop and `atCounts` snapshot in `summary.ts`; `pendingTakeoverGroups()`, `pendingTakeovers()`, and `tick --decision` in `tasks.ts` | EXTEND | Export `isPauseSettled()`, `settledPause()`, `gateRerunAtCounts()`, `tickDecisionTasks()`, `pendingTakeoverGroups()` / `pendingTakeoverGroup()` (ascending `!t.done` unrecorded red tests, cross-group red scan, earliest group), and `hasOpenTakeover()` (unticked takeover tasks) from cycle-free `open-decision.ts` (importing only `ledgers/status.ts`, `commands/lib.ts`, and `plan-blocks.ts`), and delegate `summary.ts` and `tasks.ts` to `open-decision.ts`. |
| Compute `Source changed` inside the engine from git diff instead of `--source-changed` across `decisions counts`, `decisions skip`, `decisions route`, and `steps finish` (`continueCheck`) | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/steps.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'SOURCE_PATHS\|sourceChanged\|continueCheck\|checkoutOf' -- .bkit/core/engine/commands/workflow/`; Built-in/current-practice check: Git supplies commit resolution, diff and non-ignored file discovery through the current runGit wrapper (`docs/architecture.md` § Package boundaries and `docs/technology.md` § Stack / Conventions) | `SOURCE_PATHS`, `checkoutOf()`, and `runGit` diff check in `counters.ts` (`:80-85, 305, 449-459`); `continueCheck` in `steps.ts` (`:1332-1345`); `decisions counts` and `skipProblem` in `decisions.ts` / `open-decision.ts` | EXTEND | Export `SOURCE_PATHS` and `sourceChangedSinceVerify()` from cycle-free `open-decision.ts` (using `checkoutOf` path resolution plus `git ls-files --others --exclude-standard`), re-use `SOURCE_PATHS` in `counters.ts`, drop `--source-changed` from `decisions counts` and `open-decision.ts:410`, and feed live `sourceChanged` into `skipProblem` from `decisions skip`, `decisions route`, and `steps.ts` (`continueCheck`). Unknown state blocks continuation and requests full applicable verification rather than trusting a saved header. |
| Route settled and `--rerun` Decision Pauses, grants, single-pass task ticks, challenge rounds, and `#978` open takeovers through `DECISION_ROUTES` without introducing command-module cycles | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/counters.ts`, `.bkit/core/engine/commands/workflow/tasks.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'DECISION_ROUTES\|resumePoint\|challengeRound\|grantCount' -- .bkit/core/engine/commands/workflow/`; Built-in/current-practice check: no Node built-in owns workflow targets, task ticks or grants; current bkit practice is DECISION_ROUTES plus shared helpers (`docs/architecture.md` § Package boundaries and `docs/technology.md` § Stack / Conventions) | `DECISION_ROUTES` and `resumePoint()` in `step-table.ts`; `pointLimit()` / `ALLOWANCE_ROW` in `counters.ts`; `tasks tick --decision` in `tasks.ts`; `status resume` in `status.ts` | EXTEND | Complete `DECISION_ROUTES` (`summary` + `openTakeover` vs `pendingTakeovers` targets) and `resolveDecisionTarget()` in `step-table.ts`, export `grantLoopAllowance()` from `counters.ts`, import `tickDecisionTasks()` into `decisions.ts` and `tasks.ts` from `open-decision.ts` (keeping `decisions.ts` free of `tasks.ts` / `steps.ts` cycle edges), wire `openTakeover` into `status resume`, and add verb `route` to `decisionsCommand`. |
| Recover missing verification evidence on decision or resume | `.bkit/core/engine/commands/workflow/open-decision.ts`, `.bkit/core/engine/commands/workflow/status.ts`, `.bkit/core/engine/commands/workflow/step-table.ts`, `.bkit/core/engine/commands/workflow/decisions.ts`, `.bkit/core/workflows/bkit-build.md` | Worktree-local `rg -l --hidden` then capped `rg -n` for `SOURCE_PATHS`, `continueCheck`, `DECISION_ROUTES`, `gateRerun`, `parentSha` and `sourceChanged`; inspected `continueCheck`, `gateRerun`, `skipProblem`, `status resume`, `DECISION_ROUTES` and `SOURCE_PATHS`; Node and Git already supply commit resolution and diff operations | Existing full verification targets and active-run status rows; no framework provides bkit-specific run routing | EXTEND | Reuse current verification entry points and preserve group identity. Put missing-evidence precedence in `resolveDecisionTarget`; keep shared Git evidence in `open-decision.ts`, and keep subprocess execution in the existing workflow verification steps. |
| Compose `/bkit-debug`'s `fix` and `soak` Loop Questions in `bkit decisions counts --loop` without strategy labels | `.bkit/core/engine/commands/workflow/loops.ts`, `.bkit/core/engine/commands/workflow/decisions.ts` | `git grep -n 'LOOPS\|loopQuestionLines\|Loop Question' -- .bkit/core/engine/commands/workflow/ .bkit/core/workflows/`; Built-in/current-practice check: no framework renderer expresses bkit loop policy; LOOPS and loopQuestionLines are the current shared implementation (`docs/architecture.md` § Package boundaries and `docs/technology.md` § Stack / Conventions) | `LOOPS` in `loops.ts`; `loopProgress()` in `counters.ts`; `loopQuestionLines()` and `decisions counts` in `decisions.ts` | EXTEND | Add `fix` and `soak` entries (`workflow: "debug"`) to `LOOPS` in `loops.ts` and extend `decisions counts` in `decisions.ts` to support file-less Debug `--loop=fix\|soak` calls returning `askNow`, `trend`, `trendLine`, `loopRecommended`, and strategy-free `show` lines with `["Stop", "Try again"]` and strict `attempt > max` limit detection. |
| Replace workflow prose routing, duplicate task ticks, Debug Loop Question prose, and duplicated docs, and refresh catalogs, ceilings, graphs, and mirrors | `.bkit/core/workflows/bkit-build.md`, `.bkit/core/workflows/bkit-debug.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md` | `git grep -l 'decisions skip\|DECISION_ROUTES\|Loop Question' -- .bkit/core/ .bkit/instructions.md docs/testing.md`; Built-in/current-practice check: existing CLI, instruction-sync, render and graph tools already generate these artifacts (`docs/architecture.md` § Package boundaries and `docs/technology.md` § Stack / Conventions) | Existing `Decision Pause` and `Gate rerun` sections in `bkit-build.md`, `Loop Question` in `bkit-debug.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `bkit-text-ceiling.json`, `.bkit/core/.bkit/cli.md`, and `docs/testing.md` | EXTEND | Update workflows and both instruction catalogs in Task 5, stage the intended workflow text and generate `bkit-text-ceiling.json` with `pnpm bkit:text:ceiling lower`, then run `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `trackers.test.ts -u`, `bkit-graphify.sh build && register`, and `node dist/cli.js upgrade` in Task 5. |

## Architecture & Component Changes

Edits apply only to canonical sources under `.bkit/core/`, `.bkit/instructions.md`, and project-owned `docs/testing.md`. Generate `scripts/gate/bkit-text-ceiling.json` from the staged workflow text with `pnpm bkit:text:ceiling lower`; `docs/capabilities.md` and `DETAILS.md` are refreshed via `scripts/graphify/bkit-graphify.sh build && register`, and compiled `dist/`, `.bkit/core/engine/render/__snapshots__/*.none.txt`, and installed host mirrors under `.agents/`, `.bkit/`, `.claude/`, `.cursor/`, `.codex/`, and `.opencode/` are regenerated via `pnpm build` and `node dist/cli.js upgrade`.

**Ledger rows:** `1001-decisions-route-owns-pause-routing`

### Database Migrations

None — bkit has no database, and `status.jsonl` row shapes remain backward-compatible.

### Engine Pause Settlement, Diff Scan & Routing (`open-decision.ts`, `steps.ts`, `summary.ts`, `step-table.ts`, `status.ts`, `counters.ts`, `tasks.ts`, `loops.ts`, `decisions.ts`)

Unifies pause-settlement, live git-diff `Source changed`, single-pass decision ticking, pre-answer `gateRerun` lookup, and split takeover detection in cycle-free `open-decision.ts`, makes `DECISION_ROUTES` the sole routing table (including `#978` takeover-group cases), exposes `bkit decisions route`, and extends `bkit decisions counts --loop` to `/bkit-debug`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/open-decision.ts`

- **Existence Check:** the file exists.
- Import `parsePlanBlocks` and `NO_MARKERS_REASON` from `./plan-blocks.js` and `EXIT`, `git`, `runGit` from `../lib.js` (zero imports from command modules, preserving `open-decision.ts`'s cycle-free contract ahead of `steps.ts`, `tasks.ts`, and `tests.ts` in `commands/registry.ts`).
- Update `itemProblem` (`:410`) to remove the retired `"the Source changed header from --source-changed"` phrase.
- Export `SOURCE_PATHS` and `sourceChangedSinceVerify(cwd: string, statusPath: string, from: string, group?: number): boolean | null`:
  - Resolves the checkout root from `statusPath` (`checkoutOf`: slice before `/docs/plans/`, else `git rev-parse --show-toplevel` or `cwd`) so cross-worktree calls inspect the run's own tree.
  - Finds the active `build` run's latest `DONE` `build-plan-verify` (matching `group` when `from === "verify"`) or `build-plan-verify-holistic` (when `from === "holistic"`) `parentSha`; returns `null` when no active run, applicable verify row, or valid commit exists. This is unknown verification evidence, never a clean source result. A different group's row cannot satisfy group verification, and whole-build recovery uses its own holistic row.
  - Runs `git diff --quiet <verifyParentSha> -- <SOURCE_PATHS>` plus `git ls-files --others --exclude-standard -- <SOURCE_PATHS>` so modified, staged, committed, or non-gitignored untracked source files return `true` while gitignored paths (`node_modules/`, `coverage/`, `dist/`, `tmp/`) stay excluded.
- Export `isPauseSettled(source: DecisionSource, rel?: string): boolean` returning `pauseStatus(source, rel) !== "OPEN"`.
- Update `skipProblem(source: DecisionSource, rel?: string, opts?: { sourceChanged?: boolean | null }): string | null` so an explicitly supplied `opts.sourceChanged === null` refuses continuation because current verification evidence is missing, while `opts?.sourceChanged === true` returns `'Source changed is "true", not false'` even if a file header wrote `Source changed: false`.
- Export `PauseSettlement` (`{ kind: "accepted"; from: "verify" | "holistic"; group: number | null } | { kind: "fix-now"; from: "verify"; group: number; fixTasks: number[] }`) and `settledPause(source: DecisionSource, rel?: string, opts?: { sourceChanged?: boolean | null }): PauseSettlement | null`:
  - Calls `foldDecision(read, r, undefined, text)` (`answersOf = undefined`, matching `skipProblem` so `workflow: "ship"` `rejected: true` rows block settlement).
  - Requires `From` in `"verify" | "holistic"`, a valid numeric `Group` on `"verify"`, and at least one non-loop gap item (`gaps.length > 0`, so 0-gap / loop-only pauses never settle prior `FAIL` rows).
  - When no `verify` gap item is answered `Fix now`, enforces the exact `skipProblem` rule (`Q1` loop answered `Decide` when `hasLoop`, every gap item non-`rejected` and `ACCEPTED`, no `Gate: FAIL`, `opts?.sourceChanged !== true`, and `header["Source changed"] === "false"`, refusing when missing).
  - On `From === "verify"` when >= 1 gap item is answered `Fix now`, requires `Q1` loop answered (non-null when `hasLoop`), every other gap item non-`rejected` and `ACCEPTED`, and every `Fix now` item carrying a numeric `fixTask`, regardless of `Source changed` or `Gate: FAIL` so `summary.ts` still settles verified `Fix now` pauses.
- Export `gateRerunAtCounts(read: ReadText, rel: string): { gateRerun: boolean; rerunFrom: RerunFrom | null }` reconstructing the pause at its latest `decision-counts` row (prior to `decision-answer` rows, or from in-file items on old-layout files) so settled in-session `Try again` retries and `summary.ts` share one pre-answer gate-only check.
- Export cycle-free takeover helpers over `parsePlanBlocks(planText)` and `statusRows`:
  - `pendingTakeoverGroups(planText: string, statusRows: readonly StatusRow[]): Array<{ group: number; tasks: number[] }>` — returns every group in ascending order (`a - b`) holding an unticked (`!t.done`) `build-takeover`-named task whose non-malformed `TEST FIRST` tests (`s.kind === "test"`) still lack a cross-group `build-tests-red` entry (scanning `build-tests-red` with no group filter, matching `tasks.ts:250-270`).
  - `pendingTakeoverGroup(planText: string, statusRows: readonly StatusRow[]): { group: number; tasks: number[] } | null` — returns `pendingTakeoverGroups(planText, statusRows)[0] ?? null` (the earliest pending takeover group, used by `tasks takeover --pending` and Step 8 sub-step 8's `pendingTakeovers` flag).
  - `hasOpenTakeover(planText: string, statusRows: readonly StatusRow[]): boolean` — returns `true` whenever any `build-takeover`-named task block in `parsePlanBlocks(planText)` is still unticked (`!t.done`, both before and after `build-tests-red` until Step 8 ticks it).
- Export `tickDecisionTasks(cwd: string, planFile: string, decisionFile: string, group?: number): number[]` implementing the single-pass `From` / `Gate` / `Group` validation and `[x]` rewrite of `tasks tick --decision` using only `parsePlanBlocks`, `decisionFileHeader`, `decisionItems`, and `fs`/`path`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/steps.ts`

- **Existence Check:** the file exists.
- Update `continueCheck` (`steps.ts:1332-1345`) to compute live `sourceChanged` via `sourceChangedSinceVerify` (reading `status.jsonl` beside `decisionFile` and `Group` from `decisionHeader`, returning unknown (`null`) when no applicable verify commit exists, including synthetic or legacy logs) and pass `{ sourceChanged }` into `skipProblem` so `steps finish --step=build-decision --field=route=continue` enforces the same live git-diff check as `decisions skip` and `decisions route`. Unknown evidence refuses `continue` with the applicable full-verification action; fixtures must seed real verification commits rather than depend on header fallbacks.

#### [MODIFY] `.bkit/core/engine/commands/workflow/summary.ts`

- **Existence Check:** the file exists.
- Replace `PAUSE_RULES`'s inline item/title/header loop (`summary.ts:550-576`) with `settledPause(read, rel)` from `./open-decision.js` (and reuse `gateRerunAtCounts` in `:416-430`), keeping `taskVerified` checks for `{ kind: "fix-now" }` and settling `PAUSE_RULES[settlement.from].settles` only when `settledPause` returns non-null.

#### [MODIFY] `.bkit/core/engine/commands/workflow/step-table.ts`

- **Existence Check:** the file exists.
- Add `summary: "build-summary"` to `DECISION_ROUTES.build.routes` so every Decision Pause route (`fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, `continue`) lives in `DECISION_ROUTES`.
- Export `DecisionTarget` (`{ step: string; number: number; subStep: number; title: string; pendingTakeovers: boolean }`) and `resolveDecisionTarget(workflow, route, opts: { from?: string | null; priorStep?: string | null; gateRerun?: boolean; rerunFrom?: string | null; pendingTakeover?: boolean; openTakeover?: boolean; verificationMissing?: boolean })`:
  - For a valid continuing or retrying Build route from `verify` or `holistic`, first honor unfinished code work (explicit fixes or unticked takeover tasks). Then, when `verificationMissing` is true, return the full applicable verification target: `build-plan-verify` (Step 8, sub-step 1, preserving the affected group) or `build-plan-verify-holistic` (Step 10, sub-step 1). This precedes `continue`, recorded resume shortcuts, and gate-only reruns. It writes no synthetic `PASS` and requires no new allowance.
  - `continue` on `holistic` (or holistic prior step) routes to `build-plan-tasks` (Step 7, `subStep: 1`, `pendingTakeovers: false`) when `openTakeover` is `true`, else `build-challenge` (Step 11, `subStep: 1`, `pendingTakeovers: false`).
  - `holistic` routes to `build-plan-tasks` (Step 7, `subStep: 1`, `pendingTakeovers: false`) when `openTakeover` is `true`, `build-holistic-gate` (Step 10, `subStep: 5`, `pendingTakeovers: false`) when `gateRerun && rerunFrom === "holistic"`, else `build-plan-verify-holistic` (Step 10, `subStep: 1`, `pendingTakeovers: false`).
  - `verify` routes to `build-group-gate` (Step 8, `subStep: 8`, `pendingTakeovers: Boolean(pendingTakeover)`) when `gateRerun && rerunFrom === "verify"`, else `build-plan-verify` (Step 8, `subStep: 1`, `pendingTakeovers: false`).
  - `retry` routes to `build-group-gate` (Step 8, `subStep: 8`, `pendingTakeovers: Boolean(pendingTakeover)`) when `gateRerun && rerunFrom === "verify"`; `build-plan-tasks` (Step 7, `subStep: 1`, `pendingTakeovers: false`) when `gateRerun && rerunFrom === "holistic" && openTakeover`; `build-holistic-gate` (Step 10, `subStep: 5`, `pendingTakeovers: false`) when `gateRerun && rerunFrom === "holistic"`; else `build-plan-gaps-remediate` (Step 9, `subStep: 1`), `build-plan-gaps-remediate-holistic` (Step 10, `subStep: 9`), or `build-failure-diagnose` (Step 13, `subStep: 1`).
  - `fix` → `build-plan-tasks` (Step 7, `subStep: 1`); `tests` → `build-run-tests` (Step 12, `subStep: 1`); `summary` → `build-summary` (Step 15, `subStep: 1`).
- Update `resumePoint(runs, workflow, challengeMax, opts?: { openTakeover?: boolean })` to route recorded `build-decision` rows with `route: "holistic"` or holistic `route: "continue"` to `build-plan-tasks` (Step 7) when `opts?.openTakeover` is `true`, and export `nextChallengeState(steps, challengeMax, opts: { from: string; route: string }): { challengeRound: number; challengeDone: boolean }` advancing `challengeRound` / `challengeDone` only when `opts.from === "challenge" && opts.route === "fix"` and preserving the current values unchanged on all other pauses.

#### [MODIFY] `.bkit/core/engine/commands/workflow/status.ts`

- **Existence Check:** the file exists.
- In `status resume`: resolve the active build run's plan file (`open?.plan` or `docs/plans/{YYYYMM}/{FID}-plan.md`), compute `openTakeover` via `hasOpenTakeover(planText, statusRows)`, pass `{ openTakeover }` to `resumePoint()`, and when `gateRerun` is `true` with `rerunFrom === "holistic"` and `openTakeover` is `true`, emit `step: "build-plan-tasks"`, `number: 7`, `title: "Plan Execute"`. For both open pauses and recorded settled `build-decision` rows, inspect the last applicable verification commit in the active run and use `resolveDecisionTarget` to restart the affected group or whole-build verification when that commit is absent or unresolvable. Unticked takeover tasks and explicit promised fixes run first. Preserve `Group`, skip gate-only resume shortcuts for missing evidence, and leave unrelated workflows and valid-commit routes unchanged.
- Emit additive `verificationRecovery: null | { file: string; from: "verify" | "holistic"; group: number | null }`. Non-null means the top-level `step`, `number`, `subStep` and `group` describe the recovery action and take precedence over `workflows start`'s `openDecision`. The object preserves the original affected scope even when unfinished fixes or takeover work first select Step 7 for a different group. Emit `gateRerun: false` during this recovery; an open mixed pause is eligible without meeting gate-only retry rules.
- Preserve the old pause file, unanswered items and existing answers byte for byte. When a newer full applicable verification result exists after that pause's counts, use that fresh result for routing and new findings instead of presenting its stale question snapshot again. Reconstruct this precedence from existing same-run verification/counts rows after interruption; a result for another group cannot replace it. Keep the historical pause unanswered, and allocate a fresh question file at the next unused current-run decision number when the fresh result requires one.

#### [MODIFY] `.bkit/core/engine/commands/workflow/counters.ts`

- **Existence Check:** the file exists.
- Import and re-export `SOURCE_PATHS` from `./open-decision.js`, and export `grantLoopAllowance(opts: { file: string; cwd: string; workflow: string; from: "verify" | "holistic" | "tests"; group?: number }): { granted: boolean; reason: string | null; value: number; max: number; grants: number }` sharing the `pointLimit` + `ALLOWANCE_ROW` logic of `bkit counters grant` (`VERIFY_ATTEMPT` on `build-plan-verify:current` with `--group` for `verify`, `HOLISTIC_ATTEMPT` on `build-plan-gaps-remediate-holistic:next` for `holistic`, `TEST_ATTEMPT` on `build-run-tests:current` for `tests`, returning `{ granted: false, reason: "below-limit" }` when `value === 0 < limit.max` rather than throwing `EXIT_NO_OWN_ROW` so `decisions route` exit codes stay `{ 3: EXIT_NO_STATUS, 6: EXIT_BAD_DECISION }`).
- Preserve the existing decision-number derivation outside recovery. When recovery keeps an unanswered current-run decision file without a finished decision row, derive the next unused file number rather than overwriting it; Task 3's real CLI recovery test proves that preservation.

#### [MODIFY] `.bkit/core/engine/commands/workflow/tasks.ts`

- **Existence Check:** the file exists.
- Delegate both `pendingTakeoverGroups` (used by `addTakeoverTasks` at `:459-461`) and `pendingTakeovers` (`:276-281, :824`, `tasks takeover --pending`) to `pendingTakeoverGroups` and `pendingTakeoverGroup` in `./open-decision.js`, and delegate `tasks tick --decision` (when `--tasks` and `--green` are absent) to `tickDecisionTasks` in `./open-decision.js` so `decisions.ts` and `tasks.ts` share one implementation without `decisions.ts` importing `tasks.ts`.

#### [MODIFY] `.bkit/core/engine/commands/workflow/loops.ts`

- **Existence Check:** the file exists.
- Add `workflow: "build" | "debug"` to `FixLoop` and add `fix` (`workflow: "debug"`, `title: "Fix"`, `check: "debug-run-tests"`, `fix: "debug-failure-remediate"`, `point: "fix"`) and `soak` (`workflow: "debug"`, `title: "Soak"`, `check: "debug-run-tests"`, `fix: "debug-failure-soak"`, `point: "soak"`) to `LOOPS`, keeping `fixTestStep` and `gatedCheckStep` scoped to Build's loops (`OTHER_FIX_TESTS` unchanged for `debug-failure-diagnose`).

#### [MODIFY] `.bkit/core/engine/commands/workflow/decisions.ts`

- **Existence Check:** the file exists.
- Import `sourceChangedSinceVerify`, `isPauseSettled`, `gateRerunAtCounts`, `pendingTakeoverGroup`, `hasOpenTakeover`, and `tickDecisionTasks` from `./open-decision.js`, `grantLoopAllowance` from `./counters.js`, and `resolveDecisionTarget` and `nextChallengeState` from `./step-table.js` (zero imports from `tasks.ts`, `steps.ts`, or `tests.ts`).
- Update `decisions counts`:
  - Remove the `--source-changed` flag; for Build (`--decision` given, required when `--loop` is absent or a Build loop), resolve `status.jsonl` beside `--decision` (`path.join(path.dirname(decision), "status.jsonl")`) and `Group` from `decisionHeader(text).Group` (so non-loop `From: verify` / `From: holistic` calls without `--file` or `--group` work identically), and automatically compute `sourceChanged` via `sourceChangedSinceVerify` when `header.From` is `verify` or `holistic`.
  - When evidence is unknown (`null`), omit the optional `sourceChanged` property from the new `decision-counts` row. The latest counts row replaces earlier counts for this purpose; never stringify `null`, serialize it as `false`, retain the old field by object merging or fall back to an earlier clean row. Consumers distinguish an omitted field from verified `false` through the shared live-evidence check.
  - Support Debug loops (`--loop=fix` or `--loop=soak` with `--file`, positive integer `--attempt` and `--max` validated via `positiveInt`, and no `--decision`), writing no `decision-counts` row and emitting `{ file: null, questions: 0, askNow, trend: p.trend, trendLine: p.trendLine, loopRecommended, gateRerun: false, rerunFrom: null, show }`:
    - Uses strict `limitUsed = attemptNum > maxNum` (for Debug's `:next` counter, so `attempt === max` with `closing` returns `askNow: false`), setting `askNow = limitUsed || p.trend === "stuck" || p.trend === "worse"`.
    - Renders strategy-free `show` lines (`debug {point}: attempt ...`, `## Progress` without `Strategy:`, and `**Q1 — Fix|Soak:**` with `options: ["Stop", "Try again"]`, `recommended: "Stop"`, `B) Try again — one more attempt runs`, and `Default if unanswered: the run waits for you` without Build's headless suffix).
- Update `decisions skip`: pass live `sourceChangedSinceVerify` into `skipProblem` so a modified working tree or commit since verify always refuses `continue` even if a header says `Source changed: false`.
- Add verb `decisions route`:
  - Flags: `--file` (required), `--rerun` (boolean, optional), `--root` (string, optional); `exitCodes`: `{ [EXIT_NO_STATUS]: "...", [EXIT_BAD_DECISION]: "..." }`.
  - Validates settled pause via `isPauseSettled` and `pauseProblem === null` (or `pauseStatus === "OPEN"` and `gateRerun` when `--rerun` is set; exits `EXIT_BAD_DECISION` = `6` on an unsettled or invalid decision file with zero writes, `EXIT.USAGE` = `2` on invalid `--rerun` / missing `From` / missing `Group` on `From: verify` / missing `Plan`, `EXIT_NO_STATUS` = `3` on missing or malformed `status.jsonl`).
  - Computes `route` (`fix | retry | continue | holistic | verify | summary | tests`), checking unticked `**Round:**` tasks in `header.Plan` scoped to the active `build-challenge` round on `From: challenge` (parsing comma-separated `**Round:** 1, 2` lists per `challenge.ts:504`), evaluating pre-answer `gateRerunAtCounts` when `route === "retry"`, and checking live `sourceChangedSinceVerify` on continuing routes. Missing evidence returns the full applicable verification route before any grant, tick, or gate-only shortcut; explicit fixes and unticked takeover tasks still run first.
  - When not `--rerun`: calls `grantLoopAllowance` for `From` in `verify | holistic | tests`, and calls `tickDecisionTasks` once when `route === "continue"` (`group` passed for `verify`, omitted for `holistic`) and applicable verification evidence exists. Recovery from missing evidence alone writes neither an allowance nor a task tick.
  - Computes `pendingTakeover = pendingTakeoverGroup(planText, statusRows) !== null` and `openTakeover = hasOpenTakeover(planText, statusRows)`, resolves `{ step, number, subStep, title, pendingTakeovers }` via `resolveDecisionTarget` (`DECISION_ROUTES`), computes `{ challengeRound, challengeDone }` via `nextChallengeState(steps, challengeMax, { from, route })`, and emits `{ file, status, from, group, route, step, number, subStep, title, pendingTakeovers, granted, ticked, challengeRound, challengeDone }`.

### Workflows, Instruction Store, Catalogs & Mirrors

#### [MODIFY] `.bkit/core/workflows/bkit-build.md`

- **Existence Check:** the file exists.
- Before **Resume**'s first `openDecision` branch, consume a non-null `status resume.verificationRecovery`. Restore the returned target group, jump to its Step 7 unfinished-code target or full Step 8 / Step 10 sub-step 1, and run that existing verification sequence. Do not call `decisions route --rerun`, `decisions apply --by=rerun` or finish the old open decision on this path. The normal fresh verification result selects continuation, remediation, failure handling or a new decision file; it supplies the verdict instead of a held `PASS`. Keep unresolved old findings recorded without asking them as a prerequisite to verification.
- In **Decision Pause**, after counts/check and before headless application or question display, run `"{BKIT}" status resume --workflow=build --file="{STATUS}"` and consume the same recovery signal. After unfinished code, re-evaluate that signal until the full affected verification has a fresh result. A resume after the new verification uses the new result and cannot resurrect the stale mixed pause. This sequence also applies when the pause was settled before interruption; its saved answer cannot substitute for the missing verification.
- Remove `sourceChanged` / `SOURCE_CHANGED` holds from **Resume** (`:59`), Step 8 (`:860`), Step 9 (`:951`), and Step 10 (`:1025, :1061`), remove `RERUN_FROM` holds from **Resume → Open decision** step 2 (`:60`) and Decision Pause step 2 (`:220`, keeping `show` as `PAUSE_SHOW`), and remove `--source-changed={SOURCE_CHANGED}` from Decision Pause step 2 (`:209`).
- Update **Resume** → **Gate rerun** (`:74-82`, keeping ``"with no `counters grant`"`` in `:74` or updating `workflow-shape.test.ts:485-495` to match) to call `"{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --rerun`, run `§ Pending takeovers` only when `pendingTakeovers` = `true`, run `steps finish --step=build-decision --field=route={DECISION_ROUTE}` and `decisions apply --by=rerun`, set `VERIFY_VERDICT` = `PASS` when jumping to Step 8 sub-step 8 (`{VERIFY_ATTEMPT}` unchanged) and `HOLISTIC_VERDICT` = `PASS` when jumping to Step 10 sub-step 5, and continue at Step `{NEXT_STEP}` sub-step `{NEXT_SUBSTEP}`.
- In `## 🤖 Decision Pause`: replace steps 6-7's prose route selection, `decisions skip`, 3-way `counters grant`, 2-way `tasks tick`, duplicate step-7 `tasks tick`, `CHALLENGE_ROUND` / `CHALLENGE_DONE` arithmetic, and 11-branch prose route table (`:310-385`) with `"{BKIT}" decisions route --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"`, hold `route` as `DECISION_ROUTE`, `number` as `NEXT_STEP`, `subStep` as `NEXT_SUBSTEP`, `pendingTakeovers` as `RUN_PENDING_TAKEOVERS`, `challengeRound` as `CHALLENGE_ROUND`, and `challengeDone` as `CHALLENGE_DONE`, clear `PAUSE_LOOP`, run `steps finish --workflow=build --step=build-decision ... --field=route={DECISION_ROUTE}`, run `§ Pending takeovers` when `RUN_PENDING_TAKEOVERS` = `true`, set `VERIFY_VERDICT` = `PASS` when `NEXT_STEP` = 8 **and** `NEXT_SUBSTEP` = 8 and `HOLISTIC_VERDICT` = `PASS` when `NEXT_STEP` = 10 **and** `NEXT_SUBSTEP` = 5, and jump to Step `{NEXT_STEP}` sub-step `{NEXT_SUBSTEP}`. Missing verification evidence selects full Step 8 or Step 10 from sub-step 1 before any gate-only `PASS` hold, then uses the newly recorded result through the normal verification/fix path; saved headers, prior counts and prior verdicts cannot bypass it (renumbering former steps 8-9 to 7-8, updating internal step refs at `:250` `→ step 8` → `step 7` and `:395` `go on to step 9` → `step 8`, and dropping Decision Pause condition lines well below both `dev`'s 72 and `138a8e9e1`'s 76). Update `### 🔒 Gate — Decision Pause` accordingly.

#### [MODIFY] `.bkit/core/workflows/bkit-debug.md`

- **Existence Check:** the file exists.
- Remove unused `LOOP_FIX` assignments from Step 3 sub-steps 4-5 (`:458, :471-472`), keeping `LOOP_LIMIT = true` on `:472` for **Loop Question** step 4 (`:174`).
- In `## 🤖 Loop Question` (`:141-165`), replace `bkit counters progress` and the prose `**Q1 — Fix|Soak:**` builder with `"{BKIT}" decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}`, holding `askNow` as `LOOP_ASK_NOW`, `trendLine` as `LOOP_TREND_LINE`, and `show` as `LOOP_SHOW`: when `LOOP_ASK_NOW` = `false`, narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` and return to the calling step; when `LOOP_ASK_NOW` = `true`, display `LOOP_SHOW`, one line summarising the newest `debug-failure-diagnose-*.md` or `debug-failure-soak-*-log.md`, and the reply line while keeping `bkit-debug.md:164-165` (`workflow-record-wait`) verbatim. Update `### 🔒 Gate — Loop Question` to reference `decisions counts --loop`.

#### [MODIFY] `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, and `scripts/gate/bkit-text-ceiling.json`

- **Existence Check:** all three files exist.
- In `.bkit/core/.bkit/workflows.md` (updated in Task 5 before `pnpm instructions:sync` and `workflow-shape.test.ts`): update `§ Cross-step invariants` (`:265` `**Re-runs follow answers**`), `§ Status` (`:321`), `§ Decision Pause` (`:1007, :1009, :1019-1021`), and `§ /bkit-debug` (`:1093, :1893`) to remove duplicated prose route lists and `--source-changed` notes, point Decision Pause routing to `DECISION_ROUTES` in `commands/workflow/step-table.ts` and `bkit decisions route`, document `hasOpenTakeover` Step 7 routing on `holistic`, holistic `continue`, and holistic gate re-run, document full group/whole-build verification recovery before open-pause questions and routing from its fresh result, and update Debug Loop Question notes to `bkit decisions counts --loop`.
- In `.bkit/instructions.md`: demote/remove `workflow-limit-question-stop` from `## Clauses` into `bkit-ship.md`'s `## Local Instructions` (since removing `bkit-debug.md:141-165` drops it below `SHARED_MIN.workflow = 2` to 1 carrier `bkit-ship:825`), update `## Local Instructions` entries for `bkit-build.md` and `bkit-debug.md`, run `pnpm instructions:sync` (syncing `### cross-step-invariants` from `.bkit/core/.bkit/workflows.md:265`), then stage the intended Build and Debug workflow text and run `pnpm bkit:text:ceiling lower`. Stage the generated ceiling record with the counted sources. Only the owner may raise a ceiling.

#### [MODIFY] `.bkit/core/.bkit/cli.md`, `docs/testing.md`, `docs/capabilities.md`, `DETAILS.md`

- **Existence Check:** all four files exist.
- Sync `.bkit/core/.bkit/cli.md` via `pnpm cli:sync` (and re-run `pnpm instructions:sync`), update `docs/testing.md` test-inventory rows (`decisions.test.ts`, `open-decision.test.ts`, `steps.test.ts`, `loops.test.ts`, `step-table.test.ts`, `status.test.ts`, `summary.test.ts`, `workflow-shape.test.ts`, `counter-prose-audit.test.ts`, `question-option-format.test.ts`, `debug-ci-evidence.integration.test.ts`, and `planned-test-lock.integration.test.ts`), rebuild `dist/`, update `.none.txt` workflow render snapshots, refresh `docs/capabilities.md` and `DETAILS.md` via `bkit-graphify.sh build && register`, and run `node dist/cli.js upgrade` and `node dist/cli.js check`.

#### [DELETE] Saved-header fallback for missing verification commits

- Tasks 1 and 3 remove the planned fallback in `continueCheck` and current continuation paths; unknown Git verification evidence cannot authorize `continue`. Reuse full verification entry points instead.

#### [DELETE] Prose Decision Pause routing and task ticking

- Task 5 removes the route, grant and tick branches, duplicate verify tick and route table inside `.bkit/core/workflows/bkit-build.md`, plus the duplicate route list inside `.bkit/core/.bkit/workflows.md`. Retain both files and delegate to the engine.

#### [DELETE] Orchestrator-supplied source-change flag and holds

- Tasks 1 and 5 remove the `--source-changed` flag inside `decisions.ts`, its hint inside `open-decision.ts`, and `SOURCE_CHANGED` holds and callers inside `bkit-build.md`. Retain these files and use the shared Git evidence helper.

#### [DELETE] Inline summary settlement filter

- Task 4 removes the item/title/header settlement loop inside `summary.ts` while retaining the file and verified `Fix now` checks; call `settledPause` and `gateRerunAtCounts` instead.

#### [DELETE] Debug prose loop-question builder and unused hold

- Task 5 removes the `counters progress` question builder and `LOOP_FIX` holds inside `bkit-debug.md`. Retain the workflow file and delegate rendering to `decisions counts --loop`.

### Cron Jobs & Scheduled Tasks

None.

## Supersession Inventory

<!-- prettier-ignore -->
| Existing artifact | Replaced by | Decision | Justification |
| --- | --- | --- | --- |
| Prose route selection, `decisions skip` branch, `counters grant` branches, `tasks tick` branches, and 11-line route table in `.bkit/core/workflows/bkit-build.md` Decision Pause steps 6-7 (`:310-385`) and duplicated route list in `.bkit/core/.bkit/workflows.md` (`:321, :1021`) | `DECISION_ROUTES` and `resolveDecisionTarget` in `.bkit/core/engine/commands/workflow/step-table.ts` invoked via `bkit decisions route` | DELETE | Keeps `DECISION_ROUTES` as the sole route table and removes both the prose branches and the duplicate verify `tasks tick` call. |
| Header/counts fallback when the applicable verification commit is missing (the canonical plan's `continueCheck` fallback) | Full applicable verification through `resolveDecisionTarget` and the existing verification workflow steps | DELETE | Missing history establishes unknown evidence and cannot reuse a saved answer to continue. |
| `--source-changed` CLI flag on `bkit decisions counts` (`.bkit/core/engine/commands/workflow/decisions.ts`), `--source-changed` hint in `open-decision.ts:410`, and `SOURCE_CHANGED` holds in `.bkit/core/workflows/bkit-build.md` | `sourceChangedSinceVerify` in `.bkit/core/engine/commands/workflow/open-decision.ts` | DELETE | Engine computes `Source changed` directly from git diff since the verified commit across `decisions counts`, `decisions skip`, `decisions route`, and `steps finish` (`continueCheck`). |
| Inline `PAUSE_RULES` item/title/header settlement filter in `.bkit/core/engine/commands/workflow/summary.ts` (`:550-576`) | `settledPause` and `isPauseSettled` in `.bkit/core/engine/commands/workflow/open-decision.ts` | DELETE | Eliminates divergence between `summary.ts` and `open-decision.ts` on missing `Source changed`, `Gate: FAIL`, `workflow: "ship"` `rejected` items, and loop-question identification. |
| Inline `counters progress` + prose `**Q1 — Fix\|Soak:**` builder and `LOOP_FIX` variable in `.bkit/core/workflows/bkit-debug.md` (`:141-165, :458, :471-472`) | `bkit decisions counts --loop=fix\|soak` in `.bkit/core/engine/commands/workflow/decisions.ts` and `loops.ts` | DELETE | Shares one engine loop-question renderer across `/bkit-build` and `/bkit-debug` without strategy labels. |

## Documentation Updates

**Existing deferral coverage:** the shared settlement work in Tasks 1 and 4 fixes the `Verify`-titled gap item described by `903-build-owner-s-challenge-low-bkit-core-engine-commands-workflow-summary-ts-381`. Its existing ship sweep reference remains the place to close that row after landing; it is not a scope-expansion choice.

<!-- prettier-ignore -->
| Doc | Change required |
| --- | --- |
| `docs/decisions.jsonl` | Updated `1001-decisions-route-owns-pause-routing` during this refresh with the owner-approved missing-commit recovery; no build task writes or checks a ledger row. |
| `.bkit/core/.bkit/workflows.md` | Update `§ Cross-step invariants` (`:265`), `§ Status` (`:321`), `§ Decision Pause` (`:1007, :1009, :1019-1021`), and `§ /bkit-debug` (`:1093, :1893`) in Task 5 to remove duplicated prose route lists and `--source-changed` prose, point Decision Pause routing to `DECISION_ROUTES` in `step-table.ts` and `bkit decisions route`, document `hasOpenTakeover` Step 7 routing on `holistic`, holistic `continue`, and holistic gate re-run, and update `/bkit-debug` Loop Question notes to `bkit decisions counts --loop` (mirrored to `.bkit/workflows.md` via `upgrade`). |
| `.bkit/core/.bkit/cli.md` | Sync `decisions` verb table via `pnpm cli:sync` (`decisions route`, `decisions counts` without `--source-changed` and with `fix\|soak`) (mirrored to `.bkit/cli.md` via `upgrade`). |
| `.bkit/instructions.md` | Demote `workflow-limit-question-stop` from `## Clauses` to `bkit-ship.md`'s `## Local Instructions`, update `## Local Instructions` for `bkit-build.md` and `bkit-debug.md`, and sync `### cross-step-invariants` and catalog copies via `pnpm instructions:sync`. |
| `scripts/gate/bkit-text-ceiling.json` | Stage the intended workflow text and run `pnpm bkit:text:ceiling lower` to generate the record. |
| `docs/testing.md` | Update test-inventory rows for `decisions.test.ts`, `open-decision.test.ts`, `steps.test.ts`, `loops.test.ts`, `step-table.test.ts`, `status.test.ts`, `summary.test.ts`, `workflow-shape.test.ts`, `counter-prose-audit.test.ts`, `question-option-format.test.ts`, `debug-ci-evidence.integration.test.ts`, and `planned-test-lock.integration.test.ts`. |
| `docs/capabilities.md` and `DETAILS.md` | Refresh generated symbol counts via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register && pnpm bkit:graph:check` after adding engine helpers and verb exports. |

## Rollback Strategy

Code-only — `git revert` sufficient. No database or file-rewrite migration runs on `bkit upgrade`, and `status.jsonl` row shapes (`decision-counts`, `decision-answer`, `allowance-granted`, `step-done`) remain unchanged on disk.

## Agent Execution Runbook

**Plan caps:** one group has 5 tasks and 24 `TEST FIRST` tests (6 / 8 / 3 / 3 / 4). Each task has at most 3 `TEST FIRST` files; Task 3 owns missing-evidence recovery and its real-CLI integration test. Task 5 combines workflow wiring with the original generation tail and mandatory scratch-consumer verification. No test exception is requested.

**Recovery precedence:** consume `status resume.verificationRecovery` before open-pause question routing, then finish explicit promised fixes and unticked takeover code first. When the last applicable verification row or its Git commit is absent or unresolvable, run full verification of that group (Step 8 sub-step 1) or the whole build (Step 10 sub-step 1). Use the newly recorded verdict through normal verification/fix handling. Preserve old unanswered findings as history, without requiring an answer or calling gate-only `--rerun` on a mixed pause. Missing history alone grants no allowance, ticks no task, and cannot be treated as a gate-only retry or a saved `PASS`.

**Integration shape (advice only):** one PR for all five tasks is fine, and keeping all five tasks in one group ensures the engine commands (`decisions route`, `decisions counts`, `settledPause`, `DECISION_ROUTES`), workflow edits (`bkit-build.md`, `bkit-debug.md`), catalog updates (`.bkit/core/.bkit/workflows.md`), and `workflow-shape.test.ts` land together before the group gate runs.

**Test-file ownership (the test freeze):** each task's `TEST FIRST` test cases are written by the group's tests step and locked once recorded red (`steps finish` exit 11); existing tests and fixtures outside `TEST FIRST` (such as pre-`#957` `summary.test.ts` fixtures omitting `Source changed: false`, `--source-changed` callers in `decisions.test.ts`, and existing `workflow-shape.test.ts` prose assertions) are updated during the code step so every test file passes cleanly.

<!-- bkit:group 1 start -->

### TASK GROUP 1: Route Decision Pause answers and Debug Loop Questions in the engine

<!-- bkit:task 1 start -->

- [x] **TASK 1:** Add cycle-free pause-settlement, takeover, task-tick, and git-diff helpers in `open-decision.ts`, and enforce live git-diff `Source changed` in `steps.ts`, `decisions counts`, and `decisions skip`
  - **READ:** `docs/architecture.md`: engine command and cycle-free module boundaries
  - **READ:** `docs/data-schema.md`: `status.jsonl` event record conventions
  - **READ:** `docs/security.md`: untrusted header and CLI flag validation rules
  - **READ:** `docs/testing.md`: unit test conventions for `open-decision.test.ts`, `steps.test.ts`, and `decisions.test.ts`
  - **READ:** `parsePlanBlocks` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: task block and `TEST FIRST` parsing
  - **UPDATE:** `skipProblem` in `.bkit/core/engine/commands/workflow/open-decision.ts`: remove `--source-changed` text from `itemProblem` (`:410`), accept optional `{ sourceChanged?: boolean | null }` so live git diff `true` overrides any `Source changed: false` header, and export cycle-free `SOURCE_PATHS`, `sourceChangedSinceVerify` (using `checkoutOf` + `git ls-files --others --exclude-standard`), `isPauseSettled`, `settledPause` (`answersOf = undefined`, `gaps.length > 0`, preserving `verify` `Fix now`), `gateRerunAtCounts`, `pendingTakeoverGroups` (ascending `!t.done` unrecorded red tests across groups), `pendingTakeoverGroup` (earliest pending group `[0] ?? null`), `hasOpenTakeover` (unticked takeover tasks), and `tickDecisionTasks`
  - **UPDATE:** `SOURCE_PATHS` in `.bkit/core/engine/commands/workflow/counters.ts`: import and re-export `SOURCE_PATHS` from `./open-decision.js`
  - **UPDATE:** `continueCheck` in `.bkit/core/engine/commands/workflow/steps.ts`: pass live `sourceChangedSinceVerify` into `skipProblem` (refusing `continue` when `null`, with a full applicable-verification action; update synthetic fixtures to seed real applicable verification commits instead of saved headers)
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: remove `--source-changed` from `decisions counts`, compute `sourceChanged` via `sourceChangedSinceVerify` (resolving `status.jsonl` beside `--decision` and `Group` from `decisionHeader` even without `--file` or `--group`), and pass live `sourceChanged` into `decisions skip`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/open-decision.test.ts`: add the three planned tests covering `settledPause` / `isPauseSettled` and `sourceChangedSinceVerify` / `skipProblem` live-diff override
  - **UPDATE:** `.bkit/core/engine/commands/workflow/steps.test.ts`: add the planned test proving `steps finish --step=build-decision --field=route=continue` refuses when git diff changed source despite `Source changed: false`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the two planned tests and update `--source-changed` fixtures (`:487-525, :1510-1545, :1750-1905`) to seed real git commits plus `build-plan-verify` `parentSha` rows (and actual source edits where `sourceChanged: true` is expected)
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: omit the optional `sourceChanged` counts property for unknown evidence, replacing the previous counts view without inheriting an earlier clean value; assert omission rather than `null`, `"null"` or `false` in the existing planned counts test
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: update `:1483-1503` to drop `--source-changed=false` from `decisions counts` (`:1484`) and seed a `build-plan-verify` `step-done` row at committed `HEAD` so `steps finish --step=build-decision --field=route=continue` verifies live diff cleanliness
  - **DONE WHEN:** `open-decision.ts` exports `SOURCE_PATHS`, `sourceChangedSinceVerify`, `isPauseSettled`, `settledPause`, `gateRerunAtCounts`, `pendingTakeoverGroups`, `pendingTakeoverGroup`, `hasOpenTakeover`, and `tickDecisionTasks` with zero command-module imports and unknown (`null`) evidence when the applicable verification row or commit is missing, `bkit decisions counts` derives `sourceChanged` from git and rejects `--source-changed` (exit 2), `bkit decisions skip` and `bkit steps finish --step=build-decision --field=route=continue` both refuse `continue` when git shows modified or untracked non-ignored source despite `Source changed: false`, and refuse it when the applicable verification commit is missing or unresolvable, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `settledPause and isPauseSettled enforce one shared rule across missing Source changed, Gate FAIL, rejected items, 0-gap pauses, Q1 Decide, and verify Fix now tasks` fails on `settledPause` or `isPauseSettled` being missing or accepting 0-gap pauses, missing `Source changed`, or `workflow: ship` `rejected` items
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source` fails on `sourceChangedSinceVerify` missing or `skipProblem` trusting `Source changed: false` when tracked or non-ignored untracked source files changed
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers` fails on missing group or whole-build verification being treated as clean, or another group's commit being used as verification evidence
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false` fails on `continueCheck` accepting `route=continue` when source files changed since `build-plan-verify` or its applicable verification commit is absent or unresolvable despite a saved false header
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed` fails on `decisions counts` accepting `--source-changed`, omitting diff-derived `sourceChanged` on known loop or non-loop verify/holistic evidence, or serializing unknown evidence as false/null/string-null or inheriting an older clean counts value instead of omitting the property
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions skip refuses continue when a decision header says no source change while git diff shows modified source` fails on `decisions skip` returning `route: continue` despite modified source files since verify or missing applicable verification evidence

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [x] **TASK 2:** Add `bkit decisions route` and split `pendingTakeoverGroup` vs `hasOpenTakeover` routing across `DECISION_ROUTES` and `bkit status resume`
  - **READ:** `docs/architecture.md`: CLI verb dispatch and cycle-free module boundaries
  - **READ:** `docs/testing.md`: unit test conventions for `decisions.test.ts`, `step-table.test.ts`, and `status.test.ts`
  - **UPDATE:** `DECISION_ROUTES` in `.bkit/core/engine/commands/workflow/step-table.ts`: add `summary: "build-summary"`, export `resolveDecisionTarget` and `nextChallengeState` (advancing `challengeRound` / `challengeDone` only when `from === "challenge" && route === "fix"`), and update `resumePoint` to route `holistic` and holistic `continue` rows to `build-plan-tasks` (Step 7) when `openTakeover` is `true` while keeping `pendingTakeovers` strictly for unrecorded red tests
  - **UPDATE:** `pointLimit` in `.bkit/core/engine/commands/workflow/counters.ts`: export `grantLoopAllowance` sharing `counters grant`'s `ALLOWANCE_ROW` logic for `verify`, `holistic`, and `tests` (returning `below-limit` when `value === 0 < limit.max`)
  - **UPDATE:** `tasksCommand` in `.bkit/core/engine/commands/workflow/tasks.ts`: delegate `pendingTakeoverGroups` (used by `addTakeoverTasks`), `pendingTakeovers` (`tasks takeover --pending`), and `tick --decision` to `pendingTakeoverGroups`, `pendingTakeoverGroup`, and `tickDecisionTasks` in `./open-decision.js`
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: pass `openTakeover` from `hasOpenTakeover` into `resumePoint` in `status resume` and emit `step: "build-plan-tasks"`, `number: 7`, `title: "Plan Execute"` when `gateRerun` is `true`, `rerunFrom` is `"holistic"`, and `openTakeover` is `true`
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: add verb `route` (`--file`, `--rerun`, `--root`) importing `tickDecisionTasks` from `./open-decision.js` (never `tasks.ts`), evaluating `gateRerunAtCounts` on settled `retry` pauses, checking active-round unticked `**Round:**` challenge tasks, applying `grantLoopAllowance` and single-pass `tickDecisionTasks`, checking live `sourceChangedSinceVerify`, and resolving `DECISION_ROUTES` with both `pendingTakeover` and `openTakeover`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the five planned tests covering all `DECISION_ROUTES` + exit-6 refusals, idempotent grants + active-round challenge state, header-vs-diff override, settled gate-only vs mixed `retry`, and `hasOpenTakeover` Step 7 routing (including after `build-tests-red`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.test.ts`: add the planned test covering `summary`, `openTakeover` vs `pendingTakeovers` in `resolveDecisionTarget`, and `resumePoint`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add the two planned tests covering `status resume` `hasOpenTakeover` Step 7 routing on `gateRerun` = `true`, `rerunFrom` = `holistic` and on recorded `continue` / `holistic` rows
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `bkit decisions route` handles every route in `DECISION_ROUTES` (`fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, `continue`) plus `--rerun`, evaluates pre-answer `gateRerunAtCounts` on settled `retry` pauses, grants used-up allowances idempotently, ticks accepted `verify` and `holistic` tasks once without importing `tasks.ts`, updates `challengeRound` and `challengeDone` only on challenge `fix`, routes `holistic`, holistic `continue`, and holistic gate re-run to Step 7 (`build-plan-tasks`, sub-step 1) whenever a takeover task is unticked (even after `build-tests-red`), `pnpm build && node dist/cli.js help` exits 0 without ESM cycle errors, and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/conventions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once` fails on `decisions route` being missing, failing to refuse `OPEN` or invalid pauses with exit 6 and zero writes, or failing to emit `route`, `step`, `number`, `subStep`, and single-pass `ticked` tasks across `fix`, `verify`, `holistic`, `tests`, `summary`, `retry`, and `continue`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone` fails on `decisions route` not writing `allowance-granted` once (`granted: false` and `ticked: []` on repeat) or miscomputing active-round `challengeRound` / `challengeDone`
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route overrides a header claiming no source change when git diff shows a source change since verify` fails on `decisions route` emitting `continue` instead of `verify` or `holistic` when source changed since verify
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses` fails on `decisions route` misrouting a settled gate-only `verify` (`pendingTakeovers: true` when unrecorded) or `holistic` `Try again` pause to Step 9 or Step 10 sub-step 9 instead of Step 8 sub-step 8 or Step 10 sub-step 5, or routing a mixed pause to the gate
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red` fails on `decisions route` emitting Step 11, Step 10 sub-step 1, or Step 10 sub-step 5 instead of Step 7 (`build-plan-tasks`, `subStep: 1`) when an unticked takeover task already has `build-tests-red` recorded
    - `.bkit/core/engine/commands/workflow/step-table.test.ts` `DECISION_ROUTES and resolveDecisionTarget resolve summary and route holistic, holistic continue, and holistic resume to build-plan-tasks when openTakeover is true` fails on `DECISION_ROUTES` lacking `summary` or failing to separate `openTakeover` Step 7 routing from `pendingTakeovers`
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red` fails on `status resume` emitting Step 10 instead of `step: build-plan-tasks` and `number: 7` when a takeover task is unticked
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked` fails on `status resume` emitting `build-challenge` (Step 11) or `build-plan-verify-holistic` (Step 10) instead of `build-plan-tasks` (Step 7) while a takeover task is unticked

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [x] **TASK 3:** Recover missing verification evidence before stale open-pause questions and own its real CLI verification
  - **READ:** `docs/architecture.md`: CLI routing and cycle-free module boundaries
  - **READ:** `docs/security.md`: validate recovery inputs without inventing owner answers
  - **READ:** `docs/data-schema.md`: existing counts and verification rows provide recovery provenance without a new event shape
  - **READ:** `docs/testing.md`: local CLI boundaries require real temporary Git and filesystem state
  - **UPDATE:** `.bkit/core/engine/commands/workflow/step-table.ts`: make the new `resolveDecisionTarget` introduced in Task 2 accept missing-verification state and route to full group/whole-build verification before gate-only or continue shortcuts, after explicit fixes and open takeover work
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: apply missing-commit recovery in its existing `resume` verb to open pauses and recorded settled decision rows, preserving the affected group and takeover-first routing
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: return full applicable verification before grant/tick side effects when its last applicable verification commit is absent or unresolvable
  - **UPDATE:** `openDecision` in `.bkit/core/engine/commands/workflow/open-decision.ts`: retain old unanswered pause files and answer rows unchanged, while a newer applicable full-verification result supersedes their stale finding snapshot for active routing. Scope replacement to the same run and affected group, or holistic scope; another group's result does not supersede the pause
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: preserve the recovery pause file and existing answers, and reserve the next unused current-run decision number if the fresh verification opens a new pause. A settled missing-evidence route reports `verify` or `holistic` for the full target before any `steps finish` call, rather than returning a `continue` that `continueCheck` correctly refuses
  - **UPDATE:** `countersCommand` in `.bkit/core/engine/commands/workflow/counters.ts`: for the recovery path only, make the existing `counters derive --workflow=build --step=build-decision --position=next` respect the preserved prior decision file's number, so a new decision cannot overwrite the unanswered recovery pause. The recovery CLI test asserts distinct current-run files and unchanged old bytes; other counter semantics remain unchanged
  - **UPDATE:** `statusCommand` in `.bkit/core/engine/commands/workflow/status.ts`: emit the additive `verificationRecovery` signal and its target before ordinary open-pause routing, with the preserved pause file, verification scope and group. Re-derive it after interruption from existing status rows and Git evidence; no synthetic answer or recovery-only allowance is written
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the missing-evidence route test
  - **UPDATE:** `.bkit/core/engine/commands/workflow/status.test.ts`: add the missing-evidence resume test, including open mixed pauses with unanswered gap items
  - **UPDATE:** `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts`: add the real-CLI missing-verification recovery test with real temporary Git commits, source files, decision files, status rows and task blocks. Drive the returned group or whole-build verification target through the existing CLI fixture and full verification sequence, then assert the fresh recorded passing/failing result controls continuation; stale false headers and old verdicts must not do so. Use a local verification fixture and real gate subprocess with an on-disk scope/group entry marker to prove execution before its result is recorded; directly seeding a fresh passing row is insufficient. Cover an unanswered mixed pause without invoking gate-only `--rerun` or answering it, fresh passing and failing outcomes, restart after the fresh result, no premature tick/grant, group identity, takeover-first execution and unchanged old questions/answers
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** Missing or unresolvable applicable verification commits route to full group/whole-build verification with the affected group preserved, no grants or ticks, and unfinished fixes/takeovers honored; saved headers and counts cannot enable gate-only or continue shortcuts. The real-CLI integration test proves both missing group and whole-build verification are repeated, fresh passing results may continue, and fresh failing results take the normal fix/failure path despite saved false headers. An open mixed pause reaches full verification without `decisions route --rerun`, `decisions apply --by=rerun` or an owner answer, and its unanswered items remain recorded without acceptance. Recovery uses a fresh applicable result to select the next question or route after a restart. `pnpm bkit:test:file .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route restarts full applicable verification without grants or ticks when its commit is missing` fails on absent or unresolvable group/whole-build verification commits following continue or gate-only shortcuts because a saved header or counts row says false
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` fails on open or recorded settled pauses skipping group or whole-build verification, losing the affected group, bypassing unfinished fix/takeover code, or an open mixed pause lacking a recovery signal before its unanswered questions
    - `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` `real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer` fails on the real temporary checkout asking stale mixed-pause questions before full verification, changing old answers, lacking the real verification entry marker and fresh result, continuing or ticking a task without that result, or continuing after the fresh result fails, including after restart

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [x] **TASK 4:** Wire `summary.ts` to `settledPause` and `gateRerunAtCounts`, and extend `bkit decisions counts --loop` to compose `/bkit-debug`'s `fix` and `soak` loop questions without strategy labels
  - **READ:** `docs/architecture.md`: shared workflow loop and summary helpers
  - **READ:** `docs/testing.md`: unit test conventions for `summary.test.ts`, `decisions.test.ts`, `loops.test.ts`, and `counters.test.ts`
  - **UPDATE:** `PAUSE_RULES` in `.bkit/core/engine/commands/workflow/summary.ts`: replace the inline item/title/header loop in `buildSummary` (`:550-576`) with `settledPause(read, rel)` and reuse `gateRerunAtCounts` (`:416-430`) from `open-decision.ts`, preserving `taskVerified` checks on `Fix now` pauses
  - **UPDATE:** `LOOPS` in `.bkit/core/engine/commands/workflow/loops.ts`: add `workflow: "build" | "debug"` to `FixLoop` and register `fix` (`debug-run-tests` / `debug-failure-remediate`) and `soak` (`debug-run-tests` / `debug-failure-soak`) keeping `fixTestStep` and `gatedCheckStep` scoped to Build loops
  - **UPDATE:** `decisionsCommand` in `.bkit/core/engine/commands/workflow/decisions.ts`: allow file-less `--loop=fix|soak` calls on `decisions counts` (`--file`, positive integer `--attempt` and `--max`, no `--decision`), using strict `attempt > max` limit detection, `options: ["Stop", "Try again"]` (`B) Try again — one more attempt runs`), `Default if unanswered: the run waits for you`, and strategy-free `show` lines (`## Progress` without `Strategy:`)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: extend the planned Debug loop composition test to reject empty, zero, negative and non-integer `--attempt` / `--max` with exit 2 and unchanged status bytes
  - **UPDATE:** `.bkit/core/engine/commands/workflow/summary.test.ts`: add the planned test and update legacy all-`Accept` pause fixtures (`:1097-1191` and `:2323-2369`) to carry `Source changed: false` and `Q1` loop layout
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the two planned tests covering Debug `fix` and `soak` loop composition (`attempt === max` boundary included) and strategy-free `show` output
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `summary.ts` delegates pause settlement to `settledPause` (refusing all-`Accept` pauses missing `Source changed`, carrying `Gate: FAIL`, or holding `workflow: "ship"` `rejected` items while preserving verified `Fix now` settlement), `bkit decisions counts --loop=fix` and `--loop=soak` run without `--decision`, write no `decision-counts` row, return `askNow: false` when `attempt <= max` and `trend` is not `stuck` or `worse`, and emit strategy-free `show` lines with `["Stop", "Try again"]` (`B) Try again — one more attempt runs` and `Default if unanswered: the run waits for you`), and `pnpm bkit:test:file .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/loops.test.ts .bkit/core/engine/commands/workflow/counters.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/summary.test.ts` `buildSummary delegates pause resolution to settledPause and refuses all-Accept pauses missing Source changed, carrying Gate FAIL, or holding rejected items` fails on `buildSummary` still resolving `FAIL` rows for an all-`Accept` pause missing `Source changed` or carrying `Gate: FAIL` or `workflow: ship` `rejected` items
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse` fails on `decisions counts` rejecting `--loop=fix` or `--loop=soak` without `--decision`, returning `askNow: true` at `attempt === max` on closing progress, emitting `Strategy:` in `show`, or accepting empty, zero, negative or non-integer attempt/max values instead of exit 2 without status writes
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max` fails on `--loop=soak` omitting starting-soak wording on attempt 1 or misapplying used-up-limit wording when `attempt <= max`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [x] **TASK 5:** Replace prose Decision Pause routing and duplicate ticks in `bkit-build.md`, switch `bkit-debug.md` Loop Question to `bkit decisions counts --loop`, update `.bkit/core/.bkit/workflows.md`, sync `.bkit/instructions.md`, stage the intended workflow text and run `pnpm bkit:text:ceiling lower`, regenerate catalogs, graphs, compiled output and all host mirrors, and verify a fresh scratch consumer — gaps carried by task 6
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs, § Prompts and Workflows, § Output Formatting, § Workflows Only
  - **READ:** `docs/testing.md`: workflow-shape and text-ceiling test conventions
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: make Decision Pause and Resume honor full applicable verification from sub-step 1 when its commit is missing, preserve group identity, and route from the fresh result instead of the saved header/counts/verdict; apply `VERIFY_VERDICT` / `HOLISTIC_VERDICT` = `PASS` holds only to existing valid-commit gate-only shortcuts; remove `SOURCE_CHANGED` and `RERUN_FROM` holds (`:59-60, :220, :860, :951, :1025, :1061`) and `--source-changed` (`:209`), update **Resume** → **Gate rerun** (`:74-82`, keeping ``"with no `counters grant`"`` in `:74` or updating `workflow-shape.test.ts:485-495`) to call `decisions route --rerun`, replace Decision Pause steps 6-7's prose routing, `decisions skip`, `counters grant`, duplicate `tasks tick`, and route table (`:310-385`) with `bkit decisions route --file=...` + `steps finish --step=build-decision`, set `VERIFY_VERDICT` = `PASS` on Step 8 sub-step 8 jumps and `HOLISTIC_VERDICT` = `PASS` on Step 10 sub-step 5 jumps, renumber steps 8-9 to 7-8 (updating internal step refs at `:250` `→ step 8` → `step 7` and `:395` `go on to step 9` → `step 8`), and update `### 🔒 Gate — Decision Pause`
  - **UPDATE:** `.bkit/core/workflows/bkit-debug.md`: remove unused `LOOP_FIX` assignments (`:458, :471-472`, keeping `LOOP_LIMIT = true`), replace **Loop Question** steps 2-3's `counters progress` + inline `**Q1 — Fix|Soak:**` prose with `bkit decisions counts --loop={LOOP_POINT} --file="{STATUS}" --attempt={LOOP_ATTEMPT} --max={LOOP_MAX}` (keeping `:164-165` `workflow-record-wait` verbatim), and update `### 🔒 Gate — Loop Question`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update `§ Cross-step invariants` (`:265` `**Re-runs follow answers**`), `§ Status` (`:321`), `§ Decision Pause` (`:1007, :1009, :1019-1021`), and `§ /bkit-debug` (`:1093, :1893`) to remove the duplicated Decision Pause route list and `--source-changed` notes, document `bkit decisions route`, `DECISION_ROUTES`, and `hasOpenTakeover` Step 7 routing, and reference `bkit decisions counts --loop` for Debug Loop Question
  - **UPDATE:** `.bkit/instructions.md`: demote `workflow-limit-question-stop` from `## Clauses` into `bkit-ship.md`'s `## Local Instructions` (since removing `bkit-debug.md:141-165` drops it below `SHARED_MIN.workflow = 2` to 1 carrier), update `## Local Instructions` for `bkit-build.md` and `bkit-debug.md`, and run `pnpm instructions:sync` (syncing `### cross-step-invariants` from `.bkit/core/.bkit/workflows.md:265`)
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: stage the intended workflow sources, run `pnpm bkit:text:ceiling lower`, and include the generated record with those sources in the same commit. Only the owner may raise a ceiling
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the four planned tests and update affected existing blocks (`:485-495` if `:74` changes, the existing `the Resume rule reads gateRerun and rerunFrom from status resume` assertions (formerly `:666-675`), `:550-614`, `:963-991`, `:1288-1289`, `:2810-2841`, `:2975-3076`, `:3079-3092` checking Debug's rendered `decisions counts --loop=fix|soak` options against `allowed`, and `:3240-3261` / `:3253-3260`)
  - **UPDATE:** `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: update `:804-819` (`/counters grant\b.*HOLISTIC_ATTEMPT/`) to match `decisions route` / `grantLoopAllowance`
  - **UPDATE:** `.bkit/core/engine/audits/workflows/question-option-format.test.ts`: update `:710-737` to verify rendered `decisions counts --loop=fix|soak` output, preserving option-format coverage
  - **UPDATE:** `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: update `:440-446` from `counters progress` to `bkit-debug.md`'s `decisions counts --loop=...` line
  - **READ:** `docs/architecture.md`: `dist/` and host-mirror regeneration rules
  - **READ:** `docs/testing.md`: temporary consumer isolation and real built-CLI filesystem verification
  - **READ:** `docs/technology.md`: build, formatting, prose-lint, and table-check conventions
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files and § Docs
  - **READ:** `substituteWorkflow` in `.bkit/core/engine/render/trackers.test.ts`: `none`-tracker workflow snapshot verification
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: sync `decisions` verb table via `pnpm cli:sync`
  - **UPDATE:** `docs/testing.md`: update test-inventory rows for `decisions.test.ts`, `open-decision.test.ts`, `steps.test.ts`, `loops.test.ts`, `step-table.test.ts`, `status.test.ts`, `summary.test.ts`, `workflow-shape.test.ts`, `counter-prose-audit.test.ts`, `question-option-format.test.ts`, `debug-ci-evidence.integration.test.ts`, and `planned-test-lock.integration.test.ts`
  - **UPDATE:** `.bkit/instructions.md`: sync catalog copies via `pnpm instructions:sync` after `.bkit/core/.bkit/cli.md` updates
  - **UPDATE:** `docs/capabilities.md`: refresh symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `DETAILS.md`: refresh embedded capability diagram symbol counts from the working tree via `bash scripts/graphify/bkit-graphify.sh register`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: consume `status resume.verificationRecovery` before Resume's Open decision branches and before Decision Pause applies or asks for answers; jump to the returned unfinished-code or full-verification target without finishing or answering the old open pause, then use the fresh result. Keep `--rerun` / `apply --by=rerun` confined to the existing gate-only path
  - **READ:** `dist/cli.js`: after building, run its installer with all five host flags, including `--opencode=openrouter`, in a fresh temporary Git consumer with a local manifest, inspect each host's rendered Build/Debug workflow and the new CLI help, and run the same built CLI's `check` there. Record command output, footprint inspection and zero drift in the Build verification artifact; this required verification is distinct from advisory owner acceptance
  - **DEPENDS ON:** 2, 3, 4
  - **DONE WHEN:** Missing verification evidence triggers full applicable group/whole-build verification and fresh-result routing in Decision Pause and Resume without synthetic `PASS`; `bkit-build.md` Decision Pause calls `bkit decisions route`, sets `VERIFY_VERDICT` / `HOLISTIC_VERDICT` on gate re-run jumps, and contains no `--source-changed`, no `decisions skip`, no `tasks tick`, no prose route table, and fewer condition lines than both 72 (`dev`) and 76 (`138a8e9e1`), `bkit-debug.md` Loop Question calls `bkit decisions counts --loop={LOOP_POINT}` with `LOOP_FIX` removed and `:164-165` preserved, `.bkit/core/.bkit/workflows.md` holds no prose route table, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` and `pnpm bkit:text:ceiling check` exit 0, and `pnpm bkit:test:file .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts .bkit/core/engine/tools/instructions.test.ts .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/tools/instructions-sources.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` passes; `pnpm cli:sync`, `pnpm instructions:sync`, `pnpm build`, `node dist/cli.js help`, `pnpm vitest run .bkit/core/engine/render/trackers.test.ts -u`, `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, `pnpm bkit:graph:check`, `pnpm bkit:text:ceiling check`, `node dist/cli.js upgrade`, `node dist/cli.js check` (zero drift), `pnpm bkit:test:file .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/tools/cli-doc.test.ts .bkit/core/engine/tools/instructions-sources.test.ts`, and `pnpm bkit:gate:static` all pass; the built CLI installs successfully into a fresh scratch Git consumer with all five host flags, including `--opencode=openrouter`, each host's rendered Build/Debug workflow is inspected, CLI help matches the documented contract, consumer check reports zero drift, and that command/footprint evidence is recorded in the Build verification artifact
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed` fails on `bkit-build.md` Decision Pause still calling `decisions skip` or `tasks tick`, passing `--source-changed`, or omitting `VERIFY_VERDICT` / `HOLISTIC_VERDICT` holds on gate re-run jumps
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table` fails on `bkit-build.md` Decision Pause condition lines not being below 72 or prose route tables remaining in `bkit-build.md` or `.bkit/core/.bkit/workflows.md`
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options` fails on `bkit-debug.md` Loop Question still building `**Q1 —` in prose from `counters progress` or keeping `LOOP_FIX` instead of calling `decisions counts --loop`

    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build resumes missing verification commits through full verification and fresh verdicts` fails on Decision Pause or Resume using a saved false header or synthesized PASS to skip full group or whole-build verification when its commit is missing, consuming recovery after open mixed-pause questions, or invoking gate-only rerun/answer application on that recovery path

<!-- bkit:task 5 end -->

<!-- bkit:group 1 end -->

<!-- bkit:group 2 start -->

### TASK GROUP 2: Close the group 1 verification gaps

<!-- bkit:task 6 start -->

- [x] **TASK 6:** Remove the stray blank line in `bkit-build.md`, make the Limits text name `decisions route` as the Build allowance grant, refresh the capability graph, and run and record the fresh scratch-consumer install and `pnpm bkit:gate:static`
  - **READ:** `docs/plans/202612/logs/1001-build-engine-routes/build-decision-1-1.md`: the three verify gaps this task fixes
  - **READ:** `docs/plans/202612/logs/1001-build-engine-routes/build-plan-verify-1-2.md`: § Identified Gaps Log
  - **READ:** `.bkit/authoring.md`: § All Agent-Read Files, § Docs, § Prompts and Workflows
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: delete the blank line at `:350` between Decision Pause step 6's last route bullet and step 7, so the source matches its rendered mirrors, the `bkit-build.none.txt` snapshot and `.bkit/instructions.md`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: in the header's **Limits** line (`:113`), name `bkit decisions route` as what gives a used-up loop its extra allowance, in place of `bkit counters grant`; Build no longer calls `counters grant`
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: at `:1045` (**A used-up limit asks**) and the `allowance-granted` row at `:303`, say that Build's `decisions route` and Debug's and Ship's `counters grant` write the `allowance-granted` row; keep the Debug and Ship wording that still holds
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the planned Limits-line test
  - **UPDATE:** `.bkit/instructions.md`: re-sync with `pnpm instructions:sync` after the workflow edits, once `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports only the expected change
  - **UPDATE:** `scripts/gate/bkit-text-ceiling.json`: stage the edited workflow sources and run `pnpm bkit:text:ceiling lower` when the words drop; only the owner may raise a ceiling
  - **UPDATE:** `docs/capabilities.md`: `bkit:graph:refresh` reads the STAGED files, so stage the engine sources first, then run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register`, and put the register in the same commit as the sources; confirm with `pnpm bkit:graph:check` after the commit
  - **UPDATE:** `DETAILS.md`: refresh its embedded capability counts with the same staged `register` run, in the same commit
  - **READ:** `dist/cli.js`: after `pnpm build`, wait for a 1-minute load under 8, run its installer with all five host flags, including `--opencode=openrouter`, in a fresh temporary Git consumer with a local manifest, inspect each host's rendered Build and Debug workflow and `decisions route --help` / `decisions counts --help`, and run the same built CLI's `check` there; record the command output, the footprint inspection and the zero-drift result in `docs/plans/202612/logs/1001-build-engine-routes/build-plan-tasks-2-log.md`
  - **DEPENDS ON:** 5
  - **DONE WHEN:** `bkit-build.md` has no blank line at the former `:350`, its **Limits** line names `bkit decisions route` and not `bkit counters grant`, `.bkit/core/.bkit/workflows.md` names `decisions route` for Build's `allowance-granted` row, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`, `pnpm bkit:text:ceiling check`, `node dist/cli.js upgrade` then `node dist/cli.js check` (zero drift), `pnpm bkit:graph:check` (after the commit) and, at a 1-minute load under 8, `pnpm bkit:gate:static` all exit 0, `pnpm bkit:test:file .bkit/core/engine/tools/instructions-coverage.test.ts .bkit/core/engine/render/trackers.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes, and the build log records the fresh scratch-consumer install with all five host flags, the inspection of each host's rendered Build and Debug workflow and CLI help, and the consumer `check` with zero drift
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` fails on the stray blank line in `bkit-build.md` shifting the `commit-only-your-files` drift line from `bkit-build:484` to `:485`
    - `.bkit/core/engine/render/trackers.test.ts` `bkit-build: the none render matches its baseline byte for byte` fails on the stray blank line in `bkit-build.md` that `bkit-build.none.txt` does not carry
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `bkit-build Limits line names decisions route as the allowance grant` fails on the `bkit-build.md` **Limits** line still naming `bkit counters grant` as what gives a used-up loop its extra allowance

<!-- bkit:task 6 end -->

<!-- bkit:group 2 end -->

<!-- bkit:group 3 start -->

### TASK GROUP 3: Planned tests the build took over

<!-- bkit:task 7 start -->

- [x] **TASK 7:** Take over `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` from TASK 3
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` fails until TASK 6's code exists: build-plan-tasks in group 2 changed the recorded planned test from TASK 3 at blob a31321252e2323a40a938c6e212d575321e0d728

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [x] **TASK 8:** Take over `has no coverage findings` from TASK 6
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` fails until TASK 6's code exists: build-plan-tasks in group 2 changed the recorded planned test from TASK 6 at blob 146b5469fa19aebcf14a75f21e7c84efe76fad8a

<!-- bkit:task 8 end -->

<!-- bkit:group 3 end -->

<!-- bkit:group 4 start -->

### TASK GROUP 4: Challenge round 1 findings

<!-- bkit:task 9 start -->

- [x] **TASK 9:** After a missing-verification recovery, every later Decision Pause in the run fails at step 6: `counters derive --step=build-decision --position=next` skips past the superseded unfinished pause (writes `build-decision-{RUN}-2.md`), but `steps finish --attempt-of=build-decision:next` still derives `count + 1` = 1, so `<attempt>` resolves to the old superseded file — `route=continue` is refused by `continueCheck` reading the stale OPEN pause, any other route exits `EXIT_LATER_ATTEMPT` because `-2.md` is a later attempt; `decisions route` has already ticked the plan, the pause is never recorded, and every resume reopens it and fails the same way
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1165` · **Round:** 1
  - **DONE WHEN:** `derivedCounter` (`steps.ts`) applies the same `supersededDecisionNumber(...) + 1` floor that `counters derive` applies (`counters.ts:691-705`) for `build-decision:next` in a build run, so `steps finish --attempt-of=build-decision:next` and Decision Pause step 1 always name the same decision number and the new pause file is the row's `artifacts[0]`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause` fails on a status log holding an OPEN `build-decision-1-1.md` (counts row, `Verify attempt: 1`) followed by a later DONE `build-plan-verify` row of the same group with `attempt: 2`, plus a settled `build-decision-1-2.md`: `counters derive` prints `value: 2` while `steps finish --attempt-of=build-decision:next --artifact=".../build-decision-1-<attempt>.md" --field=route=verify --commit=none` resolves attempt 1 and exits non-zero naming `build-decision-1-2.md` as a later attempt, instead of exit 0 with `attempt: 2` and `artifacts[0]` = `build-decision-1-2.md`

<!-- bkit:task 9 end -->
<!-- bkit:task 10 start -->

- [x] **TASK 10:** A consumer gate that writes a non-ignored file during verification (a `junit.xml` / JSON test report, a new snapshot) makes every accepted verify or holistic pause read `sourceChanged: true` forever: the verify step's own `steps finish` commit stages the whole tree after `parentSha` was taken, and `sourceChangedSinceVerify` diffs `parentSha` against the working tree and lists every untracked non-ignored file regardless of age, so `continue` is refused, the pause routes `verify`, `decisions route` grants one more round each time, and a headless run that re-writes the report each gate run re-verifies without end
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:668` · **Round:** 1
  - **DONE WHEN:** `sourceChangedSinceVerify` measures "since the verification" from the verify step's own commit (the commit that recorded the applicable verify row, not its `parentSha`) to `HEAD`, and counts only committed files that the `branches scan-diff --code` classification treats as code; untracked and uncommitted working-tree files never count. A missing or unresolvable verify-step commit still reads unknown. `decisions counts`, `decisions skip`, `decisions route` and `continueCheck` all read the result through this one function
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha` fails on a checkout where commit A is the verify row's `parentSha` and commit B (the step's whole-tree commit) adds `reports/junit.xml` beside the log folder, with a clean working tree: `sourceChangedSinceVerify` returns `true` instead of `false`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit` fails on the same checkout with an untracked `src/new.ts` and an uncommitted edit to a tracked code file returning `true` instead of `false`, and, after a commit C that changes a code file, returning `false` instead of `true`

<!-- bkit:task 10 end -->
<!-- bkit:task 11 start -->

- [x] **TASK 11:** A settled verify pause whose `From` header is missing or mistyped (`From: Verify`) routes `tests` and sends the run to Step 12, skipping the remaining task groups, the holistic verify and the build challenge, because `decisions route` reads `header.From ?? ""` and falls through to `route = "tests"`; a `From: verify` pause without a numeric `Group` likewise routes on (recovery with no group) instead of being refused, and `continueCheck` judges such a file against the holistic verification row — the plan requires exit 2 (`EXIT.USAGE`) for a missing `From` or a missing `Group` on `From: verify`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1208` · **Round:** 1
  - **DONE WHEN:** `decisions route` (both the settled path and `--rerun`) exits 2 with nothing written when `From` is absent or not one of `verify|holistic|challenge|tests|summary`, or when a `From: verify` file has no numeric `Group`, and `continueCheck` (`steps.ts:1384`) refuses `route=continue` for a `From: verify` file without a numeric `Group` instead of reading the holistic row
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write` fails on the all-Accept fixture pause with its `From: verify` line removed, or changed to `From: Verify`, exiting 0 with `route: "tests"`, `step: "build-run-tests"`, `number: 12`, and on the same pause with its `Group: 1` line removed exiting 0, instead of exit 2 with unchanged status, plan and decision bytes

<!-- bkit:task 11 end -->
<!-- bkit:task 12 start -->

- [x] **TASK 12:** Take over the seven `decisions.test.ts` planned tests from TASKS 1 and 2 that the owner's Q1=B direction (a) (`build-decision-1-3.md`) contradicts
  - **DEPENDS ON:** 10
  - **DONE WHEN:** Each test below passes against TASK 10's code. Each setup commits the verify row the way the verify step's `steps finish` does (kind i). Where a test asserted that an uncommitted edit or an untracked file counts as a source change, it now asserts that such a change does not count and that the same change, once committed after the verify step's commit, does count (kind ii). Every other assertion is kept as written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed` fails on the commit-only source rule: its uncommitted verify row reads unknown, and it counts an uncommitted `src/a.ts` edit as a source change (kinds i and ii)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions skip refuses continue when a decision header says no source change while git diff shows modified source` fails on the commit-only source rule: its uncommitted verify row reads unknown, and it counts an uncommitted `src/a.ts` edit as a source change (kinds i and ii)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once` fails on the commit-only source rule: its fixture's uncommitted verify row reads unknown and routes to verification recovery (kind i)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone` fails on the commit-only source rule: its fixture's uncommitted verify row reads unknown and routes to verification recovery (kind i)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route overrides a header claiming no source change when git diff shows a source change since verify` fails on the commit-only source rule: its fixture's uncommitted verify row reads unknown, and it counts an uncommitted edit and an untracked `src/new.ts` as source changes (kinds i and ii)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses` fails on the commit-only source rule: its fixture's uncommitted verify row reads unknown and routes to verification recovery (kind i)
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red` fails on the commit-only source rule: its fixture's uncommitted verify row reads unknown and routes to verification recovery (kind i)

<!-- bkit:task 12 end -->

<!-- bkit:task 13 start -->

- [x] **TASK 13:** Take over the four `open-decision.test.ts`, `steps.test.ts` and `status.test.ts` planned tests from TASKS 1 and 7 that the owner's Q1=B direction (a) (`build-decision-1-3.md`) contradicts
  - **DEPENDS ON:** 10
  - **DONE WHEN:** Each test below passes against TASK 10's code. Each setup commits the verify row the way the verify step's `steps finish` does (kind i). Where a test asserted that an uncommitted edit or an untracked file counts as a source change, it now asserts that such a change does not count and that the same change, once committed after the verify step's commit, does count (kind ii). Every other assertion is kept as written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source` fails on the commit-only source rule: its uncommitted verify row reads unknown, and it expects an uncommitted `src/a.ts` edit and an untracked `src/new.ts` to read `true` (kinds i and ii)
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers` fails on the commit-only source rule: its uncommitted group 2 and holistic verify rows read unknown where it expects `false` (kind i)
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false` fails on the commit-only source rule: its uncommitted verify row reads unknown, and it counts an uncommitted `a.ts` edit as a source change (kinds i and ii)
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` fails on the commit-only source rule: its resolvable-commit case writes the verify row uncommitted, so it reads unknown and raises the recovery signal it expects to be absent (kind i)

<!-- bkit:task 13 end -->

<!-- bkit:group 4 end -->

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

- [ ] **Mandatory fresh-consumer Build verification (Task 5):** run `pnpm build`, resolve the resulting `dist/cli.js` as the built CLI, and invoke its `install --claude --codex --cursor --antigravity --opencode=openrouter` from a fresh temporary Git consumer with a local manifest. Inspect the installed Build and Debug workflows for all five hosts: Decision Pause delegates to `decisions route`, missing-evidence recovery precedes Open decision questions, and Debug delegates to `decisions counts --loop`. Inspect `decisions route --help` and `decisions counts --help`, and run the same built CLI's `check` in the consumer with zero drift. Record actual command output and the inspected on-disk footprint in the Build verification artifact. Existing-checkout upgrade/check and source-CLI tests do not replace this mandatory built-payload check.
- [ ] **Full Local Gate Suite & Post-Commit Graph Check:** `pnpm bkit:gate:static-unit-integration` and `node dist/cli.js check` pass with zero drift, `pnpm bkit:text:ceiling check` and `pnpm bkit:graph:check` exit 0 (if `steps finish --step=build-plan-tasks`'s staged-index `bkit:generate` reverted unstaged `docs/capabilities.md` / `DETAILS.md` symbol counts per `bkit-generate-graph-refresh-reads-index-not-worktree`, re-run `bash scripts/graphify/bkit-graphify.sh build && bash scripts/graphify/bkit-graphify.sh register` during verification/remediation so `HEAD` matches `bkit:graph:check`).
- [ ] **Missing verification evidence (Unit and Integration):** consume the recovery signal before open mixed-pause questions, keep old answers and findings unchanged, prove actual verification entry with the temporary consumer's scope/group marker, and check routing after restart from both fresh passing and fresh failing results. Run the new tests in `open-decision.test.ts`, `decisions.test.ts`, `status.test.ts`, `workflow-shape.test.ts` and `planned-test-lock.integration.test.ts`. Cover absent applicable rows, absent `parentSha`, unresolvable commits, another group's otherwise valid commit, group and whole-build scope, open and settled resumes, stale false headers/counts and prior verdicts. Assert full verification starts at sub-step 1, the affected group is preserved, unfinished fix/takeover code runs first, and recovery alone creates no allowance or tick. Drive the real CLI against temporary Git and JSONL state; assert the fresh passing result permits the normal continuation and the fresh failing result takes the existing fix/failure path. A route-only assertion or saved `Source changed: false` is insufficient.
- [ ] **Decision, Diff & Settlement Unit Tests (`open-decision.test.ts`, `steps.test.ts`, `decisions.test.ts`, `summary.test.ts`, `tasks.test.ts`, `loops.test.ts`, `counters.test.ts`, `conventions.test.ts`):** verify shared `settledPause` / `isPauseSettled`, `gateRerunAtCounts`, refusal of `continue` for unknown applicable verification evidence, git-derived `sourceChanged` overriding headers claiming no source change across `decisions counts`, `decisions skip`, `decisions route`, and `steps finish` (`continueCheck`), single-pass `tickDecisionTasks`, idempotent `grantLoopAllowance`, every `DECISION_ROUTES` route through `bkit decisions route`, CLI startup without ESM cycle errors (`node dist/cli.js help`), and strategy-free Debug `--loop=fix|soak` question composition.
- [ ] **Resume & Route Table Unit Tests (`step-table.test.ts`, `status.test.ts`, `status-holes.test.ts`):** verify `DECISION_ROUTES` completeness (`summary` included), split `hasOpenTakeover` Step 7 routing vs `pendingTakeoverGroup` `§ Pending takeovers` gating on `holistic`, holistic `continue`, and `gateRerun` = `true`, `rerunFrom` = `holistic` (both before and after `build-tests-red`), missing-commit recovery ahead of gate-only/recorded-continue shortcuts, and clean `status-holes.ts` evaluation on `build-decision`.
- [ ] **Workflow, Instruction, Snapshot & Ceiling Invariants (`workflow-shape.test.ts`, `counter-prose-audit.test.ts`, `question-option-format.test.ts`, `instructions.test.ts`, `instructions-coverage.test.ts`, `instructions-sources.test.ts`, `cli-doc.test.ts`, `agent-text-ceiling.test.ts`, `trackers.test.ts`):** verify `DECISION_ROUTES` is the sole copy of the route table, `bkit-build.md` Decision Pause has fewer condition lines than 72 (`dev`) and 76 (`138a8e9e1`) with no second `tasks tick` or `--source-changed`, `bkit-debug.md` Loop Question uses `bkit decisions counts --loop` with `LOOP_FIX` removed and guarded option names, and all synced catalogs and `.none.txt` snapshots match.
- [ ] **Integration Suite (`planned-test-lock.integration.test.ts`, `debug-ci-evidence.integration.test.ts`, `workflows.integration.test.ts`):** verify missing-commit recovery against real temporary Git commits and status/decision files, fresh-verdict routing for group and whole-build verification, takeover-group execution, live git-diff `continueCheck` (`planned-test-lock.integration.test.ts:1483-1503`), Debug loop-question wiring (`debug-ci-evidence.integration.test.ts:440-446`), and workflow summaries pass end to end.
- [ ] **Build Configuration:** `tsconfig.json` and `tsconfig.test.json` keep `*.test.ts` and `*.integration.test.ts` excluded from `dist/`, verified by `pnpm bkit:check:dist`.

### 🔒 Gate 4: Automated Verification Check

- [ ] **Gate 4 — Verified:** every Automated Tests box is checked, with proof (test output, a CLI result or an API response).

### Manual Verification

> [!CAUTION]
> **Owner-run acceptance checks, advisory only.** An unticked box blocks nothing: not the merge, and not plan approval. This is not a Gate 1 human-confirmation section.

- [ ] **Step 2 — Missing-commit recovery:** in a scratch run, keep a saved false source-change answer but omit or invalidate the affected group's verification commit. Resume and confirm full group verification runs before continuation. Repeat for whole-build verification. A new failing verification follows its normal fix/failure route; a new passing verification may continue. An unfinished takeover task runs first, and recovery alone ticks no task or grants an allowance.
- [ ] **Step 3 — CLI smoke on `decisions route` and `decisions counts --loop`:** Run `node dist/cli.js decisions route --help` and `node dist/cli.js decisions counts --help` in the scratch consumer and verify the documented flags and JSON output fields match `.bkit/cli.md`.
