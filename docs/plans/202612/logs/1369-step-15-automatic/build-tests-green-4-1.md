Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1369-step-15-automatic-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/analysis.test.ts` "aggregates and surfaces outcome.build.testProof counters in bkit stats output" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 13 `.bkit/core/engine/commands/analysis.test.ts` "aggregates and surfaces outcome.build.testProof counters in bkit stats output" — taken over from Task 9; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("aggregates and surfaces outcome.build.testProof counters in bkit stats output", () => {
       const statsPath = path.join(tmpDir, "test-proof-stats.jsonl");
       const run1 = {
         ...outcomeRow(1_700_000_080_000, 120, 3),
         build: {
           testProof: {
             unprovenInput: 2,
             replayAttempted: 2,
             replayRed: 1,
             replayRejectedFloor: 1,
             replaySkippedByReason: {},
             verdictReplayProven: 1,
             verdictHistoryEquivalent: 1,
             verdictOwnerRequired: 0,
             reviewerErrors: 0,
             hashDriftRefusals: 0,
             managerVerifiedClosures: 0,
             ownerWaivers: 0,
           },
         },
       };
       const run2 = {
         ...outcomeRow(1_700_000_090_000, 80, 2),
         build: {
           testProof: {
             unprovenInput: 1,
             replayAttempted: 0,
             replayRed: 0,
             replayRejectedFloor: 0,
             replaySkippedByReason: { "shared-stack": 1 },
             verdictReplayProven: 0,
             verdictHistoryEquivalent: 0,
             verdictOwnerRequired: 1,
             reviewerErrors: 0,
             hashDriftRefusals: 0,
             managerVerifiedClosures: 0,
             ownerWaivers: 1,
           },
         },
       };
       fs.writeFileSync(
         statsPath,
         [run1, run2].map((r) => JSON.stringify(r)).join("\n") + "\n",
         "utf-8",
       );
   
       const report = runAnalysis([statsPath]);
       expect(report.runs.workflow).toMatchObject({
         testProof: {
           runs: 2,
           unprovenInput: 3,
           replayAttempted: 2,
           replayRed: 1,
           replayRejectedFloor: 1,
           replaySkippedByReason: { "shared-stack": 1 },
           verdictReplayProven: 1,
           verdictHistoryEquivalent: 1,
           verdictOwnerRequired: 1,
           reviewerErrors: 0,
           hashDriftRefusals: 0,
           managerVerifiedClosures: 0,
           ownerWaivers: 1,
         },
       });
       expect(report.reportLines.join("\n")).toMatch(/test[- ]?proof/i);
     });
  ```

