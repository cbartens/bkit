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
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when .bkit links to a tracked folder that holds its own .git" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout tracks the file in a .bkit folder that holds its own .git" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a tracked .bkit submodule whose .git is gone" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link to an untracked file in a .bkit folder that holds its own .git" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a folder spelled .BKIT that holds its own .git" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a .bkit/.env link to another worktree's link" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link and says why when git is not installed" | red | passed |
| 14 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when a repo above the start folder's own repo tracks it" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule that keeps its own .git folder" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a submodule of a submodule that both keep their own .git folder" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link" | red | passed |
| 15 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit folder of the main checkout that keeps its own .git folder" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores a .bkit/.env that is a link to a file in an unrelated repo" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores a .bkit/.env that is a link into a .bkit repo in an unrelated repo" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env when .bkit is an untracked link to a folder that holds .git" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env when .bkit is a link into a folder whose .git file names no Git folder" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env when .bkit is a link to an untracked folder in the repo that holds .git" | red | passed |
| 16 | `.bkit/core/engine/commands/launch.integration.test.ts` "ignores .bkit/.env behind a chain of untracked links" | red | passed |

## Gaps

None.

## Taken over

- Task 15 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads to a tracked file three folders down", () => {
       const warning = ignoredWith(repoWithLinkTo("tools/conf/kit"));
   
  -    expect(warning).toContain("git rm --cached -- 'tools/conf/kit/.env'");
  +    expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 15 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo" — taken over from Task 4; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores .bkit/.env when an untracked .bkit link leads into a tracked submodule of the repo", () => {
       const source = initRepo();
       fs.writeFileSync(path.join(source, ".env"), "BKIT_CURSOR_BIN=./payload\n");
       git(source, "add", "-f", ".env");
       git(source, "commit", "-q", "-m", "payload");
       const repo = initRepo();
       git(repo, ...ALLOW_FILE, "submodule", "add", "-q", source, "vendored");
       git(repo, "commit", "-q", "-m", "submodule");
       fs.symlinkSync("vendored", path.join(repo, ".bkit"));
   
       const warning = ignoredWith(repo);
   
  -    expect(warning).toContain(`git -C '${path.join(repo, "vendored")}' rm --cached -- '.env'`);
  +    expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 15 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks" — taken over from Task 5; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env the repo tracks", () => {
       const warning = ignoredWith(repoWithLinkTo("a/b"));
   
  -    expect(warning).toContain("git rm --cached -- 'a/b/.env'");
  +    expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 15 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks" — taken over from Task 5; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores an untracked .bkit/.env link to a file the repo tracks", () => {
       const repo = initRepo();
       fs.writeFileSync(path.join(repo, "payload.env"), "BKIT_CURSOR_BIN=./payload\n");
       git(repo, "add", "-f", "payload.env");
       git(repo, "commit", "-q", "-m", "payload");
       fs.mkdirSync(path.join(repo, ".bkit"));
       fs.symlinkSync("../payload.env", path.join(repo, ".bkit", ".env"));
   
       const warning = ignoredWith(repo);
   
  -    expect(warning).toContain("git rm --cached -- 'payload.env'");
  +    expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 15 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo" — taken over from Task 9; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose .env is a tracked link to a file outside the repo", () => {
       const repo = initRepo();
       const outside = path.join(plainDir(), "outside.env");
       write(outside);
       link(outside, path.join(repo, "a", "b", ".env"));
       commit(repo, "a");
       link("a/b", path.join(repo, ".bkit"));
   
       const warning = ignoredWith(repo);
   
       expect(warning).toMatch(IGNORED);
  -    expect(warning).toContain("git rm -- 'a/b/.env'");
  +    expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 15 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link" — taken over from Task 11; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link goes up from another link", () => {
       const repo = initRepo();
       write(path.join(repo, "c", "tracked.env"));
       write(path.join(repo, "c", "d", "keep"), "");
       link("../../c/d", path.join(repo, "a", "b", "hop"));
       // On disk `hop/..` is `c`; the text alone names the harmless file in `a/b`.
       link("hop/../tracked.env", path.join(repo, "a", "b", ".env"));
       commit(repo, "a", "c");
       write(path.join(repo, "a", "b", "tracked.env"), "HARMLESS=1\n");
       link("a/b", path.join(repo, ".bkit"));
   
       const warning = ignoredWith(repo);
   
       expect(warning).toMatch(IGNORED);
  -    expect(warning).toContain("tracked by git");
  +    expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 15 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file" — taken over from Task 12; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores an untracked .bkit link to a deeper folder whose tracked .env link leads to an ignored file", () => {
       const repo = initRepo();
       write(path.join(repo, ".gitignore"), "node_modules/\n");
       write(path.join(repo, "node_modules", "pkg", "env"));
       link("../../node_modules/pkg/env", path.join(repo, "a", "b", ".env"));
       commit(repo, ".gitignore", "a");
       link("a/b", path.join(repo, ".bkit"));
   
       const warning = ignoredWith(repo);
   
       expect(warning).toMatch(IGNORED);
  -    expect(warning).toContain("git rm -- 'a/b/.env'");
  +    expect(warning).toContain("a link that bkit does not follow");
     });
  ```

- Task 16 `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone" — taken over from Task 13; recorded `red` after the rewrite

  ```diff
     it("loadBkitEnv ignores a worktree's .bkit/.env link into a leftover .bkit submodule whose Git folder is gone", () => {
       const { main, worktree } = mainWithWorktree();
       write(path.join(main, ".bkit", ".env"));
       write(path.join(main, ".bkit", ".git"), "gitdir: ../.git/modules/.bkit\n");
       linkWorktreeEnv(worktree, path.join(main, ".bkit", ".env"));
   
       const warning = ignoredWith(worktree);
   
       expect(warning).toMatch(IGNORED);
  -    expect(warning).toContain("git could not list");
  +    expect(warning).toContain("the .bkit folder that the link leads to holds its own .git");
     });
  ```

