Verdict: PASS

<!-- verdict:end -->

# Build Plan Tests

## Test Log

SOURCE — TASK 11: SIGINT and SIGTERM held during the cleanup, exit 128+signal from .bkit/core/engine/commands/ci/ci.ts:252
SOURCE — TASK 11: a path under a file is not free from .bkit/core/engine/commands/workflow/plans.ts:737
SOURCE — TASK 11: the printed restore command, `git -C …` with `checkout-index`, from .bkit/core/engine/commands/workflow/plans.ts:769
SOURCE — TASK 11: files are listed in `git ls-tree` order, so build-run-1/test.log moves last, from .bkit/core/engine/commands/workflow/plans.ts:888
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a stop while the files are put back leaves every file complete`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune brings back a file with a tab in its name`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a failed prune leaves the status clean under core.autocrlf`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune changes nothing and says so when the first file cannot be moved`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a file that cannot go back stays in the prune folder and is named with it`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune names the folder of an earlier killed run and leaves it`
WROTE — TASK 11: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `prune prints the command that brings the files back when it cannot restore them`
SETUP — TASK 11: `prune prints the command that brings the files back when it cannot restore them`: the fake git refuses only the commit, after putting a file where the log folder was; the test undoes that after the run; assertions unchanged
SETUP — TASK 11: `prune deletes nothing when the temporary folder cannot be made`: the read-only folder is the checkout's Git folder instead of TMPDIR; assertions unchanged; red now
SETUP — TASK 11: `prune --all names the files of both failures when the commit fails after a later deletion`: the refused commit puts a file where the log folder of 11-closed was, undone after the run, because a fake git can no longer stop a restore; assertions unchanged; red now
SETUP — TASK 11: `prune names a path that is filled while the files are restored`: the path is filled by a patched fs.renameSync just before the first move back; assertions unchanged; red now
SETUP — TASK 11: `prune names a path left alone after a failed deletion`: same patched fs.renameSync; assertions unchanged; red now
SETUP — TASK 11: helper `interrupt` takes an optional condition to wait for before SIGINT; `a stop during the commit hook leaves no uncommitted deletion` calls it as before
NOTE — TASK 11: `a stop while the files are put back leaves every file complete` failed 10 of 10 repeated runs on the current code, each with a cut-off big/0.log reported as "something else is there now"
