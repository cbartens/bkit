Verdict: PASS

<!-- verdict:end -->

# Build Plan

## Execution Log

DONE — TASK 14: `git --attr-source <tree-ish>` bypasses `parseGit`, letting force-pushes and every newly guarded `git reset`, `git stash` and `git push` run unblocked (`allow`) across all parsed guardrails hooks — added `"--attr-source"` to `GIT_GLOBAL_VALUE_OPTS` and re-rendered all five host guardrails mirrors via `bkit upgrade` (.bkit/core/hooks/guardrails-deny.js)
