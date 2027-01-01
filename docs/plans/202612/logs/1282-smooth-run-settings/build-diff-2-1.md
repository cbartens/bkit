diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index 59929bcae..326030008 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -1938,13 +1938,13 @@ describe("writeCursorCliPermissionsArtifact — .cursor/cli.json writer", () =>
       ".agents/context.md",
       "<!-- bkit:end -->\n<!-- mcp-servers:start -->\ngithub\nsentry\n<!-- mcp-servers:end -->\n",
     );
-    expect(permissions("github").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
-    expect(permissions("jira").allow.toSorted()).toEqual([
+    expect([...permissions("github").allow].sort()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
+    expect([...permissions("jira").allow].sort()).toEqual([
       "Mcp(github:*)",
       "Mcp(jira:*)",
       "Mcp(sentry:*)",
     ]);
-    expect(permissions("none").allow.toSorted()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
+    expect([...permissions("none").allow].sort()).toEqual(["Mcp(github:*)", "Mcp(sentry:*)"]);
   });
 });
 
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 0f7fce99a..6ea151e23 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -4,3 +4,5 @@
 {"schema":3,"ts":1798595985058,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"b227b3b9d5e561180ef67af79c93cfde4daebe9c"},"recurrenceCount":1}
 {"schema":3,"ts":1798599291585,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":4,"lastConfirmed":1798599291585}
 {"schema":3,"ts":1798599877846,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":5,"lastConfirmed":1798599877846}
+{"schema":3,"ts":1798608632985,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":6,"lastConfirmed":1798608632985}
+{"schema":3,"ts":1798609333586,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":7,"lastConfirmed":1798609333586}
