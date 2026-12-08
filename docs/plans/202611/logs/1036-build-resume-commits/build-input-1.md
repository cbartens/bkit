## Session Prompt — this run's, newer than everything below

#1036 publish=false

## Issue description — oldest

### Narrative

When a build fails, its worktree is left as it was, uncommitted edits included. On the next run, `bkit worktrees setup` resumes the worktree. Before it rebases onto `dev`, `carryLeftovers` (`.bkit/core/engine/commands/workflow/worktrees.ts`, lines 571-626, called at line 1373) commits everything left in the tree as `chore({FID}): carry the failed build record left uncommitted bkit`. It stages with `addAllButCopied` (line 476), which is `git add -A` less the copied `.env` entries, so source and test edits ride in that commit with the run's logs.

Some of those edits are ones the engine refused. `bkit steps finish` exits 11 and writes no step row when a code step changed a planned test (a test the plan names for a task, which the tests step recorded failing before any code). The refused edit stays in the tree for the agent to put back. If the run fails instead, the next resume commits it.

Build 1028 hit this. Run 1 failed at Step 9 (Plan Gaps Remediate), group 2, after `steps finish --step=build-plan-gaps-remediate` exited 11 twice. The resume's carry commit (`7d2640504`, replayed by the rebase as `c4b327d2d` on `feat/1028-gate-fails-workflow`) then committed the refused fix: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` (45 lines changed) and `scripts/gate/bkit-text-ceiling.mjs` (11 lines), next to the plan, the logs and `.bkit/friction.jsonl`. Run 2's group 3 tests step was then refused twice for the edit to "raise at a terminal shows the old and new ceilings and writes only after the typed confirmation". The engine compares that test with the lines recorded at its red. The re-asked tests agent compared it with `HEAD`, saw no change, because the carry commit had moved `HEAD` past the red, and changed nothing. The workflow's own re-ask (`.bkit/core/workflows/bkit-build.md` line 720) tells it to put the test back "as it was committed", which after the carry is the refused version. The run failed a second time, and the friction row `1028-resume-carries-refused-test-edits` in that worktree's `.bkit/friction.jsonl` records it.

Once done, the carry commit holds the failed run's record only: the feature's log folder, its plan and design files, and the ledger files. Every other leftover is saved as one patch in the feature's outbox (`.git/bkit-outbox/{FID}/`, outside the tree, where `dropped-logs/` already goes), then taken out of the tree, and setup names each path and the patch. A refused edit never lands in a commit, so `HEAD` and the recorded red agree again, and the step that redoes the work starts from the last finished step's tree.

### Success Criteria

- A build resume whose worktree holds edits outside the run's record commits only the record, and its carry commit's file list holds no other path.
- Each tracked file outside the record is back at `HEAD`'s content after setup, and each untracked one is gone from the tree.
- One patch under `.git/bkit-outbox/{FID}/set-aside/{time}/leftovers.patch` holds every set-aside change, untracked files included, and `git apply` of it on the pre-carry `HEAD` gives back the tree as the failed run left it.
- Setup prints `carriedAside` (the set-aside paths) and `asidePatch` (the patch path, or null), and logs one line naming them.
- A resume whose leftovers are record-only behaves as today: one carry commit, `carriedAside` = `[]`, `asidePatch` = null.
- `.bkit/core/.bkit/workflows.md` describes the record-only carry and the set-aside patch.

### Edge Cases

<!-- prettier-ignore -->
| Scenario | Expected Behavior |
| --- | --- |
| Leftovers are logs, plan and ledger rows only | Committed as today; nothing set aside. |
| A refused step left a test file and a source file edited | Both set aside in one patch; record committed; tree clean apart from the copied entries. |
| An untracked new source file | Copied into the patch, then removed from the tree. |
| The owner edited the plan by hand and did not commit | The plan is record, so it is committed. |
| The owner edited a source file by hand and did not commit | Set aside like any other leftover; the log line and `asidePatch` name it, so nothing is lost. |
| A failed ship left a doc edit (`a.txt` in the existing test) | Set aside; the next ship's update-docs step writes it again. |
| The patch cannot be written (outbox not writable) | Nothing is set aside or committed; setup exits 9 as for a refused carry commit, naming the reason. |
| Only the copied `.env` entries differ | Not leftovers (unchanged); nothing committed or set aside. |
| `debug` and `ship` resumes | Unchanged: neither calls `carryLeftovers` (lines 1356 and 1367). |

