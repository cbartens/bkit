diff --git a/.bkit/core/engine/commands/workflow/junit.test.ts b/.bkit/core/engine/commands/workflow/junit.test.ts
index 0751f9e1f..8b398ec60 100644
--- a/.bkit/core/engine/commands/workflow/junit.test.ts
+++ b/.bkit/core/engine/commands/workflow/junit.test.ts
@@ -432,7 +432,7 @@ describe("underTestsLock", () => {
     });
     expect(dbLock.lockWaitMs).toBe(0);
     expect(dbLock.slots).toBeNull();
-    expect(dbLock.lock).toBeNull();
+    expect(dbLock.lock).toBe("gate");
 
     const unnamedLock = underTestsLock((lockEnv) => {
       fs.writeFileSync(
diff --git a/DETAILS.md b/DETAILS.md
index 38a897b01..b090b969c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2543 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2545 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 9c5f1abd3..0bcca4932 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2543 symbols · 61 files"]
+    n_bkit_core_engine_commands["commands<br/>2545 symbols · 61 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>283 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -288,7 +288,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_issues["issues<br/>50 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_junit["junit<br/>37 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_junit["junit<br/>38 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>148 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
@@ -314,7 +314,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>122 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>123 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>91 symbols · 1 files"]
       end
     end
@@ -367,8 +367,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_decisions -->|41| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_tests_base -->|38| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_steps -->|37| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_tests_base -->|36| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
@@ -380,9 +380,9 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
@@ -419,6 +419,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_junit -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
@@ -433,7 +434,6 @@ flowchart LR
   n_bkit_core_engine_commands_ci_ci -->|15| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_install_uninstall -->|15| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_fids -->|15| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_junit -->|15| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|15| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_roadmap -->|15| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|15| n_bkit_core_engine_commands_workflow_status
@@ -454,6 +454,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
+  n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
@@ -465,7 +466,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_open_decision -->|12| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_commands_workflow_time_split
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_ledgers
@@ -561,6 +561,7 @@ flowchart LR
   n_bkit_core_engine_commands_stats -->|7| n_bkit_core_engine_commands_analysis
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_shared_package_manager
   n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_locks
+  n_bkit_core_engine_commands_workflow_branches -->|7| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_challenge -->|7| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_counters -->|7| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_commands_workflow_status
@@ -1015,6 +1016,7 @@ flowchart LR
   linkStyle 267 stroke:#59636e80,stroke-width:2px
   linkStyle 268 stroke:#59636e80,stroke-width:2px
   linkStyle 269 stroke:#59636e80,stroke-width:2px
+  linkStyle 270 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
