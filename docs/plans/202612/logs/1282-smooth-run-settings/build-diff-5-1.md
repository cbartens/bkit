diff --git a/.bkit/core/engine/install/codex-config.test.ts b/.bkit/core/engine/install/codex-config.test.ts
index 63680cf99..13a993e40 100644
--- a/.bkit/core/engine/install/codex-config.test.ts
+++ b/.bkit/core/engine/install/codex-config.test.ts
@@ -47,6 +47,12 @@ const MANAGED: Record<string, string> = {
 const without = (...keys: string[]): Record<string, string> =>
   Object.fromEntries(Object.entries(MANAGED).filter(([key]) => !keys.includes(key)));
 
+/** The entries of `toml` that do not hold bkit's value, which is all the strip may leave. */
+const notBkits = (toml: string): Record<string, string> =>
+  Object.fromEntries(
+    Object.entries(entries(toml)).filter(([key, value]) => MANAGED[key] !== value),
+  );
+
 /** Whether a project holding `toml` drifts: the merge, run without writing, would change it. */
 function drifts(toml: string): boolean {
   const project = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-drift-"));
@@ -490,16 +496,12 @@ describe("codex config merge", () => {
       expect(drifts(merged), consumer).toBe(false);
     }
 
-    // The consumer's own approval of one of the four is not bkit's, so uninstall keeps it.
-    const ownTool = text(
-      serverHeader,
-      'default_tools_approval_mode = "prompt"',
-      "",
-      PLUGIN_HEADER,
-      'create_thread.approval_mode = "approve"',
-    );
+    // The consumer's own line that equals bkit's approval leaves on uninstall too, which only
+    // makes the config stricter.
+    const serverMode = text(serverHeader, 'default_tools_approval_mode = "prompt"');
+    const ownTool = text(serverMode, PLUGIN_HEADER, 'create_thread.approval_mode = "approve"');
     const stripped = stripCodexConfigToml(mergeCodexConfigToml(ownTool));
-    expect(entries(String(stripped))).toEqual(entries(ownTool));
+    expect(entries(String(stripped))).toEqual(entries(serverMode));
 
     // A server-wide "approve" is not stricter.
     const approving = text(serverHeader, 'default_tools_approval_mode = "approve"');
@@ -572,8 +574,8 @@ describe("codex config merge", () => {
       expect(entries(merged), consumer).toEqual({ ...outsideProfile, ...entries(consumer) });
       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
       expect(drifts(merged), consumer).toBe(false);
-      // Uninstall keeps what bkit could not have written there.
-      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
+      // Uninstall removes every entry with bkit's value, the consumer's own included.
+      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
     }
   });
 
@@ -596,7 +598,7 @@ describe("codex config merge", () => {
       },
       // A name that only starts the same way is not a folder above the path.
       { consumer: filesystem('"~/.ca" = "deny"'), covered: [] },
-      // The consumer's own grant below the closed folder is not bkit's.
+      // The consumer's own grant below the closed folder stays through the merge.
       {
         consumer: filesystem('"~/.cache" = "deny"', '"~/.cache/bkit" = "write"'),
         covered: [],
@@ -605,6 +607,63 @@ describe("codex config merge", () => {
       { consumer: workspace('".git" = "read"'), covered: [hooks] },
     ];
 
+    for (const { consumer, covered } of cases) {
+      const merged = mergeCodexConfigToml(consumer);
+
+      expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
+      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+      expect(drifts(merged), consumer).toBe(false);
+      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
+    }
+  });
+
+  it("strips every entry that holds bkit's value after the consumer tightened a setting", () => {
+    const merged = mergeCodexConfigToml(null);
+    const serverMode = text(
+      `[plugins."${PLUGIN}".mcp_servers.codex_app]`,
+      'default_tools_approval_mode = "prompt"',
+    );
+    const filesystem = "[permissions.bkit.filesystem]\n";
+    const cases = [
+      {
+        tightened: `${merged}\n${serverMode}`,
+        left: entries(serverMode),
+      },
+      {
+        tightened: merged.replace(filesystem, `${filesystem}"~/.cache" = "deny"\n`),
+        left: { [at("permissions", "bkit", "filesystem", "~/.cache")]: "deny" },
+      },
+      {
+        tightened: merged.replace('extends = ":workspace"', 'extends = ":read-only"'),
+        left: { [at("permissions", "bkit", "extends")]: ":read-only" },
+      },
+    ];
+
+    for (const { tightened, left } of cases) {
+      // The tightening is in the file, beside every entry bkit wrote.
+      expect(entries(tightened)).toEqual({ ...MANAGED, ...left });
+
+      expect(entries(String(stripCodexConfigToml(tightened))), tightened).toEqual(left);
+    }
+  });
+
+  it("adds no write grant below a folder closed in an inline table or by an unknown value", () => {
+    const filesystem = (...lines: string[]): string =>
+      text("[permissions.bkit.filesystem]", ...lines);
+    const cases = [
+      { consumer: filesystem('"~/.cache" = { "." = "deny" }'), covered: [CACHE_GRANT] },
+      { consumer: filesystem('"~" = { "." = "deny" }'), covered: [CACHE_GRANT, DIRENV_GRANT] },
+      // Any value other than "write" counts, known to bkit or not.
+      { consumer: filesystem('"~/.cache" = "some-later-mode"'), covered: [CACHE_GRANT] },
+      { consumer: filesystem('"~" = "some-later-mode"'), covered: [CACHE_GRANT, DIRENV_GRANT] },
+      // "write" on the nearest key still lets bkit add its entry.
+      { consumer: filesystem('"~/.cache" = "write"'), covered: [] },
+      {
+        consumer: filesystem('"~" = { "." = "deny" }', '"~/.cache" = "write"'),
+        covered: [DIRENV_GRANT],
+      },
+    ];
+
     for (const { consumer, covered } of cases) {
       const merged = mergeCodexConfigToml(consumer);
 
diff --git a/.bkit/core/engine/install/codex-config.ts b/.bkit/core/engine/install/codex-config.ts
index 0e13b6f5a..f91b6a7de 100644
--- a/.bkit/core/engine/install/codex-config.ts
+++ b/.bkit/core/engine/install/codex-config.ts
@@ -118,27 +118,24 @@ export function tomlPaths(toml: string): string[][] {
 const folders = (keys: readonly string[]): string[] =>
   keys.flatMap((k) => k.split("/")).filter((s) => !["", ".", ":root"].includes(s));
 
-/**
- * Whether a stricter consumer setting covers the entry at `full`. The merge adds no covered
- * entry, and the strip removes none, because the merge could not have added it.
- */
+/** Whether a stricter consumer setting covers the absent entry at `full`, so the merge skips it. */
 function isCovered(doc: CodexDocument, full: readonly string[]): boolean {
-  const others = doc.assignments.filter((a) => !samePath(a.path, full));
   const valueAt = (key: readonly string[]): string | undefined =>
-    others.find((a) => samePath(a.path, key))?.value;
+    doc.assignments.find((a) => samePath(a.path, key))?.value;
 
   if (startsWith(full, CODEX_APP_TOOLS)) {
     const mode = valueAt([...CODEX_APP_SERVER, "default_tools_approval_mode"]);
     return mode !== undefined && plainValue(mode) !== "approve";
   }
-  if (!startsWith(full, PROFILE) || samePath(full, EXTENDS)) return false;
+  if (!startsWith(full, PROFILE)) return false;
   const base = parseTomlStringLiteral(valueAt(EXTENDS) ?? "")?.value;
   if (base === ":read-only" || base?.startsWith(":") === false) return true;
   if (!startsWith(full, FILESYSTEM)) return false;
 
-  // The nearest consumer key above the path decides; workspace paths have their own keys.
+  // The nearest consumer key above the path opens it only with "write"; workspace paths have
+  // their own keys.
   const target = folders(full.slice(FILESYSTEM.length));
-  const above = others
+  const above = doc.assignments
     .filter((a) => startsWith(a.path, FILESYSTEM))
     .map((a) => ({ folder: folders(a.path.slice(FILESYSTEM.length)), value: plainValue(a.value) }))
     .filter(
@@ -147,7 +144,7 @@ function isCovered(doc: CodexDocument, full: readonly string[]): boolean {
         (target[0] !== ":workspace_roots" || folder[0] === ":workspace_roots"),
     );
   const nearest = Math.max(...above.map((a) => a.folder.length));
-  return above.some((a) => a.folder.length === nearest && READ_ONLY.includes(a.value));
+  return above.some((a) => a.folder.length === nearest && a.value !== "write");
 }
 
 /** A value as compared with the managed ones: a string's content, else the text itself. */
@@ -275,9 +272,9 @@ export function mergeCodexConfigToml(existing: string | null): string {
 }
 
 /**
- * `existing` without the entries the merge can add that still hold bkit's value, and without the
- * table headers that leaves empty. The `bkit` profile stays while a remaining line names it.
- * Null when nothing else remains.
+ * `existing` without the managed entries that hold bkit's value, and without the table headers
+ * that leaves empty. The `bkit` profile stays while a remaining line names it. Null when nothing
+ * else remains.
  */
 export function stripCodexConfigToml(existing: string): string | null {
   if (existing.startsWith(BOM)) {
@@ -287,11 +284,10 @@ export function stripCodexConfigToml(existing: string): string | null {
   const lines = existing.split(/\r?\n/);
   const doc = parseDocument(lines);
   if (doc.open) return existing;
-  let owned = doc.assignments.filter(
-    (a) =>
-      MANAGED.some(
-        (m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value),
-      ) && !isCovered(doc, a.path),
+  let owned = doc.assignments.filter((a) =>
+    MANAGED.some(
+      (m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value),
+    ),
   );
   const ownedLines = new Set(owned.map((a) => a.start));
   const named = scanTomlStatements(lines).statements.some(
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f0d177993..5a38255bd 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -16,3 +16,4 @@
 {"schema":3,"ts":1798616620942,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":15,"lastConfirmed":1798616620942}
 {"schema":3,"ts":1798617894229,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":16,"lastConfirmed":1798617894229}
 {"schema":3,"ts":1798618267628,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"b227b3b9d5e561180ef67af79c93cfde4daebe9c"},"recurrenceCount":2,"lastConfirmed":1798618267628}
+{"schema":3,"ts":1798620553078,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1282#issuecomment-8206507540"],"recurrenceCount":17,"lastConfirmed":1798620553078}
diff --git a/dist/install/codex-config.js b/dist/install/codex-config.js
index e551f6de3..2d226a4ff 100644
--- a/dist/install/codex-config.js
+++ b/dist/install/codex-config.js
@@ -59,33 +59,30 @@ export function tomlPaths(toml) {
 }
 /** The folders filesystem keys name: `"."` adds none to its table's, `":root"` and `"/"` are the top. */
 const folders = (keys) => keys.flatMap((k) => k.split("/")).filter((s) => !["", ".", ":root"].includes(s));
-/**
- * Whether a stricter consumer setting covers the entry at `full`. The merge adds no covered
- * entry, and the strip removes none, because the merge could not have added it.
- */
+/** Whether a stricter consumer setting covers the absent entry at `full`, so the merge skips it. */
 function isCovered(doc, full) {
-    const others = doc.assignments.filter((a) => !samePath(a.path, full));
-    const valueAt = (key) => others.find((a) => samePath(a.path, key))?.value;
+    const valueAt = (key) => doc.assignments.find((a) => samePath(a.path, key))?.value;
     if (startsWith(full, CODEX_APP_TOOLS)) {
         const mode = valueAt([...CODEX_APP_SERVER, "default_tools_approval_mode"]);
         return mode !== undefined && plainValue(mode) !== "approve";
     }
-    if (!startsWith(full, PROFILE) || samePath(full, EXTENDS))
+    if (!startsWith(full, PROFILE))
         return false;
     const base = parseTomlStringLiteral(valueAt(EXTENDS) ?? "")?.value;
     if (base === ":read-only" || base?.startsWith(":") === false)
         return true;
     if (!startsWith(full, FILESYSTEM))
         return false;
-    // The nearest consumer key above the path decides; workspace paths have their own keys.
+    // The nearest consumer key above the path opens it only with "write"; workspace paths have
+    // their own keys.
     const target = folders(full.slice(FILESYSTEM.length));
-    const above = others
+    const above = doc.assignments
         .filter((a) => startsWith(a.path, FILESYSTEM))
         .map((a) => ({ folder: folders(a.path.slice(FILESYSTEM.length)), value: plainValue(a.value) }))
         .filter(({ folder }) => startsWith(target, folder) &&
         (target[0] !== ":workspace_roots" || folder[0] === ":workspace_roots"));
     const nearest = Math.max(...above.map((a) => a.folder.length));
-    return above.some((a) => a.folder.length === nearest && READ_ONLY.includes(a.value));
+    return above.some((a) => a.folder.length === nearest && a.value !== "write");
 }
 /** A value as compared with the managed ones: a string's content, else the text itself. */
 function plainValue(value) {
@@ -194,9 +191,9 @@ export function mergeCodexConfigToml(existing) {
     return `${lines.join(eol)}${eol}`;
 }
 /**
- * `existing` without the entries the merge can add that still hold bkit's value, and without the
- * table headers that leaves empty. The `bkit` profile stays while a remaining line names it.
- * Null when nothing else remains.
+ * `existing` without the managed entries that hold bkit's value, and without the table headers
+ * that leaves empty. The `bkit` profile stays while a remaining line names it. Null when nothing
+ * else remains.
  */
 export function stripCodexConfigToml(existing) {
     if (existing.startsWith(BOM)) {
@@ -207,7 +204,7 @@ export function stripCodexConfigToml(existing) {
     const doc = parseDocument(lines);
     if (doc.open)
         return existing;
-    let owned = doc.assignments.filter((a) => MANAGED.some((m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value)) && !isCovered(doc, a.path));
+    let owned = doc.assignments.filter((a) => MANAGED.some((m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value)));
     const ownedLines = new Set(owned.map((a) => a.start));
     const named = scanTomlStatements(lines).statements.some((s) => !ownedLines.has(s.start) && NAMES_PROFILE.test(s.text));
     if (named)
