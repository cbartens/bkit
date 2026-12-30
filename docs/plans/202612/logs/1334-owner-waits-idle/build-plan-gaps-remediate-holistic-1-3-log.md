Verdict: CONCERNS
Fixed: 4

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: cli.test.ts `--opencode=openai` is rejected — no source change in this step; fixed by the `dev` merge, which brought in ac73f968d; `cli.test.ts` passes 154 of 154 (9db808935)
DONE — Gap 2: cli.test.ts `--opencode=anthropic` is rejected — no source change in this step; same merge and same run as Gap 1 (9db808935)
DONE — Gap 3: format [stage]: exit 3 — no source change; a false report from the nested fixture gate in scripts/gate/bkit-gate-changed.test.mjs, open in docs/failures.jsonl as `gate-changed-test-leaks-outer-report-dir-into-nested-gate`; the real format stage is not in the failed list of build-holistic-gate-3.log (tmp/1334-gaps-h13-tests-changed.log shows it clean on the 17 merged files)
DONE — Gap 4: types [stage]: exit 3 — no source change; same leak and same ledger row as Gap 3; `pnpm typecheck` ran in tmp/1334-gaps-h13-tests-changed.log with no error, and types is not in the failed list of build-holistic-gate-3.log
DONE — Local tests: `bkit tests changed` ran 17 files; vitest 92 files (7096 passed, 3 skipped) and 134 files (9881 passed), node --test 40 of 40 and bats 44 of 44 passed, then the 3600s tests-lock hold limit stopped it in graph:check (exit 4, not a test failure); graph:check, instructions and tables were then run alone and exited 0 (tmp/1334-gaps-h13-tests-changed.log)
