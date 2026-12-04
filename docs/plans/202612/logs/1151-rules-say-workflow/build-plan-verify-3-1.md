Verdict: CONCERNS
Failures: 3
Fixable: true
Tasks: none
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

- Brief used: `build-brief-3-2.md`. It matches the plan's current Group 3 (Tasks 6-8). `build-brief-3-1.md` is the earlier Task 6, superseded by the owner's later direction (#1164 out of scope). The test-first audit (`build-tests-green-3-1.md`) lists only the 3-2 tests. The 3-1 test `a gap the fix step refused as forbidden is offered Accept and Stop only` is no longer in `instructions.test.ts`, and no current task names it. Neither brief has a `Deviations` section.
- Test-first audit: `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- `pnpm exec vitest run .bkit/core/engine/tools/instructions.test.ts` passed: 1 file, 127 tests. That covers all three Group 3 tests plus the Task 1, 4 and 5 tests.
- `pnpm exec tsx .bkit/core/engine/tools/instructions.ts` exited 0 and printed nothing. In the source, an empty report with exit 0 means no findings and no stale carriers.
- Task contents that are in place: the `forbids it` item rule at `.bkit/core/workflows/bkit-build.md:214` and its shared copy in `.bkit/instructions.md`. The reworded `gate-opt-out-forbidden` and `forbidden-step-blocked` clauses in all six carrier prompts. The `Fix code not gates` bullet in `.bkit/core/.agents/rules.md`, with the old text moved to the `retired` block. The `bkit upgrade` re-render of `.agents/rules.md`, `.claude/`, `.codex/`, `.cursor/`, `.opencode/`, `.agents/plugins` and `.agents/skills`. No engine code, pass record or diff check was added.
- Why every task is still open: `pnpm bkit:text:ceiling check` printed `ok — prompts 79615, workflows 56709`. It passes only because the execute step raised both ceilings in `scripts/gate/bkit-text-ceiling.json`. The plan sets the limits at prompts 79590 and workflows 56689, and forbids a raise in its Task 8 UPDATE line and in its Open Questions assumption. That makes this one root cause logged against all three tasks. It is fixable because the plan already decides the fix: trim the wording. The execute log (`build-plan-tasks-3-log.md`) does not mention the raise.
- Observation, not a gap: Task 6's UPDATE also asks the item to say that the answer comes from the owner, or from the manager in a `/bkit-manage` run. The added line does not say this. Task 6's DONE WHEN does not require it.
- No decision record covers Group 3. `build-decision-1-1.md` is the challenge answer that produced this group's direction, and it accepts no gap.

## Identified Gaps Log

Gap count: 3 (one root cause: `scripts/gate/bkit-text-ceiling.json` was raised instead of trimming the new wording to fit)
TASK 6: `.bkit/core/workflows/bkit-build.md` — DONE WHEN unmet: workflows text total is 56709 (`pnpm bkit:text:ceiling check` prints `ok — prompts 79615, workflows 56709` only because the workflows ceiling in `scripts/gate/bkit-text-ceiling.json` went 56689 -> 56709); the task requires at or under 56689 with no net words added, trimming words elsewhere in the Decision Pause section — Fixable: true
TASK 7: six `fix-code-not-gates` carrier prompts — DONE WHEN unmet: prompts text total is 79615, over the 79590 limit; `pnpm bkit:text:ceiling check` passes only because the prompts ceiling went 79501 -> 79615; trim the new guard wording (or other prompt wording) by at least 25 words — Fixable: true
TASK 8: `scripts/gate/bkit-text-ceiling.json` — UPDATE says `pnpm bkit:text:ceiling lower` only, never `raise`, and DONE WHEN says prompts at or under 79590 and workflows at or under 56689, never raising; both ceilings were raised (prompts 79501 -> 79615, workflows 56689 -> 56709, reason "1151 Task 6-7: ...") — Fixable: true
