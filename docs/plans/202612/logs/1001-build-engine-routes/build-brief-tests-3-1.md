# Brief: group 3 — Planned tests the build took over (tests)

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
- Group 3: Planned tests the build took over — this group
  - TASK 7: Take over `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` from TASK 3 — open
  - TASK 8: Take over `has no coverage findings` from TASK 6 — open

## The work

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** Take over `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` from TASK 3
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` fails until TASK 6's code exists: build-plan-tasks in group 2 changed the recorded planned test from TASK 3 at blob a31321252e2323a40a938c6e212d575321e0d728

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** Take over `has no coverage findings` from TASK 6
  - **DEPENDS ON:** 6
  - **DONE WHEN:** `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` fails until TASK 6's code exists: build-plan-tasks in group 2 changed the recorded planned test from TASK 6 at blob 146b5469fa19aebcf14a75f21e7c84efe76fad8a

<!-- bkit:task 8 end -->

### Earlier tasks this group depends on

- TASK 6 (group 2, done): Remove the stray blank line in `bkit-build.md`, make the Limits text name `decisions route` as the Build allowance grant, refresh the capability graph, and run and record the fresh scratch-consumer install and `pnpm bkit:gate:static` — `.bkit/core/workflows/bkit-build.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json`, `docs/capabilities.md`, `DETAILS.md`

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `bkit status resume` routes `gateRerun` = `true`, `rerunFrom` = `holistic` to Step 7 (`build-plan-tasks`) when a takeover task is unticked (including after `build-tests-red`) | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit status resume` routes a recorded `build-decision` row with `route` = `continue` or `holistic` to Step 7 (`build-plan-tasks`) while a takeover task is unticked | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 2 |
| `bkit status resume` emits missing-evidence recovery before open mixed-pause questions or recorded continuation, preserves group and takeover-first execution, and keeps unanswered findings pending | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 3 |
| has no coverage findings | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 6 |
| Take over status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers from TASK 3 | Unit | `.bkit/core/engine/commands/workflow/status.test.ts` | 7 |
| Take over has no coverage findings from TASK 6 | Unit | `.bkit/core/engine/tools/instructions-coverage.test.ts` | 8 |

### Planned tests that already exist

- TASK 8 `.bkit/core/engine/tools/instructions-coverage.test.ts` `has no coverage findings` — exists at `.bkit/core/engine/tools/instructions-coverage.test.ts:349`; update that test in place: add expectations, never remove or loosen one

### Planned tests taken over from earlier tasks

- TASK 7 `.bkit/core/engine/commands/workflow/status.test.ts` `status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers` — taken over from TASK 3; rewrite that test case so it fails until this task's code exists
