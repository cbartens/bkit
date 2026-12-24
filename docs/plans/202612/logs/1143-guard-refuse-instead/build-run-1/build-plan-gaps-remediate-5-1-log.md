Verdict: CONCERNS
Strategy: STANDARD
Fixed: 3

<!-- verdict:end -->

# Plan Gaps

## Remediation Log
DONE — Gap 1: handled by takeover TASK 28 after `bkit steps finish` exit 11; my move of `npm publish` was reverted, so the recorded test in shell-permissions.test.ts is unchanged and the takeover tests step rewrites it (.bkit/core/engine/install/shell-permissions.test.ts)
DONE — Gap 3: Task 16 added negation line to .gitignore; git check-ignore -v now shows the negation rule (.gitignore:75), file committable (.gitignore)
DONE — Gap 4: Task 17 matrix now reads every tests/fixtures/guard-tiers/*.json (directory listing) and every case list (matrix, hard lists, production commands and sweeps, secret fetch/envReads/envUploads incl. wget, lost-work lists, machineWide, stashRead, chained); 103 tests pass (.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts). Not covered: recoverable and cleanup lists, whose verdict depends on the command and not on its list
DONE — Gap 5: Task 17 no-conditional-in-test lint errors removed by moving the branching into runMatrixHost and matrixCases helpers; oxlint --type-aware --deny-warnings clean (.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts)
DONE — Group gate: exit 0 (bkit tests changed --fallback=bkit:gate:static-unit; first run failed only on a 180s spawn timeout in guardrails-cursor.integration.test.ts under load, which passed alone in 10s and in the rerun; flake)
