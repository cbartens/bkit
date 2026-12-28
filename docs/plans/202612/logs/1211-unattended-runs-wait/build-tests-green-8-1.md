Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 32 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" | taken-over | passed |
| 32 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker" | taken-over | passed |
| 33 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "answered debug wait dispatched on green CI succeeds through runs context without exit 8" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 32 `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" — taken over from Task 23; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again", async () => {
       const cwd = repo();
       write(
         cwd,
         WAIT_DECISION,
         [
           "Question: VERIFY_GAPS",
           "From: verify",
           "Pause step: 7",
           "Group: 1",
           "Verify attempt: 2",
           "",
           "**Q2 — Existing finding:** Accept the bounded retry?",
           "A) Accept — retain the bounded retry",
           "B) Fix now — change the retry",
           "Recommended: A) Accept — step 3: the retry is bounded",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
       write(
         cwd,
         `${REL}/status.jsonl`,
         jsonl([
           { type: "workflow-started", workflow: "build", at: waitAt(0), decisionLayout: "rows" },
           {
             type: "step-done",
             workflow: "build",
             at: waitAt(1),
             step: "build-start-workflow",
             status: "DONE",
             artifacts: [],
             parentSha: git(cwd, "rev-parse", "HEAD"),
           },
           {
             type: "decision-counts",
             workflow: "build",
             at: waitAt(2),
             file: WAIT_DECISION,
             gate: "FAIL",
             sourceChanged: false,
             loop: {
               title: "Verify",
               question: WAIT_QUESTION,
               options: ["Try again", "Decide"],
               recommended: "Decide",
               reason: "the limit is used up",
               step: 3,
               attempt: "2",
               max: "2",
             },
           },
           { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
  +        {
  +          type: "question-handover",
  +          workflow: "build",
  +          at: waitAt(3),
  +          handover: `${REL}/build-handover.md`,
  +        },
           decisionWaitAnswer({ q: 1, answer: "Try again", by: "owner", assumed: false }),
         ]),
       );
       write(
         cwd,
         `${REL}/build-handover.md`,
         `# Handover\n\n**Q1 — Verify:** ${WAIT_QUESTION}\n\nStopped by the recommendation; run stays IN_PROGRESS.\n`,
       );
   
       const result = await inspectWaiting(cwd, "build", "--check-answered");
       expect(result.code, result.err).toBe(0);
       expect(result.json).toMatchObject({
         waiting: false,
         answered: true,
         workflow: "build",
         fid: FID,
       });
     });
  ```

- Task 32 `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker", async () => {
       const cwd = repo();
       write(
         cwd,
         WAIT_DECISION,
         [
           "Question: CHALLENGE_FINDINGS",
           "From: challenge",
           "Pause step: 8",
           "",
           "**Q1 — Bounded retry:** Fix the bounded retry?",
           "A) Fix now — fix the bounded retry",
           "B) Accept — retain the bounded retry",
           "Recommended: A) Fix now — step 3: the fix is bounded",
           "Default if unanswered: the run waits for you",
           "",
           "**Q2 — Unnamed sensitive file:** Allow editing `.github/workflows/ci.yml`?",
           "A) Fix now — allow this edit",
           "B) Stop — wait here",
           "Recommended: none — owner decision required",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
       write(
         cwd,
         `${REL}/status.jsonl`,
         jsonl([
           { type: "workflow-started", workflow: "build", at: waitAt(0), decisionLayout: "rows" },
           {
             type: "step-done",
             workflow: "build",
             at: waitAt(1),
             step: "build-start-workflow",
             status: "DONE",
             artifacts: [],
             parentSha: git(cwd, "rev-parse", "HEAD"),
           },
           {
             type: "decision-counts",
             workflow: "build",
             at: waitAt(2),
             file: WAIT_DECISION,
             gate: "FAIL",
             sourceChanged: false,
           },
           {
             type: "decision-answer",
             workflow: "build",
             at: waitAt(3),
             file: WAIT_DECISION,
             q: 1,
             answer: "Fix now — recommended; applied without asking (HEADLESS)",
             by: "worker",
             assumed: false,
             runtime: "HEADLESS",
             step: 3,
           },
           { type: "owner-pause", workflow: "build", at: waitAt(4), reason: "decision" },
  +        {
  +          type: "question-handover",
  +          workflow: "build",
  +          at: waitAt(4),
  +          handover: `${REL}/build-handover.md`,
  +        },
           decisionWaitAnswer({ q: 2, answer: "Fix now", by: "owner", assumed: false, at: waitAt(5) }),
         ]),
       );
       write(
         cwd,
         `${REL}/build-handover.md`,
         "# Handover\n\n**Q2 — Unnamed sensitive file:** Allow editing `.github/workflows/ci.yml`?\n\nStopped headless; run stays IN_PROGRESS.\n",
       );
   
       const result = await inspectWaiting(cwd, "build", "--check-answered");
       expect(result.code, result.err).toBe(0);
       expect(result.json).toMatchObject({
         waiting: false,
         answered: true,
         workflow: "build",
         fid: FID,
       });
     });
  ```

- Task 33 `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "answered debug wait dispatched on green CI succeeds through runs context without exit 8" — taken over from Task 28; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("answered debug wait dispatched on green CI succeeds through runs context without exit 8", () => {
       const baseMs = Date.parse("2026-07-01T00:00:00Z");
       const debugHandoverRel = `${REL}/debug-handover.md`;
       const { headSha } = setupWaitingBuild({
         baseMs,
         released: false,
         extraFiles: {
           [debugHandoverRel]: `# Handover\n\n**Q1 — Debug loop:** ${WAIT_QUESTION}\n\nStopped headless; run stays IN_PROGRESS.\n`,
         },
         extraRows: [
           { type: "workflow-done", workflow: "build", at: isoAt(baseMs, 3) },
           { type: "workflow-started", workflow: "debug", at: isoAt(baseMs, 4) },
           {
             type: "step-done",
             workflow: "debug",
             at: isoAt(baseMs, 5),
             step: "debug-start-workflow",
             status: "DONE",
             artifacts: [],
           },
           { type: "owner-pause", workflow: "debug", at: isoAt(baseMs, 6), reason: "loop" },
           {
             type: "question-handover",
             workflow: "debug",
             at: isoAt(baseMs, 7),
             handover: debugHandoverRel,
           },
           {
             type: "owner-answer",
             workflow: "debug",
             at: isoAt(baseMs, 8),
             by: "owner",
             answer: "Try again",
           },
         ],
       });
   
       const gateResult = runWaitingCtx("success", headSha);
       expect(gateResult.status, gateResult.stderr).toBe(0);
       expect(gateResult.outputs.skip).toBe("false");
       expect(gateResult.outputs.phase).toBe("debug");
       expect(gateResult.outputs.arg).toBe(PR_NUMBER);
   
       const prViewJson = JSON.stringify({
         headRefName: BRANCH,
         headRefOid: headSha,
         state: "OPEN",
         url: `https://github.com/owner/repo/pull/${PR_NUMBER}`,
         body: `<!-- bkit:issue=#${ISSUE} bkit:fid=${FID} -->`,
       });
       const greenRunsJson = JSON.stringify([
         {
           databaseId: 5001,
           headSha,
           status: "completed",
           conclusion: "success",
         },
       ]);
   
       const autoCtx = runBkitCli(
         fixture.workspaceDir,
         [
           "runs",
           "context",
           `--phase=${gateResult.outputs.phase}`,
           `--arg=${gateResult.outputs.arg}`,
           "--json",
         ],
         {
           STUB_PR_VIEW_JSON: prViewJson,
           STUB_RUN_LIST_JSON: greenRunsJson,
         },
       );
       expect(autoCtx.status, autoCtx.stderr).toBe(0);
       const parsedAuto = JSON.parse(autoCtx.stdout) as {
         phase: string;
         mode: string;
         prNumber: string;
         branch: string;
         headSha: string;
         fid: string;
         issueId: string;
         ref: string;
       };
       expect(parsedAuto).toMatchObject({
         phase: "debug",
  -      mode: "CI_PR",
  +      mode: "CI",
         prNumber: PR_NUMBER,
         branch: BRANCH,
         headSha,
         fid: FID,
         issueId: ISSUE,
         ref: `#${ISSUE}`,
       });
     });
  ```

