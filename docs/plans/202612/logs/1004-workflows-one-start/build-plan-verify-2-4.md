Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7, 8, 9, 10
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

- `build-plan-verify-2-1.md`: CONCERNS with four gaps, in tasks 6, 8, 9 and 10. Fixed in `606476360`.
- `build-plan-verify-2-2.md`: CONCERNS with one gap, in TASK 6, and one noted point. Both fixed in `1e5b3063e`.
- `build-plan-verify-2-3.md`: PASS at `1e5b3063e`. The group gate was then red on one existing test, in all five workflows. Fixed in `13f82f811`.

## Notes

- **Judged:** the group diff at `13f82f811`. I read the code again and ran the named tests. I did not repeat the `dist/cli.js` probes of attempt 3.
- **Change since attempt 3:** confirmed with `git diff 1e5b3063e HEAD`.
  - The only source change is the one assertion in `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`. The other changed files are `.bkit/friction.jsonl`, the plan's TASK 6 checkbox and this run's own logs.
  - `.bkit/core/engine/commands/`, `dist/` and the workflow docs are unchanged, so the probe evidence of attempt 3 still applies.
- **The changed assertion still proves what it proved before.**
  - It used to require that the issue parser reads `promptText`. It now requires two source lines: `namingText` is built from `promptText` and the answered branch, and the parser reads `namingText`. The link from the prompt to the parser is still covered.
  - Without an answered branch, `featureText` returns `promptText` unchanged, so the old behaviour holds there.
  - The old line exists at `e810a2456` and is gone since TASK 6. The two new lines exist at `HEAD` and not at `e810a2456`, so the assertion does tell the two versions apart.
  - The test's name and its other four assertions are unchanged. The brief's `Deviations` allow an existing test to follow an approved edit in this way.
  - Like the old one, it only matches source text. The behaviour is proved by the tests in `workflows.test.ts`.
- **Tasks 6 to 10:** all satisfied.
  - TASK 6: the answered branch replaces the prompt's branch names for the issue, the feature id and, through the feature id, the month. `prompt.md` is not written.
  - TASK 7: `worktrees setup` refuses a named branch when the feature's worktree is on another one, and names both.
  - TASK 8: an option's letter and text pick that option, Stop included. A missing branch is not kept.
  - TASK 9: a Linear or Jira reply without a key gets the question again, and a later reply replaces an issue that could not be read.
  - TASK 10: a reply that names two issues picks none.
- **Planned tests:** all 11 exist and pass. The group removed no line of `workflows.test.ts`.
- **Test-first audit (`build-tests-green-2-4.md`):** enforced, PASS, 0 gaps, 0 unproven.
- **Decision records:** `build-decision-1-1.md` to `build-decision-1-3.md` belong to group 1. None accepts a gap of this group.
- **Word limits:** the group does not change `bkit-text-ceiling.json`.
- **Known and no gap:** the three points for information in `build-plan-verify-2-3.md` still stand, because the code is the same.
- **Group 3:** tasks 11 and 12 were not judged.
- **Tests run, all green:**
  - `workflow-shape.test.ts` with `workflows.test.ts`: 759 passed.
  - `worktrees.test.ts`, `workflows-close.test.ts` and `fids.test.ts`: 483 passed.
  - `workflows.integration.test.ts` with `worktrees.integration.test.ts`: 146 passed, 3 skipped.
  - `conventions.test.ts`, `cli-doc.test.ts` and `summary.test.ts`: 196 passed.
- **Not run:** the full suite, the group gate, `pnpm build` and the typecheck. That `dist/` matches the source was checked only by finding the `featureText` and `namingText` lines in it.

## Identified Gaps Log

None

