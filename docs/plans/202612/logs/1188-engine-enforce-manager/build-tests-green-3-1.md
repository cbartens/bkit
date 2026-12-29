Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update" | no row | not passed |
| 11 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order" | red | passed |
| 12 | `.bkit/core/engine/ledgers/status.test.ts` "managerUnstickEpisodes preserves numeric episode and all-digit commit values written via status row and tracks row counts" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters" | red | passed |

## Gaps

- Task 10 `not-green` — the named test "committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update" did not run; the report holds "bkit-text-ceiling check > fails above the ceiling and names total, ceiling, grown files and the update command", "bkit-text-ceiling check > passes when a total equals its ceiling", "bkit-text-ceiling check > fails below the ceiling and names the lower command", "bkit-text-ceiling check > names only the files that grew since the record's last commit", "bkit-text-ceiling check > check in a shallow clone names the largest files when the record commit is the shallow boundary", … — Fixable: true — log: TASK 10: `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` `committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update` — not-green — Fixable: true

## Unproven

- Task 10 `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts` "committed workflows ceiling matches origin/dev 56717 without an owner-approved interactive update" — no tests step recorded a red for it (`bkit tests red --group=3`); the owner answers it at the end of the build

## Runner output — `.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts`

```
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 493ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 405ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 356ms
     ✓ lower refuses a folder whose every prompt file is unstaged and names the folder 319ms
     ✓ lower names every counted file whose staged change is not yet committed 429ms
     ✓ lower prints no not-yet-committed note when the index equals HEAD for the counted files 395ms
     ✓ lower prints no not-counted note when a line-ending rule makes disk differ from the index byte for byte 410ms
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 435ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 330ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 458ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1255ms
     ✓ lower settles a rebase conflict between two lowering branches to a record check passes 1317ms
     ✓ lower applies the merge rule to a rebase that carries a raise above ours' ceiling 1045ms
     ✓ lower keeps the reason of theirs when theirs is higher and settles a total below the allowed number to the total 999ms
     ✓ lower keeps the reason of ours when both sides hold the same ceiling 973ms
     ✓ a record checked out from one side but still unmerged is a merge conflict, and lower uses the stages 1213ms
     ✓ lower carries an owner raise on one side through a merge with a lowered other side 1196ms
     ✓ lower refuses a merged total above what both sides allow and leaves the conflicted record unchanged 1346ms
     ✓ lower refuses when both sides raised and the merged total is above the higher side 1385ms
     ✓ lower refuses while a text file is still unmerged 915ms
     ✓ check and update on a record in a merge conflict name the lower command 959ms
   ✓ bkit-text-ceiling on a record conflict that is not a merge or a rebase (8)
     ✓ lower refuses a revert conflict whose merge-rule allowance is above ours' ceiling 1397ms
     ✓ lower refuses a replay that leaves no state file above the ours-only allowance 1113ms
     ✓ lower settles a revert of a raise at ours' ceiling less the lowering theirs carries 969ms
     ✓ lower refuses a revert of a raise whose total sits between that allowance and ours' ceiling 1313ms
     ✓ lower refuses a cherry-pick of a raise that already landed 1237ms
     ✓ lower refuses a revert run while a rebase is paused 1066ms
     ✓ lower refuses a cherry-pick -n run while a rebase is paused 995ms
     ✓ lower refuses git am -3 of a raise patch that already landed 986ms

 Test Files  1 passed (1)
      Tests  58 passed (58)
   Start at  17:59:15
   Duration  29.06s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-GCvufE/junit.xml
```
