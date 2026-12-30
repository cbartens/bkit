Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A cloned repo carries `.bkit` as a Git submodule; after a clone with submodules, `bkit cursor` loads the attacker's `.bkit/.env` and starts the program it names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:66` · **Goal:** out · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/launch.ts:66` counts a `.bkit` entry as tracked only at mode `120000` (a link). A submodule is listed as `160000 … .bkit`, so the listing succeeds and the answer is "not tracked". Observed on the built `dist/commands/launch.js` with a scratch clone made with `--recurse-submodules`: `BKIT_CURSOR_BIN` came from the submodule's file and no warning was printed. The branch does not introduce this; it is outside the plan because no Git call fails or is cut.
  - **DONE WHEN:** `loadBkitEnv` ignores `.bkit/.env` with a printed line when `.bkit` is a submodule of the repo, and `docs/security.md` § `.bkit/.env` scope still matches the code
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores .bkit/.env when .bkit is a submodule` fails on the submodule's `BKIT_CURSOR_BIN` being loaded

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** On a Mac, a cloned repo tracks the env file under a `.bkit` spelled with a non-ASCII `k` that the disk treats as the same name; `bkit cursor` loads it and starts the program it names
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:48` · **Goal:** out · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/launch.ts:48` asks Git for `:(icase).bkit`, and Git folds only ASCII letters, while the default Mac disk also folds U+212A (Kelvin sign) to `k`. The listing comes back empty with exit 0, so the answer is "not tracked". Observed on the built `dist/commands/launch.js` with a scratch clone on this Mac: `BKIT_CURSOR_BIN` came from the tracked file and no warning was printed. The function's own comment and decision row `1169-launcher-passes-every-bkit-env-key-shell-wins` promise "any letter case". The branch does not introduce this; it is outside the plan because no Git call fails or is cut.
  - **DONE WHEN:** `loadBkitEnv` ignores a tracked env file with a printed line under every spelling that the disk opens as `.bkit/.env`, for example by asking Git about the file's real on-disk path
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked env file whose folder name differs from .bkit only by Unicode case` fails on the tracked `BKIT_CURSOR_BIN` being loaded (runs only on a case-insensitive disk, like the existing letter-case test)

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A user follows the launcher's printed advice in a cloned repo, and the next `bkit cursor` loads the attacker's `.bkit/.env` without a warning
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:85` · **Goal:** out · **Confidence:** proven · **Evidence:** `.bkit/core/engine/commands/launch.ts:84-85` says the file "is not your own file" and then tells the user to run `git rm --cached .bkit/.env`. That command leaves the cloned file on disk and only makes Git stop tracking it, so the check then answers "not tracked". Observed on the built `dist/commands/launch.js` with a scratch clone: ignored before the command, loaded after it. The branch re-indents this text but does not change it, and TASK 1 of the plan says to keep it as it is.
  - **DONE WHEN:** the tracked-file warning tells the user to check the file's content, or delete it when they did not write it, before they stop tracking it
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `the tracked .bkit/.env warning tells the user to check or delete the file before untracking it` fails on the warning naming only `git rm --cached`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** A reader of the security doc believes a clone's `.bkit/.env` is always ignored when Git cannot list `.bkit`, but on a machine or container without Git the launcher loads it
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `docs/security.md:157` · **Goal:** in · **Confidence:** proven · **Evidence:** `docs/security.md:157` and `.bkit/core/.bkit/providers.md:133` say the file is ignored inside a Git repo when Git cannot list `.bkit`, with no exception. `.bkit/core/engine/commands/launch.ts:55` returns "not tracked" on `ENOENT`. Observed on the built `dist/commands/launch.js`: with no `git` on `PATH`, a clone's tracked file was loaded and no warning was printed. The plan's Edge Cases table chooses that behaviour, so the gap is in the two docs, not in the code.
  - **DONE WHEN:** both docs say that the file still loads when Git is not installed, and `.bkit/providers.md` is re-rendered with its `.bkit/version` pin
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/shipped-docs-refs.test.ts` `the launcher docs say .bkit/.env still loads when Git is not installed` fails on neither doc naming the exception

<!-- bkit:task 4 end -->
