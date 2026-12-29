diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 0847e9e29..f3441743c 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -77,9 +77,13 @@ network.enabled = true
 
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones.
-- To narrow the scope to specific repositories, put the profile in a repository's `.codex/config.toml` or omit `default_permissions` and run `codex --profile bkit` per session.
+- To opt in per repository, put the profile in that repository's `.codex/config.toml`.
+- To opt in per session, put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit`, or keep `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and run `codex -c default_permissions=bkit`.
+- Do not omit `default_permissions` in `~/.codex/config.toml` while defining `[permissions.bkit]`, because `codex-cli 0.166.0` requires `default_permissions` to load the profile.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
-- Setting `.git/hooks` read-only blocks direct hook edits but does not stop Git config directives such as `core.hooksPath`, `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external` inside `.git/config`. Rely on `bkit-guardrails.cjs` and trusted repositories rather than OS-sandbox isolation for `.git/config`.
+- Setting `.git/hooks` read-only blocks direct hook edits, but it does not stop Git config directives inside `.git/config`.
+- `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repositories, and it does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`.
+- Use `[permissions.bkit]` only on trusted repositories.
 - `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index d4fdd3b36..822d48058 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -317,4 +317,39 @@ describe("host-permissions", () => {
     expect(finding?.action).toContain(".codex/config.toml");
     expect(finding?.action).toContain("--profile");
   });
+
+  it("advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in", () => {
+    for (const content of [
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+    ]) {
+      writeUser("BKIT_CODEX_USER_CONFIG", content);
+      const findings = detectUserHostSettings();
+      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
+
+      expect(finding).toBeDefined();
+      expect(finding?.action).toMatch(
+        /~\/\.codex\/bkit\.config\.toml|-c\s+default_permissions=bkit/,
+      );
+    }
+  });
+
+  it("advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it", () => {
+    for (const content of [
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+    ]) {
+      writeUser("BKIT_CODEX_USER_CONFIG", content);
+      const findings = detectUserHostSettings();
+      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
+
+      expect(finding).toBeDefined();
+      expect(finding?.action).not.toMatch(/rely on bkit(?:-guardrails| guardrails)/i);
+      expect(finding?.action).toMatch(/trusted repo/i);
+      expect(finding?.action).toMatch(/(?:does not|do not|cannot|won't)\s+block/i);
+      expect(finding?.action).toMatch(
+        /direct\s+`?\.git\/config`?|core\.fsmonitor|core\.sshCommand|credential\.helper|diff\.external/i,
+      );
+    }
+  });
 });
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 180f2f56f..c69b3513b 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -274,13 +274,13 @@ function alignmentFindings(host: Host, file: string, text: string): PreflightFin
       push(
         "sandbox-override",
         `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`,
       );
     } else if (sandboxMode === "workspace-write") {
       push(
         "sandbox-mode",
         `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`,
       );
     }
     return out;
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index 47e2a9ef0..353a4c32c 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -719,6 +719,31 @@ describe("repo facts on a real repository", () => {
     expect(statusLocation({ ...base, cwd: worktree }).bookRoot).toBe(worktree);
     expect(statusLocation({ ...base, cwd: root }).bookRoot).toBe(root);
   });
+
+  it("statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout", () => {
+    const { root } = repoWithWorktree();
+    const host = path.join(
+      fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-host-"))),
+      "wt",
+    );
+    dirs.push(path.dirname(host));
+    sh(root, "worktree", "add", "-q", "-b", "feat/7-host", host);
+    const rel = path.join("docs", "plans", "202610", "logs", "7-host", "status.jsonl");
+    touch(path.join(host, rel));
+
+    expect(
+      statusLocation({ cwd: root, workflow: "debug", fid: "7-host", month: "202610" }),
+    ).toEqual({
+      bookRoot: host,
+      path: path.join(host, rel),
+    });
+    expect(
+      statusLocation({ cwd: root, workflow: "build", fid: "7-host", month: "202610" }),
+    ).toEqual({
+      bookRoot: host,
+      path: path.join(host, rel),
+    });
+  });
 });
 
 describe("runGit / runTool output limit", () => {
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index e0276777a..04b041836 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -1227,12 +1227,147 @@ export interface StatusLocation {
   path: string;
 }
 
+const realPath = (p: string) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));
+
+interface WorktreeStanza {
+  worktree: string;
+  branch: string | null;
+  detached: boolean;
+  prunable: boolean;
+}
+
+function parseWorktreeStanzas(list: string): WorktreeStanza[] {
+  const stanzas: WorktreeStanza[] = [];
+  let current: WorktreeStanza | null = null;
+  for (const rawLine of list.split("\n")) {
+    const line = rawLine.replace(/\r$/, "");
+    if (line === "") {
+      if (current !== null) {
+        stanzas.push(current);
+        current = null;
+      }
+      continue;
+    }
+    if (line.startsWith("worktree ")) {
+      if (current !== null) stanzas.push(current);
+      current = {
+        worktree: line.slice("worktree ".length),
+        branch: null,
+        detached: false,
+        prunable: false,
+      };
+    } else if (current !== null) {
+      if (line.startsWith("branch ")) current.branch = line.slice("branch ".length);
+      else if (line === "detached") current.detached = true;
+      else if (line === "prunable" || line.startsWith("prunable ")) current.prunable = true;
+    }
+  }
+  if (current !== null) stanzas.push(current);
+  return stanzas;
+}
+
+function linkedWorktreeGitDir(wt: string, rootCommon: string): string | null {
+  if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink()) return null;
+  const dotGit = path.join(wt, ".git");
+  if (!fs.existsSync(dotGit) || !fs.lstatSync(dotGit).isFile()) return null;
+  const match = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf-8"));
+  if (!match?.[1]) return null;
+  const pointed = path.resolve(wt, match[1].trim());
+  if (!fs.existsSync(pointed)) return null;
+  const commonReal = realPath(rootCommon);
+  const pointedReal = realPath(pointed);
+  if (pointedReal !== commonReal && !pointedReal.startsWith(`${commonReal}${path.sep}`)) {
+    return null;
+  }
+  return pointedReal;
+}
+
+function isRegisteredLinkedWorktree(wt: string, rootCommon: string): boolean {
+  if (linkedWorktreeGitDir(wt, rootCommon) === null) return false;
+  const top = git(wt, ["rev-parse", "--show-toplevel"]);
+  const gitDir = git(wt, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+  const common = git(wt, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  if (!top || !gitDir || !common) return false;
+  return (
+    realPath(top) === realPath(wt) &&
+    realPath(gitDir) !== realPath(common) &&
+    realPath(common) === realPath(rootCommon)
+  );
+}
+
+function isMainCheckout(wt: string, rootCommon: string): boolean {
+  if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink()) return false;
+  const dotGit = path.join(wt, ".git");
+  if (!fs.existsSync(dotGit) || fs.lstatSync(dotGit).isSymbolicLink()) return false;
+  return fs.lstatSync(dotGit).isDirectory() && realPath(dotGit) === realPath(rootCommon);
+}
+
+function isOwnedWorktree(wt: string, rootCommon: string, includeMain: boolean): boolean {
+  if (includeMain && isMainCheckout(wt, rootCommon)) return true;
+  return isRegisteredLinkedWorktree(wt, rootCommon);
+}
+
+/** Parse `git worktree list --porcelain` output and return the live worktree holding `branch` (attached or mid-rebase), else null. */
+export function parseWorktreeHolding(
+  list: string,
+  branch: string,
+  rootCommon?: string,
+  opts?: { includeMain?: boolean },
+): string | null {
+  const ref = `refs/heads/${branch}`;
+  const includeMain = opts?.includeMain === true;
+  for (const stanza of parseWorktreeStanzas(list)) {
+    if (stanza.prunable) continue;
+    if (stanza.branch === ref) {
+      if (rootCommon !== undefined && !isOwnedWorktree(stanza.worktree, rootCommon, includeMain)) {
+        continue;
+      }
+      return stanza.worktree;
+    }
+    if (stanza.detached) {
+      if (!fs.existsSync(stanza.worktree) || fs.lstatSync(stanza.worktree).isSymbolicLink()) {
+        continue;
+      }
+      if (rootCommon !== undefined && !isOwnedWorktree(stanza.worktree, rootCommon, includeMain)) {
+        continue;
+      }
+      const gitDir = git(stanza.worktree, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+      if (gitDir !== null) {
+        for (const dir of ["rebase-merge", "rebase-apply"]) {
+          const headName = path.join(gitDir, dir, "head-name");
+          if (fs.existsSync(headName) && fs.readFileSync(headName, "utf-8").trim() === ref) {
+            return stanza.worktree;
+          }
+        }
+      }
+    }
+  }
+  return null;
+}
+
+/**
+ * The registered linked worktree holding `branch` (excluding the main checkout
+ * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
+ */
+export function resolveFeatureWorktree(root: string, fid: string, branch = `feat/${fid}`): string {
+  const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  if (rootCommon !== null) {
+    const result = runGit(root, ["worktree", "list", "--porcelain"]);
+    if (result.ok) {
+      const holder = parseWorktreeHolding(result.stdout, branch, rootCommon);
+      if (holder !== null && realPath(holder) !== realPath(root)) return holder;
+    }
+  }
+  return path.join(root, ".worktrees", fid);
+}
+
 /**
  * Where a workflow's `status.jsonl` lives. One rule per workflow kind:
  *
- * - design / plan / build / debug: the feature worktree's copy when it exists
- *   (`.worktrees/{fid}`), else the session's own linked worktree when it holds the
- *   run's log directory, else the main checkout's.
+ * - design / plan / build / debug: the registered linked worktree holding `feat/{fid}`
+ *   when its copy exists, else `.worktrees/{fid}` when its copy exists, else the
+ *   session's own linked worktree when it holds the run's log directory, else the main
+ *   checkout's.
  * - ship: the current worktree's top — the tree ship works in (the feature
  *   worktree, or the adopted checkout), so asked from inside it.
  */
@@ -1248,10 +1383,14 @@ export function statusLocation(opts: {
     const bookRoot = sessionCheckout(opts.cwd);
     return { bookRoot, path: path.join(bookRoot, rel) };
   }
-  const worktree = path.join(root, ".worktrees", opts.fid);
+  const worktree = resolveFeatureWorktree(root, opts.fid);
   if (fs.existsSync(path.join(worktree, rel))) {
     return { bookRoot: worktree, path: path.join(worktree, rel) };
   }
+  const defaultWorktree = path.join(root, ".worktrees", opts.fid);
+  if (defaultWorktree !== worktree && fs.existsSync(path.join(defaultWorktree, rel))) {
+    return { bookRoot: defaultWorktree, path: path.join(defaultWorktree, rel) };
+  }
   if (inLinkedWorktree(opts.cwd)) {
     const own = sessionCheckout(opts.cwd);
     if (fs.existsSync(path.dirname(path.join(own, rel)))) {
diff --git a/.bkit/core/engine/commands/workflow/runtime.ts b/.bkit/core/engine/commands/workflow/runtime.ts
index 96e1ad43a..0c3cf42de 100644
--- a/.bkit/core/engine/commands/workflow/runtime.ts
+++ b/.bkit/core/engine/commands/workflow/runtime.ts
@@ -29,8 +29,9 @@ import {
   CommandError,
   EXIT,
   git,
+  parseWorktreeHolding,
   repoRoot,
-  runGit,
+  resolveFeatureWorktree,
   runTool,
   type CommandSpec,
   type FlagSpec,
@@ -175,125 +176,7 @@ export function detect(cwd: string, root: string, log: (m: string) => void): Run
   };
 }
 
-const realPath = (p: string) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));
-
-interface WorktreeStanza {
-  worktree: string;
-  branch: string | null;
-  detached: boolean;
-  prunable: boolean;
-}
-
-function parseWorktreeStanzas(list: string): WorktreeStanza[] {
-  const stanzas: WorktreeStanza[] = [];
-  let current: WorktreeStanza | null = null;
-  for (const rawLine of list.split("\n")) {
-    const line = rawLine.replace(/\r$/, "");
-    if (line === "") {
-      if (current !== null) {
-        stanzas.push(current);
-        current = null;
-      }
-      continue;
-    }
-    if (line.startsWith("worktree ")) {
-      if (current !== null) stanzas.push(current);
-      current = {
-        worktree: line.slice("worktree ".length),
-        branch: null,
-        detached: false,
-        prunable: false,
-      };
-    } else if (current !== null) {
-      if (line.startsWith("branch ")) current.branch = line.slice("branch ".length);
-      else if (line === "detached") current.detached = true;
-      else if (line === "prunable" || line.startsWith("prunable ")) current.prunable = true;
-    }
-  }
-  if (current !== null) stanzas.push(current);
-  return stanzas;
-}
-
-function linkedWorktreeGitDir(wt: string, rootCommon: string): string | null {
-  if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink()) return null;
-  const dotGit = path.join(wt, ".git");
-  if (!fs.existsSync(dotGit) || !fs.lstatSync(dotGit).isFile()) return null;
-  const match = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf-8"));
-  if (!match?.[1]) return null;
-  const pointed = path.resolve(wt, match[1].trim());
-  if (!fs.existsSync(pointed)) return null;
-  const commonReal = realPath(rootCommon);
-  const pointedReal = realPath(pointed);
-  if (pointedReal !== commonReal && !pointedReal.startsWith(`${commonReal}${path.sep}`)) {
-    return null;
-  }
-  return pointedReal;
-}
-
-function isRegisteredLinkedWorktree(wt: string, rootCommon: string): boolean {
-  if (linkedWorktreeGitDir(wt, rootCommon) === null) return false;
-  const top = git(wt, ["rev-parse", "--show-toplevel"]);
-  const gitDir = git(wt, ["rev-parse", "--path-format=absolute", "--git-dir"]);
-  const common = git(wt, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-  if (!top || !gitDir || !common) return false;
-  return (
-    realPath(top) === realPath(wt) &&
-    realPath(gitDir) !== realPath(common) &&
-    realPath(common) === realPath(rootCommon)
-  );
-}
-
-/** Parse `git worktree list --porcelain` output and return the live worktree holding `branch` (attached or mid-rebase), else null. */
-export function parseWorktreeHolding(
-  list: string,
-  branch: string,
-  rootCommon?: string,
-): string | null {
-  const ref = `refs/heads/${branch}`;
-  for (const stanza of parseWorktreeStanzas(list)) {
-    if (stanza.prunable) continue;
-    if (stanza.branch === ref) {
-      if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
-        continue;
-      }
-      return stanza.worktree;
-    }
-    if (stanza.detached) {
-      if (!fs.existsSync(stanza.worktree) || fs.lstatSync(stanza.worktree).isSymbolicLink()) {
-        continue;
-      }
-      if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
-        continue;
-      }
-      const gitDir = git(stanza.worktree, ["rev-parse", "--path-format=absolute", "--git-dir"]);
-      if (gitDir !== null) {
-        for (const dir of ["rebase-merge", "rebase-apply"]) {
-          const headName = path.join(gitDir, dir, "head-name");
-          if (fs.existsSync(headName) && fs.readFileSync(headName, "utf-8").trim() === ref) {
-            return stanza.worktree;
-          }
-        }
-      }
-    }
-  }
-  return null;
-}
-
-/**
- * The registered linked worktree holding `branch` (excluding the main checkout
- * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
- */
-export function resolveFeatureWorktree(root: string, fid: string, branch = `feat/${fid}`): string {
-  const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-  if (rootCommon !== null) {
-    const result = runGit(root, ["worktree", "list", "--porcelain"]);
-    if (result.ok) {
-      const holder = parseWorktreeHolding(result.stdout, branch, rootCommon);
-      if (holder !== null && realPath(holder) !== realPath(root)) return holder;
-    }
-  }
-  return path.join(root, ".worktrees", fid);
-}
+export { parseWorktreeHolding, resolveFeatureWorktree };
 
 /** Where the feature's work happens: a registered linked worktree, a minted worktree, or the checkout itself (adopt). */
 export const worktreePath = (root: string, fid: string, worktrees: boolean) =>
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 916c3185b..29e28d0fb 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -609,6 +609,51 @@ describe("bkit status route", () => {
     expect(r.json).toMatchObject({ debugMode: "SOAK", pushMode: "PR", debugAttempt: 2 });
   });
 
+  it("status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout", async () => {
+    const git = (cwd: string, ...args: string[]) => {
+      const res = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+        cwd,
+        encoding: "utf-8",
+      });
+      expect(res.status, res.stderr).toBe(0);
+    };
+    const root = tmp();
+    git(root, "init", "-q", "-b", "dev");
+    fs.writeFileSync(path.join(root, "README.md"), "init\n");
+    git(root, "add", "README.md");
+    git(root, "commit", "-qm", "init");
+
+    const host = path.join(tmp(), "wt");
+    git(root, "worktree", "add", "-q", "-b", "feat/7-host", host);
+    const statusPath = path.join(host, "docs", "plans", "202610", "logs", "7-host", "status.jsonl");
+    fs.mkdirSync(path.dirname(statusPath), { recursive: true });
+    fs.writeFileSync(
+      statusPath,
+      [
+        started("debug", "2026-10-01T00:00:00Z"),
+        {
+          type: "workflow-meta",
+          workflow: "debug",
+          at: "2026-10-01T00:01:00Z",
+          debugMode: "SOAK",
+          debugAttempt: 3,
+        },
+      ]
+        .map((row) => JSON.stringify(row))
+        .join("\n") + "\n",
+    );
+
+    const prompt = path.join(tmp(), "prompt.txt");
+    fs.writeFileSync(prompt, "debug 7-host\n");
+
+    const r = await run(
+      [...base, "--workflow=debug", "--fid=7-host", "--month=202610", `--prompt-file=${prompt}`],
+      root,
+    );
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({ debugAttempt: 3, debugMode: "SOAK" });
+  });
+
   it("fails a --require'd mode that is missing or invalid", async () => {
     const file = log([
       started("debug", "2026-10-01T00:00:00Z"),
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index dedb94d39..532a1e308 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -1131,6 +1131,50 @@ describe("bkit workflows fail", () => {
     expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
   });
 
+  it("failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees", async () => {
+    const cwd = repo();
+    write(cwd, "a.txt", "base\n");
+    git(cwd, "add", "a.txt");
+    git(cwd, "commit", "-qm", "base");
+
+    const parent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wf-host-")));
+    dirs.push(parent);
+    const wt = path.join(parent, FID);
+    git(cwd, "worktree", "add", "-q", "-b", `feat/${FID}`, wt);
+
+    // Commit 1 conflicts with dev; commit 2 adds status.jsonl after it.
+    write(wt, "a.txt", "ours\n");
+    git(wt, "commit", "-qam", "ours");
+    write(
+      wt,
+      `${REL}/status.jsonl`,
+      jsonl([{ type: "workflow-started", workflow: "build", at: "2026-10-02T00:00:00Z" }]),
+    );
+    git(wt, "add", "-A");
+    git(wt, "commit", "-qm", "start build status");
+
+    write(cwd, "a.txt", "theirs\n");
+    git(cwd, "commit", "-qam", "theirs");
+
+    git(wt, "rebase", "dev");
+    const wtGitDir = git(wt, "rev-parse", "--absolute-git-dir");
+    expect(rebaseInProgress(wtGitDir)).toBe(true);
+    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(false);
+
+    const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--token=t"));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json.rebaseAborted).toBe(true);
+    expect(rebaseInProgress(wtGitDir)).toBe(false);
+    expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(true);
+    expect(r.json.row).toMatchObject({ type: "workflow-failed", workflow: "build" });
+
+    const wtRows = rows(path.join(wt, REL, "status.jsonl"));
+    expect(wtRows).toContainEqual(
+      expect.objectContaining({ type: "workflow-failed", workflow: "build" }),
+    );
+    expect(fs.existsSync(path.join(cwd, REL, "status.jsonl"))).toBe(false);
+  });
+
   it("aborts a merge left in progress (ship Step 4's hand-resolution state)", async () => {
     const cwd = repo();
     git(cwd, "checkout", "-q", "-b", "other");
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 8c11fa7ab..d6006b3b4 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -325,6 +325,13 @@ function failState(ctx: RunContext, workflow: string, fid: string) {
   // The run's own tree: the feature worktree when there is one, else this checkout.
   // Never the main checkout behind a worktree, where a rebase would be a human's.
   const worktree = resolveFeatureWorktree(root, fid);
+  const tree = fs.existsSync(worktree)
+    ? worktree
+    : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
+  // Abort first: the abort resets the tree, restoring a tracked status.jsonl committed
+  // after a conflicting earlier commit and avoiding dropping a row appended before it.
+  const rebaseAborted = abortRebase(tree, ctx.log);
+
   const worktreeStatus = path.join(worktree, statusRelPath(month, fid));
   const status = file
     ? path.resolve(ctx.cwd, file)
@@ -332,13 +339,6 @@ function failState(ctx: RunContext, workflow: string, fid: string) {
       ? worktreeStatus
       : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
 
-  const tree = fs.existsSync(worktree)
-    ? worktree
-    : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
-  // Abort first: the abort resets the tree, which would drop a row appended to a
-  // tracked status.jsonl before it.
-  const rebaseAborted = abortRebase(tree, ctx.log);
-
   let row: Record<string, unknown> | null = null;
   let soak = false;
   if (fs.existsSync(status)) {
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index bf9823df5..539695f39 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -22,6 +22,7 @@ import {
   removeWorktree,
   resolveFeatureWorktree,
   worktreeDir,
+  worktreeHolding,
   worktreesCommand,
 } from "./worktrees";
 import { localLimit } from "../../../../../vitest.timeout-budget";
@@ -1886,4 +1887,88 @@ describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .
       fs.chmodSync(gitDir, 0o755);
     }
   });
+
+  it("worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}", () => {
+    const cwd = repo("dev");
+    const staleWt = hostDetachedWorktree(cwd, FID);
+    fs.rmSync(staleWt, { recursive: true, force: true });
+    fs.mkdirSync(staleWt, { recursive: true });
+    git(staleWt, "init", "-q", "-b", "dev");
+    fs.writeFileSync(path.join(staleWt, "conflict.txt"), "base\n");
+    git(staleWt, "add", "conflict.txt");
+    git(staleWt, "commit", "-qm", "base");
+    git(staleWt, "checkout", "-q", "-b", `feat/${FID}`);
+    fs.writeFileSync(path.join(staleWt, "conflict.txt"), "ours\n");
+    git(staleWt, "commit", "-qam", "ours");
+    git(staleWt, "checkout", "-q", "dev");
+    fs.writeFileSync(path.join(staleWt, "conflict.txt"), "theirs\n");
+    git(staleWt, "commit", "-qam", "theirs");
+    git(staleWt, "checkout", "-q", `feat/${FID}`);
+    git(staleWt, "rebase", "dev");
+
+    expect(worktreeHolding(cwd, `feat/${FID}`)).toBeNull();
+  });
+
+  it("setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}", async () => {
+    const cwd = repo("dev");
+    const staleWt = hostDetachedWorktree(cwd, FID);
+    fs.rmSync(staleWt, { recursive: true, force: true });
+    fs.mkdirSync(staleWt, { recursive: true });
+    git(staleWt, "init", "-q", "-b", "dev");
+    fs.writeFileSync(path.join(staleWt, "conflict.txt"), "base\n");
+    git(staleWt, "add", "conflict.txt");
+    git(staleWt, "commit", "-qm", "base");
+    git(staleWt, "checkout", "-q", "-b", `feat/${FID}`);
+    fs.writeFileSync(path.join(staleWt, "conflict.txt"), "ours\n");
+    git(staleWt, "commit", "-qam", "ours");
+    git(staleWt, "checkout", "-q", "dev");
+    fs.writeFileSync(path.join(staleWt, "conflict.txt"), "theirs\n");
+    git(staleWt, "commit", "-qam", "theirs");
+    git(staleWt, "checkout", "-q", `feat/${FID}`);
+    git(staleWt, "rebase", "dev");
+
+    const freshWt = hostDetachedWorktree(cwd, FID);
+    const r = await setup(freshWt, "build", "--worktrees");
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject({
+      mode: "adopted",
+      branch: `feat/${FID}`,
+      worktreePath: freshWt,
+    });
+    expect(git(freshWt, "branch", "--show-current")).toBe(`feat/${FID}`);
+    expect(fs.existsSync(worktreeDir(cwd, FID))).toBe(false);
+  });
+
+  it("addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in", async () => {
+    const cwd = repo("dev");
+    git(cwd, "branch", `feat/${FID}`);
+    const gitDir = path.join(cwd, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    try {
+      const r = await setup(cwd, "build", "--worktrees");
+      expect(r.code).toBe(EXIT_WORKTREE_ADD);
+      expect(r.err).toMatch(/~\/\.codex\/bkit\.config\.toml|-c\s+default_permissions=bkit/);
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+  });
+
+  it("addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it", async () => {
+    const cwd = repo("dev");
+    git(cwd, "branch", `feat/${FID}`);
+    const gitDir = path.join(cwd, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    try {
+      const r = await setup(cwd, "build", "--worktrees");
+      expect(r.code).toBe(EXIT_WORKTREE_ADD);
+      expect(r.err).not.toMatch(/rely on bkit(?:-guardrails| guardrails)/i);
+      expect(r.err).toMatch(/trusted repo/i);
+      expect(r.err).toMatch(/(?:does not|do not|cannot|won't)\s+block/i);
+      expect(r.err).toMatch(
+        /direct\s+`?\.git\/config`?|core\.fsmonitor|core\.sshCommand|credential\.helper|diff\.external/i,
+      );
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index c904bea29..23c08b6ac 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -93,7 +93,7 @@ function fidOf(value: unknown): string {
 }
 
 export const worktreeDir = (root: string, fid: string) => path.join(root, ".worktrees", fid);
-export { resolveFeatureWorktree };
+export { parseWorktreeHolding, resolveFeatureWorktree };
 
 /** `.worktree-owned` is shared across worktrees; session invocation state stays separate. */
 export function ownershipMarker(root: string, fid: string): string {
@@ -417,8 +417,8 @@ const CODEX_WORKTREE_GUIDANCE = [
   '[permissions.bkit.filesystem.":workspace_roots"]',
   '".git" = "write"',
   '".git/hooks" = "read"',
-  'Warning: setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository instead, configure `.codex/config.toml` or run `codex --profile bkit`.',
-  "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.",
+  'Warning: setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository, configure `.codex/config.toml`. To opt in per session, put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit`, or keep `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and run `codex -c default_permissions=bkit` (never omit `default_permissions` in `~/.codex/config.toml` when defining `[permissions.bkit]`).',
+  "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives. `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repos and does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`. Use `[permissions.bkit]` only on trusted repositories.",
 ].join("\n");
 
 function isReadOnlyGitError(stderr: string): boolean {
@@ -1765,7 +1765,10 @@ export function worktreeHolding(root: string, branch: string): string | null {
       EXIT_REMOVE,
       `cannot inspect worktrees holding ${branch}: ${result.stderr}`,
     );
-  return parseWorktreeHolding(result.stdout, branch);
+  const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  return parseWorktreeHolding(result.stdout, branch, rootCommon ?? undefined, {
+    includeMain: true,
+  });
 }
 
 /**
diff --git a/.bkit/providers.md b/.bkit/providers.md
index 3967a3926..db1d3288b 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -77,9 +77,13 @@ network.enabled = true
 
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
 - Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones.
-- To narrow the scope to specific repositories, put the profile in a repository's `.codex/config.toml` or omit `default_permissions` and run `codex --profile bkit` per session.
+- To opt in per repository, put the profile in that repository's `.codex/config.toml`.
+- To opt in per session, put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit`, or keep `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and run `codex -c default_permissions=bkit`.
+- Do not omit `default_permissions` in `~/.codex/config.toml` while defining `[permissions.bkit]`, because `codex-cli 0.166.0` requires `default_permissions` to load the profile.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
-- Setting `.git/hooks` read-only blocks direct hook edits but does not stop Git config directives such as `core.hooksPath`, `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external` inside `.git/config`. Rely on `bkit-guardrails.cjs` and trusted repositories rather than OS-sandbox isolation for `.git/config`.
+- Setting `.git/hooks` read-only blocks direct hook edits, but it does not stop Git config directives inside `.git/config`.
+- `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repositories, and it does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`.
+- Use `[permissions.bkit]` only on trusted repositories.
 - `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
 - In Codex Desktop Worktree mode, `.git` inside a managed linked worktree (`~/.codex/worktrees/<id>/<repo>`) is a pointer file targeting `<main>/.git/worktrees/<id>`. Because `<main>/.git` sits outside the linked worktree root, `".git" = "write"` under `":workspace_roots"` alone does not grant write access to `<main>/.git` unless the main repository root is also writable.
 
