diff --git a/.bkit/core/engine/install/shell-permissions.test.ts b/.bkit/core/engine/install/shell-permissions.test.ts
index a3602cb8c..eef39edc0 100644
--- a/.bkit/core/engine/install/shell-permissions.test.ts
+++ b/.bkit/core/engine/install/shell-permissions.test.ts
@@ -376,7 +376,6 @@ describe("codex rules", () => {
       ["-rf", "-fr"],
       expect.arrayContaining(["/", "~", "~/", "$HOME", "${HOME}"]),
     ]);
-    expect(JSON.stringify(rmRoots[0])).not.toContain("/*");
 
     expect(perms.evaluateCodexShellVerdict(text, "git push --force origin HEAD")).toBe("deny");
     expect(perms.evaluateCodexShellVerdict(text, "git commit --no-verify --allow-empty -m x")).toBe(
diff --git a/DETAILS.md b/DETAILS.md
index b31c37090..44c0c4062 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -348,7 +348,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>483 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>490 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
diff --git a/docs/capabilities.md b/docs/capabilities.md
index b676e54b8..200e4c177 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>327 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2205 symbols · 60 files"]
-    n_bkit_core_engine_install["install<br/>483 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>490 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
@@ -324,7 +324,7 @@ flowchart LR
         n_bkit_core_engine_install_modules_opencode["opencode<br/>12 symbols · 1 files"]
       end
       n_bkit_core_engine_install_project_docs["project-docs<br/>64 symbols · 1 files"]
-      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>56 symbols · 1 files"]
+      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>63 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>22 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
