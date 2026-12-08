Verdict: PASS
Failures: 0
Fixable: false
Tasks: 14, 15, 16
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 5

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- Group diff (`build-diff-5-1.md`) changes `summary.ts` (`choiceRowsOf`, `stateAtShip`), `bkit-debug.md:146`, the `.bkit/core/.bkit/workflows.md` "Recorded and shown" bullet, the two new tests, and the generated copies: `dist/commands/workflow/summary.js`, the `.claude`, `.cursor`, `.opencode`, `.agents/skills` and `.agents/plugins` `bkit-debug` mirrors, `.bkit/workflows.md`, the `bkit-debug.none.txt` render snapshot and `.bkit/version` hashes. It also appends four LOW challenge deferrals to `docs/deferrals.jsonl`.
- Deviations (`build-brief-5-1.md`): the group follows them. It reads the existing `decision-answer` rows and the `decisionItems` fold, and adds no `auto-decision` row type.
- Task 14: `choiceRowsOf` (`summary.ts:510`) builds its dedupe key from `[workflow, point, artifact ?? file, q, question, chose]`, not from the whole row. The `--fix-task`-alone copy (`decisions.ts:966-971`) drops only `at` and adds `fixTask`, so it gets the same key as the row it copies and lists once. The ship roll-up (`summary.ts:856`) uses the same function. The test also checks that a third row with a different `q` and question still lists as a second line.
- Task 15: `stateAtShip` (`summary.ts:530`) returns `state unknown (no answer settles Q{n} in {file})` when `decision` is null. It returns "Confirmed by you at ship." only when `assumed` is false and `by` is `owner`. Any other unassumed item reads `state unknown (... has no owner answer)`. `DecisionItem.by` and `decision` exist at `open-decision.ts:38,45`. The test asserts that `decisionItems` gives a null decision for the counts-only file, and that the line does not say "Confirmed by you at ship.".
- Task 16: `bkit-debug.md:146` holds `LOOP_ARTIFACT` as `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-diagnose-*.md` / `docs/plans/{YYYYMM}/logs/{FID}/debug-failure-soak-*-log.md`. All five host mirrors and the render snapshot carry the new line (one match each). `git grep 'Hold newest'` outside `docs/plans` finds no copy with the old bare glob. `.bkit/instructions.md` holds no copy of this line; its one `LOOP_ARTIFACT` hit is the sub-step 3 question line, which did not change.
- Test-first audit (`build-tests-green-5-1.md`): `Enforced: true`, `Gaps: 0`, `Unproven: 0`, and all three tests went red then green. There are no Taken over, Updated, Already landed or Unproven sections.
- Commands I ran myself, each test file named on its own:
  - `pnpm -s bkit:test:file .bkit/core/engine/commands/workflow/summary.test.ts`: 112 passed.
  - `pnpm -s bkit:test:file .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts`: 21 passed.
  - `pnpm -s bkit:test:file .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts`: 71 passed. This file is untouched on purpose, per the caller.
  - `pnpm -s bkit:text:ceiling check`: `ok — prompts 79598, workflows 56689`. The workflows figure is below the 56692 ceiling.
  - `node scripts/gate/bkit-check-dist.mjs --ref=HEAD`: exit 0, so `dist/` matches a compile of HEAD.
  - `node dist/cli.js check`: `0 write(s) would occur`, so no mirror drift. It listed 13 advisories, none of them about this change.
  - `pnpm exec tsx .bkit/core/engine/tools/instructions.ts`: exit 0, no output.
- Per the caller, the slop finding in `no-node-modules-symlink.test.ts` is baseline and outside this group's diff.
- Mandatory checks:
  - `Derived Test Matrix` rows 14-16 (plan lines 172-174) each match the test named in that task's `DONE WHEN` / `TEST FIRST`.
  - No existing test broke; all three files pass.
  - Observability: the change adds no new error path.
  - `Documentation Updates`: the group's behaviour change is reflected in the `.bkit/core/.bkit/workflows.md` "Recorded and shown" bullet, and the bullet's rendered copy in `.bkit/workflows.md` matches it.
- Decision record `build-decision-1-1.md` (holistic VERIFY_GAPS Q1, owner answered A) concerns the decisions-ledger entries from the holistic round. It has no bearing on Group 5.

## Identified Gaps Log

None
