Verdict: PASS
Failures: 0
Fixable: false
Tasks: 7, 8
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

- **TASK 7:** `landVerb` in `.bkit/core/engine/commands/workflow/branches.ts` exits 17 when the landed commit cannot be read or is not an ancestor of `origin/dev`, or when the document is missing there.
  - Both checks come before the body scan, the transport cross-check and the `close-transport` row. The message names the commit or the document, and with `--merged-sha` it says that the value has to be the real merge commit.
  - The four other causes of exit 18 (body scan error, skip token, cross-check, work missing from `dev`) are unchanged. The help text of exits 17 and 18 matches the code.
  - No workflow file changed. In `close-squash.integration.test.ts` only the expected exit and its comment changed, and the case with exit 3 stays.
  - **One exception in the code:** when the fetch after this call's own direct push fails, the check reads the pushed commit instead of `origin/dev`. This keeps the existing promise that a failed fetch after a direct landing stays exit 0.
- **TASK 8:** `mergeDevIntoPrBranch` now also pushes when the branch holds a merge of `dev` that `origin/{branch}` lacks, and it returns without a push when there is none.
  - The push comes after the first refused merge try of the re-run and before the next try. The planned test expects that order.
  - No test asserts that a branch with nothing to push is not pushed. That half of `DONE WHEN` was checked by reading the code.
- **Tests run in this check:** each file ran once via `pnpm bkit:test:file` and passes: `branches-sync.test.ts` 117, `close-squash.integration.test.ts` 27. The test-first audit has no gaps, and all four planned tests are red, then passed.
- **Not run:** `pnpm build`, `cli.ts upgrade`, `pnpm bkit:check:dist` and the full gate suite. The `dist/` diff matches the source diff by reading.
- **Discovered bug, outside both `DONE WHEN` fields, for the challenge round:** the new `holdsUnpushedDevMerge` fetches `origin/{branch}` just before the `--force-with-lease` push. A commit that only the remote PR branch holds then no longer refuses the push and is overwritten. `landPr` without `--pr` already had the same pattern. It was read in the code, not reproduced, and is recorded in `docs/failures.jsonl` as `land-pr-fetch-before-push-defeats-force-with-lease` (MEDIUM).
- **Documentation:** both `Documentation Updates` rows belong to TASK 6. `.bkit/core/.bkit/workflows.md` stays correct on exit 18, but it does not list the new causes of exit 17. No task asks for that.
- **Decision records:** `build-decision-1-2.md` holds the owner's answer "Q148 B.1", which TASK 7 carries out (`by: owner`, not assumed, `approvedSensitive: null`). The edits to `branches.ts` and `close-squash.integration.test.ts` are authorised by the plan's `Sensitive-file changes` list, which names both under that answer. The manager of run #1147 relayed the answer.

## Identified Gaps Log

None

