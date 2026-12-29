diff --git a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
index 263e60116..256100c9d 100644
--- a/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
+++ b/.bkit/core/engine/audits/repo/dogfood-templates.test.ts
@@ -1119,7 +1119,6 @@ describe("this repo adopts its own templates", () => {
       "scripts/serena/bkit-serena.context.yml",
       "scripts/serena/bkit-serena.cursor.json",
       ".agents/plugins/bkit-serena/plugin.json",
-      ".agents/plugins/bkit-serena/mcp_config.json",
     ]) {
       expect(ADOPTED[rel], rel).toEqual(identical);
       expect(fs.existsSync(path.join(repo, rel)), rel).toBe(true);
@@ -1129,6 +1128,28 @@ describe("this repo adopts its own templates", () => {
       );
     }
 
+    const workspaceConfig = ".agents/plugins/bkit-serena/mcp_config.json";
+    expect(ADOPTED[workspaceConfig]).toEqual({
+      status: "adopted",
+      edits: [
+        {
+          kind: "adapt",
+          what: "distinguish the workspace server from an existing global Serena",
+          fill: '"serena": {',
+          with: '"serena_ws": {',
+        },
+      ],
+    });
+    expect(fs.existsSync(path.join(repo, workspaceConfig))).toBe(true);
+    expect(fs.existsSync(path.join(templatesRoot, workspaceConfig))).toBe(true);
+    const templateConfig = fs.readFileSync(path.join(templatesRoot, workspaceConfig), "utf-8");
+    const adoptedConfig = fs.readFileSync(path.join(repo, workspaceConfig), "utf-8");
+    expect(Object.keys(JSON.parse(templateConfig).mcpServers)).toEqual(["serena"]);
+    expect(Object.keys(JSON.parse(adoptedConfig).mcpServers)).toEqual(["serena_ws"]);
+    expect(countOf(templateConfig, '"serena": {')).toBe(1);
+    expect(countOf(adoptedConfig, '"serena_ws": {')).toBe(1);
+    expect(adoptedConfig).toBe(templateConfig.replace('"serena": {', '"serena_ws": {'));
+
     expect(fs.existsSync(path.join(repo, "scripts/serena/bkit-serena.antigravity.json"))).toBe(
       false,
     );
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index babcb72cd..cff8dce6b 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -272,3 +272,5 @@
 {"schema":3,"ts":1797918117786,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":4,"lastConfirmed":1797918117786}
 {"schema":3,"ts":1797918205366,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":5,"lastConfirmed":1797918205366}
 {"schema":3,"ts":1797918333923,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":6,"lastConfirmed":1797918333923}
+{"schema":3,"ts":1797919290717,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":7,"lastConfirmed":1797919290717}
+{"schema":3,"ts":1797919452567,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":8,"lastConfirmed":1797919452567}
