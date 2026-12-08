Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 6: `bkit ledgers commit --path` from a subdirectory resolves `HEAD:${parent}` against the repository root, letting a replaced tracked file ancestor be deleted alongside the named file and falsely refusing valid nested files when a same-named root blob exists — `commitOnePath` now inspects `HEAD` entries and ancestors relative to `root` via `--literal-pathspecs ls-tree -z HEAD --`, passing all 5 `ledger-boundaries.test.ts` cases, 151 `ledgers.test.ts` unit cases, and a scratch CLI subdirectory dogfood check (`.bkit/core/engine/commands/workflow/ledgers.ts`, `dist/commands/workflow/ledgers.js`).
DONE — TASK 7: `bkit ledgers commit --path` crashes with an unhandled `ENOTDIR` or `ELOOP` exception instead of `CommandError(EXIT_STAGE)` when a path traverses a regular file or symlink cycle — `commitOnePath` now catches non-`ENOENT` `fs.lstatSync` errors (`ENOTDIR`, `ELOOP`, `ENAMETOOLONG`, `EACCES`) and throws `CommandError(EXIT_STAGE)` naming `--path` without altering `HEAD` or the index, verified by unit tests and scratch CLI dogfood exits of 4 with `[bkit-ledgers]` diagnostics (`.bkit/core/engine/commands/workflow/ledgers.ts`, `dist/commands/workflow/ledgers.js`).
