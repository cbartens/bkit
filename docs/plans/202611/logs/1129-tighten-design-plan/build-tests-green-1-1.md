Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202611/1129-tighten-design-plan-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 2 | `.bkit/core/engine/tools/instructions.test.ts` "plan-runbook-tasks requires packing groups within caps" | red | not passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "flags adjacent unticked groups that fit in one group" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "allows adjacent groups whose merged tasks or tests exceed caps" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/tests.test.ts` "ignores packing when an adjacent group has completed tasks" | red | passed |

## Gaps

- Task 2 `not-green` — "plan-runbook-tasks requires packing groups within caps" failure: expected [ Array(855) ] to deeply equal [] — Fixable: true — log: TASK 2: `.bkit/core/engine/tools/instructions.test.ts` `plan-runbook-tasks requires packing groups within caps` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/tools/instructions.test.ts`

```
+   {
+     "clause": "(none)",
+     "file": ".bkit/shared/CLAUDE.md",
+     "problem": "shared by 3 docs, 1 as near-copies but not in .bkit/instructions.md: \"Never save a snapshot of an issue's state in memory\"",
+   },
+   {
+     "clause": "(none)",
+     "file": ".bkit/core/.agents/docs.md",
+     "problem": "shared by 2 docs, 1 as near-copies but not in .bkit/instructions.md: \"Local project docs → `Project Documents` below the bkit-managed block\"",
+   },
+   {
+     "clause": "(none)",
+     "file": ".bkit/core/.agents/docs.md",
+     "problem": "shared by 2 docs, 1 as near-copies but not in .bkit/instructions.md: \"`Project Documents` below `bkit:end` belongs to the project, so `bkit install` never overwrites it and `bkit check` reports no drift for it\"",
+   },
+   {
+     "clause": "(none)",
+     "file": ".bkit/shared/CLAUDE.md",
+     "problem": "shared by 2 docs, 1 as near-copies but not in .bkit/instructions.md: \"For a fact in `docs/*.md`, `.agents/rules.md` or `CLAUDE.md`, save only its path, its section and a one-line hook\"",
+   },
+ ]

 ❯ .bkit/core/engine/tools/instructions.test.ts:354:43
    352|       expect(body, name).toContain(text);
    353|     }
    354|     expect(checkClauses([entry], CORPUS)).toEqual([]);
       |                                           ^
    355|   });
    356| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 111 passed (112)
   Start at  21:38:56
   Duration  14.77s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BXABtm/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
