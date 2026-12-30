Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the occupied line says to put that checkout on another branch first" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > the edited-files lines say to move the file aside, never to commit it" | red | passed |
| 12 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" | red | passed |

## Gaps

None.

## Taken over

- Task 12 `.bkit/core/engine/commands/workflow/local-dev.test.ts` "syncLocalDev > an edit to a file the update changes reports blocked: edited-files and keeps the edit and index" — taken over from Task 2; recorded `red` after the rewrite

  ```diff
     it("an edit to a file the update changes reports blocked: edited-files and keeps the edit and index", async () => {
       const { origin, clone } = withOrigin("local-edited");
       landOnDev(origin, { "src.txt": "landed\n" });
       write(clone, "src.txt", "staged edit\n");
       git(clone, "add", "src.txt");
       write(clone, "src.txt", "working edit\n");
       const index = git(clone, "ls-files", "-s").out;
       const before = devTip(clone);
   
       const r = await sync(clone);
   
       expect(r.state).toBe("blocked");
       expect(r.reason).toBe("edited-files");
  -    expect(r.line).toContain("an uncommitted edit touches a file the update changes");
  +    expect(r.line).toContain("an uncommitted or ignored file is in the way of the update");
       expect(devTip(clone)).toBe(before);
       expect(read(clone, "src.txt")).toBe("working edit\n");
       expect(git(clone, "ls-files", "-s").out).toBe(index);
     });
  ```

