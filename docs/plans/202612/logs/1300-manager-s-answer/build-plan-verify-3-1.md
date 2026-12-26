Verdict: CONCERNS
Failures: 1
Fixable: true
Tasks: 6, 7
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

- Mode: Group. Judged Tasks 5, 6 and 7 against `build-diff-3-1.md` (HEAD `24ed696a2`). The brief has no `Deviations`.
- Tests run under the private TMPDIR: `open-decision.test.ts`, `ask-point-authority.test.ts`, `decisions.test.ts` and `summary.test.ts` — 4 files, 480 tests passed, none skipped. All 19 `TEST FIRST` tests of the group pass, as do `refuses --reason as an unknown flag`, `a manager answer in a managed run reaches the build summary` and `a manager Accept is listed as assumed, not confirmed by you, at ship`.
- `node dist/cli.js decisions apply --help` lists `manager` in `--by`, the `--step`, `--goal` and `--reason` flags, and exit code `7`. `node dist/cli.js check` exited 0. `pnpm exec tsx .bkit/core/engine/tools/cli-doc.ts` (no `--write`) exited 0, so `.bkit/core/.bkit/cli.md` matches the flag specs.
- `dist/` was not rebuilt (no build in this step). Instead I read the `dist/` hunks in the diff against the source hunks: `decisions.js`, `open-decision.js`, `plan-blocks.js`, `summary.js` and `settings.js` carry the same changes.
- Test-first audit (`build-tests-green-3-1.md`): `Enforced: true`, 1 gap. The Task 5 `delete-still-referenced` gap for `SEVERITY` is no gap. Every hit is a reference to the new `SEVERITY` export in `plan-blocks.ts` (imported by `summary.ts` and `open-decision.ts`), which is a different declaration from the deleted module-private one in `summary.ts`, and that declaration is gone. The report has no `Taken over`, `Unproven`, `Updated tests` or `Already landed` sections.
- Task 7's code step added `EXIT_OWNER_ONLY` to the existing exit-code list test in `decisions.test.ts`. It only adds an expectation.
- Derived Test Matrix rows for Tasks 5-7 (lines 156-174) each map to a `TEST FIRST` test named in that task's `DONE WHEN`. No error-logging path in this group falls under `docs/observability.md`. The group has no `Documentation Updates` row of its own beyond the `cli.md` regeneration, which is done; the other rows belong to Task 10 (group 4).
- Decision records `build-decision-1-1.md` to `build-decision-1-3.md` cover groups 1 and 2 and the plan review. None of them accepts the Task 5 gap.
- Task 5 is not satisfied: its tests pass and `summary.ts` imports `SEVERITY`, but `whoMayAnswer` reads the challenge task block with a hand-written regex, not through `parsePlanBlocks` as its UPDATE field says. Closing the gap means changing planned test fixtures, which needs a tests-step takeover (Fixable: true).

## Identified Gaps Log

TASK 5: `whoMayAnswer` in `.bkit/core/engine/commands/workflow/open-decision.ts` (lines 1231-1238) finds the challenge task with its own `<!-- bkit:task N start -->...end -->` regex and a separate `**Fixable:** true` regex over the raw plan text, instead of reading the task block through `parsePlanBlocks` as the Task 5 UPDATE field and the Reuse Inventory row ("reuse `parsePlanBlocks`") require; the hand regex ignores code fences and group membership, so it can match a task marker that `parsePlanBlocks` would not count. Fix: look the task up in `parsePlanBlocks(text).tasks` and read `SEVERITY` and `**Fixable:**` from its `text`; the planned fixtures `whoPlan` in `.bkit/core/engine/commands/workflow/open-decision.test.ts` and `writePlan` in `.bkit/core/engine/commands/workflow/decisions.test.ts` write task blocks with no `<!-- bkit:group N start -->` wrapper, which `parsePlanBlocks` does not count, so the tests step must add a group wrapper to them through a takeover task — Fixable: true
