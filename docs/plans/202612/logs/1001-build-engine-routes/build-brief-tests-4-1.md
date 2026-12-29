# Brief: group 4 — Challenge round 1 findings (tests)

Plan: Build: the engine routes the Decision Pause answer Implementation Plan

## Why and what

### Context & Goals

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

### Narrative

When a `/bkit-build` run settles or resumes a Decision Pause, or when `/bkit-debug` reaches its Loop Question, the `bkit decisions` CLI computes source-change state, allowance grants, single-pass task ticks, challenge-round state, loop questions, and the exact next workflow step and sub-step from engine state instead of workflow prose. Answering `"continue"` or resuming a red holistic gate when a takeover group is pending sends the build to Step 7 first so no takeover task is skipped.

### Success Criteria

- Unit tests cover every route in `DECISION_ROUTES` through the new command, and a case where the header says "no source change" but the diff says otherwise (the engine's own reading wins).
- `DECISION_ROUTES` is the only copy of the route table.
- The Decision Pause section has fewer condition lines than at `138a8e9e1` (76).
- The full local gate `pnpm bkit:gate:static-unit-integration` is green.
- `"continue"` after a holistic pause and a gate re-run on resume (`gateRerun` = `true`, `rerunFrom` = `holistic`) both route to Step 7 first when a takeover group is pending, and `/bkit-debug`'s Loop Question composes `Q1` through `bkit decisions counts --loop`.

### Out of Scope

None.

## Where it fits

- Group 1: Route Decision Pause answers and Debug Loop Questions in the engine — done
  - TASK 1: Add cycle-free pause-settlement, takeover, task-tick, and git-diff helpers in `open-decision.ts`, and enforce live git-diff `Source changed` in `steps.ts`, `decisions counts`, and `decisions skip` — done
  - TASK 2: Add `bkit decisions route` and split `pendingTakeoverGroup` vs `hasOpenTakeover` routing across `DECISION_ROUTES` and `bkit status resume` — done
  - TASK 3: Recover missing verification evidence before stale open-pause questions and own its real CLI verification — done
  - TASK 4: Wire `summary.ts` to `settledPause` and `gateRerunAtCounts`, and extend `bkit decisions counts --loop` to compose `/bkit-debug`'s `fix` and `soak` loop questions without strategy labels — done
  - TASK 5: Replace prose Decision Pause routing and duplicate ticks in `bkit-build.md`, switch `bkit-debug.md` Loop Question to `bkit decisions counts --loop`, update `.bkit/core/.bkit/workflows.md`, sync `.bkit/instructions.md`, stage the intended workflow text and run `pnpm bkit:text:ceiling lower`, regenerate catalogs, graphs, compiled output and all host mirrors, and verify a fresh scratch consumer — gaps carried by task 6 — done
- Group 2: Close the group 1 verification gaps — done
  - TASK 6: Remove the stray blank line in `bkit-build.md`, make the Limits text name `decisions route` as the Build allowance grant, refresh the capability graph, and run and record the fresh scratch-consumer install and `pnpm bkit:gate:static` — done
- Group 3: Planned tests the build took over — done
  - TASK 7: Take over `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` from TASK 3 — done
  - TASK 8: Take over `has no coverage findings` from TASK 6 — done
- Group 4: Challenge round 1 findings — this group
  - TASK 9: After a missing-verification recovery, every later Decision Pause in the run fails at step 6: `counters derive --step=build-decision --position=next` skips past the superseded unfinished pause (writes `build-decision-{RUN}-2.md`), but `steps finish --attempt-of=build-decision:next` still derives `count + 1` = 1, so `<attempt>` resolves to the old superseded file — `route=continue` is refused by `continueCheck` reading the stale OPEN pause, any other route exits `EXIT_LATER_ATTEMPT` because `-2.md` is a later attempt; `decisions route` has already ticked the plan, the pause is never recorded, and every resume reopens it and fails the same way — open
  - TASK 10: A consumer gate that writes a non-ignored file during verification (a `junit.xml` / JSON test report, a new snapshot) makes every accepted verify or holistic pause read `sourceChanged: true` forever: the verify step's own `steps finish` commit stages the whole tree after `parentSha` was taken, and `sourceChangedSinceVerify` diffs `parentSha` against the working tree and lists every untracked non-ignored file regardless of age, so `continue` is refused, the pause routes `verify`, `decisions route` grants one more round each time, and a headless run that re-writes the report each gate run re-verifies without end — open
  - TASK 11: A settled verify pause whose `From` header is missing or mistyped (`From: Verify`) routes `tests` and sends the run to Step 12, skipping the remaining task groups, the holistic verify and the build challenge, because `decisions route` reads `header.From ?? ""` and falls through to `route = "tests"`; a `From: verify` pause without a numeric `Group` likewise routes on (recovery with no group) instead of being refused, and `continueCheck` judges such a file against the holistic verification row — the plan requires exit 2 (`EXIT.USAGE`) for a missing `From` or a missing `Group` on `From: verify` — open

## The work

<!-- bkit:task 9 start -->

- [ ] **TASK 9:** After a missing-verification recovery, every later Decision Pause in the run fails at step 6: `counters derive --step=build-decision --position=next` skips past the superseded unfinished pause (writes `build-decision-{RUN}-2.md`), but `steps finish --attempt-of=build-decision:next` still derives `count + 1` = 1, so `<attempt>` resolves to the old superseded file — `route=continue` is refused by `continueCheck` reading the stale OPEN pause, any other route exits `EXIT_LATER_ATTEMPT` because `-2.md` is a later attempt; `decisions route` has already ticked the plan, the pause is never recorded, and every resume reopens it and fails the same way
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/steps.ts:1165` · **Round:** 1
  - **DONE WHEN:** `derivedCounter` (`steps.ts`) applies the same `supersededDecisionNumber(...) + 1` floor that `counters derive` applies (`counters.ts:691-705`) for `build-decision:next` in a build run, so `steps finish --attempt-of=build-decision:next` and Decision Pause step 1 always name the same decision number and the new pause file is the row's `artifacts[0]`
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause` fails on a status log holding an OPEN `build-decision-1-1.md` (counts row, `Verify attempt: 1`) followed by a later DONE `build-plan-verify` row of the same group with `attempt: 2`, plus a settled `build-decision-1-2.md`: `counters derive` prints `value: 2` while `steps finish --attempt-of=build-decision:next --artifact=".../build-decision-1-<attempt>.md" --field=route=verify --commit=none` resolves attempt 1 and exits non-zero naming `build-decision-1-2.md` as a later attempt, instead of exit 0 with `attempt: 2` and `artifacts[0]` = `build-decision-1-2.md`

<!-- bkit:task 9 end -->

<!-- bkit:task 10 start -->

- [ ] **TASK 10:** A consumer gate that writes a non-ignored file during verification (a `junit.xml` / JSON test report, a new snapshot) makes every accepted verify or holistic pause read `sourceChanged: true` forever: the verify step's own `steps finish` commit stages the whole tree after `parentSha` was taken, and `sourceChangedSinceVerify` diffs `parentSha` against the working tree and lists every untracked non-ignored file regardless of age, so `continue` is refused, the pause routes `verify`, `decisions route` grants one more round each time, and a headless run that re-writes the report each gate run re-verifies without end
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `.bkit/core/engine/commands/workflow/open-decision.ts:668` · **Round:** 1
  - **DONE WHEN:** `sourceChangedSinceVerify` measures "since the verification" from the verify step's own commit (the commit that recorded the applicable verify row, not its `parentSha`) to `HEAD`, and counts only committed files that the `branches scan-diff --code` classification treats as code; untracked and uncommitted working-tree files never count. A missing or unresolvable verify-step commit still reads unknown. `decisions counts`, `decisions skip`, `decisions route` and `continueCheck` all read the result through this one function
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha` fails on a checkout where commit A is the verify row's `parentSha` and commit B (the step's whole-tree commit) adds `reports/junit.xml` beside the log folder, with a clean working tree: `sourceChangedSinceVerify` returns `true` instead of `false`
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit` fails on the same checkout with an untracked `src/new.ts` and an uncommitted edit to a tracked code file returning `true` instead of `false`, and, after a commit C that changes a code file, returning `false` instead of `true`

<!-- bkit:task 10 end -->

<!-- bkit:task 11 start -->

- [ ] **TASK 11:** A settled verify pause whose `From` header is missing or mistyped (`From: Verify`) routes `tests` and sends the run to Step 12, skipping the remaining task groups, the holistic verify and the build challenge, because `decisions route` reads `header.From ?? ""` and falls through to `route = "tests"`; a `From: verify` pause without a numeric `Group` likewise routes on (recovery with no group) instead of being refused, and `continueCheck` judges such a file against the holistic verification row — the plan requires exit 2 (`EXIT.USAGE`) for a missing `From` or a missing `Group` on `From: verify`
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/decisions.ts:1208` · **Round:** 1
  - **DONE WHEN:** `decisions route` (both the settled path and `--rerun`) exits 2 with nothing written when `From` is absent or not one of `verify|holistic|challenge|tests|summary`, or when a `From: verify` file has no numeric `Group`, and `continueCheck` (`steps.ts:1384`) refuses `route=continue` for a `From: verify` file without a numeric `Group` instead of reading the holistic row
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write` fails on the all-Accept fixture pause with its `From: verify` line removed, or changed to `From: Verify`, exiting 0 with `route: "tests"`, `step: "build-run-tests"`, `number: 12`, and on the same pause with its `Group: 1` line removed exiting 0, instead of exit 2 with unchanged status, plan and decision bytes

<!-- bkit:task 11 end -->

### Derived Test Matrix rows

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
| `bkit decisions route` sends missing or unresolvable group and whole-build verification commits to the corresponding full verification, without grants or ticks, ahead of gate-only or continue shortcuts | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `bkit decisions counts --loop=fix` and `--loop=soak` return `askNow: false` on closing progress (including at `attempt === max`), render `Q1` with `["Stop", "Try again"]` and zero strategy lines when `stuck` or `worse`, and reject empty, zero, negative or non-integer `--attempt` / `--max` with exit 2 and no status writes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions counts --loop=soak` renders starting-soak `Q1` on attempt 1 and used-up-limit `Q1` strictly when `attempt > max` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause | Unit | `.bkit/core/engine/commands/workflow/steps.test.ts` | 9 |
| sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit | Unit | `.bkit/core/engine/commands/workflow/open-decision.test.ts` | 10 |
| decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 11 |
