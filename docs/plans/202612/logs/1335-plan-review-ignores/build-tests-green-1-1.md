Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "plan settings contain ask only and ignore retired maxAttempts" | red | passed |
| 1 | `.bkit/core/engine/shared/settings.test.ts` "plan validation ignores a malformed retired limit while rejecting malformed ask" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "plan max preserves legacy and ask-only frozen booleans" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "all-points max emits ask-only plan alongside numeric loop allowances" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "numeric route and grant reject ask-only plan without allowance writes" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "malformed plan ask advisory prints ask-only default and ignores retired limit" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "valid plan ask with invalid retired limit emits no finding" | red | passed |
| 2 | `.bkit/core/engine/install/modules/core.integration.test.ts` "fresh install seeds plan ask without maxAttempts" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "plan counters read new old-run and old-package ask values" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "new and resumed plan runs freeze ask independently of package edits and headless override" | red | not passed |
| 3 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "ship reports and defers assumed items without confirm reject or reply instructions" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/summary.test.ts` "unreviewed and legacy assumed summaries retain concerns without promising ship questions" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "session ship lists and defers an unreviewed plan without owner pause" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "non-plan assumed items defer without owner acceptance and replay with stable keys" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` "empty pending items skip writes and deferral errors retain the failure route" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "ship lists and defers assumed items before unchanged merge safeguards" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "plan review is owner-only only when saved ask is enabled" | red | passed |
| 4 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` "ship and local landing report assumptions without another question" | red | passed |

## Gaps

- Task 2 `not-green` — "new and resumed plan runs freeze ask independently of package edits and headless override" failure: expected '{"type":"workflow-started","workflow"…' to be '{"type":"workflow-started","workflow"…' // Object.is equality — Fixable: true — log: TASK 2: `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` `new and resumed plan runs freeze ask independently of package edits and headless override` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```
   ❯ plan ask settings real-CLI integration (7)
     ✓ plan max preserves legacy and ask-only frozen booleans 5691ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 2347ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 3430ms
     ✓ malformed plan ask advisory prints ask-only default and ignores retired limit 133ms
     ✓ valid plan ask with invalid retired limit emits no finding 124ms
     ✓ plan counters read new old-run and old-package ask values 5080ms
     × new and resumed plan runs freeze ask independently of package edits and headless override 4986ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > plan ask settings real-CLI integration > new and resumed plan runs freeze ask independently of package edits and headless override
AssertionError: expected '{"type":"workflow-started","workflow"…' to be '{"type":"workflow-started","workflow"…' // Object.is equality

- Expected
+ Received

- {"type":"workflow-started","workflow":"build","at":"2026-12-01T00:00:00Z","limits":{"build.plan":{"ask":true,"max":1}}}
+ {"type":"workflow-started","workflow":"build","at":"2026-12-01T00:00:00Z","limits":{"build.plan":{"ask":true,"max":1}}}
+ {"type":"session","workflow":"build","at":"2026-12-25T00:49:45Z","platform":"unknown"}


 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1498:35
    1496|     const legacyBytes = read(cwd, statusPath);
    1497|     expect(start().json).toMatchObject({ resumed: true });
    1498|     expect(read(cwd, statusPath)).toBe(legacyBytes);
       |                                   ^
    1499|     expect(maxOf(cwd, home).json).toMatchObject({ ask: true });
    1500|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 21 passed (22)
   Start at  10:48:19
   Duration  85.54s (tests 98%, transform 1%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-RUZAvC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
