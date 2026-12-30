Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1383-plans-prune-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a stop while the files are put back leaves every file complete" | red | failure: [bkit-plans] git commit failed, nothing was pruned: git ended without a message The other deleted files are restored. Left alone, because something else is there now: docs/plans/202612/logs/11-done/big/0.log : expected [ Array(1) ] to deeply equal [] |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune brings back a file with a tab in its name" | red | failure: expected '\n[bkit-plans] git commit failed, not…' not to match /left alone\|something else\|tab\.log/i |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune leaves the status clean under core.autocrlf" | red | failure: [bkit-plans] git commit failed, nothing was pruned: git ended without a message The deleted files are restored. : expected 'M docs/plans/202612/logs/11-done/buil…' to be '' // Object.is equality |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune changes nothing and says so when the first file cannot be moved" | red | failure: {"dryRun":false,"features":[{"fid":"11-done","month":"202612","files":4,"bytes":83}],"skipped":[],"commit":"8c96d6c2a42052072b5ea61e2abc4e14ee2203e2","leftover":null} : expected +0 not to be +0 // Object.is equality |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a file that cannot go back stays in the prune folder and is named with it" | red | failure: [bkit-plans] git commit failed, nothing was pruned: git ended without a message The other deleted files are restored. Left alone, because something else is there now: docs/plans/202612/logs/11-done/build-diff.patch : expected undefined to be defined |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune names the folder of an earlier killed run and leaves it" | red | failure: expected '11-done\n202612\n59c98a1200a974e29f23…' to contain 'bkit-prune-killed' |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune prints the command that brings the files back when it cannot restore them" | red | failure: [bkit-plans] git commit failed, nothing was pruned: refused by the fake The other deleted files are restored. Left alone, because something else is there now: docs/plans/202612/logs/11-done/build-brief-1-1.md docs/plans/202612/logs/11-done/build-diff.patch docs/plans/202612/logs/11-done/build-plan-tests-1-log.md docs/plans/202612/logs/11-done/build-run-1/test.log : expected [] to not deeply equal [] |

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

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts (34 tests | 11 failed) 24436ms
   ✓ bkit plans prune --fid (6)
     ✓ prune --fid deletes the run files of one feature in one commit 820ms
     ✓ prune --dry-run lists files and sizes and changes nothing 410ms
     ✓ prune never deletes an untracked or changed file 432ms
     ✓ prune never follows a symbolic link out of the log folder 782ms
     ✓ prune skips a feature with an open worktree or a held lock 1167ms
     ✓ fids find, skills recommend and plans unreviewed answer the same after a prune 2569ms
   ✓ bkit plans prune --all (2)
     ✓ prune --all prunes closed issues only, and an issue-less feature only after a finished ship run 768ms
     ✓ prune --all skips what it could not check and exits 80 610ms
   ❯ bkit plans prune that cannot finish (7)
     ✓ prune deletes nothing or restores everything while the index lock is held 570ms
     ✓ a failing commit restores the files even when the index lock is left behind 544ms
     × prune prints the command that brings the files back when it cannot restore them 538ms
     ✓ a folder that cannot be removed leaves no uncommitted deletion 489ms
     ✓ prune reports a commit that landed although git ended with an error 567ms
     ✓ a failed prune commit does not overwrite a file written after the deletion 516ms
     ✓ prune leaves every file in place while the index lock is held 434ms
   ✓ bkit plans prune while the run goes on (4)
     ✓ prune --all deletes no file before the last issue state is read 655ms
     ✓ a stop during the commit hook leaves no uncommitted deletion 557ms
     ✓ prune --all skips a feature whose lock is taken while the issues are read 544ms
     ✓ the prune commit holds deletions only 575ms
   ✓ bkit plans prune after a stopped run (3)
     ✓ prune --fid names leftover uncommitted deletions and does not commit them 459ms
     ✓ prune --all names leftover uncommitted deletions of a feature with nothing else to delete 432ms
     ✓ prune names leftover uncommitted deletions 1787ms
   ❯ bkit plans prune that hits a second failure (6)
     × prune deletes nothing when the temporary folder cannot be made 499ms
     × prune --all names the files of both failures when the commit fails after a later deletion 615ms
     × prune names a path that is filled while the files are restored 472ms
     × prune names a path left alone after a failed deletion 438ms
     ✓ prune --all restores each feature from its own listing when HEAD moves between two 695ms
     ✓ the printed command leaves the index alone when no deletion is staged 505ms
   ❯ bkit plans prune that moves files aside (6)
     × a stop while the files are put back leaves every file complete 2817ms
     × a failed prune brings back a file with a tab in its name 452ms
     × a failed prune leaves the status clean under core.autocrlf 425ms
     × prune changes nothing and says so when the first file cannot be moved 417ms
     × a file that cannot go back stays in the prune folder and is named with it 413ms
     × prune names the folder of an earlier killed run and leaves it 458ms

