Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 plan groups (Group 1: Tasks 1-5; Group 2: Tasks 6-10; Group 3: Tasks 11-12).

## Integration Gaps

1 integration gap:

- Task 11 (group 3) tells the debug remediation agent to "Pass `--step` and `--goal`" on `bkit ledgers append`, but Task 5's (group 1) engine refuses `--goal` unless `--step=6` and requires it at step 6. The plan prompts from Task 10 (group 2) already carry the engine-matching form "Pass `--step` (`--goal` at step 6)". Manager-directed item (a); confirmed at `.bkit/core/prompts/bkit-debug-failure-remediate.md:98` against `.bkit/core/engine/commands/workflow/ledgers.ts:2216-2219`.

## Previously Attempted

None for the holistic scope. Final group attempts: `build-plan-verify-1-3.md` PASS (Task 2; Tasks 1, 3, 4, 5 in `-1-1`/`-1-2`), `build-plan-verify-2-5.md` PASS (Tasks 6-10), `build-plan-verify-3-2.md` PASS (Tasks 11, 12). Attempt 3-2 recorded both manager items as observations, not gaps.

## Notes

- Judged from partial diff coverage: `tmp/bkit-diff-1180-rules-one-decision.md` shows 20 of 335 files (13686 diff lines since `98b0e2648`); cross-group checks read the current sources directly.
- Both manager-directed items are confirmed in the code and logged `Fixable: true`: (a) as the integration gap above, (b) as a TASK 12 gap (`docs/testing.md:1034` omits the built-CLI `ledgers query` check at `ship-verdict.integration.test.ts:848`). Tasks 11 and 12 stay off the `Tasks` line until those close; every other part of their `DONE WHEN` holds.
- Cross-group contracts that hold:
  - Pause `Recommended:` format: `.bkit/core/.bkit/authoring.md:672`, `bkit-build.md:198-205` and `bkit-design.md:277` match the engine's `STEP_REASON` / `stepProblem` in `open-decision.ts` (`step {n}: {why}`, `step 6 (goal: {goal}): {why}`, `none` exempt). Build writes `Recommended: none — {why}` rather than authoring's `none — no step decides: {why}`; the engine treats both as hard blockers and the Task 6/8 tests pass, so not a gap.
  - Assumed grill lines (`bkit-design.md:313`, `— step {n}: {why}`) match `assumedGrillLines` in `decisions.ts`, which also reads the legacy form.
  - `decisions record --step` calls in `bkit-debug.md:158,474,619` and `bkit-ship.md:819` use steps 3 or 5 with no goal, which `decisions.ts:426-438` accepts.
  - `related-decisions.md` is produced in `bkit-design.md:367` and `bkit-plan.md:368` (paged to `total`; `ledgers query --limit` has no upper cap) and handed to all three ideate prompts, design-generate and plan-review-1 on every dispatch.
  - `dist/` and the last non-test engine source change land in the same commit (`dd3924f1b`), so the built CLI matches the sources.
- Checks run here (load field 2 under 8): 16 plan test files (instructions-sources, instructions, instructions-coverage, decisions, summary, telemetry, ledgers, question-option-format, counter-prose-audit, ship-invariants, agent-wording, ship-verdict.integration, owner-wait-rows, workflow-shape, planned-test-lock.integration, counters) 1692/1692 passed; `.bkit/core/engine/render/trackers.test.ts` 109/109 passed; `pnpm bkit:text:ceiling check` "ok — prompts 83518, workflows 56688"; no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` 0 bytes, exit 0; `pnpm tsx .bkit/core/engine/cli.ts check` "0 write(s) would occur" (environment advisories only, no drift). Not run: `pnpm build`, scratch install/upgrade (outside mandate; verified in `build-plan-verify-3-1.md`) and the full `bkit:gate:static-unit-integration` (affected files only).
- Decision records: `build-decision-1-1.md` (owner answer B, not assumed) covers the group 1 prompts ceiling raise; `build-decision-1-2.md` and `-1-3.md` (owner answers via the pause) cover the group 2 route fixes. The group 3 raise to 83518 has no decision file; `build-plan-verify-3-2.md` records it under the owner's standing `build-decision-1-1.md` instruction.
- No test-first audit report was supplied for the holistic scope.
- Documentation Updates rows are done except the `docs/testing.md` row (TASK 12 gap). Mandatory-tasks check: every Derived Test Matrix row maps to its task's `DONE WHEN` tests, and those tests pass.

## Identified Gaps Log

Gap count: 2
INTEGRATION: Task 11 (group 3) prompt wording contradicts Task 5's (group 1) engine contract for `bkit ledgers append`: `.bkit/core/prompts/bkit-debug-failure-remediate.md:98` step 11 says "Pass `--step` and `--goal`", but `.bkit/core/engine/commands/workflow/ledgers.ts:2216-2219` accepts `--goal` only with `--step=6` ("--goal belongs to --step=6 only") and requires it there ("--step=6 needs --goal naming the Project Goals goal"), so an agent following the line at steps 1-5 gets a usage error. The sibling carriers `.bkit/core/prompts/bkit-plan-generate.md:126` and `.bkit/core/prompts/bkit-plan-update.md:99` already say "Pass `--step` (`--goal` at step 6)". Fix the prompt wording to match the engine (not the engine), keep the matching `.bkit/instructions.md` local entry in sync, and stay word-neutral against the prompts ceiling 83518 where possible — Fixable: true
TASK 12: `docs/testing.md:1034`, the inventory row for `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts`, describes the built-CLI append, the on-disk `decided` attribution and the run-summary listing but not the added built-CLI `ledgers query --ledger=decisions --key=csv-over-json` check (asserting `decided` by agent, step 6, goal `Fewer tokens`, test line 848), so Task 12's "record the resulting coverage in the existing suite inventory" and the `docs/testing.md` Documentation Updates row are incomplete. Add the query check to that row — Fixable: true
