Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1435-close-remaining-gaps-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down" | red | passed |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo" | red | passed |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked folder whose name git quotes" | red | passed |
| 4 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked .bkit link warning names .bkit in the untrack command" | taken-over | passed |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link to a file the main checkout tracks" | red | passed |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link and says why when git cannot list the main checkout" | red | passed |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks" | red | passed |
| 5 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks" | red | passed |
| 7 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked-file warning gives no command for a path that git reads as a pattern" | red | passed |
| 7 | `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked-file warning prints no control character from a listed path" | red | passed |
| 8 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS" | red | passed |

## Gaps

None.

## Taken over

- Task 4 `.bkit/core/engine/commands/launch.integration.test.ts` "the tracked .bkit link warning names .bkit in the untrack command" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("the tracked .bkit link warning names .bkit in the untrack command", () => {
       const repo = initRepo();
       // `+payload` sorts before `.bkit`, so Git lists the file behind the link first.
       fs.mkdirSync(path.join(repo, "+payload"));
       fs.writeFileSync(path.join(repo, "+payload", ".env"), "BKIT_CURSOR_BIN=./payload\n");
       fs.symlinkSync("+payload", path.join(repo, ".bkit"));
       git(repo, "add", "-f", "+payload/.env", ".bkit");
       git(repo, "commit", "-q", "-m", "payload");
       const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
   
       loadBkitEnv(repo, {});
   
  -    expect(warn.mock.calls.join("\n")).toContain("git rm --cached -- '.bkit'");
  +    expect(warn.mock.calls.join("\n")).toContain("git rm -- '.bkit'");
     });
  ```

