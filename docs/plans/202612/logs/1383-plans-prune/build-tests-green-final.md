Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1383-plans-prune-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "the keep list holds the plan, design, step log, decision files and installed skills only" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --fid deletes the run files of one feature in one commit" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --dry-run lists files and sizes and changes nothing" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune never deletes an untracked or changed file" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune never follows a symbolic link out of the log folder" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune skips a feature with an open worktree or a held lock" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "fids find, skills recommend and plans unreviewed answer the same after a prune" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all prunes closed issues only, and an issue-less feature only after a finished ship run" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all skips what it could not check and exits 80" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/plans.test.ts` "issueClosed tells an open issue from a closed one on Linear and Jira" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune deletes nothing or restores everything while the index lock is held" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failing commit restores the files even when the index lock is left behind" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune prints the command that brings the files back when it cannot restore them" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a folder that cannot be removed leaves no uncommitted deletion" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune reports a commit that landed although git ended with an error" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all deletes no file before the last issue state is read" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a stop during the commit hook leaves no uncommitted deletion" | red-replayed | passed |
| 5 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all skips a feature whose lock is taken while the issues are read" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --fid names leftover uncommitted deletions and does not commit them" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune --all names leftover uncommitted deletions of a feature with nothing else to delete" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune names leftover uncommitted deletions" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune commit does not overwrite a file written after the deletion" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "the prune commit holds deletions only" | red | passed |
| 8 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune leaves every file in place while the index lock is held" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a stop while the files are put back leaves every file complete" | red-replayed | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune brings back a file with a tab in its name" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune leaves the status clean under core.autocrlf" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune changes nothing and says so when the first file cannot be moved" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a file that cannot go back stays in the prune folder and is named with it" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune names the folder of an earlier killed run and leaves it" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune prints the command that brings the files back when it cannot restore them" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a hang-up during the commit hook leaves no uncommitted deletion" | no row | not passed |
| 13 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune keeps and names a file that gets new text between the listing and the move" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune keeps and names a file written through an open handle after the move" | red | passed |

## Gaps

- Task 12 `not-green` — the named test "a hang-up during the commit hook leaves no uncommitted deletion" did not run; the report holds "bkit plans prune --fid > prune --fid deletes the run files of one feature in one commit", "bkit plans prune --fid > prune --dry-run lists files and sizes and changes nothing", "bkit plans prune --fid > prune never deletes an untracked or changed file", "bkit plans prune --fid > prune never follows a symbolic link out of the log folder", "bkit plans prune --fid > prune skips a feature with an open worktree or a held lock", … — Fixable: true — log: TASK 12: `.bkit/core/engine/commands/workflow/plans.integration.test.ts` `a hang-up during the commit hook leaves no uncommitted deletion` — not-green — Fixable: true

## Test exceptions

- Task 12 — honoured; cleared the red for `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a hang-up during the commit hook leaves no uncommitted deletion"

## Taken over

- Task 11 `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune prints the command that brings the files back when it cannot restore them" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
     it("prune prints the command that brings the files back when it cannot restore them", () => {
       const c = consumer();
       feature(c.root, "11-done");
       write(c.root, logRel("11-done", "edited.log"), "committed\n");
       commitAll(c.root);
       write(c.root, logRel("11-done", "edited.log"), "edited\n");
       write(c.root, logRel("11-done", "status.jsonl"), "edited\n");
  -    fakeGit(
  -      c,
  -      "commit|checkout|checkout-index|restore|reset|read-tree",
  -      'echo "refused by the fake" >&2; exit 1',
  -    );
  +    const block = blockLogFolder(c, "11-done");
  +    fakeGit(c, "commit", `${block.body}; echo "refused by the fake" >&2; exit 1`);
   
       const result = cli(c, ["plans", "prune", "--fid=11-done"]);
  +    block.undo();
   
       expect(result.code, result.text).not.toBe(0);
       expect(runFilesLeft(c.root, "11-done"), result.text).toEqual([]);
       const commands = restoreCommands(result);
       expect(commands, result.text).not.toEqual([]);
       // `HEAD` moves before anyone gets to run the command.
       write(c.root, "src/later.txt", "later\n");
       git(c.root, "add", "src/later.txt");
       git(c.root, "commit", "-q", "-m", "later");
       runPrinted(c.root, commands);
       expectRunFiles(c.root, "11-done");
       expect(uncommittedDeletions(c.root)).toEqual([]);
       for (const file of ["edited.log", "status.jsonl"])
         expect(fs.readFileSync(path.join(c.root, logRel("11-done", file)), "utf8"), file).toBe(
           "edited\n",
         );
     });
  ```


## Runner output — `.bkit/core/engine/commands/workflow/plans.integration.test.ts`

```
     ✓ prune deletes nothing or restores everything while the index lock is held 531ms
     ✓ a failing commit restores the files even when the index lock is left behind 696ms
     ✓ prune prints the command that brings the files back when it cannot restore them 718ms
     ✓ a folder that cannot be removed leaves no uncommitted deletion 418ms
     ✓ prune reports a commit that landed although git ended with an error 657ms
     ✓ a failed prune commit does not overwrite a file written after the deletion 625ms
     ✓ prune leaves every file in place while the index lock is held 395ms
   ✓ bkit plans prune while the run goes on (4)
     ✓ prune --all deletes no file before the last issue state is read 615ms
     ✓ a stop during the commit hook leaves no uncommitted deletion 616ms
     ✓ prune --all skips a feature whose lock is taken while the issues are read 570ms
     ✓ the prune commit holds deletions only 611ms
   ✓ bkit plans prune after a stopped run (3)
     ✓ prune --fid names leftover uncommitted deletions and does not commit them 448ms
     ✓ prune --all names leftover uncommitted deletions of a feature with nothing else to delete 343ms
     ✓ prune names leftover uncommitted deletions 1367ms
   ✓ bkit plans prune that hits a second failure (6)
     ✓ prune deletes nothing when the temporary folder cannot be made 340ms
     ✓ prune --all names the files of both failures when the commit fails after a later deletion 576ms
     ✓ prune names a path that is filled while the files are restored 650ms
     ✓ prune names a path left alone after a failed deletion 351ms
     ✓ prune --all restores each feature from its own listing when HEAD moves between two 908ms
     ✓ the printed command leaves the index alone when no deletion is staged 371ms
   ✓ bkit plans prune that moves files aside (6)
     ✓ a stop while the files are put back leaves every file complete 2613ms
     ✓ a failed prune brings back a file with a tab in its name 417ms
     ✓ a failed prune leaves the status clean under core.autocrlf 418ms
     ✓ prune changes nothing and says so when the first file cannot be moved 398ms
     ✓ a file that cannot go back stays in the prune folder and is named with it 604ms
     ✓ prune names the folder of an earlier killed run and leaves it 395ms
   ✓ bkit plans prune of a file that changes during the run (2)
     ✓ prune keeps and names a file that gets new text between the listing and the move 423ms
     ✓ prune keeps and names a file written through an open handle after the move 412ms

 Test Files  1 passed (1)
      Tests  36 passed (36)
   Start at  19:38:00
   Duration  24.16s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-U422bg/junit.xml
```
