Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 8: `bkit ledgers commit --path` from a subdirectory skips ancestors at or above `root`, silently deleting a replaced tracked file from `HEAD` or dropping a staged new file from the index alongside committing the named file — `commitOnePath` now resolves the repository toplevel and `root`'s repo-relative prefix via `rev-parse --show-toplevel` and `rev-parse --show-prefix` (failing with `EXIT_STAGE` if either fails) and walks every ancestor up to the toplevel via `--literal-pathspecs ls-files -z` and `ls-tree -z HEAD`, verified by unit suites (`ledger-boundaries.test.ts` 6/6, `ledgers.test.ts` 151/151), `bkit:check:dist`, `typecheck`, `lint`, and a scratch `dist/cli.js` subdirectory dogfood run (`.bkit/core/engine/commands/workflow/ledgers.ts`, `dist/commands/workflow/ledgers.js`).
