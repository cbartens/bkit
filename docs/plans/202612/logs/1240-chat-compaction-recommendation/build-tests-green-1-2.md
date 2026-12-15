Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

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
| 3 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish advises on an over-window fixture while steps done and steps gate stay silent" | vacuous | passed |
| 3 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish advises on an over-window fixture while steps done and steps gate stay silent" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 7 `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish advises on an over-window fixture while steps done and steps gate stay silent" — taken over from Task 3; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("steps finish advises on an over-window fixture while steps done and steps gate stay silent", async () => {
       setupAgyEnv("conv-scope-1", { input: 12480, cacheRead: 300000 });
   
       // Control: steps finish advises on this fixture.
       const finishCwd = compactionRepo();
       const fin = await run(finishCwd, finishArgs("--number=7", "--title=Plan Verify"));
       expect(fin.code, fin.err).toBe(0);
       expect(fin.json.progressLine).toContain("/compact");
       expect(readStatus(finishCwd).filter((row) => row.type === "compaction-advice")).toHaveLength(1);
   
       // steps done stays silent and writes no compaction-advice row.
       const doneCwd = compactionRepo();
       const doneRes = await run(doneCwd, [
         "steps",
         "done",
         `--file=${LOG}/status.jsonl`,
         "--workflow=build",
         "--step=build-plan-current",
         "--verdict=PASS",
         "--failures=0",
         "--group=1",
         "--attempt=1",
         `--artifact=${LOG}/verify-1.md`,
         "--message=chore(eng-9-x): done",
       ]);
       expect(doneRes.code, doneRes.err).toBe(0);
       expect(doneRes.json.progressLine).not.toContain("/compact");
       expect(readStatus(doneCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
   
       // steps gate stays silent and writes no compaction-advice row.
       const gateRes = await run(doneCwd, [
         "steps",
         "gate",
         `--file=${LOG}/status.jsonl`,
         "--workflow=build",
         "--step=build-plan-current",
         "--group=1",
         "--allowed=PASS",
         `--artifact=${LOG}/verify-1.md`,
       ]);
       expect(gateRes.code, gateRes.err).toBe(0);
       expect(JSON.stringify(gateRes.json)).not.toContain("/compact");
       expect(gateRes.err).not.toContain("/compact");
       expect(readStatus(doneCwd).filter((row) => row.type === "compaction-advice")).toEqual([]);
     });
  ```


## Unproven

- Task 3 `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish advises on an over-window fixture while steps done and steps gate stay silent" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
