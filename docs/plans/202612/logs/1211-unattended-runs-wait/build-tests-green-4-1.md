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
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 23 `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" — taken over from Task 11; changed hands and passes after the rewrite: not proven failing, and never a gap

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
  -            options: ["Try again", "Stop"],
  -            recommended: "Stop",
  +            options: ["Try again", "Decide"],
  +            recommended: "Decide",
               reason: "the limit is used up",
               step: 3,
               attempt: "2",
               max: "2",
             },
           },
           { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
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

