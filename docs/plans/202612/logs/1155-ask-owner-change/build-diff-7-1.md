diff --git a/DETAILS.md b/DETAILS.md
index 6bca4fd55..34791bf4d 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2478 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2484 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -355,8 +355,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|562| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|570| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|478| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 33b325f59..3f87dc33a 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>347 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2478 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2484 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,8 +134,8 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|562| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|477| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|570| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|478| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|160| n_bkit_core_engine_shared
@@ -306,13 +306,13 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_summary["summary<br/>43 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>31 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tests["tests<br/>160 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tests["tests<br/>163 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_base["tests-base<br/>39 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>118 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>88 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>91 symbols · 1 files"]
       end
     end
     subgraph gn_bkit_core_engine_install[".bkit/core/engine/install"]
@@ -356,7 +356,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|84| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_worktrees -->|55| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_prs -->|52| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
@@ -371,8 +371,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests_base -->|32| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_branches -->|28| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
@@ -566,6 +566,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_summary -->|7| n_bkit_core_engine_commands_workflow_plans
   n_bkit_core_engine_commands_workflow_tasks -->|7| n_bkit_core_engine_commands_workflow_open_decision
+  n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_tests -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_workflows -->|7| n_bkit_core_engine_commands_workflow_summary
@@ -603,7 +604,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_shared_json
+  n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_commands_workflow_tests_jump
   n_bkit_core_engine_commands_workflow_tracker -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_workflows -->|6| n_bkit_core_engine_commands_workflow_prs
@@ -958,7 +959,7 @@ flowchart LR
   linkStyle 221 stroke:#59636eb3,stroke-width:3px
   linkStyle 222 stroke:#59636eb3,stroke-width:3px
   linkStyle 223 stroke:#59636eb3,stroke-width:3px
-  linkStyle 224 stroke:#59636e80,stroke-width:2px
+  linkStyle 224 stroke:#59636eb3,stroke-width:3px
   linkStyle 225 stroke:#59636e80,stroke-width:2px
   linkStyle 226 stroke:#59636e80,stroke-width:2px
   linkStyle 227 stroke:#59636e80,stroke-width:2px
@@ -999,6 +1000,7 @@ flowchart LR
   linkStyle 262 stroke:#59636e80,stroke-width:2px
   linkStyle 263 stroke:#59636e80,stroke-width:2px
   linkStyle 264 stroke:#59636e80,stroke-width:2px
+  linkStyle 265 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
