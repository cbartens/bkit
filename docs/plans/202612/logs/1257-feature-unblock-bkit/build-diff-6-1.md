diff --git a/.bkit/core/engine/checks/after/host-permissions.test.ts b/.bkit/core/engine/checks/after/host-permissions.test.ts
index 822d48058..3ed96cec0 100644
--- a/.bkit/core/engine/checks/after/host-permissions.test.ts
+++ b/.bkit/core/engine/checks/after/host-permissions.test.ts
@@ -352,4 +352,22 @@ describe("host-permissions", () => {
       );
     }
   });
+
+  it("advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in", () => {
+    for (const content of [
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\n',
+      'approval_policy = "never"\nsandbox_mode = "workspace-write"\ndefault_permissions = "bkit"\n',
+    ]) {
+      writeUser("BKIT_CODEX_USER_CONFIG", content);
+      const findings = detectUserHostSettings();
+      const finding = findings.find((f) => f.detect.includes("sandbox_mode"));
+
+      expect(finding).toBeDefined();
+      expect(finding?.action).toContain("network.enabled = true");
+      expect(finding?.action).toContain(".codex/config.toml");
+      expect(finding?.action).toContain("~/.codex/bkit.config.toml");
+      expect(finding?.action).toContain("codex --profile bkit");
+      expect(finding?.action).toMatch(/~\/\.codex\/bkit\.config\.toml.*codex --profile bkit/);
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/worktrees.test.ts b/.bkit/core/engine/commands/workflow/worktrees.test.ts
index 539695f39..38b96ae9a 100644
--- a/.bkit/core/engine/commands/workflow/worktrees.test.ts
+++ b/.bkit/core/engine/commands/workflow/worktrees.test.ts
@@ -1971,4 +1971,22 @@ describe("bkit worktrees setup — detached-HEAD linked worktree and read-only .
       fs.chmodSync(gitDir, 0o755);
     }
   });
+
+  it("addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in", async () => {
+    const cwd = repo("dev");
+    git(cwd, "branch", `feat/${FID}`);
+    const gitDir = path.join(cwd, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    try {
+      const r = await setup(cwd, "build", "--worktrees");
+      expect(r.code).toBe(EXIT_WORKTREE_ADD);
+      expect(r.err).toContain("network.enabled = true");
+      expect(r.err).toContain(".codex/config.toml");
+      expect(r.err).toContain("~/.codex/bkit.config.toml");
+      expect(r.err).toContain("codex --profile bkit");
+      expect(r.err).toMatch(/~\/\.codex\/bkit\.config\.toml.*codex --profile bkit/);
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+  });
 });