diff --git a/.bkit/version b/.bkit/version
index 33b79104d..439c66eb6 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "cbe1dd2ad68910ef2bb9ca9b090ee2fd3678720125b96c1574aea75d872d95a0",
-    ".bkit/providers.md": "110be0d748192de09ca602ed1cb512cc87b705e2578284c48772cfd9cb21e3c8",
+    ".bkit/providers.md": "4ac02902cc9df764242f0a29108c72d1f477218e3d2cee3b1c3fe3c1a7ea40f7",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
     ".bkit/workflows.md": "84cd7545b8c9834394b9c3593cb23e2eb88b508ba2210baaf82ae01e952ecc63",
diff --git a/DETAILS.md b/DETAILS.md
index befe12256..a0e31055d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2624 symbols · 63 files"]
+    n_bkit_core_engine_commands["commands<br/>2628 symbols · 63 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index cb40ee4dc..280b01be8 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -247,10 +247,10 @@ function alignmentFindings(host, file, text) {
         const sandboxMode = codexValue(top, "sandbox_mode");
         const defaultPermissions = codexValue(top, "default_permissions");
         if (sandboxMode !== null && defaultPermissions !== null) {
-            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
+            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`);
         }
         else if (sandboxMode === "workspace-write") {
-            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
+            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories. To opt in per repository, configure .codex/config.toml. To opt in per session, put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit, or keep default_permissions = ":workspace" with [permissions.bkit] in ~/.codex/config.toml and run codex -c default_permissions=bkit (never omit default_permissions in ~/.codex/config.toml when defining [permissions.bkit]). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives. bkit-guardrails.cjs catches git config core.hooksPath only in trusted .codex/ repos and does not block direct .git/config edits or core.fsmonitor, core.sshCommand, credential.helper, or diff.external. Use [permissions.bkit] only on trusted repositories. bkit does not write this file.`);
         }
         return out;
     }
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index c02a5cefa..ae0cf500b 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -951,12 +951,142 @@ export function utcMonth(now = new Date()) {
 }
 /** `docs/plans/{month}/logs/{fid}/status.jsonl`, relative to whichever root holds it. */
 export const statusRelPath = (month, fid) => path.join("docs", "plans", month, "logs", fid, "status.jsonl");
