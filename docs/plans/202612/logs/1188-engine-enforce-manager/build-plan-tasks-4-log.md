Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 15: Path traversal in unvalidated --fid escapes .worktrees/ and the repository root to load bkit.workflows.<workflow>.escalate from an out-of-repo package.json — added FID_SLUG allowlist validation in failVerb exiting EXIT.USAGE before path resolution (.bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 16: closeWorkflow and summaryVerb compare at >= startAt lexicographically (dropping same-second .sssZ rows and leaking positive-offset rows), omit chronological sorting/dedup under merge=union, and disagree on workflow-less rows — shared tsCompare, dedupeStatusRows, and activeRunStatusRows across ledgers/status.ts, run-facts.ts, counters.ts, summary.ts, and workflows.ts (.bkit/core/engine/ledgers/status.ts, .bkit/core/engine/commands/workflow/run-facts.ts, .bkit/core/engine/commands/workflow/counters.ts, .bkit/core/engine/commands/workflow/summary.ts, .bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 17: isManagedRun throws unhandled filesystem errors on unreadable entries or concurrent manage/ removal and skips symlinked parent directories instead of matching guardManaged — wrapped readdirSync and lstatSync in isManagedRun to return false on ENOENT/ENOTDIR and fail closed with true on permission/inspect errors without filtering symlinked parents (.bkit/core/engine/commands/lib.ts)
DONE — TASK 18: computeUnstickStats crashes bkit stats and runAnalysis with unhandled TypeError or NaN poisoning on null or malformed outcome.unsticks rows — guarded r.unsticks shape, finite non-negative integer episodes/rows, array list, and string transition fields in computeUnstickStats (.bkit/core/engine/commands/analysis.ts)
DONE — TASK 19: invalidEscalateSettings and detectInvalidEscalateSettings silently accept partial escalate objects ({ maxEscalate: 2 }, { ask: true }, {}) that readEscalateSetting rejects loudly — removed undefined-skip guards in invalidEscalateSettings so missing ask or maxEscalate is flagged (.bkit/core/engine/shared/settings.ts)
