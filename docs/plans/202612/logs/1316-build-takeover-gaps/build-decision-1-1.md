Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md

**Q1 — Plan review:** Do you accept the build plan with all five tasks, including the new Task 5 and every protected edit listed below? The plan has one group, five tasks and ten tests written first. Task 5 lets a build go on when the check after a task group fails only on tests that a later group clears. It needs one protected file more than Q28 names: `loops.ts`, because that file starts the first repair round, before `decisions.ts` is reached. Check two assumptions first. One: a failure that names no failing test, such as a type error inside a planned test, still starts a repair round, so one of the two ledger cases that Task 5 closes is only partly solved. Two: a check that stops at its first failing step may hide a second failure until the later group's check, the check of the whole build or the full test run. `Accept` also approves these changes:
Sensitive-file changes:
- `.bkit/core/engine/commands/workflow/open-decision.ts`: count a `Fix now` takeover group as pending, and hold `planTakeovers`, moved from `tests.ts` (Task 1; Q6 A).
- `.bkit/core/engine/commands/workflow/tests.ts`: import and re-export `planTakeovers` (Task 1), and add `plan-check --input` with the problem kind `accepted` (Task 3; Q6 A).
- `.bkit/core/engine/commands/workflow/decisions.ts`: the gate re-run compares the failing tests with later groups' tests and prints the route to the next group (Task 5; not decided, Q28).
- `.bkit/core/engine/commands/workflow/loops.ts`: `loops next` prints `continue` instead of `fix` for a group gate whose every failing test a later group's open task names or takes over (Task 5; not decided, and not named in the issue or in Q28).
- `.bkit/core/workflows/bkit-build.md`: Step 9 sub-step 2 and the Decision Pause's unfixable gaps name `test-wrong` (Task 2; Q6 A), and Step 4 passes `--input` after a conversion (Task 3; Q6 A).
- `.bkit/core/workflows/bkit-build.md`: Step 8 follows the route of a red that only a later group clears, and the last group runs a group gate when an earlier group passed tests on to it (Task 5; not decided, Q28 names one more step here).
- `.bkit/core/prompts/bkit-build-plan-verify.md`: log a wrong planned test as `test-wrong`, once as fixable and the second time for the owner (Task 2; not named in Q6 A).
- `.bkit/core/prompts/bkit-build-plan-tests.md`: correct a `test-wrong` test without loosening an expectation (Task 2; not named in Q6 A).
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: skip a `test-wrong` gap (Task 2; not named in Q6 A).
- `.bkit/core/prompts/bkit-build-plan-convert.md`: copy the accepted conditions word for word (Task 3; not named in Q6 A).
- `.bkit/instructions.md`: the matching lines of the workflow and prompt edits above.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the three new planned tests of Tasks 2 and 3, with every existing assertion kept.
- The installed copies, the snapshot `bkit-build.none.txt`, `.bkit/version` and `dist/`: only what the repo's own commands rebuild from the edits above.
A) Accept — the plan and the listed protected edits are accepted and the build moves on to Step 5
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked
