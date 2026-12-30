Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 4: JSON report fields (dryRun, features, skipped, commit) from .bkit/core/engine/commands/workflow/plans.ts:1047
SOURCE — TASK 4: restore error text 'could not restore' from .bkit/core/engine/commands/workflow/plans.ts:728
SOURCE — TASK 4: fake git subcommand 'commit' and write-back 'checkout' from .bkit/core/engine/commands/workflow/plans.ts:725
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune deletes nothing or restores everything while the index lock is held`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failing commit restores the files even when the index lock is left behind`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune prints the command that brings the files back when it cannot restore them`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a folder that cannot be removed leaves no uncommitted deletion`
WROTE — TASK 4: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune reports a commit that landed although git ended with an error`
SOURCE — TASK 5: fake gh issue read, existing FAKE_GH from .bkit/core/engine/commands/workflow/plans.integration.test.ts:33
SOURCE — TASK 5: workflow lock line format from .bkit/core/engine/commands/workflow/plans.integration.test.ts:288
SOURCE — TASK 5: skip reason 'a workflow lock is held' from .bkit/core/engine/commands/workflow/plans.ts:811
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all deletes no file before the last issue state is read`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a stop during the commit hook leaves no uncommitted deletion`
WROTE — TASK 5: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all skips a feature whose lock is taken while the issues are read`
SOURCE — TASK 6: kept and run file names from .bkit/core/engine/commands/workflow/plans.ts:698
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --fid names leftover uncommitted deletions and does not commit them`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune --all names leftover uncommitted deletions of a feature with nothing else to delete`
WROTE — TASK 6: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune names leftover uncommitted deletions`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune commit does not overwrite a file written after the deletion`
WROTE — TASK 7: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `the prune commit holds deletions only`
WROTE — TASK 8: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune leaves every file in place while the index lock is held`
