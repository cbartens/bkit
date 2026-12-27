Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1335-plan-review-ignores-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "new and resumed plan runs freeze ask independently of package edits and headless override" | taken-over | taken over from TASK 2 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 50967ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1408ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 3933ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 5629ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 1300ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 7271ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 756ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 4839ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 2710ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 2884ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 1083ms
     ✓ a resumed build run moves nothing 1724ms
     ✓ a third run moves run 2's files into build-run-2 870ms
     ✓ a name clash in build-run-n fails the start and moves nothing 726ms
     ✓ context brief --next returns group 1 after the move 1406ms
   ✓ plan ask settings real-CLI integration (7)
     ✓ plan max preserves legacy and ask-only frozen booleans 2443ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 1311ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 2255ms
     ✓ plan counters read new old-run and old-package ask values 3495ms
     ✓ new and resumed plan runs freeze ask independently of package edits and headless override 4539ms

 Test Files  1 passed (1)
      Tests  22 passed (22)
   Start at  17:55:06
   Duration  52.11s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-Ax7lYD/junit.xml
```
