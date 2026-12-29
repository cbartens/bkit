Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A third-party repo cloned next to the bkit checkout carries its own `scripts/secrets/bkit-secrets.mjs`; when the owner runs `scripts/secrets/bkit-rotate-gh-token.sh`, that file and its config run as the owner, with `gh`'s stored login and with the new PAT already written to the clone's `.bkit/.env`
      **Severity:** MEDIUM · **Class:** architectural · **Fixable:** false · **Location:** `scripts/secrets/bkit-rotate-gh-token.sh:146` · **Goal:** out · **Confidence:** likely · **Evidence:** The step-4 loop visits every folder under `ROOT`, which defaults to the folder that holds the checkout (`scripts/secrets/bkit-rotate-gh-token.sh:23`, `:142`). For each folder that holds `scripts/secrets/bkit-secrets.mjs` (`:145`), it runs that folder's own copy with `node` (`:146`, `:150`, `:168-169`), with no trust check first. That copy imports its folder's `bkit-secrets.config.mjs` (`scripts/secrets/bkit-secrets.mjs:819-820`, `:538-540`). `bkit-secrets.mjs` is a copy-and-own template (`.bkit/templates/scripts/secrets/`), so every bkit consumer clone has a file at that path, written by that repo's own authors. The github store removes `GH_TOKEN` and calls `gh` with its stored login (`scripts/secrets/bkit-secrets.mjs:111-115`). Step 2 has already written the new PAT into the clone's `.bkit/.env` if that file has a `BKIT_GH_TOKEN` line (`scripts/secrets/bkit-rotate-gh-token.sh:75-77`, `:104`). `docs/security.md:169` describes the script as updating "every sibling checkout". The script is not shipped (`package.json` `files`), arrived with the `dev` merge in this round's range, and no plan task covers it. It was read, not run.
  - **DONE WHEN:** No agent can settle this, because which sibling checkouts the rotation may run code in is a trust-model choice that nobody has made. The owner picks one: for example, an explicit list of checkouts passed with a flag or kept in a user-level file, a confirmation for each checkout, or only checkouts whose `origin` belongs to the token's `login`. The script then runs no `node` in a checkout outside that set and writes no token to one, and `docs/security.md:169` says so.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/rotate-gh-token.integration.test.ts` `bkit-rotate-gh-token.sh > runs no code from a sibling checkout outside the trusted set` fails on a marker file that a sibling's planted `scripts/secrets/bkit-secrets.mjs` writes (stubbed `pbpaste`, `curl` and `pbcopy` on `PATH`, temp `--root`)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A cloned repo next to the bkit checkout tracks a `.bkit/.env` with a `BKIT_GH_TOKEN=` line; `bkit-rotate-gh-token.sh` writes the owner's new PAT into that tracked file, where a later `git commit -a` publishes it, and step 4 can push it into that repo's Actions secrets
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/secrets/bkit-rotate-gh-token.sh:77` · **Goal:** out · **Confidence:** likely · **Evidence:** Step 2 collects every `$ROOT/*/.bkit/.env` that has a `BKIT_GH_TOKEN` line (`scripts/secrets/bkit-rotate-gh-token.sh:75-77`) and rewrites that line with the new token (`:94-113`, `:104`). It does not check whether git tracks the file, and it does not check that the old value is the token being rotated. The GUI launchers ignore a `.bkit/.env` that git tracks, because "a clone or PR brought it, so it is not the user's own file" (`.bkit/core/engine/commands/launch.ts:32-35`, `:63`; `docs/security.md:156`), and `docs/security.md:249` forbids committing `.bkit/.env`. Step 4 then runs that checkout's sync, which sets the secret on the repo that `gh repo view` names (`scripts/secrets/bkit-secrets.mjs:115`, `:136`). The script arrived with the `dev` merge in this round's range, and no plan task covers it. It was read, not run.
  - **DONE WHEN:** A sibling `.bkit/.env` that git tracks in its own checkout, judged by the same `git ls-files` check as `.bkit/core/engine/commands/launch.ts`, stays unchanged and is reported on a `!` line with `failed=1`. Step 4 does not sync that checkout.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/rotate-gh-token.integration.test.ts` `bkit-rotate-gh-token.sh > leaves a git-tracked sibling .bkit/.env unchanged` fails on the tracked file's `BKIT_GH_TOKEN` line holding the stubbed new token after a run (stubbed `pbpaste`, `curl` and `pbcopy` on `PATH`, temp `--root`)

<!-- bkit:task 2 end -->

<!-- bkit:task 3 start -->

- [ ] **TASK 3:** A PR adds `.agents/plugins/<name>/` whose folder name holds a right-to-left override (U+202E) and blank Braille glyphs (U+2800) between words; the board-sync advisory keeps both in `detect`, so a terminal or Markdown view reverses the rest of the line and shows the folder name as a spaced sentence inside the file-name code span
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/checks/tips/detect.ts:494` · **Goal:** in · **Confidence:** proven · **Evidence:** `isUnsafeTipCodePoint` drops only C0 controls, DEL, C1 controls, U+2028 and U+2029 (`.bkit/core/engine/checks/tips/detect.ts:494-496`). `stripUnsafeTipPath` also removes `\s`, brackets, `*`, `<` and `>` (`:513-515`). Unicode format characters (bidi controls U+202E, U+2066 and U+2069, and the zero-width space U+200B) and blank glyphs outside `\s` (U+2800) pass through: `node` on `dist/checks/tips/detect.js` returned all four from a test path. Observed with `dist/`: in a scratch consumer with `.claude/agents/`, a GitHub tracker, a board URL and an `.agents/plugins/<name>/mcp_config.json` whose header omits `projects`, a folder name holding U+202E and U+2800 made `buildGithubProjectAdvisory` return `github-project-board-sync-unconfigured` with both code points in `detect` and no line break. Task 6's fix holds: no line break, backtick or `**Action:**` markup gets through. The leftover is a one-line display spoof inside a code span in output addressed to agents (`.bkit/core/engine/checks/after/index.ts:75-76`), which `docs/security.md:122` leaves unfenced. The tips that use the same helper (`.bkit/core/engine/checks/tips/catalogue.ts:151`, `:284`) have the same gap.
  - **DONE WHEN:** `stripUnsafeTipChars` in `.bkit/core/engine/checks/tips/detect.ts` also drops every Unicode format character (`\p{Cf}`, which covers bidi controls and zero-width characters) and the blank-glyph code points outside `\s` (U+2800, U+3164, U+115F, U+1160, U+FFA0). The board-sync `detect` and the tips that share the helper then contain none of them.
  - **TEST FIRST:**
    - `.bkit/core/engine/checks/after/github.test.ts` `buildGithubProjectAdvisory > strips bidi controls and blank glyphs from a plugin folder name it names` fails on `detect` containing U+202E and U+2800 from an `.agents/plugins/<name>/mcp_config.json` whose header omits `projects`

<!-- bkit:task 3 end -->

<!-- bkit:task 4 start -->

- [ ] **TASK 4:** The new PAT stays on the clipboard when `bkit-rotate-gh-token.sh` stops before line 85 (a failed `curl`, a `/user` reply without `login`, or no file with a `BKIT_GH_TOKEN` line), although the script says it clears the clipboard
      **Severity:** LOW · **Class:** mechanical · **Fixable:** true · **Location:** `scripts/secrets/bkit-rotate-gh-token.sh:85` · **Goal:** out · **Confidence:** likely · **Evidence:** The `trap` that empties the clipboard is set at `scripts/secrets/bkit-rotate-gh-token.sh:85`, after the token is read (`:56`), checked against GitHub (`:63-70`) and the target files collected (`:75-83`). Under `set -euo pipefail` (`:19`), a failed `curl` (`:63-64`) or a `python3` error reading `login` (`:70`) ends the script, and `:80-82` exits after GitHub has already accepted the token. None of these paths runs the trap, while the header promises "Clears the clipboard." (`:14`). Every app the owner runs can read the macOS clipboard. The owner put the token there, so the gap only lengthens its exposure. The script arrived with the `dev` merge in this round's range, and no plan task covers it. It was read, not run.
  - **DONE WHEN:** The clipboard-clearing `trap` is set right after the token is read from the clipboard, so every exit path, failures included, empties the clipboard.
  - **TEST FIRST:**
    - `.bkit/core/engine/audits/repo/rotate-gh-token.integration.test.ts` `bkit-rotate-gh-token.sh > clears the clipboard when no sibling .bkit/.env has the key` fails on the `pbcopy` stub never being called after the run exits 1 at the no-files check

<!-- bkit:task 4 end -->
