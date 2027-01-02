Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1316-build-takeover-gaps-plan.md

**Q1 — Plan review:** Do you accept the build plan with all five tasks, with the smaller Task 5 of Q29, and every protected edit listed below? The plan has one group, five tasks and ten tests written first. Task 5 lets a build go on when the check after a task group fails only on tests that a later group's open task names. It is one condition in `loops.ts`. One other failing test, a failure without a named test or a cut-off list starts a repair round as today. Check two assumptions first. One: a failure that names no test, such as a type error inside a planned test, is not solved, so one of the two ledger rows behind Task 5 stays open. Two: a check that stops at its first failing step can hide a second failure until the later group's check, the whole-feature check or the full test run. `Accept` also approves these changes:
Sensitive-file changes:
- `.bkit/core/engine/commands/workflow/open-decision.ts`: count a `Fix now` takeover group as pending, and hold `planTakeovers`, moved from `tests.ts` (Task 1; Q6 A).
- `.bkit/core/engine/commands/workflow/tests.ts`: import and re-export `planTakeovers` (Task 1), and add `plan-check --input` with the problem kind `accepted` (Task 3; Q6 A).
- `.bkit/core/engine/commands/workflow/loops.ts`: one condition. `loops next --loop=verify` prints `continue` instead of `fix` when the group's verify is clean and its gate failed only on tests that open tasks of later groups name or take over (Task 5; Q29).
- `.bkit/core/workflows/bkit-build.md`: Step 9 sub-step 2 and the Decision Pause's unfixable gaps name `test-wrong` (Task 2; Q6 A), and Step 4 passes `--input` after a conversion (Task 3; Q6 A).
- `.bkit/core/prompts/bkit-build-plan-verify.md`: log a wrong planned test as `test-wrong`, once as fixable and the second time for the owner (Task 2; Q29).
- `.bkit/core/prompts/bkit-build-plan-tests.md`: correct a `test-wrong` test without loosening an expectation (Task 2; Q29).
- `.bkit/core/prompts/bkit-build-plan-gaps-remediate.md`: skip a `test-wrong` gap (Task 2; Q29).
- `.bkit/core/prompts/bkit-build-plan-convert.md`: copy the accepted conditions word for word (Task 3; Q29).
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the three new planned tests of Tasks 2 and 3, with every existing assertion kept (Q29).
- `.bkit/instructions.md`: the matching lines of the workflow and prompt edits above.
- The installed copies, the snapshot `bkit-build.none.txt`, `.bkit/version` and `dist/`: only what the repo's own commands rebuild from the edits above.
A) Accept — the plan and the listed protected edits are accepted and the build moves on to Step 5
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):

> Q29 A

Typed in the manager's chat, and relayed by the manager of run #1147. Question: https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360, with the addition https://github.com/cbartens/bkit/issues/1316#issuecomment-8205219659.
