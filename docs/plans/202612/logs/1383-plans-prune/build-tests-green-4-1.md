Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1383-plans-prune-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a stop while the files are put back leaves every file complete" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune brings back a file with a tab in its name" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a failed prune leaves the status clean under core.autocrlf" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune changes nothing and says so when the first file cannot be moved" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "a file that cannot go back stays in the prune folder and is named with it" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune names the folder of an earlier killed run and leaves it" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/plans.integration.test.ts` "prune prints the command that brings the files back when it cannot restore them" | red | passed |

## Gaps

None.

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

