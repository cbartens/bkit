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
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "adds bkit:question while keeping the phase label and setting review state" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "clears bkit:question on phase start, failed, and next transitions" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "rejects --question=on combined with --phase, --failed=on, or --next" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "writes bkit:question with --write across github, linear, and jira" | red | passed |
| 1 | `.bkit/core/engine/commands/workflow/issues.test.ts` "clears bkit:failed when --question=on is set" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --question sets bkit:question and prints label transition" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post without --question leaves bkit:question unset" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --question --no-comment restores bkit:question without posting a comment" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "fail --post drops bkit:question when adding bkit:failed" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting exits 1 with the handover question when debug or ship stopped without a decision file" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting accepts only a complete answer from the owner or a permitted manager" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting rejects automatic stops and incomplete, unauthorized or unrelated answers" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting locates the feature build from main for ship and debug" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting exits 0 for a completed or failed run" | red | passed |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure" | red | passed |
| 4 | `.bkit/core/engine/tools/instructions.test.ts` "update-tracker preserves bkit:question in review state without next labels" | red | passed |
| 4 | `.bkit/core/engine/audits/repo/rules-sync.test.ts` "managed rules block names bkit:question alongside bkit:failed" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "no ask point in build, debug, or ship sends an open question to the Failure Path" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "build Decision Pause step 7 records owner-pause for headless stops too" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "both CI triggers skip an unanswered build and report waiting" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "CI success routes ship to the answered build" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "CI failure routes debug to the answered build" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "neither trigger accepts a stale, unrelated or unauthorized answer" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "recent activity permits only a released and answered build to resume" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` "all three runners report a new feature worktree wait after success" | red | passed |
| 6 | `.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts` "context job outputs issue and fid for runner jobs" | red | passed |
| 7 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` "workflows.md states the single open-question rule without sending headless blockers to the Failure Path" | red | passed |
| 7 | `.bkit/core/engine/audits/templates/templates-content.test.ts` "bkit-tracker-guide.md documents bkit:question in transitions and label descriptions" | red | passed |
| 9 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting detects a headless debug Step 2 question handover even when tracker comment posting fails" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker" | red | passed |
| 12 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "active build with a recent decision answer but no handover still blocks dispatch within 30 minutes" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" | taken-over | passed |
| 14 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post completes with route stop when status.jsonl contains a malformed line" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting keeps a later headless stop open after an earlier answered owner-pause in the same step" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting keeps a lowercase stop owner-answer open instead of treating it as answered" | red | passed |
| 16 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate fails closed on bkit:question when pr-head has no pushed pause record" | passed-accepted | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop" | red | passed |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop" | red | passed |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file" | red | passed |
| 21 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate routes an answered debug wait on green CI to debug instead of ship" | red | passed |
| 22 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting scrubs secrets and credential shapes from question output and summary file" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting detects a post-merge dev debug question handover after handover --post --push --question hands back" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak" | red | passed |
| 27 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover" | red | passed |
| 28 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "answered debug wait dispatched on green CI succeeds through runs context without exit 8" | red | passed |
| 32 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again" | taken-over | passed |
| 32 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker" | taken-over | passed |
| 33 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "answered debug wait dispatched on green CI succeeds through runs context without exit 8" | taken-over | passed |
| 29 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak" | passed-accepted | passed |
| 30 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting detects and resumes question-handover pauses when the handover markdown file is absent" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post --push --question reports push failure when pushing the handover receipt commit is rejected" | red | passed |

## Gaps

None.

## Already landed

- Task 16 `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate fails closed on bkit:question when pr-head has no pushed pause record" — passed at the group's red, and the tests step accepted it: Task 9 in Group 3 already updated `bkit_gate` in `.bkit/templates/.github/workflows/bkit-cloud.yml:556` and `.github/workflows/bkit-cloud.yml` to fail closed with `waiting` whenever `wait_answered != "true"` or `wait_handover` is empty.; no red is due
- Task 29 `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak" — passed at the group's red, and the tests step accepted it: Task 26 in Group 7 already restricted headlessDecision via isWorkerStopDecision and enforced effectiveOwnerPause reason in waitingPause (.bkit/core/engine/commands/workflow/workflows.ts:1879-1940); no red is due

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

