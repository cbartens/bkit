## Session Prompt — this run's, newer than everything below

/bkit-build ld #1129

## Issue description — oldest

### Narrative

Agents filing issues and running workflows over-route straightforward single-PR changes into `/bkit-design` and `/bkit-plan` instead of settling 2–3 quick questions with the human and going straight to `/bkit-plan` or a `change`-shape issue for `/bkit-build`. When `/bkit-plan` does run, `bkit-plan-generate` also fragments tasks into unnecessary extra groups because the shared `plan-runbook-tasks` clause sets only an upper cap (`bigger → split the group`) with no packing rule or validator check.

Observed on [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123):
- Filing the issue with `next:plan` triggered a 98-minute `/bkit-plan` run that generated a 110 KB / 692-line plan (vs 31–47 KB for converted issue plans in the same wave).
- `bkit-plan-generate` split 8 tasks (30 `TEST FIRST` tests) into 4 groups of 2 tasks each — including a dedicated 0-test Group 4 for docs and `dist/` — even though all 8 tasks fit inside 2 groups under the repo caps (`maxPerGroup: 5`, `maxTestsPerGroup: 25`).
- Each extra group paid another full verify, group-gate, and 2-slot machine test-lock queue cycle, pushing total build wall-clock time to ~5.5 hours (vs 1.5–2 hours each for `#1117`–`#1122`), while Step 11 Build Challenge still caught 4 hardening bugs that plan review missed.

Similarly, `/bkit-design` has a median runtime of 146 minutes and ends at a human `HARD STOP` anyway. Whether an issue needs `/bkit-design` depends only on the work — not on whether a human is live at the keyboard. When only 2–3 bounded design questions are open, asking the human first (waiting for answers if unattended rather than launching `/bkit-design`), recording the decisions in the issue, and going straight to `/bkit-plan` or `/bkit-build` avoids hours of unnecessary workflow overhead.

Fix both halves structurally: tighten `/bkit-design`, `/bkit-plan` and `/bkit-build` routing rules in workflow/tracker docs, add a group-packing rule to the shared `plan-runbook-tasks` clause, and enforce adjacent-group packing on unticked groups in `bkit tests plan-check`.

### Success Criteria

- `.bkit/core/.bkit/workflows.md` § When to Run and `.bkit/core/.bkit/trackers.md` § Issue shapes state that:
  - Settled single-PR work defaults to a `change`-shape issue with `next:build`.
  - `/bkit-plan` is reserved for concrete triggers (cross-step workflow contract changes, schema/API breaks, >10 tasks, or explicit pre-build human review).
  - `/bkit-design` depends only on the work (open-ended exploration where options need deep research, or multi-PR splits needing `Suggested Plans`), never on whether a human is currently live; when only 2–3 bounded questions are open before a workflow starts, ask the human (waiting for answers if needed), record the decisions in the issue, and go straight to `/bkit-plan` or `/bkit-build` without adding unscheduled mid-workflow pauses (scheduled decision points such as `/bkit-design` Step 3 — Grill stay as defined).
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
| Test description | Type | Target file |
| --- | --- | --- |
| `plan-runbook-tasks` clause requires packing tasks into the fewest groups within caps and all prompt carriers stay in sync | unit | `.bkit/core/engine/tools/instructions.test.ts` |
| `checkPlanText` flags two adjacent unticked groups whose combined tasks and tests fit within caps (including a 0-test trailing group) | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| `checkPlanText` accepts adjacent unticked groups when merging would exceed `maxPerGroup` or `maxTestsPerGroup` | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |
| `checkPlanText` skips packing checks when either adjacent group contains a completed `[x]` task | unit | `.bkit/core/engine/commands/workflow/tests.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Route defaults, group-packing clause and plan-check guard
<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Tighten `/bkit-design`, `/bkit-plan` and `/bkit-build` routing defaults in workflow and tracker docs
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: sharpen § When to Run so settled single-PR work defaults to a `change`-shape issue + `/bkit-build`, `/bkit-plan` uses explicit triggers, and `/bkit-design` is chosen solely by the work (open-ended exploration or multi-PR splits) — preferring 2–3 upfront human questions (waiting for answers if needed, never adding unscheduled mid-workflow pauses; scheduled decision points like `/bkit-design` Step 3 — Grill stay as defined) over `/bkit-design` when only bounded decisions remain
  - **UPDATE:** `.bkit/core/.bkit/trackers.md`: align § Issue shapes (`idea` and `change` rows plus notes) with the upfront Q&A fast-path and the `next:build` default for single-PR work
  - **DONE WHEN:** both docs state the upfront-questions-over-design rule (independent of attended/unattended mode), the `next:build` default, and explicit triggers for `/bkit-plan` and `/bkit-design`
  - **TEST FIRST:** n/a — docs-only guidance update
<!-- bkit:task 1 end -->
<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Add group-packing guidance to the `plan-runbook-tasks` shared clause and sync prompt carriers
  - **READ:** `.bkit/instructions.md`: inspect `### plan-runbook-tasks` and its carrier list
  - **UPDATE:** `.bkit/instructions.md`: require packing tasks into the fewest groups within `maxPerGroup` and `maxTestsPerGroup`, and forbid splitting off a 0-test docs/rebuild tail group when the prior group has room
  - **UPDATE:** `.bkit/core/prompts/bkit-plan-generate.md`: synced via `pnpm instructions:sync` alongside all `plan-runbook-tasks` carriers
  - **UPDATE:** `.bkit/core/prompts/bkit-build-plan-convert.md`: synced via `pnpm instructions:sync`
  - **UPDATE:** `.bkit/core/engine/tools/instructions.test.ts`: assert `plan-runbook-tasks` requires packing groups within caps (matching the `external-input` / `external-skills` clause tests)
  - **DONE WHEN:** `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` reports clean sync and `.bkit/core/engine/tools/instructions.test.ts` passes
  - **TEST FIRST:**
    - `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps` fails on missing group-packing guidance in the clause
