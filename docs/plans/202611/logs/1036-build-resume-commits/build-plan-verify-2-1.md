Verdict: PASS
Failures: 0
Fixable: false
Tasks: 3, 4, 5, 6, 7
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

None

## Notes

Group 2 (TASKs 3-7, challenge round 1 findings) judged against `build-diff-2-1.md`, which changes `.bkit/core/engine/commands/workflow/worktrees.ts` (`setAside`, `carryLeftovers`), its integration test and the rebuilt `dist/commands/workflow/worktrees.js`; no file in the brief's Constraints list is touched.

- TASK 3: the patch is built with `git diff-index --cached --binary -p --no-renames --no-ext-diff --no-textconv --no-color HEAD`, and the read-back check runs `git apply --cached --check --whitespace=nowarn`. Satisfied.
- TASK 4: `carryLeftovers` lists `git diff --cached -z --name-only --no-renames HEAD`; `setAside` copies index-only entries (staged content, or a removal) into the scratch index so the patch keeps them; the record `git add` result is checked; the commit runs `git --literal-pathspecs commit -m ... -- <record>`. An index-only leftover is now set aside and logged. Satisfied.
- TASK 5: entries ending in `/` are dropped from the leftover list before `setAside`, logged as left in place, and kept out of `carriedAside`; the untracked loop is wrapped in `try`/`catch` returning `{ error }`. Satisfied. A remaining edge, not gated here: after that catch the tracked leftovers are already restored, so exit 9 relies on a tracked record file (normally the failed run's `status.jsonl`) blocking the rebase. When every leftover left is untracked, the rebase starts and setup exits 0. The open LOW deferral `1036-build-resume-commits-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-815` covers the same root cause. It does not satisfy or block TASK 5, because the DONE WHEN's failure (the throw with no JSON) is gone.
- TASK 6: `ls-tree` `ok` is checked before the first `restore`, `rm --cached` or `fs.rmSync`; the `rm --cached` result in the untracked loop is checked. Satisfied (same untracked-only exit-code edge as TASK 5, same deferral).
- TASK 7: the commit is limited to the record pathspec; `rm --cached -f` means a staged-then-edited new file is no longer refused, and a refusal returns `{ error }`; `carriedAside` = `rest`, which never holds a record path. Satisfied.
- Tests: `pnpm exec vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts -t "build: "` gave 18 passed, 66 skipped, including all seven group 2 tests; the whole file then gave 84 passed (84), so no existing test in it broke. The full suite runs in the holistic gate.
- Derived Test Matrix: rows for TASKs 3-7 each map to one task's `TEST FIRST` field (the DONE WHEN text describes the behaviour, not the test title); the test-first audit (`build-tests-green-2-1.md`: Enforced true, Gaps 0, Unproven 0) proves each red then green. No Taken over, Changed by a code step, Updated tests or Already landed sections.
- Observability: new failures log through the existing `[bkit-worktrees]` stderr `log` with the reason, per `docs/observability.md` § prefixes.
- Documentation Updates: every row belongs to TASK 2 (group 1, done); group 2 adds none.
- No decision records (`build-decision-*.md`) and no gap-remediation logs were supplied; `build-plan-current.md` is absent.

## Identified Gaps Log

None

