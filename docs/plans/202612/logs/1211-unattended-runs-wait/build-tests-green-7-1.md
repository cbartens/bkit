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
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting detects a post-merge dev debug question handover after handover --post --push --question hands back" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover" | red | passed |
| 28 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "answered debug wait dispatched on green CI succeeds through runs context without exit 8" | red | not passed |

## Gaps

- Task 28 `not-green` — "answered debug wait dispatched on green CI succeeds through runs context without exit 8" failure: expected { phase: 'debug', mode: 'CI', …(13) } to match object { phase: 'debug', mode: 'CI_PR', …(6) } (7 matching properties omitted from actual) — Fixable: true — log: TASK 28: `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` `answered debug wait dispatched on green CI succeeds through runs context without exit 8` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > answered debug wait dispatched on green CI succeeds through runs context without exit 8
AssertionError: expected { phase: 'debug', mode: 'CI', …(13) } to match object { phase: 'debug', mode: 'CI_PR', …(6) }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
    "branch": "feat/1211-waiting-build",
    "fid": "1211-waiting-build",
    "headSha": "7583fc309dd18259ddddf5a5a6497bdfba09c3ff",
    "issueId": "1211",
-   "mode": "CI_PR",
+   "mode": "CI",
    "phase": "debug",
    "prNumber": "4821",
    "ref": "#1211",
  }

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2358:24
    2356|       ref: string;
    2357|     };
    2358|     expect(parsedAuto).toMatchObject({
       |                        ^
    2359|       phase: "debug",
    2360|       mode: "CI_PR",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 80 passed (81)
   Start at  09:21:46
   Duration  70.82s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wEjVpG/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
