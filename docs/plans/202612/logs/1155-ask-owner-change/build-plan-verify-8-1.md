Verdict: PASS
Failures: 0
Fixable: false
Tasks: 20
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 8

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Taken over (`build-tests-green-8-1.md`):** TASK 20 `.bkit/core/engine/tools/instructions.test.ts` `"the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording"` (taken over from TASK 1). Judged against TASK 20's `DONE WHEN`, its `Derived Test Matrix` row, TASK 1's original blob (`552574bdf0d920a90cb04f66059339fc1da821c2`), and TASK 17's code: the only change since TASK 1 is adding `"bkit-debug-failure-reproduce"` to `CARRIERS` (commit `ff1d39a4a`), expanding the checked carrier set from 8 to 9 without loosening or dropping any assertion. It asserts the `Sensitive files` bullet in `.bkit/core/.agents/rules.md:54`, the `sensitive-files` entry and 9-carrier list in `.bkit/instructions.md:684`, verbatim presence in all 9 prompts under `.bkit/core/prompts/` (including `bkit-debug-failure-reproduce.md:46`), and absence of `**CI edits:**` across `.bkit/core/.agents/rules.md`, `.bkit/instructions.md`, and every prompt in `CORPUS`.
- **Verification evidence:** Ran `pnpm exec vitest run --config vitest.unit.config.ts .bkit/core/engine/tools/instructions.test.ts` (unit tier): 146/146 tests passed, including `"the eight carrier prompts hold the Sensitive files rule and no prompt keeps the retired CI edits wording"`. Also verified `.bkit/core/prompts/` contains `**Sensitive files:**` in all 9 carrier prompts and `**CI edits:**` in none.
- **Group diff (`build-diff-8-1.md`):** Empty outside `docs/plans/**`; no edits were needed in group 8 because commit `ff1d39a4a` (group 5, TASK 17) already landed the `CARRIERS` addition, `.bkit/instructions.md` `sensitive-files` carry entry, and `.bkit/core/prompts/bkit-debug-failure-reproduce.md` rule bullet.

## Identified Gaps Log

None
