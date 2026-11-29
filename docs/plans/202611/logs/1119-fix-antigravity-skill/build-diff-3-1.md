diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index ed787e37b..45affd4e7 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -177,7 +177,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
    Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
    ```bash
-   "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
+   cd "{WORKTREE_PATH}" && "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
    "{BKIT}" runtime row --workflow=ship --file="{STATUS}" >/dev/null || exit 1
    "{BKIT}" runtime assert --workflow=ship --file="{STATUS}" >/dev/null
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index b5dfd1c40..6343f6a4f 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -1056,6 +1056,38 @@ describe("applyAntigravityToolRewrites", () => {
       expect(applyAntigravityToolRewrites(out), wf).toBe(out);
     }
   });
+
+  it("prefixes worktree cd onto bkit-ship workflows start block", () => {
+    const workflowsDir = path.join(REPO_ROOT, ".bkit/core/workflows");
+    const rawShip = fs.readFileSync(path.join(workflowsDir, "bkit-ship.md"), "utf-8");
+    const substitutedShip = substituteWorkflow(rawShip, DEFAULT_ISSUE_TRACKER).output;
+    const shipOut = applyAntigravityToolRewrites(substitutedShip);
+
+    const step1Parts = shipOut.split("## 🤖 Step 1 — Start Workflow\n");
+    expect(step1Parts).toHaveLength(2);
+    const step1 = step1Parts[1].split("\n### 🔒 Gate 1 — Start Workflow")[0];
+
+    expect(step1).toContain(
+      '   cd "{WORKTREE_PATH}" && "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"',
+    );
+    expect(shipOut).not.toMatch(/^[ \t]*"\{BKIT\}" workflows start --workflow=ship/m);
+    expect(step1).toContain(
+      [
+        '   cd "{WORKTREE_PATH}" && "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1',
+        '   "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1',
+        '   "{BKIT}" runtime row --workflow=ship --file="{STATUS}" >/dev/null || exit 1',
+        '   "{BKIT}" runtime assert --workflow=ship --file="{STATUS}" >/dev/null',
+      ].join("\n"),
+    );
+    expect(shipOut).not.toContain('cd "{WORKTREE_PATH}" && cd "{WORKTREE_PATH}" &&');
+    expect(applyAntigravityToolRewrites(shipOut)).toBe(shipOut);
+
+    const skillOut = applyAntigravitySkill(substitutedShip, "bkit-ship");
+    expect(skillOut).not.toMatch(/^[ \t]*"\{BKIT\}" workflows start --workflow=ship/m);
+    expect(skillOut).toContain(
+      '   cd "{WORKTREE_PATH}" && "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1',
+    );
+  });
 });
 
 describe("applyAntigravitySkill", () => {
diff --git a/.bkit/core/engine/render/hosts.ts b/.bkit/core/engine/render/hosts.ts
index 0c5a7920b..2c8e9b644 100644
--- a/.bkit/core/engine/render/hosts.ts
+++ b/.bkit/core/engine/render/hosts.ts
@@ -579,8 +579,8 @@ const ANTIGRAVITY_SUBAGENT_PROTOCOL =
  * - Resolves `**Subagent:** @name` and actionable retry `invoke \`@bkit-...\`` references to
  *   `<agentsDir>/<name>.md`. Does NOT rewrite body prose or gate-checklist `@agent` refs.
  * - Rewrites stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines,