+const realPath = (p) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));
+function parseWorktreeStanzas(list) {
+    const stanzas = [];
+    let current = null;
+    for (const rawLine of list.split("\n")) {
+        const line = rawLine.replace(/\r$/, "");
+        if (line === "") {
+            if (current !== null) {
+                stanzas.push(current);
+                current = null;
+            }
+            continue;
+        }
+        if (line.startsWith("worktree ")) {
+            if (current !== null)
+                stanzas.push(current);
+            current = {
+                worktree: line.slice("worktree ".length),
+                branch: null,
+                detached: false,
+                prunable: false,
+            };
+        }
+        else if (current !== null) {
+            if (line.startsWith("branch "))
+                current.branch = line.slice("branch ".length);
+            else if (line === "detached")
+                current.detached = true;
+            else if (line === "prunable" || line.startsWith("prunable "))
+                current.prunable = true;
+        }
+    }
+    if (current !== null)
+        stanzas.push(current);
+    return stanzas;
+}
+function linkedWorktreeGitDir(wt, rootCommon) {
+    if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink())
+        return null;
+    const dotGit = path.join(wt, ".git");
+    if (!fs.existsSync(dotGit) || !fs.lstatSync(dotGit).isFile())
+        return null;
+    const match = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf-8"));
+    if (!match?.[1])
+        return null;
+    const pointed = path.resolve(wt, match[1].trim());
+    if (!fs.existsSync(pointed))
+        return null;
+    const commonReal = realPath(rootCommon);
+    const pointedReal = realPath(pointed);
+    if (pointedReal !== commonReal && !pointedReal.startsWith(`${commonReal}${path.sep}`)) {
+        return null;
+    }
+    return pointedReal;
+}
+function isRegisteredLinkedWorktree(wt, rootCommon) {
+    if (linkedWorktreeGitDir(wt, rootCommon) === null)
+        return false;
+    const top = git(wt, ["rev-parse", "--show-toplevel"]);
+    const gitDir = git(wt, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+    const common = git(wt, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    if (!top || !gitDir || !common)
+        return false;
+    return (realPath(top) === realPath(wt) &&
+        realPath(gitDir) !== realPath(common) &&
+        realPath(common) === realPath(rootCommon));
+}
+function isMainCheckout(wt, rootCommon) {
+    if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink())
+        return false;
+    const dotGit = path.join(wt, ".git");
+    if (!fs.existsSync(dotGit) || fs.lstatSync(dotGit).isSymbolicLink())
+        return false;
+    return fs.lstatSync(dotGit).isDirectory() && realPath(dotGit) === realPath(rootCommon);
+}
+function isOwnedWorktree(wt, rootCommon, includeMain) {
+    if (includeMain && isMainCheckout(wt, rootCommon))
+        return true;
+    return isRegisteredLinkedWorktree(wt, rootCommon);
+}
+/** Parse `git worktree list --porcelain` output and return the live worktree holding `branch` (attached or mid-rebase), else null. */
+export function parseWorktreeHolding(list, branch, rootCommon, opts) {
+    const ref = `refs/heads/${branch}`;
+    const includeMain = opts?.includeMain === true;
+    for (const stanza of parseWorktreeStanzas(list)) {
+        if (stanza.prunable)
+            continue;
+        if (stanza.branch === ref) {
+            if (rootCommon !== undefined && !isOwnedWorktree(stanza.worktree, rootCommon, includeMain)) {
+                continue;
+            }
+            return stanza.worktree;
+        }
+        if (stanza.detached) {
+            if (!fs.existsSync(stanza.worktree) || fs.lstatSync(stanza.worktree).isSymbolicLink()) {
+                continue;
+            }
+            if (rootCommon !== undefined && !isOwnedWorktree(stanza.worktree, rootCommon, includeMain)) {
+                continue;
+            }
+            const gitDir = git(stanza.worktree, ["rev-parse", "--path-format=absolute", "--git-dir"]);
+            if (gitDir !== null) {
+                for (const dir of ["rebase-merge", "rebase-apply"]) {
+                    const headName = path.join(gitDir, dir, "head-name");
+                    if (fs.existsSync(headName) && fs.readFileSync(headName, "utf-8").trim() === ref) {
+                        return stanza.worktree;
+                    }
+                }
+            }
+        }
+    }
+    return null;
+}
+/**
+ * The registered linked worktree holding `branch` (excluding the main checkout
+ * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
+ */
+export function resolveFeatureWorktree(root, fid, branch = `feat/${fid}`) {
+    const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    if (rootCommon !== null) {
+        const result = runGit(root, ["worktree", "list", "--porcelain"]);
+        if (result.ok) {
+            const holder = parseWorktreeHolding(result.stdout, branch, rootCommon);
+            if (holder !== null && realPath(holder) !== realPath(root))
+                return holder;
+        }
+    }
+    return path.join(root, ".worktrees", fid);
+}
 /**
  * Where a workflow's `status.jsonl` lives. One rule per workflow kind:
  *
- * - design / plan / build / debug: the feature worktree's copy when it exists
- *   (`.worktrees/{fid}`), else the session's own linked worktree when it holds the
- *   run's log directory, else the main checkout's.
+ * - design / plan / build / debug: the registered linked worktree holding `feat/{fid}`
+ *   when its copy exists, else `.worktrees/{fid}` when its copy exists, else the
+ *   session's own linked worktree when it holds the run's log directory, else the main
+ *   checkout's.
  * - ship: the current worktree's top — the tree ship works in (the feature
  *   worktree, or the adopted checkout), so asked from inside it.
  */
@@ -967,10 +1097,14 @@ export function statusLocation(opts) {
         const bookRoot = sessionCheckout(opts.cwd);
         return { bookRoot, path: path.join(bookRoot, rel) };
     }
-    const worktree = path.join(root, ".worktrees", opts.fid);
+    const worktree = resolveFeatureWorktree(root, opts.fid);
     if (fs.existsSync(path.join(worktree, rel))) {
         return { bookRoot: worktree, path: path.join(worktree, rel) };
     }
+    const defaultWorktree = path.join(root, ".worktrees", opts.fid);
+    if (defaultWorktree !== worktree && fs.existsSync(path.join(defaultWorktree, rel))) {
+        return { bookRoot: defaultWorktree, path: path.join(defaultWorktree, rel) };
+    }
     if (inLinkedWorktree(opts.cwd)) {
         const own = sessionCheckout(opts.cwd);
         if (fs.existsSync(path.dirname(path.join(own, rel)))) {
diff --git a/dist/commands/workflow/runtime.js b/dist/commands/workflow/runtime.js
index 14f8a1542..e5999ce2a 100644
--- a/dist/commands/workflow/runtime.js
+++ b/dist/commands/workflow/runtime.js
@@ -23,7 +23,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { parseStatusLines, statusTimestamp } from "../../ledgers/status.js";
-import { CommandError, EXIT, git, repoRoot, runGit, runTool, } from "../lib.js";
+import { CommandError, EXIT, git, parseWorktreeHolding, repoRoot, resolveFeatureWorktree, runTool, } from "../lib.js";
 const EXIT_NO_STATUS = 3;
 const FILE_FLAG = {
     name: "file",
@@ -140,121 +140,7 @@ export function detect(cwd, root, log) {
         runtimeGithubCliErr: err,
     };
 }
-const realPath = (p) => (fs.existsSync(p) ? fs.realpathSync(p) : path.resolve(p));
-function parseWorktreeStanzas(list) {
-    const stanzas = [];
-    let current = null;
-    for (const rawLine of list.split("\n")) {
-        const line = rawLine.replace(/\r$/, "");
-        if (line === "") {
-            if (current !== null) {
-                stanzas.push(current);
-                current = null;
-            }
-            continue;
-        }
-        if (line.startsWith("worktree ")) {
-            if (current !== null)
-                stanzas.push(current);
-            current = {
-                worktree: line.slice("worktree ".length),
-                branch: null,
-                detached: false,
-                prunable: false,
-            };
-        }
-        else if (current !== null) {
-            if (line.startsWith("branch "))
-                current.branch = line.slice("branch ".length);
-            else if (line === "detached")
-                current.detached = true;
-            else if (line === "prunable" || line.startsWith("prunable "))
-                current.prunable = true;
-        }
-    }
-    if (current !== null)
-        stanzas.push(current);
-    return stanzas;
-}
-function linkedWorktreeGitDir(wt, rootCommon) {
-    if (!fs.existsSync(wt) || fs.lstatSync(wt).isSymbolicLink())
-        return null;
-    const dotGit = path.join(wt, ".git");
-    if (!fs.existsSync(dotGit) || !fs.lstatSync(dotGit).isFile())
-        return null;
-    const match = /^gitdir:\s*(.+)$/m.exec(fs.readFileSync(dotGit, "utf-8"));
-    if (!match?.[1])
-        return null;
-    const pointed = path.resolve(wt, match[1].trim());
-    if (!fs.existsSync(pointed))
-        return null;
-    const commonReal = realPath(rootCommon);
-    const pointedReal = realPath(pointed);
-    if (pointedReal !== commonReal && !pointedReal.startsWith(`${commonReal}${path.sep}`)) {
-        return null;
-    }
-    return pointedReal;
-}
-function isRegisteredLinkedWorktree(wt, rootCommon) {
-    if (linkedWorktreeGitDir(wt, rootCommon) === null)
-        return false;
-    const top = git(wt, ["rev-parse", "--show-toplevel"]);
-    const gitDir = git(wt, ["rev-parse", "--path-format=absolute", "--git-dir"]);
-    const common = git(wt, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-    if (!top || !gitDir || !common)
-        return false;
-    return (realPath(top) === realPath(wt) &&
-        realPath(gitDir) !== realPath(common) &&
-        realPath(common) === realPath(rootCommon));
-}
-/** Parse `git worktree list --porcelain` output and return the live worktree holding `branch` (attached or mid-rebase), else null. */
-export function parseWorktreeHolding(list, branch, rootCommon) {
-    const ref = `refs/heads/${branch}`;
-    for (const stanza of parseWorktreeStanzas(list)) {
-        if (stanza.prunable)
-            continue;
-        if (stanza.branch === ref) {
-            if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
-                continue;
-            }
-            return stanza.worktree;
-        }
-        if (stanza.detached) {
-            if (!fs.existsSync(stanza.worktree) || fs.lstatSync(stanza.worktree).isSymbolicLink()) {
-                continue;
-            }
-            if (rootCommon !== undefined && !isRegisteredLinkedWorktree(stanza.worktree, rootCommon)) {
-                continue;
-            }
-            const gitDir = git(stanza.worktree, ["rev-parse", "--path-format=absolute", "--git-dir"]);
-            if (gitDir !== null) {
-                for (const dir of ["rebase-merge", "rebase-apply"]) {
-                    const headName = path.join(gitDir, dir, "head-name");
-                    if (fs.existsSync(headName) && fs.readFileSync(headName, "utf-8").trim() === ref) {
-                        return stanza.worktree;
-                    }
-                }
-            }
-        }
-    }
-    return null;
-}
-/**
- * The registered linked worktree holding `branch` (excluding the main checkout
- * `root`), or the default `<root>/.worktrees/<fid>` path when none holds it.
- */
-export function resolveFeatureWorktree(root, fid, branch = `feat/${fid}`) {
-    const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
-    if (rootCommon !== null) {
-        const result = runGit(root, ["worktree", "list", "--porcelain"]);
-        if (result.ok) {
-            const holder = parseWorktreeHolding(result.stdout, branch, rootCommon);
-            if (holder !== null && realPath(holder) !== realPath(root))
-                return holder;
-        }
-    }
-    return path.join(root, ".worktrees", fid);
-}
+export { parseWorktreeHolding, resolveFeatureWorktree };
 /** Where the feature's work happens: a registered linked worktree, a minted worktree, or the checkout itself (adopt). */
 export const worktreePath = (root, fid, worktrees) => worktrees ? resolveFeatureWorktree(root, fid) : root;
 /** The `runtime-resolved` status.jsonl row. */
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 4a603f4d6..bfeca8caa 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -157,18 +157,18 @@ function failState(ctx, workflow, fid) {
     // The run's own tree: the feature worktree when there is one, else this checkout.
     // Never the main checkout behind a worktree, where a rebase would be a human's.
     const worktree = resolveFeatureWorktree(root, fid);
+    const tree = fs.existsSync(worktree)
+        ? worktree
+        : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
+    // Abort first: the abort resets the tree, restoring a tracked status.jsonl committed
+    // after a conflicting earlier commit and avoiding dropping a row appended before it.
+    const rebaseAborted = abortRebase(tree, ctx.log);
     const worktreeStatus = path.join(worktree, statusRelPath(month, fid));
     const status = file
         ? path.resolve(ctx.cwd, file)
         : workflow !== "ship" && fs.existsSync(worktreeStatus)
             ? worktreeStatus
             : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
-    const tree = fs.existsSync(worktree)
-        ? worktree
-        : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
-    // Abort first: the abort resets the tree, which would drop a row appended to a
-    // tracked status.jsonl before it.
-    const rebaseAborted = abortRebase(tree, ctx.log);
     let row = null;
     let soak = false;
     if (fs.existsSync(status)) {
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 2dc930813..8d00e4a40 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -52,7 +52,7 @@ function fidOf(value) {
     return fid;
 }
 export const worktreeDir = (root, fid) => path.join(root, ".worktrees", fid);
-export { resolveFeatureWorktree };
+export { parseWorktreeHolding, resolveFeatureWorktree };
 /** `.worktree-owned` is shared across worktrees; session invocation state stays separate. */
 export function ownershipMarker(root, fid) {
     const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
@@ -326,8 +326,8 @@ const CODEX_WORKTREE_GUIDANCE = [
     '[permissions.bkit.filesystem.":workspace_roots"]',
     '".git" = "write"',
     '".git/hooks" = "read"',
-    'Warning: setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository instead, configure `.codex/config.toml` or run `codex --profile bkit`.',
-    "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.",
+    'Warning: setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository, configure `.codex/config.toml`. To opt in per session, put `default_permissions = "bkit"` and `[permissions.bkit]` in `~/.codex/bkit.config.toml` and run `codex --profile bkit`, or keep `default_permissions = ":workspace"` with `[permissions.bkit]` in `~/.codex/config.toml` and run `codex -c default_permissions=bkit` (never omit `default_permissions` in `~/.codex/config.toml` when defining `[permissions.bkit]`).',
+    "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives. `bkit-guardrails.cjs` catches `git config core.hooksPath` only in trusted `.codex/` repos and does not block direct `.git/config` edits or `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external`. Use `[permissions.bkit]` only on trusted repositories.",
 ].join("\n");
 function isReadOnlyGitError(stderr) {
     return (/\.git\b/i.test(stderr) &&
@@ -1526,7 +1526,10 @@ export function worktreeHolding(root, branch) {
     const result = cleanupRead(root, ["worktree", "list", "--porcelain"]);
     if (!result.ok)
         throw new CommandError(EXIT_REMOVE, `cannot inspect worktrees holding ${branch}: ${result.stderr}`);
-    return parseWorktreeHolding(result.stdout, branch);
+    const rootCommon = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    return parseWorktreeHolding(result.stdout, branch, rootCommon ?? undefined, {
+        includeMain: true,
+    });
 }
 /**
  * Delete the proved local tip atomically, then the proved remote tip. A worktree
diff --git a/docs/capabilities.md b/docs/capabilities.md
index e74a17d7f..6d97ee56b 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2624 symbols · 63 files"]
+    n_bkit_core_engine_commands["commands<br/>2628 symbols · 63 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -301,7 +301,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>64 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_runtime["runtime<br/>28 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_runtime["runtime<br/>32 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
@@ -357,7 +357,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>182 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|132| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|84| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|85| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
@@ -414,6 +414,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_checks_before_repo -->|18| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_runtime -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
@@ -422,7 +423,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|17| n_bkit_core_engine_shared_chats
-  n_bkit_core_engine_commands_workflow_runtime -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_ledgers_telemetry
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 662ea3152..4aeb21fc0 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -765,3 +765,4 @@
 {"schema":3,"ts":1797337430254,"firstTs":1797301794011,"updates":2,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"Original deferral from #1188 pointed this .bkit/core/hooks/guardrails-tiers.js hard-deny evaluation at #1153. Because #1153 introduces zero hook or runtime code and explicitly defers all managed-run guardrails-tier additions to #260 WS-7 and #1073, re-pointing this deferral keeps it tracked after #1153 closes.","remediation":"Evaluate and add any managed-run guardrails hard-deny rule for bkit status row --type=owner-answer --field=by=owner in .bkit/core/hooks/guardrails-tiers.js when implementing #260 WS-7.","status":"OPEN"}
 {"schema":3,"ts":1797364384465,"firstTs":1797364384465,"updates":1,"kind":"deferral","key":"1000-exit-81-dedup-outside-build-scope","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1000-build-one-engine","964","docs/plans/202612/1000-build-one-engine-plan.md § Out of Scope",".bkit/core/workflows/bkit-debug.md",".bkit/core/workflows/bkit-ship.md","#964","https://github.com/cbartens/bkit/issues/964"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","status":"OPEN","summary":"Removing per-step exit 81 retry repetition from bkit-debug.md and bkit-ship.md is outside #1000's build-workflow scope","description":"Issue #1000 scopes single-home exit 81 deduplication to bkit-build.md and .bkit/core/.bkit/workflows.md. Removing repeated per-step exit 81 lines in bkit-debug.md and bkit-ship.md is declared out of scope in docs/plans/202612/1000-build-one-engine-plan.md § Out of Scope and belongs in a focused follow-up under #964.","remediation":"Deduplicate per-step exit 81 retry lines in .bkit/core/workflows/bkit-debug.md and .bkit/core/workflows/bkit-ship.md under #964 and update .bkit/core/engine/audits/workflows/local-gate-audit.test.ts."}
 {"schema":3,"ts":1797397698949,"firstTs":1797397698949,"updates":1,"kind":"deferral","key":"1257-feature-unblock-bkit-challenge-low-bkit-core-engine-checks-after-host-permissions-ts-240-d18dfde9","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1257-feature-unblock-bkit"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`codexValue` in `host-permissions.ts` matches only double-quoted TOML strings, silently missing valid single-quoted TOML literal strings (`sandbox_mode = 'workspace-write'` and `default_permissions = 'bkit'`) in `~/.codex/config.toml`","description":"LOW build challenge finding at .bkit/core/engine/checks/after/host-permissions.ts:240: `codexValue` in `host-permissions.ts` matches only double-quoted TOML strings, silently missing valid single-quoted TOML literal strings (`sandbox_mode = 'workspace-write'` and `default_permissions = 'bkit'`) in `~/.codex/config.toml`. Done when: `codexValue` in `.bkit/core/engine/checks/after/host-permissions.ts` accepts both double-quoted (`\"...\"`) and single-quoted (`'...'`) TOML string literals (matching `codexPromptCalls` in the same file), so `detectUserHostSettings` emits the `sandbox-mode` and `sandbox-override` advisories regardless of TOML quote style, and `dist/` is rebuilt.","source":".bkit/core/engine/checks/after/host-permissions.ts:240","status":"OPEN"}
+{"schema":3,"ts":1797420152889,"firstTs":1797420152889,"updates":1,"kind":"deferral","key":"1257-feature-unblock-bkit-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1768-80681018","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1257-feature-unblock-bkit"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a replaced external linked-worktree path to spawn `git` inside an unrelated repository and return an unrelated repository or symlink path to block branch cleanup and detached-HEAD adoption","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1768: `worktreeHolding` calls `parseWorktreeHolding` without `rootCommon`, allowing a replaced external linked-worktree path to spawn `git` inside an unrelated repository and return an unrelated repository or symlink path to block branch cleanup and detached-HEAD adoption. Done when: `worktreeHolding` in `.bkit/core/engine/commands/workflow/worktrees.ts` resolves `root`'s `--git-common-dir` and passes it to `parseWorktreeHolding` in `.bkit/core/engine/commands/workflow/runtime.ts` (permitting `root` itself as the main checkout while validating every other stanza with `isRegisteredLinkedWorktree` before returning it or spawning `git` in a detached stanza), so a stale external linked worktree replaced by an unrelated repository or symlink is ignored rather than entered or returned, and `dist/` is rebuilt.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1768","status":"OPEN"}
