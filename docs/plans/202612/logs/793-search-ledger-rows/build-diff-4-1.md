diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index 89cd0f618..14aeb6b93 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -1136,6 +1136,29 @@ describe("bkit context ledger-scan (#427 T3)", () => {
     expect(json).toMatchObject({ named: 3 });
   });
 
+  it("ledger-scan --plan lists a row that names a changed file only in its source field", async () => {
+    const { out, json } = await planScan([
+      deferral("source-line", 1, { severity: "LOW", source: `${CHANGED}:402` }),
+      deferral("source-heading", 2, {
+        severity: "HIGH",
+        source: "src/engine/new-search.ts#Search rows",
+      }),
+      deferral("names-folder-above", 100, { references: [".bkit/core/workflows/"] }),
+      deferral("source-read-file", 101, { source: "docs/security.md:12" }),
+    ]);
+    const at = (key: string) => {
+      const found = linesWith(out, key);
+      expect(found, `${key} is listed once`).toHaveLength(1);
+      return out.indexOf(found[0]!);
+    };
+    // Named as the exact file, so both come before the newer row that names only a folder.
+    expect(Math.max(at("source-line"), at("source-heading"))).toBeLessThan(
+      at("names-folder-above"),
+    );
+    expect(out).not.toContain("source-read-file");
+    expect(json).toMatchObject({ named: 3 });
+  });
+
   it("ledger-scan --plan reads an issue link with text after the number", async () => {
     const url = "https://github.com/o/r/issues";
     const out = await trackerScan({ default: "github" }, FID, [
diff --git a/.bkit/core/engine/commands/workflow/ledgers.ts b/.bkit/core/engine/commands/workflow/ledgers.ts
index 113f4d6e7..a33cbe4b4 100644
--- a/.bkit/core/engine/commands/workflow/ledgers.ts
+++ b/.bkit/core/engine/commands/workflow/ledgers.ts
@@ -2960,7 +2960,8 @@ const OPEN_STATUSES: ReadonlySet<string> = new Set(["OPEN", "TRIAGED", "ACTIVE"]
 
 /**
  * The open rows that name the feature or its issue in `key` or `references`, or name in
- * `references` or `remediation` one of `files` or a folder above one. A reference also names
+ * `references`, `remediation` or `source` one of `files` or a folder above one. `source` is one
+ * path, read without its `:line` or `#…` suffix. A reference also names
  * the issue as `ISSUE-N` or by its URL in the tracker configured at `cwd`. Issue rows come
  * first, then exact files, then folders from nearest to farthest, newest first within each.
  */
@@ -2980,7 +2981,11 @@ export function rowsNamingPlan(
     const refs = [typeof row["key"] === "string" ? row["key"] : "", ...rowRefs(row)];
     if (refs.some((r) => r !== "" && namesFeature(r.toLowerCase(), feature, issue))) return 0;
     if (rowRefs(row).some(namesIssue)) return 0;
-    const named = namedPaths(row, (t) => t.replace(/#.*$/, "")).map((p) => p.replace(/\/+$/, ""));
+    const cut = (t: string) => t.replace(/#.*$/, "");
+    const source = typeof row["source"] === "string" ? pathToken(cut(row["source"])) : null;
+    const named = [...namedPaths(row, cut), ...(source === null ? [] : [source])].map((p) =>
+      p.replace(/\/+$/, ""),
+    );
     return Math.min(
       ...changed.flatMap((f) =>
         named
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index d0764a45f..a6aa45a10 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -30,3 +30,5 @@
 {"schema":3,"ts":1798610126200,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":28,"lastConfirmed":1798610126200}
 {"schema":3,"ts":1798610481935,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":29,"lastConfirmed":1798610481935}
 {"schema":3,"ts":1798610502744,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":48,"lastConfirmed":1798610502744}
+{"schema":3,"ts":1798611643022,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":30,"lastConfirmed":1798611643022}
+{"schema":3,"ts":1798612334073,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":31,"lastConfirmed":1798612334073}
diff --git a/dist/commands/workflow/ledgers.js b/dist/commands/workflow/ledgers.js
index eca0e69ba..7868c09d9 100644
--- a/dist/commands/workflow/ledgers.js
+++ b/dist/commands/workflow/ledgers.js
@@ -2402,7 +2402,8 @@ export function featureDeferrals(rows, fid) {
 const OPEN_STATUSES = new Set(["OPEN", "TRIAGED", "ACTIVE"]);
 /**
  * The open rows that name the feature or its issue in `key` or `references`, or name in
- * `references` or `remediation` one of `files` or a folder above one. A reference also names
+ * `references`, `remediation` or `source` one of `files` or a folder above one. `source` is one
+ * path, read without its `:line` or `#…` suffix. A reference also names
  * the issue as `ISSUE-N` or by its URL in the tracker configured at `cwd`. Issue rows come
  * first, then exact files, then folders from nearest to farthest, newest first within each.
  */
@@ -2420,7 +2421,9 @@ export function rowsNamingPlan(rows, { fid, files, cwd }) {
             return 0;
         if (rowRefs(row).some(namesIssue))
             return 0;
-        const named = namedPaths(row, (t) => t.replace(/#.*$/, "")).map((p) => p.replace(/\/+$/, ""));
+        const cut = (t) => t.replace(/#.*$/, "");
+        const source = typeof row["source"] === "string" ? pathToken(cut(row["source"])) : null;
+        const named = [...namedPaths(row, cut), ...(source === null ? [] : [source])].map((p) => p.replace(/\/+$/, ""));
         return Math.min(...changed.flatMap((f) => named
             .filter((p) => within(f, p))
             .map((p) => 1 + Math.max(0, f.split("/").length - p.split("/").length))));
