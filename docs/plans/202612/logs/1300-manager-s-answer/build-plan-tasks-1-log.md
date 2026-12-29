Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 1: Rewrite old `by` values once during `bkit upgrade` — migrateStatusLogs/migrateStatusAnswerText, migrateDecisionAnswerBy in runBkitDocs (incl. linked worktrees), isStatusLog kept out of canonicalHashes, docs/migrations.md row; upgrade rewrote this checkout (.bkit/core/engine/ledgers/migrate.ts)
DONE — TASK 2: Switch the status-log readers to worker, manager and owner with why rerun — open-decision.ts, counters.ts, summary.ts and their test fixtures (.bkit/core/engine/commands/workflow/summary.ts)
DONE — TASK 3: Write by worker with an honest why, retire --by=headless and --by=rerun, name who decided in the summary — decisions.ts apply/record/answerRerun, summary choiceLine, status.ts types, bkit-build.md, instructions.md, cli.md, snapshot, test fixtures; removed the old apply --by=rerun tests (route --rerun is the only re-run writer) (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 4: managedRunFor and manager on a re-run answer in a bound managed run — lib.ts managedRunFor, answerRerun writes by manager when it holds (.bkit/core/engine/commands/lib.ts)
