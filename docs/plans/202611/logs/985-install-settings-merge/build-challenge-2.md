Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** An outside party's repo cloned beside the bkit checkout carries its own `scripts/secrets/bkit-secrets.mjs`, and the owner's next `BKIT_GH_TOKEN` rotation runs that code with the owner's `gh` login, right after writing the new token into every sibling `.bkit/.env` and the launchd env file
      **Severity:** HIGH · **Class:** architectural · **Fixable:** false · **Location:** `scripts/secrets/bkit-rotate-gh-token.sh:146` · **Goal:** out · **Confidence:** likely · **Evidence:** The Actions step loops over every folder under `ROOT` (`scripts/secrets/bkit-rotate-gh-token.sh:142`), and `ROOT` defaults to the folder that holds this checkout (`:23`). In any folder that has the file (`:145`), it runs `node scripts/secrets/bkit-secrets.mjs list --store github` (`:146`), then `sync --dry-run`, `sync` and `drift` (`:150`, `:168-169`). The `list` call runs before anything checks that the folder is a checkout the owner trusts. `bkit-secrets.mjs` is copy-and-own (`.bkit/templates/scripts/secrets/bkit-secrets.mjs:2-3`), so the code that runs is whatever that repo committed. It also loads the repo's `bkit-secrets.config.mjs` through a dynamic `import()` (`.bkit/templates/scripts/secrets/bkit-secrets.mjs:540`), so even reading a sibling's secret scope runs that sibling's code. By then the new token is already in every sibling `.bkit/.env` that had the line and in the launchd env file (`:75-79`, `:94-112`). Merely cloning a repo to read it therefore becomes running its code with the owner's credentials. No workspace-trust prompt stands in between. `docs/security.md` § Shell-Edit Inspection treats repo-provided source as untrusted ("Never run what is inspected"). § `.bkit/.env` scope treats a file that a clone brought as not the user's own. The script is not shipped (`package.json` `files` has no `scripts/`). It reached this branch through the `origin/dev` merge `034cedb05` (commit `0766fc3e1`), outside the #985 plan.
  - **DONE WHEN:** The owner has decided which checkouts the rotation may run code in, and the script runs no `node` in a folder outside that set. Options include an explicit list such as `harvest/consumers.md`, one `--repo` flag per checkout, or a confirmation per folder. No agent can settle this. Every way to learn a sibling's secret scope imports that sibling's own config module, so some trust list is needed, and which list to use is the owner's call.
  - **TEST FIRST:**
    - `tests/shell/bkit-rotate-gh-token.bats` `runs no bkit-secrets.mjs from a folder outside the trusted checkouts` fails on a stub sibling's `scripts/secrets/bkit-secrets.mjs` writing its marker file during a run with `pbpaste`, `pbcopy`, `curl` and `launchctl` stubbed on `PATH`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A cloned repo that tracks a `.bkit/.env` holding a `BKIT_GH_TOKEN` line gets the owner's new token written into that tracked file by the rotation, so the next commit of all changes in that repo publishes the token
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/secrets/bkit-rotate-gh-token.sh:77` · **Goal:** out · **Confidence:** likely · **Evidence:** The file list takes every `"$ROOT"/*/.bkit/.env` that `[ -f ]` accepts and that has the key (`scripts/secrets/bkit-rotate-gh-token.sh:75-77`). Nothing checks whether git tracks the file, and `[ -f ]` follows a symbolic link. The Python rewrite then writes the token, and `os.replace` puts a regular file at that path (`:94-112`), so a tracked link becomes a modified tracked file holding the token. The GUI launchers refuse exactly this file: `.bkit/core/engine/commands/launch.ts:31-35` treats a `.bkit/.env` that git tracks (under any letter case, or through a tracked `.bkit` link) as "not the user's own file". `docs/security.md` § `.bkit/.env` scope documents that rule, and § Public repo content says `.bkit/.env` must never be committed. The script reached this branch through the `origin/dev` merge `034cedb05`, outside the #985 plan.
  - **DONE WHEN:** The rotation skips a `.bkit/.env` that git tracks in its checkout and prints one line naming it. It uses the same `git ls-files` test `launch.ts` uses, and never writes the token into such a file. An untracked `.bkit/.env` is updated as today.
  - **TEST FIRST:**
    - `tests/shell/bkit-rotate-gh-token.bats` `leaves a git-tracked .bkit/.env in a sibling checkout unchanged` fails on the tracked file holding the stubbed new token after the run

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A contributor plants a `bkit-*` hook command, or a `hooks` event key, that breaks the line with a Unicode line or paragraph separator instead of a newline, and `bkit check` still copies the break into the agent checklist and `.bkit/advisories.md`, because `oneLine` folds only C0 controls and DEL
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/install/write.ts:839` · **Goal:** in · **Confidence:** possible · **Evidence:** Several places fold consumer text with `oneLine` before printing it: `findingLabel` (`.bkit/core/engine/install/write.ts:838-839`), `named` (`:862-865`), the `removed` / `would remove` line (`:887`) and the look-alike warning (`:898`). `oneLine` (`.bkit/core/engine/shared/text.ts:36-43`) treats as control characters only code points below U+0020 and U+007F. A probe against the built `dist/shared/text.js` keeps U+2028, U+2029, U+0085 and U+009B unchanged, and folds LF and ESC. `bkitHookFile` (`write.ts:239-242`) still matches a `bkit-*.cjs` token followed by U+2028, so the moved-hook rule names such a command. The text reaches `Detect:` under the line that tells an agent to apply each item (`.bkit/core/engine/checks/after/index.ts:76-77`, `:143`, `:216`). The two round-2 tests in `.bkit/core/engine/install/write.test.ts` check only C0 controls: their pattern stops at U+001F and U+007F. No one has checked whether a model reads U+2028 as a line break, so confidence is `possible`. Cross-reference: plan Task 6, and `docs/security.md` § Untrusted Content & Prompt Injection. · **Prior:** C1-5
  - **DONE WHEN:** Every consumer-held string that the retired-entry report names has U+0085, U+2028, U+2029 and the other C1 controls (U+0080 to U+009F) folded the same way as C0 controls. That covers a moved-hook command, a `hooks` event key and an edited entry's held value, before each reaches the `retired-settings-entry` `detect` text, a `removed` / `would remove` line or an edited warning. The fold may live in `oneLine` itself or in the report. A string without these characters is named byte for byte as today.
  - **TEST FIRST:**
    - `.bkit/core/engine/install/write.test.ts` `writeTier2JsonContained — retired settings entries > a moved bkit hook command holding a Unicode line separator is named on one line in the advisory and the removed line` fails on the dry run's `retired-settings-entry` `detect` holding U+2028, and on the real run's `removed` line holding it too

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The rotation can exit with the accepted token still on the clipboard, even though its header promises to clear it: this happens when no sibling file holds a `BKIT_GH_TOKEN` line, or when a later command fails under `set -e`
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/secrets/bkit-rotate-gh-token.sh:85` · **Goal:** out · **Confidence:** likely · **Evidence:** The `trap 'printf "" | pbcopy' EXIT` is set only at `scripts/secrets/bkit-rotate-gh-token.sh:85`. That is after the token is read from the clipboard (`:56`) and accepted by GitHub (`:63-69`), and after the no-file exit at `:82`. A failing `curl` or `python3` login parse also aborts the script under `set -euo pipefail` (`:19`) before the trap is set. Step 5 of the header says the script clears the clipboard. `docs/security.md` § Credential surfaces names this script as the Mac rotation route. No outside party is involved: the owner put the token on the clipboard, so this stays LOW. The script reached this branch through the `origin/dev` merge `034cedb05`, outside the #985 plan.
  - **DONE WHEN:** The clipboard-clearing trap is set right after the clipboard is read, so every exit after `pbpaste` clears the clipboard, including an exit on any error.
  - **TEST FIRST:**
    - `tests/shell/bkit-rotate-gh-token.bats` `clears the clipboard when no file holds a BKIT_GH_TOKEN line` fails on the stub `pbcopy` never being called on that exit

<!-- bkit:task 4 end -->
