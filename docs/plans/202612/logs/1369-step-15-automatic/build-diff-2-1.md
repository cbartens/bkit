diff --git a/.bkit/core/engine/commands/workflow/test-proof.integration.test.ts b/.bkit/core/engine/commands/workflow/test-proof.integration.test.ts
index 0f16986df..b37992c2f 100644
--- a/.bkit/core/engine/commands/workflow/test-proof.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/test-proof.integration.test.ts
@@ -8,6 +8,7 @@ import { afterEach, describe, expect, it } from "vitest";
 import { localLimit } from "../../../../../vitest.timeout-budget";
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { PACKAGE_RUNNER } from "../../shared/package-manager";
+import { blockHash } from "./test-identity";
 
 const CLI = path.resolve(import.meta.dirname, "../../cli.ts");
 const TSX = requireTsx();
@@ -74,9 +75,13 @@ function setupReplayRepo() {
   git("config", "user.email", "test@example.com");
   git("config", "commit.gpgsign", "false");
 
+  const fid = "1369-replay";
+  const month = "202612";
+  const logDir = path.join(root, "docs", "plans", month, "logs", fid);
   fs.mkdirSync(path.join(root, "src"), { recursive: true });
   fs.mkdirSync(path.join(root, "tests"), { recursive: true });
   fs.mkdirSync(path.join(root, "logs"), { recursive: true });
+  fs.mkdirSync(logDir, { recursive: true });
   fs.writeFileSync(
     path.join(root, "package.json"),
     JSON.stringify({
@@ -86,23 +91,22 @@ function setupReplayRepo() {
     }),
   );
   fs.writeFileSync(path.join(root, "src/impl.txt"), "buggy");
-  fs.writeFileSync(
-    path.join(root, "tests/feature.test.ts"),
-    [
-      'it("catches bug", () => {',
-      '  expect("buggy").toBe("buggy");',
-      "});",
-      'it("history only", () => {',
-      '  expect("ok").toBe("ok");',
-      "});",
-    ].join("\n"),
-  );
+  const preFixTest = [
+    'it("catches bug", () => {',
+    '  expect("buggy").toBe("buggy");',
+    "});",
+    'it("history only", () => {',
+    '  expect("ok").toBe("ok");',
+    "});",
+  ].join("\n");
+  fs.writeFileSync(path.join(root, "tests/feature.test.ts"), preFixTest);
   git("add", ".");
   git("commit", "-qm", "pre-fix base");
   const preFixSha = git("rev-parse", "HEAD");
   const oldBlob = git("hash-object", "-w", "tests/feature.test.ts");
+  const oldHistoryBlock = blockHash(preFixTest, "history only");
 
-  // Fix implementation and rewrite the test after Step 7.
+  // Fix implementation and rewrite both tests after Step 7 so both start unproven.
   fs.writeFileSync(path.join(root, "src/impl.txt"), "fixed");
   fs.writeFileSync(
     path.join(root, "tests/feature.test.ts"),
@@ -111,7 +115,7 @@ function setupReplayRepo() {
       '  expect("fixed").toBe("fixed");',
       "});",
       'it("history only", () => {',
-      '  expect("ok").toBe("ok");',
+      '  expect("ok-updated").toBe("ok-updated");',
       "});",
     ].join("\n"),
   );
@@ -144,7 +148,7 @@ function setupReplayRepo() {
     ].join("\n"),
   );
 
-  const statusPath = path.join(root, "logs", "status.jsonl");
+  const statusPath = path.join(logDir, "status.jsonl");
   const redRow = {
     type: "step-done",
     workflow: "build",
@@ -166,7 +170,7 @@ function setupReplayRepo() {
         testName: "history only",
         state: "red",
         blob: oldBlob,
-        block: null,
+        block: oldHistoryBlock,
         failureMessage: "original red failure",
       },
     ],
@@ -200,7 +204,7 @@ function setupReplayRepo() {
     PATH: `${bin}:${String(process.env.PATH)}`,
     BKIT_RUNTIME: "LOCAL",
   };
-  return { root, planPath, statusPath, preFixSha, redRow, env };
+  return { root, planPath, statusPath, preFixSha, redRow, env, fid, month };
 }
 
 describe("bkit tests replay integration", () => {
@@ -248,7 +252,7 @@ describe("bkit tests replay integration", () => {
   it(
     "clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven",
     () => {
-      const { root, planPath, statusPath, redRow, env } = setupReplayRepo();
+      const { root, planPath, statusPath, redRow, env, fid, month } = setupReplayRepo();
       const packetPath = path.join(root, "logs", "build-unproven-evidence-1.md");
       const verdictPath = path.join(root, "logs", "build-test-proof-1.md");
 
@@ -338,9 +342,14 @@ describe("bkit tests replay integration", () => {
       expect(persistedRed).toEqual(redRow);
 
       // Zero pending decisions for /bkit-ship.
-      const pending = runCli(["decisions", "pending", `--file=${statusPath}`, "--json"], root, env);
+      const pending = runCli(
+        ["decisions", "pending", `--fid=${fid}`, `--month=${month}`, "--json"],
+        root,
+        env,
+      );
       expect(pending.code).toBe(0);
-      expect(pending.json?.pending).toEqual([]);
+      expect(pending.json?.items).toEqual([]);
+      expect(pending.json?.count).toBe(0);
     },
     localLimit(25_000),
   );
diff --git a/.bkit/core/engine/commands/workflow/tests.test.ts b/.bkit/core/engine/commands/workflow/tests.test.ts
index f6a32e1c7..268384bde 100644
--- a/.bkit/core/engine/commands/workflow/tests.test.ts
+++ b/.bkit/core/engine/commands/workflow/tests.test.ts
@@ -7628,7 +7628,19 @@ describe("Step 7 red-failure capture and red-replayed folding", () => {
     );
     fs.writeFileSync(
       path.join(cwd, STATUS),
-      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 })}\n`,
+      [
+        { type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z", run: 1 },
+        {
+          type: "step-done",
+          workflow: "build",
+          step: "build-plan-tests",
+          status: "DONE",
+          at: "2026-12-01T00:00:10Z",
+          group: 1,
+        },
+      ]
+        .map((row) => JSON.stringify(row))
+        .join("\n") + "\n",
     );
 
     const longMsg = `sk-secret1234567890 ${"m".repeat(700)}`;
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 2af8c9fa9..a5ceb7f70 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -452,3 +452,4 @@
 {"schema":3,"ts":1798346729565,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798346729565}
 {"schema":3,"ts":1798349089247,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798349089247}
 {"schema":3,"ts":1798349791228,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798349791228}
+{"schema":3,"ts":1798350867262,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798350867262}