### Derived Test Matrix

<!-- prettier-ignore -->
| Test description | Type | Target file |
| --- | --- | --- |
| build: a resume after a refused step commits the run record only and sets the source edits aside | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |
| build: an untracked source file left by a failed run is set aside and removed from the tree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |
| build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |
| build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases | Integration | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` |

### Tasks

<!-- bkit:group 1 start -->
### TASK GROUP 1: Carry the record, set the rest aside

<!-- bkit:task 1 start -->
- [ ] **TASK 1:** Commit only the run's record on a resume, and save every other leftover as a patch
  - **UPDATE:** `carryLeftovers` in `.bkit/core/engine/commands/workflow/worktrees.ts` (lines 571-626): after the `dropped` step, split the leftovers into record paths (`docs/plans/{month}/logs/{FID}/**`, `docs/plans/{month}/{FID}-plan.md`, `docs/plans/{month}/{FID}-design.md`, and each `file` in `APPEND_LEDGERS` from `.bkit/core/engine/ledgers/telemetry.ts` line 403) and the rest; write the rest as one binary patch (tracked changes plus untracked files) to `{outbox}/set-aside/{time}/leftovers.patch`, next to the existing `dropped-logs/` folder; restore each tracked path to `HEAD` and remove each untracked one; stage the record paths only, in place of `addAllButCopied(wt)` at line 618; return `aside` and `patch` next to `sha` and `dropped`
  - **UPDATE:** the `worktrees setup` output in the same file: add `carriedAside` and `asidePatch` next to `carriedSha` / `carriedDropped` (lines 1142-1144 and 1453-1454)
  - **UPDATE:** `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`: the new cases inside `describe("bkit worktrees setup — mint (resume)")` (line 569); the case at line 744 now expects `a.txt` set aside, back at `HEAD`'s content and named in `carriedAside`
  - **DONE WHEN:** `pnpm vitest run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts` passes, and `pnpm build && git add dist/` has run
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: a resume after a refused step commits the run record only and sets the source edits aside` fails on the carry commit holding the edited test and source file
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: an untracked source file left by a failed run is set aside and removed from the tree` fails on the untracked file being committed
    - `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` `build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree` fails on no patch being written
<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->
- [ ] **TASK 2:** Describe the record-only carry
  - **UPDATE:** `.bkit/core/.bkit/workflows.md`: the `resumed` row of the worktree-setup mode table (line 1364): the carry commit holds the run's record only, every other leftover goes to `set-aside/{time}/leftovers.patch` in the outbox (`carriedAside`, `asidePatch`); drop "an uncommitted tree … is committed first" as the whole-tree rule
  - **DEPENDS ON:** 1
  - **DONE WHEN:** no line in `.bkit/core/.bkit/workflows.md` says a resume commits the whole uncommitted tree, and `pnpm tsx .bkit/core/engine/cli.ts upgrade` has re-rendered `.bkit/workflows.md`
  - **TEST FIRST:** n/a — docs only
<!-- bkit:task 2 end -->
<!-- bkit:group 1 end -->

### Open Questions & Assumptions

- Assumption: the record is the log folder, the feature's plan and design files and the `APPEND_LEDGERS` files. `carryOwnBook` in `.bkit/core/engine/commands/workflow/workflows.ts` (line 591) already defines a run's own record for the Failure Path from a shared checkout (log folder plus ledger rows); this issue adds the plan and design files because a refused finish writes takeover tasks into the plan (`addTakeoverTasks`, `.bkit/core/engine/commands/workflow/tasks.ts` line 359), and the next run needs them.
- Assumption: setting edits aside is better than refusing the resume, because "Runs finish unattended" and the patch keeps every byte. A refused resume would stop for the owner on every failed run that left code behind.
- Not confirmed from the code: that a resume re-runs the step whose finish was refused. Build 1028's run 2 went to the takeover group (group 3), not back to Step 9 of group 2. With this change the set-aside fix would then be missing, and the next verify round (Step 8 or Step 10) would find the same gap again and fix it. The build should check this path and say what it found.
- The owner should confirm that a failed ship's leftover doc edits are set aside too (the existing test at line 744 changes). The other choice is a carry that keeps today's whole-tree commit after a failed ship only, which is a second rule.
- `.bkit/core/workflows/bkit-build.md` line 720 says "back as it was committed". After this change `HEAD` holds no refused edit, so the sentence is no longer wrong. Rewording or removing it belongs to [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002), which removes the pasted re-ask sentences.

Removes: committing a failed run's source and test edits in the resume's carry commit (`addAllButCopied(wt)` at `.bkit/core/engine/commands/workflow/worktrees.ts` line 618), and the `workflows.md` sentence that the whole uncommitted tree is committed.

### Breaking Changes & Naming

`bkit worktrees setup` gains two output fields, `carriedAside` and `asidePatch`, named after `carriedSha` / `carriedDropped`. The outbox gains `set-aside/{time}/`, named after `dropped-logs/{time}/`. No workflow reads the new fields. No migration: the change applies from the next resume, and the outbox lives in `.git/`.

### Out of Scope

- How the planned-test lock refuses edits, and the takeover (#1002).
- The Failure Path's handover from a `dev` / `main` / detached checkout (`carryOwnBook`), which already carries the record only.
- Re-applying the patch automatically.

### References

- `.bkit/core/engine/commands/workflow/worktrees.ts` `carryLeftovers` (lines 571-626), `addAllButCopied` (line 476), `hasLeftovers` (line 481), resume path (lines 1356-1393)
- `.bkit/core/engine/commands/workflow/workflows.ts` `carryOwnBook` (line 591)
- `.bkit/core/engine/commands/workflow/steps.ts` code-step lock (lines 1332-1490) and tests-step lock (lines 1512-1545)
- `.bkit/core/workflows/bkit-build.md` Step 7 sub-step 5 re-ask (line 720)
- `.bkit/core/.bkit/workflows.md` worktree-setup mode table, `resumed` row (line 1364)
- Friction row `1028-resume-carries-refused-test-edits` (in the `1028-gate-fails-workflow` worktree's `.bkit/friction.jsonl`)
- Commit `7d2640504` (rebased as `c4b327d2d`) on `feat/1028-gate-fails-workflow`
- [#1028 — Gate fails when workflow and prompt text grows past its record](https://github.com/cbartens/bkit/issues/1028), failure comments of 2026-11-17 20:57 and 21:04 UTC
- [#1002 — Build: one planned-test lock instead of four mechanisms](https://github.com/cbartens/bkit/issues/1002)

## Issue comment — posted 2026-11-19T20:06:21.000Z

**The owner answered the open question in the issue body on 2026-11-20: one rule. A failed ship's leftover doc edits are set aside too.**

The question was the fourth point under "Open Questions & Assumptions": whether a build resume also sets aside doc edits that a failed ship left in the worktree, or keeps today's whole-tree commit after a failed ship only.

- **Decided:** every leftover outside the run's record is saved in the patch and taken out of the tree, whichever workflow left it. The next ship's update-docs step writes the doc edit again.
- **Not chosen:** a second rule that keeps the whole-tree commit after a failed ship.

So the plan in the issue body stands as written, including the edge-case row "A failed ship left a doc edit (`a.txt` in the existing test): set aside", and the existing test at `worktrees.integration.test.ts` line 744 changes as TASK 1 says.

Recorded in `docs/decisions.jsonl` under the key `1036-build-resume-sets-aside-every-leftover-outside-the-run-record`, on local `dev`, not pushed yet. No code changed yet; the build starts next.
