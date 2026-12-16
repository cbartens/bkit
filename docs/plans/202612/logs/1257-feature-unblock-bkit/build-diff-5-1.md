diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 29e28d0fb..7a7a9ab30 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -631,12 +631,15 @@ describe("bkit status route", () => {
       statusPath,
       [
         started("debug", "2026-10-01T00:00:00Z"),
+        { type: "workflow-done", workflow: "debug", at: "2026-10-01T00:01:00Z" },
+        started("debug", "2026-10-01T00:02:00Z"),
+        { type: "workflow-done", workflow: "debug", at: "2026-10-01T00:03:00Z" },
+        started("debug", "2026-10-01T00:04:00Z"),
         {
           type: "workflow-meta",
           workflow: "debug",
-          at: "2026-10-01T00:01:00Z",
+          at: "2026-10-01T00:05:00Z",
           debugMode: "SOAK",
-          debugAttempt: 3,
         },
       ]
         .map((row) => JSON.stringify(row))
diff --git a/DETAILS.md b/DETAILS.md
index a0e31055d..66f7f473d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2628 symbols · 63 files"]
+    n_bkit_core_engine_commands["commands<br/>2630 symbols · 63 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 6d97ee56b..9fe2e7a16 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2628 symbols · 63 files"]
+    n_bkit_core_engine_commands["commands<br/>2630 symbols · 63 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -272,7 +272,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>8 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>99 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>108 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
@@ -301,7 +301,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>64 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_runtime["runtime<br/>32 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_runtime["runtime<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>44 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
@@ -356,11 +356,11 @@ flowchart LR
     end
   end
   nscripts_harvest["scripts/harvest<br/>182 symbols · 3 files"]
-  n_bkit_core_engine_commands_workflow_branches -->|132| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|85| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|87| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_worktrees -->|60| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
@@ -392,13 +392,13 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_checks_tips_catalogue -->|23| n_bkit_core_engine_checks_tips_detect
+  n_bkit_core_engine_commands_workflow_locks -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
   n_bkit_core_engine_checks_before_index -->|21| n_bkit_core_engine_checks_before_repo
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
-  n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
   n_bkit_core_engine_shared_chats -->|20| n_bkit_core_engine_shared_json
@@ -414,7 +414,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_checks_before_repo -->|18| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_runtime -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_tests_base -->|18| n_bkit_core_engine_commands_lib
@@ -427,6 +426,7 @@ flowchart LR
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
+  n_bkit_core_engine_commands_workflow_runtime -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_install_modules_core -->|16| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_install_write -->|16| n_bkit_core_engine_install_managed_block
