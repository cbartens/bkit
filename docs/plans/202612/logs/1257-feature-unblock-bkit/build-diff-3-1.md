diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 3de7fd86a..0847e9e29 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -76,6 +76,8 @@ network.enabled = true
 ```
 
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones.
+- To narrow the scope to specific repositories, put the profile in a repository's `.codex/config.toml` or omit `default_permissions` and run `codex --profile bkit` per session.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
 - Setting `.git/hooks` read-only blocks direct hook edits but does not stop Git config directives such as `core.hooksPath`, `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external` inside `.git/config`. Rely on `bkit-guardrails.cjs` and trusted repositories rather than OS-sandbox isolation for `.git/config`.
 - `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 392c3ec27..d4fdd3b36 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -301,4 +301,20 @@ describe("host-permissions", () => {
     expect(finding?.action).not.toContain('".git/config" = "read"');
     expect(finding?.action).toContain(".git/config");
   });
+
+  it("advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in", () => {
+    writeUser(
+      "BKIT_CODEX_USER_CONFIG",
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
+    );
+
+    const findings = detectUserHostSettings();
+    const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
+
+    expect(finding).toBeDefined();
+    expect(finding?.action).toContain("network.enabled = true");
+    expect(finding?.action).toMatch(/all.*repos|every.*repo|workstation-wide|across all/i);
+    expect(finding?.action).toContain(".codex/config.toml");
+    expect(finding?.action).toContain("--profile");
+  });
 });
