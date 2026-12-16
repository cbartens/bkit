Enforced: true
Verdict: CONCERNS
Gaps: 2
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/907-fix-loops-drop-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route returns repeatTests without strategy or nextStrategy fields" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route rejects --require=strategy as an unknown field" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route and status resume read legacy status rows carrying strategy cleanly" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/counters.test.ts` "loop progress omits lastStrategy, nextStrategy, and finalSpent" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly" | red | not passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "workflows pass Repeat tests without Strategy, --strategy, or --require=strategy" | red | not passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "context.md triggers web block on retry rounds or SOAK without strategy labels" | red | passed |
| 2 | `.bkit/core/engine/audits/workflows/prompt-notation.test.ts` "prompt notation excludes retired STANDARD, PIVOT and FINAL tokens" | red | passed |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "retired strategy clauses stay recorded and synced carriers match instructions.md" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps gate requires no strategy on fix or diagnose rows and steps done/finish reject --strategy" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/debug-ci-evidence.integration.test.ts` "debug workflow completes diagnosis and remediation without Strategy flags or row fields" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/issues.test.ts` "issues comment rejects the removed --strategy flag" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "buildBlock omits strategy from gapsRemediate entries" | red | passed |

## Gaps

- Task 1 `not-green` — "decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly" failure: expected 6 to be +0 // Object.is equality — Fixable: true — log: TASK 1: `.bkit/core/engine/commands/workflow/decisions.test.ts` `decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly` — not-green — Fixable: true
- Task 2 `not-green` — "workflows pass Repeat tests without Strategy, --strategy, or --require=strategy" failure: build-plan-gaps-remediate: expected '--step=build-plan-gaps-remediate --gr…' to contain 'Repeat tests' — Fixable: true — log: TASK 2: `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` `workflows pass Repeat tests without Strategy, --strategy, or --require=strategy` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/decisions.test.ts`

```
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1714ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 843ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 405ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1456ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 511ms
   ❯ bkit decisions counts --loop for the debug fix and soak loops (3)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 244ms
     ✓ decisions counts --loop=soak renders starting-soak Q1 on attempt 1 and used-up-limit Q1 strictly when attempt exceeds max 56ms
     × decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly 111ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/decisions.test.ts > bkit decisions counts --loop for the debug fix and soak loops > decisions counts and pauseDisplay omit strategy fields and render legacy rows cleanly
AssertionError: expected 6 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 6

 ❯ .bkit/core/engine/commands/workflow/decisions.test.ts:5645:26
    5643|     );
    5644|     const checked = await run(["decisions", "check", `--file=${legacyD…
    5645|     expect(checked.code).toBe(0);
       |                          ^
    5646|     const legacyShown = (checked.json.show as string[]).join("\n");
    5647|     expect(legacyShown).toContain("## Progress");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 198 passed (199)
   Start at  05:30:48
   Duration  27.68s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-P3Y50i/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

````
- Repeat tests
+ --step=build-plan-gaps-remediate --group={GROUP}
+    ```
+    Hold `repeatTests` as `REPEAT_TESTS`.
+    - **If** `VERIFY_VERDICT` is not held (resumed into this step) → read group `{GROUP}`'s last verify round back, one block at a time:
+      ```bash
+      "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --position=current
+      ```
+      Hold `value` as `VERIFY_ATTEMPT`.
+      ```bash
+      "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-plan-verify --group={GROUP} --require=verdict
+      ```
+      Hold `verdict` as `VERIFY_VERDICT`. Read the `Loosened:` line of `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`'s header and hold its value as `VERIFY_LOOSENED`.
+      - **If** `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` does not exist → `GATE_VERDICT` = SKIPPED.
+      - **Else** → read the group gate's verdict:
+        ```bash
+        "{BKIT}" status route --file="{STATUS}" --workflow=build --step=build-group-gate --group={GROUP} --require=verdict
+        ```
+        Hold `verdict` as `GATE_VERDICT`.
+ 2. **If** `VERIFY_LOOSENED` != `none` → restore the loosened tests with the sub-steps below; no fixer runs this round. The tests step removed or loosened an expectation of an existing test (each `test-loosened` gap of the verify report, `Fixable: true`). The tests step restores it, because no code step may rewrite a planned test:
+    1. **Subagent:** Invoke `@bkit-

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:4255:28
    4253|       expect(window, step).toContain("repeatTests");
    4254|       expect(window, step).toContain("REPEAT_TESTS");
    4255|       expect(window, step).toContain("Repeat tests");
       |                            ^
    4256|     }
    4257|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 392 passed (393)
   Start at  05:31:17
   Duration  1.20s (tests 61%, import 22%, transform 13%, setup 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cfLVyF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
