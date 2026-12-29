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
| 1 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary extracts non-empty Sensitive-file changes and confirmed state" | red | passed |
| 2 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" | red | passed |
| 3 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build PLAN_REVIEW carries listed sensitive-file changes to steps 7, 9, 10 and 14 on owner Accept only" | red | passed |
| 4 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits" | red | passed |
| 5 | `.bkit/core/engine/commands/workflow/context.test.ts` "brief omits Sensitive-file changes when Breaking Changes confirmed is unticked" | red | passed |
| 5 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build execution prompts require confirmed Sensitive-file changes or owner decision approval" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes" | red | passed |
| 6 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions" | red | passed |
| 7 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels" | red | passed |
| 8 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW" | red | passed |
| 9 | `.bkit/core/engine/commands/workflow/context.test.ts` "briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked" | red | passed |
| 9 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build prompts require owner confirmation before trusting the plan Sensitive-file changes line" | red | passed |
| 10 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions" | red | passed |
| 11 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "whoMayAnswer and decisions apply refuse worker and manager on a generic PLAN_REVIEW for a plan with unticked Sensitive-file changes" | red-replayed | passed |
| 12 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" | red | passed |
| 13 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line" | red | passed |
| 14 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes" | red | passed |
| 15 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW" | passed-accepted | passed |
| 16 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants" | passed-accepted | passed |
| 17 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits" | taken-over | passed |
| 18 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" | taken-over | passed |
| 19 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels" | red | passed |
| 20 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd" | red | passed |
| 21 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative" | red | passed |
| 22 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build steps 7, 9 and 14 forward prior-run owner PLAN_REVIEW decisions alongside current-run pauses" | red | passed |
| 23 | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` "breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references" | red | passed |
| 24 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses" | red | passed |
| 25 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build PLAN_REVIEW instructs placing Sensitive-file changes on its own line" | red | passed |
| 25 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem tells orchestrator to start Sensitive-file changes on its own line when inline after narrative" | red | passed |
| 26 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves Plan headers against the target worktree checkout rather than cwd" | passed-accepted | passed |
| 27 | `.bkit/core/engine/commands/workflow/plan-blocks.test.ts` "extractSensitiveChanges preserves numbered lists, Markdown tables after an intro, and indented labels" | red | passed |
| 28 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" | taken-over | passed |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner Accept recorded before the sensitive-file list was written does not approve the rewritten question" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner Accept does not approve a PLAN_REVIEW list written after it" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions apply stores the questionHash of a plan review for owner, manager and worker answers" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "line endings, trailing spaces and an appended owner reply leave the questionHash and the answer as they are" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when the owner Accept predates the listed sensitive-file changes" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "openDecision asks again when an answered PLAN_REVIEW is rewritten with a changed sensitive-file list" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a paragraph added below an unchanged sensitive-file list leaves the plan review unanswered for owner, manager and worker rows" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an answer without a questionHash counts only for a plan review with no Sensitive-file changes label" | red | passed |
| 29 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "a Sensitive-file changes label after the first option line is refused and never approved" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans unreviewed leaves out a plan whose generic PLAN_REVIEW the owner accepted while its sensitive-file list is unticked" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions pending still lists an assumed plan review when the plan has an unticked sensitive-file list" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "an accepted plan review stays accepted after the plan gains a sensitive-file change and after the plan file is gone" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "an owner Stop on a plan review stands after the question is reworded and a headless worker answers it" | red | passed |
| 30 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "the newest plan review answer decides when the question returns to an earlier accepted list" | red | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd" | taken-over | passed |
| 31 | `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves Plan headers against the target worktree checkout rather than cwd" | taken-over | passed |
| 32 | `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem quotes the line that differs when a note directly follows a one-line sensitive-file list" | red | passed |

## Gaps

None.

## Already landed

- Task 15 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW" — passed at the group's red, and the tests step accepted it: already landed in Task 14 via approvedPlanReviewSensitiveChanges coverage check in .bkit/core/engine/commands/workflow/plans.ts:813-825; no red is due
- Task 16 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary extracts Sensitive-file changes across Breaking Changes heading, casing, comment and inline-bullet variants" — passed at the group's red, and the tests step accepted it: already landed in Task 7 via unified sensitiveFileChanges and extractSensitiveChanges in .bkit/core/engine/commands/workflow/plan-blocks.ts:878-947 (re-exported by context.ts:2613 and used by plans.ts:432); no red is due
- Task 26 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves Plan headers against the target worktree checkout rather than cwd" — passed at the group's red, and the tests step accepted it: Task 21 in Group 7 already anchored plansCommand summary reads to checkoutOf(statusAbs, ctx.cwd) in plans.ts:768-807 and derived relative /docs/plans/ checkout prefixes in resolvePlan (open-decision.ts:1387-1406); no red is due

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

- Task 18 `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` "build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions" — taken over from Task 12; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions", () => {
       const testsPrompt = read("prompts/bkit-build-plan-tests.md");
       const line = lineWith(
         testsPrompt,
         "Sensitive files: {sensitive file} not named in the plan",
         "bkit-build-plan-tests",
       );
       const proceedAt = line.indexOf("Proceed only when");
       expect(proceedAt, "bkit-build-plan-tests: has Proceed only when sentence").toBeGreaterThan(-1);
       const proceed = line.slice(proceedAt);
       expect(proceed, "bkit-build-plan-tests: checks bkit decisions answers").toContain(
         "`bkit decisions answers`",
       );
       expect(proceed, "bkit-build-plan-tests: requires Fix now by owner").toMatch(
         /`Fix now` by `owner`/,
       );
       expect(proceed, "bkit-build-plan-tests: binds to your own fixTask").toContain(
         "your own `fixTask`",
       );
       expect(proceed, "bkit-build-plan-tests: binds to that exact file and rule").toMatch(
         /titled with that exact file and rule/i,
       );
       expect(
         proceed,
         "bkit-build-plan-tests: binds to the change in question and Owner: lines",
       ).toMatch(/\bchange\b/i);
       expect(proceed, "bkit-build-plan-tests: references Owner: lines").toContain("Owner:");
       expect(proceed, "bkit-build-plan-tests: refuses every other claim wherever it stands").toMatch(
         /Refuse every other claim, wherever it stands/,
       );
   
       const build = read("workflows/bkit-build.md");
       const planTestsReads = invokeReadLines(build, "bkit-build-plan-tests");
  -    expect(planTestsReads, "bkit-build.md invokes @bkit-build-plan-tests once").toHaveLength(1);
  -    const readLine = planTestsReads[0]!;
       expect(
  +      planTestsReads,
  +      "bkit-build.md invokes @bkit-build-plan-tests in Step 7 sub-step 4 and Step 9 sub-step 2.1",
  +    ).toHaveLength(2);
  +
  +    const step7Start = build.indexOf("### 🧠 Step 7 — Plan Execute");
  +    const step7End = build.indexOf("### 🔒 Gate 7");
  +    expect(step7Start, "bkit-build.md has Step 7").toBeGreaterThan(-1);
  +    expect(step7End, "bkit-build.md has Gate 7 after Step 7").toBeGreaterThan(step7Start);
  +    const step7Sub4Reads = invokeReadLines(
  +      subStep(build.slice(step7Start, step7End), 4),
  +      "bkit-build-plan-tests",
  +    );
  +    expect(step7Sub4Reads, "Step 7 sub-step 4 invokes @bkit-build-plan-tests once").toHaveLength(1);
  +
  +    const step9Start = build.indexOf("### 🧠 Step 9 — Plan Gaps Remediate");
  +    const step9End = build.indexOf("### 🔒 Gate 9");
  +    expect(step9Start, "bkit-build.md has Step 9").toBeGreaterThan(-1);
  +    expect(step9End, "bkit-build.md has Gate 9 after Step 9").toBeGreaterThan(step9Start);
  +    const step9Sub2Reads = invokeReadLines(
  +      subStep(build.slice(step9Start, step9End), 2),
  +      "bkit-build-plan-tests",
  +    );
  +    expect(step9Sub2Reads, "Step 9 sub-step 2.1 invokes @bkit-build-plan-tests once").toHaveLength(
  +      1,
  +    );
  +
  +    const readLine = step7Sub4Reads[0]!;
  +    expect(
         readLine,
         "bkit-build.md passes owner PLAN_REVIEW and sensitive-file Fix now decisions to @bkit-build-plan-tests",
       ).toMatch(/sensitive-file `?Fix now`?/);
       expect(readLine, "bkit-build.md still passes owner PLAN_REVIEW").toContain("PLAN_REVIEW");
     });
  ```

