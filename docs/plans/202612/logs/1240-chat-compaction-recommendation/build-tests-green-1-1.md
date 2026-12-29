Enforced: true
Verdict: CONCERNS
Gaps: 1
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1240-chat-compaction-recommendation-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readAntigravityContextSize reads last PLANNER_RESPONSE tokens via 256 KiB tail read" | red | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readAntigravityContextSize reports missing, unparseable, no-tokens, oversize-record, and invalid id" | red | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "agyTranscriptRecords and opencodeRecords share token validation and reject negative or missing token fields" | red | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readOpencodeContextSize reads last completed assistant message tokens from opencode.db" | red | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "readOpencodeContextSize reports missing, unparseable, no-tokens, and invalid id" | red | passed |
| 1 | `.bkit/core/engine/shared/chats.test.ts` "listOpencode honors ListOptions.opencodeDb override for isolated testing" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/status.test.ts` "status row refuses compaction-advice and points to steps finish" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "stepsBlock skips compaction-advice moment rows" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "compactionStateFor maps every platform and override combination to native, recommend-once, or limitation" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "prepareCompactionAdvice returns null for kill switch, paused rebase, unknown chat, native host, and limitation host" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "prepareCompactionAdvice stays silent below window and fires once per chat fingerprint per run with no re-arm" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "prepareCompactionAdvice carries a pending posted false advice row preserving stepLabel until a later step posts and writes delivered" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "prepareCompactionAdvice logs and records unreadable once per chat per run with the reason" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "prepareCompactionAdvice fires identically for an opencode session over the window" | red-not-loaded | passed |
| 2 | `.bkit/core/engine/commands/workflow/compaction-advice.test.ts` "prepareCompactionAdvice and finalizeCompactionAdvice fail open on thrown errors with one stderr line" | red-not-loaded | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish appends compaction advice sentence to comment and progressLine and commits advice row" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish carries an unposted advice sentence to the next posted step comment and writes delivered" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish records unreadable advice row and stderr line once per chat without failing the step" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish advises on an over-window fixture while steps done and steps gate stay silent" | red | not passed |
| 3 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars" | red | passed |

## Gaps

- Task 3 `not-green` — "steps finish advises on an over-window fixture while steps done and steps gate stay silent" failure: [bkit-steps] build-plan-verify must be recorded via bkit steps finish, not bkit steps done : expected 2 to be +0 // Object.is equality — Fixable: true — log: TASK 3: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish advises on an over-window fixture while steps done and steps gate stay silent` — not-green — Fixable: true

## Runner output — `.bkit/core/engine/commands/workflow/steps.test.ts`

```
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 404ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 350ms
   ❯ bkit steps finish — compaction advice (6)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1032ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 675ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 960ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 578ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 467ms
     × steps finish advises on an over-window fixture while steps done and steps gate stay silent 507ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/steps.test.ts > bkit steps finish — compaction advice > steps finish advises on an over-window fixture while steps done and steps gate stay silent
AssertionError: [bkit-steps] build-plan-verify must be recorded via bkit steps finish, not bkit steps done
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/steps.test.ts:6834:39
    6832|       "--message=chore(eng-9-x): done",
    6833|     ]);
    6834|     expect(doneRes.code, doneRes.err).toBe(0);
       |                                       ^
    6835|     expect(doneRes.json.progressLine).not.toContain("/compact");
    6836|     expect(readStatus(doneCwd).filter((row) => row.type === "compactio…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 301 passed (302)
   Start at  20:34:24
   Duration  64.97s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-YlRFYs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
