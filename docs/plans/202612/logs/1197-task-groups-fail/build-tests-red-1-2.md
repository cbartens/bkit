Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 1, attempt 2

Plan: `docs/plans/202612/1197-task-groups-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" | vacuous | "lower --worktree updates ceilings from unstaged prompt edits without git add" passes at its red, so it proves nothing |
| 7 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" | taken-over | taken over from TASK 1 and passing after its rewrite: changed hands, not proven failing |

## Gaps

- TASK 1 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "lower --worktree updates ceilings from unstaged prompt edits without git add" `vacuous` — "lower --worktree updates ceilings from unstaged prompt edits without git add" passes at its red, so it proves nothing

## Lint output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower keeps the reason of ours when both sides hold the same ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower refuses when both sides raised and the merged total is above the higher side
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick of a raise that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses git am -3 of a raise patch that already landed
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ✓ .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts (67 tests) 42508ms
   ✓ bkit-text-ceiling check (5)
     ✓ check in a shallow clone names the largest files when the record commit is the shallow boundary 448ms
   ✓ bkit-text-ceiling lower and update (19)
     ✓ update with nothing to raise names the other worktree whose total is above its ceiling, with a cd command 563ms
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 388ms
   ✓ bkit-text-ceiling lower on the staged text (13)
     ✓ worktree lower preserves staged defaults and refuses increases 748ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 674ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 511ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 419ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 451ms
     ✓ lower names every counted file whose staged change is not yet committed 506ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 562ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 558ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 687ms
     ✓ update leaves out an unstaged edit and names it as not counted 448ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 455ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 606ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 310ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1973ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 1703ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1472ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 1545ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 1508ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1720ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1690ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1630ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 1418ms
     ✓ lower refuses while a text file is still unmerged 1308ms
     ✓ check and update on a record in a merge conflict name the lower command 1264ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1351ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1448ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 1372ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 1591ms
     ✓ lower refuses a cherry-pick of a raise that already landed 1344ms
     ✓ lower refuses a revert run while a rebase is paused 1444ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 1656ms
     ✓ lower refuses git am -3 of a raise patch that already landed 1782ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ lower counts a staged edit to the rules file 461ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 793ms
     ✓ lower settles a rebase between a record without a rules ceiling and one with it 805ms

 Test Files  1 passed (1)
      Tests  67 passed (67)
   Start at  14:22:07
   Duration  42.76s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-gUbs8d/junit.xml
```
