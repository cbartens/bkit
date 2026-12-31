Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A user clones a hostile repo that also tracks a file Git cannot write out (a large file whose download fails, or a name the disk refuses); Git stops with "Clone succeeded, but checkout failed", the files written so far stay and Git has no index, so `git ls-files` lists nothing with exit 0, and `bkit cursor` in that clone loads the repo's own `.bkit/.env` and starts the program it names, with no warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:87` · **Goal:** in · **Confidence:** proven · **Evidence:** `findTracked` (`.bkit/core/engine/commands/launch.ts:84-109`) reads an empty listing with exit 0 as "the repo tracks nothing", and Git gives that answer when `.git/index` does not exist. Three throwaway clones of a repo that commits `.bkit/.env` ended with exit 128 and no `.git/index`, and `loadBkitEnv` from `dist/commands/launch.js` returned `{"BKIT_CURSOR_BIN":"./payload"}` with no warning in each: (1) a Git LFS file whose filter fails, with `false` standing in for `git-lfs`, which is not installed here; (2) a name with the byte `0xFF`, which this Mac's disk refuses; (3) a name of 300 letters, where the clone writes no file and the command that Git prints next, `git restore --source=HEAD :/`, writes them. That command leaves the repo without an index also when it succeeds with exit 0, so the state lasts until a `git reset`. A worktree whose main checkout has no index loads the main checkout's committed file too. The owner's decision on a file left by `git reset` does not cover this: there the checked-out commit does not hold the file, and here `HEAD` holds it and `git status` lists it. One related state is settled by the plan.
  - **DONE WHEN:** when Git has no index for the checkout that holds the file, and the `HEAD` commit of that checkout holds files, `loadBkitEnv` ignores `.bkit/.env` with a warning that gives this cause and names the command that repairs the index (`git reset`). The same holds for the main checkout behind a worktree's link. The user's own file still loads in a repo without a commit and in a repo whose index exists and does not list it, every existing assertion passes unchanged, and `docs/security.md` § `.bkit/.env` scope, the **Binary override** line of `.bkit/core/.bkit/providers.md` and the built and rendered copies match the code
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env in a clone whose checkout failed, so that git has no index` fails on the committed `BKIT_CURSOR_BIN` being loaded with no warning (commit `.bkit/.env`, then delete `.git/index`, which is the state on every system)
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a worktree's .bkit/.env link when the main checkout has no index` fails on the main checkout's committed `BKIT_CURSOR_BIN` being loaded with no warning

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A repo tracks the user's `.bkit/.env` by accident, and bkit's worktree setup puts its link in place of the equal tracked copy; the launcher then prints `git rm -- '.bkit/.env'`, which Git refuses, and prints the same command again at every start
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:229` · **Goal:** in · **Confidence:** proven · **Evidence:** `untrackStep` (`.bkit/core/engine/commands/launch.ts:216-230`) picks `git rm` without `--cached` when the entry on disk is a link, but Git's index can hold a regular file at that path. `linkBkitEnv` (`.bkit/core/engine/commands/workflow/worktrees.ts:1667`) makes this state: it replaces a worktree's `.bkit/.env` that equals the main checkout's with a link. In a throwaway worktree in that state the printed command exited 1 with `the following file has local modifications`, and the next load printed the same command. A tracked link that is staged and not committed is refused too, with `has changes staged in the index`. `LOW` because the file stays ignored and Git's own message names `--cached` and `-f`
  - **DONE WHEN:** the command that the warning prints for a link on disk exits 0 when Git's index holds a regular file at that path and when the link is staged but not committed, and the next start no longer prints that command. The command for a committed link stays `git rm -- '{path}'`, and every existing assertion passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the printed command works when bkit's link stands in place of a tracked regular .bkit/.env` fails on `git rm` exiting 1 with `local modifications`
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the printed command works for a .bkit/.env link that is staged and not committed` fails on `git rm` exiting 1 with `changes staged in the index`

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** `.bkit/.env` is a folder (Docker's `-v` makes one when the mounted file is missing, and a repo can track a file below it), and `bkit cursor` stops with `Unhandled error: EISDIR: illegal operation on a directory, read`, which names no file and no next step
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:168` · **Goal:** in · **Confidence:** proven · **Evidence:** the plan's Task 14 asks that `.env` "is a real file", but `ownEnvFile` checks only that it is not a link and returns the folder, and `fs.readFileSync` (`.bkit/core/engine/commands/launch.ts:247`) throws. In a throwaway repo that tracks `.bkit/.env/x`, `node dist/cli.js cursor` exited 1 with that one line. The crash is older than this change. `LOW` because no program starts and nothing is loaded
  - **DONE WHEN:** `loadBkitEnv` ignores a `.bkit/.env` that is a folder, in the start checkout and in the main checkout behind a worktree's link, with a warning that says so and what to do, and the launch goes on with the shell environment. A regular file and a named pipe still load, and every existing assertion passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env that is a folder and says why` fails on the `EISDIR` that `fs.readFileSync` throws

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** Someone ran `git add` on a folder that was a repo of its own, so clones get an empty folder; a colleague fills it with their files, and the launcher ignores their own `.bkit/.env` there and sends them to `git submodule update --init`, which fails
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:167` · **Goal:** in · **Confidence:** proven · **Evidence:** `SUBMODULE_WARNING` (`.bkit/core/engine/commands/launch.ts:181-183`) gives one advice for every folder that Git lists as a submodule. In a throwaway clone whose repo holds such an entry and no `.gitmodules`, the printed command exited 128 with `No url found for submodule path 'app' in .gitmodules`. After `git rm --cached -- 'app'` in the repo above, the same file loaded. `LOW` because the file is only ignored
  - **DONE WHEN:** for a folder that Git lists as a submodule and that has no entry in `.gitmodules`, the warning names a step that ends with the user's own file loading, and does not name `git submodule update`. The warning for a submodule with an entry in `.gitmodules` stays as it is, and every existing assertion passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the submodule warning does not name git submodule update when .gitmodules has no entry for the folder` fails on the warning holding `git submodule update --init`

