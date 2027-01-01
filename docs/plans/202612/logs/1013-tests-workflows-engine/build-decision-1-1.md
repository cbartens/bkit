Question: PLAN_REVIEW
From: plan
Pause step: 4
Plan: docs/plans/202612/1013-tests-workflows-engine-plan.md

**Q1 — Plan review:** Is this plan ready to build as written? After each test round, bkit will read the result from its own record of that test run instead of being told it by the agent, and a fix round will count as progress when a test that failed in the round before now passes. Accepting also approves the plan's breaking changes marked as new: on the four test steps of build and debug, `bkit steps finish` refuses `--verdict`, `--scope`, `--field=scope=...` and `--failures`, and `build-group-gate` needs `--group`. The plan marks no assumption to check first. Accepting approves exactly these changes to protected files:
Sensitive-file changes:
- `scripts/gate/bkit-text-ceiling.json`: the `workflows` count goes down to the new word count, written only by `pnpm bkit:text:ceiling lower`. No count is ever raised.
- `.bkit/core/engine/commands/workflow/steps.ts`: `steps finish` reads verdict, scope and failures from the `test-run` row on the four test steps, refuses the override flags and a missing or malformed row there, and requires `--group` on `build-group-gate`.
- `.bkit/core/engine/commands/workflow/counters.ts`: `loopProgress` compares failing test names with the previous comparable round, and `trendLine` and the `codeChanged` help text name that round.
- `.bkit/core/workflows/bkit-build.md`: Steps 8, 10 and 12 drop the test-step `--verdict`, `--scope` and `--failures` flags and their holds, and Step 12 drops the ``Decide `TEST_VERDICT` `` block and keeps its exit routing.
- `.bkit/core/workflows/bkit-debug.md`: Step 3 sub-step 2's `steps finish` call drops `--verdict`, `{FAILURES_FLAG}` and `--scope`, with the sentence that defines `{FAILURES_FLAG}`.
- `.bkit/instructions.md`: the clauses `workflow-failures-flag`, `workflow-test-scope-decide` and `workflow-test-verdict-fail` go, `bkit-debug`'s lines of the last two become local entries, and `pnpm instructions:sync` updates the entries of the files edited here.
- `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`: the assertions that require the removed flags and the ``Decide `TEST_VERDICT` `` block now require their absence, and one new check pins the exit routing.
- `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts`: the round helper finishes rounds without the removed flags, and one new multi-round test covers it.
- `.bkit/core/engine/commands/workflow/steps.test.ts`, `.bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts`, `.bkit/core/engine/commands/workflow/review.integration.test.ts`: test-step finishes rely on a recorded `test-run` row instead of passing the removed flags, and `steps.test.ts` gains Task 1's new tests.
- `.bkit/core/engine/commands/workflow/counters.test.ts`: Task 2's new tests, and existing expectations moved to the previous-round comparison and wording.
- `.bkit/core/.bkit/workflows.md`: the two facts Task 4 names, in § Ask points and § Local gate scripts.
- `.bkit/core/.bkit/authoring.md`: the quoted loop question in § Workflows Only, no rule changed.
- `.bkit/core/.bkit/cli.md`: the `steps finish` help text that `pnpm cli:sync` regenerates.
- `.bkit/core/engine/render/__snapshots__/bkit-build.none.txt`: the matching Build lines.
- `.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt`: the matching Debug lines.
- `.claude/commands/bkit-{build,debug}.md`, `.cursor/commands/bkit-{build,debug}.md`, `.opencode/commands/bkit-{build,debug}.md`, `.agents/skills/bkit-{build,debug}/SKILL.md`, `.agents/plugins/bkit/skills/bkit-{build,debug}/SKILL.md`: the rendered host copies of both workflows.
- `.bkit/workflows.md`, `.bkit/authoring.md`, `.bkit/cli.md`: the installed copies of the three `.bkit/core/.bkit/` files above.
- `.bkit/version`: the managed hashes of the re-rendered copies.
- `dist/commands/workflow/steps.js`, `dist/commands/workflow/counters.js`: compiled from the two engine changes above.
A) Accept — the item is recorded as accepted and the build moves on
B) Stop — the run stops and hands over; the next run resumes here
Recommended: none — only you can approve a sensitive-file change
Default if unanswered: the run waits for you; the run stops when nobody can be asked

Owner (2026-12-30):
> Q2 A
