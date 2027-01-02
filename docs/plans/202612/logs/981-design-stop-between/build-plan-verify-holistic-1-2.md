Verdict: PASS
Failures: 0
Fixable: false
Tasks: 4, 5, 6, 7, 8
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Holistic

## Groups Verified

2 of 2

## Integration Gaps

0. How the two groups work together:

- **Exit 18 and the landed route match (TASK 6 and TASK 7):** both workflows route exit 18 as landed. `landVerb` now returns 18 only after it found the landed commit and the document on `origin/dev`; if either is missing it exits 17, which reaches **Else** and **Failure Path**. No workflow file changed in group 2.
- **Exit 81 can be finished by a re-run (TASK 5 and TASK 8):** the **Commands** contract re-runs the same block. With `--pr`, the re-run pushes the merge of `dev` that the first run left local. Without `--pr`, `landPr` pushes the whole branch again.
- **Repeat command (TASK 5 and TASK 7):** the new exit 17 stops also print `To repeat the landing:`, the prefix that the **Else** route names. With `--merged-sha`, the message before it says that the value has to be the real merge commit.
- **Other callers of `pushToDev` (TASK 4):** `LandLockWait` keeps code `EXIT.NO`, and only `landDirect` turns it into exit 81. The other four calls are unchanged.
- **Generated copies:** the five installed copies and the snapshot of each workflow carry the new routes. The `dist/` diff matches the source diff by reading, group 2 included.

## Previously Attempted

- **Holistic attempt 1** (`build-plan-verify-holistic-1-1.md`): `PASS` for group 1 only. Group 2 was added afterwards from the challenge findings.
- **Group reports:** group 1 ended `PASS` in attempt 2 after one wrong test was corrected; group 2 was `PASS` in attempt 1.
- **Remediation logs:** none exist.

## Notes

- **Tests run in this check:** each file ran on its own via `pnpm bkit:test:file`, and all pass: `land.test.ts` 52, `branches-sync.test.ts` 117, `workflow-shape.test.ts` 465, `instructions.test.ts` 154, `instructions-coverage.test.ts` 38, `instructions-sources.test.ts` 28, `agent-text-ceiling.test.ts` 69, `trackers.test.ts` 110 and `close-squash.integration.test.ts` 27.
- **Other checks run:** `pnpm bkit:text:ceiling check` (workflows 59205, ceiling file unchanged on this branch), the instruction store's check mode and `node dist/cli.js check` exit 0.
- **Not run:** `pnpm build`, `cli.ts upgrade` and `pnpm instructions:sync`, because they write files, and the full gate suite. The holistic gate passed before group 2 was built, so it does not cover TASK 7 and TASK 8.
- **Checked by reading only:**
  - TASK 8: a branch with nothing to push is still not pushed. No test asserts it.
  - TASK 7: when the fetch after this call's own direct push fails, the check reads the pushed commit instead of `origin/dev`. This keeps exit 0 for that case, as TASK 5 requires.
- **Matrix and documentation:** all 12 `Derived Test Matrix` rows have their test in the named task, and both `Documentation Updates` rows are done. `.bkit/workflows.md` does not list the new causes of exit 17; no task asks for it, and the command's help text does.
- **Must be removed before landing, no gap:** `.husky/pre-push` still holds four lines that make pushes of this branch run `bkit:gate:min`. The owner's decision `1147-cloud-branches-push-with-short-checks` allows them, on the terms that they are removed before landing and the full tests run on the owner's computer first. No plan task removes them; two rows in `docs/deferrals.jsonl` record it.
- **Open bug, no gap:** `land-pr-fetch-before-push-defeats-force-with-lease` (MEDIUM, `docs/failures.jsonl`). `bkit branches land` refreshes the remote-tracking ref just before a `--force-with-lease` push, so a commit that only the remote PR branch holds can be overwritten. TASK 8 adds a second place with this pattern. No `DONE WHEN` covers it. It was read in the code, not reproduced.
- **Recorded, no gap:** the LOW findings on the repeat command (among them the lock token that the failure scrub misses) are in `docs/deferrals.jsonl`, and `lock-wait-tests-write-into-outer-lock-status-file` (LOW) is in `docs/failures.jsonl`.
- **Unproven:** TASK 5 `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` is `vacuous` in attempt 2, because the code already existed when the test was corrected. The owner answers it at the end of the build.
- **Decision records:** neither settles a gap here.
  - `build-decision-1-2.md`: the owner's answer "Q148 B.1" (`by: owner`, not assumed), relayed by the manager of run #1147. TASK 7 carries it out.
  - `build-decision-1-1.md`: the manager's `Accept` of the plan review (`assumed: true`; assumed, not the owner's acceptance).
  - Both show `approvedSensitive: null`. The plan's `Sensitive-file changes` list records the owner's approval of the protected source files that the tasks changed.

## Identified Gaps Log

None

