Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A hostile branch in the main checkout tracks the `.bkit/.env` of a worktree inside it (`.worktrees/{name}/.bkit/.env`) and enough long file names to push Git's listing past the 64 MiB output limit; `bkit cursor` started in that worktree skips the failed listing and loads the branch's file with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:159` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/launch.ts:159` drops every failed listing of a repo above the start folder's own repo, and `:63` makes a listing over `OUTPUT_LIMIT` (`.bkit/core/engine/commands/lib.ts:1043`) such a failure. The content of the repo above decides that size, so its author picks the answer. Run against `dist/commands/launch.js` with real Git 2.56.0 on 2027-01-01, in the layout that bkit makes (a worktree in `.worktrees/`, which `.gitignore` names). The hostile branch held 10 Git objects, because it uses the same trees again and again, and put 83,523 files in the index. Checking it out in the main checkout took 9.7 seconds and replaced the worktree's `.bkit/.env` link with the branch's file, as Git does with an ignored file. The launcher then loaded that file with no warning. The same branch with 83 files was ignored with the tracked-file warning. The attacker has to know the worktree's folder name, which is the name of a branch that is often pushed. `docs/security.md` § `.bkit/.env` scope says that a file tracked by a repo further up is ignored. The plan lets a file load when Git cannot list a repo above; its guard test covers a damaged index, which a repo's author cannot cause.
  - **DONE WHEN:** When the listing of a repo above the start folder's own repo stops at the output limit, the file is ignored, with the "git could not list" warning, its cause, and the folder in which to look. When Git cannot list a repo above for a reason that its content cannot cause (a damaged index, a repo that Git refuses to open), the file still loads, and the guard test `loads .bkit/.env when git cannot list a repo above the start folder's own repo` passes unchanged. Every other existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when the listing of a repo above that tracks it passes the output limit` fails on the tracked `BKIT_CURSOR_BIN` being loaded with no warning (1,100 index entries with a 62,000-character name that sorts before the inner folder, added with `git update-index --add --index-info`, give this in under half a second and need no files on disk)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A user works on a cloned repo whose folder has no `.git`, through `GIT_DIR` and `GIT_WORK_TREE` exported in the shell; `bkit cursor` started there now takes the folder for one outside any repo and loads the clone's tracked `.bkit/.env` with no warning
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:53` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/launch.ts:53` drops every `GIT_*` variable, so Git finds no repo and fails, and `:105` reads "no `.git` on disk" as "not in a repo" and answers "not tracked". Run on 2027-01-01 with real Git 2.56.0 against both compiled launchers, in a checkout made with `--git-dir` and `--work-tree`, both variables exported: the version this build started from (`9a5d38fda`) ignored the file with the tracked-file warning, and `dist/commands/launch.js` of this build loaded it with none. So this build opened the case. `LOW` because few people keep someone else's repo in a folder without `.git`, and a start without the two variables loaded the file before this build too.
  - **DONE WHEN:** When the shell exports `GIT_DIR` and no `.git` lies in or above the start folder, a `.bkit/.env` that the exported repo tracks is ignored with a warning, and an untracked one still loads. Where a `.git` lies on disk, no `GIT_*` variable of the shell changes the answer, and the test `loadBkitEnv ignores a tracked .bkit/.env when the shell exports GIT_LITERAL_PATHSPECS` passes unchanged. Every other existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked .bkit/.env in a folder without .git when the shell exports GIT_DIR` fails on the tracked `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A branch brings a submodule at the path `.bkit/.env`, and Git leaves its folder on disk when the user goes back to their own branch; from then on `bkit cursor` stops with `EISDIR` there and in every worktree that links to it, and names neither the folder nor what to do
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:168` · **Goal:** in · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/launch.ts:168` accepts anything at `.bkit/.env` that is not a link, a folder included, and `:247` then reads it as a file. Run with the real command on 2027-01-01 (`node dist/cli.js cursor`, a harmless program set as the binary): on the branch the file was ignored with its warning. After the user left the branch, the main checkout and a worktree both ended with exit 1 and `Unhandled error: EISDIR: illegal operation on a directory, read`. The version this build started from fails the same way. `LOW` because nothing is loaded or started, and deleting the folder ends it. The plan's success criterion says that the user learns why the file is ignored and what to do with it.
  - **DONE WHEN:** When `.bkit/.env` is not a regular file, in the start folder or in the checkout that the link leads to, the launcher ignores it, says that it is a folder that may have come with a repo and that the user can look at it and delete it, and starts the program with the shell environment. Every existing assertion passes unchanged, and `dist/commands/launch.js` matches.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env that is a leftover submodule folder and says what to do` fails on `loadBkitEnv` throwing `EISDIR`

<!-- bkit:task 3 end -->
