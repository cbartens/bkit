diff --git a/.bkit/core/.bkit/providers.md b/.bkit/core/.bkit/providers.md
index 614b1ab1c..fcf29e9f0 100644
--- a/.bkit/core/.bkit/providers.md
+++ b/.bkit/core/.bkit/providers.md
@@ -502,11 +502,11 @@ Uninstall strips the block and leaves the consumer's driver working. `bkit-guard
 - Claude: a subagent shares its parent's `session_id`. Its `agent_id` keys its own dedup, so it gets its own checklist.
 - Codex: tool payloads carry the parent's `session_id` inside a subagent, plus the subagent's own `agent_id` and `agent_type` (measured on Codex CLI 0.179.0 with a `spawn_agent` subagent: the parent's payload has neither field, the subagent's `agent_id` and `transcript_path` stay the same across its calls, `turn_id` is per turn and is not used). The hold and dedup keys use `agent_id`.
 - Antigravity: each `invoke_subagent` child runs in its own fresh conversation (`conversationId`), so it gets its own checklist.
-- Cursor: no subagent marker. No Cursor `Task` probe has run (the `cursor-agent` binary here is Grok Build 2.0.25, not Cursor IDE), so Cursor holds stay keyed on the conversation.
+- Cursor: a `Task` subagent's own hook calls carry their own `conversation_id` and `session_id`, different from the parent's, plus `parent_agent_id` (§ Subagent payload probes). The hold key `session_id || conversation_id` therefore already gives a subagent its own checklist and its own refused-once hold, with no extra field.
 - OpenCode: a subagent runs in its own session.
 - Antigravity App `/swarm` workers run no bkit hook at all (§ Antigravity).
 
-On Cursor a subagent editing a file its parent already touched gets no checklist.
+On Cursor a subagent editing a file its parent already touched gets its own checklist, because its conversation id differs from the parent's.
 
 **Deny mode, per host:**
 
@@ -599,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 - Codex has no read tool, so it tracks shell reads only.
 - Cursor runs `.cursor/hooks/bkit-readguard.cjs` only once `.cursor/hooks.json` loads, and on Grok Build only with `cursor_hook_entries` on (§ Guardrails). In a repo that also installs Claude, Cursor shows the note from the `.claude/settings.json` hook instead.
-- Codex payloads carry a subagent's own `agent_id`, so its read log is separate. Cursor tool payloads carry no subagent id, so a Cursor subagent can be told about its parent's read; the note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
+- Codex payloads carry a subagent's own `agent_id`, so its read log is separate. A Cursor subagent's payloads carry their own `conversation_id`, so its read log is separate too (§ Subagent payload probes). On Antigravity each `invoke_subagent` call gets its own `conversationId`.
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
 
diff --git a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
index ddfc1e98f..2f44b47f6 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts
@@ -659,6 +659,37 @@ describe("cursor guardrails.cjs — read", () => {
   });
 });
 
