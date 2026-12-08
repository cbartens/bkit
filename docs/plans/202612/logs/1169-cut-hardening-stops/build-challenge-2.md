Verdict: CONCERNS
Failures: 0
Coverage: partial diff coverage - security-relevant omitted files read with git diff def5dc777...HEAD; rendered dist/ builds and host hook mirrors not read line by line

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies, tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** A cloned repository or a checked-out PR branch that tracks its env file as `.bkit/.ENV` (a case variant, on the default case-insensitive macOS disk) or behind a tracked `.bkit` symbolic link to a folder holding `.env` still gets `BKIT_CURSOR_BIN=./payload` or `BASH_ENV` into `bkit cursor`, `bkit opencode` and `bkit antigravity`, because `isTrackedByGit` asks git only about the exact path `.bkit/.env` while `loadBkitEnv` opens whatever file the disk resolves that path to
      **Severity:** HIGH · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/launch.ts:32` · **Goal:** in
  - **DONE WHEN:** `loadBkitEnv` passes no key from a `.bkit/.env` that the checkout brought under any spelling or path: it is ignored, with the same one printed line, when `.bkit` or `.bkit/.env` is a symbolic link (lstat), and when git tracks the file under a case variant (for example a `:(icase).bkit/.env` pathspec to `git ls-files --error-unmatch`) or tracks the file it resolves to; the user's own untracked regular `.bkit/.env` still passes every key and a non-empty shell value still wins (decision `1169-launcher-passes-every-bkit-env-key-shell-wins`); `docs/security.md:152` ("A `.bkit/.env` that git tracks ... is ignored") is then true for these cases. Evidence, probed with fake values against `dist/commands/launch.js` at HEAD: a force-added plain `.bkit/.env` gives `BKIT_CURSOR_BIN` null (Task 14 holds), but a tracked `.bkit -> tools/cfg` link with tracked `tools/cfg/.env` gives "./payload", and a tracked `.bkit/.ENV` with `core.ignorecase=true` gives "./payload"; `git ls-files --error-unmatch -- .bkit/.env` exits 1 in both. The `launch.test.ts` tests that Task 14 added mock `spawnSync`, so no test runs real git against these layouts.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a .bkit/.env reached through a tracked .bkit symbolic link` fails on the returned env's `BKIT_CURSOR_BIN` being "./payload" from a real `git init` repository whose committed `.bkit` link points at a committed folder holding `.env`
    - `.bkit/core/engine/commands/launch.integration.test.ts` `loadBkitEnv ignores a tracked case variant of .bkit/.env on a case-insensitive disk` fails on `BKIT_CURSOR_BIN` being "./payload" when `.bkit/.ENV` is committed (skipped where the temporary folder's disk is case-sensitive)

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** A collaborator pushes `docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed` as a relative symbolic link to an untracked, gitignored file inside the repository (`.bkit/.env`, `.env`, a local notes file); on a pending conflict, ship's `branches sync --merge` or `--reconcile-feature` checks the link out, `sentinelWriteEscape` accepts it because its real path stays inside the repository, and `writeSentinel`'s `fs.writeFileSync(sentinelPath, "")` follows the link and empties that file, which git cannot restore
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2586` · **Goal:** in
  - **DONE WHEN:** writing the marker never truncates an existing file: `writeSentinel` creates it with `O_WRONLY | O_CREAT` and no `O_TRUNC` (an append-mode open and close, the same effect as the `touch` that `bkit-ship-conflict-resolve.md` Step 11 now uses), so an in-repository leaf link is still "written" as plan line 121 and Task 15's DONE WHEN require (the marker path exists) while the file it points at keeps its bytes on both the `--merge` and `--reconcile-feature` paths; the exit codes, `sentinel` and `sentinelError` output of each path are unchanged. The base code opened the marker with `O_NOFOLLOW` and never truncated through a link; Task 15 closed only the outside-the-repository target, and its two tests point the link at a file in a `tmp()` folder, so no test covers an inside target.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--merge does not empty an untracked in-repository file that a --sentinel leaf link from the merge target points at` fails on the untracked victim file in the clone reading "" instead of "precious content\n" after the pending merge of `origin/dev` (exit 24), when `origin/dev` carries `SENTINEL` as a relative link to that file (fixture as in the `--merge ... outside the repository` test at `branches.test.ts:4230`, victim moved inside the clone and left untracked)
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `--reconcile-feature does not empty an untracked in-repository file that a --sentinel leaf link from the pending merge points at` fails on the same victim reading "" after the run exits 24, with the remote feature commit adding `FEATURE_SENTINEL` as the relative link (fixture as in `branches.test.ts:3558`)

<!-- bkit:task 2 end -->
