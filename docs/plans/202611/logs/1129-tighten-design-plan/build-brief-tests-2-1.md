# Brief: group 2 — Challenge round 1 findings (tests)

Plan: Tighten Design, Plan and Build Routing and Group Packing Implementation Plan

## Why and what

### Context & Goals

Agents over-route settled single-PR changes into `/bkit-design` and `/bkit-plan` instead of resolving 2-3 bounded questions upfront with the owner and filing a `change`-shape issue for `/bkit-build`, and `@bkit-plan-generate` fragments tasks into extra groups (including 0-test trailing docs/rebuild groups) because `plan-runbook-tasks` and `bkit tests plan-check` enforce only upper group caps. Tighten `/bkit-design`, `/bkit-plan` and `/bkit-build` routing rules in `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/trackers.md`, add group-packing guidance to the `plan-runbook-tasks` clause in `.bkit/instructions.md` and sync its prompt carriers, enforce adjacent unticked group packing in `checkPlanText` with Step 4 convert routing in `.bkit/core/workflows/bkit-build.md`, and rebuild `dist/`, snapshots and mirrors.

**Related Issues:**

- [#1129 — Tighten design, plan and build routing and group packing](https://github.com/cbartens/bkit/issues/1129)
- [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123)
- [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)
- [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080)
- [#750 — Area: Workflows, delegation and decisions](https://github.com/cbartens/bkit/issues/750)

### Narrative

Agents filing issues and running workflows over-route straightforward single-PR changes into `/bkit-design` and `/bkit-plan` instead of settling 2-3 quick questions with the human and going straight to `/bkit-plan` or a `change`-shape issue for `/bkit-build`. When `/bkit-plan` does run, `bkit-plan-generate` also fragments tasks into unnecessary extra groups because the shared `plan-runbook-tasks` clause sets only an upper cap (`bigger → split the group`) with no packing rule or validator check.

### Success Criteria

- `.bkit/core/.bkit/workflows.md` § When to Run and `.bkit/core/.bkit/trackers.md` § Issue shapes state that:
  - Settled single-PR work defaults to a `change`-shape issue with `next:build`.
  - `/bkit-plan` is reserved for concrete triggers (cross-step workflow contract changes, schema/API breaks, >10 tasks, or explicit pre-build human review).
  - `/bkit-design` depends only on the work (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never on whether a human is currently live; when only 2-3 bounded questions are open before a workflow starts, ask the human (waiting for answers if needed), record the decisions in the issue, and go straight to `/bkit-plan` or `/bkit-build` without adding unscheduled mid-workflow pauses (scheduled decision points such as `/bkit-design` Step 3 — Grill stay as defined).
- The `plan-runbook-tasks` clause in `.bkit/instructions.md` and every prompt synced from it instruct agents to pack tasks into the fewest groups that stay within `maxPerGroup` and `maxTestsPerGroup`, without splitting off a 0-test docs/rebuild tail group when the preceding group has room.
- `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts` reports a `packing` problem when two adjacent groups whose tasks are all unticked (`!done` on every `PlanTaskBlock`) can be merged without exceeding `caps.maxPerGroup` or `caps.maxTestsPerGroup`.
- Appended remediation or challenge groups next to already-completed (`done: true`) groups are never flagged as `packing` problems.
- Built `dist/`, refreshed render snapshots, and re-rendered host mirrors pass `instructions.test.ts`, `tests.test.ts`, and render tests with no drift.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Two adjacent unticked groups have combined tasks `<= maxPerGroup` and combined `TEST FIRST` tests `<= maxTestsPerGroup` (e.g., 2+2 tasks, 9+0 tests) | `checkPlanText` reports a `packing` problem naming both group numbers and suggesting merging them. |
| Two adjacent unticked groups fit under `maxPerGroup` but their combined `TEST FIRST` tests exceed `maxTestsPerGroup` | No `packing` problem is reported. |
| Two adjacent unticked groups fit under `maxTestsPerGroup` but their combined tasks exceed `maxPerGroup` | No `packing` problem is reported. |
| Group 1 has at least one completed `[x]` task (`PlanTaskBlock.done === true`) and Group 2 is a newly appended unticked remediation or challenge group | No `packing` problem is reported; completed groups stay closed. |
| A pre-existing plan on disk fails `bkit tests plan-check` in `bkit-build` Step 4 solely on `packing` | Step 4 routes to `@bkit-build-plan-convert` to compact the groups instead of failing the run. |
| Existing multi-group unit-test fixtures that build two small unticked groups to test unrelated behaviour (e.g., cross-group `DEPENDS ON`) | Fixtures pass tighter explicit caps or enough tasks/tests to stay cap-bounded so they keep testing their original behaviour cleanly. |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `plan-runbook-tasks` clause requires packing tasks into the fewest groups within caps and all prompt carriers stay in sync | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 2 |
| `checkPlanText` flags two adjacent unticked groups whose combined tasks and tests fit within caps (including a 0-test trailing group) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `checkPlanText` accepts adjacent unticked groups when merging would exceed `maxPerGroup` or `maxTestsPerGroup` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `checkPlanText` skips packing checks when either adjacent group contains a completed `[x]` task | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `plan-runbook-tasks requires packing groups within caps` | Unit | `.bkit/core/engine/tools/instructions.test.ts` | 5 |
| addTakeoverTasks output passes checkPlanText under default caps after an open tail group | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| appends fresh round-2 findings without exit 23 when round-1 challenge group is still open | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 7 |
| plan-check --no-packing skips packing problems while keeping cap and format checks | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |

### Narrative

Agents filing issues and running workflows over-route straightforward single-PR changes into `/bkit-design` and `/bkit-plan` instead of settling 2-3 quick questions with the human and going straight to `/bkit-plan` or a `change`-shape issue for `/bkit-build`. When `/bkit-plan` does run, `bkit-plan-generate` also fragments tasks into unnecessary extra groups because the shared `plan-runbook-tasks` clause sets only an upper cap (`bigger → split the group`) with no packing rule or validator check.

### Success Criteria

- `.bkit/core/.bkit/workflows.md` § When to Run and `.bkit/core/.bkit/trackers.md` § Issue shapes state that:
  - Settled single-PR work defaults to a `change`-shape issue with `next:build`.
  - `/bkit-plan` is reserved for concrete triggers (cross-step workflow contract changes, schema/API breaks, >10 tasks, or explicit pre-build human review).
  - `/bkit-design` depends only on the work (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never on whether a human is currently live; when only 2-3 bounded questions are open before a workflow starts, ask the human (waiting for answers if needed), record the decisions in the issue, and go straight to `/bkit-plan` or `/bkit-build` without adding unscheduled mid-workflow pauses (scheduled decision points such as `/bkit-design` Step 3 — Grill stay as defined).
- The `plan-runbook-tasks` clause in `.bkit/instructions.md` and every prompt synced from it instruct agents to pack tasks into the fewest groups that stay within `maxPerGroup` and `maxTestsPerGroup`, without splitting off a 0-test docs/rebuild tail group when the preceding group has room.
- `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts` reports a `packing` problem when two adjacent groups whose tasks are all unticked (`!done` on every `PlanTaskBlock`) can be merged without exceeding `caps.maxPerGroup` or `caps.maxTestsPerGroup`.
- Appended remediation or challenge groups next to already-completed (`done: true`) groups are never flagged as `packing` problems.
- Built `dist/`, refreshed render snapshots, and re-rendered host mirrors pass `instructions.test.ts`, `tests.test.ts`, and render tests with no drift.

### Out of Scope

<!-- prettier-ignore -->
| Excluded item | Why `Exempt` | Where it belongs |
| --- | --- | --- |
| Updating the live body of [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) | Repo tracker guide issue body is edited separately when aligning tracker filing docs | [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) / [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079) |
| Changing default values of `bkit.workflows.tasks` (`maxPerGroup: 5`, `maxTestsPerGroup: 25`) or the 2-slot machine test lock | Existing group caps already fit 8-task plans in 2 groups once groups are packed | Existing `package.json` `bkit.workflows.tasks` defaults |
| Re-triaging existing open `next:plan` / `next:design` issues in the backlog | Historical backlog triage is outside structural workflow and validator rules | Separate tracker grooming |
| Milestone-manager / swarm upfront triage mechanics | Belongs to the `/bkit-manage` milestone coordination feature | [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260) |

## Where it fits

- Group 1: Route defaults, group-packing clause and plan-check guard — done
  - TASK 1: Tighten `/bkit-design`, `/bkit-plan` and `/bkit-build` routing defaults in workflow and tracker docs — done
  - TASK 2: Add group-packing guidance to the `plan-runbook-tasks` shared clause and sync prompt carriers — done
  - TASK 3: Add adjacent-group packing check to `checkPlanText` and route `packing` through `bkit-build` Step 4 — done
  - TASK 4: Rebuild `dist/`, refresh render snapshots, and re-render installed mirrors — done
  - TASK 5: Fix `plan-runbook-tasks requires packing groups within caps` assertion in `instructions.test.ts` — done
- Group 2: Challenge round 1 findings — this group
  - TASK 6: `checkPlanText` rejects engine-appended `addTakeoverTasks` groups as `packing` problems under default caps, aborting Step 8 to Failure Path — open
  - TASK 7: `bkit challenge merge` exits 23 on `packing` when appending fresh findings after an open prior challenge group, triggering a futile reviewer retry and Failure Path — open
  - TASK 8: Mid-build `tests plan-check` in `bkit-build` Decision Pause `Fix now` and Step 8 aborts to Failure Path on `packing` after inserting a fix group or resuming an unpacked plan — open

## The work

<!-- bkit:task 6 start -->
- [ ] **TASK 6:** `checkPlanText` rejects engine-appended `addTakeoverTasks` groups as `packing` problems under default caps, aborting Step 8 to Failure Path
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/tests.ts:1449` · **Round:** 1
  - **DONE WHEN:** `checkPlanText` does not emit `packing` when an adjacent group is an engine-appended takeover group (`Planned tests the build took over`), `dist/commands/workflow/tests.js` is rebuilt, and `.bkit/core/engine/commands/workflow/tasks.test.ts` verifies `addTakeoverTasks` output passes `checkPlanText` under default caps both after an open unticked tail group and after a red-recorded takeover group without weakening caps to `maxPerGroup: 1` (cross-referenced against `.bkit/workflows.md` § Test-first and `docs/testing.md` § Validated means executed).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks output passes checkPlanText under default caps after an open tail group` fails on `checkPlanText` returning a `packing` problem between the open unticked tail group and the appended takeover group under default caps
    - `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group` fails on `checkPlanText` returning a `packing` problem between two adjacent unticked takeover groups under default caps
<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->
- [ ] **TASK 7:** `bkit challenge merge` exits 23 on `packing` when appending fresh findings after an open prior challenge group, triggering a futile reviewer retry and Failure Path
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/challenge.ts:425` · **Round:** 1
  - **DONE WHEN:** `checkPlanText` and `challenge merge`'s `planProblems` do not emit or reject `packing` against an engine-appended challenge group (`Challenge round N findings`) adjacent to an open prior group, `dist/` is rebuilt, and `bkit challenge merge` exits 0 when appending fresh round-2 findings after an open round-1 challenge group with `checkPlanText(merged, planCaps(cwd)).problems` empty (cross-referenced against `.bkit/workflows.md` § `/bkit-build` Step 11).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/challenge.test.ts` `appends fresh round-2 findings without exit 23 when round-1 challenge group is still open` fails on `challenge merge` exiting 23 with a `packing` problem between the open round-1 group and the appended round-2 group
<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->
- [ ] **TASK 8:** Mid-build `tests plan-check` in `bkit-build` Decision Pause `Fix now` and Step 8 aborts to Failure Path on `packing` after inserting a fix group or resuming an unpacked plan
  **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/workflows/bkit-build.md:294` · **Round:** 1
  - **DONE WHEN:** `bkit tests plan-check` supports `--no-packing` (suppressing `packing` problems while keeping all block, cap, matrix and supersession checks active), `.bkit/core/workflows/bkit-build.md` passes `--no-packing` on its mid-build `tests plan-check` calls in Decision Pause step 5 (`Fix now`, line 294) and Step 8 sub-step 7 (line 828) while keeping packing enforced in Step 4 and `bkit-plan.md`, and `dist/`, `.bkit/core/.bkit/cli.md`, `.bkit/instructions.md`, render snapshots and host mirrors are synced (cross-referenced against `.bkit/workflows.md` § `/bkit-build` and `docs/architecture.md` § Package boundaries).
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `plan-check --no-packing skips packing problems while keeping cap and format checks` fails on `bkit tests plan-check --no-packing` rejecting the unknown flag or reporting a `packing` problem on adjacent unticked groups
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing` fails on Decision Pause `Fix now` and Step 8 sub-step 7 `tests plan-check` commands in `bkit-build.md` omitting `--no-packing`
<!-- bkit:task 8 end -->

### Derived Test Matrix rows

<!-- prettier-ignore -->
| Test description | Type | Target file | Task |
| --- | --- | --- | --- |
| `checkPlanText` flags two adjacent unticked groups whose combined tasks and tests fit within caps (including a 0-test trailing group) | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `checkPlanText` accepts adjacent unticked groups when merging would exceed `maxPerGroup` or `maxTestsPerGroup` | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| `checkPlanText` skips packing checks when either adjacent group contains a completed `[x]` task | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 3 |
| addTakeoverTasks output passes checkPlanText under default caps after an open tail group | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| addTakeoverTasks output passes checkPlanText under default caps after a red-recorded takeover group | Unit | `.bkit/core/engine/commands/workflow/tasks.test.ts` | 6 |
| appends fresh round-2 findings without exit 23 when round-1 challenge group is still open | Unit | `.bkit/core/engine/commands/workflow/challenge.test.ts` | 7 |
| plan-check --no-packing skips packing problems while keeping cap and format checks | Unit | `.bkit/core/engine/commands/workflow/tests.test.ts` | 8 |
| mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing | Unit | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | 8 |
