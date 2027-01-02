diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index c65ef6605..3da14100d 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -81,7 +81,7 @@ network.enabled = true
 ```
 
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
-- bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
+- bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps `":workspace"` in `default_permissions`, as it keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it. While `permissions` is one inline table, bkit adds no profile and leaves `default_permissions` as it is.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - `bkit uninstall --codex` removes the whole `bkit` profile, your own lines in it included, unless a remaining line of the file still selects or extends it. When any profile stays, uninstall changes bkit's `default_permissions = "bkit"` to `":workspace"`, because Codex refuses a file that defines a profile and selects none.
 - In one config file, Codex uses `default_permissions` and ignores `sandbox_mode` and `[sandbox_workspace_write]`. Between files, the project's `.codex/config.toml` wins over `~/.codex/config.toml`, with one exception: a project file whose only sandbox setting is a `[sandbox_workspace_write]` table does not override a `default_permissions` in the home file. With `sandbox_mode`, it does.
diff --git a/.bkit/core/engine/install/codex-config.test.ts b/.bkit/core/engine/install/codex-config.test.ts
index a04dfbcae..8580f8efa 100644
--- a/.bkit/core/engine/install/codex-config.test.ts
+++ b/.bkit/core/engine/install/codex-config.test.ts
@@ -823,13 +823,31 @@ describe("codex config merge", () => {
         `extends = "${base}"`,
       );
 
-    // The merge replaced ":workspace" with "bkit", so the strip puts it back in place.
+    // The project's own ":workspace" stays through the merge and the strip.
     const independent = own(":workspace", ":workspace");
     const merged = mergeCodexConfigToml(independent);
-    expect(entries(merged)[at("default_permissions")]).toBe("bkit");
+    expect(entries(merged)[at("default_permissions")]).toBe(":workspace");
     expect(stripCodexConfigToml(merged)).toBe(independent);
     expect(stripCodexConfigToml(independent)).toBe(independent);
 
+    // Without a selector the merge selects "bkit", and the strip writes ":workspace" for the
+    // profile that stays. A further merge leaves that line alone.
+    const unselected = text("[permissions.mine]", 'extends = ":workspace"');
+    const selecting = mergeCodexConfigToml(unselected);
+    expect(entries(selecting)[at("default_permissions")]).toBe("bkit");
+    const left = String(stripCodexConfigToml(selecting));
+    expect(left).toContain('default_permissions = ":workspace"\n');
+    expect(entries(left)).toEqual({
+      [at("default_permissions")]: ":workspace",
+      ...entries(unselected),
+    });
+    const again = mergeCodexConfigToml(left);
+    expect(again).toContain('default_permissions = ":workspace"\n');
+    expect(entries(again)).toEqual({ ...MANAGED, ...entries(left) });
+    expect(mergeCodexConfigToml(again)).toBe(again);
+    expect(drifts(again)).toBe(false);
+    expect(stripCodexConfigToml(again)).toBe(left);
+
     // A profile that extends bkit keeps the whole bkit profile, and the file needs a selector too.
     const extending = own(":workspace", "bkit");
     const stripped = String(stripCodexConfigToml(mergeCodexConfigToml(extending)));
@@ -837,11 +855,14 @@ describe("codex config merge", () => {
     expect(entries(stripped)).toEqual({ ...profile, ...entries(extending) });
     expect(stripCodexConfigToml(stripped)).toBe(stripped);
 
-    // Control: no other profile is left, so no selector line is either.
-    const alone = text('default_permissions = ":workspace"', "", GITHUB_SERVER);
-    expect(entriesHeld(stripCodexConfigToml(mergeCodexConfigToml(alone)))).toEqual(
+    // Control: no other profile is left, so no selector line of bkit's is either.
+    const bare = text(GITHUB_SERVER);
+    expect(entriesHeld(stripCodexConfigToml(mergeCodexConfigToml(bare)))).toEqual(
       entries(GITHUB_SERVER),
     );
+    // The project's own line stays, also with no other profile left.
+    const alone = text('default_permissions = ":workspace"', "", GITHUB_SERVER);
+    expect(stripCodexConfigToml(mergeCodexConfigToml(alone))).toBe(alone);
 
     // Control: the project selects its own profile, so nothing of it changes.
     const selected = own("mine", ":workspace");
@@ -904,4 +925,60 @@ describe("codex config merge", () => {
     const multiline = text('instructions = """', 'sandbox_mode = "read-only"', '"""');
     expect(mergeCodexConfigToml(multiline)).toContain('default_permissions = "bkit"');
   });
+
+  it("selects no bkit profile while the project writes permissions as an inline table", () => {
+    const inline = 'permissions = { mine = { extends = ":workspace" } }';
+    // The selector and the whole bkit profile: the file has no place to define it.
+    const absent = [at("default_permissions"), ...Object.keys(MANAGED).filter(inProfile)];
+    const consumers = [
+      text('default_permissions = ":workspace"', inline),
+      // A selector the merge would otherwise replace.
+      text('default_permissions = ":danger-full-access"', inline),
+      // No selector: none is added.
+      text(inline),
+      text(inline, "", GITHUB_SERVER),
+    ];
+
+    for (const consumer of consumers) {
+      const merged = mergeCodexConfigToml(consumer);
+
+      // approval_policy and the four codex_app approvals still arrive.
+      expect(entries(merged), consumer).toEqual({ ...without(...absent), ...entries(consumer) });
+      expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+      expect(drifts(merged), consumer).toBe(false);
+    }
+
+    // Control: an inline table named permissions inside another table changes nothing.
+    const nested = text("[profiles.ci]", inline);
+    const merged = mergeCodexConfigToml(nested);
+
+    expect(entries(merged)).toEqual({ ...MANAGED, ...entries(nested) });
+    expect(mergeCodexConfigToml(merged)).toBe(merged);
+    expect(drifts(merged)).toBe(false);
+  });
+
+  it("keeps a project's own :workspace selection through merge and strip", () => {
+    const own = ["[permissions.mine]", 'extends = ":workspace"', "network.enabled = false"];
+
+    for (const line of [
+      'default_permissions = ":workspace"',
+      "default_permissions = ':workspace'",
+    ]) {
+      for (const consumer of [text(line), text(line, "", GITHUB_SERVER), text(line, "", ...own)]) {
+        const merged = mergeCodexConfigToml(consumer);
+
+        expect(merged, consumer).toContain(`${line}\n`);
+        // The bkit profile is still added; it applies only when the project selects it.
+        expect(entries(merged), consumer).toEqual({ ...MANAGED, ...entries(consumer) });
+        expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
+        expect(drifts(merged), consumer).toBe(false);
+        expect(stripCodexConfigToml(merged), consumer).toBe(consumer);
+        expect(stripCodexConfigToml(consumer), consumer).toBe(consumer);
+      }
+    }
+
+    // Control: a file without a selector still gets "bkit".
+    const unselected = mergeCodexConfigToml(text(GITHUB_SERVER));
+    expect(entries(unselected)[at("default_permissions")]).toBe("bkit");
+  });
 });
diff --git a/.bkit/core/engine/install/codex-config.ts b/.bkit/core/engine/install/codex-config.ts
index cf7dbb84c..cb92d2b20 100644
--- a/.bkit/core/engine/install/codex-config.ts
+++ b/.bkit/core/engine/install/codex-config.ts
@@ -44,7 +44,10 @@ const READ_ONLY = ["read", "deny", "none"];
 const OLDER_SANDBOX = ["sandbox_mode", "sandbox_workspace_write"];
 
 const MANAGED: readonly ManagedEntry[] = [
-  { ...entry([], ["default_permissions"], '"bkit"', [":read-only"]), keepsOwnName: true },
+  {
+    ...entry([], ["default_permissions"], '"bkit"', [":read-only", ":workspace"]),
+    keepsOwnName: true,
+  },
   entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
   { ...entry(PROFILE, ["extends"], '":workspace"', [":read-only"]), keepsOwnName: true },
   entry(PROFILE, ["network", "enabled"], "true", ["false"]),
@@ -243,6 +246,9 @@ function applyEntry(lines: string[], managed: ManagedEntry): void {
   const doc = parseDocument(lines);
   if (doc.open) return;
   const full = [...managed.table, ...managed.key];
+  // An inline `permissions` table cannot take the `bkit` profile, so bkit must not select it.
+  const inline = doc.assignments.some((a) => samePath(a.path, ["permissions"]));
+  if (inline && full[0] === "default_permissions") return;
   const found = doc.assignments.find((a) => samePath(a.path, full));
   if (found) {
     const value = plainValue(found.value);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 4656a232f..faa761a35 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -324,3 +324,4 @@
 {"schema":3,"ts":1798613746473,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":35,"lastConfirmed":1798613746473}
 {"schema":3,"ts":1798614091528,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":36,"lastConfirmed":1798614091528}
 {"schema":3,"ts":1798683673721,"kind":"friction","key":"steps-finish/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tasks with exit 11: `.bkit/core/engine/commands/workflow/summary.test.ts` \"workflows summary keeps the guard FAIL after the build is started again\", `.bkit/core/engine/commands/workflow/summary.test.ts` \"an earlier manager answer whose reason alone names a guard file does not fail the next summary\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"a1f46ce64406ad9c1bcfcf958e21efd1f721dac5"},"recurrenceCount":3,"lastConfirmed":1798683673721}
+{"schema":3,"ts":1798758942346,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/install/modules/core.integration.test.ts` \"replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3d658a60e1da66a89812d5e0899e1f45a95a805f"},"recurrenceCount":3,"lastConfirmed":1798758942346}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 188704f20..573dbe172 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -81,7 +81,7 @@ network.enabled = true
 ```
 
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
-- bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
+- bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps `":workspace"` in `default_permissions`, as it keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it. While `permissions` is one inline table, bkit adds no profile and leaves `default_permissions` as it is.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
 - `bkit uninstall --codex` removes the whole `bkit` profile, your own lines in it included, unless a remaining line of the file still selects or extends it. When any profile stays, uninstall changes bkit's `default_permissions = "bkit"` to `":workspace"`, because Codex refuses a file that defines a profile and selects none.
 - In one config file, Codex uses `default_permissions` and ignores `sandbox_mode` and `[sandbox_workspace_write]`. Between files, the project's `.codex/config.toml` wins over `~/.codex/config.toml`, with one exception: a project file whose only sandbox setting is a `[sandbox_workspace_write]` table does not override a `default_permissions` in the home file. With `sandbox_mode`, it does.
diff --git a/.bkit/version b/.bkit/version
index c6500bb03..85bf7dab5 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "8b72c696a4cac3a534383724650dceda41975d6f12740c6d991f3ccae7cdde16",
+    ".bkit/providers.md": "e8c40d52a6644e43f028dacb3f064a023aada14c746a63b73700de334b60390a",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "bfa0a77ee3910a3b1f8b07057713ee6f686b3711273c18f2595721a77dab7ff1",
diff --git a/dist/install/codex-config.js b/dist/install/codex-config.js
index 1bf59970c..60756f2a0 100644
--- a/dist/install/codex-config.js
+++ b/dist/install/codex-config.js
@@ -16,7 +16,10 @@ const READ_ONLY = ["read", "deny", "none"];
 /** Codex's older sandbox settings, which a selected permission profile would switch off. */
 const OLDER_SANDBOX = ["sandbox_mode", "sandbox_workspace_write"];
 const MANAGED = [
-    { ...entry([], ["default_permissions"], '"bkit"', [":read-only"]), keepsOwnName: true },
+    {
+        ...entry([], ["default_permissions"], '"bkit"', [":read-only", ":workspace"]),
+        keepsOwnName: true,
+    },
     entry([], ["approval_policy"], '"on-request"', ["untrusted"]),
     { ...entry(PROFILE, ["extends"], '":workspace"', [":read-only"]), keepsOwnName: true },
     entry(PROFILE, ["network", "enabled"], "true", ["false"]),
@@ -161,6 +164,10 @@ function applyEntry(lines, managed) {
     if (doc.open)
         return;
     const full = [...managed.table, ...managed.key];
+    // An inline `permissions` table cannot take the `bkit` profile, so bkit must not select it.
+    const inline = doc.assignments.some((a) => samePath(a.path, ["permissions"]));
+    if (inline && full[0] === "default_permissions")
+        return;
     const found = doc.assignments.find((a) => samePath(a.path, full));
     if (found) {
         const value = plainValue(found.value);