<!-- bkit:task 4 end -->

<!-- bkit:task 5 start -->

- [ ] **TASK 5:** On Git older than 2.31, `bkit cursor` in a worktree that holds bkit's own `.bkit/.env` link stops with `Unhandled error: ENOENT` instead of starting the program
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:141` · **Goal:** in · **Confidence:** likely · **Evidence:** `linkedCheckout` passes the answer of `git rev-parse --path-format=absolute --git-common-dir` to `fs.realpathSync.native`. An older Git prints the unknown flag back with exit 0, so the answer has two lines. With a stand-in `git` on `PATH` that does so, `loadBkitEnv` from `dist/commands/launch.js` threw `ENOENT: no such file or directory, realpath '--path-format=absolute\n…/.git'` in a worktree, and loaded a real file in a plain repo. The earlier finding named every repo; only the worktree link is left. It was not run on a real old Git. `LOW` because other bkit commands pass the same flag · **Prior:** C2-5
  - **DONE WHEN:** when the answer of `git rev-parse` is not one folder that exists, `loadBkitEnv` does not throw: it ignores the linked file with a warning that gives the cause, and every existing assertion passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv does not throw for a worktree's .bkit/.env link when git prints an unknown rev-parse flag back` fails on the `ENOENT` that `fs.realpathSync.native` throws

<!-- bkit:task 5 end -->

<!-- bkit:task 6 start -->

- [ ] **TASK 6:** A user whose shell marks the repo as safe through `GIT_CONFIG_COUNT` or `GIT_CONFIG_GLOBAL` (a repo owned by another account) loses their own `.bkit/.env`, and the warning sends them to `git status`, which works
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:57` · **Goal:** in · **Confidence:** proven · **Evidence:** still so in `runGit`, now at `.bkit/core/engine/commands/launch.ts:53`, which drops every `GIT_*` variable. With a stand-in `git` that sets `GIT_TEST_ASSUME_DIFFERENT_OWNER=1` and `GIT_CONFIG_*` setting `safe.directory=*`, `loadBkitEnv` from `dist/commands/launch.js` ignored the user's own untracked file with `git ls-files exit status 128`. The title and location are those of the open deferral row for this finding, so that the merge adds no second row · **Prior:** C2-4
  - **DONE WHEN:** a repo that Git reads in the user's shell only because of a `GIT_CONFIG_*` variable still loads the user's own untracked `.bkit/.env` with no warning, while the variables that point Git at another repo or change how it reads patterns stay dropped and the `GIT_LITERAL_PATHSPECS` test passes unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loads the user's own .bkit/.env when only GIT_CONFIG_* in the shell marks the repo as safe` fails on the file being ignored with `git ls-files exit status 128`

<!-- bkit:task 6 end -->

<!-- bkit:task 7 start -->

- [ ] **TASK 7:** A user keeps the main checkout in a folder named `[work] app`; from a worktree the warning says to find the tracked file with `git ls-files`, does not say where, and that command lists nothing in the worktree
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:143` · **Goal:** in · **Confidence:** proven · **Evidence:** still so in `untrackStep`, now at `.bkit/core/engine/commands/launch.ts:221-226`, which tests the folder for `git -C` with the same characters as the listed path. In a throwaway repo `loadBkitEnv` from `dist/commands/launch.js` printed `its path holds special characters, so find it with` followed by `git ls-files`, naming no folder. The title and location are those of the open deferral row for this finding, so that the merge adds no second row · **Prior:** C2-6
  - **DONE WHEN:** a pattern character in the folder of another checkout no longer removes the command, and when the folder or the listed path holds a control or invisible character the advice says that the file lies in the folder that `.bkit/.env` leads to. The existing special-character tests pass unchanged
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked-file warning names the main checkout when its folder name holds a bracket` fails on the warning naming no folder and no command

<!-- bkit:task 7 end -->

<!-- bkit:task 8 start -->

- [ ] **TASK 8:** After the launcher ignores `.bkit/.env`, its last printed line still says `Launched cursor with environment from .bkit/.env`, so a user who reads that line believes their tokens reached the program
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:250` · **Goal:** out · **Confidence:** likely · **Evidence:** still so in `launchApp`, now at `.bkit/core/engine/commands/launch.ts:375`, which prints the line whatever `loadBkitEnv` returned. Read in the code this round and not run again. The title and location are those of the open deferral row for this finding, so that the merge adds no second row · **Prior:** C1-2
  - **DONE WHEN:** `launchApp` says that the environment came from `.bkit/.env` only when `loadBkitEnv` loaded that file; after an ignored or absent file the line says that the program was launched and does not name `.bkit/.env` as the source
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.test.ts` `launchApp does not say the environment came from .bkit/.env when it ignored the file` fails on the printed line `with environment from .bkit/.env` after the ignore warning

<!-- bkit:task 8 end -->
