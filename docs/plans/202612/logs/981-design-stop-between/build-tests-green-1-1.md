Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/land.test.ts` "throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 81 when the direct landing waits on the tests lock" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 81 when a PR-close push waits on the tests lock" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 19 when removing the workflow lock throws after the landing" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "prints the command to repeat when nothing landed, and not on exit 18" | red | not passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan route branches land exits 18 and 19 as landed with a warning" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan carry the same landing routes and show the command to repeat on Failure Path" | red | passed |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan accept a lock or worktree left behind after the landing" | red | passed |

## Gaps

- Task 5 `not-green` — "prints the command to repeat when nothing landed, and not on exit 18" failure: ENOENT: no such file or directory, open '/tmp/bkit-branches-repeat-HKncBE/calls' — Fixable: true — log: TASK 5: `.bkit/core/engine/commands/workflow/branches-sync.test.ts` `prints the command to repeat when nothing landed, and not on exit 18` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/branches-sync.test.ts`

```
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 327ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 280ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 161ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 772ms
     ✓ land removes the worktree when only the copied .env is untracked 754ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 578ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 701ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 783ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 664ms
     ✓ landPr refuses a main-based PR without retrying 84ms
     ✓ landPr refuses when the PR base is unknown 75ms
     ✓ PR not open (closed): stops (17) at once, no retry 124ms
     ✓ returns exit 81 when the direct landing waits on the tests lock 478ms
     ✓ returns exit 81 when a PR-close push waits on the tests lock 574ms
     ✓ returns exit 19 when removing the workflow lock throws after the landing 615ms
     × prints the command to repeat when nothing landed, and not on exit 18 2025ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > prints the command to repeat when nothing landed, and not on exit 18
Error: ENOENT: no such file or directory, open '/tmp/bkit-branches-repeat-HKncBE/calls'
 ❯ runPrinted .bkit/core/engine/commands/workflow/branches-sync.test.ts:2454:31
    2452|     });
    2453|     expect(shell.status, `${command}\n${shell.stderr}`).toBe(0);
    2454|     const [cwd, ...args] = fs.readFileSync(calls, "utf-8").trimEnd().s…
       |                               ^
    2455|     const flags = args
    2456|       .join("\n")
 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2510:14

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 113 passed (114)
   Start at  07:59:44
   Duration  40.68s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-d5W5hJ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
