Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1383-plans-prune-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune keeps and names a file that gets new text between the listing and the move" | red | failure: {"dryRun":false,"features":[{"fid":"11-done","month":"202612","files":4,"bytes":83}],"skipped":[],"commit":"85ee7e26a24a2be208f196fb0c1659d4278b1b65","leftover":null} : expected undefined to be defined |
| 13 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune keeps and names a file written through an open handle after the move" | red | failure: {"dryRun":false,"features":[{"fid":"11-done","month":"202612","files":4,"bytes":83}],"skipped":[],"commit":"d70ce5d1530e3823f54d134cbe4784fb57695919","leftover":null} : expected undefined to be defined |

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

 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts (36 tests | 2 failed) 23214ms
   ✓ bkit plans prune --fid (6)
     ✓ prune --fid deletes the run files of one feature in one commit 867ms
     ✓ prune --dry-run lists files and sizes and changes nothing 419ms
     ✓ prune never deletes an untracked or changed file 434ms
     ✓ prune never follows a symbolic link out of the log folder 817ms
     ✓ prune skips a feature with an open worktree or a held lock 1194ms
     ✓ fids find, skills recommend and plans unreviewed answer the same after a prune 2376ms
   ✓ bkit plans prune --all (2)
     ✓ prune --all prunes closed issues only, and an issue-less feature only after a finished ship run 652ms
     ✓ prune --all skips what it could not check and exits 80 527ms
   ✓ bkit plans prune that cannot finish (7)
     ✓ prune deletes nothing or restores everything while the index lock is held 486ms
     ✓ a failing commit restores the files even when the index lock is left behind 459ms
     ✓ prune prints the command that brings the files back when it cannot restore them 493ms
     ✓ a folder that cannot be removed leaves no uncommitted deletion 441ms
     ✓ prune reports a commit that landed although git ended with an error 448ms
     ✓ a failed prune commit does not overwrite a file written after the deletion 452ms
     ✓ prune leaves every file in place while the index lock is held 428ms
   ✓ bkit plans prune while the run goes on (4)
     ✓ prune --all deletes no file before the last issue state is read 600ms
     ✓ a stop during the commit hook leaves no uncommitted deletion 462ms
     ✓ prune --all skips a feature whose lock is taken while the issues are read 576ms
     ✓ the prune commit holds deletions only 611ms
   ✓ bkit plans prune after a stopped run (3)
     ✓ prune --fid names leftover uncommitted deletions and does not commit them 455ms
     ✓ prune --all names leftover uncommitted deletions of a feature with nothing else to delete 429ms
     ✓ prune names leftover uncommitted deletions 1646ms
   ✓ bkit plans prune that hits a second failure (6)
     ✓ prune deletes nothing when the temporary folder cannot be made 410ms
     ✓ prune --all names the files of both failures when the commit fails after a later deletion 563ms
     ✓ prune names a path that is filled while the files are restored 440ms
     ✓ prune names a path left alone after a failed deletion 401ms
     ✓ prune --all restores each feature from its own listing when HEAD moves between two 564ms
     ✓ the printed command leaves the index alone when no deletion is staged 413ms
   ✓ bkit plans prune that moves files aside (6)
     ✓ a stop while the files are put back leaves every file complete 2247ms
     ✓ a failed prune brings back a file with a tab in its name 400ms
     ✓ a failed prune leaves the status clean under core.autocrlf 419ms
     ✓ prune changes nothing and says so when the first file cannot be moved 408ms
     ✓ a file that cannot go back stays in the prune folder and is named with it 402ms
     ✓ prune names the folder of an earlier killed run and leaves it 410ms
   ❯ bkit plans prune of a file that changes during the run (2)
     × prune keeps and names a file that gets new text between the listing and the move 432ms
     × prune keeps and names a file written through an open handle after the move 432ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune of a file that changes during the run > prune keeps and names a file that gets new text between the listing and the move
AssertionError: {"dryRun":false,"features":[{"fid":"11-done","month":"202612","files":4,"bytes":83}],"skipped":[],"commit":"85ee7e26a24a2be208f196fb0c1659d4278b1b65","leftover":null}
: expected undefined to be defined
 ❯ expectChangedFileKept .bkit/core/engine/commands/workflow/plans.integration.test.ts:1211:31
    1209|   );
    1210|   const [folder, ...others] = pruneFolders(c.root);
    1211|   expect(folder, result.text).toBeDefined();
       |                               ^
    1212|   expect(others).toEqual([]);
    1213|   expect(fs.readFileSync(path.join(c.root, ".git", folder!, target), "…
 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1240:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/plans.integration.test.ts > bkit plans prune of a file that changes during the run > prune keeps and names a file written through an open handle after the move
AssertionError: {"dryRun":false,"features":[{"fid":"11-done","month":"202612","files":4,"bytes":83}],"skipped":[],"commit":"d70ce5d1530e3823f54d134cbe4784fb57695919","leftover":null}
: expected undefined to be defined
 ❯ expectChangedFileKept .bkit/core/engine/commands/workflow/plans.integration.test.ts:1211:31
    1209|   );
    1210|   const [folder, ...others] = pruneFolders(c.root);
    1211|   expect(folder, result.text).toBeDefined();
       |                               ^
    1212|   expect(others).toEqual([]);
    1213|   expect(fs.readFileSync(path.join(c.root, ".git", folder!, target), "…
 ❯ .bkit/core/engine/commands/workflow/plans.integration.test.ts:1270:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 34 passed (36)
   Start at  01:46:39
   Duration  23.38s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-95QZuE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
