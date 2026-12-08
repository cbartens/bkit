Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: 8, 9
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 3

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Test-first audit `build-tests-green-3-1.md`: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`; no `Taken over`, `Unproven`, `Updated tests` or `Already landed` section. No decision record and no earlier verify or remediate log for group 3.
- Checks run in `/Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge`: `pnpm bkit:test:file` on `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` (23:42:27, exit 0, 358 passed), `.bkit/core/engine/tools/instructions.test.ts` (23:42:31, exit 0, 131 passed), `.bkit/core/engine/tools/instructions-coverage.test.ts` (23:43:10, exit 0, 29 passed), `.bkit/core/engine/render/trackers.test.ts` (23:44:11, exit 1, 1 failed: `bkit-build: the none render matches its baseline byte for byte`). `pnpm bkit:text:ceiling check` ok (prompts 79615, workflows 56709), `scripts/gate/bkit-text-ceiling.json` last changed in `639f08b3e`, not on this group. `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` printed nothing and wrote nothing (sync would leave no diff). `node dist/cli.js help` exit 0; `findingGoal` is in `dist/commands/workflow/challenge.js`, which `dist/cli.js` loads. `pnpm bkit:graph:check` exit 0 ("docs/capabilities.md matches a rebuild at a406e8253"). `node dist/cli.js check` exit 1 (drift, see TASK 10 gap). No `bkit tests changed` gate run since the code step's 23:14:50 run; the group gate covers the rest.
- Task 8 and task 9: `DONE WHEN` holds. Step 11 sub-step 5 and the resume path's Open decision step 3 hold `CHALLENGE_TREND`, `CHALLENGE_IN_GOAL_COUNTS` and `CHALLENGE_OVERFLOW_LOCATIONS`; the Decision Pause reads them; `BRIEF_SECTIONS` is exported and step 3 names all four sections; index rows in `.bkit/core/.bkit/workflows.md` and `.bkit/core/.bkit/prompts.md` updated.
- Wording removed beyond the tasks' own lines (Q6 A cuts), judged in scope unless logged: challenge-1 dropped "array indexing" and "zero-length arrays" (still covered by the "Off-by-one errors and boundaries" heading and "empty states") and reworded the null-value vector; challenge-2 dropped the OWASP Top 10 sub-list (vulnerable dependencies stay under Supply chain) and reworded the partial-coverage and auth lines with no change in action; both Findings Log placeholders dropped "one or more" and "(tests, test files)" (the caps stay in Context); plan-convert step 2 names "the clauses above" instead of three clause names, and step 7 dropped the reason sentence "The caller runs the same check..." with the action unchanged; `bkit-build.md` compressed the resume route and Open decision step 3 (same actions), restated sub-step 1's limit sentence, dropped the exit 22 / 23 meaning lines (the reformat messages below still carry both meanings) and dropped "at any severity" (challenge tasks are never `LOW`). Load-bearing: the Findings Log "Empty in the stub" sentence in both challenge prompts (TASK 7 gap).
- The new Decision Pause branch order (overflow, then trend, then else) can fire both of the first two on a round-2 overflow, but the overflow merge prints no `fixTasks`, so the trend branch writes no items there; not logged.
- The three gaps are plan work left undone, recorded here for remediation, so no `docs/failures.jsonl` row was written.
- Documentation Updates rows for this group (`.bkit/core/.bkit/prompts.md`, `.bkit/core/.bkit/workflows.md`, `.bkit/instructions.md`, `CHANGELOG.md`, `docs/capabilities.md`) are done; decision rows `1177-challenge-goal-mark`, `1177-out-of-goal-deferral-reason` and `1177-challenge-round-trend-pause` exist. Every `Derived Test Matrix` row for tasks 7-9 has its test in its task's `DONE WHEN` (the `instructions.test.ts` Static row in task 7's).

## Identified Gaps Log

TASK 7: `.bkit/core/prompts/bkit-build-challenge-1.md`:111 and `.bkit/core/prompts/bkit-build-challenge-2.md`:116 — load-bearing cut: the Findings Log placeholder lost "Empty in the stub, and filled by appending with a Bash heredoc `>>` as the work goes", so Process step 1 ("PENDING in every placeholder") now puts PENDING under Findings Log, no step replaces it, and `steps finish --step=build-challenge` refuses the report (`placeholderLines` in `.bkit/core/engine/commands/workflow/steps.ts`: "PENDING left on line(s)"); restore the sentence (cut words elsewhere to keep `scripts/gate/bkit-text-ceiling.json` unchanged) — Fixable: true
TASK 7: `.bkit/core/prompts/bkit-build-challenge-2.md`:88 (and its `#### bkit-build-challenge-2` entry in `.bkit/instructions.md`) — "Mark `goal: unnamed-attacker` when the plan names no attacker" narrows Success Criteria 4 and the plan Architecture line ("a finding whose attacker the plan does not name"): a plan that names any attacker leaves a finding by a different, unnamed attacker marked `in` and built at `MEDIUM`; reword to the finding's attacker not being named by the plan — Fixable: true
TASK 10: DONE WHEN "bkit check reports no mirror drift" fails — `node dist/cli.js check` (and `pnpm tsx .bkit/core/engine/cli.ts check`) exit 1, "6 write(s) would occur — DRIFT DETECTED": `.claude/commands/bkit-build.md`, `.cursor/commands/bkit-build.md`, `.opencode/commands/bkit-build.md`, `.agents/skills/bkit-build/SKILL.md`, `.agents/plugins/bkit/skills/bkit-build/SKILL.md`, `.bkit/version`; the mirrors and `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt` carry "never a task.   Route:" (three spaces) while `.bkit/core/workflows/bkit-build.md`:1151 has one space, so `.bkit/core/engine/render/trackers.test.ts` "bkit-build: the none render matches its baseline byte for byte" also fails; re-run `pnpm tsx .bkit/core/engine/cli.ts upgrade` and update that snapshot — Fixable: true
