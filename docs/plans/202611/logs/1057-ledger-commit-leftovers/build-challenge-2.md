Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Security — auth, secrets, input validation, data exposure, OWASP, data-access policies / tenancy.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit ledgers commit --path` from a subdirectory whose own path or parent replaced a tracked file skips checking ancestors at or above `--root`, silently deleting that tracked file from the index and committing its deletion alongside the named file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1250`
  - **DONE WHEN:** `commitOnePath` resolves the repository toplevel (`gitRaw(root, ["rev-parse", "--show-toplevel"])`) and `root`'s repository-relative prefix (`gitRaw(root, ["rev-parse", "--show-prefix"])`), failing closed with `CommandError(EXIT_STAGE, ...)` if either fails, constructs the full repo-relative POSIX path for `inside` (stripping only the trailing line break from `top` and `prefix`), and walks every ancestor of that full repo-relative path up to the repository toplevel checking both `ls-files -z` and `ls-tree -z HEAD` with `--literal-pathspecs` against the toplevel. Invoking `bkit ledgers commit --path=child.md` when `--root` (or `cwd`) is itself a directory that replaced a tracked or staged file (whether staged-deleted via `git rm` or merely unlinked on disk) or sits beneath such a replaced ancestor refuses with `CommandError(EXIT_STAGE, ...)` naming the replaced ancestor while leaving `HEAD` and `.git/index` byte-identical, while valid nested files inside subdirectories (including metacharacter directory names and unrelated top-level blobs sharing a subdirectory name) still commit alone (`.bkit/core/.bkit/workflows.md` § Key Decisions — Bookkeeping selection, `docs/security.md` § Input validation, `docs/architecture.md` § Package boundaries). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `subdirectory root refuses replaced tracked file ancestors at or above root` fails on invoking `commitBookkeeping` with `root` set to `<repo>/sub` (both staged-deleted `git rm sub` and unstaged `fs.unlinkSync`) and `<repo>/sub/nested` with `path: "child.md"` silently deleting `sub` from `.git/index` and committing `D sub` alongside `A sub/child.md` or `A sub/nested/child.md`, and on an unborn branch with `sub` staged in the index silently evicting `sub` instead of throwing `CommandError` (`EXIT_STAGE`) with `HEAD` and `.git/index` byte-identical

<!-- bkit:task 1 end -->