+describe("cursor guardrails.cjs — subagent holds", () => {
+  it("a subagent's first cat .env is held after the parent's hold", () => {
+    // Field shapes from the live Cursor probe (providers.md § Subagent payload probes):
+    // a Task subagent's shell calls carry their own conversation_id and session_id,
+    // plus parent_agent_id = the parent's id; the parent's calls carry no parent_agent_id.
+    const parentId = `parent-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    const subId = `sub-${process.pid}-${Math.random().toString(36).slice(2)}`;
+    const parent = {
+      command: "cat .env",
+      cwd: GENERATED,
+      conversation_id: parentId,
+      session_id: parentId,
+      generation_id: parentId,
+    };
+    const sub = {
+      command: "cat .env",
+      cwd: GENERATED,
+      conversation_id: subId,
+      session_id: subId,
+      generation_id: parentId,
+      parent_agent_id: parentId,
+    };
+    const parentFirst = run(parent);
+    expect(parentFirst.permission).not.toBe("allow");
+    const subFirst = run(sub);
+    expect(subFirst.permission).toBe(parentFirst.permission);
+    expect(run(sub).permission).toBe("allow");
+    expect(run(parent).permission).toBe("allow");
+  });
+});
+
 // ---------------------------------------------------------------------------
 // Shell edit advice — known writers only. A command warns when it matches the known-writers
 // table (`KNOWN_WRITERS`) and names each literal target; every other command is silent.
diff --git a/.bkit/providers.md b/.bkit/providers.md
index ddc85cdb0..8385e8bb0 100644
--- a/.bkit/providers.md
+++ b/.bkit/providers.md
@@ -502,11 +502,11 @@ Uninstall strips the block and leaves the consumer's driver working. `bkit-guard
 - Claude: a subagent shares its parent's `session_id`. Its `agent_id` keys its own dedup, so it gets its own checklist.
 - Codex: tool payloads carry the parent's `session_id` inside a subagent, plus the subagent's own `agent_id` and `agent_type` (measured on Codex CLI 0.179.0 with a `spawn_agent` subagent: the parent's payload has neither field, the subagent's `agent_id` and `transcript_path` stay the same across its calls, `turn_id` is per turn and is not used). The hold and dedup keys use `agent_id`.
 - Antigravity: each `invoke_subagent` child runs in its own fresh conversation (`conversationId`), so it gets its own checklist.
-- Cursor: no subagent marker. No Cursor `Task` probe has run (the `cursor-agent` binary here is Grok Build 2.0.25, not Cursor IDE), so Cursor holds stay keyed on the conversation.
+- Cursor: a `Task` subagent's own hook calls carry their own `conversation_id` and `session_id`, different from the parent's, plus `parent_agent_id` (§ Subagent payload probes). The hold key `session_id || conversation_id` therefore already gives a subagent its own checklist and its own refused-once hold, with no extra field.
 - OpenCode: a subagent runs in its own session.
 - Antigravity App `/swarm` workers run no bkit hook at all (§ Antigravity).
 
-On Cursor a subagent editing a file its parent already touched gets no checklist.
+On Cursor a subagent editing a file its parent already touched gets its own checklist, because its conversation id differs from the parent's.
 
 **Deny mode, per host:**
 
@@ -599,7 +599,7 @@ It is fail-open and never blocks. The log lives in per-user OS temp (`bkit-readg
 
 - Codex has no read tool, so it tracks shell reads only.
 - Cursor runs `.cursor/hooks/bkit-readguard.cjs` only once `.cursor/hooks.json` loads, and on Grok Build only with `cursor_hook_entries` on (§ Guardrails). In a repo that also installs Claude, Cursor shows the note from the `.claude/settings.json` hook instead.
-- Codex payloads carry a subagent's own `agent_id`, so its read log is separate. Cursor tool payloads carry no subagent id, so a Cursor subagent can be told about its parent's read; the note's re-read clause covers it. On Antigravity each `invoke_subagent` call gets its own `conversationId`.
+- Codex payloads carry a subagent's own `agent_id`, so its read log is separate. A Cursor subagent's payloads carry their own `conversation_id`, so its read log is separate too (§ Subagent payload probes). On Antigravity each `invoke_subagent` call gets its own `conversationId`.
 - Antigravity and OpenCode 2.0 never reset on a summary. The same clause covers it.
 - OpenCode's note arrives with the repeated read, not before it. Antigravity's note costs one extra call (the retry).
 
diff --git a/.bkit/version b/.bkit/version
index 024dc31a0..3f519fc58 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -208,7 +208,7 @@
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "5f18e95edb30fbaeb20b0a35cc6ed392446668b8bdad7ed738a0848abeb24e26",
     ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
-    ".bkit/providers.md": "48ca6bafbb30a636c741e63573d386c655ded0e1411f22a259e0b72313e72f80",
+    ".bkit/providers.md": "36559ccbd848acbba3b43f8a64cbd5fddaa424243292e5bc9c3027f6403afb39",
     ".bkit/prompts.md": "78ba15e398dcd0b88e1458f9b9392f4b1ffed47a5133b042ce2cf8b022b3ec7d",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
     ".bkit/workflows.md": "570eadb9c1298117f3bcb6c69a119333dce05c82f759491185afd87aed7bbcc8",
