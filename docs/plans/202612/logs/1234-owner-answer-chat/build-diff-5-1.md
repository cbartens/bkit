diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 71045110f..0baafac84 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -484,7 +484,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; the owner-answer ask (`decisions apply --by=owner`, eight generated `permissions.ask` rows) fires in every mode on Claude and Cursor; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer (`decisions apply --by=owner`) → the generated Claude Code `permissions.ask` rows and OpenCode `"ask"` globs each start with a bkit program form; an ask in every mode on Claude; on Cursor the hook asks in a direct chat and a workflow and refuses in a bkit-manage run, but Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`; a hard deny in a bkit-manage run on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/core/.cursor/hooks/bkit-guardrails.cjs b/.bkit/core/.cursor/hooks/bkit-guardrails.cjs
index 64fe9cb39..06ae47e41 100644
--- a/.bkit/core/.cursor/hooks/bkit-guardrails.cjs
+++ b/.bkit/core/.cursor/hooks/bkit-guardrails.cjs
@@ -112,7 +112,9 @@ function decideShell(cmd, hookCtx, session) {
       return deny(`Blocked: ${v.what} is denied by bkit Cursor guardrails.`, advice.text);
     case "ask":
       return ask(
-        `bkit Cursor guardrails: confirm this production command (${v.what}).`,
+        v.id === "decisions-apply-owner"
+          ? `bkit Cursor guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it.`
+          : `bkit Cursor guardrails: confirm this production command (${v.what}).`,
         advice.text,
       );
     default:
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index c8e9e81d4..c8144b6f1 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -1428,6 +1428,9 @@ it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and m
       );
     }
   }
+  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
+    classifyShell: Classify;
+  };
   // Cursor's managed-run verdict is the hard refusal; its chat verdict stays an ask
   expect(classifyShell(OWNER_APPLY_LITERAL, "cursor", guardedCtx(tmp, "managed"))).toMatchObject({
     tier: "deny",
@@ -1438,9 +1441,6 @@ it("decisions apply --by=owner asks on Claude and Cursor in chat, workflow and m
     id: "decisions-apply-owner",
   });
   // the managed-run ask on Claude names the owner-apply row
-  const { classifyShell } = loadParts(TIER_PARTS, ["classifyShell"]) as {
-    classifyShell: Classify;
-  };
   expect(classifyShell(OWNER_APPLY_LITERAL, "claude", guardedCtx(tmp, "managed"))).toMatchObject({
     tier: "ask",
     id: "decisions-apply-owner",
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 38d45bbee..fbbe45f07 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10048,6 +10048,17 @@ Blocked: ${v.what} is denied by bkit Cursor guardrails.
 bkit Cursor guardrails: confirm this production command (${v.what}).
 ```
 
+### guardrails-cursor-owner-ask
+
+- hook: Guardrails
+- fires: `bkit decisions apply --by=owner` in a direct chat or a workflow, the line the human sees
+- hosts: Cursor
+- source: `.bkit/core/.cursor/hooks/bkit-guardrails.cjs` `decideShell`
+
+```text
+bkit Cursor guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it.
+```
+
 ### guardrails-key-read
 
 - hook: Guardrails
@@ -10077,7 +10088,7 @@ Prefer direnv or documented non-secret examples.
 ### guardrails-decisions-owner
 
 - hook: Guardrails
-- fires: `bkit decisions apply --by=owner` in a bkit-manage run on a host that cannot prompt (Codex, OpenCode, Antigravity), as the fix text of a deny
+- fires: `bkit decisions apply --by=owner` in a bkit-manage run on Cursor, Codex, OpenCode or Antigravity, as the fix text of a deny
 - hosts: All five
 - source: `.bkit/core/hooks/guardrails-tiers.js` `classifyShell`
 
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index 47c2d2b68..975a16003 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -484,7 +484,7 @@ Hooks add text to an agent's context mid-run. The text reaches every agent and s
 | --- | --- | --- | --- | --- |
 | GateGuard | First edit per (session, agent, file); only a file under the repo-root `tmp/` or in a system temp folder gets no checklist; any other path outside the repository keeps it | First touch → investigation checklist (file read, callers, symbols, contracts, conventions, instructions quoted); new file → reuse-over-duplicate checklist; gate-config path → fix-code-not-gate advisory; `docs/**.md` (not `docs/plans/`) → density advisory appended | All five | `.bkit/core/hooks/gateguard-engine.js` |
 | ReadGuard | Repeat read of an unchanged line range, same agent | Use-earlier-output note; re-read only if the output left context | All five | `.bkit/core/hooks/readguard-engine.js` |
-| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; the owner-answer ask (`decisions apply --by=owner`, eight generated `permissions.ask` rows) fires in every mode on Claude and Cursor; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
+| Guardrails | Hard-deny tier (force push, `--no-verify`, `sudo` / `doas`, `rm -rf` on `/` / `~` / `$HOME`, `chmod -R 777 /`, private-key content exposure, work that would be lost for good); production tier (`main`, release tags, `gh release create` / `gh release delete`, `gh pr merge`); refused-once tier (recoverable git changes, `brew install`, `bkit tests jump`, shell secret read of `.env` / `.env.*`, private-key files, unlisted `curl` / `wget` host); shell edit by a known writer (`sed -i`, `tee`, redirect into a source file) | Hard deny → refusal with the reason, the command does not run (all five). Refused once → the first call is refused with the reason and the identical retry by the same agent runs, logged privately for the manager (all five). Production → an ask (`permissionDecision: "ask"` on Claude, `ask` on Cursor), only in a direct chat; production is a hard deny in a `/bkit-*` workflow, a bkit-manage run and on Codex, OpenCode and Antigravity. Owner answer (`decisions apply --by=owner`) → the generated Claude Code `permissions.ask` rows and OpenCode `"ask"` globs each start with a bkit program form; an ask in every mode on Claude; on Cursor the hook asks in a direct chat and a workflow and refuses in a bkit-manage run, but Cursor runs no bkit hook while `.cursor/hooks.json` names `sessionStop`; a hard deny in a bkit-manage run on Codex, OpenCode and Antigravity. Private-key content exposure → hard deny on every host (not verified on a real Codex host). Shell edit → advisory naming the bypassed gate (a first-call hold with an identical-retry pass on OpenCode and Antigravity) | All five | `.bkit/core/hooks/guardrails-advice.js` (`composeAdvice`), `.bkit/core/hooks/guardrails-tiers.js` (`classifyShell`), `.bkit/core/hooks/guardrails-deny.js`, `.bkit/core/hooks/guardrails-shell.js` (shell-edit advisory) |
 
 - **Never a must-do:** hook text is advisory and fails open. The guardrails deny tier refuses the command, but it fails open too. It never fires on an untrusted Codex `.codex/` layer, and it arrives after the edit on OpenCode. A prompt instruction that must hold stays in the prompt.
 
diff --git a/.bkit/version b/.bkit/version
index c38853807..936afd3f7 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -209,7 +209,7 @@
     ".bkit/install.md": "40e27ea41e0847f0e3f8e4725e76f7b15a0d83c51ce3911846c85b12b306000e",
     ".bkit/jsonl.md": "60052792d849cfd4731714c21e04012dcd6d6d5b3fe8c3a2bb66302d9ee983ab",
     ".bkit/providers.md": "03d7cd3025518275e4ea602bdd99337b55a507b5faf7d3cbd4851342203a9d68",
-    ".bkit/prompts.md": "2d50e4de69c3761013ce07de577b2d95e94200b2c0da69aad28bef5aa9f8c0c6",
+    ".bkit/prompts.md": "3628b208a3f642b32639896fcfe33bfda925efd8ac29b119cbf45b66abaf3c6f",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
     ".bkit/workflows.md": "ca4f07f12b0b1137ceb0a5de27248490910c50419ff17a39883ecb62fbbb37dc",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
@@ -220,7 +220,7 @@
     ".codex/hooks/bkit-gateguard.cjs": "6c0ecdd4ad8b803bf2f0d28b3037fa8ea029cd765b7ae82f943b8865413a1e10",
     ".codex/hooks/bkit-guardrails.cjs": "235f1238b1502097f68068d7ba364c74daf58378a5011549fb2f5a8156af92ca",
     ".cursor/hooks/bkit-gateguard.cjs": "d3f5d19cee40c8e03666f8c902de6cfdcef14262c7d4d7bab82c2907453f9469",
-    ".cursor/hooks/bkit-guardrails.cjs": "b0f3a46369ac3426b65aedd2d3c03667c07b4908af2720b15bb175b5e2b2b49f",
+    ".cursor/hooks/bkit-guardrails.cjs": "1a8261d5990f73647676a4c07ac39000ac7810b2e2180af4e55f292672991b9a",
     ".cursor/hooks/bkit-preflight.sh": "5e733a3e7b2433968b3af43fb8c942e3f16e10f1476a7fe3f60ab856d8190314",
     ".opencode/plugin/bkit-gateguard.js": "6c914c24a3a654d58b75ebbb03ff372692eddcf266294ba28becc007532384ea",
     ".bkit/LICENSE.md": "d17aa8e9fd138c3656be530cc487460a56a27294659b035db62f40bd1d118cfd",
diff --git a/.cursor/hooks/bkit-guardrails.cjs b/.cursor/hooks/bkit-guardrails.cjs
index ae137d3b6..8cb0bb9e4 100644
--- a/.cursor/hooks/bkit-guardrails.cjs
+++ b/.cursor/hooks/bkit-guardrails.cjs
@@ -5092,7 +5092,9 @@ function decideShell(cmd, hookCtx, session) {
       return deny(`Blocked: ${v.what} is denied by bkit Cursor guardrails.`, advice.text);
     case "ask":
       return ask(
-        `bkit Cursor guardrails: confirm this production command (${v.what}).`,
+        v.id === "decisions-apply-owner"
+          ? `bkit Cursor guardrails: this command records an answer as the owner (${v.what}). Only the owner approves it.`
+          : `bkit Cursor guardrails: confirm this production command (${v.what}).`,
         advice.text,
       );
     default:
diff --git a/DETAILS.md b/DETAILS.md
index 1e6694a84..340581c60 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -350,7 +350,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2763 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>530 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>533 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
diff --git a/docs/capabilities.md b/docs/capabilities.md
index bbf951c10..118851575 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -128,7 +128,7 @@ flowchart LR
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
     n_bkit_core_engine_commands["commands<br/>2763 symbols · 65 files"]
-    n_bkit_core_engine_install["install<br/>530 symbols · 22 files"]
+    n_bkit_core_engine_install["install<br/>533 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>316 symbols · 14 files<br/>1 open finding"]
@@ -334,7 +334,7 @@ flowchart LR
       end
       n_bkit_core_engine_install_network_allowlist["network-allowlist<br/>6 symbols · 1 files"]
       n_bkit_core_engine_install_project_docs["project-docs<br/>68 symbols · 1 files"]
-      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>83 symbols · 1 files"]
+      n_bkit_core_engine_install_shell_permissions["shell-permissions<br/>86 symbols · 1 files"]
       n_bkit_core_engine_install_template_copies["template-copies<br/>18 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
