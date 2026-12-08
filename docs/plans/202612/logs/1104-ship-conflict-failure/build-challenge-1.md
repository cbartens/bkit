Verdict: CONCERNS
Failures: 0

<!-- verdict:end -->

# Build Challenge

Lens: Bugs and edge cases — null safety, off-by-one, error paths, data integrity.

## Findings Log

<!-- bkit:task 1 start -->

- [ ] **TASK 1:** `resolveSentinelPath` crashes with an unhandled `ENOTDIR` / `ELOOP` exception instead of `EXIT.USAGE` when `--sentinel` traverses a regular-file ancestor or symlink loop
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2493`
  - **DONE WHEN:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts` resolves containment without calling `fs.lstatSync` bottom-up across unvalidated descendants (handling `ENOTDIR`/`ELOOP` or walking segments top-down from `realTop`), throwing `CommandError(EXIT.USAGE, ...)` (exit 2) when `--sentinel` traverses a regular-file ancestor, a symlink-to-file ancestor, or a symlink loop (making line 2513's `!st.isDirectory()` check reachable and upholding `docs/security.md` § Input validation and `branches sync`'s exit-code contract), `dist/commands/workflow/branches.js` is rebuilt, and the new unit test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2` fails on `resolveSentinelPath` throwing an uncaught `ENOTDIR` (for a regular-file or symlink-to-file ancestor) or `ELOOP` (for a symlink loop) from `fs.lstatSync(cur, { throwIfNoEntry: false })` at `branches.ts:2493` through `runCommand` instead of returning exit 2 with `CommandError(EXIT.USAGE)`

<!-- bkit:task 1 end -->

<!-- bkit:task 2 start -->

- [ ] **TASK 2:** `resolveSentinelPath` rejects valid relative `--sentinel` paths with `EXIT.USAGE` when `bkit branches sync` runs from a symlinked checkout root or its subdirectory
      **Severity:** MEDIUM · **Class:** mechanical · **Fixable:** true · **Location:** `.bkit/core/engine/commands/workflow/branches.ts:2489`
  - **DONE WHEN:** `resolveSentinelPath` in `.bkit/core/engine/commands/workflow/branches.ts` resolves relative `--sentinel` paths against `fs.realpathSync(cwd)` while validating every segment beneath `realTop` top-down against symlinks and non-directory ancestors, so `bkit branches sync --merge` and `--reconcile-feature` accept valid in-repo relative `--sentinel` paths when invoked from a symlinked checkout root or subdirectory (while still rejecting out-of-repo paths and in-repo symlinks per `docs/security.md` § Input validation), `dist/commands/workflow/branches.js` is rebuilt, and the new unit test passes
  - **TEST FIRST:**
    - `.bkit/core/engine/commands/workflow/branches.test.ts` `sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root` fails on `resolveSentinelPath` walking `path.resolve(cwd, raw)` up to the symlinked checkout root, skipping it because `st.isSymbolicLink()` is true at `branches.ts:2494`, and throwing `CommandError(EXIT.USAGE, "--sentinel must resolve inside ...")` (exit 2) for a valid relative `--sentinel`

<!-- bkit:task 2 end -->
