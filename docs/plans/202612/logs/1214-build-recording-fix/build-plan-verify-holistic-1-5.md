Verdict: PASS
Failures: 0
Fixable: false
Tasks: 1, 2, 3, 4
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

3 of 3 (`TASK GROUP 1: Lone fix-task without --by`, `TASK GROUP 2: Challenge round 1 findings`, `TASK GROUP 3: Challenge round 2 findings`). `node dist/cli.js tests plan-check --existence=report --no-packing` on the current plan lists all three groups, 0 problems and 0 existence findings.

## Integration Gaps

0. The engine change (Tasks 1 and 4) and the workflow text (Tasks 2 and 3) agree:

- `.bkit/core/workflows/bkit-build.md` § Decision Pause step 5, Fix now (lines 296-303) holds the answering form `--by=owner --file=… --answer=Q{n}={letter} --fix-task=Q{n}={N}` and the lone form `--file=… --fix-task=Q{n}={N}` with no `--by`, picked by "**If** `decisions answers` already lists `Fix now` → no `--by`; **Else** → the form above:". `apply.run` in `.bkit/core/engine/commands/workflow/decisions.ts` (lines 1109-1148) accepts exactly these two shapes: no `--by` only for a lone `--fix-task`, `--by=owner` refused on the lone form ("--fix-task alone takes no --by…"), and `--answer` without `--by` refused with "--answer needs --by=owner".
- Task 4's hint and the lone branch use the same condition. The hint (lines 1117-1133) names the lone form only when every `--answer`ed item has `by !== null` and a decision starting `Fix now`. The lone branch (line 1225) accepts exactly an item with `by !== null` and a decision matching `/^Fix now\b/`. So a worker the hint sends to the lone form is not refused by it. An in-file `Fix now` with no recorded `by` keeps the plain error, so the worker is not looped between two errors (covered by `--answer with no --by on an in-file Fix now with no recorded by keeps the plain error`).
- `dist/commands/workflow/decisions.js` (lines 773, 896-917) carries the same logic as the source, Task 4's hint included.
- `.bkit/core/.bkit/cli.md` and `.bkit/cli.md` show `--by` as not required, with the summary the spec carries. Task 4 changed no flag spec, and `tools/cli-doc.test.ts` passes.
- `git grep -n -- '--fix-task' .bkit/core/workflows .bkit/core/prompts .bkit/core/.bkit` lists only `bkit-build.md:298` (with `--answer`), `:302` (lone, no `--by`), `:380` (a checklist line) and the catalog lines in `.bkit/core/.bkit/cli.md` and `.bkit/core/.bkit/workflows.md`. No workflow passes `--by` with a lone `--fix-task`.
- Group 3 changed only `decisions.ts`, `decisions.test.ts` and `dist/commands/workflow/decisions.js` (from `git diff --name-only` over the three group 3 commits), so nothing in groups 1 and 2's workflow and mirror output moved.

## Previously Attempted

- `build-plan-verify-1-1.md`: group 1, `PASS`, Tasks 1 and 2.
- `build-plan-verify-holistic-1-1.md`: holistic attempt 1, `PASS`, Tasks 1 and 2.
- `build-plan-gaps-remediate-holistic-1-1-log.md`: fixed the agent-text-ceiling and instructions-coverage gate failures.
- `build-plan-verify-holistic-1-2.md`: holistic attempt 2, `CONCERNS`, 1 gap (Task 2 had one command, not two). `build-plan-gaps-remediate-holistic-1-2-log.md` restored the two commands.
- `build-plan-verify-holistic-1-3.md`: holistic attempt 3, `PASS`, Tasks 1 and 2.
- `build-plan-verify-2-1.md`: group 2, `PASS`, Task 3.
- `build-plan-verify-holistic-1-4.md`: holistic attempt 4, `PASS`, Tasks 1, 2 and 3 (group 3 did not exist yet).
- `build-plan-verify-3-1.md`: group 3 attempt 1, `CONCERNS`, 1 gap (the hint checked `it?.by !== undefined`). `build-plan-gaps-remediate-3-1-log.md` fixed it.
- `build-plan-verify-3-2.md`: group 3 attempt 2, `PASS`, Task 4.

## Notes

- Tests run at a 1-minute load of 1.59: `pnpm exec vitest run` on `decisions.test.ts`, `tools/cli-doc.test.ts`, `audits/workflows/workflow-shape.test.ts`, `render/trackers.test.ts`, `audits/repo/agent-text-ceiling.test.ts`, `tools/instructions-coverage.test.ts` and `tools/instructions.test.ts` gave 7 files passed, 917 tests passed. By name, `decisions.test.ts -t 'fix-task'` ran 9 tests, all passed: Task 1's 7 `TEST FIRST` tests, Task 4's `TEST FIRST` test, and the existing answering-form test. `workflow-shape.test.ts -t 'Decision Pause step 5 takes the lone'` gave 1 passed.
- TASK 1 satisfied: the 3 matrix tests and the 4 updated tests pass, `cli-doc.test.ts` passes, `docs/testing.md:977` names "`--fix-task` alone with no `--by`, and refused with `--by`", and `dist/` carries the change. I did not run `pnpm build` or `pnpm cli:sync`, because the agent contract forbids builds. The `dist/` check is a text comparison.
- TASK 2 satisfied: the two commands are in the source. Earlier attempts confirmed them in the render snapshot and every installed copy, and `render/trackers.test.ts` passes again. Group 3 changed none of those files.
- TASK 3 satisfied: step 5 names the If / Else check, and its `TEST FIRST` test passes.
- TASK 4 satisfied: a call with no `--by` and an `--answer` exits 2 with `--answer needs --by=owner` and writes no row. When every answered item already holds a recorded `Fix now` with a set `by`, the error also names the lone form with "no --by and no --answer". Its `TEST FIRST` test passes.
- Derived Test Matrix: Task 1's `DONE WHEN` covers rows 1-3. Rows 4 and 5 are each their task's single `TEST FIRST` test, and each `DONE WHEN` names the behaviour that test asserts. Both pass, and plan-check reports no matrix problem. I judged this covered, as attempt 4 did for row 4.
- Documentation Updates: the `docs/testing.md` and `.bkit/core/.bkit/cli.md` rows are done. The other rows say no change. `docs/observability.md`: the new refusals use the existing `CommandError` usage path (exit 2, text to standard error), so there is nothing new to log.
- No test-first audit report was among the supplied inputs. For reference, `build-tests-green-3-2.md` reads `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0`. It has no `Taken over`, `Updated tests` or `Already landed` sections.
- Decision record `build-decision-1-1.md`: Q1 asked whether to fix Task 4 now. It accepts no gap, and this report relies on none.
- Not a gap: the latest holistic gate log, `build-holistic-gate-1-4.md`, covers group 2's files and predates group 3's changes. The next holistic gate run covers group 3. Its three changed files' tests pass above.
- Carried, not a gap: `--by=headless` or `--by=rerun` with a lone `--fix-task` still ignores the `--fix-task`. The plan's second Open Questions assumption keeps this on purpose, and `docs/deferrals.jsonl` holds the challenge LOW rows (`decisions.ts:1125`, `decisions.ts:1207`).
- Carried, not a gap: the "**If** … → no `--by`; **Else** → the form above:" line ends in a colon that introduces the lone block below it, which is the **If** branch's form. With the "no `--by`" cue it reads correctly. Task 4's hint now also steers a worker who misreads it.

## Identified Gaps Log

None
