Verdict: CONCERNS
Failures: 2
Fixable: true
Tasks: 19
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 9

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

`build-plan-verify-9-1.md`: `CONCERNS`, 3 gaps, all closed. `build-plan-verify-9-2.md`: `PASS`; the group gate then failed on `slop`, and the manager-directed fix `238087ab2` removed the comparison of a kept branch.

## Notes

Task 19 meets its `DONE WHEN`. Both gaps are LOW and concern wording, not code: one ledger row and one sentence in `docs/testing.md`. They are logged because leftovers of the removed comparison and the wording of that file were part of the check.

How it was checked: the current `dist/cli.js` ran in scratch repositories with a bare remote, an offline package runner and a `gh` stub that always fails. The script stopped its own `branches land` process with SIGTERM, and once with SIGKILL. The build of `2a49d9747` ran the same probes. `dist/` equals a fresh compile of `branches.ts` and `worktrees.ts`. `close-squash.integration.test.ts` and `branches-sync.test.ts` pass (136 of 136). `bkit ci slop` reports 0 findings, and the word limit check passes with `bkit-text-ceiling.json` unchanged.

Real stops, for a plan close and a design close, each followed by a re-run:

<!-- prettier-ignore -->
| Stopped | Left behind | Re-run, current build | Re-run, `2a49d9747` |
| --- | --- | --- | --- |
| Install in the main checkout | branch and worktree gone | exit 0, the landed commit, nothing pushed | exit 17, "nothing landed" |
| Install in the main checkout, uncommitted file in the worktree | branch and worktree kept | exit 0, one bookkeeping commit, branch and file kept | the same |
| Right after the push to `dev` | branch and worktree kept | exit 0, one bookkeeping commit, then both removed | the same |
| Right after the push, uncommitted file in the worktree | branch and worktree kept | exit 0, one bookkeeping commit, branch and file kept | the same |
| After the worktree removal | branch kept | exit 0, one bookkeeping commit, then the branch removed | the same |
| After the local branch deletion | both gone | exit 0, the landed commit, nothing pushed | exit 17, "nothing landed" |
| Install in the throwaway checkout, before the push | nothing landed yet | exit 0, lands normally | the same |

The bookkeeping commit changes only `.bkit/issues.jsonl` and `docs/roadmap.md`.

Compared with `2a49d9747`, with paths, commit ids and times normalised, these had the same exit code, output and content on `dev`:

- 9 first closes: plan and design, each with and without an uncommitted file; a code file in the branch; a refused `dev` push; no ownership marker; `dev` moved meanwhile; a plan after a design landing.
- 12 kept branches: nothing new; a new status row, log doc, plan text or code file; roadmap lines reordered, repeated or removed; a removed ledger row; the plan edited on `dev` later; and two with a clean worktree. New plan text, a later plan edit on `dev` and a code file stop at exit 17 with the branch kept.
- `--pr --merged-sha` with the branch kept: exit 0 with nothing new, exit 18 with a new doc.
- No branch and no landing: exit 17.

What a kept branch's new roadmap note does, the same in both builds, on a full roadmap:

- With the shipped `.gitattributes` (`docs/roadmap.md merge=union`), a new, reordered or repeated note reaches `dev`, also after a stop right after the push. A reordered note appears there twice.
- Without that setting, a new note beside one already landed is dropped, because the squash keeps `dev`'s side of a conflict. With a clean worktree the branch is then deleted, and no message says so. Any landing has this rule, and the design and plan workflows make no hand-written roadmap commit after a landing, so it is not counted against `DONE WHEN`.
- A removed note stays on `dev`.

With the branch gone, `--pr --merged-sha` reports the landing (exit 0; earlier exit 18).

Texts and leftovers:

- The code, the `land` help, both `cli.md` copies, both `workflows.md` copies, the `DONE WHEN` and the matrix rows state the decided rule. `docs/testing.md` does too, apart from the second gap.
- `devHoldsBranch`, `carriesInOrder`, `handLines`, `pruneOnly` and their imports are gone from source and `dist/`. `worktrees.ts` equals its `2a49d9747` version, so `committedLines` is private again. The four tests are removed and one is added.
- Other ledger rows naming `devHoldsBranch` are older versions of rows since updated, closed or superseded.

Limits seen, no gap:

- After a stop during the install, the re-run finds local `dev` level and does not repeat the install, so dependencies can stay incomplete without a hint. The sync has always done nothing when `dev` is level.
- After a stop between the local and the remote branch deletion, `origin/feat/{FID}` stays, as with the earlier build.
- The help for exit 10 still says "(nothing landed)", while the message at run time correctly says that it cannot tell.
- With the branch gone and the doc later removed on `dev`, the re-run stops at exit 18 and names the missing doc (earlier exit 17).

Records:

- This report judges `238087ab2`. Its first version, with one gap, was committed in `de65020a9` before the check was finished, and `37d67daeb` then worked on that gap. The second gap and the roadmap note results were added afterwards.
- Test-first audit: `Enforced: true`, 0 gaps, 0 unproven, nothing loosened. The removed and rewritten tests are not planned `TEST FIRST` tests; the manager's decision covers them.
- The owner's plan approval covers only wording changes in `branches.ts`. The caller classes this group's edits there as ordinary engine work and reports them to the manager.
- Not checked: the decision's wish to name it in the plan's revision comment. The plan file holds no such comment, and the tracker was not read.
- Taken as decided by the caller: `.husky/pre-push`, `docs/capabilities.md`, the manual Steps 1 to 4 and the `849-` deferral rows. The group gate was not run here.

## Identified Gaps Log

TASK 19: `docs/knowledge.jsonl` key `noton-dev-empty-is-not-proof-a-branch-has-nothing-to-land` — leftover of the removed comparison: the row is still `ACTIVE`, and its `remediation` tells agents to compare roadmap and ledger lines with `devHoldsBranch` in `branches.ts` before treating a kept branch as landed. That function is gone, and a kept branch is never treated as landed. Append an update that retires the row or drops that advice, as was done for `line-set-comparison-misses-reorder-and-repeat` — Fixable: true
TASK 19: `docs/testing.md` row `close-squash.integration.test.ts` — it says that a kept branch landing again "carries a new status row, doc, roadmap line or removed ledger row", but for the roadmap line and the removed ledger row the test checks only that a new `plan DONE` commit is on `dev`. In that fixture, which has no `merge=union`, the roadmap line `- by hand` does not reach `dev`. Say that these two cases check only that the branch lands again; the test itself stays unchanged by the manager's decision — Fixable: true
