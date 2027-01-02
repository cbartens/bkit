diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 1550ed618..917af6b25 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -83,6 +83,7 @@ network.enabled = true
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
 - bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
+- `bkit uninstall --codex` removes the whole `bkit` profile, your own lines in it included, unless a remaining line of the file still selects or extends it.
 - In one config file, Codex uses `default_permissions` and ignores `sandbox_mode` and `[sandbox_workspace_write]`. Between files, the project's `.codex/config.toml` wins over `~/.codex/config.toml`, with one exception: a project file whose only sandbox setting is a `[sandbox_workspace_write]` table does not override a `default_permissions` in the home file. With `sandbox_mode`, it does.
 - While the project file uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile with `default_permissions`, bkit adds no `bkit` profile. For the profile, remove those settings and run `bkit upgrade`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
diff --git a/.bkit/core/engine/commands/install/uninstall.ts b/.bkit/core/engine/commands/install/uninstall.ts
index 1aeb0e5c6..741191ba6 100644
--- a/.bkit/core/engine/commands/install/uninstall.ts
+++ b/.bkit/core/engine/commands/install/uninstall.ts
@@ -484,10 +484,10 @@ export function buildDecisionTable(
         decision: stripped === null ? "delete" : stripped === content ? "preserve" : "strip-block",
         reason:
           stripped === null
-            ? "codex config — holds only bkit entries"
+            ? "codex config — nothing left after removing bkit's entries and profile"
             : stripped === content
               ? "codex config — no bkit entry to strip"
-              : "codex config — strip bkit entries, preserve consumer lines",
+              : "codex config — strip bkit's entries and profile, preserve other consumer lines",
         format: entry.format,
       });
       continue;
