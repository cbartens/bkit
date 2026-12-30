Enforced: true
Red: 14
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1383-plans-prune-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune deletes nothing or restores everything while the index lock is held" | red | failure: [bkit-plans] could not restore the deleted files from HEAD: fatal: Unable to create '/tmp/bkit-prune-d2LyZC/repo/.git/index.lock': File exists. Another git process seems to be running in this repository, e.g. an editor opened by 'git commit'. Please make sure all processes are terminated then try again. If it still fails, a git process may have crashed in this repository earlier: remove the file manually to continue. : expected [ …(8) ] to deeply equal [] |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failing commit restores the files even when the index lock is left behind" | red | failure: [bkit-plans] could not restore the deleted files from HEAD: fatal: Unable to create '/tmp/bkit-prune-lyTHkz/repo/.git/index.lock': File exists. Another git process seems to be running in this repository, e.g. an editor opened by 'git commit'. Please make sure all processes are terminated then try again. If it still fails, a git process may have crashed in this repository earlier: remove the file manually to continue. : expected [ …(4) ] to deeply equal [] |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune prints the command that brings the files back when it cannot restore them" | red | failure: [bkit-plans] could not restore the deleted files from HEAD: refused by the fake : expected [] to not deeply equal [] |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a folder that cannot be removed leaves no uncommitted deletion" | red | failure: [bkit-install] Unhandled error: EACCES: permission denied, rmdir '/tmp/bkit-prune-RY7WSi/repo/docs/plans/202612/logs/11-done/nested/inner' : expected [ …(5) ] to deeply equal [] |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune reports a commit that landed although git ended with an error" | red | failure: [bkit-plans] could not restore the deleted files from HEAD: error: pathspec 'docs/plans/202612/logs/11-done/build-brief-1-1.md' did not match any file(s) known to git error: pathspec 'docs/plans/202612/logs/11-done/build-diff.patch' did not match any file(s) known to git error: pathspec 'docs/plans/202612/logs/11-done/build-plan-tests-1-log.md' did not match any file(s) known to git error: pathspec 'docs/plans/202612/logs/11-done/build-run-1/test.log' did not match any file(s) known to git : expected 1 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all deletes no file before the last issue state is read" | red | failure: expected [ …(4) ] to deeply equal [] |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a stop during the commit hook leaves no uncommitted deletion" | red | failure: expected [ …(4) ] to deeply equal [] |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all skips a feature whose lock is taken while the issues are read" | red | failure: 11-alpha: expected [] to deeply equal [ 'build-plan-tests-1-log.md', …(3) ] |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --fid names leftover uncommitted deletions and does not commit them" | red | failure: expected '{"dryRun":false,"features":[{"fid":"1…' to contain 'docs/plans/202612/logs/11-done/build-…' |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all names leftover uncommitted deletions of a feature with nothing else to delete" | red | failure: {"dryRun":false,"features":[],"skipped":[],"commit":null} : expected '{"dryRun":false,"features":[],"skippe…' to contain 'docs/plans/202612/logs/11-closed/buil…' |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune names leftover uncommitted deletions" | red | failure: --fid=11-done --dry-run: expected '{"dryRun":true,"features":[{"fid":"11…' to contain 'docs/plans/202612/logs/11-done/build-…' |
| 7 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune commit does not overwrite a file written after the deletion" | red | failure: expected 'build-diff.patch\n' to be 'written by another run\n' // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "the prune commit holds deletions only" | red | failure: expected [ Array(1) ] to deeply equal [] |
| 8 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune leaves every file in place while the index lock is held" | red | failure: [bkit-plans] could not restore the deleted files from HEAD: fatal: Unable to create '/tmp/bkit-prune-wXyfMa/repo/.git/index.lock': File exists. Another git process seems to be running in this repository, e.g. an editor opened by 'git commit'. Please make sure all processes are terminated then try again. If it still fails, a git process may have crashed in this repository earlier: remove the file manually to continue. : expected [] to deeply equal [ 'build-plan-tests-1-log.md', …(3) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/plans.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/plans.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/plans.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/plans.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts (22 tests | 14 failed) 14093ms
   ✓ bkit plans prune --fid (6)
     ✓ prune --fid deletes the run files of one feature in one commit 792ms
     ✓ prune --dry-run lists files and sizes and changes nothing 406ms
     ✓ prune never deletes an untracked or changed file 395ms
     ✓ prune never follows a symbolic link out of the log folder 800ms
     ✓ prune skips a feature with an open worktree or a held lock 1204ms
     ✓ fids find, skills recommend and plans unreviewed answer the same after a prune 2496ms
   ✓ bkit plans prune --all (2)
     ✓ prune --all prunes closed issues only, and an issue-less feature only after a finished ship run 626ms
     ✓ prune --all skips what it could not check and exits 80 515ms
   ❯ bkit plans prune that cannot finish (7)
     × prune deletes nothing or restores everything while the index lock is held 559ms
     × a failing commit restores the files even when the index lock is left behind 490ms
     × prune prints the command that brings the files back when it cannot restore them 454ms
     × a folder that cannot be removed leaves no uncommitted deletion 453ms
     × prune reports a commit that landed although git ended with an error 475ms
     × a failed prune commit does not overwrite a file written after the deletion 437ms
     × prune leaves every file in place while the index lock is held 423ms
   ❯ bkit plans prune while the run goes on (4)
     × prune --all deletes no file before the last issue state is read 560ms
     × a stop during the commit hook leaves no uncommitted deletion 412ms
     × prune --all skips a feature whose lock is taken while the issues are read 586ms
     × the prune commit holds deletions only 631ms
   ❯ bkit plans prune after a stopped run (3)
     × prune --fid names leftover uncommitted deletions and does not commit them 474ms
     × prune --all names leftover uncommitted deletions of a feature with nothing else to delete 451ms
     × prune names leftover uncommitted deletions 448ms

⎯⎯⎯⎯⎯⎯ Failed Tests 14 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > prune deletes nothing or restores everything while the index lock is held
AssertionError: [bkit-plans] could not restore the deleted files from HEAD: fatal: Unable to create '/tmp/bkit-prune-d2LyZC/repo/.git/index.lock': File exists.

Another git process seems to be running in this repository, e.g.
an editor opened by 'git commit'. Please make sure all processes
are terminated then try again. If it still fails, a git process
may have crashed in this repository earlier:
remove the file manually to continue.
: expected [ …(8) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   " D docs/plans/202612/logs/11-closed/build-brief-1-1.md",
+   " D docs/plans/202612/logs/11-closed/build-diff.patch",
+   " D docs/plans/202612/logs/11-closed/build-plan-tests-1-log.md",
+   " D docs/plans/202612/logs/11-closed/build-run-1/test.log",
+   " D docs/plans/202612/logs/12-closed/build-brief-1-1.md",
+   " D docs/plans/202612/logs/12-closed/build-diff.patch",
+   " D docs/plans/202612/logs/12-closed/build-plan-tests-1-log.md",
+   " D docs/plans/202612/logs/12-closed/build-run-1/test.log",
+ ]

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:530:55
    528|
    529|     fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
    530|     expect(uncommittedDeletions(c.root), result.text).toEqual([]);
       |                                                       ^
    531|     expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    532|     expectRunFiles(c.root, "11-closed");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > a failing commit restores the files even when the index lock is left behind
AssertionError: [bkit-plans] could not restore the deleted files from HEAD: fatal: Unable to create '/tmp/bkit-prune-lyTHkz/repo/.git/index.lock': File exists.

Another git process seems to be running in this repository, e.g.
an editor opened by 'git commit'. Please make sure all processes
are terminated then try again. If it still fails, a git process
may have crashed in this repository earlier:
remove the file manually to continue.
: expected [ …(4) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   " D docs/plans/202612/logs/11-done/build-brief-1-1.md",
+   " D docs/plans/202612/logs/11-done/build-diff.patch",
+   " D docs/plans/202612/logs/11-done/build-plan-tests-1-log.md",
+   " D docs/plans/202612/logs/11-done/build-run-1/test.log",
+ ]

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:547:55
    545|     expect(result.code, result.text).not.toBe(0);
    546|     fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
    547|     expect(uncommittedDeletions(c.root), result.text).toEqual([]);
       |                                                       ^
    548|     expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    549|     expectRunFiles(c.root, "11-done");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > prune prints the command that brings the files back when it cannot restore them
AssertionError: [bkit-plans] could not restore the deleted files from HEAD: refused by the fake
: expected [] to not deeply equal []

Compared values have no visual difference.

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:570:39
    568|     expect(runFilesLeft(c.root, "11-done"), result.text).toEqual([]);
    569|     const commands = restoreCommands(result);
    570|     expect(commands, result.text).not.toEqual([]);
       |                                       ^
    571|     // `HEAD` moves before anyone gets to run the command.
    572|     write(c.root, "src/later.txt", "later\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > a folder that cannot be removed leaves no uncommitted deletion
AssertionError: [bkit-install] Unhandled error: EACCES: permission denied, rmdir '/tmp/bkit-prune-RY7WSi/repo/docs/plans/202612/logs/11-done/nested/inner'
: expected [ …(5) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   " D docs/plans/202612/logs/11-done/build-brief-1-1.md",
+   " D docs/plans/202612/logs/11-done/build-diff.patch",
+   " D docs/plans/202612/logs/11-done/build-plan-tests-1-log.md",
+   " D docs/plans/202612/logs/11-done/build-run-1/test.log",
+   " D docs/plans/202612/logs/11-done/nested/inner/test.log",
+ ]

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:602:55
    600|     }
    601|
    602|     expect(uncommittedDeletions(c.root), result.text).toEqual([]);
       |                                                       ^
    603|     expect(result.code, result.text).toBe(0);
    604|     expect(runFilesLeft(c.root, "11-done")).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > prune reports a commit that landed although git ended with an error
AssertionError: [bkit-plans] could not restore the deleted files from HEAD: error: pathspec 'docs/plans/202612/logs/11-done/build-brief-1-1.md' did not match any file(s) known to git
error: pathspec 'docs/plans/202612/logs/11-done/build-diff.patch' did not match any file(s) known to git
error: pathspec 'docs/plans/202612/logs/11-done/build-plan-tests-1-log.md' did not match any file(s) known to git
error: pathspec 'docs/plans/202612/logs/11-done/build-run-1/test.log' did not match any file(s) known to git
: expected 1 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 1

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:619:38
    617|     const result = cli(c, ["plans", "prune", "--fid=11-done"]);
    618|
    619|     expect(result.code, result.text).toBe(0);
       |                                      ^
    620|     expect(result.text).not.toContain("could not restore");
    621|     const head = git(c.root, "rev-parse", "HEAD");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > a failed prune commit does not overwrite a file written after the deletion
AssertionError: expected 'build-diff.patch\n' to be 'written by another run\n' // Object.is equality

- Expected
+ Received

- written by another run
+ build-diff.patch


 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:638:63
    636|
    637|     expect(result.code, result.text).not.toBe(0);
    638|     expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("wr…
       |                                                               ^
    639|     expect(result.text).toContain(taken);
    640|     expect(uncommittedDeletions(c.root), result.text).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > prune leaves every file in place while the index lock is held
AssertionError: [bkit-plans] could not restore the deleted files from HEAD: fatal: Unable to create '/tmp/bkit-prune-wXyfMa/repo/.git/index.lock': File exists.

Another git process seems to be running in this repository, e.g.
an editor opened by 'git commit'. Please make sure all processes
are terminated then try again. If it still fails, a git process
may have crashed in this repository earlier:
remove the file manually to continue.
: expected [] to deeply equal [ 'build-plan-tests-1-log.md', …(3) ]

- Expected
+ Received

- [
-   "build-plan-tests-1-log.md",
-   "build-diff.patch",
-   "build-brief-1-1.md",
-   "build-run-1/test.log",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:653:58
    651|     const result = cli(c, ["plans", "prune", "--fid=11-done"]);
    652|
    653|     expect(runFilesLeft(c.root, "11-done"), result.text).toEqual(RUN_F…
       |                                                          ^
    654|     fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
    655|     expectRunFiles(c.root, "11-done");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune while the run goes on > prune --all deletes no file before the last issue state is read
AssertionError: expected [ …(4) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   " D docs/plans/202612/logs/11-closed/build-brief-1-1.md",
+   " D docs/plans/202612/logs/11-closed/build-diff.patch",
+   " D docs/plans/202612/logs/11-closed/build-plan-tests-1-log.md",
+   " D docs/plans/202612/logs/11-closed/build-run-1/test.log",
+ ]

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:728:62
    726|     const recorded = fs.readFileSync(seen, "utf8").split("\n");
    727|     expect(recorded.filter((line) => line.startsWith("read ")).length)…
    728|     expect(recorded.filter((line) => /^( D|D )/.test(line))).toEqual([…
       |                                                              ^
    729|     expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
    730|     expect(runFilesLeft(c.root, "12-closed")).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune while the run goes on > a stop during the commit hook leaves no uncommitted deletion
AssertionError: expected [ …(4) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   " D docs/plans/202612/logs/11-done/build-brief-1-1.md",
+   " D docs/plans/202612/logs/11-done/build-diff.patch",
+   " D docs/plans/202612/logs/11-done/build-plan-tests-1-log.md",
+   " D docs/plans/202612/logs/11-done/build-run-1/test.log",
+ ]

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:743:50
    741|     const output = await interrupt(c, ["plans", "prune", "--fid=11-don…
    742|
    743|     expect(uncommittedDeletions(c.root), output).toEqual([]);
       |                                                  ^
    744|     expectCommittedOrRestored(c.root, "11-done", before, output);
    745|   }, 90_000);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune while the run goes on > prune --all skips a feature whose lock is taken while the issues are read
AssertionError: 11-alpha: expected [] to deeply equal [ 'build-plan-tests-1-log.md', …(3) ]

- Expected
+ Received

- [
-   "build-plan-tests-1-log.md",
-   "build-diff.patch",
-   "build-brief-1-1.md",
-   "build-run-1/test.log",
- ]
+ []

 ❯ expectRunFiles .bkit/core/engine/commands/workflow/plans.integration.test.ts:437:40
    435| /** Every run file of `fid` is on disk with the content it was committ…
    436| function expectRunFiles(root: string, fid: string): void {
    437|   expect(runFilesLeft(root, fid), fid).toEqual(RUN_FILES);
       |                                        ^
    438|   for (const file of RUN_FILES)
    439|     expect(fs.readFileSync(path.join(root, logRel(fid, file)), "utf8")…
 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:764:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune while the run goes on > the prune commit holds deletions only
AssertionError: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "M	docs/plans/202612/logs/11-closed/build-diff.patch",
+ ]

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:795:63
    793|       .split("\n")
    794|       .filter((line) => line !== "");
    795|     expect(changes.filter((line) => !line.startsWith("D\t"))).toEqual(…
       |                                                               ^
    796|     expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("wr…
    797|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune after a stopped run > prune --fid names leftover uncommitted deletions and does not commit them
AssertionError: expected '{"dryRun":false,"features":[{"fid":"1…' to contain 'docs/plans/202612/logs/11-done/build-…'

- Expected
+ Received

- docs/plans/202612/logs/11-done/build-diff.patch
+ {"dryRun":false,"features":[{"fid":"11-done","month":"202612","files":2,"bytes":47}],"skipped":[],"commit":"4c7bf6c961727acc7204a13c8e1c668ce308ace8"}
+

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:812:27
    810|     const result = cli(c, ["plans", "prune", "--fid=11-done"]);
    811|
    812|     expect(result.stdout).toContain(unstaged);
       |                           ^
    813|     expect(result.stdout).toContain(staged);
    814|     const committed = git(c.root, "log", "--name-status", "--format=",…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune after a stopped run > prune --all names leftover uncommitted deletions of a feature with nothing else to delete
AssertionError: {"dryRun":false,"features":[],"skipped":[],"commit":null}
: expected '{"dryRun":false,"features":[],"skippe…' to contain 'docs/plans/202612/logs/11-closed/buil…'

- Expected
+ Received

- docs/plans/202612/logs/11-closed/build-plan-tests-1-log.md
+ {"dryRun":false,"features":[],"skipped":[],"commit":null}
+

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:834:42
    832|
    833|     for (const file of RUN_FILES)
    834|       expect(result.stdout, result.text).toContain(logRel("11-closed",…
       |                                          ^
    835|     expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
    836|     expect(uncommittedDeletions(c.root)).toEqual(left);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/14]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune after a stopped run > prune names leftover uncommitted deletions
AssertionError: --fid=11-done --dry-run: expected '{"dryRun":true,"features":[{"fid":"11…' to contain 'docs/plans/202612/logs/11-done/build-…'

- Expected
+ Received

- docs/plans/202612/logs/11-done/build-diff.patch
+ {"dryRun":true,"features":[{"fid":"11-done","month":"202612","files":3,"bytes":66}],"skipped":[],"commit":null}
+

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:850:34
    848|       const run = args.join(" ");
    849|       const result = cli(c, ["plans", "prune", ...args], { FAKE_GH_CLO…
    850|       expect(result.stdout, run).toContain(left);
       |                                  ^
    851|       expect(restoreCommands(result), `${run}\n${result.text}`).not.to…
    852|       expect(exists(c.root, left), run).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/14]⎯


 Test Files  1 failed (1)
      Tests  14 failed | 8 passed (22)
   Start at  22:45:18
   Duration  14.27s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-soX4xR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
