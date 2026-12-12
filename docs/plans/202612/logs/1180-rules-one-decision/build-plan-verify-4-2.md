Verdict: PASS
Failures: 0
Fixable: false
Tasks: 13, 14, 15, 16, 17
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 4

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-4-1.md`: CONCERNS, 3 fixable gaps. TASK 13: the plan Edge Case row was not updated. TASK 13: no test covered the debug/ship `counters grant` branch. TASK 17: no documented route for a direct-chat decision row. Tasks 14, 15 and 16 were judged satisfied.
- `build-plan-gaps-remediate-4-1-log.md` (commit `e99e90001`) reports all 3 gaps fixed. This attempt re-checked each fix below.

## Notes

- Judged against `build-diff-4-2.md` and the worktree at `e99e90001`. The diff also carries group 5's rewrites of three TASK 5 `ledgers.test.ts` tests (`append records step and goal in decided`, `real ledger append refuses supplied attribution without changing bytes`, and the run-summary integration test). Those rewrites belong to tasks 18-20 and were not judged here.
- Ran `.bkit/core/engine/commands/workflow/decisions.test.ts`, `counters.test.ts`, `ledgers.test.ts`, `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` and `workflow-shape.test.ts` at load 6.13: 5 files, 872 tests, all passed. All nine group 4 `TEST FIRST` tests are among them. `pnpm bkit:text:ceiling check` printed `ok — prompts 83527, workflows 56870`.
- Gap 1 re-check: the plan Edge Case row (`docs/plans/202612/1180-rules-one-decision-plan.md:80`) now reads "A resume in a live session asks the stopped question even with `ask` false; a headless resume stops again". This matches `.bkit/core/.bkit/workflows.md:1046`.
- Gap 2 re-check: `counters.test.ts` `grant at an ask:false debug or ship point needs an owner answer after the pause` covers `debug.soak` and `ship.merge`. It checks three cases: refused (`ask-off`) after only an `owner-pause`, granted after an `owner-answer`, and refused on a second grant for the same answer. `bkit-debug.md:179-188` and `bkit-ship.md:834-840` write those `owner-pause` and `owner-answer` rows before `counters grant`.
- Gap 3 re-check: `.bkit/core/.bkit/jsonl.md:100` now tells a direct chat to run `bkit status invocation --standalone=utility --name={name}` first and to append with `--invocation`. I confirmed the flag exists at `.bkit/core/engine/commands/workflow/status.ts:618-619`. I also ran a dogfood test in a scratch git repo with `node dist/cli.js`: the invocation printed `declaredStep` `utility:chat`, and the decision append exited 0 with `by: {workflow: "utility", step: "utility:chat"}` and `decided: {by: "owner", step: 1}`. The same append without `--invocation` exited 8 with "a decision row needs --invocation".
- TASK 17 writer coverage: every route that writes decision rows now passes an invocation. The routes are the build Decision Pause accept, `bkit-plan-update` (apply-review and close), `bkit-debug-failure-remediate` (in build and in debug), the plan-close and design-close owner answers, `bkit-plan-generate` (Context invocation), and `bkit-utility-update-decisions` (standalone utility invocation). Ship goes through `decisions apply --by=owner --confirm`, which uses the engine-internal `decidedBy: "owner"`. All invoked step names are registered in `step-table.ts`.
- Observation, not a gap: the general table in `.bkit/core/.bkit/jsonl.md:172` (§ Who Wrote It) still lists a direct chat's `by.step` as `manual`. That is still correct for non-decision kinds. For decision rows, line 100 now overrides it ("never `manual`"), and the engine refuses a conflicting `by.step` when an invocation is given.
- Observation, not a gap: in `docs/data-schema.md`, the `Ledger decided` sentence ("refuses a decision row without `--invocation` and a supplied `by`") can be misread as one combined condition. `open-decision.ts` calls `headlessRun(process.cwd())` instead of a passed-in cwd. Every CLI call runs from its own cwd, so this behaves the same.
- Test-first audit (`build-tests-green-4-2.md`): `Enforced: true`, PASS, 0 gaps, 0 unproven. It has no `Taken over` or `Updated tests` section. It lists two tests as already landed, with the tests step's reasons:
  - TASK 13 `.bkit/core/engine/commands/workflow/decisions.test.ts` `a resumed pause with nobody to ask stops again on its recorded Stop`: the headless Stop row already read back as the pause's answer, and the test guards the headless half of the owner direction.
  - TASK 13 `decisions.test.ts` `an owner answer settles a pause whose automatic Stop stays listed`: `apply --by=owner` already appended a second row after the automatic Stop, and the test pins that behaviour.
- TASK 13 follows the owner direction in `build-decision-1-4.md` (Q1 = B, design 1). That record sets the direction and accepts no gap. No decision record accepts any gap in this group.
- The text-ceiling raise in commit `047d2ee94` is recorded only in its commit message ("Owner raise: prompts 83518 to 83527, workflows 56688 to 56870"). No decision file records it.

## Identified Gaps Log

None
