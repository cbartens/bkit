Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md` (CONCERNS, 9 gaps, Tasks: 7) and `build-plan-gaps-remediate-2-1-log.md` (9 fixed, prompts ceiling BLOCKED, then raised to 83455 in commit `ac90638a4`).
- `build-plan-verify-2-2.md` (CONCERNS, 3 gaps, Tasks: 9, 10), pause `build-decision-1-2.md` (Q2-Q4, each `B) Fix now`) and `build-plan-gaps-remediate-2-2-log.md` (3 fixed plus manager items 1 and 2).
- `build-plan-verify-2-3.md` (CONCERNS, 2 gaps, Tasks: 8, 9, 10), pause `build-decision-1-3.md` (Q2-Q3, each `B) Fix now`) and `build-plan-gaps-remediate-2-3-log.md` (2 fixed plus the manager-directed debug gate line). Both attempt-3 gaps are closed in the current tree; see Notes.
- Group 1's `build-decision-1-1.md` (owner answered B on 2026-12-10) is context for the ceiling.

## Notes

- Tests run in this worktree: `question-option-format.test.ts`, `counter-prose-audit.test.ts`, `ship-invariants.test.ts`, `agent-wording.test.ts`, `owner-wait-rows.test.ts`, `workflow-shape.test.ts`, `decisions.test.ts` (7 files, 789 of 789 passed); `ship-verdict.integration.test.ts`, `counters.test.ts`, `instructions.test.ts` (3 files, 235 of 235 passed); `.bkit/core/engine/render/trackers.test.ts` (2 failed, 107 passed: the two logged gaps). `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing, exit 0. `pnpm bkit:text:ceiling check`: "ok — prompts 83455, workflows 56688", exit 0. Not run: `pnpm build`, `bkit check`, `bkit upgrade` (Task 12, group 3).
- Attempt-3 gaps closed: `.bkit/core/.bkit/workflows.md` Step 8, 10 and 12 rows, § Decision Pause intro and Try again bullet now route a used-up limit to the Decision Pause with the recommendation taken when `ask` is false or headless; the debug Local discovery loop ends "soak attempts used up → Loop Question" and the Step 3 row "used up → Loop Question (`LOOP_LIMIT`; `LOOP_ASK` false records `A) Stop` and hands over)"; `bkit-build.md:898` and `:1220` now read "Exhausted fix/test loop sent to the Decision Pause". A grep of the index and of `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` for a used-up / exhausted limit routed to the Failure Path finds only the hard-blocker headless route, the challenge `--round` refusal and unrelated budgets. `.bkit/workflows.md` matches its source below the managed marker, and the `.claude`, `.cursor`, `.opencode`, `.agents/skills` and `.agents/plugins` mirrors carry the new gate lines.
- The attempt-3 fix cut 8 words from `.bkit/core/workflows` and lowered `scripts/gate/bkit-text-ceiling.json` workflows from 56696 to 56688 (the gate's own shrink record; the `reason` field still carries the earlier text). Lowering needs no owner, keeps the total equal to its ceiling as the runbook's Instruction meter asks, and serves `Fewer tokens`. No gap.
- The two logged gaps are stale render baselines left by the attempt-3 wording edits. Process step 6 exempts a red test only when the group gate runs it: `bkit-gate-changed.mjs` selects by `vitest related` (`trackers.test.ts` imports only `./trackers`, which imports only a type from `../install/manifest.js`, unchanged) and by `git grep -F` for changed paths and basenames (no hit in `trackers.test.ts`), so the group gate would not catch them.
- Test-first audit `build-tests-green-2-4.md`: Enforced true, Verdict PASS, Gaps 0, Unproven 0; no `Taken over`, `Updated tests` or `Already landed` section.
- No existing-test edits since attempt 3 (the remediation commit `1c4b7cc2d` touched no test file). No `test-loosened` gap.
- TASKS 8, 9 and 10 satisfied, unchanged since attempt 3 (their `DONE WHEN` tests green).
- TASKS 6 and 7 meet their `DONE WHEN` tests and their route descriptions now agree, but stay off the `Tasks` line until the render baselines they left red are refreshed.
- Documentation Updates rows owned by this group: `.bkit/instructions.md` done (sync check clean); `.bkit/core/.bkit/workflows.md` done for Tasks 6-8; `.bkit/core/.bkit/prompts.md` and `.bkit/core/docs/templates/bkit-plan.md` done.

## Identified Gaps Log

Gap count: 2
TASK 6: `.bkit/core/engine/render/trackers.test.ts` `none render baselines > bkit-build: the none render matches its baseline byte for byte` — red: the attempt-3 fix reworded the gate lines `.bkit/core/workflows/bkit-build.md:898` and `:1220` to "Exhausted fix/test loop sent to the Decision Pause", but `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt:813` and `:1135` still hold "asked in a session, or sent to the Failure Path". The group gate does not select this test (no changed file is imported by it or named in it: `git grep -F` for the changed paths and basenames finds no hit in `trackers.test.ts`), so it would stay red until the holistic run. Refresh the baseline from the current render so the test passes — Fixable: true
TASK 7: `.bkit/core/engine/render/trackers.test.ts` `none render baselines > bkit-debug: the none render matches its baseline byte for byte` — red: the attempt-3 fix reworded the Loop Question gate line `.bkit/core/workflows/bkit-debug.md:210`, but `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt:183` still holds "Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up". Same gate-selection reason as the TASK 6 line. Refresh the baseline from the current render so the test passes — Fixable: true