⎯⎯⎯⎯⎯⎯ Failed Tests 11 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that cannot finish > prune prints the command that brings the files back when it cannot restore them
AssertionError: [bkit-plans] git commit failed, nothing was pruned: refused by the fake
The other deleted files are restored.
Left alone, because something else is there now:
docs/plans/202612/logs/11-done/build-brief-1-1.md
docs/plans/202612/logs/11-done/build-diff.patch
docs/plans/202612/logs/11-done/build-plan-tests-1-log.md
docs/plans/202612/logs/11-done/build-run-1/test.log
: expected [] to not deeply equal []

Compared values have no visual difference.

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:626:39
    624|     expect(runFilesLeft(c.root, "11-done"), result.text).toEqual([]);
    625|     const commands = restoreCommands(result);
    626|     expect(commands, result.text).not.toEqual([]);
       |                                       ^
    627|     // `HEAD` moves before anyone gets to run the command.
    628|     write(c.root, "src/later.txt", "later\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that hits a second failure > prune deletes nothing when the temporary folder cannot be made
AssertionError: expected '[bkit-plans] git commit failed, nothi…' to contain 'mkdtemp'

- Expected
+ Received

- mkdtemp
+ [bkit-plans] git commit failed, nothing was pruned: fatal: Unable to create '/tmp/bkit-prune-PDpxD1/repo/.git/index.lock': Permission denied
+ The deleted files are restored.
+

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:945:25
    943|
    944|     expect(result.code, result.text).not.toBe(0);
    945|     expect(result.text).toContain("mkdtemp");
       |                         ^
    946|     expect(uncommittedDeletions(c.root), result.text).toEqual([]);
    947|     expectRunFiles(c.root, "11-done");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that hits a second failure > prune --all names the files of both failures when the commit fails after a later deletion
AssertionError: 11-closed: expected [] to deeply equal [ 'build-plan-tests-1-log.md', …(3) ]

- Expected
+ Received

- [
-   "build-plan-tests-1-log.md",
-   "build-diff.patch",
-   "build-brief-1-1.md",
-   "build-run-1/test.log",
- ]
+ []

 ❯ expectRunFiles .bkit/core/engine/commands/workflow/plans.integration.test.ts:495:40
    493| /** Every run file of `fid` is on disk with the content it was committ…
    494| function expectRunFiles(root: string, fid: string): void {
    495|   expect(runFilesLeft(root, fid), fid).toEqual(RUN_FILES);
       |                                        ^
    496|   for (const file of RUN_FILES)
    497|     expect(fs.readFileSync(path.join(root, logRel(fid, file)), "utf8")…
 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:972:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that hits a second failure > prune names a path that is filled while the files are restored
AssertionError: expected 'build-diff.patch\n' to be 'written by another run\n' // Object.is equality

- Expected
+ Received

- written by another run
+ build-diff.patch


 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:986:63
    984|
    985|     expect(result.code, result.text).not.toBe(0);
    986|     expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("wr…
       |                                                               ^
    987|     expect(result.text).toContain(taken);
    988|     expect(uncommittedDeletions(c.root), result.text).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that hits a second failure > prune names a path left alone after a failed deletion
AssertionError: expected 'build-diff.patch\n' to be 'written by another run\n' // Object.is equality

- Expected
+ Received

- written by another run
+ build-diff.patch


 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1009:63
    1007|
    1008|     expect(result.code, result.text).not.toBe(0);
    1009|     expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("wr…
       |                                                               ^
    1010|     expect(result.text).toContain(taken);
    1011|     expect(uncommittedDeletions(c.root), result.text).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that moves files aside > a stop while the files are put back leaves every file complete
AssertionError: [bkit-plans] git commit failed, nothing was pruned: git ended without a message
The other deleted files are restored.
Left alone, because something else is there now:
docs/plans/202612/logs/11-done/big/0.log
: expected [ Array(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "docs/plans/202612/logs/11-done/big/0.log",
+ ]

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1086:45
    1084|     const output = await interrupt(c, args, marker, () => holdsFiles(f…
    1085|
    1086|     expect(incomplete(c.root, big), output).toEqual([]);
       |                                             ^
    1087|     expectRunFiles(c.root, "11-done");
    1088|     expect(git(c.root, "status", "--porcelain"), output).toBe("");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that moves files aside > a failed prune brings back a file with a tab in its name
AssertionError: expected '\n[bkit-plans] git commit failed, not…' not to match /left alone|something else|tab\.log/i

- Expected:
/left alone|something else|tab\.log/i

+ Received:
"
[bkit-plans] git commit failed, nothing was pruned: git ended without a message
The other deleted files are restored.
Left alone, because something else is there now:
docs/plans/202612/logs/11-done/with	tab.log
"

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1105:49
    1103|     expect(fs.readFileSync(path.join(c.root, tabbed), "utf8"), result.…
    1104|     expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
    1105|     expect(printedLines(result).join("\n")).not.toMatch(/left alone|so…
       |                                                 ^
    1106|   });
    1107|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that moves files aside > a failed prune leaves the status clean under core.autocrlf
AssertionError: [bkit-plans] git commit failed, nothing was pruned: git ended without a message
The deleted files are restored.
: expected 'M docs/plans/202612/logs/11-done/buil…' to be '' // Object.is equality

- Expected
+ Received

+ M docs/plans/202612/logs/11-done/build-brief-1-1.md
+  M docs/plans/202612/logs/11-done/build-diff.patch
+  M docs/plans/202612/logs/11-done/build-plan-tests-1-log.md
+  M docs/plans/202612/logs/11-done/build-run-1/test.log

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1118:63
    1116|
    1117|     expect(result.code, result.text).not.toBe(0);
    1118|     expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
       |                                                               ^
    1119|     expectRunFiles(c.root, "11-done");
    1120|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that moves files aside > prune changes nothing and says so when the first file cannot be moved
AssertionError: {"dryRun":false,"features":[{"fid":"11-done","month":"202612","files":4,"bytes":83}],"skipped":[],"commit":"8c96d6c2a42052072b5ea61e2abc4e14ee2203e2","leftover":null}
: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1135:42
    1133|     const result = cli(c, ["plans", "prune", "--fid=11-done"], env);
    1134|
    1135|     expect(result.code, result.text).not.toBe(0);
       |                                          ^
    1136|     expect(result.text).toMatch(/nothing\b[^.\n]*\bchanged/i);
    1137|     expectRunFiles(c.root, "11-done");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that moves files aside > a file that cannot go back stays in the prune folder and is named with it
AssertionError: [bkit-plans] git commit failed, nothing was pruned: git ended without a message
The other deleted files are restored.
Left alone, because something else is there now:
docs/plans/202612/logs/11-done/build-diff.patch
: expected undefined to be defined
 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1154:33
    1152|     expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("wr…
    1153|     const [folder, ...others] = pruneFolders(c.root);
    1154|     expect(folder, result.text).toBeDefined();
       |                                 ^
    1155|     expect(others).toEqual([]);
    1156|     expect(result.text).toContain(taken);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune that moves files aside > prune names the folder of an earlier killed run and leaves it
AssertionError: expected '11-done\n202612\n59c98a1200a974e29f23…' to contain 'bkit-prune-killed'

- Expected
+ Received

- bkit-prune-killed
+ 11-done
+ 202612
+ 59c98a1200a974e29f23530c5ede415bee4ffe60
+

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1178:45
    1176|
    1177|     expect(result.code, result.text).toBe(0);
    1178|     expect(printedLines(result).join("\n")).toContain("bkit-prune-kill…
       |                                             ^
    1179|     expect(fs.readFileSync(path.join(c.root, left), "utf8")).toBe("hel…
    1180|     // The folder of this run is gone once its commit has landed.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯


 Test Files  1 failed (1)
      Tests  11 failed | 23 passed (34)
   Start at  00:52:19
   Duration  24.59s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-q2WSnD/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