<!-- bkit:task 2 end -->
<!-- bkit:task 3 start -->
- [ ] **TASK 3:** Add adjacent-group packing check to `checkPlanText` and route `packing` through `bkit-build` Step 4
  - **READ:** `PlanTaskBlock` in `.bkit/core/engine/commands/workflow/plan-blocks.ts`: confirm `done: boolean` marks `[x]` tasks
  - **UPDATE:** `PlanProblem` in `.bkit/core/engine/commands/workflow/tests.ts`: add `"packing"` to the `kind` union
  - **UPDATE:** `checkPlanText` in `.bkit/core/engine/commands/workflow/tests.ts`: flag adjacent groups whose tasks all have `done === false` when combined tasks `<= caps.maxPerGroup` and combined `TEST FIRST` tests `<= caps.maxTestsPerGroup`
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: include `packing` alongside `markers`, `matrix` and `supersession` in Step 4 convert routing
  - **UPDATE:** `.bkit/core/engine/commands/workflow/tests.test.ts`: add packing tests and update any existing small multi-group fixtures (such as cross-group `DEPENDS ON` tests) that trigger the new `packing` rule unintentionally
  - **DONE WHEN:** `checkPlanText` rejects over-split unticked adjacent groups, allows cap-bounded splits and completed `[x]` groups, `bkit-build.md` Step 4 routes `packing` to convert, and all tests in `tests.test.ts` pass
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `flags adjacent unticked groups that fit in one group` fails on missing `packing` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `allows adjacent groups whose merged tasks or tests exceed caps` fails on false-positive `packing` problem
    - `.bkit/core/engine/commands/workflow/tests.test.ts` `ignores packing when an adjacent group has completed tasks` fails on flagging a remediation group next to a completed group
<!-- bkit:task 3 end -->
<!-- bkit:task 4 start -->
- [ ] **TASK 4:** Rebuild `dist/`, refresh render snapshots, and re-render installed mirrors
  - **DEPENDS ON:** 1, 2, 3
  - **UPDATE:** `dist/`: rebuild with `pnpm build`
  - **UPDATE:** `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: refresh render snapshot for the Step 4 `packing` edit
  - **UPDATE:** `.bkit/workflows.md`: re-rendered via `pnpm tsx .bkit/core/engine/cli.ts upgrade` along with `.bkit/trackers.md` and host workflow/prompt mirrors
  - **DONE WHEN:** `pnpm build` succeeds, `pnpm tsx .bkit/core/engine/cli.ts upgrade` leaves no mirror drift, and render and workflow-shape tests pass
  - **TEST FIRST:** n/a — build output, snapshot refresh and rendered mirror sync
<!-- bkit:task 4 end -->
<!-- bkit:group 1 end -->

### Out of Scope

- Updating the live body of [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080) (tracker edit handled separately when aligning filing rules, or under [#1079 — Feature: Ship an opt-in tracker guide and align area docs and forms](https://github.com/cbartens/bkit/issues/1079)).
- Changing default values of `bkit.workflows.tasks` (`maxPerGroup: 5`, `maxTestsPerGroup: 25`) or the 2-slot machine test lock.
- Re-triaging existing open `next:plan` / `next:design` issues in the backlog.
- Milestone-manager / swarm upfront triage mechanics (documented on [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)).

### References

- Triggering run: [#1123 — Align MCP tool templates and host configs across all four hosts](https://github.com/cbartens/bkit/issues/1123) and `docs/plans/202611/1123-align-mcp-tool-plan.md`
- Milestone context: [#260 — Feature: Coordinate milestone workstreams with /bkit-manage](https://github.com/cbartens/bkit/issues/260)
- Filing guide: [#1080 — How to organise work in the tracker](https://github.com/cbartens/bkit/issues/1080)
- Parent area: [#750 — Area: Workflows, delegation and decisions](https://github.com/cbartens/bkit/issues/750)
- Docs: `.bkit/core/.bkit/workflows.md` § When to Run, `.bkit/core/.bkit/trackers.md` § Issue shapes, `.bkit/instructions.md` § `plan-runbook-tasks`