- *   `bkit-debug` Step 2, and `bkit-ship`'s standalone `cd "{WORKTREE_PATH}" || exit 1` to
- *   fresh-shell `run_command` guidance.
+ *   `bkit-debug` Step 2, and `bkit-ship` Step 1 sub-step 8 to fresh-shell `run_command`
+ *   guidance.
  * - Injects `ANTIGRAVITY_SUBAGENT_PROTOCOL` into workflows that spawn subagents.
  */
 export function applyAntigravityToolRewrites(
@@ -643,6 +643,10 @@ export function applyAntigravityToolRewrites(
     /^([ \t]*)cd "\{WORKTREE_PATH\}" \|\| exit 1\r?\n[ \t]*("\{BKIT\}")/gm,
     '$1cd "{WORKTREE_PATH}" && $2',
   );
+  result = result.replace(
+    /^([ \t]*)("\{BKIT\}" workflows start --workflow=ship\b)/gm,
+    '$1cd "{WORKTREE_PATH}" && $2',
+  );
   if (hasAgentTool && !result.includes("- **Subagent spawns:**")) {
     result = result.replace(
       /^(- \*\*No improv:\*\*[^\r\n]*\r?\n)/m,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index fefb142d9..9ca8031a6 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -4,3 +4,4 @@
 {"schema":3,"ts":1795686794648,"kind":"friction","key":"build-local-instructions-reconcile-after-workflow-edit","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"Workflow generation stopped at new and obsolete local instruction entries. The scoped brief required a manager exception before reconciling those entries. Restoring the shared phrase kept its carrier list intact.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795686794649,"kind":"friction","key":"build-helper-fallback-during-active-test-run","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","description":"The 20-minute helper timer expired while the changed-file tests were running. The resumed helper reused the original test process and preserved the five completed tasks.","severity":"LOW","scope":"bkit-repo","source":"orchestrator","status":"OPEN"}
 {"schema":3,"ts":1795931718350,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":2,"lastConfirmed":1795931718350}
+{"schema":3,"ts":1795936119258,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"749698b0436ed6b408f3f53bfa025f779054b253"},"recurrenceCount":3,"lastConfirmed":1795936119258}
diff --git a/dist/render/hosts.js b/dist/render/hosts.js
index cf1dc2132..e2fe40ee9 100644
--- a/dist/render/hosts.js
+++ b/dist/render/hosts.js
@@ -517,8 +517,8 @@ const ANTIGRAVITY_SUBAGENT_PROTOCOL = '- **Subagent spawns:** Spawn every subage
  * - Resolves `**Subagent:** @name` and actionable retry `invoke \`@bkit-...\`` references to
  *   `<agentsDir>/<name>.md`. Does NOT rewrite body prose or gate-checklist `@agent` refs.
  * - Rewrites stateful `cd` instructions in `- **Worktrees:**`, subagent `Context:` lines,
- *   `bkit-debug` Step 2, and `bkit-ship`'s standalone `cd "{WORKTREE_PATH}" || exit 1` to
- *   fresh-shell `run_command` guidance.
+ *   `bkit-debug` Step 2, and `bkit-ship` Step 1 sub-step 8 to fresh-shell `run_command`
+ *   guidance.
  * - Injects `ANTIGRAVITY_SUBAGENT_PROTOCOL` into workflows that spawn subagents.
  */
 export function applyAntigravityToolRewrites(content, agentsDir = ANTIGRAVITY_AGENTS_DIR) {
@@ -539,6 +539,7 @@ export function applyAntigravityToolRewrites(content, agentsDir = ANTIGRAVITY_AG
     result = result.replace(/→ `cd "\{WORKTREE_PATH\}"` → verify with `pwd` → sub-step 2\./g, '→ prefix worktree `run_command` calls with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls) → sub-step 2.');
     result = result.replace(/^([ \t]*)(mkdir -p "\{OUTBOX\}" \|\| exit [12]\r?\n[ \t]*"\{BKIT\}" workflows start)/gm, '$1cd "{WORKTREE_PATH}" && $2');
     result = result.replace(/^([ \t]*)cd "\{WORKTREE_PATH\}" \|\| exit 1\r?\n[ \t]*("\{BKIT\}")/gm, '$1cd "{WORKTREE_PATH}" && $2');
+    result = result.replace(/^([ \t]*)("\{BKIT\}" workflows start --workflow=ship\b)/gm, '$1cd "{WORKTREE_PATH}" && $2');
     if (hasAgentTool && !result.includes("- **Subagent spawns:**")) {
         result = result.replace(/^(- \*\*No improv:\*\*[^\r\n]*\r?\n)/m, `$1${ANTIGRAVITY_SUBAGENT_PROTOCOL}`);
     }