- Task 28 `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" — taken over from Task 2; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits", async () => {
       const { root, logs } = checkout();
       fs.writeFileSync(
         path.join(root, "package.json"),
         JSON.stringify({
           name: "demo",
           private: true,
           bkit: { workflows: { build: { plan: { ask: false } } } },
         }),
       );
  +    fs.writeFileSync(
  +      path.join(root, "docs/plans/202610/7-x-plan.md"),
  +      [
  +        "# Feature Plan",
  +        "",
  +        "## Breaking Changes & Naming Review",
  +        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
  +        "",
  +        "### Human Confirmation",
  +        "- [ ] **Breaking Changes confirmed**",
  +        "",
  +      ].join("\n"),
  +    );
       bindManagedRun(root);
   
       const sensitivePause = path.join(logs, "build-decision-1-1.md");
       fs.writeFileSync(
         sensitivePause,
         [
           "Question: PLAN_REVIEW",
           "From: plan",
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits. Accept the plan?",
           "A) Accept — the plan is built and the listed sensitive-file changes are approved",
           "B) Stop — the run ends here with a handover; the next run resumes here",
  -        "Recommended: A) Accept — step 5: the plan is ready to build",
  +        "Recommended: none — only you can approve a sensitive-file change",
           "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
           "",
         ].join("\n"),
       );
       seedStatus(logs);
       const counted = await run(["decisions", "counts", `--decision=${sensitivePause}`], root);
       expect(counted.code, counted.err).toBe(0);
   
       const readRel = readerFor(root);
       const q1 = decisionItems(readRel, sensitivePause)[0]!;
       expect(whoMayAnswer(readRel, sensitivePause, q1, "Accept")).toMatchObject({ by: "owner" });
   
       // Worker auto-accept is refused even when build.plan.ask is false.
       const workerApply = await run(
         ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${sensitivePause}`],
         root,
       );
       expect(workerApply.code).toBe(EXIT_HARD_BLOCKERS);
       expect(workerApply.json.applied).toEqual([]);
       expect(workerApply.json.hardBlockers).toEqual([1]);
   
       // Manager Accept is refused on a PLAN_REVIEW listing sensitive-file changes.
       const managerApply = await run(
         [
           "decisions",
           "apply",
           "--by=manager",
           `--file=${sensitivePause}`,
           "--answer=Q1=A",
           "--step=5",
           "--reason=ready",
         ],
         root,
       );
       expect(managerApply.code).toBe(EXIT_OWNER_ONLY);
   
       // Owner Accept authorizes only the listed sensitive-file changes, including across resume.
       const ownerApply = await run(
         ["decisions", "apply", "--by=owner", `--file=${sensitivePause}`, "--answer=Q1=A"],
         root,
       );
       expect(ownerApply.code, ownerApply.err).toBe(0);
   
       const answers = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
       expect(answers.code, answers.err).toBe(0);
       expect(answers.json.status).toBe("DECIDED");
       expect(answers.json.approvedSensitive).toContain(".github/workflows/ci.yml");
       expect(answers.json.approvedSensitive).toContain("add cache step");
       expect(answers.json.approvedSensitive).not.toContain(".github/workflows/release.yml");
   
       // Re-reading on resume preserves the verified owner-approved list.
       const resumed = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
       expect(resumed.code, resumed.err).toBe(0);
       expect(resumed.json.approvedSensitive).toBe(answers.json.approvedSensitive);
   
       // Generic PLAN_REVIEW omitting Sensitive-file changes never authorizes sensitive edits.
  -    const genericPause = path.join(logs, "build-decision-1-2.md");
  +    const generic = checkout();
       fs.writeFileSync(
  +      path.join(generic.root, "docs/plans/202610/7-x-plan.md"),
  +      [
  +        "# Feature Plan",
  +        "",
  +        "## Breaking Changes & Naming Review",
  +        "**Sensitive-file changes:** None.",
  +        "",
  +      ].join("\n"),
  +    );
  +    seedStatus(generic.logs);
  +    const genericPause = path.join(generic.logs, "build-decision-1-2.md");
  +    fs.writeFileSync(
         genericPause,
         [
           "Question: PLAN_REVIEW",
           "From: plan",
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** The plan is ready to build. Accept it?",
           "A) Accept — the plan is built",
           "B) Stop — the run ends here",
           "Recommended: A) Accept — step 5: the plan is ready to build",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
  -    expect((await run(["decisions", "counts", `--decision=${genericPause}`], root)).code).toBe(0);
       expect(
  +      (await run(["decisions", "counts", `--decision=${genericPause}`], generic.root)).code,
  +    ).toBe(0);
  +    expect(
         (
           await run(
             ["decisions", "apply", "--by=owner", `--file=${genericPause}`, "--answer=Q1=A"],
  -          root,
  +          generic.root,
           )
         ).code,
       ).toBe(0);
  -    const genericAnswers = await run(["decisions", "answers", `--file=${genericPause}`], root);
  +    const genericAnswers = await run(
  +      ["decisions", "answers", `--file=${genericPause}`],
  +      generic.root,
  +    );
       expect(genericAnswers.code, genericAnswers.err).toBe(0);
       expect(genericAnswers.json.approvedSensitive).toBeFalsy();
   
       // Forged worker or manager answer rows on a sensitive PLAN_REVIEW never authorize edits.
       const workerForged = path.join(logs, "build-decision-1-3.md");
       fs.copyFileSync(sensitivePause, workerForged);
       expect((await run(["decisions", "counts", `--decision=${workerForged}`], root)).code).toBe(0);
       fs.appendFileSync(
         path.join(logs, "status.jsonl"),
         JSON.stringify({
           type: "decision-answer",
           workflow: "build",
           at: "2026-12-27T00:05:00Z",
           file: path.relative(root, workerForged),
           q: 1,
           answer: "Accept (assumed) — ready",
           by: "worker",
  +        questionHash: planReviewHash(fs.readFileSync(workerForged, "utf-8")),
           assumed: true,
         }) + "\n",
       );
       const workerAnswers = await run(["decisions", "answers", `--file=${workerForged}`], root);
       expect(workerAnswers.code, workerAnswers.err).toBe(0);
       expect(workerAnswers.json.approvedSensitive).toBeFalsy();
   
       const managerForged = path.join(logs, "build-decision-1-4.md");
       fs.copyFileSync(sensitivePause, managerForged);
       expect((await run(["decisions", "counts", `--decision=${managerForged}`], root)).code).toBe(0);
       fs.appendFileSync(
         path.join(logs, "status.jsonl"),
         JSON.stringify({
           type: "decision-answer",
           workflow: "build",
           at: "2026-12-27T00:06:00Z",
           file: path.relative(root, managerForged),
           q: 1,
           answer: "Accept — ready",
           by: "manager",
  +        questionHash: planReviewHash(fs.readFileSync(managerForged, "utf-8")),
           assumed: false,
         }) + "\n",
       );
       const managerAnswers = await run(["decisions", "answers", `--file=${managerForged}`], root);
       expect(managerAnswers.code, managerAnswers.err).toBe(0);
       expect(managerAnswers.json.approvedSensitive).toBeFalsy();
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions" — taken over from Task 10; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("approvedPlanReviewSensitiveChanges rejects prose-injected labels absent from the plan and ignores earlier None mentions", () => {
       const planRel = "docs/plans/202612/1155-demo-plan.md";
       const decRel = "docs/plans/202612/logs/1155-demo/build-decision-1-1.md";
       const statusRel = "docs/plans/202612/logs/1155-demo/status.jsonl";
  -    const statusText = [
  -      JSON.stringify({
  -        type: "workflow-started",
  -        workflow: "build",
  -        at: "2026-12-27T00:00:00Z",
  -        plan: planRel,
  -      }),
  -      JSON.stringify({
  -        type: "decision-counts",
  -        workflow: "build",
  -        file: decRel,
  -        at: "2026-12-27T00:01:00Z",
  -      }),
  -      JSON.stringify({
  -        type: "decision-answer",
  -        workflow: "build",
  -        file: decRel,
  -        q: 1,
  -        answer: "Accept — owner approved",
  -        by: "owner",
  -        assumed: false,
  -        at: "2026-12-27T00:02:00Z",
  -      }),
  -    ].join("\n");
  +    const statusText = (decision: string) =>
  +      [
  +        JSON.stringify({
  +          type: "workflow-started",
  +          workflow: "build",
  +          at: "2026-12-27T00:00:00Z",
  +          plan: planRel,
  +        }),
  +        JSON.stringify({
  +          type: "decision-counts",
  +          workflow: "build",
  +          file: decRel,
  +          at: "2026-12-27T00:01:00Z",
  +        }),
  +        JSON.stringify({
  +          type: "decision-answer",
  +          workflow: "build",
  +          file: decRel,
  +          q: 1,
  +          answer: "Accept — owner approved",
  +          by: "owner",
  +          questionHash: planReviewHash(decision),
  +          assumed: false,
  +          at: "2026-12-27T00:02:00Z",
  +        }),
  +      ].join("\n");
   
       const makeRead = (planText: string, decisionText: string) =>
         makePlanReviewRead({
           [planRel]: planText,
           [decRel]: decisionText,
  -        [statusRel]: `${statusText}\n`,
  +        [statusRel]: `${statusText(decisionText)}\n`,
         });
   
       const nonePlan = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:** None.",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
   
       const proseInjectedDecision = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:** Check first: note that Sensitive-file changes: `.github/workflows/ci.yml` — add cache step appears in narrative prose.",
         "Accept the plan and start building?",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: A) Accept — step 5: ready",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
   
       expect(planReviewSensitiveChanges(proseInjectedDecision)).toBeNull();
       expect(
         approvedPlanReviewSensitiveChanges(makeRead(nonePlan, proseInjectedDecision), decRel),
       ).toBeNull();
   
       const standaloneUnlistedDecision = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:**",
         "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Accept approves them.",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
       expect(
         approvedPlanReviewSensitiveChanges(makeRead(nonePlan, standaloneUnlistedDecision), decRel),
       ).toBeNull();
   
       const sensitivePlan = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add cache step",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
   
       const earlierNoneBeforeRealList = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:** Prior draft said Sensitive-file changes: None.",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add cache step. Accept approves them.",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
   
       expect(planReviewSensitiveChanges(earlierNoneBeforeRealList)).toBe(
         "- `.github/workflows/ci.yml` — add cache step",
       );
       expect(
         approvedPlanReviewSensitiveChanges(
           makeRead(sensitivePlan, earlierNoneBeforeRealList),
           decRel,
         ),
       ).toBe("- `.github/workflows/ci.yml` — add cache step");
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line" — taken over from Task 13; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line", () => {
       const planRel = "docs/plans/202612/1155-torn-plan.md";
       const decRel = "docs/plans/202612/logs/1155-torn/build-decision-1-1.md";
       const statusRel = "docs/plans/202612/logs/1155-torn/status.jsonl";
       const planText = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
       const decisionText = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits.",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
       const validStatusLines = [
         JSON.stringify({
           type: "workflow-started",
           workflow: "build",
           at: "2026-12-27T00:00:00Z",
           plan: planRel,
         }),
         JSON.stringify({
           type: "decision-counts",
           workflow: "build",
           file: decRel,
           at: "2026-12-27T00:01:00Z",
         }),
         JSON.stringify({
           type: "decision-answer",
           workflow: "build",
           file: decRel,
           q: 1,
           answer: "Accept — owner approved",
           by: "owner",
  +        questionHash: planReviewHash(decisionText),
           assumed: false,
           at: "2026-12-27T00:02:00Z",
         }),
       ];
       const cleanRead = makePlanReviewRead({
         [planRel]: planText,
         [decRel]: decisionText,
         [statusRel]: `${validStatusLines.join("\n")}\n`,
       });
       expect(approvedPlanReviewSensitiveChanges(cleanRead, decRel)).toBe(
         "`.github/workflows/ci.yml` — add cache step",
       );
   
       const tornStatus = `${validStatusLines.join("\n")}\n{"type":"decision-answer","workflow":"build","file":"${decRel}","q":1,"answer":"Stop`;
       const tornRead = makePlanReviewRead({
         [planRel]: planText,
         [decRel]: decisionText,
         [statusRel]: tornStatus,
       });
       expect(approvedPlanReviewSensitiveChanges(tornRead, decRel)).toBeNull();
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels" — taken over from Task 19; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels", () => {
       const planRel = "docs/plans/202612/1155-t19-plan.md";
       const decRel = "docs/plans/202612/logs/1155-t19/build-decision-1-1.md";
       const statusRel = "docs/plans/202612/logs/1155-t19/status.jsonl";
  -    const ownerStatus = `${[
  -      JSON.stringify({
  -        type: "workflow-started",
  -        workflow: "build",
  -        at: "2026-12-27T00:00:00Z",
  -        plan: planRel,
  -      }),
  -      JSON.stringify({
  -        type: "decision-counts",
  -        workflow: "build",
  -        file: decRel,
  -        at: "2026-12-27T00:01:00Z",
  -      }),
  -      JSON.stringify({
  -        type: "decision-answer",
  -        workflow: "build",
  -        file: decRel,
  -        q: 1,
  -        answer: "Accept — owner approved",
  -        by: "owner",
  -        assumed: false,
  -        at: "2026-12-27T00:02:00Z",
  -      }),
  -    ].join("\n")}\n`;
  +    const ownerStatus = (decision: string) =>
  +      `${[
  +        JSON.stringify({
  +          type: "workflow-started",
  +          workflow: "build",
  +          at: "2026-12-27T00:00:00Z",
  +          plan: planRel,
  +        }),
  +        JSON.stringify({
  +          type: "decision-counts",
  +          workflow: "build",
  +          file: decRel,
  +          at: "2026-12-27T00:01:00Z",
  +        }),
  +        JSON.stringify({
  +          type: "decision-answer",
  +          workflow: "build",
  +          file: decRel,
  +          q: 1,
  +          answer: "Accept — owner approved",
  +          by: "owner",
  +          questionHash: planReviewHash(decision),
  +          assumed: false,
  +          at: "2026-12-27T00:02:00Z",
  +        }),
  +      ].join("\n")}\n`;
   
       // 1. Period-terminated plan entry paired with ". Choosing Accept approves them."
       const periodPlan = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step.",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
       const periodDecision = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Choosing Accept approves them.",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
       const periodRead = makePlanReviewRead({
         [planRel]: periodPlan,
         [decRel]: periodDecision,
  -      [statusRel]: ownerStatus,
  +      [statusRel]: ownerStatus(periodDecision),
       });
       expect(checkProblem(periodRead, decRel)).toBeNull();
       expect(approvedPlanReviewSensitiveChanges(periodRead, decRel)).toContain(
         "`.github/workflows/ci.yml` — add cache step",
       );
   
       // 2a. Non-hardcoded closing prose after a bullet list stops cleanly before the prose.
       const bulletPlan = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add cache step",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
       const closingProseDecision = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:**",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add cache step",
         "Review this diff before approving the build.",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
       const closingProseRead = makePlanReviewRead({
         [planRel]: bulletPlan,
         [decRel]: closingProseDecision,
  -      [statusRel]: ownerStatus,
  +      [statusRel]: ownerStatus(closingProseDecision),
       });
       expect(checkProblem(closingProseRead, decRel)).toBeNull();
       expect(approvedPlanReviewSensitiveChanges(closingProseRead, decRel)).toBe(
         "- `.github/workflows/ci.yml` — add cache step",
       );
   
       // 2b. Extra unlisted sensitive-file line is rejected symmetrically by both checkProblem and approvedPlanReviewSensitiveChanges.
       const extraLineDecision = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:**",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add cache step",
         "- `.github/workflows/release.yml` — bump node",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
       const extraLineRead = makePlanReviewRead({
         [planRel]: bulletPlan,
         [decRel]: extraLineDecision,
  -      [statusRel]: ownerStatus,
  +      [statusRel]: ownerStatus(extraLineDecision),
       });
       expect(checkProblem(extraLineRead, decRel)).not.toBeNull();
       expect(approvedPlanReviewSensitiveChanges(extraLineRead, decRel)).toBeNull();
   
       // 3. Multi-block standalone Sensitive-file changes: labels in Q1's stem.
       const multiBlockPlan = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add cache step",
         "",
         "**Sensitive-file changes:**",
         "- `.github/workflows/release.yml` — bump node",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
       const multiBlockQ1 = [
         "**Q1 — Plan review:**",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add cache step",
         "",
         "**Sensitive-file changes:**",
         "- `.github/workflows/release.yml` — bump node",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
       ].join("\n");
       const extractedMulti = planReviewSensitiveChanges(multiBlockQ1);
       expect(extractedMulti).toContain("`.github/workflows/ci.yml` — add cache step");
       expect(extractedMulti).toContain("`.github/workflows/release.yml` — bump node");
   
       const multiBlockDecision = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${planRel}`,
         "Pause step: 4",
         "",
         multiBlockQ1,
         "",
       ].join("\n");
       const multiBlockRead = makePlanReviewRead({
         [planRel]: multiBlockPlan,
         [decRel]: multiBlockDecision,
  -      [statusRel]: ownerStatus,
  +      [statusRel]: ownerStatus(multiBlockDecision),
       });
       expect(checkProblem(multiBlockRead, decRel)).toBeNull();
       expect(approvedPlanReviewSensitiveChanges(multiBlockRead, decRel)).toContain(
         "`.github/workflows/release.yml` — bump node",
       );
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/open-decision.test.ts` "PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references" — taken over from Task 24; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("PLAN_REVIEW authority checks fail closed on mistyped, escaping, or missing Plan references", () => {
       const sensitivePlan = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
       const benignPlan = [
         "# Other Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:** None.",
         "",
       ].join("\n");
       const runPlanRel = "docs/plans/202612/1155-t24-plan.md";
       const decRel = "docs/plans/202612/logs/1155-t24/build-decision-1-1.md";
       const statusRel = "docs/plans/202612/logs/1155-t24/status.jsonl";
       const countsStatus = `${JSON.stringify({
         type: "decision-counts",
         workflow: "build",
         file: decRel,
         at: "2026-12-28T00:01:00Z",
       })}\n`;
   
       // 1. Mistyped/redirected Plan: header pointing to another benign plan while runPlanPath has unticked sensitive changes.
       const mistypedPlanRel = "docs/plans/202612/1155-other-plan.md";
       const mistypedDec = [
         "Question: PLAN_REVIEW",
         "From: plan",
         `Plan: ${mistypedPlanRel}`,
         "Pause step: 4",
         "",
         "**Q1 — Plan review:** The plan is ready to build. Accept it?",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: A) Accept — looks ready",
         "Default if unanswered: A) Accept",
         "",
       ].join("\n");
       const mistypedRead = makePlanReviewRead({
         [runPlanRel]: sensitivePlan,
         [mistypedPlanRel]: benignPlan,
         [decRel]: mistypedDec,
         [statusRel]: countsStatus,
       });
       expect(checkProblem(mistypedRead, decRel)).not.toBeNull();
       const mistypedQ1 = parseDecisionItems(mistypedDec)[0]!;
       expect(whoMayAnswer(mistypedRead, decRel, mistypedQ1, "A) Accept — approve and build")).toEqual(
         {
           by: "owner",
           point: "workflow:build.sensitive-file",
         },
       );
   
       // 2. Escaping Plan: headers (parent-directory traversal and external absolute path) beside an unticked sensitive runPlanPath.
       for (const escapingPlan of ["../../outside-benign-plan.md", "/outside/benign-plan.md"]) {
         const escapingDec = [
           "Question: PLAN_REVIEW",
           "From: plan",
           `Plan: ${escapingPlan}`,
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** The plan is ready to build. Accept it?",
           "A) Accept — approve and build",
           "B) Stop — hand over",
           "Recommended: A) Accept — looks ready",
           "Default if unanswered: A) Accept",
           "",
         ].join("\n");
         const escapingRead = makePlanReviewRead({
           [runPlanRel]: sensitivePlan,
           [escapingPlan]: benignPlan,
           [decRel]: escapingDec,
           [statusRel]: countsStatus,
         });
         expect(checkProblem(escapingRead, decRel), escapingPlan).not.toBeNull();
         const escapingQ1 = parseDecisionItems(escapingDec)[0]!;
         expect(
           whoMayAnswer(escapingRead, decRel, escapingQ1, "A) Accept — approve and build"),
           escapingPlan,
         ).toEqual({
           by: "owner",
           point: "workflow:build.sensitive-file",
         });
       }
   
       // 3. approvedPlanReviewSensitiveChanges fails closed when Plan: is omitted and no plan file exists,
       //    or when Plan: escapes the checkout even if an outside file matches.
  -    const ownerStatus = `${[
  -      JSON.stringify({
  -        type: "decision-counts",
  -        workflow: "build",
  -        file: decRel,
  -        at: "2026-12-28T00:01:00Z",
  -      }),
  -      JSON.stringify({
  -        type: "decision-answer",
  -        workflow: "build",
  -        at: "2026-12-28T00:02:00Z",
  -        file: decRel,
  -        q: 1,
  -        answer: "Accept — approve and build",
  -        by: "owner",
  -        assumed: false,
  -      }),
  -    ].join("\n")}\n`;
  +    const ownerStatus = (decision: string) =>
  +      `${[
  +        JSON.stringify({
  +          type: "decision-counts",
  +          workflow: "build",
  +          file: decRel,
  +          at: "2026-12-28T00:01:00Z",
  +        }),
  +        JSON.stringify({
  +          type: "decision-answer",
  +          workflow: "build",
  +          at: "2026-12-28T00:02:00Z",
  +          file: decRel,
  +          q: 1,
  +          answer: "Accept — approve and build",
  +          by: "owner",
  +          assumed: false,
  +          questionHash: planReviewHash(decision),
  +        }),
  +      ].join("\n")}\n`;
       const noPlanDec = [
         "Question: PLAN_REVIEW",
         "From: plan",
         "Pause step: 4",
         "",
         "**Q1 — Plan review:**",
         "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
       const noPlanRead = makePlanReviewRead({
         [decRel]: noPlanDec,
  -      [statusRel]: ownerStatus,
  +      [statusRel]: ownerStatus(noPlanDec),
       });
       expect(approvedPlanReviewSensitiveChanges(noPlanRead, decRel)).toBeNull();
   
       const escapingApprovedDec = [
         "Question: PLAN_REVIEW",
         "From: plan",
         "Plan: ../../outside-sensitive-plan.md",
         "Pause step: 4",
         "",
         "**Q1 — Plan review:**",
         "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
         "A) Accept — approve and build",
         "B) Stop — hand over",
         "Recommended: none — only you can approve a sensitive-file change",
         "Default if unanswered: the run waits for you",
         "",
       ].join("\n");
       const escapingApprovedRead = makePlanReviewRead({
         "../../outside-sensitive-plan.md": sensitivePlan,
         [decRel]: escapingApprovedDec,
  -      [statusRel]: ownerStatus,
  +      [statusRel]: ownerStatus(escapingApprovedDec),
       });
       expect(approvedPlanReviewSensitiveChanges(escapingApprovedRead, decRel)).toBeNull();
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/decisions.test.ts` "owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits" — taken over from Task 28; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("owner Accept on PLAN_REVIEW listing sensitive changes authorizes only those listed edits", async () => {
       const { root, logs } = checkout();
       fs.writeFileSync(
         path.join(root, "package.json"),
         JSON.stringify({
           name: "demo",
           private: true,
           bkit: { workflows: { build: { plan: { ask: false } } } },
         }),
       );
       fs.writeFileSync(
         path.join(root, "docs/plans/202610/7-x-plan.md"),
         [
           "# Feature Plan",
           "",
           "## Breaking Changes & Naming Review",
           "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
           "",
           "### Human Confirmation",
           "- [ ] **Breaking Changes confirmed**",
           "",
         ].join("\n"),
       );
       bindManagedRun(root);
   
       const sensitivePause = path.join(logs, "build-decision-1-1.md");
       fs.writeFileSync(
         sensitivePause,
         [
           "Question: PLAN_REVIEW",
           "From: plan",
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache step. Choosing Accept approves those listed edits. Accept the plan?",
           "A) Accept — the plan is built and the listed sensitive-file changes are approved",
           "B) Stop — the run ends here with a handover; the next run resumes here",
           "Recommended: none — only you can approve a sensitive-file change",
           "Default if unanswered: the run waits for you; the run stops when nobody can be asked",
           "",
         ].join("\n"),
       );
       seedStatus(logs);
       const counted = await run(["decisions", "counts", `--decision=${sensitivePause}`], root);
       expect(counted.code, counted.err).toBe(0);
   
       const readRel = readerFor(root);
       const q1 = decisionItems(readRel, sensitivePause)[0]!;
       expect(whoMayAnswer(readRel, sensitivePause, q1, "Accept")).toMatchObject({ by: "owner" });
   
       // Worker auto-accept is refused even when build.plan.ask is false.
       const workerApply = await run(
         ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${sensitivePause}`],
         root,
       );
       expect(workerApply.code).toBe(EXIT_HARD_BLOCKERS);
       expect(workerApply.json.applied).toEqual([]);
       expect(workerApply.json.hardBlockers).toEqual([1]);
   
       // Manager Accept is refused on a PLAN_REVIEW listing sensitive-file changes.
       const managerApply = await run(
         [
           "decisions",
           "apply",
           "--by=manager",
           `--file=${sensitivePause}`,
           "--answer=Q1=A",
           "--step=5",
           "--reason=ready",
         ],
         root,
       );
       expect(managerApply.code).toBe(EXIT_OWNER_ONLY);
   
       // Owner Accept authorizes only the listed sensitive-file changes, including across resume.
       const ownerApply = await run(
         ["decisions", "apply", "--by=owner", `--file=${sensitivePause}`, "--answer=Q1=A"],
         root,
       );
       expect(ownerApply.code, ownerApply.err).toBe(0);
   
       const answers = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
       expect(answers.code, answers.err).toBe(0);
       expect(answers.json.status).toBe("DECIDED");
       expect(answers.json.approvedSensitive).toContain(".github/workflows/ci.yml");
       expect(answers.json.approvedSensitive).toContain("add cache step");
       expect(answers.json.approvedSensitive).not.toContain(".github/workflows/release.yml");
   
       // Re-reading on resume preserves the verified owner-approved list.
       const resumed = await run(["decisions", "answers", `--file=${sensitivePause}`], root);
       expect(resumed.code, resumed.err).toBe(0);
       expect(resumed.json.approvedSensitive).toBe(answers.json.approvedSensitive);
   
       // Generic PLAN_REVIEW omitting Sensitive-file changes never authorizes sensitive edits.
       const generic = checkout();
       fs.writeFileSync(
         path.join(generic.root, "docs/plans/202610/7-x-plan.md"),
         [
           "# Feature Plan",
           "",
           "## Breaking Changes & Naming Review",
           "**Sensitive-file changes:** None.",
           "",
         ].join("\n"),
       );
       seedStatus(generic.logs);
       const genericPause = path.join(generic.logs, "build-decision-1-2.md");
       fs.writeFileSync(
         genericPause,
         [
           "Question: PLAN_REVIEW",
           "From: plan",
           "Pause step: 4",
           "",
           "**Q1 — Plan review:** The plan is ready to build. Accept it?",
           "A) Accept — the plan is built",
           "B) Stop — the run ends here",
           "Recommended: A) Accept — step 5: the plan is ready to build",
           "Default if unanswered: the run waits for you",
           "",
         ].join("\n"),
       );
       expect(
         (await run(["decisions", "counts", `--decision=${genericPause}`], generic.root)).code,
       ).toBe(0);
       expect(
         (
           await run(
             ["decisions", "apply", "--by=owner", `--file=${genericPause}`, "--answer=Q1=A"],
             generic.root,
           )
         ).code,
       ).toBe(0);
       const genericAnswers = await run(
         ["decisions", "answers", `--file=${genericPause}`],
         generic.root,
       );
       expect(genericAnswers.code, genericAnswers.err).toBe(0);
       expect(genericAnswers.json.approvedSensitive).toBeFalsy();
   
       // Forged worker or manager answer rows on a sensitive PLAN_REVIEW never authorize edits.
       const workerForged = path.join(logs, "build-decision-1-3.md");
       fs.copyFileSync(sensitivePause, workerForged);
       expect((await run(["decisions", "counts", `--decision=${workerForged}`], root)).code).toBe(0);
       fs.appendFileSync(
         path.join(logs, "status.jsonl"),
         JSON.stringify({
           type: "decision-answer",
           workflow: "build",
           at: "2026-12-27T00:05:00Z",
           file: path.relative(root, workerForged),
           q: 1,
           answer: "Accept (assumed) — ready",
           by: "worker",
  +        questionHash: planReviewHash(fs.readFileSync(workerForged, "utf-8")),
           assumed: true,
         }) + "\n",
       );
       const workerAnswers = await run(["decisions", "answers", `--file=${workerForged}`], root);
       expect(workerAnswers.code, workerAnswers.err).toBe(0);
       expect(workerAnswers.json.approvedSensitive).toBeFalsy();
   
       const managerForged = path.join(logs, "build-decision-1-4.md");
       fs.copyFileSync(sensitivePause, managerForged);
       expect((await run(["decisions", "counts", `--decision=${managerForged}`], root)).code).toBe(0);
       fs.appendFileSync(
         path.join(logs, "status.jsonl"),
         JSON.stringify({
           type: "decision-answer",
           workflow: "build",
           at: "2026-12-27T00:06:00Z",
           file: path.relative(root, managerForged),
           q: 1,
           answer: "Accept — ready",
           by: "manager",
  +        questionHash: planReviewHash(fs.readFileSync(managerForged, "utf-8")),
           assumed: false,
         }) + "\n",
       );
       const managerAnswers = await run(["decisions", "answers", `--file=${managerForged}`], root);
       expect(managerAnswers.code, managerAnswers.err).toBe(0);
       expect(managerAnswers.json.approvedSensitive).toBeFalsy();
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/decisions.test.ts` "decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses" — taken over from Task 24; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("decisions check, apply and answers reject escaping or mistyped Plan headers on sensitive PLAN_REVIEW pauses", async () => {
       const { root, logs } = checkout();
       const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-decisions-outside-"));
       dirs.push(outsideDir);
       fs.writeFileSync(
         path.join(root, "package.json"),
         JSON.stringify({ bkit: { workflows: { build: { plan: { ask: false } } } } }, null, 2),
       );
   
       const sensitivePlan = [
         "# Feature Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
       const benignPlan = [
         "# Benign Plan",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:** None.",
         "",
       ].join("\n");
   
       const runPlanRel = "docs/plans/202610/7-x-plan.md";
       const mistypedPlanRel = "docs/plans/202610/other-plan.md";
       fs.writeFileSync(path.join(root, runPlanRel), sensitivePlan);
       fs.writeFileSync(path.join(root, mistypedPlanRel), benignPlan);
   
       const outsideBenignAbs = path.join(outsideDir, "outside-benign-plan.md");
       const outsideSensitiveAbs = path.join(outsideDir, "outside-sensitive-plan.md");
       fs.writeFileSync(outsideBenignAbs, benignPlan);
       fs.writeFileSync(outsideSensitiveAbs, sensitivePlan);
   
       const symlinkBenignRel = "docs/plans/202610/symlink-benign-plan.md";
       const symlinkSensitiveRel = "docs/plans/202610/symlink-sensitive-plan.md";
       fs.symlinkSync(outsideBenignAbs, path.join(root, symlinkBenignRel));
       fs.symlinkSync(outsideSensitiveAbs, path.join(root, symlinkSensitiveRel));
   
       seedStatus(logs);
   
       const badPlanHeaders = [
         mistypedPlanRel,
         path.relative(root, outsideBenignAbs),
         outsideBenignAbs,
         symlinkBenignRel,
       ];
       for (const [idx, badPlan] of badPlanHeaders.entries()) {
         const pause = path.join(logs, `build-decision-5-${idx + 1}.md`);
         fs.writeFileSync(
           pause,
           [
             "Question: PLAN_REVIEW",
             "From: plan",
             `Plan: ${badPlan}`,
             "Pause step: 4",
             "",
             "**Q1 — Plan review:** The plan is ready to build. Accept it?",
             "A) Accept — the plan is built",
             "B) Stop — the run ends here",
             "Recommended: A) Accept — step 5: the plan is ready to build",
             "Default if unanswered: the run waits for you",
             "",
           ].join("\n"),
         );
         expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);
   
         const checkOut = await run(["decisions", "check", `--file=${pause}`], root);
         expect(checkOut.code, `check ${badPlan}`).toBe(EXIT_BAD_DECISION);
   
         const workerOut = await run(
           ["decisions", "apply", "--by=worker", "--point=build.plan", `--file=${pause}`],
           root,
         );
         expect(workerOut.code, `worker ${badPlan}`).not.toBe(0);
         expect(workerOut.json?.applied, `worker applied ${badPlan}`).not.toEqual([1]);
   
         const managerOut = await run(
           [
             "decisions",
             "apply",
             "--by=manager",
             `--file=${pause}`,
             "--answer=Q1=A",
             "--step=5",
             "--reason=ready",
           ],
           root,
         );
         expect(managerOut.code, `manager ${badPlan}`).not.toBe(0);
       }
   
       // Owner-accepted PLAN_REVIEW whose Plan: escapes the checkout must not authorize approvedSensitive.
       for (const [idx, escapingSensitive] of [
         path.relative(root, outsideSensitiveAbs),
         outsideSensitiveAbs,
         symlinkSensitiveRel,
       ].entries()) {
         const pause = path.join(logs, `build-decision-6-${idx + 1}.md`);
         fs.writeFileSync(
           pause,
           [
             "Question: PLAN_REVIEW",
             "From: plan",
             `Plan: ${escapingSensitive}`,
             "Pause step: 4",
             "",
             "**Q1 — Plan review:**",
             "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
             "A) Accept — approve and build",
             "B) Stop — hand over",
             "Recommended: none — only you can approve a sensitive-file change",
             "Default if unanswered: the run waits for you",
             "",
           ].join("\n"),
         );
         expect((await run(["decisions", "counts", `--decision=${pause}`], root)).code).toBe(0);
         fs.appendFileSync(
           path.join(logs, "status.jsonl"),
           `${JSON.stringify({
             type: "decision-answer",
             workflow: "build",
             at: "2026-12-28T00:05:00Z",
             file: path.relative(root, pause),
             q: 1,
             answer: "Accept — approve and build",
             by: "owner",
  +          questionHash: planReviewHash(fs.readFileSync(pause, "utf-8")),
             assumed: false,
           })}\n`,
         );
         const answersOut = await run(["decisions", "answers", `--file=${pause}`], root);
         expect(answersOut.code, answersOut.err).toBe(0);
         expect(answersOut.json.approvedSensitive, escapingSensitive).toBeNull();
       }
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes" — taken over from Task 14; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plans summary returns reviewed false when only a generic or narrower owner PLAN_REVIEW exists for unticked Sensitive-file changes", async () => {
       const planText = [
         "# Feature Plan",
         "",
         "### Narrative",
         "Update CI workflow and pre-push hook.",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add unit shard",
         "- `.husky/pre-push` — enforce gate order",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
   
       const runCase = async (name: string, decisionBody: string) => {
         const dir = fs.realpathSync(
           fs.mkdtempSync(path.join(os.tmpdir(), `bkit-plans-reviewed-${name}-`)),
         );
         dirs.push(dir);
         const planRel = "docs/plans/202612/1155-demo-plan.md";
         const logDirRel = "docs/plans/202612/logs/1155-demo";
         const statusRel = `${logDirRel}/status.jsonl`;
         const decRel = `${logDirRel}/build-decision-1-1.md`;
         fs.mkdirSync(path.join(dir, logDirRel), { recursive: true });
         fs.writeFileSync(path.join(dir, planRel), planText);
  -      fs.writeFileSync(
  -        path.join(dir, decRel),
  -        [
  -          "Question: PLAN_REVIEW",
  -          "From: plan",
  -          `Plan: ${planRel}`,
  -          "Pause step: 4",
  -          "",
  -          decisionBody,
  -          "A) Accept — approve and build",
  -          "B) Stop — hand over",
  -          "Recommended: none — only you can approve a sensitive-file change",
  -          "Default if unanswered: the run waits for you",
  -          "",
  -        ].join("\n"),
  -      );
  +      const decision = [
  +        "Question: PLAN_REVIEW",
  +        "From: plan",
  +        `Plan: ${planRel}`,
  +        "Pause step: 4",
  +        "",
  +        decisionBody,
  +        "A) Accept — approve and build",
  +        "B) Stop — hand over",
  +        "Recommended: none — only you can approve a sensitive-file change",
  +        "Default if unanswered: the run waits for you",
  +        "",
  +      ].join("\n");
  +      fs.writeFileSync(path.join(dir, decRel), decision);
         fs.writeFileSync(
           path.join(dir, statusRel),
           [
             JSON.stringify({
               type: "workflow-started",
               workflow: "build",
               at: "2026-12-27T00:00:00Z",
               plan: planRel,
             }),
             JSON.stringify({
               type: "decision-counts",
               workflow: "build",
               file: decRel,
               at: "2026-12-27T00:01:00Z",
             }),
             JSON.stringify({
               type: "decision-answer",
               workflow: "build",
               file: decRel,
               q: 1,
               answer: "Accept — owner approved",
               by: "owner",
  +            questionHash: planReviewHash(decision),
               assumed: false,
               at: "2026-12-27T00:02:00Z",
             }),
           ].join("\n") + "\n",
         );
         const out: string[] = [];
         const err: string[] = [];
         const code = await runCommand(
           ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
           [plansCommand],
           {
             classicVerbs: new Set(),
             cwd: dir,
             io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
           },
         );
         expect(code, err.join("")).toBe(EXIT.OK);
         return JSON.parse(out.join("")) as {
           reviewed: boolean;
           sensitiveChanges: string | null;
           sensitiveConfirmed: boolean;
         };
       };
   
       const generic = await runCase(
         "generic",
         "**Q1 — Plan review:** The plan is ready to build. Accept it?",
       );
       expect(generic.sensitiveConfirmed).toBe(false);
       expect(generic.reviewed).toBe(false);
   
       const narrower = await runCase(
         "narrower",
         [
           "**Q1 — Plan review:** **Sensitive-file changes:**",
           "- `.github/workflows/ci.yml` — add unit shard",
           "Choosing Accept approves those listed edits.",
         ].join("\n"),
       );
       expect(narrower.sensitiveConfirmed).toBe(false);
       expect(narrower.reviewed).toBe(false);
   
       const matching = await runCase(
         "matching",
         [
           "**Q1 — Plan review:** **Sensitive-file changes:**",
           "- `.github/workflows/ci.yml` — add unit shard",
           "- `.husky/pre-push` — enforce gate order",
           "Choosing Accept approves those listed edits.",
         ].join("\n"),
       );
       expect(matching.sensitiveConfirmed).toBe(false);
       expect(matching.reviewed).toBe(true);
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW" — taken over from Task 15; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plans summary returns reviewed false when unticked Sensitive-file changes are not covered by an owner PLAN_REVIEW", async () => {
       const planText = [
         "# Feature Plan",
         "",
         "### Narrative",
         "Update CI workflow and pre-push hook.",
         "",
         "## Breaking Changes & Naming Review",
         "**Sensitive-file changes:**",
         "- `.github/workflows/ci.yml` — add unit shard",
         "- `.husky/pre-push` — enforce gate order",
         "",
         "### Human Confirmation",
         "- [ ] **Breaking Changes confirmed**",
         "",
       ].join("\n");
   
       const runCase = async (name: string, decisionBody: string) => {
         const dir = fs.realpathSync(
           fs.mkdtempSync(path.join(os.tmpdir(), `bkit-plans-t15-${name}-`)),
         );
         dirs.push(dir);
         const planRel = "docs/plans/202612/1155-t15-plan.md";
         const logDirRel = "docs/plans/202612/logs/1155-t15";
         const statusRel = `${logDirRel}/status.jsonl`;
         const decRel = `${logDirRel}/build-decision-1-1.md`;
         fs.mkdirSync(path.join(dir, logDirRel), { recursive: true });
         fs.writeFileSync(path.join(dir, planRel), planText);
  -      fs.writeFileSync(
  -        path.join(dir, decRel),
  -        [
  -          "Question: PLAN_REVIEW",
  -          "From: plan",
  -          `Plan: ${planRel}`,
  -          "Pause step: 4",
  -          "",
  -          decisionBody,
  -          "A) Accept — approve and build",
  -          "B) Stop — hand over",
  -          "Recommended: none — only you can approve a sensitive-file change",
  -          "Default if unanswered: the run waits for you",
  -          "",
  -        ].join("\n"),
  -      );
  +      const decision = [
  +        "Question: PLAN_REVIEW",
  +        "From: plan",
  +        `Plan: ${planRel}`,
  +        "Pause step: 4",
  +        "",
  +        decisionBody,
  +        "A) Accept — approve and build",
  +        "B) Stop — hand over",
  +        "Recommended: none — only you can approve a sensitive-file change",
  +        "Default if unanswered: the run waits for you",
  +        "",
  +      ].join("\n");
  +      fs.writeFileSync(path.join(dir, decRel), decision);
         fs.writeFileSync(
           path.join(dir, statusRel),
           [
             JSON.stringify({
               type: "workflow-started",
               workflow: "build",
               at: "2026-12-27T00:00:00Z",
               plan: planRel,
             }),
             JSON.stringify({
               type: "decision-counts",
               workflow: "build",
               file: decRel,
               at: "2026-12-27T00:01:00Z",
             }),
             JSON.stringify({
               type: "decision-answer",
               workflow: "build",
               file: decRel,
               q: 1,
               answer: "Accept — owner approved",
               by: "owner",
  +            questionHash: planReviewHash(decision),
               assumed: false,
               at: "2026-12-27T00:02:00Z",
             }),
           ].join("\n") + "\n",
         );
         const out: string[] = [];
         const err: string[] = [];
         const code = await runCommand(
           ["plans", "summary", `--plan=${planRel}`, `--status=${statusRel}`, "--json"],
           [plansCommand],
           {
             classicVerbs: new Set(),
             cwd: dir,
             io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
           },
         );
         expect(code, err.join("")).toBe(EXIT.OK);
         return JSON.parse(out.join("")) as {
           reviewed: boolean;
           sensitiveChanges: string;
           sensitiveConfirmed: boolean;
         };
       };
   
       const generic = await runCase(
         "generic",
         "**Q1 — Plan review:** The plan is ready to build. Accept it?",
       );
       expect(generic.sensitiveChanges).toContain(".github/workflows/ci.yml");
       expect(generic.sensitiveConfirmed).toBe(false);
       expect(generic.reviewed).toBe(false);
   
       const narrower = await runCase(
         "narrower",
         [
           "**Q1 — Plan review:** **Sensitive-file changes:**",
           "- `.github/workflows/ci.yml` — add unit shard",
           "Choosing Accept approves those listed edits.",
         ].join("\n"),
       );
       expect(narrower.sensitiveConfirmed).toBe(false);
       expect(narrower.reviewed).toBe(false);
   
       const covered = await runCase(
         "covered",
         [
           "**Q1 — Plan review:** **Sensitive-file changes:**",
           "- `.github/workflows/ci.yml` — add unit shard",
           "- `.husky/pre-push` — enforce gate order",
           "Choosing Accept approves those listed edits.",
         ].join("\n"),
       );
       expect(covered.sensitiveConfirmed).toBe(false);
       expect(covered.reviewed).toBe(true);
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd" — taken over from Task 21; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd", async () => {
       const mainDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-t21-main-")));
       dirs.push(mainDir);
       const wtRel = ".worktrees/1155-wt";
       const planInWt = "docs/plans/202612/1155-wt-plan.md";
       const logDirInWt = "docs/plans/202612/logs/1155-wt";
       const decInWt = `${logDirInWt}/build-decision-1-1.md`;
       const statusInWt = `${logDirInWt}/status.jsonl`;
   
       const wtRoot = path.join(mainDir, wtRel);
       fs.mkdirSync(path.join(wtRoot, logDirInWt), { recursive: true });
       fs.writeFileSync(
         path.join(wtRoot, planInWt),
         [
           "# Feature Plan",
           "",
           "## Breaking Changes & Naming Review",
           "**Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard",
           "",
           "### Human Confirmation",
           "- [ ] **Breaking Changes confirmed**",
           "",
         ].join("\n"),
       );
  -    fs.writeFileSync(
  -      path.join(wtRoot, decInWt),
  -      [
  -        "Question: PLAN_REVIEW",
  -        "From: plan",
  -        `Plan: ${planInWt}`,
  -        "Pause step: 4",
  -        "",
  -        "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard. Choosing Accept approves those listed edits.",
  -        "A) Accept — approve and build",
  -        "B) Stop — hand over",
  -        "Recommended: none — only you can approve a sensitive-file change",
  -        "Default if unanswered: the run waits for you",
  -        "",
  -      ].join("\n"),
  -    );
  +    const decision = [
  +      "Question: PLAN_REVIEW",
  +      "From: plan",
  +      `Plan: ${planInWt}`,
  +      "Pause step: 4",
  +      "",
  +      "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard. Choosing Accept approves those listed edits.",
  +      "A) Accept — approve and build",
  +      "B) Stop — hand over",
  +      "Recommended: none — only you can approve a sensitive-file change",
  +      "Default if unanswered: the run waits for you",
  +      "",
  +    ].join("\n");
  +    fs.writeFileSync(path.join(wtRoot, decInWt), decision);
       fs.writeFileSync(
         path.join(wtRoot, statusInWt),
         `${[
           JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-27T00:00:00Z",
             plan: planInWt,
           }),
           JSON.stringify({
             type: "decision-counts",
             workflow: "build",
             file: decInWt,
             at: "2026-12-27T00:01:00Z",
           }),
           JSON.stringify({
             type: "decision-answer",
             workflow: "build",
             file: decInWt,
             q: 1,
             answer: "Accept — owner approved",
             by: "owner",
  +          questionHash: planReviewHash(decision),
             assumed: false,
             at: "2026-12-27T00:02:00Z",
           }),
         ].join("\n")}\n`,
       );
   
       const out: string[] = [];
       const err: string[] = [];
       const code = await runCommand(
         [
           "plans",
           "summary",
           `--plan=${wtRel}/${planInWt}`,
           `--status=${wtRel}/${statusInWt}`,
           "--json",
         ],
         [plansCommand],
         {
           classicVerbs: new Set(),
           cwd: mainDir,
           io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
         },
       );
       expect(code, err.join("")).toBe(EXIT.OK);
       const parsed = JSON.parse(out.join("")) as {
         reviewed: boolean;
         sensitiveChanges: string;
         sensitiveConfirmed: boolean;
       };
       expect(parsed.sensitiveChanges).toContain(".github/workflows/ci.yml");
       expect(parsed.sensitiveConfirmed).toBe(false);
       expect(parsed.reviewed).toBe(true);
     });
  ```

- Task 31 `.bkit/core/engine/commands/workflow/plans.test.ts` "plans summary resolves Plan headers against the target worktree checkout rather than cwd" — taken over from Task 26; changed hands and passes after the rewrite: not proven failing, and never a gap

  ```diff
     it("plans summary resolves Plan headers against the target worktree checkout rather than cwd", async () => {
       const mainDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-t26-main-")));
       dirs.push(mainDir);
   
       const planInWt = "docs/plans/202612/1155-t26-plan.md";
       const logDirInWt = "docs/plans/202612/logs/1155-t26";
       const decInWt = `${logDirInWt}/build-decision-1-1.md`;
       const statusInWt = `${logDirInWt}/status.jsonl`;
   
       // Stale main-checkout plan at the same relative path inside cwd (mainDir).
       fs.mkdirSync(path.join(mainDir, "docs/plans/202612"), { recursive: true });
       fs.writeFileSync(
         path.join(mainDir, planInWt),
         [
           "# Stale Main Plan",
           "",
           "## Breaking Changes & Naming Review",
           "**Sensitive-file changes:**",
           "- `.github/workflows/ci.yml` — add unit shard",
           "- `.github/workflows/stale.yml` — stale main change",
           "",
           "### Human Confirmation",
           "- [ ] **Breaking Changes confirmed**",
           "",
         ].join("\n"),
       );
   
       // 1. Valid worktree PLAN_REVIEW matching the worktree plan (which differs from mainDir's stale plan).
       const validWtRel = ".worktrees/1155-t26-valid";
       const validWtRoot = path.join(mainDir, validWtRel);
       fs.mkdirSync(path.join(validWtRoot, logDirInWt), { recursive: true });
       fs.writeFileSync(
         path.join(validWtRoot, planInWt),
         [
           "# Worktree Plan",
           "",
           "## Breaking Changes & Naming Review",
           "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
           "",
           "### Human Confirmation",
           "- [ ] **Breaking Changes confirmed**",
           "",
         ].join("\n"),
       );
  -    fs.writeFileSync(
  -      path.join(validWtRoot, decInWt),
  -      [
  -        "Question: PLAN_REVIEW",
  -        "From: plan",
  -        `Plan: ${planInWt}`,
  -        "Pause step: 4",
  -        "",
  -        "**Q1 — Plan review:**",
  -        "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
  -        "Choosing Accept approves those listed edits.",
  -        "A) Accept — approve and build",
  -        "B) Stop — hand over",
  -        "Recommended: none — only you can approve a sensitive-file change",
  -        "Default if unanswered: the run waits for you",
  -        "",
  -      ].join("\n"),
  -    );
  +    const validDecision = [
  +      "Question: PLAN_REVIEW",
  +      "From: plan",
  +      `Plan: ${planInWt}`,
  +      "Pause step: 4",
  +      "",
  +      "**Q1 — Plan review:**",
  +      "**Sensitive-file changes:** `.github/workflows/worktree.yml` — worktree-only change",
  +      "Choosing Accept approves those listed edits.",
  +      "A) Accept — approve and build",
  +      "B) Stop — hand over",
  +      "Recommended: none — only you can approve a sensitive-file change",
  +      "Default if unanswered: the run waits for you",
  +      "",
  +    ].join("\n");
  +    fs.writeFileSync(path.join(validWtRoot, decInWt), validDecision);
       fs.writeFileSync(
         path.join(validWtRoot, statusInWt),
         `${[
           JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-28T00:00:00Z",
             plan: planInWt,
           }),
           JSON.stringify({
             type: "decision-counts",
             workflow: "build",
             file: decInWt,
             at: "2026-12-28T00:01:00Z",
           }),
           JSON.stringify({
             type: "decision-answer",
             workflow: "build",
             file: decInWt,
             q: 1,
             answer: "Accept — owner approved",
             by: "owner",
  +          questionHash: planReviewHash(validDecision),
             assumed: false,
             at: "2026-12-28T00:02:00Z",
           }),
         ].join("\n")}\n`,
       );
   
       const validOut: string[] = [];
       const validErr: string[] = [];
       const validCode = await runCommand(
         [
           "plans",
           "summary",
           `--plan=${validWtRel}/${planInWt}`,
           `--status=${validWtRel}/${statusInWt}`,
           "--json",
         ],
         [plansCommand],
         {
           classicVerbs: new Set(),
           cwd: mainDir,
           io: { stdout: (t) => validOut.push(t), stderr: (t) => validErr.push(t) },
         },
       );
       expect(validCode, validErr.join("")).toBe(EXIT.OK);
       const validParsed = JSON.parse(validOut.join("")) as { reviewed: boolean };
       expect(validParsed.reviewed).toBe(true);
   
       // 2. Invalid worktree PLAN_REVIEW that includes an extra line present only in mainDir's stale plan
       //    must be rejected against the worktree's --plan (reviewed: false), not validated against cwd.
       const invalidWtRel = ".worktrees/1155-t26-invalid";
       const invalidWtRoot = path.join(mainDir, invalidWtRel);
       fs.mkdirSync(path.join(invalidWtRoot, logDirInWt), { recursive: true });
       fs.writeFileSync(
         path.join(invalidWtRoot, planInWt),
         [
           "# Worktree Plan",
           "",
           "## Breaking Changes & Naming Review",
           "**Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard",
           "",
           "### Human Confirmation",
           "- [ ] **Breaking Changes confirmed**",
           "",
         ].join("\n"),
       );
  -    fs.writeFileSync(
  -      path.join(invalidWtRoot, decInWt),
  -      [
  -        "Question: PLAN_REVIEW",
  -        "From: plan",
  -        `Plan: ${planInWt}`,
  -        "Pause step: 4",
  -        "",
  -        "**Q1 — Plan review:**",
  -        "**Sensitive-file changes:**",
  -        "- `.github/workflows/ci.yml` — add unit shard",
  -        "- `.github/workflows/stale.yml` — stale main change",
  -        "Choosing Accept approves those listed edits.",
  -        "A) Accept — approve and build",
  -        "B) Stop — hand over",
  -        "Recommended: none — only you can approve a sensitive-file change",
  -        "Default if unanswered: the run waits for you",
  -        "",
  -      ].join("\n"),
  -    );
  +    const invalidDecision = [
  +      "Question: PLAN_REVIEW",
  +      "From: plan",
  +      `Plan: ${planInWt}`,
  +      "Pause step: 4",
  +      "",
  +      "**Q1 — Plan review:**",
  +      "**Sensitive-file changes:**",
  +      "- `.github/workflows/ci.yml` — add unit shard",
  +      "- `.github/workflows/stale.yml` — stale main change",
  +      "Choosing Accept approves those listed edits.",
  +      "A) Accept — approve and build",
  +      "B) Stop — hand over",
  +      "Recommended: none — only you can approve a sensitive-file change",
  +      "Default if unanswered: the run waits for you",
  +      "",
  +    ].join("\n");
  +    fs.writeFileSync(path.join(invalidWtRoot, decInWt), invalidDecision);
       fs.writeFileSync(
         path.join(invalidWtRoot, statusInWt),
         `${[
           JSON.stringify({
             type: "workflow-started",
             workflow: "build",
             at: "2026-12-28T00:00:00Z",
             plan: planInWt,
           }),
           JSON.stringify({
             type: "decision-counts",
             workflow: "build",
             file: decInWt,
             at: "2026-12-28T00:01:00Z",
           }),
           JSON.stringify({
             type: "decision-answer",
             workflow: "build",
             file: decInWt,
             q: 1,
             answer: "Accept — owner approved",
             by: "owner",
  +          questionHash: planReviewHash(invalidDecision),
             assumed: false,
             at: "2026-12-28T00:02:00Z",
           }),
         ].join("\n")}\n`,
       );
   
       const invalidOut: string[] = [];
       const invalidErr: string[] = [];
       const invalidCode = await runCommand(
         [
           "plans",
           "summary",
           `--plan=${invalidWtRel}/${planInWt}`,
           `--status=${invalidWtRel}/${statusInWt}`,
           "--json",
         ],
         [plansCommand],
         {
           classicVerbs: new Set(),
           cwd: mainDir,
           io: { stdout: (t) => invalidOut.push(t), stderr: (t) => invalidErr.push(t) },
         },
       );
       expect(invalidCode, invalidErr.join("")).toBe(EXIT.OK);
       const invalidParsed = JSON.parse(invalidOut.join("")) as { reviewed: boolean };
       expect(invalidParsed.reviewed).toBe(false);
     });
  ```

