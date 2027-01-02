diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index c1c29bda5..e4d80b970 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8759,6 +8759,33 @@ describe("bkit workflows start from the session prompt: design, plan and build",
     expect(withDesign.json.advisories.join("\n")).not.toContain("no parent design found");
   });
 
+  it("workflows start for plan takes the design from origin/dev when the fetch refspec omits dev", async () => {
+    const t = startRepo();
+    // A plain `git fetch` in this clone no longer moves `origin/dev`.
+    git(t.cwd, "config", "remote.origin.fetch", "+refs/heads/none:refs/remotes/origin/none");
+    const design = `docs/plans/202607/${CSV_FID}-design.md`;
+    const designRow = (type: string) =>
+      `${JSON.stringify({ type, workflow: "design", at: "2026-07-01T00:00:00Z" })}\n`;
+    t.advanceDev({
+      [design]: "# Design\n",
+      [`docs/plans/202607/logs/${CSV_FID}/status.jsonl`]:
+        designRow("workflow-started") + designRow("workflow-done"),
+    });
+
+    const go = await t.session("plan", "/bkit-plan #101").start();
+
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({
+      route: "go",
+      fid: CSV_FID,
+      month: "202607",
+      parentFid: CSV_FID,
+      parentMonth: "202607",
+      parentPath: design,
+    });
+    expect((go.json.advisories as string[]).join("\n")).not.toContain("no parent design found");
+  });
+
   it("workflows start routes build across go ask and stop and exits 14 on open blockers", async () => {
     const t = startRepo();
     t.advanceDev({ "b.txt": "moved\n" });
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 9ec35eb3a..cf2384ff6 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -870,7 +870,7 @@ async function startFromPrompt(run: StartRun): Promise<number> {
   });
 
   if (ctx.flags.noFetch !== true && state.fetched !== true) {
-    const res = runGit(ctx.cwd, ["fetch", "origin", DEV]);
+    const res = fetchDev(ctx.cwd);
     if (!res.ok) log(`git fetch origin ${DEV} failed: ${res.stderr}`);
     state.fetched = true;
     save();
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 08e1ff2ec..094a6a8e5 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -167,3 +167,6 @@
 {"schema":3,"ts":1798916573866,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":162,"lastConfirmed":1798916573866}
 {"schema":3,"ts":1798917500157,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":163,"lastConfirmed":1798917500157}
 {"schema":3,"ts":1798917904966,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":164,"lastConfirmed":1798917904966}
+{"schema":3,"ts":1798918247447,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/install/modules/core.integration.test.ts` \"replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3d658a60e1da66a89812d5e0899e1f45a95a805f"},"recurrenceCount":4,"lastConfirmed":1798918247447}
+{"schema":3,"ts":1798918320540,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":165,"lastConfirmed":1798918320540}
+{"schema":3,"ts":1798919172250,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":166,"lastConfirmed":1798919172250}
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 3f243b076..95810d2ec 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -534,7 +534,7 @@ async function startFromPrompt(run) {
         bkit: resolveBkitBinary(root),
     });
     if (ctx.flags.noFetch !== true && state.fetched !== true) {
-        const res = runGit(ctx.cwd, ["fetch", "origin", DEV]);
+        const res = fetchDev(ctx.cwd);
         if (!res.ok)
             log(`git fetch origin ${DEV} failed: ${res.stderr}`);
         state.fetched = true;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 70f7a9dcb..e6b8e6c81 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -382,7 +382,7 @@ flowchart LR
   nvitest_workflows_fixture_ts["vitest.workflows-fixture.ts<br/>31 symbols · 1 files"]
   nvitest_workflows_start_fixture_ts["vitest.workflows-start-fixture.ts<br/>18 symbols · 1 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|130| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|129| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|75| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_worktrees -->|65| n_bkit_core_engine_commands_lib
@@ -511,6 +511,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_workflows -->|13| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_workflows -->|13| n_bkit_core_engine_commands_workflow_repo
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -523,7 +524,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_status -->|12| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tasks -->|12| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|12| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_install_upgrade -->|11| n_bkit_core_engine_install_template_copies
   n_bkit_core_engine_checks_tips_detect -->|11| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_install_uninstall -->|11| n_bkit_core_engine_install_write
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index a6e921e57..6cfe78b1f 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1391,3 +1391,4 @@
 {"schema":3,"ts":1798905127644,"firstTs":1798905127644,"updates":1,"kind":"deferral","key":"workflow-start-exits-3-on-feature-id-of-another-issue","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["1004-workflows-one-start"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A feature id beside another issue ends all five workflows in exit 3","description":"Finding of the manager's landing review: `#101 like 102-import` ends design, plan, build, debug and ship in exit 3 when the branch `feat/102-import` exists. Before #1004, the run started on #101. The cause is that a bare word now also names a feature by its branch alone, and the FID then does not match the issue. Done when: such a prompt starts on #101 or asks which feature is meant.","source":".bkit/core/engine/commands/workflow/workflows.ts (`hasFeat`), `namedFid` in .bkit/core/engine/commands/workflow/fids.ts","status":"OPEN"}
 {"schema":3,"ts":1798907847590,"firstTs":1798905127644,"updates":2,"kind":"deferral","key":"workflow-start-exits-3-on-feature-id-of-another-issue","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["1004-workflows-one-start"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A feature id beside another issue ends a workflow start in exit 3","description":"Finding of the manager's landing review, made exact for ship by whole-plan check 10. When the branch `feat/102-import` exists, `#101 like 102-import` ends design, plan, build and debug in exit 3. Ship asks the branch question first, because it does not know the word `like`, and ends in exit 3 only after some answers; `/bkit-ship #101 102-import` ends in exit 3 at once. Before #1004, the run started on #101. The cause is that a bare word now also names a feature by its branch alone, and the FID then does not match the issue. Done when: such a prompt starts on #101 or asks which feature is meant.","source":".bkit/core/engine/commands/workflow/workflows.ts (`hasFeat`), `namedFid` in .bkit/core/engine/commands/workflow/fids.ts","status":"OPEN"}
 {"schema":3,"ts":1798916086620,"firstTs":1798916086620,"updates":1,"kind":"deferral","key":"1009-issue-less-plan-reusing-a-finished-name-lands-in-the-old-month","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["1009-plan-runs-without-design","#1009",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/engine/commands/workflow/fids.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","status":"OPEN","summary":"A plan without an issue that reuses the name of a finished plan lands in the old month folder when local `dev` is behind.","description":"A run without an issue takes its feature id from the prompt. `freeFid` looks for used names on disk only, so with local `dev` behind it does not see a finished plan of that name on `origin/dev` and adds no suffix. `workflows start` then takes `month` from that plan's log folder on the ref, and the new plan is written to the old month folder. The review of Task 3 of #1009 found this on 2 January 2027.","remediation":"Let `freeFid` also read the log folders on `origin/dev` (else `dev`), so that a used name gets a suffix."}
+{"schema":3,"ts":1798917910887,"firstTs":1798917910887,"updates":1,"kind":"deferral","key":"1009-plan-runs-without-design-challenge-low-bkit-core-engine-commands-workflow-plan-versions-ts-17-a7d50276","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1009-plan-runs-without-design"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`fids design` and a plan `workflows start` return a draft's file name with shell characters in it as `parentPath`, and Step 2 puts that path inside a double-quoted shell argument, when `origin/dev` holds such a draft and the feature has no finished design","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plan-versions.ts:17: `fids design` and a plan `workflows start` return a draft's file name with shell characters in it as `parentPath`, and Step 2 puts that path inside a double-quoted shell argument, when `origin/dev` holds such a draft and the feature has no finished design. Done when: `highestName` picks only drafts whose name part is a lowercase slug (`[a-z0-9][a-z0-9-]*`, as `parentDesignLink` requires), for the disk and the ref alike; a draft with any other name is skipped and the next highest one is taken; the existing tests in `plan-versions.test.ts` and `fids.test.ts` still pass; `dist/` is rebuilt","source":".bkit/core/engine/commands/workflow/plan-versions.ts:17","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 58bc905a7..d4489651b 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -737,3 +737,5 @@
 {"schema":3,"ts":1798896208208,"firstTs":1798885729066,"updates":2,"kind":"failure","key":"ship-lone-bare-number-asks-branch-not-issue-reference","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1004-workflows-one-start",".bkit/core/engine/audits/workflows/question-option-format.test.ts",".bkit/core/engine/commands/workflow/workflows.ts"],"type":"issue","category":"correctness","severity":"HIGH","summary":"`/bkit-ship 101` asks the branch question, so the test of the bare-number `Action needed` line fails","description":"The test `every workflow's Step 1 slug and bare-number stops show the Action needed line` expects `askKind` `issue-reference` for `/bkit-ship 101` and gets `branch-select`. It passes at a5c0516d2 and fails at 76e1e98e6. The ship rule that every other word gives the branch question conflicts with the bare-number rule in `.bkit/core/.bkit/workflows.md`.","remediation":"Done (Q154 B): on a wired tracker, ship asks the issue question when a bare number is the only word of the prompt and ship does not know it. The test passes unchanged.","status":"CLOSED"}
 {"schema":3,"ts":1798905127341,"firstTs":1798885729066,"updates":3,"kind":"failure","key":"ship-lone-bare-number-asks-branch-not-issue-reference","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["1004-workflows-one-start",".bkit/core/engine/audits/workflows/question-option-format.test.ts",".bkit/core/engine/commands/workflow/workflows.ts"],"type":"issue","category":"correctness","severity":"HIGH","summary":"`/bkit-ship 101` asks the branch question, so the test of the bare-number `Action needed` line fails","description":"The test `every workflow's Step 1 slug and bare-number stops show the Action needed line` expects `askKind` `issue-reference` for `/bkit-ship 101` and gets `branch-select`. It passes at a5c0516d2 and fails at 76e1e98e6. The ship rule that every other word gives the branch question conflicts with the bare-number rule in `.bkit/core/.bkit/workflows.md`.","remediation":"Done (Q154 B): on a wired tracker, ship asks the issue question when a bare number is the only word of the prompt, also when a branch has that name. The test passes unchanged.","status":"CLOSED"}
 {"schema":3,"ts":1798913235998,"firstTs":1798913235998,"updates":1,"kind":"failure","key":"ship-answer-keeps-feature-of-wrapped-branch-option","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6"},"references":["1004-workflows-one-start",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/engine/commands/workflow/branches.ts"],"category":"correctness","severity":"LOW","summary":"After ship's branch question is answered, `--branch=X` in the prompt still names the feature X when a log folder X exists","description":"With a log folder `fix-login`, `/bkit-ship --branch=fix-login please` answered with `claude/x` ships `claude/x` under the feature `fix-login`; without the folder it starts as `x-claude-x-branch`. `branch=fix-login please` is right. The same happens for `BRANCH=X`, `(branch=X)` and a number as X; with an issue beside it (`#101 (branch=101) please`) the start ends in exit 3. Seen with the built command at eab848050 and e01bef9ee alike.","rootCause":"`featureText` drops the prompt's branch words through `namesBranch`, and `parsePromptBranches` knows only a word that starts with `branch=` in lower case, while `readShipPrompt` also takes `--branch=`, any letter case and a wrapped word.","remediation":"Let `featureText` drop every word that `readShipPrompt` reads as a branch option.","status":"OPEN"}
+{"schema":3,"ts":1798919062042,"firstTs":1798919062042,"updates":1,"kind":"failure","key":"challenge-gate-dev-fetch-skips-a-narrow-fetch-refspec","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1009-plan-runs-without-design",".bkit/core/engine/commands/workflow/challenge.ts"],"category":"correctness","severity":"LOW","summary":"`bkit challenge gate` fetches dev without a refspec, so `origin/dev` can stay stale","description":"Found by reading the code, not reproduced. In a clone whose fetch refspec omits `dev`, `git fetch origin dev` does not write `origin/dev`.","rootCause":"The verb runs `git fetch origin dev` instead of `fetchDev`.","remediation":"Call `fetchDev` from `commands/land.ts`.","status":"OPEN"}
+{"schema":3,"ts":1798919062044,"firstTs":1798919062044,"updates":1,"kind":"failure","key":"workflows-repo-fetch-dev-fetch-skips-a-narrow-fetch-refspec","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1009-plan-runs-without-design",".bkit/core/engine/commands/workflow/repo.ts"],"category":"correctness","severity":"LOW","summary":"The `--fetch` flag in `repo.ts` fetches dev without a refspec, so `behindDev` can be stale","description":"Found by reading the code, not reproduced. In a clone whose fetch refspec omits `dev`, `git fetch origin dev` does not write `origin/dev`.","rootCause":"The verb runs `git fetch origin dev` instead of `fetchDev`.","remediation":"Call `fetchDev` from `commands/land.ts`.","status":"OPEN"}
