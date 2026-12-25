diff --git a/DETAILS.md b/DETAILS.md
index ed572ce53..800730f10 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -350,7 +350,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>371 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>583 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 1b33538b5..641fabd61 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>371 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2767 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>583 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>580 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>320 symbols · 14 files<br/>1 open finding"]
@@ -234,7 +234,7 @@ flowchart LR
     n_bkit_core_engine_install_manifest[".bkit/core/engine/install/manifest<br/>35 symbols · 1 files"]
     n_bkit_core_engine_install_modules_index[".bkit/core/engine/install/modules/index<br/>13 symbols · 1 files"]
     n_bkit_core_engine_install_version_file[".bkit/core/engine/install/version-file<br/>19 symbols · 1 files"]
-    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>60 symbols · 1 files"]
+    n_bkit_core_engine_install_write[".bkit/core/engine/install/write<br/>57 symbols · 1 files"]
     n_bkit_core_engine_shared_package_roots[".bkit/core/engine/shared/package-roots<br/>16 symbols · 1 files"]
   end
   subgraph gncustom_telemetry["Telemetry"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 6c8c48513..c00cb35e0 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -884,3 +884,4 @@
 {"schema":3,"ts":1798088213992,"firstTs":1798088213992,"updates":1,"kind":"deferral","key":"1234-codex-prompt-rule-reload-during-chat-not-checked","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1234","docs/plans/202612/logs/1234-owner-answer-hosts/build-challenge-1-r2.md",".bkit/core/hooks/guardrails-tiers.js"],"reason":"low-severity","status":"OPEN","severity":"LOW","type":"issue","category":"security","summary":"Not checked: whether Codex loads a new `.codex/rules/bkit.rules` during a chat.","description":"The LOW finding of the second bug review. The guard reads the rule from disk on each call. If the owner runs `bkit upgrade` and retries in the same chat, and Codex loads rules only at chat start, the owner answer could run with no prompt. The refusal already says to start a new chat.","remediation":"Add the rule during a Codex chat, run an owner answer that names a missing decision file, and see whether Codex prompts."}
 {"schema":3,"ts":1798088213995,"firstTs":1798088213995,"updates":1,"kind":"deferral","key":"1234-grok-invalid-toml-config-accepted-by-merge","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"chat"},"references":["1234","docs/plans/202612/logs/1234-owner-answer-hosts/build-challenge-2-r2.md",".bkit/core/engine/install/shell-permissions.ts"],"reason":"low-severity","status":"OPEN","severity":"LOW","type":"issue","category":"correctness","summary":"bkit's reader of `.grok/config.toml` accepts some invalid TOML values, such as `x = True`, and `bkit check` then reports no problem.","description":"A LOW finding of the second security review, not proven on Grok. If Grok ignores a whole config that is not valid TOML, bkit's `ask` rows in it would not apply and nothing would say so.","remediation":"Check what Grok does with such a file. If it ignores the file, refuse bare-word values other than `true`, `false`, numbers and dates."}
 {"schema":3,"ts":1798107971027,"firstTs":1797153731673,"updates":4,"kind":"deferral","key":"1198-cursor-hooks-sessionstop-event-unknown","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build:tasks"},"references":["#1289 — Cursor ignores all bkit hooks: hooks.json uses unknown sessionStop","https://github.com/cbartens/bkit/issues/1289","1198",".bkit/shared/.cursor/hooks.json:7",".bkit/core/.bkit/providers.md § Guardrails (Cursor IDE 3.35.11 field test)"],"type":"issue","category":"correctness","severity":"HIGH","reason":"scope-declared","status":"CLOSED","summary":"The shipped `.bkit/shared/.cursor/hooks.json` registers the unknown `sessionStop` event, so Cursor IDE rejects the whole file and runs no bkit Cursor hook.","description":".bkit/shared/.cursor/hooks.json registers a sessionStop hook. The current Cursor hooks page lists 21 events, including sessionEnd but not sessionStop. The Cursor IDE 3.35.11 field test recorded in .bkit/core/.bkit/providers.md § Guardrails shows Cursor rejects the whole .cursor/hooks.json because of the unknown sessionStop event, so no .cursor/hooks/ hook runs; with sessionStop renamed to sessionEnd all 7 hooks load. Found during the 1198 design review, unrelated to compaction. Tracked by #1289, which also covers the upgrade path for consumers that already hold the key.","remediation":"Fix under #1289: rename the registration to sessionEnd in the template and its tests and docs, and remove the old key from consumers' files on upgrade.","resolution":"Fixed under #1289: the template names sessionEnd, upgrade removes the old echo entry, and bkit check reports unknown Cursor event keys."}
+{"schema":3,"ts":1798153375221,"firstTs":1798153375221,"updates":1,"kind":"deferral","key":"1289-live-cursor-checks-deferred-to-owner-use","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build:tasks"},"references":["1289","719-live-checks-deferred-to-owner-use","https://github.com/cbartens/bkit/issues/1289#issuecomment-8036923555","https://github.com/cbartens/bkit/issues/1282#issuecomment-7879524096","Q126"],"type":"issue","category":"testing","severity":"MEDIUM","reason":"hard-blocked","status":"OPEN","summary":"Live Cursor checks of the fixed hooks.json and of the owner-answer refusal are left to the owner's own use.","description":"Blocked by the need for a person at Cursor's approval card: an agent cannot click Allow or Run Everything in Cursor. Two live checks remain. (1) Open a consumer repo in Cursor IDE, confirm Customize -> Hooks lists all 7 bkit hooks from .cursor/hooks.json and that git push --force is hard-denied. (2) Run the six owner-answer probes from #1282 comment 7879524096 in Cursor IDE and Cursor CLI, in a managed run and in a plain chat, also under Run Everything. Until then Cursor's row in the owner-answer verification record says not run, and ownerPromptGap in .bkit/core/hooks/guardrails-tiers.js keeps refusing the owner-answer command on Cursor in a managed run. Owner decision Q126 D, 2026-12-24.","remediation":"Owner runs both checks. If the probes show Cursor can carry the owner answer, edit ownerPromptGap in .bkit/core/hooks/guardrails-tiers.js under #1234 and replace the not-run verdict in .bkit/core/.bkit/providers.md."}
