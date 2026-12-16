Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 11: `continuedByOwnerEscalate` authorizes escalate allowance grants from unrelated non-escalate `owner-pause`/`owner-answer` rows and ignores `merge=union` timestamp order — sorted `activeEscalateRunRows` chronologically by `at` (`tsCompare`, stable on ties) and required `continuedByOwnerEscalate` to verify an owner `owner-answer` strictly after `lastGrant` and `lastEscalatePause` with no intervening non-escalate `owner-pause` (.bkit/core/engine/commands/workflow/counters.ts)
DONE — TASK 12: Numeric `episode` or all-digit `commit` values written via `bkit status row` crash `counters escalate` / managed `workflows fail` with undeclared exit 3 and drop episodes or commit counts — preserved numeric `episode`/`commit` strings in `extraField`, accepted finite numbers in `directedRowProblems`, `managerUnstickEpisodes`, and `checkEscalateCap`, and tracked `UnstickEpisode.rows` for `summary.ts` and `workflows.ts` (.bkit/core/engine/commands/workflow/status.ts, .bkit/core/engine/ledgers/status.ts, .bkit/core/engine/commands/workflow/counters.ts, .bkit/core/engine/commands/workflow/summary.ts, .bkit/core/engine/commands/workflow/workflows.ts)
DONE — TASK 13: Subsequent non-escalate `owner-pause` + `owner-answer` rows authorize an unauthorized `bkit counters grant --point=<workflow>.escalate` allowance after any prior `reason: "escalate"` pause in the active run — verified `continuedByOwnerEscalate` requires an owner `owner-answer` strictly after `lastGrant` whose immediately preceding `owner-pause` is strictly after `lastGrant` with `reason === "escalate"` (.bkit/core/engine/commands/workflow/counters.ts)
DONE — TASK 14: Unquoted `--file` path interpolated into `grantCommand` and `question` enables shell command injection and prompt breakout when workflows execute `grantCommand` — POSIX single-quoted `--file` via `posixSingleQuote` in `checkEscalateCap` and sanitized/fenced `grantCommand` via `inlineCodeSpan` in `formatEscalateOwnerQuestion` (.bkit/core/engine/commands/workflow/counters.ts)