diff --git a/.bkit/core/engine/checks/after/host-permissions.ts b/.bkit/core/engine/checks/after/host-permissions.ts
index 911feac7e..180f2f56f 100644
--- a/.bkit/core/engine/checks/after/host-permissions.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.ts
@@ -274,13 +274,13 @@ function alignmentFindings(host: Host, file: string, text: string): PreflightFin
       push(
         "sandbox-override",
         `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
       );
     } else if (sandboxMode === "workspace-write") {
       push(
         "sandbox-mode",
         `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`,
-        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
+        `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`,
       );
     }
     return out;
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index 8bb6080dc..bf9823df5 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -14,6 +14,7 @@ import { COMMANDS } from "../registry";
 import { newRecord, writeParkedCommits, writeRecord } from "./ledgers";
 import {
   addAllButCopied,
+  EXIT_FETCH,
   EXIT_REBASE_CONFLICT,
   EXIT_REFUSED,
   EXIT_WORKTREE_ADD,
@@ -1665,6 +1666,14 @@ describe("resolveFeatureWorktree", () => {
     git(cwd, "switch", "-q", "-c", `feat/${FID}`);
     expect(resolveFeatureWorktree(cwd, FID)).toBe(worktreeDir(cwd, FID));
   });
+
+  it("resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk", () => {
+    const cwd = repo("dev");
+    const wt = hostWorktree(cwd, FID);
+    fs.rmSync(wt, { recursive: true, force: true });
+    expect(git(cwd, "worktree", "list", "--porcelain")).toContain("prunable");
+    expect(resolveFeatureWorktree(cwd, FID)).toBe(worktreeDir(cwd, FID));
+  });
 });
 
 describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .git", () => {
@@ -1793,4 +1802,88 @@ describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .
       fs.chmodSync(gitDir, 0o755);
     }
   });
+
+  it("addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch", async () => {
+    const cwd = repo("dev");
+    const origin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-origin-")));
+    dirs.push(origin);
+    git(origin, "init", "-q", "--bare");
+    git(cwd, "remote", "add", "origin", origin);
+    git(cwd, "push", "-q", "-u", "origin", "dev");
+
+    const gitDir = path.join(cwd, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    try {
+      const r = await setup(cwd, "build", "--worktrees");
+      expect(r.code).toBe(EXIT_FETCH);
+      expect(r.err).toContain("[permissions.bkit]");
+      expect(r.err).toContain('extends = ":workspace"');
+      expect(r.err).toContain('".git" = "write"');
+      expect(r.err).toContain('".git/hooks" = "read"');
+      expect(r.err).toContain("network.enabled = true");
+      expect(r.err).toContain("sandbox_mode");
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+  });
+
+  it("setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid}", async () => {
+    for (const workflow of ["design", "plan"]) {
+      const cwd = repo("dev");
+      const origin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-wt-origin-")));
+      dirs.push(origin);
+      git(origin, "init", "-q", "--bare");
+      git(cwd, "remote", "add", "origin", origin);
+      git(cwd, "push", "-q", "-u", "origin", "dev");
+
+      fs.writeFileSync(path.join(cwd, "unpushed.txt"), "local dev work\n");
+      git(cwd, "add", "unpushed.txt");
+      git(cwd, "commit", "-qm", "unpushed dev commit");
+
+      const wt = hostDetachedWorktree(cwd, FID);
+      expect(git(cwd, "branch", "--list", `feat/${FID}`), workflow).toBe("");
+
+      const r = await setup(wt, workflow, "--worktrees");
+      expect(r.code, workflow).toBe(EXIT_REFUSED);
+      expect(r.err, workflow).toContain("unpushed dev");
+      expect(git(wt, "branch", "--show-current"), workflow).toBe("");
+      expect(git(cwd, "branch", "--list", `feat/${FID}`), workflow).toBe("");
+      expect(fs.existsSync(worktreeDir(cwd, FID)), workflow).toBe(false);
+    }
+  });
+
+  it("setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable", async () => {
+    const cwd = repo("dev");
+    const staleWt = hostWorktree(cwd, FID);
+    fs.rmSync(staleWt, { recursive: true, force: true });
+    expect(git(cwd, "worktree", "list", "--porcelain")).toContain("prunable");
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
+  it("addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in", async () => {
+    const cwd = repo("dev");
+    git(cwd, "branch", `feat/${FID}`);
+    const gitDir = path.join(cwd, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    try {
+      const r = await setup(cwd, "build", "--worktrees");
+      expect(r.code).toBe(EXIT_WORKTREE_ADD);
+      expect(r.err).toContain("network.enabled = true");
+      expect(r.err).toMatch(/all.*repos|every.*repo|workstation-wide|across all/i);
+      expect(r.err).toContain(".codex/config.toml");
+      expect(r.err).toContain("--profile");
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/worktrees.ts b/.bkit/core/engine/commands/workflow/worktrees.ts
index fdb8c21de..c904bea29 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.ts
@@ -142,7 +142,8 @@ function fetchBranch(cwd: string, branch: string): void {
     `+refs/heads/${branch}:refs/remotes/origin/${branch}`,
   ]);
   if (!res.ok) {
-    throw new CommandError(EXIT_FETCH, `could not fetch origin ${branch}: ${res.stderr}`);
+    const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
+    throw new CommandError(EXIT_FETCH, `could not fetch origin ${branch}: ${res.stderr}${hint}`);
   }
 }
 
@@ -416,6 +417,7 @@ const CODEX_WORKTREE_GUIDANCE = [
   '[permissions.bkit.filesystem.":workspace_roots"]',
   '".git" = "write"',
   '".git/hooks" = "read"',
+  'Warning: setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository instead, configure `.codex/config.toml` or run `codex --profile bkit`.',
   "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.",
 ].join("\n");
 
@@ -2121,15 +2123,18 @@ export const worktreesCommand: CommandSpec = {
           path.isAbsolute(relToWorktrees);
         const detachedLinked = candidateDetached && outsideWorktrees && !rebaseInProgress(checkout);
         let adoptDetached = false;
-        if (detachedLinked && worktreeHolding(root, target) === null) {
-          const dirty = runGit(checkout, ["status", "--porcelain"]);
-          if (!dirty.ok || dirty.stdout.trim() !== "") {
-            throw new CommandError(
-              EXIT_REFUSED,
-              "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first",
-            );
+        if (detachedLinked) {
+          runGit(root, ["worktree", "prune"]);
+          if (worktreeHolding(root, target) === null) {
+            const dirty = runGit(checkout, ["status", "--porcelain"]);
+            if (!dirty.ok || dirty.stdout.trim() !== "") {
+              throw new CommandError(
+                EXIT_REFUSED,
+                "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first",
+              );
+            }
+            adoptDetached = true;
           }
-          adoptDetached = true;
         }
         const mint = worktrees && session !== target && !adoptDetached;
         if (
@@ -2208,8 +2213,10 @@ export const worktreesCommand: CommandSpec = {
         if (mode === "adopted") {
           if (adoptDetached) {
             let swArgs: string[];
+            let candidateRef: string;
             if (hasLocal(root, target)) {
               swArgs = ["switch", target];
+              candidateRef = `refs/heads/${target}`;
             } else if (git(root, ["remote", "get-url", "origin"]) !== null) {
               const remote = remoteHas(root, target);
               if (remote === "error") {
@@ -2218,17 +2225,33 @@ export const worktreesCommand: CommandSpec = {
               if (remote === "yes") {
                 fetchBranch(root, target);
                 swArgs = ["switch", "--track", "-c", target, `origin/${target}`];
+                candidateRef = `refs/remotes/origin/${target}`;
               } else {
                 swArgs = ["switch", "-c", target];
+                candidateRef = "HEAD";
               }
             } else {
               swArgs = ["switch", "-c", target];
+              candidateRef = "HEAD";
+            }
+            if (
+              DOCS_ONLY_WORKFLOWS.includes(workflow) &&
+              git(adoptRoot, ["rev-parse", "-q", "--verify", `refs/remotes/${ORIGIN_DEV}`]) !== null
+            ) {
+              const inherited = inheritedDevCommits(adoptRoot, candidateRef);
+              if (inherited.length > 0) {
+                throw new CommandError(
+                  EXIT_REFUSED,
+                  inheritedDevRefusal(adoptRoot, target, workflow, inherited.length),
+                );
+              }
             }
             const sw = runGit(adoptRoot, swArgs);
             if (!sw.ok) {
+              const hint = isReadOnlyGitError(sw.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
               throw new CommandError(
                 EXIT_REFUSED,
-                `adopt mode: cannot switch detached-HEAD linked worktree to ${target} (${sw.stderr})`,
+                `adopt mode: cannot switch detached-HEAD linked worktree to ${target} (${sw.stderr})${hint}`,
               );
             }
           }
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 84a74080a..57be5ae8f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -163,3 +163,4 @@
 {"schema":3,"ts":1797333096167,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797333096167}
 {"schema":3,"ts":1797387379160,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":18,"lastConfirmed":1797387379160}
 {"schema":3,"ts":1797397759476,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":23,"lastConfirmed":1797397759476}
+{"schema":3,"ts":1797413306178,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":19,"lastConfirmed":1797413306178}
diff --git a/.bkit/providers.md b/.bkit/providers.md
index b08e117d4..3967a3926 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -76,6 +76,8 @@ network.enabled = true
 ```
 
 - Remove legacy `sandbox_mode` and `[sandbox_workspace_write]` from `~/.codex/config.toml` and any other loaded Codex config file, because `sandbox_mode` silently overrides `default_permissions`.
+- Setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories, including untrusted ones.
+- To narrow the scope to specific repositories, put the profile in a repository's `.codex/config.toml` or omit `default_permissions` and run `codex --profile bkit` per session.
 - Keep `.git/config` writable so Git can record branch tracking config during worktree and push operations.
 - Setting `.git/hooks` read-only blocks direct hook edits but does not stop Git config directives such as `core.hooksPath`, `core.fsmonitor`, `core.sshCommand`, `credential.helper`, or `diff.external` inside `.git/config`. Rely on `bkit-guardrails.cjs` and trusted repositories rather than OS-sandbox isolation for `.git/config`.
 - `bkit check` emits an advisory when `~/.codex/config.toml` sets `sandbox_mode = "workspace-write"` or sets both `sandbox_mode` and `default_permissions`.
diff --git a/.bkit/version b/.bkit/version
index 37dd300bd..33b79104d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "149345a19264864aa9b214f72591bfefba730d3d1ef2745a70354032a16e43ac",
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "cbe1dd2ad68910ef2bb9ca9b090ee2fd3678720125b96c1574aea75d872d95a0",
-    ".bkit/providers.md": "96e606047eba2c89c77a3d5543c9223f294410c0d2bad964d79d9a6e96898ee8",
+    ".bkit/providers.md": "110be0d748192de09ca602ed1cb512cc87b705e2578284c48772cfd9cb21e3c8",
     ".bkit/prompts.md": "e2ed4c51ea16b2665ca77b1890420ad8251f0e842cdde0ff123029bc877c7e0d",
     ".bkit/trackers.md": "fc5e4dfd2328c855ee14f9608c7f09110accd4308fbf4ed8139ccab8f5922ee4",
     ".bkit/workflows.md": "84cd7545b8c9834394b9c3593cb23e2eb88b508ba2210baaf82ae01e952ecc63",
diff --git a/dist/checks/after/host-permissions.js b/dist/checks/after/host-permissions.js
index 72f6994ec..cb40ee4dc 100644
--- a/dist/checks/after/host-permissions.js
+++ b/dist/checks/after/host-permissions.js
@@ -247,10 +247,10 @@ function alignmentFindings(host, file, text) {
         const sandboxMode = codexValue(top, "sandbox_mode");
         const defaultPermissions = codexValue(top, "default_permissions");
         if (sandboxMode !== null && defaultPermissions !== null) {
-            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
+            push("sandbox-override", `sandbox_mode = "${sandboxMode}" silently overrides default_permissions = "${defaultPermissions}", so the permission profile does not take effect.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} so default_permissions = "${defaultPermissions}" (for example [permissions.bkit] with extends = ":workspace", ".git" = "write", ".git/hooks" = "read", and network.enabled = true) takes effect. Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
         }
         else if (sandboxMode === "workspace-write") {
-            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
+            push("sandbox-mode", `sandbox_mode = "workspace-write" keeps .git read-only, which blocks git worktree add during bkit worktrees setup.`, `Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from ${file} and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). Warning: setting default_permissions = "bkit" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file.`);
         }
         return out;
     }
diff --git a/dist/commands/workflow/worktrees.js b/dist/commands/workflow/worktrees.js
index 76ffc47d6..2dc930813 100644
--- a/dist/commands/workflow/worktrees.js
+++ b/dist/commands/workflow/worktrees.js
@@ -94,7 +94,8 @@ function fetchBranch(cwd, branch) {
         `+refs/heads/${branch}:refs/remotes/origin/${branch}`,
     ]);
     if (!res.ok) {
-        throw new CommandError(EXIT_FETCH, `could not fetch origin ${branch}: ${res.stderr}`);
+        const hint = isReadOnlyGitError(res.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
+        throw new CommandError(EXIT_FETCH, `could not fetch origin ${branch}: ${res.stderr}${hint}`);
     }
 }
 /**
@@ -325,6 +326,7 @@ const CODEX_WORKTREE_GUIDANCE = [
     '[permissions.bkit.filesystem.":workspace_roots"]',
     '".git" = "write"',
     '".git/hooks" = "read"',
+    'Warning: setting `default_permissions = "bkit"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository instead, configure `.codex/config.toml` or run `codex --profile bkit`.',
     "Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.",
 ].join("\n");
 function isReadOnlyGitError(stderr) {
@@ -1816,12 +1818,15 @@ export const worktreesCommand = {
                     path.isAbsolute(relToWorktrees);
                 const detachedLinked = candidateDetached && outsideWorktrees && !rebaseInProgress(checkout);
                 let adoptDetached = false;
-                if (detachedLinked && worktreeHolding(root, target) === null) {
-                    const dirty = runGit(checkout, ["status", "--porcelain"]);
-                    if (!dirty.ok || dirty.stdout.trim() !== "") {
-                        throw new CommandError(EXIT_REFUSED, "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first");
+                if (detachedLinked) {
+                    runGit(root, ["worktree", "prune"]);
+                    if (worktreeHolding(root, target) === null) {
+                        const dirty = runGit(checkout, ["status", "--porcelain"]);
+                        if (!dirty.ok || dirty.stdout.trim() !== "") {
+                            throw new CommandError(EXIT_REFUSED, "adopt mode: detached-HEAD linked worktree has uncommitted changes — commit, stash, or discard them first");
+                        }
+                        adoptDetached = true;
                     }
-                    adoptDetached = true;
                 }
                 const mint = worktrees && session !== target && !adoptDetached;
                 if (worktrees &&
@@ -1885,8 +1890,10 @@ export const worktreesCommand = {
                 if (mode === "adopted") {
                     if (adoptDetached) {
                         let swArgs;
+                        let candidateRef;
                         if (hasLocal(root, target)) {
                             swArgs = ["switch", target];
+                            candidateRef = `refs/heads/${target}`;
                         }
                         else if (git(root, ["remote", "get-url", "origin"]) !== null) {
                             const remote = remoteHas(root, target);
@@ -1896,17 +1903,28 @@ export const worktreesCommand = {
                             if (remote === "yes") {
                                 fetchBranch(root, target);
                                 swArgs = ["switch", "--track", "-c", target, `origin/${target}`];
+                                candidateRef = `refs/remotes/origin/${target}`;
                             }
                             else {
                                 swArgs = ["switch", "-c", target];
+                                candidateRef = "HEAD";
                             }
                         }
                         else {
                             swArgs = ["switch", "-c", target];
+                            candidateRef = "HEAD";
+                        }
+                        if (DOCS_ONLY_WORKFLOWS.includes(workflow) &&
+                            git(adoptRoot, ["rev-parse", "-q", "--verify", `refs/remotes/${ORIGIN_DEV}`]) !== null) {
+                            const inherited = inheritedDevCommits(adoptRoot, candidateRef);
+                            if (inherited.length > 0) {
+                                throw new CommandError(EXIT_REFUSED, inheritedDevRefusal(adoptRoot, target, workflow, inherited.length));
+                            }
                         }
                         const sw = runGit(adoptRoot, swArgs);
                         if (!sw.ok) {
-                            throw new CommandError(EXIT_REFUSED, `adopt mode: cannot switch detached-HEAD linked worktree to ${target} (${sw.stderr})`);
+                            const hint = isReadOnlyGitError(sw.stderr) ? `\n${CODEX_WORKTREE_GUIDANCE}` : "";
+                            throw new CommandError(EXIT_REFUSED, `adopt mode: cannot switch detached-HEAD linked worktree to ${target} (${sw.stderr})${hint}`);
                         }
                     }
                     if (workflow === "debug" &&
