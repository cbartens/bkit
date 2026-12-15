Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1225-test-commands-enforce-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests.test.ts` "bkit tests red / green green exits 81 on a load give-up and writes no audit row" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` "bkit-local-gate-audit (#437) every tests red and tests green call site routes exit 81 to a re-run of its block" | red | passed |

## Gaps

None.
