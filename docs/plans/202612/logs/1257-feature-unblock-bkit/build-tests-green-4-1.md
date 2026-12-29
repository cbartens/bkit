Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}" | red | passed |
| 16 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in" | red | passed |
| 16 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in" | red | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees" | red | passed |
| 18 | `.bkit/core/engine/commands/lib.test.ts` "statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" | red | not passed |
| 19 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it" | red | passed |
| 19 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it" | red | passed |

## Gaps

- Task 18 `not-green` — "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" failure: expected { Object (verdict, failures, ...) } to match object { debugAttempt: 3, debugMode: 'SOAK' } (18 matching properties omitted from actual) — Fixable: true — log: TASK 18: `.bkit/core/engine/commands/workflow/status.test.ts` `status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 861ms
     ✓ status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant 22ms
     ✓ status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge 23ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 29ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 28ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status route > status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout
AssertionError: expected { Object (verdict, failures, ...) } to match object { debugAttempt: 3, debugMode: 'SOAK' }
(18 matching properties omitted from actual)

- Expected
+ Received

  {
-   "debugAttempt": 3,
+   "debugAttempt": 1,
    "debugMode": "SOAK",
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:654:20
    652|     );
    653|     expect(r.code, r.err).toBe(0);
    654|     expect(r.json).toMatchObject({ debugAttempt: 3, debugMode: "SOAK" …
       |                    ^
    655|   });
    656|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 131 passed (132)
   Start at  22:54:26
   Duration  5.64s (tests 92%, import 5%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2hqlqT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
