Verdict: PASS
Failures: 0
Fixable: false
Tasks: 14, 15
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

None. This is attempt 1 of group 4. Group 3 attempts (`build-plan-verify-3-4.md` to `build-plan-verify-3-6.md`) left these two tests to group 4 and logged no group 3 gap for them.

## Notes

- The group diff (`build-diff-4-1.md`) holds no source changes outside `docs/plans/**`. The code that makes both tests pass landed earlier in `.bkit/core/engine/install/project-docs.ts` (commit b8e3dd389, group 3 remediation). Judged against the codebase as it is now.
- Task 14 satisfied: `.bkit/core/engine/install/project-docs.test.ts` `updates in-tree map links and registers one canonical index row` passes (run by this verifier with `-t`: 1 passed, 47 skipped).
- Task 15 satisfied: `.bkit/core/engine/install/project-docs.test.ts` `rejects symlink escape unreadable and concurrently changed migration inputs` passes (run by this verifier with `-t`: 1 passed, 47 skipped).
- The whole file also passes: `project-docs.test.ts` 48/48. The test file is unmodified in the working tree (`git status` shows only log files).
- The code behind the rewritten assertions exists in `project-docs.ts`: the `skipped` list (`listConsumerMarkdownFiles`, sorted into `report.skipped`) and the origin remote lookup (`git config --get remote.origin.url`, with a `.git/config` fallback) used to rewrite only links to this repository.
- Observability: a skipped Markdown file produces a `console.warn` that names the files (`project-docs.ts:1212` area), so skipped inputs are not silent.
- Test-first audit (`build-tests-green-4-1.md`): Enforced true, Verdict PASS, 0 gaps, 0 unproven. Both tests are in the `Taken over` section (recorded `red` after the rewrite, `passed` now). That is no gap on its own. Each rewritten test is judged against its task's `DONE WHEN` and passes. There is no `Updated tests` section, so nothing was loosened.
- Derived Test Matrix and Documentation Updates: no rows belong to Tasks 14 and 15 beyond the two named tests. Both are covered.
- No decision record was needed for this group.

## Identified Gaps Log

None
