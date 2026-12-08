Verdict: PASS
Failures: 0
Fixable: false
Tasks: 6, 7
Loosened: none

<!-- verdict:end -->

# Plan Verification

## Scope

Group 2

## Groups Verified

None

## Integration Gaps

None

## Previously Attempted

None

## Notes

- **Task 6 satisfied:** `commitOnePath` in `.bkit/core/engine/commands/workflow/ledgers.ts` inspects `HEAD` entries and each `HEAD` ancestor relative to `root` using `gitRaw(root, ["--literal-pathspecs", "ls-tree", "-z", "HEAD", "--", parent])` (guarded by `hasHead` via `rev-parse -q --verify HEAD`), refusing when `headParent.status !== 0 || (headParent.stdout !== "" && !headParent.stdout.startsWith("040000 tree "))`. `dist/commands/workflow/ledgers.js` is rebuilt to match. `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` adds `subdirectory root checks HEAD ancestors relative to root` (matching Derived Test Matrix row 9), covering staged-deleted tracked file ancestors under a subdirectory root (direct and deeper), valid nested files with a same-named top-level blob, and a literal `:(top)` directory ancestor while preserving `HEAD` and `.git/index`.
- **Task 7 satisfied:** `commitOnePath` in `.bkit/core/engine/commands/workflow/ledgers.ts` wraps `fs.lstatSync(abs, { throwIfNoEntry: false })` in `try/catch`, rethrowing any non-`ENOENT` error (`ENOTDIR`, `ELOOP`, `ENAMETOOLONG`, `EACCES`, or missing code) as `CommandError(EXIT_STAGE, ...)` naming `--path` before any index or `HEAD` write. `dist/commands/workflow/ledgers.js` is rebuilt to match. `.bkit/core/engine/commands/workflow/ledger-boundaries.test.ts` adds `non-directory and symlink-loop path ancestors fail with EXIT_STAGE` (matching Derived Test Matrix row 10), verifying `runCommand` exits `4` (`EXIT_STAGE`) with empty stdout, `[bkit-ledgers]` and `--path` on stderr, and unchanged `HEAD` and `.git/index`.
- **Test-first audit:** `build-tests-green-2-1.md` reports `Enforced: true`, `Verdict: PASS`, `Gaps: 0`, `Unproven: 0` with both Group 2 tests proved `red -> passed`; no existing tests were modified or loosened.
- **Other group-diff changes:** `docs/deferrals.jsonl` records the two `LOW` challenge-round-1 findings (`1057-ledger-commit-leftovers-challenge-low-bkit-core-engine-commands-workflow-ledgers-ts-1250`, `1057-ledger-commit-leftovers-challenge-low-bkit-core-engine-commands-lib-ts-564`) with `reason: "low-severity"`. `build-decision-1-1.md` has no recorded answers and no gap required one.

## Identified Gaps Log

None
