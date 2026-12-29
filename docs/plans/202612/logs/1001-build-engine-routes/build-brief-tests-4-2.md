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
  - TASK 9: After a missing-verification recovery, every later Decision Pause in the run fails at step 6: `counters derive --step=build-decision --position=next` skips past the superseded unfinished pause (writes `build-decision-{RUN}-2.md`), but `steps finish --attempt-of=build-decision:next` still derives `count + 1` = 1, so `<attempt>` resolves to the old superseded file — `route=continue` is refused by `continueCheck` reading the stale OPEN pause, any other route exits `EXIT_LATER_ATTEMPT` because `-2.md` is a later attempt; `decisions route` has already ticked the plan, the pause is never recorded, and every resume reopens it and fails the same way — done
  - TASK 10: A consumer gate that writes a non-ignored file during verification (a `junit.xml` / JSON test report, a new snapshot) makes every accepted verify or holistic pause read `sourceChanged: true` forever: the verify step's own `steps finish` commit stages the whole tree after `parentSha` was taken, and `sourceChangedSinceVerify` diffs `parentSha` against the working tree and lists every untracked non-ignored file regardless of age, so `continue` is refused, the pause routes `verify`, `decisions route` grants one more round each time, and a headless run that re-writes the report each gate run re-verifies without end — done
  - TASK 11: A settled verify pause whose `From` header is missing or mistyped (`From: Verify`) routes `tests` and sends the run to Step 12, skipping the remaining task groups, the holistic verify and the build challenge, because `decisions route` reads `header.From ?? ""` and falls through to `route = "tests"`; a `From: verify` pause without a numeric `Group` likewise routes on (recovery with no group) instead of being refused, and `continueCheck` judges such a file against the holistic verification row — the plan requires exit 2 (`EXIT.USAGE`) for a missing `From` or a missing `Group` on `From: verify` — done
  - TASK 12: Take over the seven `decisions.test.ts` planned tests from TASKS 1 and 2 that the owner's Q1=B direction (a) (`build-decision-1-3.md`) contradicts — open
  - TASK 13: Take over the four `open-decision.test.ts`, `steps.test.ts` and `status.test.ts` planned tests from TASKS 1 and 7 that the owner's Q1=B direction (a) (`build-decision-1-3.md`) contradicts — open

## The work

<!-- bkit:task 12 start -->

- [ ] **TASK 12:** Take over the seven `decisions.test.ts` planned tests from TASKS 1 and 2 that the owner's Q1=B direction (a) (`build-decision-1-3.md`) contradicts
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

- [ ] **TASK 13:** Take over the four `open-decision.test.ts`, `steps.test.ts` and `status.test.ts` planned tests from TASKS 1 and 7 that the owner's Q1=B direction (a) (`build-decision-1-3.md`) contradicts
  - **DEPENDS ON:** 10
  - **DONE WHEN:** Each test below passes against TASK 10's code. Each setup commits the verify row the way the verify step's `steps finish` does (kind i). Where a test asserted that an uncommitted edit or an untracked file counts as a source change, it now asserts that such a change does not count and that the same change, once committed after the verify step's commit, does count (kind ii). Every other assertion is kept as written.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source` fails on the commit-only source rule: its uncommitted verify row reads unknown, and it expects an uncommitted `src/a.ts` edit and an untracked `src/new.ts` to read `true` (kinds i and ii)
    - `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers` fails on the commit-only source rule: its uncommitted group 2 and holistic verify rows read unknown where it expects `false` (kind i)
    - `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false` fails on the commit-only source rule: its uncommitted verify row reads unknown, and it counts an uncommitted `a.ts` edit as a source change (kinds i and ii)
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` fails on the commit-only source rule: its resolvable-commit case writes the verify row uncommitted, so it reads unknown and raises the recovery signal it expects to be absent (kind i)

<!-- bkit:task 13 end -->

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
| `bkit status resume` routes `gateRerun` = `true`, `rerunFrom` = `holistic` to Step 7 (`build-plan-tasks`) when a takeover task is unticked (including after `build-tests-red`) | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit status resume` routes a recorded `build-decision` row with `route` = `continue` or `holistic` to Step 7 (`build-plan-tasks`) while a takeover task is unticked | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit decisions route` sends missing or unresolvable group and whole-build verification commits to the corresponding full verification, without grants or ticks, ahead of gate-only or continue shortcuts | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 3 |
| `bkit status resume` emits missing-evidence recovery before open mixed-pause questions or recorded continuation, preserves group and takeover-first execution, and keeps unanswered findings pending | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| `bkit decisions counts --loop=fix` and `--loop=soak` return `askNow: false` on closing progress (including at `attempt === max`), render `Q1` with `["Stop", "Try again"]` and zero strategy lines when `stuck` or `worse`, and reject empty, zero, negative or non-integer `--attempt` / `--max` with exit 2 and no status writes | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| `bkit decisions counts --loop=soak` renders starting-soak `Q1` on attempt 1 and used-up-limit `Q1` strictly when `attempt > max` | Unit | `.bkit/core/engine/commands/workflow/decisions.test.ts` | 4 |
| Take over status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers from TASK 3 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 7 |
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

### Planned tests taken over from earlier tasks

- TASK 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions skip refuses continue when a decision header says no source change while git diff shows modified source` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route overrides a header claiming no source change when git diff shows a source change since verify` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 12 `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red` — taken over from TASK 2; rewrite that test case so it fails until this task's code exists
- TASK 13 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 13 `.bkit/core/engine/commands/workflow/open-decision.test.ts` `sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 13 `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false` — taken over from TASK 1; rewrite that test case so it fails until this task's code exists
- TASK 13 `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` — taken over from TASK 7; rewrite that test case so it fails until this task's code exists
