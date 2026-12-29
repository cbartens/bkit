Enforced: true
Red: 0
Accepted: 9
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1000-build-one-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "latest matching repair supersedes a gate rerun in both build loops" | passed-accepted | passes; accepted by the tests step: already written and green on the branch (Q78 manual repair landed); left unchanged |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix progress includes intermediate commits since the preceding step" | passed-accepted | passes; accepted by the tests step: already written and green on the branch (Q78 manual repair landed); left unchanged |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "post-fix comparison errors survive an empty diff and Fixed 0" | passed-accepted | passes; accepted by the tests step: already written and green on the branch (Q78 manual repair landed); left unchanged |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "only tests pause early on stuck or worse progress" | passed-accepted | passes; accepted by the tests step: already written and green on the branch (Q78 manual repair landed); left unchanged |
| 15 | `.bkit/core/engine/commands/workflow/loops.test.ts` "repeatLine preserves the Repeat tests prefix and ordered names across resume" | passed-accepted | passes; accepted by the tests step: already written and green on the branch (Q78 manual repair landed); left unchanged |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build Limits line names decisions route as the allowance grant" | passed-accepted | passes; accepted by the tests step: existing test already green; bkit-build.md Limits line and Step 4 already carry the grant and PAUSE_LOOP reset |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "plan review clears a stale loop before entering Decision Pause" | passed-accepted | passes; accepted by the tests step: existing test already green; bkit-build.md Limits line and Step 4 already carry the grant and PAUSE_LOOP reset |
| 15 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests" | passed-accepted | passes; accepted by the tests step: bkit-build.md Step 9 already hands GATE_COMMAND only on FAIL and Step 14 already re-runs Step 12 |
| 15 | `.bkit/core/engine/checks/status-holes.test.ts` "holistic Step 9 replay accounts for both remediation branches" | passed-accepted | passes; accepted by the tests step: Step 9 already carries both finish keys and the contract replay is clean for each branch |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/loops.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/loops.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/loops.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/loops.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (28 tests) 36623ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 561ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 643ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 624ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2355ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 635ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1035ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2654ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2276ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2276ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5879ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4850ms
   ✓ post-fix progress includes intermediate commits since the preceding step 5391ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 3223ms
   ✓ only tests pause early on stuck or worse progress 2517ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 867ms
   ✓ loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows 605ms

 Test Files  1 passed (1)
      Tests  28 passed (28)
   Start at  22:55:15
   Duration  37.47s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-TJpjLt/junit.xml
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (423 tests) 1509ms

 Test Files  1 passed (1)
      Tests  423 passed (423)
   Start at  22:55:55
   Duration  2.58s (tests 63%, transform 20%, import 15%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-x5UBtL/junit.xml
```

## Lint output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/status-holes.test.ts

```

## Runner output — `.bkit/core/engine/checks/status-holes.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/status-holes.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1000-build-one-engine

 ✓ .bkit/core/engine/checks/status-holes.test.ts (82 tests) 1727ms

 Test Files  1 passed (1)
      Tests  82 passed (82)
   Start at  22:56:00
   Duration  2.30s (tests 81%, import 10%, transform 7%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/b43nm2/bkit-test-report-KTrLP6/junit.xml
```
