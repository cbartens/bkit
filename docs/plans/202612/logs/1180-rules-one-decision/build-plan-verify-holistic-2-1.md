Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

7 of 7 plan groups (Group 1: Tasks 1-5; Group 2: Tasks 6-10; Group 3: Tasks 11-12; Group 4: Tasks 13-17; Group 5: Tasks 18-20; Group 6: Task 21; Group 7: Tasks 22-25).

## Integration Gaps

0 integration gaps. No engine, workflow, prompt, doc or `dist/` file changed since holistic attempt 1-5 (`git diff --stat ba489e11c..HEAD` touches only `docs/failures.jsonl` and files under `docs/plans/202612/logs/1180-rules-one-decision/`). So the cross-group checks of attempt 1-5 still hold: Task 22 vs Tasks 5 and 17 (engine-issued operation per invocation), Task 23 vs the build route at `bkit-build.md:245,253-254`, Task 24 vs Task 11's corrector `Left` finding, and Task 25 vs every standalone invocation caller.

## Previously Attempted

- Build run 1: `build-plan-verify-holistic-1-1.md` CONCERNS (fixed by `build-plan-gaps-remediate-holistic-1-1-log.md`), `-1-2.md` PASS, `-1-3.md` CONCERNS (fixed by `build-plan-gaps-remediate-holistic-1-3-log.md`), `-1-4.md` PASS, `-1-5.md` CONCERNS with the same 2 matrix gaps logged below. Run 1 then failed: `counters route --name=HOLISTIC_ATTEMPT` was used up (`build-error.md`, `build-handover.md`, failure key `build-1180-holistic-matrix-gaps-exhausted-rounds`).
- This is the first holistic attempt of build run 2. Neither gap was fixed between runs: the plan file's last change is `ba489e11c` (task ticks only).

## Notes

- Partial diff coverage: `tmp/bkit-diff-1180-rules-one-decision.md` shows the 20 largest of 339 files (15684 diff lines since `98b0e2648`). Because no source changed since attempt 1-5, this attempt reran the checks rather than re-reading the full diff.
- Checks run here, at load averages near 19-22:
  - `pnpm bkit:test:file` on the same 15 files as attempt 1-5: 1786 of 1786 passed, exit 0. These cover every `DONE WHEN` / `TEST FIRST` test of Tasks 1-25.
  - `pnpm bkit:text:ceiling check`: "ok — prompts 83543, workflows 56870", exit 0.
  - The no-write `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: 0 bytes, exit 0.
  - `pnpm tsx .bkit/core/engine/cli.ts check`: "0 write(s) would occur", exit 0.
  - `dist/` has no uncommitted change.
  - Not run: `pnpm build`, the fresh scratch install/upgrade and the full `bkit:gate:static-unit-integration`. They are outside this verify mandate, and the holistic gate covers them. No holistic gate has run since group 7 landed.
- Derived Test Matrix rows 121-137 each name a test that exists in exactly one test file. Row 138 names none (logged below).
- Tasks 24 and 25 stay off the `Tasks` line only because of the two matrix gaps below. Their code meets both `DONE WHEN` fields, and their planned tests pass. The fix is plan text in the `Derived Test Matrix` only.
- No test-first audit report was supplied for the holistic scope.
- Decision records: `build-decision-1-1.md` (owner answer B, not assumed) covers the group 1 prompts ceiling raise. `build-decision-1-2.md` and `-1-3.md` cover the group 2 route fixes. `build-decision-1-4.md` (owner answer, design 1) sets the direction for Tasks 13 and 23. None of them accepts a gap logged here.
- Carried over from attempt 1-5, not a gap: the group 7 prompts ceiling raise (83527 to 83543, commit `cda9d05f0`) has no decision file and no `owner-directed-fix` row. `build-handover.md` asks the owner to confirm they ran it.
- Mandatory tasks: every Documentation Updates row is done, as earlier attempts checked, and no doc has changed since. No entry was added to `docs/failures.jsonl`: no code bug or flaky test was found, and the matrix drift already has failure key `build-1180-holistic-matrix-gaps-exhausted-rounds`.

## Identified Gaps Log

Gap count: 2
TASK 25: Derived Test Matrix row at plan line 138, "a standalone invocation named for a shipped subagent carries that agent" (`.bkit/core/engine/commands/workflow/status.test.ts`), names no test that exists (`git grep -lF` finds 0 test files), and it describes the opposite of Task 25's DONE WHEN ("The engine never infers the agent from `--name`"). The planned test is `a standalone invocation named for a shipped subagent without --agent is refused` (`status.test.ts:2060`, Task 25 TEST FIRST), and it passes. Fix: reword the row to the planned test's name and behaviour; no code change — Fixable: true
TASK 24: the planned test `.bkit/core/engine/audits/repo/agent-wording.test.ts` `the decisions corrector reports a stale owner decision as a finding and writes nothing` (`agent-wording.test.ts:415`, Task 24 TEST FIRST at plan line 884) has no Derived Test Matrix row; row 136 covers only the `ledgers.test.ts` refusal test. Behaviour tests come only from matrix rows. Fix: add a matrix row for that test with Task 24; no code change — Fixable: true
