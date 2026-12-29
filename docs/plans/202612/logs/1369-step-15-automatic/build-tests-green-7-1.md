Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/test-proof.test.ts` "does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/tests-base.test.ts` "preserves sibling file replay results when another file in the same preFixSha batch times out" | red | not passed |
| 23 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "counts ownerWaivers from real decision-answer rows referencing Question UNPROVEN decision files" | red | passed |

## Gaps

- Task 22 `not-green` — "preserves sibling file replay results when another file in the same preFixSha batch times out" failure: expected [ { name: 'fast case', …(5) } ] to deeply equal [ ObjectContaining{…} ] — Fixable: true — log: TASK 22: `.bkit/core/engine/commands/workflow/tests-base.test.ts` `preserves sibling file replay results when another file in the same preFixSha batch times out` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/tests-base.test.ts`

```
     ✓ refuses dangling symlink overlay destination escaping the worktree in proveAtParent 402ms
     × preserves sibling file replay results when another file in the same preFixSha batch times out 785ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-base.test.ts > proveAtParent shared detached-worktree runner > preserves sibling file replay results when another file in the same preFixSha batch times out
AssertionError: expected [ { name: 'fast case', …(5) } ] to deeply equal [ ObjectContaining{…} ]

- Expected
+ Received

@@ -3,9 +3,8 @@
      "classname": null,
      "detail": "",
      "file": null,
      "message": "pre-fix boom",
      "name": "fast case",
-     "passed": false,
      "state": "failure",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/tests-base.test.ts:1517:25
    1515|     expect(fast?.timedOut).toBe(false);
    1516|     expect(fast?.exitCode).toBe(1);
    1517|     expect(fast?.cases).toEqual([
       |                         ^
    1518|       expect.objectContaining({ name: "fast case", passed: false, mess…
    1519|     ]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 25 passed (26)
   Start at  03:01:41
   Duration  23.53s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-dQ0wME/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
