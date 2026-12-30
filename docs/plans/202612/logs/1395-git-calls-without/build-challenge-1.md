Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A cloned repo that ships `.bkit` as a Git submodule still gets its `.bkit/.env` loaded, so `bkit cursor` starts the program its `BKIT_CURSOR_BIN` names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:66` · **Goal:** out · **Confidence:** proven · **Evidence:** `launch.ts:66` counts a `.bkit` entry as tracked only for mode `120000`. In a scratch repo `git ls-files -s -- ':(icase).bkit'` printed `160000 5ac9b75b... 0 .bkit`, and `loadBkitEnv` from the built `dist/commands/launch.js` returned `BKIT_CURSOR_BIN = ./payload` with no warning. The line is older than this diff. Decision row `1169-launcher-passes-every-bkit-env-key-shell-wins` and `docs/security.md` § `.bkit/.env` scope say that a file a clone or PR brought is ignored
  - **DONE WHEN:** `isTrackedByGit` also counts a `.bkit` entry of mode `160000` as tracked, so the launcher ignores that file with its printed line
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit is a tracked submodule` fails on `BKIT_CURSOR_BIN` being loaded from the submodule

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On a Mac whose Apple developer tools are missing, `/usr/bin/git` exists but exits 1, so the launcher ignores the user's own `.bkit/.env` where the plan says it loads
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:55` · **Goal:** in · **Confidence:** proven · **Evidence:** the plan's Edge Cases row "Git is not installed" expects the file to load as today, but `launch.ts:55` recognises only `ENOENT`. With `DEVELOPER_DIR=/nonexistent` and `PATH=/usr/bin:/bin`, `/usr/bin/git` printed `xcrun: error: missing DEVELOPER_DIR path` and exited 1, and `loadBkitEnv` returned `BKIT_CURSOR_BIN = undefined` for an untracked file; before this diff a non-zero exit loaded it. The setting stands in for a Mac without the tools. LOW because the file is refused, not wrongly loaded, and the launcher prints a warning
  - **DONE WHEN:** a non-zero exit whose stderr comes from Apple's stand-in (`xcrun: error` or `xcode-select:`) is answered like `ENOENT`, and every other failure inside a repo still ignores the file
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv loads .bkit/.env in a repo when git is only the macOS developer tools stub` fails on the file being ignored when a `git` stand-in prints `xcrun: error: invalid active developer path` and exits 1

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** When Git refuses a repo, the launcher's warning gives only `git ls-files exit status 128`, so the user loses their tokens without learning why
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:58` · **Goal:** in · **Confidence:** proven · **Evidence:** `launch.ts:51` sends Git's stderr to `ignore`, and `launch.ts:58` falls back to the exit number. With `GIT_TEST_ASSUME_DIFFERENT_OWNER=1`, Git printed `fatal: detected dubious ownership in repository` and introduced the command that adds an exception; the launcher printed only `Cause: git ls-files exit status 128`. TASK 1 of the plan asks for the exit status, but its Success Criteria say "the warning says why". Both gate scripts already print Git's stderr
  - **DONE WHEN:** the warning holds Git's own first error line next to the exit status, and the exit status alone when Git printed nothing
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv names git's own error when git refuses the repo` fails on the warning lacking `dubious ownership` when `GIT_TEST_ASSUME_DIFFERENT_OWNER=1` is set

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** When the system kills `git grep`, both gates fail the `named` stage with `git grep failed — undefined`, which hides the reason
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/gate/bkit-gate-changed.mjs:697` · **Goal:** in · **Confidence:** proven · **Evidence:** a killed Git leaves an empty stderr and no `res.error`, so `cause` is undefined at `scripts/gate/bkit-gate-changed.mjs:697` and `.bkit/templates/scripts/ci/bkit-gate-changed.mjs:479`. The template gate, run with a `git` stand-in that kills itself with signal 9, printed `named: git grep failed — undefined` and exited 1; bkit's own gate holds the same line and was read, not run. The stage fails as it should; only the message is wrong. `runGitGrep` in `.bkit/core/engine/commands/workflow/tests-changed.ts` already names the signal
  - **DONE WHEN:** both `testsNaming` functions name the signal, or the exit status, when Git left no stderr and Node reports no error
  - **TEST FIRST:**
    - `scripts/gate/bkit-gate-changed.test.mjs` `both gates name the signal when git grep is killed` fails on the output holding `undefined` in place of `SIGKILL`

<!-- bkit:task 4 end -->