diff --git a/.bkit/core/engine/install/codex-config.test.ts b/.bkit/core/engine/install/codex-config.test.ts
index 99a92eb7b..7d6f588b0 100644
--- a/.bkit/core/engine/install/codex-config.test.ts
+++ b/.bkit/core/engine/install/codex-config.test.ts
@@ -47,12 +47,19 @@ const MANAGED: Record<string, string> = {
 const without = (...keys: string[]): Record<string, string> =>
   Object.fromEntries(Object.entries(MANAGED).filter(([key]) => !keys.includes(key)));
 
-/** The entries of `toml` that do not hold bkit's value, which is all the strip may leave. */
+/** The entries of `toml` that do not hold bkit's value. */
 const notBkits = (toml: string): Record<string, string> =>
   Object.fromEntries(
     Object.entries(entries(toml)).filter(([key, value]) => MANAGED[key] !== value),
   );
 
+/** Whether an entry key lies inside the `bkit` profile. */
+const inProfile = (key: string): boolean => key.startsWith('["permissions","bkit",');
+
+/** The entries of `found` outside the `bkit` profile. */
+const outsideProfileOf = (found: Record<string, string>): Record<string, string> =>
+  Object.fromEntries(Object.entries(found).filter(([key]) => !inProfile(key)));
+
 /** Whether a project holding `toml` drifts: the merge, run without writing, would change it. */
 function drifts(toml: string): boolean {
   const project = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-codex-drift-"));
@@ -292,7 +299,8 @@ describe("codex config merge", () => {
     const packageCache = text("[permissions.bkit.filesystem]", '"~/.npm" = "write"');
     const added = mergeCodexConfigToml(packageCache);
     expect(entries(added)).toEqual({ ...MANAGED, [npm]: "write" });
-    expect(entries(String(stripCodexConfigToml(added)))).toEqual({ [npm]: "write" });
+    // Nothing selects the profile after the strip, so the consumer's own key in it leaves too.
+    expect(stripCodexConfigToml(added)).toBeNull();
 
     const stricter = text(
       "[permissions.bkit.filesystem]",
@@ -302,10 +310,7 @@ describe("codex config merge", () => {
     const merged = mergeCodexConfigToml(stricter);
     expect(entries(merged)).toEqual({ ...MANAGED, [CACHE_GRANT]: "read", [npm]: "write" });
     expect(mergeCodexConfigToml(merged)).toBe(merged);
-    expect(entries(String(stripCodexConfigToml(merged)))).toEqual({
-      [CACHE_GRANT]: "read",
-      [npm]: "write",
-    });
+    expect(stripCodexConfigToml(merged)).toBeNull();
   });
 
   it("merges beside root dotted keys and existing tables without defining a table twice", () => {
@@ -405,7 +410,9 @@ describe("codex config merge", () => {
     for (const { consumer, key, value } of cases) {
       const merged = mergeCodexConfigToml(consumer);
       expect(entries(merged)[key]).toBe(value);
-      expect(entries(String(stripCodexConfigToml(merged)))).toEqual(entries(consumer));
+      expect(entriesHeld(stripCodexConfigToml(merged))).toEqual(
+        outsideProfileOf(entries(consumer)),
+      );
     }
 
     // A built-in name looser than bkit's is still replaced.
@@ -574,8 +581,11 @@ describe("codex config merge", () => {
       expect(entries(merged), consumer).toEqual({ ...outsideProfile, ...entries(consumer) });
       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
       expect(drifts(merged), consumer).toBe(false);
-      // Uninstall removes every entry with bkit's value, the consumer's own included.
-      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
+      // Uninstall removes every entry with bkit's value, the consumer's own included, and
+      // the whole profile that nothing selects any more.
+      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
+        outsideProfileOf(notBkits(consumer)),
+      );
     }
   });
 
@@ -613,7 +623,9 @@ describe("codex config merge", () => {
       expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
       expect(drifts(merged), consumer).toBe(false);
-      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(notBkits(consumer));
+      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
+        outsideProfileOf(notBkits(consumer)),
+      );
     }
   });
 
@@ -643,7 +655,9 @@ describe("codex config merge", () => {
       // The tightening is in the file, beside every entry bkit wrote.
       expect(entries(tightened)).toEqual({ ...MANAGED, ...left });
 
-      expect(entries(String(stripCodexConfigToml(tightened))), tightened).toEqual(left);
+      expect(entriesHeld(stripCodexConfigToml(tightened)), tightened).toEqual(
+        outsideProfileOf(left),
+      );
     }
   });
 
@@ -670,10 +684,127 @@ describe("codex config merge", () => {
       expect(entries(merged), consumer).toEqual({ ...without(...covered), ...entries(consumer) });
       expect(mergeCodexConfigToml(merged), consumer).toBe(merged);
       expect(drifts(merged), consumer).toBe(false);
-      expect(entries(String(stripCodexConfigToml(merged))), consumer).toEqual(entries(consumer));
+      expect(entriesHeld(stripCodexConfigToml(merged)), consumer).toEqual(
+        outsideProfileOf(entries(consumer)),
+      );
     }
   });
 
+  it("removes the whole bkit profile unless a remaining line names it", () => {
+    const project = text('model = "x"', "", GITHUB_SERVER);
+    const merged = mergeCodexConfigToml(project);
+    const filesystem = "[permissions.bkit.filesystem]\n";
+    const npm = '"~/.npm" = "write"';
+    const edits = [
+      merged.replace(filesystem, `${filesystem}${npm}\n`),
+      merged.replace('".git" = "write"', '".git" = "read"'),
+      merged.replace("network.enabled = true", "network.enabled = false"),
+    ];
+
+    for (const edited of edits) {
+      expect(edited).not.toBe(merged);
+
+      const stripped = stripCodexConfigToml(edited);
+
+      expect(stripped, edited).not.toContain("[permissions.bkit.filesystem]");
+      expect(stripped, edited).toBe(project);
+    }
+
+    // The project's own lines in the profile leave in every form, empty headers included.
+    const outside = text("[permissions.bkitten]", 'extends = ":workspace"');
+    const ownProfiles = [
+      text(
+        'model = "x"',
+        "",
+        "[permissions.bkit]",
+        "",
+        "[permissions.bkit.network.domains]",
+        '"example.com" = "allow"',
+        "",
+        outside.trimEnd(),
+      ),
+      text('model = "x"', 'permissions.bkit.description = "mine"', "", outside.trimEnd()),
+      text('model = "x"', "", "[permissions.bkit.filesystem]", "", outside.trimEnd()),
+    ];
+    for (const consumer of ownProfiles) {
+      expect(stripCodexConfigToml(consumer), consumer).toBe(
+        text('model = "x"', "", outside.trimEnd()),
+      );
+    }
+    expect(stripCodexConfigToml(text("[permissions.bkit]"))).toBeNull();
+    expect(stripCodexConfigToml(text("[permissions.bkit.filesystem]", npm))).toBeNull();
+
+    // A file with neither the profile nor bkit's values stays byte-identical.
+    const untouched = `\n# mine\nmodel = "x"\n\n\n${outside}\n`;
+    expect(stripCodexConfigToml(untouched)).toBe(untouched);
+
+    // Control: a remaining line extends bkit, so the profile stays whole.
+    const referrer = text(
+      'default_permissions = "mine"',
+      "",
+      "[permissions.mine]",
+      'extends = "bkit"',
+    );
+    const selected = mergeCodexConfigToml(referrer)
+      .replace(filesystem, `${filesystem}${npm}\n`)
+      .replace('".git" = "write"', '".git" = "read"')
+      .replace("network.enabled = true", "network.enabled = false");
+    const profile = Object.fromEntries(
+      Object.entries(entries(selected)).filter(([key]) => inProfile(key)),
+    );
+    expect(profile[at("permissions", "bkit", "filesystem", "~/.npm")]).toBe("write");
+    expect(entriesHeld(stripCodexConfigToml(selected))).toEqual({
+      ...profile,
+      ...entries(referrer),
+    });
+  });
+
+  it("removes the comment lines inside the bkit profile and keeps the ones outside it", () => {
+    const project = text('model = "x"', "", GITHUB_SERVER);
+    const merged = mergeCodexConfigToml(project);
+    const filesystem = "[permissions.bkit.filesystem]\n";
+    const commented = merged.replace(
+      filesystem,
+      `${filesystem}# our package cache\n"~/.npm" = "write"\n`,
+    );
+    expect(commented).not.toBe(merged);
+    expect(stripCodexConfigToml(commented)).toBe(project);
+    expect(stripCodexConfigToml(mergeCodexConfigToml(null))).toBeNull();
+    expect(
+      stripCodexConfigToml(mergeCodexConfigToml(null).replace(filesystem, `${filesystem}# c\n`)),
+    ).toBeNull();
+
+    // A comment between two profile headers is inside the profile; one above the next
+    // header outside it stays.
+    const consumer = text(
+      'model = "x"',
+      "",
+      "# above the profile",
+      "[permissions.bkit]",
+      'description = "mine"',
+      "# between the profile tables",
+      "",
+      "[permissions.bkit.filesystem]",
+      "# above an entry",
+      '"~/.npm" = "write"',
+      "",
+      "# above the next table",
+      "[permissions.bkitten]",
+      'extends = ":workspace"',
+    );
+    expect(stripCodexConfigToml(consumer)).toBe(
+      text(
+        'model = "x"',
+        "",
+        "# above the profile",
+        "",
+        "# above the next table",
+        "[permissions.bkitten]",
+        'extends = ":workspace"',
+      ),
+    );
+  });
+
   it("adds no bkit profile while a project uses Codex's older sandbox settings", () => {
     const profile = [
       at("default_permissions"),
diff --git a/.bkit/core/engine/install/codex-config.ts b/.bkit/core/engine/install/codex-config.ts
index 342b22712..6e4a7e687 100644
--- a/.bkit/core/engine/install/codex-config.ts
+++ b/.bkit/core/engine/install/codex-config.ts
@@ -284,8 +284,9 @@ export function mergeCodexConfigToml(existing: string | null): string {
 }
 
 /**
- * `existing` without the managed entries that hold bkit's value, and without the table headers
- * that leaves empty. The `bkit` profile stays while a remaining line names it. Null when nothing
+ * `existing` without the managed entries that hold bkit's value, without the whole `bkit`
+ * profile (the consumer's own entries and comments in it included), and without the table headers
+ * that leaves empty. The profile stays whole while a remaining line names it. Null when nothing
  * else remains.
  */
 export function stripCodexConfigToml(existing: string): string | null {
@@ -296,17 +297,23 @@ export function stripCodexConfigToml(existing: string): string | null {
   const lines = existing.split(/\r?\n/);
   const doc = parseDocument(lines);
   if (doc.open) return existing;
-  let owned = doc.assignments.filter((a) =>
+  const managed = doc.assignments.filter((a) =>
     MANAGED.some(
       (m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value),
     ),
   );
-  const ownedLines = new Set(owned.map((a) => a.start));
+  const managedLines = new Set(managed.map((a) => a.start));
   const named = scanTomlStatements(lines).statements.some(
-    (s) => !ownedLines.has(s.start) && NAMES_PROFILE.test(s.text),
+    (s) => !managedLines.has(s.start) && NAMES_PROFILE.test(s.text),
   );
-  if (named) owned = owned.filter((a) => !startsWith(a.path, PROFILE));
-  if (owned.length === 0) return existing;
+  const inProfile = (p: readonly string[]): boolean => startsWith(p, PROFILE);
+  const owned = named
+    ? managed.filter((a) => !inProfile(a.path))
+    : doc.assignments.filter((a) => inProfile(a.path) || managed.includes(a));
+  const profileHeaders = new Set(
+    named ? [] : doc.headers.filter((h) => h.path !== null && inProfile(h.path)),
+  );
+  if (owned.length === 0 && profileHeaders.size === 0) return existing;
 
   const drop = new Set<number>();
   for (const { start, end } of owned) {
@@ -315,7 +322,18 @@ export function stripCodexConfigToml(existing: string): string | null {
   for (const [index, header] of doc.headers.entries()) {
     const next = doc.headers[index + 1]?.start ?? lines.length;
     const body = doc.assignments.filter((a) => a.start > header.start && a.start < next);
-    if (body.length === 0 || !body.every((a) => owned.includes(a))) continue;
+    const emptied = body.length > 0 && body.every((a) => owned.includes(a));
+    if (!emptied && !profileHeaders.has(header)) continue;
+    if (profileHeaders.has(header)) {
+      // A removed profile section takes its comment lines: all of them when another profile
+      // header follows, else those up to its last entry, so a comment above the next table stays.
+      const following = doc.headers[index + 1];
+      const end =
+        following && profileHeaders.has(following)
+          ? following.start - 1
+          : (body.at(-1)?.end ?? header.start);
+      for (let i = header.start; i <= end; i += 1) drop.add(i);
+    }
     drop.add(header.start);
     for (let i = header.start - 1; i >= 0 && lines[i]?.trim() === ""; i -= 1) drop.add(i);
   }
diff --git a/.bkit/core/engine/install/manifest.ts b/.bkit/core/engine/install/manifest.ts
index 18d261aac..97bc8b617 100644
--- a/.bkit/core/engine/install/manifest.ts
+++ b/.bkit/core/engine/install/manifest.ts
@@ -515,9 +515,10 @@ export const CODEX_MANIFEST: ManifestEntry[] = [
   // bkit.rules — the hard-deny table as Codex prefix rules (`buildCodexRules`), written whole
   // like `.cursor/cli.json`; Codex loads it once the project `.codex/` layer is trusted.
   { path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true },
-  // config.toml — co-owned: bkit merges and strips only its own entries (install/codex-config.ts),
-  // so uninstall and the stale-marker scan treat it apart from the whole-file rows. It writes no
-  // provider block: `openai` is a RESERVED built-in provider id in Codex.
+  // config.toml — co-owned: bkit merges its own entries, and strips them and the `bkit` profile
+  // (install/codex-config.ts), so uninstall and the stale-marker scan treat it apart from the
+  // whole-file rows. It writes no provider block: `openai` is a RESERVED built-in provider id in
+  // Codex.
   { path: ".codex/config.toml", format: "byte-equal-text", module: "codex", generated: true },
   // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
   // session as `additionalContext` on the first tool call (Codex has no session-start
diff --git a/.bkit/providers.md b/.bkit/providers.md
index ae84c1c7d..aca21259b 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -83,6 +83,7 @@ network.enabled = true
 - The same file carries an `approval_mode = "approve"` entry for each of the `codex_app` tools `create_thread`, `send_message_to_thread`, `attach_worktree` and `set_thread_archived`, under `[plugins."codex-app-tools@openai-bundled".mcp_servers.codex_app.tools]`.
 - bkit merges only its own entries. It keeps your other keys and tables and any stricter value you set on one of its keys, and it adds no entry that a stricter setting of yours covers. It also keeps a profile name of your own in `default_permissions` or `extends`, and then the `bkit` profile applies only when you select it.
 - Add the pnpm store (`pnpm store path`), other package caches, and your `XDG_CACHE_HOME` folder when you set one, as `"write"` keys under `[permissions.bkit.filesystem]`. bkit keeps them.
+- `bkit uninstall --codex` removes the whole `bkit` profile, your own lines in it included, unless a remaining line of the file still selects or extends it.
 - In one config file, Codex uses `default_permissions` and ignores `sandbox_mode` and `[sandbox_workspace_write]`. Between files, the project's `.codex/config.toml` wins over `~/.codex/config.toml`, with one exception: a project file whose only sandbox setting is a `[sandbox_workspace_write]` table does not override a `default_permissions` in the home file. With `sandbox_mode`, it does.
 - While the project file uses `sandbox_mode` or `[sandbox_workspace_write]` and selects no profile with `default_permissions`, bkit adds no `bkit` profile. For the profile, remove those settings and run `bkit upgrade`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones. Leave the home selector unset or `":workspace"`.
diff --git a/.bkit/version b/.bkit/version
index b5bffd6bc..e2fa35245 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
     ".bkit/jsonl.md": "67ef003e8a3e525b3a4183c2f2e0bc8484c3bbdf2e1310dba2e4bdda2b7206fd",
-    ".bkit/providers.md": "43b651964beb66a7e106b113113116b1a316bc19551949ba358386bf80306a30",
+    ".bkit/providers.md": "54a5aa46c3c946438109bef3b4e962e3ebdb5652ebacaa0aab1d854e319b43b7",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
     ".bkit/workflows.md": "bfa0a77ee3910a3b1f8b07057713ee6f686b3711273c18f2595721a77dab7ff1",
diff --git a/DETAILS.md b/DETAILS.md
index 4fcfedaf8..78be64974 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -352,7 +352,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>3115 symbols · 69 files"]
-    n_bkit_core_engine_install["install<br/>589 symbols · 23 files"]
+    n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
diff --git a/dist/commands/install/uninstall.js b/dist/commands/install/uninstall.js
index 5d0ab7436..c9ffff55f 100644
--- a/dist/commands/install/uninstall.js
+++ b/dist/commands/install/uninstall.js
@@ -342,10 +342,10 @@ export function buildDecisionTable(modules, ctx) {
                 file: entry.path,
                 decision: stripped === null ? "delete" : stripped === content ? "preserve" : "strip-block",
                 reason: stripped === null
-                    ? "codex config — holds only bkit entries"
+                    ? "codex config — nothing left after removing bkit's entries and profile"
                     : stripped === content
                         ? "codex config — no bkit entry to strip"
-                        : "codex config — strip bkit entries, preserve consumer lines",
+                        : "codex config — strip bkit's entries and profile, preserve other consumer lines",
                 format: entry.format,
             });
             continue;
diff --git a/dist/install/codex-config.js b/dist/install/codex-config.js
index df6254733..8b431d22d 100644
--- a/dist/install/codex-config.js
+++ b/dist/install/codex-config.js
@@ -202,8 +202,9 @@ export function mergeCodexConfigToml(existing) {
     return `${lines.join(eol)}${eol}`;
 }
 /**
- * `existing` without the managed entries that hold bkit's value, and without the table headers
- * that leaves empty. The `bkit` profile stays while a remaining line names it. Null when nothing
+ * `existing` without the managed entries that hold bkit's value, without the whole `bkit`
+ * profile (the consumer's own entries and comments in it included), and without the table headers
+ * that leaves empty. The profile stays whole while a remaining line names it. Null when nothing
  * else remains.
  */
 export function stripCodexConfigToml(existing) {
@@ -215,12 +216,15 @@ export function stripCodexConfigToml(existing) {
     const doc = parseDocument(lines);
     if (doc.open)
         return existing;
-    let owned = doc.assignments.filter((a) => MANAGED.some((m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value)));
-    const ownedLines = new Set(owned.map((a) => a.start));
-    const named = scanTomlStatements(lines).statements.some((s) => !ownedLines.has(s.start) && NAMES_PROFILE.test(s.text));
-    if (named)
-        owned = owned.filter((a) => !startsWith(a.path, PROFILE));
-    if (owned.length === 0)
+    const managed = doc.assignments.filter((a) => MANAGED.some((m) => samePath(a.path, [...m.table, ...m.key]) && isManagedValue(a.value, m.value)));
+    const managedLines = new Set(managed.map((a) => a.start));
+    const named = scanTomlStatements(lines).statements.some((s) => !managedLines.has(s.start) && NAMES_PROFILE.test(s.text));
+    const inProfile = (p) => startsWith(p, PROFILE);
+    const owned = named
+        ? managed.filter((a) => !inProfile(a.path))
+        : doc.assignments.filter((a) => inProfile(a.path) || managed.includes(a));
+    const profileHeaders = new Set(named ? [] : doc.headers.filter((h) => h.path !== null && inProfile(h.path)));
+    if (owned.length === 0 && profileHeaders.size === 0)
         return existing;
     const drop = new Set();
     for (const { start, end } of owned) {
@@ -230,8 +234,19 @@ export function stripCodexConfigToml(existing) {
     for (const [index, header] of doc.headers.entries()) {
         const next = doc.headers[index + 1]?.start ?? lines.length;
         const body = doc.assignments.filter((a) => a.start > header.start && a.start < next);
-        if (body.length === 0 || !body.every((a) => owned.includes(a)))
+        const emptied = body.length > 0 && body.every((a) => owned.includes(a));
+        if (!emptied && !profileHeaders.has(header))
             continue;
+        if (profileHeaders.has(header)) {
+            // A removed profile section takes its comment lines: all of them when another profile
+            // header follows, else those up to its last entry, so a comment above the next table stays.
+            const following = doc.headers[index + 1];
+            const end = following && profileHeaders.has(following)
+                ? following.start - 1
+                : (body.at(-1)?.end ?? header.start);
+            for (let i = header.start; i <= end; i += 1)
+                drop.add(i);
+        }
         drop.add(header.start);
         for (let i = header.start - 1; i >= 0 && lines[i]?.trim() === ""; i -= 1)
             drop.add(i);
diff --git a/dist/install/manifest.js b/dist/install/manifest.js
index 6be56ed41..03d6a6284 100644
--- a/dist/install/manifest.js
+++ b/dist/install/manifest.js
@@ -447,9 +447,10 @@ export const CODEX_MANIFEST = [
     // bkit.rules — the hard-deny table as Codex prefix rules (`buildCodexRules`), written whole
     // like `.cursor/cli.json`; Codex loads it once the project `.codex/` layer is trusted.
     { path: ".codex/rules/bkit.rules", format: "byte-equal-text", module: "codex", generated: true },
-    // config.toml — co-owned: bkit merges and strips only its own entries (install/codex-config.ts),
-    // so uninstall and the stale-marker scan treat it apart from the whole-file rows. It writes no
-    // provider block: `openai` is a RESERVED built-in provider id in Codex.
+    // config.toml — co-owned: bkit merges its own entries, and strips them and the `bkit` profile
+    // (install/codex-config.ts), so uninstall and the stale-marker scan treat it apart from the
+    // whole-file rows. It writes no provider block: `openai` is a RESERVED built-in provider id in
+    // Codex.
     { path: ".codex/config.toml", format: "byte-equal-text", module: "codex", generated: true },
     // bkit-rules.cjs — Tier-2 markered-text. Delivers the rules-read advisory once per
     // session as `additionalContext` on the first tool call (Codex has no session-start
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0898a9d52..060604ea9 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>384 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>3115 symbols · 69 files"]
-    n_bkit_core_engine_install["install<br/>589 symbols · 23 files"]
+    n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>307 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
@@ -339,7 +339,7 @@ flowchart LR
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
-      n_bkit_core_engine_install_codex_config["codex-config<br/>39 symbols · 1 files"]
+      n_bkit_core_engine_install_codex_config["codex-config<br/>40 symbols · 1 files"]
       n_bkit_core_engine_install_managed_block["managed-block<br/>24 symbols · 1 files"]
       subgraph gn_bkit_core_engine_install_modules[".bkit/core/engine/install/modules"]
         n_bkit_core_engine_install_modules_antigravity["antigravity<br/>7 symbols · 1 files"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index ed31b20e3..6e144b713 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -641,3 +641,5 @@
 {"schema":3,"ts":1798648567119,"firstTs":1798626994892,"updates":2,"kind":"failure","key":"cloud-env-toolchain-stub-sigpipe-flake","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1376",".bkit/core/engine/install/cloud-env.test.ts",".bkit/shared/.claude/bkit-cloud.md","18810f47e"],"category":"flaky","severity":"LOW","summary":"The toolchain install folder tests sometimes end with exit 141 on a busy machine, because their sha256sum stub does not read its input","description":"The whole-build gate, attempt 6, of 1376-manager-answers failed on one test: cloud-env.test.ts, 'gives agent shells the pinned Node when the image puts its own before the system folder', expected 141 to be 0. It passed three times when run alone.","rootCause":"The script under test pipes echo into 'sha256sum -c -' with pipefail set. The test's stub for sha256sum exits without reading. When the stub ends before echo writes, echo gets SIGPIPE and the script ends with 141. The same pipe alone broke 0 of 3000 times on an idle machine and 1147 of 24000 times with 16 loops at once.","status":"CLOSED","remediation":"Fixed by 18810f47e: the sha256sum stub in cloud-env.test.ts reads its input before it exits. The last test step of #1376 passed with it."}
 {"schema":3,"ts":1798654532834,"firstTs":1798654532834,"updates":1,"kind":"failure","key":"workflows-waiting-writes-into-the-log-it-reads","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["engine-journal-misattributes-calls-to-stale-run","#1375"],"status":"OPEN","type":"issue","category":"observability","severity":"LOW","summary":"`bkit workflows waiting` appends an engine-call row to the status.jsonl of the run it reads","description":"The command only reports whether a run waits, but the engine journal files the call under the run named by --fid. On 30 December 2026 one read over 14 runs changed 14 logs in five checkouts and made clean worktrees dirty, finished runs included. Resume and locks skip such rows. A checkout that has to fast-forward, or a commit of the whole tree, is affected.","source":".bkit/core/engine/ledgers/journal.ts","suggestedFix":"Write no engine-call row for a verb that only reads, or none into the log of a run that this call does not belong to."}
 {"schema":3,"ts":1798695799444,"firstTs":1798695799444,"updates":1,"kind":"failure","key":"awake-queued-cancellation-inner-2500ms-limit-times-out-under-load","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["scripts/ci/bkit-test-awake.test.mjs"],"status":"OPEN","category":"testing","summary":"The test \"queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow\" timed out once in a full gate run on a busy machine","description":"Its inner test \"direct cancellation waits for SIGHUP cleanup\" has a fixed limit of 2500 ms and took 2523 ms while the 1-minute load was near 30 on 10 cores, which refused a push of dev on 2026-12-31. The same file passed on its own a few minutes later with no code change.","severity":"LOW"}
+{"schema":3,"ts":1798733543631,"firstTs":1798629873205,"updates":2,"kind":"failure","key":"codex-config-uninstall-leaves-permissions-without-selector","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/install/codex-config.ts",".bkit/core/.bkit/providers.md","1282-smooth-run-settings","codex-default-permissions-wins-over-sandbox-mode-in-one-file"],"category":"runtime","severity":"MEDIUM","status":"CLOSED","summary":"`bkit uninstall --codex` can leave a `[permissions.*]` table with no `default_permissions`, a file that Codex does not load","description":"The strip removes bkit's `default_permissions = \"bkit\"` and keeps the consumer's own keys below `[permissions.bkit]`. `providers.md` tells consumers to add package-cache keys there. Repro on strings with dist/install/codex-config.js: merge an empty file, add `\"~/.npm\" = \"write\"` under `[permissions.bkit.filesystem]`, strip. Result: only `[permissions.bkit.filesystem]` and `\"~/.npm\" = \"write\"`. The knowledge row `codex-default-permissions-wins-over-sandbox-mode-in-one-file` records that Codex 0.179.0 does not load a file with `[permissions]` tables but neither `default_permissions` nor `sandbox_mode`, so the consumer's `[mcp_servers.*]` tables in that file would be lost too. Fixed: the strip removes the whole bkit profile unless a remaining line selects or extends it (codex-config.test.ts, removes the whole bkit profile unless a remaining line names it)."}
+{"schema":3,"ts":1798736624849,"firstTs":1798736624849,"updates":1,"kind":"failure","key":"codex-uninstall-own-permissions-profile-left-without-selector","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/install/codex-config.ts","1282-smooth-run-settings","codex-default-permissions-wins-over-sandbox-mode-in-one-file"],"category":"runtime","severity":"MEDIUM","status":"OPEN","summary":"`bkit uninstall --codex` can leave a consumer's own `[permissions.<name>]` profile with no `default_permissions`, a file that Codex does not load","description":"A file with `default_permissions = \":workspace\"` and its own `[permissions.mine]` loses its selector: the merge replaces the value with `\"bkit\"` and the strip removes it, so `[permissions.mine]` stays with nothing selecting a profile. By the knowledge row `codex-default-permissions-wins-over-sandbox-mode-in-one-file`, Codex 0.179.0 does not load such a file. Reproduced on strings, not in Codex. The owner's Q71 B decision covers only the `bkit` profile's own lines."}
