# Brief: group 1 — Route defaults, group-packing clause and plan-check guard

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

- Group 1: Route defaults, group-packing clause and plan-check guard — this group
  - TASK 1: Tighten `/bkit-design`, `/bkit-plan` and `/bkit-build` routing defaults in workflow and tracker docs — open
  - TASK 2: Add group-packing guidance to the `plan-runbook-tasks` shared clause and sync prompt carriers — open
  - TASK 3: Add adjacent-group packing check to `checkPlanText` and route `packing` through `bkit-build` Step 4 — open
  - TASK 4: Rebuild `dist/`, refresh render snapshots, and re-render installed mirrors — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** Tighten `/bkit-design`, `/bkit-plan` and `/bkit-build` routing defaults in workflow and tracker docs
  - **READ:** `.bkit/authoring.md`: `§ All Agent-Read Files` and `§ Docs` rules (complete sentences, capitals only for invariants, no internal tracker issue numbers or ledger keys in shipped docs)
  - **READ:** `docs/architecture.md`: canonical `.bkit/core/.bkit/` sources vs installed `.bkit/` mirrors
  - **UPDATE:** `§ When to Run` in `.bkit/core/.bkit/workflows.md`: sharpen routing so settled single-PR work defaults to a `change`-shape issue with `next:build` and `/bkit-build`, reserve `/bkit-plan` for concrete triggers (cross-step workflow contract changes, schema or API breaks, >10 tasks, or explicit pre-build human review), and state that `/bkit-design` depends solely on the work (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never on whether a human is currently live — when only 2-3 bounded questions remain before a workflow starts, ask the human upfront (waiting for answers if needed), record the decisions in the issue, and go straight to `/bkit-plan` or `/bkit-build` without adding unscheduled mid-workflow pauses (scheduled decision points such as `/bkit-design` Step 3 — Grill stay as defined)
  - **UPDATE:** `§ Issue shapes` in `.bkit/core/.bkit/trackers.md`: align the `idea` and `change` rows and surrounding notes with the upfront 2-3 question fast-path (independent of live attendance), the `change`-shape + `next:build` default for settled single-PR work, the explicit `/bkit-plan` and `/bkit-design` triggers, and packing task groups within `bkit.workflows.tasks` caps
  - **DONE WHEN:** both `.bkit/core/.bkit/workflows.md` `§ When to Run` and `.bkit/core/.bkit/trackers.md` `§ Issue shapes` state the upfront-questions-over-design rule (independent of attended or unattended mode, with no unscheduled mid-workflow pauses), the `change`-shape + `next:build` default for settled single-PR work, and explicit triggers for `/bkit-plan` and `/bkit-design`, with no internal tracker numbers or prose-lint errors
  - **TEST FIRST:** n/a — docs-only guidance update

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Add group-packing guidance to the `plan-runbook-tasks` shared clause and sync prompt carriers
  - **READ:** `§ plan-runbook-tasks` in `.bkit/instructions.md`: inspect `### plan-runbook-tasks`, its `retired` block and its nine prompt carriers
  - **READ:** `docs/capabilities.md`: capability ownership check before editing shared instruction sync surfaces
  - **UPDATE:** `§ plan-runbook-tasks` in `.bkit/instructions.md`: move the previous `plan-runbook-tasks` wording into its `retired` fence and update the `text` fence (retaining the exact phrase `within the per-group plan caps your Context names` and adding no `(default N)` literals) to require packing tasks into the fewest groups that stay within the per-group task and `TEST FIRST` test caps, and forbid splitting off a 0-test docs or rebuild tail group when the preceding group has room
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-1.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-review-2.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-scope-check.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-update.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tasks.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-tests.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-verify.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: add a `plan-runbook-tasks` clause test (matching the `external-input` and `external-skills` clause tests) asserting the clause requires packing tasks into the fewest groups within caps and forbids splitting off a 0-test docs/rebuild tail group when the prior group has room
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0 with clean sync across all nine prompt carriers and `.bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps` fails on missing group-packing and 0-test tail-group guidance in the `plan-runbook-tasks` clause

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Add adjacent-group packing check to `checkPlanText` and route `packing` through `bkit-build` Step 4
  - **READ:** `PlanTaskBlock` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: confirm `done: boolean` marks `[x]` tasks
  - **READ:** `docs/testing.md`: colocated Vitest unit tier (`*.test.ts`) and single-file runner (`pnpm bkit:test:file`)
  - **READ:** `docs/security.md`: CLI input validation rules
  - **UPDATE:** `PlanProblem` in `.bkit/core/engine/commands/workflow/tests.ts`: add `"packing"` to the `PlanProblem["kind"]` union and `"plan-check"` `output.problems` description
  - **UPDATE:** `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts`: flag adjacent non-empty groups whose tasks all have `done === false` when combined tasks `<= caps.maxPerGroup` and combined `TEST FIRST` tests `<= caps.maxTestsPerGroup`, reporting `kind: "packing"` on the second group's start line with a message naming both group numbers and suggesting merging them
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: include `packing` alongside `markers`, `matrix` and `supersession` in Step 4 sub-step 1 convert routing
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: note `packing` alongside `markers`, `matrix` and `supersession` in the `/bkit-build` Step 4 — Plan Convert row and `One block reader` summary
  - **UPDATE:** `.bkit/instructions.md`: refresh the reworded `#### bkit-build` local instruction entry via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: add the three packing unit tests and update existing small unticked multi-group fixtures (such as `plan-check refuses DEPENDS ON a later group`, `plan-check report lists groups, not a verdict` and `plan-check follows bkit.workflows.tasks`) so they stay cap-bounded on their intended checks
  - **UPDATE:** `.bkit/core/engine/commands/workflow/challenge.test.ts`: mark pre-challenge `planTask` fixtures `[x]` and pass `planCaps(cwd)` to `checkPlanText` assertions so `challenge merge` tests stay cap-consistent under `maxPerGroup: 3`
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tasks.test.ts`: keep `Group 2` in the `addTakeoverTasks` fixture cap-bounded or holding a completed `[x]` task so `checkPlanText` assertions stay focused on takeover task blocks
  - **DEPENDS ON:** 1, 2
  - **DONE WHEN:** `checkPlanText` reports `kind: "packing"` naming both group numbers for mergeable unticked adjacent groups (including a 0-test trailing group), allows cap-exceeding splits and groups with any `[x]` task, `.bkit/core/workflows/bkit-build.md` Step 4 routes `packing` to `@bkit-build-plan-convert`, `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 0, and all tests in `tests.test.ts`, `challenge.test.ts` and `tasks.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `flags adjacent unticked groups that fit in one group` fails on `checkPlanText` returning no `packing` problem for mergeable unticked adjacent groups including a 0-test trailing group
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `allows adjacent groups whose merged tasks or tests exceed caps` fails on `checkPlanText` not distinguishing at-cap mergeable unticked groups (`packing` reported) from adjacent groups whose combined tasks exceed `maxPerGroup` or combined tests exceed `maxTestsPerGroup` (no `packing` reported)
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `ignores packing when an adjacent group has completed tasks` fails on `checkPlanText` not distinguishing two unticked adjacent groups (`packing` reported) from the same groups once either group contains a completed `[x]` task (`done: true`, no `packing` reported)

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Rebuild `dist/`, refresh render snapshots, and re-render installed mirrors
  - **READ:** `docs/technology.md`: TypeScript `dist/` compiler output, render snapshots and canonical mirror regeneration
  - **UPDATE:** `dist/commands/workflow/tests.js`: rebuild compiled engine output in `dist/` with `pnpm build`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh render snapshot for the Step 4 `packing` route edit
  - **UPDATE:** `.bkit/workflows.md`: re-rendered via `pnpm tsx .bkit/core/engine/cli.ts upgrade` along with `.bkit/version` and host workflow and prompt mirrors
  - **UPDATE:** `.bkit/trackers.md`: re-rendered via `pnpm tsx .bkit/core/engine/cli.ts upgrade`
  - **DEPENDS ON:** 1, 2, 3
  - **DONE WHEN:** `pnpm build` and `pnpm bkit:check:dist` succeed, `pnpm tsx .bkit/core/engine/cli.ts upgrade` and `pnpm bkit check` exit 0 with no mirror drift, and render and `workflow-shape.test.ts` tests pass
  - **TEST FIRST:** n/a — build output, snapshot refresh and rendered mirror sync

<!-- bkit:task 4 end -->

Reuse Inventory rows left out: 4; Architecture entries left out: 0 — read them in docs/plans/202611/1129-tighten-design-plan-plan.md § Reuse Inventory and § Architecture & Component Changes.
