diff --git a/.bkit/core/engine/commands/workflow/issues.test.ts b/.bkit/core/engine/commands/workflow/issues.test.ts
index c82c1a194..acfe57d7e 100644
--- a/.bkit/core/engine/commands/workflow/issues.test.ts
+++ b/.bkit/core/engine/commands/workflow/issues.test.ts
@@ -138,6 +138,7 @@ async function checkNextProviderWrites() {
         },
       });
       const calls: Array<{
+        id?: number;
         query?: string;
         variables?: { input?: Record<string, unknown> };
         method?: string;
@@ -193,17 +194,17 @@ async function checkNextProviderWrites() {
                     {
                       type: "text",
                       text: JSON.stringify(
-                        name === "executeRead"
-                          ? {
-                              fields: { labels: current },
-                              transitions: [{ id: "review-id", to: { name: "In Review" } }],
-                            }
-                          : {},
+                        name === "getJiraIssue"
+                          ? { fields: { labels: current } }
+                          : name === "executeRead" &&
+                              request.params?.arguments?.name === "listJiraIssueTransitions"
+                            ? { transitions: [{ id: "review-id", to: { name: "In Review" } }] }
+                            : {},
                       ),
                     },
                   ],
                 };
-          return new Response(JSON.stringify({ jsonrpc: "2.0", id: calls.length, result }), {
+          return new Response(JSON.stringify({ jsonrpc: "2.0", id: request.id, result }), {
             headers: { "content-type": "application/json", "mcp-session-id": "fixture" },
           });
         }),
