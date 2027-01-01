Verdict: FAIL
Fixed: 1

<!-- verdict:end -->

# Plan Gaps

## Remediation Log

DONE — Gap 1: the two `--opencode=openai` and `--opencode=anthropic` "→ rejected" tests in `.bkit/core/engine/cli.test.ts` — no code change; the merge of dev (905786756, which contains ac73f968d) fixes them: the file passes 154 of 154 alone and neither test fails in the new gate run (.bkit/core/engine/cli.test.ts)
BLOCKED — Gap 2: `format [stage]: exit 3` and `types [stage]: exit 3` in the gate's failed tests — not real stage failures (both real stages passed): a test fixture writes them into the outer report folder. The fix is in a file this branch does not change: `scripts/gate/bkit-gate-changed.test.mjs`, in `mechanicalGateFixture`'s `run()`, drop the inherited `BKIT_TEST_REPORT_DIR` as `gate()` does, and add a test that sets it and expects no report from the nested runs. Recorded in docs/failures.jsonl as `gate-changed-test-leaks-outer-report-dir-into-nested-gate`
BLOCKED — Gap 3: `gateguard-parity.integration.test.ts` "bounds rendered cold-start time and complete response size" — timing flake: cursor/unavailable-state took 1139ms against the 1000ms bound in the gate, and the test passes when its file is run alone with no code change. This branch does not change the file `.bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts`; the change it needs is a bound that holds under machine load for the cold-start assertion (line 1437). Recorded in docs/failures.jsonl as `gateguard-parity-cold-start-1s-bound-flakes-under-load`
BLOCKED — Holistic gate: exit 1 on Gap 3 only (6798 related tests passed; named vitest 10671 passed, 1 failed, 3 skipped); the gate was run once, as instructed, so no second run shows exit 0 (/Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1374-put-failed-run/build-holistic-gate-1-fix.log)
