Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 1

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-1-1.md`: `CONCERNS`, 9 fixable gaps (Task 1 broke `ship-verdict.integration.test.ts`; Tasks 2, 3 and 4 each kept a duplicate rule copy; Task 5 not started).
- `build-plan-gaps-remediate-1-1-log.md`: 8 gaps `DONE`; text-ceiling lowering and the group gate `BLOCKED`; agent-text-ceiling, trackers snapshot, graphify, `bkit:gate:static` and the scratch-consumer install listed as not run.

## Notes

- Mode `Group`, group 1, attempt 2, judged against `build-diff-1-2.md` (remediation commit `04e1dd79f`). Briefs `build-brief-1-1.md` (Tasks 1-5) and `build-brief-1-2.md` (Tasks 2-5, task blocks byte-identical) have no `Deviations` section. No decision record (`build-decision-*.md`) and no `build-plan-current.md` exist.
- Tasks 1-4 satisfied. Every DONE WHEN test file passes on this run: `open-decision.test.ts`, `steps.test.ts`, `decisions.test.ts`, `step-table.test.ts`, `status.test.ts`, `tasks.test.ts`, `conventions.test.ts`, `summary.test.ts`, `loops.test.ts`, `counters.test.ts` (10 files, 999 passed) and `planned-test-lock.integration.test.ts`, `ship-verdict.integration.test.ts`, `debug-ci-evidence.integration.test.ts` (3 files, 35 passed). `node dist/cli.js help` exits 0; `decisions counts --source-changed` is refused as an unknown flag. `pnpm build` was not run (caller's limit; `dist/` is built for HEAD).
- Attempt-1 gaps closed: Gap 1 (`ship-verdict.integration.test.ts` 9 pass). Gap 2: `decisionProblem` and `acceptedTaskNumbers` now live once in `open-decision.ts` and both `tasks tick --decision` (`tasks.ts:663-669`) and `tickDecisionTasks` use them; `tasks tick` keeps its own box-writing loop because it also merges `--tasks` and `--green`, which is the one decision rule shared, so judged met. Gap 3: `recoveryTarget` in `step-table.ts:261` is the one copy, called by `decisions route` (`decisions.ts:1224`) and `verificationRecovery` (`status.ts:485`); it sits beside `resolveDecisionTarget` rather than inside it, judged met because the UPDATE's aim (one recovery target in `step-table.ts`) holds. Gap 4: `gateRerunPause` calls `gateRerunAtCounts` (`summary.ts:425`).
- `counters.ts` imports `SOURCE_PATHS` from `open-decision.ts` but does not re-export it; it was never exported before and nothing imports it from `counters.ts`, so no gap.
- Task 5: the workflow text meets its shape checks (`workflow-shape.test.ts`, `counter-prose-audit.test.ts`, `question-option-format.test.ts`, `debug-ci-evidence.integration.test.ts`, `instructions.test.ts`, `instructions-sources.test.ts`, `agent-text-ceiling.test.ts`, `status-holes.test.ts`, `cli-doc.test.ts` pass) and `pnpm bkit:text:ceiling check` exits 0 (workflows 56117, committed ceiling). It is left off `Tasks` for the three gaps below. Fix hints: removing the extra blank line at `bkit-build.md:350` (or re-running `upgrade`, `instructions:sync` and `trackers.test.ts -u`) closes gap 1; `graph:refresh` reads staged files, so stage the engine sources before `pnpm bkit:graph:refresh` for gap 2.
- Not run here: `pnpm bkit:gate:static` (caller forbids `bkit:gate:*` scripts) and the scratch-consumer install (this verifier does not install).
- Observation, not a gap: `bkit-build.md:113` (header **Limits**) still names `bkit counters grant` as how an answer's allowance is given; the grant now runs inside `decisions route` via `grantLoopAllowance`. Outside the Decision Pause steps the plan names; propose separately.
- Test-first audit (`build-tests-green-1-2.md`): `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; all 24 planned tests red then passed. No `Taken over`, `Updated tests`, `Already landed` sections and no `null` fixable to decide.
- Derived Test Matrix: every row maps to a `TEST FIRST` test whose file is in its task's DONE WHEN. Documentation Updates: `.bkit/core/.bkit/workflows.md`, `.bkit/core/.bkit/cli.md`, `.bkit/instructions.md`, `scripts/gate/bkit-text-ceiling.json` and `docs/testing.md` changed in the diff; `docs/capabilities.md` / `DETAILS.md` changed but still drift (gap 2); the `.bkit/instructions.md` drift line is stale (gap 1).
- Observability: new refusals use `CommandError` with the `[bkit-decisions]` prefix like the existing verbs. No gap.
- The blank-line mirror drift is not appended to `docs/failures.jsonl`: the caller allows edits to this artifact only.
- Load rule: every test run started after a separate `uptime` reading under 8 (8.53 waited, then 6.26, 7.98, 6.71, 7.25); one chained `uptime && vitest` call was refused by the permission classifier and not run.

## Identified Gaps Log

Gaps: 3
TASK 5: `.bkit/core/workflows/bkit-build.md` has a blank line at :350 (between Decision Pause step 6's last route bullet and step 7) that the rendered mirrors, the none-tracker snapshot and `.bkit/instructions.md` do not carry, so DONE WHEN checks fail: `.bkit/core/engine/tools/instructions-coverage.test.ts` `the repo > has no coverage findings` (`commit-only-your-files`: drift `bkit-build:484` does not hold "--only-if-dirty-tracked --scope=core --mode=commit"; the line is now :485), `.bkit/core/engine/render/trackers.test.ts` `none render baselines > bkit-build: the none render matches its baseline byte for byte` (snapshot mismatch at the same blank line), `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exits 1, and `node dist/cli.js check` exits 1 with DRIFT DETECTED (6 writes: `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.bkit/version`) — Fixable: true
TASK 5: `pnpm bkit:graph:check` exits 1 — `docs/capabilities.md` is not what this tree produces: the remediation's engine changes (open-decision 61 to 62 symbols, step-table 17 to 18, tasks 23 to 22, commands 2230 to 2231, new tasks/status/decisions edges into open-decision and step-table) were not re-registered; `DETAILS.md` shares the same generated counts — Fixable: true
TASK 5: required verification not done or not recorded — no fresh scratch Git consumer install with the built CLI and all five host flags (including `--opencode=openrouter`), no inspection of each host's rendered Build/Debug workflow or CLI help there, no consumer `check` zero-drift result, and no command/footprint evidence in a Build verification artifact; `pnpm bkit:gate:static` is also not recorded as run (the remediation log lists both as "Not run") — Fixable: true
