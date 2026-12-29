Enforced: true
Verdict: PASS
Gaps: 0
Unproven: 0

<!-- verdict:end -->

# Test-First Audit

Plan: `docs/plans/202612/1155-ask-owner-change-plan.md`

<!-- prettier-ignore -->
| Task | Test | Red | Green |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits" | taken-over | passed |

## Gaps

None.

## Taken over

- Task 17 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits" — taken over from Task 4; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits", () => {
       const { cwd, home } = gitRepo("bkit-1155-plan-review-");
       const runFid = "1155-ci";
       const runMonth = "202612";
       const planFile = `docs/plans/${runMonth}/${runFid}-plan.md`;
       const logDir = `docs/plans/${runMonth}/logs/${runFid}`;
       const statusFile = `${logDir}/status.jsonl`;
       const decisionFile = `${logDir}/build-decision-1-1.md`;
   
       write(
         cwd,
         "package.json",
         JSON.stringify({
           name: "demo",
           private: true,
           bkit: {
             tracker: { default: "none" },
             workflows: { build: { plan: { ask: false } } },
           },
         }),
       );
   
       write(
         cwd,
         planFile,
         [
           "# CI Cache Plan",
           "",
           "### Narrative",
           "Add caching to the CI workflow.",
           "",
           "## Breaking Changes & Naming Review",
           "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
           "",
           "### Human Confirmation",
           "- [ ] **Breaking Changes confirmed**",
           "",
           "## Agent Execution Runbook",
           "<!-- bkit:group 1 start -->",
           "### TASK GROUP 1: CI",
           "<!-- bkit:task 1 start -->",
           "- [ ] **TASK 1:** Update CI workflow",
           "<!-- bkit:task 1 end -->",
           "<!-- bkit:group 1 end -->",
           "",
         ].join("\n"),
       );
   
       const started = runCliJson(cwd, home, [
         "workflows",
         "start",
         "--workflow=build",
         `--fid=${runFid}`,
         `--month=${runMonth}`,
       ]);
       expect(started.code, started.stderr).toBe(0);
       fs.rmSync(String((started.json?.lock as { path?: string } | undefined)?.path), { force: true });
   
       // Step 4: plans summary surfaces unticked Sensitive-file changes.
       const summaryBefore = runCliJson(cwd, home, [
         "plans",
         "summary",
         `--plan=${planFile}`,
         `--status=${statusFile}`,
         `--decision-file=${decisionFile}`,
       ]);
       expect(summaryBefore.code, summaryBefore.stderr).toBe(0);
       expect(summaryBefore.json?.reviewed).toBe(false);
       expect(summaryBefore.json?.sensitiveConfirmed).toBe(false);
       expect(summaryBefore.json?.sensitiveChanges).toContain(".github/workflows/ci.yml");
       expect(summaryBefore.json?.sensitiveChanges).toContain("add cache step");
   
       // Step 4 PLAN_REVIEW pause listing the sensitive-file change.
       const sensitivePauseText = [
         "Question: PLAN_REVIEW",
         "From: plan",
         "Pause step: 4",
         `Plan: ${planFile}`,
         "",
         "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits. Accept the plan?",
         "A) Accept — the plan is built and the listed sensitive-file changes are approved",
         "B) Stop — the run ends here with a handover; the next run resumes here",
  -      "Recommended: A) Accept — step 5: ready",
  +      "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
         "",
       ].join("\n");
       write(cwd, decisionFile, sensitivePauseText);
       expect(runCliJson(cwd, home, ["decisions", "counts", `--decision=${decisionFile}`]).code).toBe(
         0,
       );
   
       // Worker auto-accept must be refused even with build.plan.ask = false.
       const workerAttempt = runCliJson(cwd, home, [
         "decisions",
         "apply",
         "--by=worker",
         "--point=build.plan",
         `--file=${decisionFile}`,
       ]);
       expect(workerAttempt.code).not.toBe(0);
       expect(workerAttempt.json?.hardBlockers).toEqual([1]);
       expect(workerAttempt.json?.applied).toEqual([]);
   
       // Owner records Accept on PLAN_REVIEW.
       const ownerApply = runCliJson(cwd, home, [
         "decisions",
         "apply",
         "--by=owner",
         `--file=${decisionFile}`,
         "--answer=Q1=A",
       ]);
       expect(ownerApply.code, ownerApply.stderr).toBe(0);
   
       // Steps 7/9/14 read verified owner-approved sensitive-file changes.
       const answers = runCliJson(cwd, home, ["decisions", "answers", `--file=${decisionFile}`]);
       expect(answers.code, answers.stderr).toBe(0);
       expect(answers.json?.status).toBe("DECIDED");
       expect(answers.json?.approvedSensitive).toContain(".github/workflows/ci.yml");
       expect(answers.json?.approvedSensitive).toContain("add cache step");
       expect(answers.json?.approvedSensitive).not.toContain(".github/workflows/release.yml");
   
       // Resume preserves owner PLAN_REVIEW approval without mutating the unticked checkbox.
       const resumed = runCliJson(cwd, home, [
         "workflows",
         "start",
         "--workflow=build",
         `--fid=${runFid}`,
         `--month=${runMonth}`,
       ]);
       expect(resumed.code, resumed.stderr).toBe(0);
       expect(resumed.json?.resumed).toBe(true);
       fs.rmSync(String((resumed.json?.lock as { path?: string } | undefined)?.path), { force: true });
   
       const summaryAfter = runCliJson(cwd, home, [
         "plans",
         "summary",
         `--plan=${planFile}`,
         `--status=${statusFile}`,
         `--decision-file=${decisionFile}`,
       ]);
       expect(summaryAfter.code, summaryAfter.stderr).toBe(0);
       expect(summaryAfter.json?.reviewed).toBe(true);
       expect(summaryAfter.json?.sensitiveConfirmed).toBe(false);
   
       const answersAfterResume = runCliJson(cwd, home, [
         "decisions",
         "answers",
         `--file=${decisionFile}`,
       ]);
       expect(answersAfterResume.code, answersAfterResume.stderr).toBe(0);
       expect(answersAfterResume.json?.approvedSensitive).toBe(answers.json?.approvedSensitive);
   
  -    // Generic PLAN_REVIEW omitting listed sensitive changes never authorizes sensitive edits.
  +    // Generic PLAN_REVIEW omitting listed sensitive changes is refused and never authorizes sensitive edits.
       const genericFile = `${logDir}/build-decision-1-2.md`;
       write(cwd, genericFile, planReviewPauseMarkdown());
       expect(runCliJson(cwd, home, ["decisions", "counts", `--decision=${genericFile}`]).code).toBe(
         0,
       );
  -    expect(
  -      runCliJson(cwd, home, [
  -        "decisions",
  -        "apply",
  -        "--by=owner",
  -        `--file=${genericFile}`,
  -        "--answer=Q1=A",
  -      ]).code,
  -    ).toBe(0);
  +    const genericApply = runCliJson(cwd, home, [
  +      "decisions",
  +      "apply",
  +      "--by=owner",
  +      `--file=${genericFile}`,
  +      "--answer=Q1=A",
  +    ]);
  +    expect(genericApply.code).toBe(6);
  +    expect(genericApply.json?.problem).toContain("unticked Sensitive-file changes");
       const genericAnswers = runCliJson(cwd, home, ["decisions", "answers", `--file=${genericFile}`]);
       expect(genericAnswers.code, genericAnswers.stderr).toBe(0);
       expect(genericAnswers.json?.approvedSensitive).toBeFalsy();
   
       // Preserved ticked-checkbox route continues to report sensitiveConfirmed = true.
       const tickedPlanFile = `docs/plans/${runMonth}/${runFid}-ticked-plan.md`;
       write(
         cwd,
         tickedPlanFile,
         read(cwd, planFile).replace(
           "- [ ] **Breaking Changes confirmed**",
           "- [x] **Breaking Changes confirmed**",
         ),
       );
       const tickedSummary = runCliJson(cwd, home, [
         "plans",
         "summary",
         `--plan=${tickedPlanFile}`,
         `--status=${statusFile}`,
       ]);
       expect(tickedSummary.code, tickedSummary.stderr).toBe(0);
       expect(tickedSummary.json?.sensitiveConfirmed).toBe(true);
       expect(tickedSummary.json?.sensitiveChanges).toContain(".github/workflows/ci.yml");
     });
  ```

