diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 3f13ef9f9..2b12f4b94 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -863,6 +863,44 @@ describe("plan review summary and unreviewed listing", () => {
     expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
   });
 
+  it("plans unreviewed leaves out a pause that the owner accepted in another checkout with the same question", async () => {
+    const repo = reviewRepo("bkit-plans-same-");
+    const wt = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-same-wt-"))),
+      "wt",
+    );
+    dirs.push(path.dirname(wt));
+    const commit = spawnSync(
+      "git",
+      [
+        ...["-c", "user.name=t", "-c", "user.email=t@example.invalid"],
+        ...["-c", "commit.gpgsign=false", "commit", "-q", "--allow-empty", "-m", "init"],
+      ],
+      { cwd: repo },
+    );
+    expect(commit.status).toBe(0);
+    const added = spawnSync("git", ["worktree", "add", "-q", "-b", "feat/501", wt], { cwd: repo });
+    expect(added.status).toBe(0);
+    const fid = "501-same";
+    const changes = [CI_CHANGE, HOOK_CHANGE];
+    // Main checkout: the box is ticked and the owner accepted a question that lists one file.
+    fs.writeFileSync(path.join(repo, planRelOf(fid)), sensitivePlan(changes, true));
+    addPause(repo, fid, 1, [CI_CHANGE], { accepted: true });
+    // Worktree: the same question waits beside the unticked plan.
+    fs.mkdirSync(path.join(wt, "docs", "plans", "202612"), { recursive: true });
+    fs.writeFileSync(path.join(wt, planRelOf(fid)), sensitivePlan(changes));
+    addPause(wt, fid, 1, [CI_CHANGE]);
+
+    expect((await unreviewed(repo)).count).toBe(0);
+
+    // Same file name, another question text: it still waits for the owner.
+    addPause(wt, fid, 1, changes);
+    const listed = await unreviewed(repo);
+    expect(listed.count).toBe(1);
+    expect(listed.plans[0]!.worktree).toBe(wt);
+    expect(listed.plans[0]!.command).toContain(path.join(wt, decisionRelOf(fid, 1)));
+  });
+
   it("plans unreviewed escapes shell characters in the bkit path", async () => {
     const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-esc-")));
     dirs.push(base);
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index caea6fd46..674a32cb5 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -40,6 +40,7 @@ import {
   decisionHeader,
   hasOwnerPlanReview,
   isPlanReviewHeader,
+  questionHashField,
   readContainedText,
   type ReadText,
 } from "./open-decision.js";
@@ -556,6 +557,8 @@ function planReviewed(
  * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
  * returning built plans whose newest counted `PLAN_REVIEW` decision file has no owner `Accept` and
  * that {@link planReviewed} reports as not reviewed, also against the `Accept` of another checkout.
+ * A pause is left out too when another checkout holds an owner `Accept` of the same decision file
+ * name with the same question text.
  * A plan whose `Plan:` file cannot be read counts as not reviewed. Deduplicates by `(month, fid)`,
  * ignores legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
  */
@@ -578,7 +581,14 @@ export function pendingPlanReviews(
     string,
     { read: ReadText; statusRel: string; decisionRels: string[] }[]
   >();
-  const waiting: { key: string; planText: string | null; entry: PendingPlanReview }[] = [];
+  const waiting: {
+    key: string;
+    planText: string | null;
+    questionHash: string | undefined;
+    entry: PendingPlanReview;
+  }[] = [];
+  const questionHashOf = (read: ReadText, rel: string) =>
+    questionHashField(read(rel) ?? "", 1).questionHash;
 
   for (const tree of roots) {
     const plansDir = path.join(tree, "docs", "plans");
@@ -674,6 +684,7 @@ export function pendingPlanReviews(
         waiting.push({
           key,
           planText,
+          questionHash: questionHashOf(read, latestRel),
           entry: {
             month,
             fid,
@@ -688,12 +699,23 @@ export function pendingPlanReviews(
   }
 
   const pendingByKey = new Map<string, PendingPlanReview>();
-  for (const { key, planText, entry } of waiting) {
-    const covered =
-      planText !== null &&
-      (accepts.get(key) ?? []).some((a) =>
-        planReviewed(a.read, a.statusRel, a.decisionRels, planText),
+  for (const { key, planText, questionHash, entry } of waiting) {
+    const name = path.basename(entry.decisionFile);
+    const others = accepts.get(key) ?? [];
+    const samePauseAccepted =
+      questionHash !== undefined &&
+      others.some((a) =>
+        a.decisionRels.some(
+          (rel) =>
+            path.basename(rel) === name &&
+            questionHashOf(a.read, rel) === questionHash &&
+            hasOwnerPlanReview(a.read, a.statusRel, [rel]),
+        ),
       );
+    const covered =
+      samePauseAccepted ||
+      (planText !== null &&
+        others.some((a) => planReviewed(a.read, a.statusRel, a.decisionRels, planText)));
     if (covered) continue;
     const existing = pendingByKey.get(key);
     if (existing !== undefined) {
diff --git a/DETAILS.md b/DETAILS.md
index 3b7784a14..2f1988110 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3192 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3193 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 285c58ed9..20e5a3898 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -16,7 +16,7 @@ import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitive
 import { FID_PATTERNS } from "./fids.js";
 import { gitRaw, nulList } from "./ledgers.js";
 import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
-import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, readContainedText, } from "./open-decision.js";
+import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, questionHashField, readContainedText, } from "./open-decision.js";
 import { escapeDoubleQuoted, resolveBkitBinary } from "./repo.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
@@ -442,6 +442,8 @@ function planReviewed(read, statusRel, decisionFiles, planText) {
  * Scans `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` across `root` and active git worktrees,
  * returning built plans whose newest counted `PLAN_REVIEW` decision file has no owner `Accept` and
  * that {@link planReviewed} reports as not reviewed, also against the `Accept` of another checkout.
+ * A pause is left out too when another checkout holds an owner `Accept` of the same decision file
+ * name with the same question text.
  * A plan whose `Plan:` file cannot be read counts as not reviewed. Deduplicates by `(month, fid)`,
  * ignores legacy pre-`#909` logs, and tolerates malformed `status.jsonl` lines.
  */
@@ -459,6 +461,7 @@ export function pendingPlanReviews(root, extraRoots = []) {
     const bkit = resolveBkitBinary(mainCheckoutRoot(primary) ?? primary);
     const accepts = new Map();
     const waiting = [];
+    const questionHashOf = (read, rel) => questionHashField(read(rel) ?? "", 1).questionHash;
     for (const tree of roots) {
         const plansDir = path.join(tree, "docs", "plans");
         if (!fs.existsSync(plansDir))
@@ -561,6 +564,7 @@ export function pendingPlanReviews(root, extraRoots = []) {
                 waiting.push({
                     key,
                     planText,
+                    questionHash: questionHashOf(read, latestRel),
                     entry: {
                         month,
                         fid,
@@ -574,9 +578,16 @@ export function pendingPlanReviews(root, extraRoots = []) {
         }
     }
     const pendingByKey = new Map();
-    for (const { key, planText, entry } of waiting) {
-        const covered = planText !== null &&
-            (accepts.get(key) ?? []).some((a) => planReviewed(a.read, a.statusRel, a.decisionRels, planText));
+    for (const { key, planText, questionHash, entry } of waiting) {
+        const name = path.basename(entry.decisionFile);
+        const others = accepts.get(key) ?? [];
+        const samePauseAccepted = questionHash !== undefined &&
+            others.some((a) => a.decisionRels.some((rel) => path.basename(rel) === name &&
+                questionHashOf(a.read, rel) === questionHash &&
+                hasOwnerPlanReview(a.read, a.statusRel, [rel])));
+        const covered = samePauseAccepted ||
+            (planText !== null &&
+                others.some((a) => planReviewed(a.read, a.statusRel, a.decisionRels, planText)));
         if (covered)
             continue;
         const existing = pendingByKey.get(key);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 7790ab7ef..f608ca7de 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3192 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3193 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -310,7 +310,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>128 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>69 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>56 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>65 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
@@ -472,6 +472,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_context -->|15| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_fids -->|15| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_plans -->|15| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
@@ -496,7 +497,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_challenge -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_counters -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_plans -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_status -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|13| n_bkit_core_engine_commands_workflow_open_decision
@@ -944,7 +944,7 @@ flowchart LR
   linkStyle 110 stroke:#59636e,stroke-width:6px
   linkStyle 111 stroke:#59636e,stroke-width:6px
   linkStyle 112 stroke:#59636e,stroke-width:6px
-  linkStyle 113 stroke:#59636eb3,stroke-width:3px
+  linkStyle 113 stroke:#59636e,stroke-width:6px
   linkStyle 114 stroke:#59636eb3,stroke-width:3px
   linkStyle 115 stroke:#59636eb3,stroke-width:3px
   linkStyle 116 stroke:#59636eb3,stroke-width:3px
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 34a1b632e..00cedab2a 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1337,3 +1337,6 @@
 {"schema":3,"ts":1798829746467,"firstTs":1798829686702,"updates":2,"kind":"deferral","key":"1303-show-owner-answer-challenge-low-bkit-core-engine-commands-workflow-repo-ts-65-245d5985","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1303-show-owner-answer"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The checkout sits in a folder such as `work!`; the owner pastes the ready command into an interactive terminal, the shell reads `!` inside the double quotes as a history lookup, and the approval command stops with `event not found`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/repo.ts:65: The checkout sits in a folder such as `work!`; the owner pastes the ready command into an interactive terminal, the shell reads `!` inside the double quotes as a history lookup, and the approval command stops with `event not found`. Done when: In all three printed lines, no `!` stands inside double quotes (for example `\"/x/work\"'!'\"/repo/node_modules/.bin/bkit\"`, which ran in both interactive shells), so each line runs when it is pasted into interactive zsh or bash; the program word still starts with a double quote; a path without `!` prints byte for byte as before; and the guard gives such a line the same verdict as a normal line.. Closed as a duplicate of `1303-show-owner-answer-challenge-low-bkit-core-engine-commands-workflow-repo-ts-64-a0f63842`.","source":".bkit/core/engine/commands/workflow/repo.ts:65","status":"CLOSED"}
 {"schema":3,"ts":1798829746468,"firstTs":1798829686703,"updates":2,"kind":"deferral","key":"1303-show-owner-answer-challenge-low-bkit-core-engine-commands-workflow-plans-ts-430-046abe58","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1303-show-owner-answer"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The main checkout's folder name holds a control character such as a line break; `bkit plans unreviewed` still prints the bkit path as a runnable owner line, so the line breaks in two when it is shown or copied","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:430: The main checkout's folder name holds a control character such as a line break; `bkit plans unreviewed` still prints the bkit path as a runnable owner line, so the line breaks in two when it is shown or copied. Done when: `bkit plans unreviewed` and a pause never print a runnable line whose bkit path or file path holds a control character, and say that the path is the cause; the waiting plan still counts in `count`; and `bkit tips` still exits 0 from such a checkout.. Closed as a duplicate of `1303-show-owner-answer-challenge-low-bkit-core-engine-commands-workflow-plans-ts-430-427b841f`.","source":".bkit/core/engine/commands/workflow/plans.ts:430","status":"CLOSED"}
 {"schema":3,"ts":1798830623090,"firstTs":1798829686701,"updates":2,"kind":"deferral","key":"1303-show-owner-answer-challenge-low-bkit-core-engine-commands-workflow-plans-ts-661-2a9f8e74","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1303-show-owner-answer"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A repository with many plans and worktrees closes a workflow; `bkit tips` and `bkit plans unreviewed` check every accepted plan twice and take up to twice as long as before","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:661: A repository with many plans and worktrees closes a workflow; `bkit tips` and `bkit plans unreviewed` check every accepted plan twice and take up to twice as long as before. Done when: `pendingPlanReviews` checks a plan whose newest counted pause the owner accepted once per checkout, looks for the `Accept` of another checkout only for a plan that waits, and lists the same plans as before. Measured in this repo with 14 checkouts: `plans unreviewed` took 4.3-4.5 s before and 7.0-7.2 s now (three runs each); `tips --workflow=build` took 1.9-2.3 s before and 3.3-4.1 s now (four runs each).","source":".bkit/core/engine/commands/workflow/plans.ts:661","status":"OPEN"}
+{"schema":3,"ts":1798831321989,"firstTs":1798829686701,"updates":3,"kind":"deferral","key":"1303-show-owner-answer-challenge-low-bkit-core-engine-commands-workflow-plans-ts-661-2a9f8e74","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1303-show-owner-answer"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A repository with many plans and worktrees closes a workflow; `bkit tips` and `bkit plans unreviewed` check every accepted plan twice and take up to twice as long as before","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:661: A repository with many plans and worktrees closes a workflow; `bkit tips` and `bkit plans unreviewed` check every accepted plan twice and take up to twice as long as before. Done when: `pendingPlanReviews` checks a plan whose newest counted pause the owner accepted once per checkout, looks for the `Accept` of another checkout only for a plan that waits, and lists the same plans as before. Measured in this repo with 14 checkouts: `plans unreviewed` took 4.3-4.5 s before and 7.0-7.2 s now (three runs each); `tips --workflow=build` took 1.9-2.3 s before and 3.3-4.1 s now (four runs each). In a stress case with 150 plans, 75 of them waiting, and 10 checkouts, the list went from 0.9 s to 13.8 s.","source":".bkit/core/engine/commands/workflow/plans.ts:661","status":"OPEN"}
+{"schema":3,"ts":1798831321990,"firstTs":1798829686704,"updates":2,"kind":"deferral","key":"1303-show-owner-answer-challenge-low-bkit-core-engine-commands-workflow-plans-ts-668-08449aaa","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1303-show-owner-answer"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A checked-out branch carries a waiting plan review whose `Plan:` line points outside the checkout; `bkit plans unreviewed` reads that outside file as the plan and drops the review from the owner's list, while `bkit plans summary` still says `reviewed: false`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:668: A checked-out branch carries a waiting plan review whose `Plan:` line points outside the checkout; `bkit plans unreviewed` reads that outside file as the plan and drops the review from the owner's list, while `bkit plans summary` still says `reviewed: false`. Done when: `pendingPlanReviews` reads the plan only when its `Plan:` path resolves, symbolic links followed, to a regular file inside the checkout that holds the decision file; any other path counts as an unreadable plan, so the waiting plan stays on the list; an absolute path inside that checkout still works.. The same line also lets a `Plan:` line that names another feature's plan inside the checkout hide the waiting plan; done when the plan that is read is the plan of the run that asks.","source":".bkit/core/engine/commands/workflow/plans.ts:668","status":"OPEN"}
+{"schema":3,"ts":1798831321991,"firstTs":1798831321991,"updates":1,"kind":"deferral","key":"1303-show-owner-answer-plans-unreviewed-missing-plan-line","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1303-show-owner-answer"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A newer open plan review without a `Plan:` line puts an accepted plan back on the `bkit plans unreviewed` list, while `bkit plans summary` says `reviewed: true`","description":"LOW landing review finding at .bkit/core/engine/commands/workflow/plans.ts:667: A newer open plan review without a `Plan:` line puts an accepted plan back on the `bkit plans unreviewed` list, while `bkit plans summary` says `reviewed: true`. `readReferencedPlanText` falls back to the plan of the run in that case, and `pendingPlanReviews` does not. Done when: a plan review without a `Plan:` line is checked against the plan of its run.","source":".bkit/core/engine/commands/workflow/plans.ts:667","status":"OPEN"}
diff --git a/docs/testing.md b/docs/testing.md
index 39f534020..be9e3cf6c 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -820,7 +820,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=worker --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
 | `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager, and checks that the table and the engine agree on the protected-file points the manager decides (Group `2`). Only the exact manager-approval phrases on those points are permitted. The plan review is answered by the manager (Group `2`) while the saved `ask` is true and the run is not headless, safety rows stay in Group `4`, and an `UNPROVEN` `Accept` backed by a live `history-equivalent` proof is the manager's (Group `2`) while a `TEST EXCEPTION` stays the owner's; ship and local landing report assumed accepts without a confirmation row. |
 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | Unit (markdown-invariant) | The `Sensitive files` rule in build and debug: Step 4 `PLAN_REVIEW` displays non-empty unticked `Sensitive-file changes` with no recommendation (`Recommended: none — only you can approve a sensitive-file change`) and carries an `Accept` approval (`approvedSensitive`) into Steps 7, 8, 9, 10, and 14 alongside ticked `Breaking Changes confirmed` and `Fix now` routes; build prompts (`plan-tasks`, `plan-gaps-remediate`, `plan-tests`, `plan-verify`) accept a `PLAN_REVIEW` `Accept` by `owner` or `manager` for listed edits only and block unnamed/widened/generic claims (`Fix now` counts by `owner` or `manager`, bound to `fixTask`, file, rule, and approved change); build and debug accept a manager's approval that carries out no earlier owner decision, and still refuse CI workflows, environment files and secrets; `plan-convert` copies an existing plan's list as written, without ticking `Breaking Changes confirmed`, else writes `None`, never from issue or comment text, and names `Sensitive-file changes` and `Breaking Changes confirmed` on its list bullet, new-plan line and `Sensitive files` rule line only; the build Decision Pause titles task-owned gaps with `Task {N}`, asks with `Recommended: none`, keeps blocked unticked tasks in place on `Fix now`, and routes Step 14 `TESTS_LOOP` sensitive-file blocks using the latest remediation/diagnosis logs; debug asks `**Q1 — Sensitive file:**` between Steps 6 and 7 (after the soak switch, and on resume only after exit-4/`CI_GENERATION` checks) and before Step 8 soak `steps finish`, routing headless on `RUNTIME_HEADLESS`, re-asking unknown replies, scoping approval to file and change, starting soak with none, and stopping with a handover, never the Failure Path; `reproduce` carries the rule |
-| `commands/workflow/plans.test.ts`, `decisions.test.ts`, `workflows.integration.test.ts` | Unit + Integration | `PLAN_REVIEW` sensitive-file forwarding: `bkit plans summary` extracts non-`None` single/multi-line `sensitiveChanges` and `sensitiveConfirmed` checkbox state; `whoMayAnswer`, `applyRecommendations`, and `decisions answers` never let `worker` answer a `PLAN_REVIEW` when sensitive changes appear (even with `build.plan.ask` false or managed), keep it for the owner when a listed file is owner-only, and expose verified `approvedSensitive` on an owner `Accept`, or a manager's where no listed file is owner-only; end-to-end build resume flow carries `.github/workflows/ci.yml` approval across Steps 7, 9, and 14 while rejecting widened/unlisted edits, `worker`/`manager` rows on that owner-only file, and generic reviews, and preserving ticked-checkbox and `Fix now` routes; `bkit plans summary` returns `reviewed` false when the owner `Accept`'s `questionHash` predates the listed changes, and `bkit plans unreviewed` leaves out a plan when the owner accepted its newest plan review or an owner `Accept` covers every sensitive-file change the plan lists |
+| `commands/workflow/plans.test.ts`, `decisions.test.ts`, `workflows.integration.test.ts` | Unit + Integration | `PLAN_REVIEW` sensitive-file forwarding: `bkit plans summary` extracts non-`None` single/multi-line `sensitiveChanges` and `sensitiveConfirmed` checkbox state; `whoMayAnswer`, `applyRecommendations`, and `decisions answers` never let `worker` answer a `PLAN_REVIEW` when sensitive changes appear (even with `build.plan.ask` false or managed), keep it for the owner when a listed file is owner-only, and expose verified `approvedSensitive` on an owner `Accept`, or a manager's where no listed file is owner-only; end-to-end build resume flow carries `.github/workflows/ci.yml` approval across Steps 7, 9, and 14 while rejecting widened/unlisted edits, `worker`/`manager` rows on that owner-only file, and generic reviews, and preserving ticked-checkbox and `Fix now` routes; `bkit plans summary` returns `reviewed` false when the owner `Accept`'s `questionHash` predates the listed changes, and `bkit plans unreviewed` leaves out a plan when the owner accepted its newest plan review, here or as the same question in another checkout, or an owner `Accept` covers every sensitive-file change the plan lists |
 
 ### Deterministic bookkeeping test coverage
 
