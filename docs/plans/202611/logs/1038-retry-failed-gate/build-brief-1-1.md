# Brief: group 1 — Try again re-runs a red gate first

Plan: Retry the Failed Gate Implementation Plan

## Why and what

### Context & Goals

A `Try again` answer at a pause that only asks about a red verify or holistic gate runs that gate again before a fix round. The existing `gateRerun()` rule decides eligibility, and the existing Gate rerun destinations control execution. Recommendation wording describes the measured base result and the available trend evidence.

The current baseline supplies `decisions counts`, which appends a `decision-counts` row. This plan extends that command for the capability called `decisions compose` in the issue. The existing `compose` test helper creates fixture files only.

The owner approved part one. Skipping the pause after an unchanged fix round whose gate passed remains assigned to [Build: one engine command decides each fix-loop round](https://github.com/cbartens/bkit/issues/1000). Task 4's recommendation wording is included in the assigned scope.

## Where it fits

- Group 1: Try again re-runs a red gate first — this group
  - TASK 1: `decisions counts` reports whether the pause only asks about a red gate. — open
  - TASK 2: Send a gate-only `Try again` through the existing Gate rerun destinations. — open
  - TASK 3: Document the gate-first answer and generate the updated CLI contract and mirrors. — open
  - TASK 4: Make recommendations describe the measured base result and trend. — open
  - TASK 5: Record executable evidence that the current gate accepts a rerun for the same attempt. — open

## The work

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `decisions counts` reports whether the pause only asks about a red gate.
  - **READ:** `docs/architecture.md`: package boundaries, consumer integration and source placement.
  - **READ:** `docs/technology.md`: TypeScript conventions and generated build output.
  - **READ:** `docs/security.md`: decision authority and input validation boundaries.
  - **READ:** `docs/testing.md`: named-file tests, test-first evidence, filesystem fixtures and lock rules.
  - **READ:** `.bkit/core/engine/commands/workflow/open-decision.ts`: use the current source-aware `gateRerun()` rule, `undecidedBesidesLoop()` and authoritative counts row.
  - **READ:** `.bkit/core/workflows/bkit-build.md`: trace Resume, no-plan conversion, group-loop and remediation paths before changing this contract. Search `.bkit/core/workflows/`, `.bkit/core/prompts/` and `.bkit/core/docs/templates/` for every affected contract field and read every matching file in full.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: extend `counts`, `FIXED_EFFECTS` and `loopQuestionLines()`. After appending the counts row, call the existing `gateRerun()` with the current pause header and source reader. Emit `gateRerun` and `rerunFrom`, declare both in the output spec, and use the gate-first effect for qualifying loop questions.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the three named cases using real decision files, counts rows and base-check data. Cover verify and holistic destinations, a tests-loop pause, absent or non-red gate state, a closed pause, an item beside the loop and agreement with `status resume` within these cases. Use the existing `runCommand` filesystem harness.
  - **DONE WHEN:** The three tests pass through `pnpm vitest run .bkit/core/engine/commands/workflow/decisions.test.ts`, and `pnpm build && git add dist/` has run. Record the contract trace for the final handoff.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate` fails on the counts output having no `gateRerun` field for a real gate-only holistic pause. The same case proves status-resume agreement.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts prints gateRerun false when an item stands beside the loop question` fails on the output having no `gateRerun` field when a fixable gap item accompanies the red gate loop.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts words Try again as a gate re-run on a gate-only pause` fails on the `A) Try again` effect saying that one more fix round runs before the gate.

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** Send a gate-only `Try again` through the existing Gate rerun destinations.
  - **READ:** `docs/architecture.md`: canonical workflow sources and generated host mirrors.
  - **READ:** `docs/testing.md`: workflow shape assertions and the word ceiling rules.
  - **UPDATE:** `.bkit/core/workflows/bkit-build.md`: hold `rerunFrom` as `RERUN_FROM` after Decision Pause step 2's counts call. Restore the applicable held value on an already-counted resume path. In Decision Pause step 7, after the `fix` rule and before every existing retry rule, route `retry` with `RERUN_FROM` equal to `verify` or `holistic` through Pending takeovers and Gate rerun step 5's corresponding destination. Preserve the allowance and recorded `retry` route in step 6, the tests-loop route and the fallback when the value is unset. Run the shared instruction lookup before editing and remove redundant Resume or Decision Pause words to fund the addition.
  - **UPDATE:** `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: add the three named guards next to the existing red-gate resume guard. Assert the held engine field, both destinations, route precedence, Pending takeovers, the counted-resume held value and the retained fix-round fallback routes. Permit equivalent prose while pinning the actual held field and ordered routing conditions.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/audits/workflows/workflow-shape.test.ts` passes. At Task 3's final rendering, `pnpm tsx .bkit/core/engine/cli.ts upgrade` renders the host mirrors. `pnpm bkit:text:ceiling check` passes within the unchanged budgets, and `pnpm bkit:text:ceiling lower` records any reduction. Record before/after words for `bkit-build.md` and quote the redundant words removed.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `the Decision Pause holds rerunFrom from decisions counts` fails on the Decision Pause section having no held `RERUN_FROM` from the counts result.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a Try again on a gate-only verify or holistic pause takes the Gate rerun route before the fix-round routes` fails on the route list having no gate-only retry rule before the verify and holistic fix-round routes.
    - `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `a resumed counted pause restores RERUN_FROM before owner-answer routing` fails on the counted-resume route reaching the answer path without restoring the engine's rerun destination.

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** Document the gate-first answer and generate the updated CLI contract and mirrors.
  - **READ:** `docs/architecture.md`: the canonical catalog and generated mirror boundary.
  - **READ:** `.bkit/core/.bkit/cli.md`: CLI documentation is generated from command specs with `pnpm cli:sync`.
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: update Decision Pause's `Try again` and `Then` bullets so a qualifying verify or holistic pause follows Gate rerun first, and a gate that remains red takes the fix round. Use the current `decisions counts` name and the engine's `gateRerun` result.
  - **UPDATE:** `.bkit/core/.bkit/cli.md`: regenerate the counts output contract with `pnpm cli:sync` after the output fields are declared in Task 1.
  - **DEPENDS ON:** 2
  - **DONE WHEN:** The catalog describes the new route, the generated counts spec documents both fields, and `pnpm tsx .bkit/core/engine/cli.ts upgrade` renders the affected catalog and all configured host mirrors once after the source edits. Inspect the built CLI on a fresh scratch consumer, including its output fields, decision files and gate artifact footprint.
  - **TEST FIRST:** n/a — documentation and generated mirrors only.

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Make recommendations describe the measured base result and trend.
  - **READ:** `docs/testing.md`: base evidence and assertions on user-visible wording.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.ts`: update `trendReason` and the base verdict `none` branch. Say that none of the measured failing tests fail on `dev`, and that a branch change or this run, such as a timeout, can explain the result. On `first-round`, say there is no earlier round to compare with. Reserve the progress claim for a trend that shows progress.
  - **UPDATE:** `.bkit/core/engine/commands/workflow/decisions.test.ts`: add the two named cases and update any existing assertion that pins the superseded recommendation sentences. Keep the tests for actual progress and other base verdicts meaningful.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/decisions.test.ts` passes, `pnpm build && git add dist/` has run, and the generated CLI output uses the measured wording.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts does not promise a fix when no failing test fails on the base` fails on the recommendation promising that a round can fix the failures when the base verdict is `none`.
    - `.bkit/core/engine/commands/workflow/decisions.test.ts` `counts does not claim progress on a first round` fails on the recommendation claiming that the last round made progress when the trend is `first-round`.

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** Record executable evidence that the current gate accepts a rerun for the same attempt.
  - **READ:** `docs/architecture.md`: engine integration test placement.
  - **READ:** `docs/testing.md`: real subprocess fixtures, integration naming and source-CLI invocation.
  - **READ:** `.bkit/core/engine/commands/workflow/steps.test.ts`: the existing `steps finish records attempt and scope on a build-holistic-gate row` fixture as evidence for the public command's required fields.
  - **CREATE:** `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`: a real CLI and scratch-filesystem acceptance test named `same-attempt holistic gate rerun accepts both rows and updates the gate artifact`. Use existing fixture tools and the project CLI runner. Invoke `steps finish --step=build-holistic-gate --attempt-of=build-plan-verify-holistic:current` twice for one current attempt, with a first FAIL and then a PASS gate result. Assert the two accepted rows, unchanged attempt, same artifact path and later artifact bytes. This is the NEW integration file justified by the reuse inventory.
  - **DEPENDS ON:** 1
  - **DONE WHEN:** `pnpm bkit:test:file .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts` passes and the evidence is named in the final handoff. Run it against baseline production behavior before the implementation when practical and record that result. It is a compatibility proof expected to be green on the baseline.
  - **TEST FIRST:** n/a — test-only coverage of existing gate behavior, with baseline-green evidence recorded separately from the eight failing behavior regressions.

<!-- bkit:task 5 end -->

Reuse Inventory rows left out: 6; Architecture entries left out: 0 — read them in docs/plans/202611/1038-retry-failed-gate-plan.md § Reuse Inventory and § Architecture & Component Changes.
