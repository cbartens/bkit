Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log
DONE — TASK 25: Validate `--chose` and scan `--chose` with `OWNER_ONLY_PROTECTED_PATH` in `decisions record --workflow=debug --by=manager` — refuses owner-only paths in `--chose` with exit 7 and non-`Approve` choices with exit 2 (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 26: Expand `OWNER_ONLY_PROTECTED_PATH` leading/trailing delimiter boundaries — uses `(?:^|[^A-Za-z0-9$])` and `(?=$|[^A-Za-z0-9_-])` while preserving `process.env` and `import.meta.env` (.bkit/core/engine/commands/workflow/open-decision.ts)
DONE — TASK 27: Keep latest row for non-file-backed `debug.sensitive-file` in `choiceRowsOf` — updates `out[prev] = r` so `buildSummary` surfaces amended `words`, `reason`, and `evidence` (.bkit/core/engine/commands/workflow/summary.ts)
DONE — TASK 28: Enforce `Approve` choice and `OWNER_ONLY_PROTECTED_PATH` check on `--chose` in `decisions record --workflow=debug --by=manager` — rejects non-`Approve` values with exit 2 and CI/env/secrets paths with exit 7 (.bkit/core/engine/commands/workflow/decisions.ts)
DONE — TASK 29: Match unnormalized path separators and compact delimiters in `OWNER_ONLY_PROTECTED_PATH` — matches repeated separators and `/./` segments plus compact prefix/suffix delimiters without matching `process.env` or `import.meta.env` (.bkit/core/engine/commands/workflow/open-decision.ts)
