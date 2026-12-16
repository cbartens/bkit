Verdict: FAIL
Strategy: STANDARD
Fixed: 0

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
BLOCKED — Gap 1: TASK 18 `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` — requires planned-test rewrite (not a source bug): `statusLocation` in `.bkit/core/engine/commands/lib.ts` and `routeFile` in `.bkit/core/engine/commands/workflow/status.ts` already locate and read the external linked worktree `status.jsonl` (`debugMode: "SOAK"` is returned), while `debugStart` (`status.ts:381-382`, documented at `status.ts:648-649`) intentionally computes `debugAttempt` via `runNumber(runs, "debug")` when `--prompt-file` is passed, which is `1` for the single `workflow-started` debug run seeded by the test fixture; cannot edit the recorded planned test directly — rewrite the recorded test via a takeover task or tests step to either seed 2 closed debug runs before the open debug run (so `runNumber(runs, "debug")` is `3`) or assert `{ debugAttempt: 1, debugMode: "SOAK" }`
