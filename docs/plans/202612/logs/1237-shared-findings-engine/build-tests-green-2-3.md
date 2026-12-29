Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 1

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1237-shared-findings-engine-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/steps.test.ts` "steps finish warns and appends best-effort friction row when all findings omit confidence" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge routes validate for unchecked possible HIGH or CRITICAL without modifying plan" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge excludes rejected findings from plan and builds confirmed and unsettled findings" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge keeps a second distinct finding on the same line when one is accepted by id and key" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge derives stable ids across resume, exposes task and overflow ids, and prints all new counts in JSON and stderr" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "challenge merge keeps severity pairs and settles both with one finding-check row" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/challenge.test.ts` "roundTrend inGoalCount filters accepted findings by key instead of bare location" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "challengeResolution matches accepts by finding key so a second finding at the same line stays unresolved" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary-findings.test.ts` "build summary lists rejected findings with read-based rejections apart, unsettled High or Critical findings, and unmarkedConfidence" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/summary.test.ts` "buildSummary floors a raw PASS build-challenge row via reviewVerdict when unchecked or unsettled findings remain" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" | vacuous | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route grants build.challenge allowance, raises challenge limit, and routes to Step 11 on owner Try again for UNSETTLED" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route routes to stop on UNSETTLED Stop and grants nothing headless" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/status.test.ts` "status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 10 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" — taken over from Task 5; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS", () => {
       const started: StatusEvent = {
         type: "workflow-started",
         workflow: "build",
         at: "2026-10-01T00:00:00Z",
       };
       const uncheckedHigh: StatusEvent = {
         type: "step-done",
         workflow: "build",
         step: "build-challenge",
         status: "DONE",
         parentSha: "",
         artifacts: [],
         attempt: 1,
         round: 1,
         verdict: "PASS",
         failures: 0,
         at: "2026-10-01T00:01:00Z",
         challengeFindings: [
           {
             id: "C1-1",
             key: "src/h.ts:10|HIGH|Possible high finding",
             severity: "HIGH",
             location: "src/h.ts:10",
             title: "Possible high finding",
             goal: "in",
             confidence: "possible",
             confidenceMarked: true,
           },
         ],
       };
       expect(buildBlock([started, uncheckedHigh], [], []).challenge?.verdict).toBe("CONCERNS");
   
       const unsettledCrit: StatusEvent = {
         type: "step-done",
         workflow: "build",
         step: "build-challenge",
         status: "DONE",
         parentSha: "",
         artifacts: [],
         attempt: 1,
         round: 1,
         verdict: "PASS",
         failures: 0,
         at: "2026-10-01T00:01:00Z",
         challengeFindings: [
           {
             id: "C1-1",
             key: "src/c.ts:5|CRITICAL|Possible critical finding",
             severity: "CRITICAL",
             location: "src/c.ts:5",
             title: "Possible critical finding",
             goal: "in",
             confidence: "possible",
             confidenceMarked: true,
           },
         ],
       };
       const unsettledCheck: StatusEvent = {
         type: "finding-check",
         workflow: "build",
         at: "2026-10-01T00:02:00Z",
         id: "C1-1",
         key: "src/c.ts:5|CRITICAL|Possible critical finding",
         step: "build-challenge",
         round: 1,
         attempt: 1,
         result: "unsettled",
         basis: "ran",
         why: "inconclusive",
         evidence: { run: "pnpm test", files: ["src/c.ts"] },
         sha: "",
       };
       expect(buildBlock([started, unsettledCrit, unsettledCheck], [], []).challenge?.verdict).toBe(
         "FAIL",
       );
     });
  ```


## Unproven

- Task 5 `.bkit/core/engine/commands/workflow/run-facts.test.ts` "build challenge verdict in run-facts uses floored reviewVerdict instead of raw header PASS" — the tests step left it as `vacuous`, not red; the owner answers it at the end of the build
