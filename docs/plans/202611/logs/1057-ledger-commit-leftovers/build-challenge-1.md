Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `bkit ledgers commit --path` from a subdirectory skips ancestors at or above `root`, silently deleting a replaced tracked file from `HEAD` or dropping a staged new file from the index alongside committing the named file
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/ledgers.ts:1250`
  - **DONE WHEN:** `commitOnePath` resolves the repository toplevel and `root`'s repo-relative prefix (for example via `gitRaw(root, ["rev-parse", "--show-toplevel"])` and `gitRaw(root, ["rev-parse", "--show-prefix"])`, failing with `EXIT_STAGE` if either fails) and runs the ancestor loop across every ancestor from the target file's parent all the way up to the repository toplevel using `--literal-pathspecs` `ls-files` and `ls-tree` at the toplevel, so invoking `bkit ledgers commit --path=file.md` from a subdirectory `sub` (or `sub/deeper`, or with `--root=<repo>/sub`) refuses with `EXIT_STAGE` and leaves `HEAD` and `.git/index` byte-unchanged whenever `sub` or an ancestor above `root` replaced a tracked file in `HEAD` (staged-deleted or unlinked on disk), a tracked symlink in `HEAD`, or a staged new file in the index, while preserving Task 6's positive controls for valid nested files and literal pathspec directory names (`.bkit/core/.bkit/workflows.md` § Key Decisions — Bookkeeping selection, `docs/architecture.md` § Package boundaries, `docs/security.md` § Input validation). `dist/commands/workflow/ledgers.js` is rebuilt to match.
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` `subdirectory root refuses tracked or staged file ancestors at or above root` fails on `commitBookkeeping` with `root` set to `sub` or `sub/deeper` returning `committed` and deleting a replaced tracked file `sub` from `HEAD` (both staged-deleted and unstaged-deleted) or dropping a staged new file `sub` from the index alongside committing `sub/file.md` or `sub/deeper/leaf.md`

<!-- bkit:task 1 end -->
