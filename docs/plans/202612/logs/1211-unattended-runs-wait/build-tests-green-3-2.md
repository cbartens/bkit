Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting detects a headless debug Step 2 question handover even when tracker comment posting fails" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" | red | not passed |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker" | red | passed |
| 12 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "active build with a recent decision answer but no handover still blocks dispatch within 30 minutes" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid" | red | passed |

## Gaps

- Task 11 `not-green` — "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" failure: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) — Fixable: true — log: TASK 11: `.bkit/core/engine/commands/workflow/workflows.test.ts` `waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 879ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 375ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again
AssertionError: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
-   "answered": true,
+   "answered": false,
    "fid": "12-export-csv",
-   "waiting": false,
+   "waiting": true,
    "workflow": "build",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1640:25
    1638|     const result = await inspectWaiting(cwd, "build", "--check-answere…
    1639|     expect(result.code, result.err).toBe(0);
    1640|     expect(result.json).toMatchObject({
       |                         ^
    1641|       waiting: false,
    1642|       answered: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 195 passed (196)
   Start at  19:45:35
   Duration  289.00s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-yAnHkg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
