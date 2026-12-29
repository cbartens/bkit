diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index c5aea67d6..351ce3e7e 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -68,7 +68,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (prior phase label persists, additive):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 9fe392682..80674127f 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -93,7 +93,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 05f599a7d..eabed6ac4 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -72,7 +72,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index c9ad6745b..5b5422fe6 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -59,7 +59,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index a7f0a6f35..50d46d422 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -59,7 +59,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 5d8bb54fa..4645df93b 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -58,7 +58,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index f74cceafc..d16926a62 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -70,7 +70,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (prior phase label persists, additive):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index bab187cda..3526d1779 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -94,7 +94,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index fc2d5cfcf..de53361d6 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -73,7 +73,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 5683e2d80..a71c4819d 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -60,7 +60,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 46eb1f359..291a45753 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -60,7 +60,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index cfabe6eac..e6886b660 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -59,7 +59,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index dcbdab317..6e0f034ae 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -63,6 +63,8 @@ All three preserve the generated h6 marker on the tested bodies. Repeated reads
 
 ## Marker contract
 
+Label replacement and unavailable-label fallback follow `.bkit/workflows.md` § Tracker Integration; each workflow's **Labels** header carries the provider call.
+
 Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.
 
 In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index d4fe83f0d..7369fb7cd 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1450,6 +1450,8 @@ Phase labels carry the `bkit:` namespace, so they cannot clash with consumer lab
 
 Close keeps the phase label and sets the review status. Independent `next:*` labels identify issues waiting for another workflow, including completed phases. Bare `/bkit-auto` keeps `bkit:*` precedence over `next:*`; queue labels are tracker and board filters.
 
+When `issues labels --write` or `workflows fail --post` cannot read current labels and has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case, while retaining state and board fallback. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
+
 <!-- prettier-ignore -->
 | Transition | Queue intent |
 | --- | --- |
diff --git a/.bkit/core/engine/commands/workflow/issues.test.ts b/.bkit/core/engine/commands/workflow/issues.test.ts
index c82c1a194..47eb0d77d 100644
--- a/.bkit/core/engine/commands/workflow/issues.test.ts
+++ b/.bkit/core/engine/commands/workflow/issues.test.ts
@@ -138,6 +138,7 @@ async function checkNextProviderWrites() {
         },
       });
       const calls: Array<{
+        id?: number;
         query?: string;
         variables?: { input?: Record<string, unknown> };
         method?: string;
@@ -193,17 +194,17 @@ async function checkNextProviderWrites() {
                     {
                       type: "text",
                       text: JSON.stringify(
-                        name === "executeRead"
-                          ? {
-                              fields: { labels: current },
-                              transitions: [{ id: "review-id", to: { name: "In Review" } }],
-                            }
-                          : {},
+                        name === "getJiraIssue"
+                          ? { fields: { labels: current } }
+                          : name === "executeRead" &&
+                              request.params?.arguments?.name === "listJiraIssueTransitions"
+                            ? { transitions: [{ id: "review-id", to: { name: "In Review" } }] }
+                            : {},
                       ),
                     },
                   ],
                 };
-          return new Response(JSON.stringify({ jsonrpc: "2.0", id: calls.length, result }), {
+          return new Response(JSON.stringify({ jsonrpc: "2.0", id: request.id, result }), {
             headers: { "content-type": "application/json", "mcp-session-id": "fixture" },
           });
         }),
@@ -1981,7 +1982,130 @@ describe("bkit issues related", () => {
   });
 });
 
+function deniedLabelReadFetch(jiraCalls: string[]) {
+  return vi.fn(async (_url: string, init: RequestInit) => {
+    const request = JSON.parse(String(init.body)) as {
+      id?: number;
+      method?: string;
+      params?: { name: string };
+    };
+    if (request.method === "initialize")
+      return new Response(
+        JSON.stringify({
+          jsonrpc: "2.0",
+          id: request.id,
+          result: { protocolVersion: "2025-06-18", capabilities: {} },
+        }),
+        { headers: { "content-type": "application/json", "mcp-session-id": "fixture" } },
+      );
+    if (request.method === "notifications/initialized") return new Response(null, { status: 202 });
+    if (request.params) jiraCalls.push(request.params.name);
+    return new Response("denied", { status: 403 });
+  });
+}
+
 describe("bkit issues labels --write", () => {
+  it("withholds replacement labels after a failed authoritative read, including explicit clearing", async () => {
+    const key = process.env.BKIT_LINEAR_API_KEY;
+    const jiraKey = process.env.BKIT_JIRA_API_KEY;
+    const originalPath = process.env.PATH;
+    process.env.BKIT_LINEAR_API_KEY = "fixture";
+    process.env.BKIT_JIRA_API_KEY = "fixture";
+    const jiraCalls: string[] = [];
+    const fetch = deniedLabelReadFetch(jiraCalls);
+    vi.stubGlobal("fetch", fetch);
+    try {
+      for (const [tracker, issue, state] of [
+        ["github", "12", null],
+        ["linear", "ENG-12", "In Review"],
+        ["jira", "ENG-12", "In Review"],
+      ] as const) {
+        const cwd = dir({
+          tracker: {
+            default: tracker,
+            github: { project: false },
+            linear: { progress: "In Review", review: "In Review" },
+            jira: {
+              site: "https://tracker.example",
+              project: "ENG",
+              progress: "In Review",
+              review: "In Review",
+            },
+          },
+        });
+        const bin = path.join(cwd, "bin");
+        fs.mkdirSync(bin);
+        fs.writeFileSync(path.join(bin, "gh"), '#!/bin/sh\necho "HTTP 403" >&2\nexit 1\n', {
+          mode: 0o755,
+        });
+        process.env.PATH = `${bin}:${originalPath}`;
+        for (const transition of ["--next=build", "--next=none", "--phase=build", "--failed=on"]) {
+          const result = await run(cwd, [
+            "issues",
+            "labels",
+            "--write",
+            transition,
+            "--board=review",
+            `--issue=${issue}`,
+            "--owner-repo=o/r",
+          ]);
+          expect(result.code).toBe(0);
+          expect(result.json).toMatchObject({
+            labels: null,
+            add: [],
+            remove: [],
+            changed: false,
+            trackerState: state,
+            tracker: { done: false, reason: "scope" },
+          });
+        }
+      }
+      expect(jiraCalls).toEqual(Array(4).fill("getJiraIssue"));
+    } finally {
+      vi.unstubAllGlobals();
+      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
+      restoreQueueEnvironment("BKIT_JIRA_API_KEY", jiraKey);
+      restoreQueueEnvironment("PATH", originalPath);
+    }
+  });
+
+  it("retains an authoritative replacement after a successful read and failed write", async () => {
+    const key = process.env.BKIT_LINEAR_API_KEY;
+    process.env.BKIT_LINEAR_API_KEY = "fixture";
+    const current = ["customer", "bkit:plan", "bkit:auto", "next:ship"];
+    const fetch = vi
+      .fn()
+      .mockResolvedValueOnce(
+        new Response(
+          JSON.stringify({
+            data: { issue: { labels: { nodes: current.map((name) => ({ name })) } } },
+          }),
+        ),
+      )
+      .mockResolvedValueOnce(new Response("denied", { status: 403 }));
+    vi.stubGlobal("fetch", fetch);
+    try {
+      const result = await run(dir({ tracker: { default: "linear" } }), [
+        "issues",
+        "labels",
+        "--write",
+        "--next=none",
+        "--board=review",
+        "--issue=ENG-12",
+      ]);
+      expect(result.json).toMatchObject({
+        labels: ["customer", "bkit:plan", "bkit:auto"],
+        remove: ["next:ship"],
+        trackerState: "In Review",
+        tracker: { done: false, reason: "scope" },
+      });
+      expect(fetch).toHaveBeenCalledTimes(2);
+    } finally {
+      vi.unstubAllGlobals();
+      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
+    }
+  });
+
   const saved = {
     key: process.env.BKIT_LINEAR_API_KEY,
     path: process.env.PATH,
diff --git a/.bkit/core/engine/commands/workflow/issues.ts b/.bkit/core/engine/commands/workflow/issues.ts
index 0feade4b6..ccedc2737 100644
--- a/.bkit/core/engine/commands/workflow/issues.ts
+++ b/.bkit/core/engine/commands/workflow/issues.ts
@@ -407,7 +407,7 @@ function labelsVerb(ctx: RunContext): number | Promise<number> {
 /**
  * `--write`: read the issue's labels, write the transition (and the Linear / Jira
  * state), then move the board item. Each write that fails prints `done: false`
- * with its reason; the workflow sends the printed payload through the MCP instead.
+ * with its reason; unknown labels are null so fallback cannot replace them.
  */
 async function labelsWrite(ctx: RunContext): Promise<number> {
   const { t, board } = labelTransition(ctx);
@@ -435,18 +435,22 @@ async function labelsWrite(ctx: RunContext): Promise<number> {
   const read = await attempt("labels", ctx.log, async () => {
     current = await readLabels(target);
   });
-  const out = transitionOut(ctx, current, t, board);
-  const tracker =
-    "done" in read && !read.done
-      ? read
-      : await attempt("labels", ctx.log, () =>
-          writeLabels(target, {
-            add: out.add,
-            remove: out.remove,
-            labels: out.labels,
-            state: out.trackerState,
-          }),
-        );
+  const readFailed = "done" in read && !read.done;
+  const transition = transitionOut(ctx, current, t, board);
+  const out =
+    readFailed && ctx.flags.label === undefined
+      ? { ...transition, labels: null, add: [], remove: [], changed: false }
+      : transition;
+  const tracker = readFailed
+    ? read
+    : await attempt("labels", ctx.log, () =>
+        writeLabels(target, {
+          add: transition.add,
+          remove: transition.remove,
+          labels: transition.labels,
+          state: transition.trackerState,
+        }),
+      );
   let boardWrite: TrackerOutcome | null = null;
   const project = readBkitConfig(repoRoot(ctx.cwd)).github;
   if (payload !== null && board !== undefined && project.project) {
@@ -1054,7 +1058,8 @@ export const issuesCommand: CommandSpec = {
       output: {
         add: "labels to add",
         remove: "labels to remove",
-        labels: "the full label set to write",
+        labels:
+          "the full label set to write; null after a failed read without --label: omit the fallback label write",
         changed: "whether add or remove is non-empty",
         autoRouteSuffix: `"${AUTO_ROUTE_SUFFIX}" when the label set carries ${AUTO_LABEL}, else ""`,
         trackerState:
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 955e26fd5..c10b08e39 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -4393,7 +4393,59 @@ describe("bkit workflows links", () => {
   });
 });
 
+function failedWriteFetch(readSucceeds: boolean, current: string[]) {
+  return vi.fn(async (_url: string, init: RequestInit) => {
+    const { query } = JSON.parse(String(init.body)) as { query: string };
+    if (
+      readSucceeds &&
+      query.includes("labels") &&
+      !query.includes("comments") &&
+      !query.includes("issueLabels")
+    )
+      return new Response(
+        JSON.stringify({
+          data: { issue: { labels: { nodes: current.map((name) => ({ name })) } } },
+        }),
+      );
+    return new Response("denied", { status: 403 });
+  });
+}
+
 describe("--post on fail / links", () => {
+  it("fail --post fallback withholds unknown labels and retains labels read before a write failure", async () => {
+    process.env.BKIT_LINEAR_API_KEY = "fixture";
+    const current = ["customer", "bkit:build", "bkit:auto", "next:ship"];
+    for (const [readSucceeds, expectedLabels, expectedAdd] of [
+      [false, null, []],
+      [
+        true,
+        ["customer", "bkit:build", "bkit:auto", "bkit:failed", "next:debug"],
+        ["bkit:failed", "next:debug"],
+      ],
+    ] as const) {
+      const cwd = repo();
+      write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
+      vi.stubGlobal("fetch", failedWriteFetch(readSucceeds, current));
+      const result = await run(
+        cwd,
+        wf(
+          "fail",
+          "build",
+          "--post",
+          "--step-number=7",
+          "--step-title=Implement",
+          "--error=fixture",
+          "--next-step=/bkit-debug",
+        ).map((a) => a.replace(`--fid=${FID}`, "--fid=eng-12-fixture")),
+      );
+      expect(result.code, result.err).toBe(0);
+      expect(result.json.labelsWrite).toMatchObject({ done: false, reason: "scope" });
+      expect(result.json.labels).toEqual(expectedLabels);
+      expect(result.json.add).toEqual(expectedAdd);
+      expect(result.json.trackerState).toBe("In Review");
+    }
+  });
+
   const saved = process.env.BKIT_LINEAR_API_KEY;
   afterEach(() => {
     vi.unstubAllGlobals();
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 768a961c1..e58b6212e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -596,8 +596,8 @@ async function failVerb(ctx: RunContext): Promise<number> {
     }).labels;
   };
   const current = list(ctx.flags.label);
-  const labels = failedSet(current);
-  const add = labels.filter((l) => !current.includes(l));
+  let labels: string[] | null = failedSet(current);
+  let add = labels.filter((l) => !current.includes(l));
   const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
 
   // The failure comment, when the step is named.
@@ -642,7 +642,19 @@ async function failVerb(ctx: RunContext): Promise<number> {
         })
       : undefined;
   const labelsWrite =
-    ctx.flags.post === true ? await writeFailedLabels(ctx, fid, failedSet, failedState) : undefined;
+    ctx.flags.post === true
+      ? await writeFailedLabels(ctx, fid, failedSet, failedState, (read) => {
+          if (read === null) {
+            if (ctx.flags.label === undefined) {
+              labels = null;
+              add = [];
+            }
+          } else {
+            labels = failedSet(read);
+            add = labels.filter((label) => !read.includes(label));
+          }
+        })
+      : undefined;
 
   ctx.emit({
     row: state.row,
@@ -676,12 +688,15 @@ async function writeFailedLabels(
   fid: string | undefined,
   failedSet: (current: string[]) => string[],
   state: string | null,
+  onRead: (current: string[] | null) => void,
 ): Promise<TrackerOutcome> {
   const t = trackerTarget(ctx.cwd, { fid, issue: str(ctx.flags.issue) });
   const skip = skipOf(t);
   if (skip) return skip;
+  onRead(null);
   return attempt("labels", ctx.log, async () => {
     const current = await readLabels(t);
+    onRead(current);
     const labels = failedSet(current);
     await writeLabels(t, {
       add: labels.filter((l) => !current.includes(l)),
@@ -2790,7 +2805,7 @@ export const workflowsCommand: CommandSpec = {
           "--max-exceeded, a sentinel existed, or a debug run in SOAK mode: write the abort handover",
         add: "labels in the set that the issue does not carry yet",
         labels:
-          "the label set to write: the current labels plus bkit:failed (and bkit:merged for a merged ship PR)",
+          "the full failed label set; null after a failed --post read without --label: omit the fallback label write",
         trackerState: "the Linear or Jira state for the failed issue (null under github, none)",
         prState: "the --pr PR's state, or null",
         comment:
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index b0a7c30ae..990cf83d0 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -85,7 +85,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    ```
    <!-- bkit:tracker true end -->
 2. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (prior phase label persists, additive):
+   **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 3abbbfcb2..a5493189f 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -90,21 +90,21 @@ description: "Build Feature — Autonomous implementation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 7cdad2032..63fac2d65 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -69,21 +69,21 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index f0bd76464..70588f303 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -56,21 +56,21 @@ description: "Design Feature — Autonomous design phase"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 71cc2384f..7c8ebf3a6 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -56,21 +56,21 @@ description: "Plan Feature — Autonomous plan generation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index c56c3a621..088136c58 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -55,21 +55,21 @@ description: "Ship Feature — Autonomous merge and archive"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index cc08895fa..fa4347e1c 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -5905,10 +5905,11 @@ Record the reply before anything else:
 - carriers: workflow all except `bkit-auto`
 
 ```text
-`bkit issues labels --write` computes and writes each transition.
+Null `labels`: omit label writes; apply state and board.
 ```
 
 ```retired
+`bkit issues labels --write` computes and writes each transition.
 `bkit issues labels` computes each transition; MCP writes it.
 ```
 
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index 9d4442ed6..a0b5d2c75 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -63,6 +63,8 @@ All three preserve the generated h6 marker on the tested bodies. Repeated reads
 
 ## Marker contract
 
+Label replacement and unavailable-label fallback follow `.bkit/workflows.md` § Tracker Integration; each workflow's **Labels** header carries the provider call.
+
 Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.
 
 In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.
diff --git a/.bkit/version b/.bkit/version
index 4d6f4415f..bc8a19c4f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,12 +11,12 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "24ea1ac3c56aad001e4d0561ed1aa9b3020ba28fe0bd13e78cb7401d3da6dcc3",
-    ".claude/commands/bkit-auto.md": "1298edd9f2350afbea88d4c44e1c39d561fec89de2d3c9abdec3456b5fad2484",
-    ".claude/commands/bkit-build.md": "1ce5268559fbc15c51249c0036d536f6db7a8fddd041f22fa2243bef5753a15d",
-    ".claude/commands/bkit-debug.md": "3cf5ca11df172db1a93a3968fb293dd6f05f76fd16cda2c759c5ea09a7e660e8",
-    ".claude/commands/bkit-design.md": "116602bb64c474cfee49d070c0e6a4f235178f1f6e814ad7fc9505e119604d7d",
-    ".claude/commands/bkit-plan.md": "a28e8d8bfda00377fe4e54db0f9fb9a1cb7fd953eff4bdca6ac3b3d1f3168cc9",
-    ".claude/commands/bkit-ship.md": "24e464edd6e585e80efc1426340f7bf1e86caf0435969767fa1c2bfc1f938900",
+    ".claude/commands/bkit-auto.md": "36b502c053b754389bb915295db446abbd7395e073cb7579800f8444a31d0baa",
+    ".claude/commands/bkit-build.md": "302b9a5ec28197d706f7629ab9918246036cf32c57881d00ee00fd49cd64b509",
+    ".claude/commands/bkit-debug.md": "85697f151b352aa5b01575c6ec3360a8735832c3ecc7a75b95c891f1541efac7",
+    ".claude/commands/bkit-design.md": "6764abe89b7661abf6f7fb6fe9b4cdfa4fe7f4defa027d2d6094a402a2b60c8e",
+    ".claude/commands/bkit-plan.md": "d9bb3e6558cd9a890153d2e4968c7c388ba764a7440ce3e1ae92c5b4e95f566d",
+    ".claude/commands/bkit-ship.md": "cc5ca3239143ad881e1e18ab7620e1ce945a81f042e397b031cb4454c9ece0cc",
     ".claude/agents/bkit-build-challenge-1.md": "db35931f0d332cb8e689323c9a64aea379b5cbd817ee0212bdac97f96b1a1b34",
     ".claude/agents/bkit-build-challenge-2.md": "0fa9e691f6be4428bc72c6e37ec2ca2918b2cb2071da39e09be89b6a612de2e9",
     ".claude/agents/bkit-build-install-skills.md": "0bcdaca32c88e4ec2c86b7e7a1060909ad1d7ba63b19dbf8d4b60abf4f95f30a",
@@ -43,12 +43,12 @@
     ".claude/agents/bkit-ship-update-docs.md": "2ba90415509aea0675e32d1f8edfcb32a145e2a7a70e57e80aa45087ee4e005a",
     ".claude/agents/bkit-utility-compress-markdown.md": "815bef2be9ba4e7ba43ee4c6c70ccc4b65e13f9a323f55105aec0a995dc3ac2e",
     ".claude/agents/bkit-utility-update-documentation.md": "61d31b23b52542e52ee769e39d05b313e5658f942437471ed091d06c30fda57f",
-    ".cursor/commands/bkit-auto.md": "c4c1b8bfa701f6fa954c0fb46fa5ca98533afbec0d75eda4e53ca21bf7fcb12d",
-    ".cursor/commands/bkit-build.md": "acdb26486222f7ef24d5172c4f54d8547e228875727eb9c3e14dddb4503e572b",
-    ".cursor/commands/bkit-debug.md": "1900613385acbfbc83151c1614e7bb38b2bb27cf11283f3d6f75aea13d325605",
-    ".cursor/commands/bkit-design.md": "b8571d531bb44e5634ad532dd9377481ec47d8199327f28839429c39f91d289e",
-    ".cursor/commands/bkit-plan.md": "328d9e8de9ea726b2a5a0e106d2dc36019d05bda00e09770b5762a4930a60d9d",
-    ".cursor/commands/bkit-ship.md": "fdc3edf855329d296c289b496893749378efac6bf620d1e480b59c1cd5312a51",
+    ".cursor/commands/bkit-auto.md": "3e59fa0858198916dea1ec2604c4aea172e84f0b040cac992c99e7f0a3566c12",
+    ".cursor/commands/bkit-build.md": "46dc45a592954039499bcef0f0deecc3f0123df61958e2c57df6e7cad6b4a7ec",
+    ".cursor/commands/bkit-debug.md": "68b3f48b86a97095cf66d2cdd04fd950f87063ea2eb61c7c827e10d12d64f42c",
+    ".cursor/commands/bkit-design.md": "f35fc0f15c2c2cc7dfd1e5193474ac523f733f4fb540d83e0158e74e3344d529",
+    ".cursor/commands/bkit-plan.md": "205c956399ff953b1d056ee779b90d2bcf384feaef3ec9fb96df285e6953a1f7",
+    ".cursor/commands/bkit-ship.md": "9c9cfcbfd079ee4d6c8c5c401c9db6b0959f1ce27e6577a2f32aa5be571e7d51",
     ".cursor/agents/bkit-build-challenge-1.md": "30e47ab6fa637bcb66fe7b5815df4b2bef29541b39b6eae9fe883e5fcd2c0369",
     ".cursor/agents/bkit-build-challenge-2.md": "4b64590a5bbd385abbc2c8a6d22b4ef2459dd0ae333bdb0cdccb244cbbf8ae8e",
     ".cursor/agents/bkit-build-install-skills.md": "46e7baaa75b53f22a3332a025657f62494234db13c577b147ba031533be8072d",
@@ -101,12 +101,12 @@
     ".opencode/agents/bkit-ship-update-docs.md": "dfec681eff1ee5690bbc8aa5968b93d1f079dd4286bd7af93c8f48da6fa638a4",
     ".opencode/agents/bkit-utility-compress-markdown.md": "57881b82b0b28b8ffcbd4c004d315ca67711f75bd78c02cb427f9e869779101e",
     ".opencode/agents/bkit-utility-update-documentation.md": "383445623dc675e75fca7a899fa4f76c328217d73041a94867c8a720fd39d5ab",
-    ".opencode/commands/bkit-auto.md": "b950dab16450563f51d9f0f7b2c94e262d0b09fea3af5769f3018c98282c8233",
-    ".opencode/commands/bkit-build.md": "4fe5c399ea82ed8a805704263863bedcdba275c8735c4e7497ac73b5485b5157",
-    ".opencode/commands/bkit-debug.md": "7082b8f0a0e37ee6276d7c51b29414dffc804d76fc78f8b507181790b360fd63",
-    ".opencode/commands/bkit-design.md": "0c40392b5f93f1e2bce095239b7ccb4468fc8c97a7a740eb0b02e93e070d35f8",
-    ".opencode/commands/bkit-plan.md": "486384fd50794a39affdc20c1bedb2876288cdc26bf9ee8ca7e7220da980def5",
-    ".opencode/commands/bkit-ship.md": "106ce7b4bd6caf7b08f8a54da0310cd025aae4b523ee308bd53ef589476ff378",
+    ".opencode/commands/bkit-auto.md": "2b110366bb4b63b5f16d175ebbbdd6850716f808ab99545b64303a0f0f4d8d2b",
+    ".opencode/commands/bkit-build.md": "47b1f2e1a5e88dd9a4630220bfcc3332e539d371a64b51d1d016e4fe3ff3e924",
+    ".opencode/commands/bkit-debug.md": "42e080e37c8318958c8d8e6ae41c7e7f017478becfa51c8aa969dff901053262",
+    ".opencode/commands/bkit-design.md": "c7c09fb5ab96b277e10fba1d19732efd60af289a79942954fbde4153b0367e7e",
+    ".opencode/commands/bkit-plan.md": "993d49b61c30fc979fc51bc84df0a605a7c2ba9b5544ba61f28ff5d0be26d1e2",
+    ".opencode/commands/bkit-ship.md": "7aed0316bcbaff1fbb1cf78acd6e023d3b51ff76e1f5e7826c756ee7f825eb47",
     ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
     ".cursor/agents/bkit-design-spike.md": "d51f0d4b1588e225bb5081b027cb7b7b98ce7da07d34f8ad93d5bb91eafceabf",
     ".opencode/agents/bkit-design-spike.md": "c32b99811a6cb273458d20763f66b35a6dbe2fb5c6415c18c35c2b41836ecad7",
@@ -210,8 +210,8 @@
     ".bkit/jsonl.md": "ddd54fb5039ead3690f3c55b5d3967804ca22c5fe96a4f44ed720c27dc36002c",
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
-    ".bkit/trackers.md": "0a5bb2c01bfe2cf5859fdf10c7c7820d0364e4a1f6fee419f6c5386b7c711803",
-    ".bkit/workflows.md": "0c015aa16641510c3738a16a32593bdd2f66d21238fc09f113cad6f456a3b237",
+    ".bkit/trackers.md": "d63538b7150f2ed38bd75deb92021c919c238041ffb113d4afaf0f2d33f764f8",
+    ".bkit/workflows.md": "31b8be2dbb4adb69059a187709bf4d390f61493bdfdad1e7c5668021a9a694f9",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 24dbc9b2e..d0f4d1a7b 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1450,6 +1450,8 @@ Phase labels carry the `bkit:` namespace, so they cannot clash with consumer lab
 
 Close keeps the phase label and sets the review status. Independent `next:*` labels identify issues waiting for another workflow, including completed phases. Bare `/bkit-auto` keeps `bkit:*` precedence over `next:*`; queue labels are tracker and board filters.
 
+When `issues labels --write` or `workflows fail --post` cannot read current labels and has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case, while retaining state and board fallback. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
+
 <!-- prettier-ignore -->
 | Transition | Queue intent |
 | --- | --- |
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index 2bcfa727b..66bdc8b29 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -67,7 +67,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (prior phase label persists, additive):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 72a394260..996e55df5 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -90,7 +90,7 @@ description: "Build Feature — Autonomous implementation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 721253a20..aa2111514 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -69,7 +69,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index cec76eb9b..8b1bca165 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -56,7 +56,7 @@ description: "Design Feature — Autonomous design phase"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 05613c675..5f070c755 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -56,7 +56,7 @@ description: "Plan Feature — Autonomous plan generation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 24648c3b4..07ddb618c 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -55,7 +55,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index 5258334a8..b504aa214 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -66,7 +66,7 @@ Auto — Phase-routed dispatch of any bkit phase
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (prior phase label persists, additive):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index e0017606d..898933522 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -89,7 +89,7 @@ Build Feature — Autonomous implementation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index d27f7d2f6..1e121ee1b 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -68,7 +68,7 @@ Debug Feature — Autonomous diagnosis and remediation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 408402350..ab1cfe2ad 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -55,7 +55,7 @@ Design Feature — Autonomous design phase
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index d6eb5062a..e098cb90b 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -55,7 +55,7 @@ Plan Feature — Autonomous plan generation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index d7129ac97..9343dfb80 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -54,7 +54,7 @@ Ship Feature — Autonomous merge and archive
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index 4ba3d4fa0..a61ce85fd 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -70,7 +70,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (prior phase label persists, additive):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 8f8421638..70a09a2f4 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -93,7 +93,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index d956ca26a..7f71fa610 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -72,7 +72,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index bc28e9bae..db132ea90 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -59,7 +59,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index b088ad1aa..8f8171db7 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -59,7 +59,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index df31be0a9..14676f1c4 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -58,7 +58,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
diff --git a/dist/commands/workflow/issues.js b/dist/commands/workflow/issues.js
index efb2325ac..c1878ba26 100644
--- a/dist/commands/workflow/issues.js
+++ b/dist/commands/workflow/issues.js
@@ -323,7 +323,7 @@ function labelsVerb(ctx) {
 /**
  * `--write`: read the issue's labels, write the transition (and the Linear / Jira
  * state), then move the board item. Each write that fails prints `done: false`
- * with its reason; the workflow sends the printed payload through the MCP instead.
+ * with its reason; unknown labels are null so fallback cannot replace them.
  */
 async function labelsWrite(ctx) {
     const { t, board } = labelTransition(ctx);
@@ -350,14 +350,18 @@ async function labelsWrite(ctx) {
     const read = await attempt("labels", ctx.log, async () => {
         current = await readLabels(target);
     });
-    const out = transitionOut(ctx, current, t, board);
-    const tracker = "done" in read && !read.done
+    const readFailed = "done" in read && !read.done;
+    const transition = transitionOut(ctx, current, t, board);
+    const out = readFailed && ctx.flags.label === undefined
+        ? { ...transition, labels: null, add: [], remove: [], changed: false }
+        : transition;
+    const tracker = readFailed
         ? read
         : await attempt("labels", ctx.log, () => writeLabels(target, {
-            add: out.add,
-            remove: out.remove,
-            labels: out.labels,
-            state: out.trackerState,
+            add: transition.add,
+            remove: transition.remove,
+            labels: transition.labels,
+            state: transition.trackerState,
         }));
     let boardWrite = null;
     const project = readBkitConfig(repoRoot(ctx.cwd)).github;
@@ -889,7 +893,7 @@ export const issuesCommand = {
             output: {
                 add: "labels to add",
                 remove: "labels to remove",
-                labels: "the full label set to write",
+                labels: "the full label set to write; null after a failed read without --label: omit the fallback label write",
                 changed: "whether add or remove is non-empty",
                 autoRouteSuffix: `"${AUTO_ROUTE_SUFFIX}" when the label set carries ${AUTO_LABEL}, else ""`,
                 trackerState: "Linear or Jira issue state for this transition, from package.json; null under github, none, or no state move",
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index d75be825d..5bf656a56 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -421,8 +421,8 @@ async function failVerb(ctx) {
         }).labels;
     };
     const current = list(ctx.flags.label);
-    const labels = failedSet(current);
-    const add = labels.filter((l) => !current.includes(l));
+    let labels = failedSet(current);
+    let add = labels.filter((l) => !current.includes(l));
     const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
     // The failure comment, when the step is named.
     let comment = null;
@@ -457,7 +457,20 @@ async function failVerb(ctx) {
             purpose: "attention",
         })
         : undefined;
-    const labelsWrite = ctx.flags.post === true ? await writeFailedLabels(ctx, fid, failedSet, failedState) : undefined;
+    const labelsWrite = ctx.flags.post === true
+        ? await writeFailedLabels(ctx, fid, failedSet, failedState, (read) => {
+            if (read === null) {
+                if (ctx.flags.label === undefined) {
+                    labels = null;
+                    add = [];
+                }
+            }
+            else {
+                labels = failedSet(read);
+                add = labels.filter((label) => !read.includes(label));
+            }
+        })
+        : undefined;
     ctx.emit({
         row: state.row,
         rebaseAborted: state.rebaseAborted,
@@ -483,13 +496,15 @@ async function failVerb(ctx) {
  * `fail --post`: read the issue's labels, write the failed set and the review state.
  * The set comes from the labels read, not `--label`, so a label added since Step 1 stays.
  */
-async function writeFailedLabels(ctx, fid, failedSet, state) {
+async function writeFailedLabels(ctx, fid, failedSet, state, onRead) {
     const t = trackerTarget(ctx.cwd, { fid, issue: str(ctx.flags.issue) });
     const skip = skipOf(t);
     if (skip)
         return skip;
+    onRead(null);
     return attempt("labels", ctx.log, async () => {
         const current = await readLabels(t);
+        onRead(current);
         const labels = failedSet(current);
         await writeLabels(t, {
             add: labels.filter((l) => !current.includes(l)),
@@ -2330,7 +2345,7 @@ export const workflowsCommand = {
                 sentinels: "[{name, path}] sentinels that existed before this call removed them",
                 handoverNeeded: "--max-exceeded, a sentinel existed, or a debug run in SOAK mode: write the abort handover",
                 add: "labels in the set that the issue does not carry yet",
-                labels: "the label set to write: the current labels plus bkit:failed (and bkit:merged for a merged ship PR)",
+                labels: "the full failed label set; null after a failed --post read without --label: omit the fallback label write",
                 trackerState: "the Linear or Jira state for the failed issue (null under github, none)",
                 prState: "the --pr PR's state, or null",
                 comment: "the failure comment body (with --step-number), else null; a skipped --error-file is named on its Error line with the reason",
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index f94b59ebe..b796f09f6 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -377,3 +377,5 @@
 {"schema":3,"ts":1796722705409,"firstTs":1795127949617,"updates":2,"kind":"failure","key":"tracker-test-comment-lock-friction-recurrence-flaky-under-machine-load","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"1194-flaky-fix","subagent":"general-purpose","model":"claude-opus-5-5"},"references":[".bkit/core/engine/commands/workflow/tracker.test.ts",".bkit/core/engine/commands/workflow/locks.ts",".bkit/core/engine/commands/workflow/tracker.ts","https://github.com/cbartens/bkit/issues/1194"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"Lock-friction test saw an extra comment-lock friction row when the lock ps check overran under load; fixed by injecting the start reader.","description":"The publication lock in locks.ts runs ps -p <pid> -o lstart= under a timeout cut from the test delivery budget (half of 1000 ms minus git time, never below 50 ms). When ps overran under load the lock returned null, so the engine posted a standalone comment (two comments instead of one) and logged an extra tracker-comment/comment-lock friction row. Reproduced before the fix with ps slowed to 0.6 s: 13 tests failed, including recognizes append success at soleComment, expected length 1, got 2. Production change for injectability only, no behaviour change: acquirePublicationLock takes an optional processStart reader (default ps), and postCommentOnce passes OnceOptions.processStart through. tracker.test.ts injects a reader that reads its own start once with no time limit; the real ps path stays covered by locks.test.ts. After the fix the slowed-ps run passes 111/111. Evidence: 5 locked runs of tracker.test.ts, 111/111 each (6.85-7.00s, load 6.5-8.9); 1 coverage run 111/111; 1 run with ps slowed to 0.6s 111/111; locks.test.ts 27/27; pnpm typecheck, oxlint and prettier --check clean.","rootCause":"The publication lock in locks.ts runs ps -p <pid> -o lstart= under a timeout cut from the test delivery budget (half of 1000 ms minus git time, never below 50 ms). When ps overran under load the lock returned null, so the engine posted a standalone comment (two comments instead of one) and logged an extra tracker-comment/comment-lock friction row. Reproduced before the fix with ps slowed to 0.6 s: 13 tests failed, including recognizes append success at soleComment, expected length 1, got 2.","remediation":"Production change for injectability only, no behaviour change: acquirePublicationLock takes an optional processStart reader (default ps), and postCommentOnce passes OnceOptions.processStart through. tracker.test.ts injects a reader that reads its own start once with no time limit; the real ps path stays covered by locks.test.ts. After the fix the slowed-ps run passes 111/111."}
 {"schema":3,"ts":1796722705410,"firstTs":1793865220191,"updates":13,"kind":"failure","key":"tracker-new-comment-budget-shell-observation-flake","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"1194-flaky-fix","subagent":"general-purpose","model":"claude-opus-5-5"},"references":[".bkit/core/engine/commands/workflow/tracker.test.ts",".bkit/core/engine/commands/workflow/locks.ts",".bkit/core/engine/commands/workflow/tracker.ts","https://github.com/cbartens/bkit/issues/1194","docs/plans/202611/logs/826-append-routine-workflow/build-decision-3-1.md"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"Priming call with a frozen 200 ms budget still runs a real child process, so it can overrun under heavy load; needs an owner choice between two fixes.","description":"The priming postCommentOnce in reserves new comment opportunity within total delivery budget uses budgetMs 200 and goes through a real child process (dispatcher plus sh body). Measured 44-296 ms per call at load about 15; a builtin-only body saved only about 10 ms at the median. The 200 ms is a real spawnSync kill timer, so an injected clock cannot help, and build-decision-3-1 (Q1) plus plan 826 task 12 froze both 200 ms budgets. Partly fixed in #1194: the priming no longer depends on the lock ps check (its lock window was only 100 ms) and the fake gh no longer pays the first-run check. Remaining risk needs an owner decision. Option A: send the priming publication through an in-process transport seam, keeping 200 ms and the real slow child for the check. Option B: give the priming the default allowance as setup only, keeping 200 ms for the slow-child check. Evidence: 5 locked runs of tracker.test.ts, 111/111 each (6.85-7.00s, load 6.5-8.9); 1 coverage run 111/111; 1 run with ps slowed to 0.6s 111/111; locks.test.ts 27/27; pnpm typecheck, oxlint and prettier --check clean.","rootCause":"The priming postCommentOnce in reserves new comment opportunity within total delivery budget uses budgetMs 200 and goes through a real child process (dispatcher plus sh body). Measured 44-296 ms per call at load about 15; a builtin-only body saved only about 10 ms at the median. The 200 ms is a real spawnSync kill timer, so an injected clock cannot help, and build-decision-3-1 (Q1) plus plan 826 task 12 froze both 200 ms budgets.","remediation":"Partly fixed in #1194: the priming no longer depends on the lock ps check (its lock window was only 100 ms) and the fake gh no longer pays the first-run check. Remaining risk needs an owner decision. Option A: send the priming publication through an in-process transport seam, keeping 200 ms and the real slow child for the check. Option B: give the priming the default allowance as setup only, keeping 200 ms for the slow-child check."}
 {"schema":3,"ts":1796722705411,"firstTs":1794633536980,"updates":2,"kind":"failure","key":"tracker-test-comment-budget-flaky-under-machine-load","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"utility","step":"1194-flaky-fix","subagent":"general-purpose","model":"claude-opus-5-5"},"references":[".bkit/core/engine/commands/workflow/tracker.test.ts",".bkit/core/engine/commands/workflow/locks.ts",".bkit/core/engine/commands/workflow/tracker.ts","https://github.com/cbartens/bkit/issues/1194","tracker-new-comment-budget-shell-observation-flake"],"category":"testing","severity":"LOW","status":"OPEN","summary":"Same test as tracker-new-comment-budget-shell-observation-flake; the lock-timing part is fixed, the 200 ms real-child priming risk remains.","description":"The failing assertion was not recorded. Its lock contribution (ps under a 100 ms window) and the fake gh first-run cost are fixed in #1194. The remaining risk is the 200 ms real-child priming tracked in tracker-new-comment-budget-shell-observation-flake, which needs an owner decision. Evidence: 5 locked runs of tracker.test.ts, 111/111 each (6.85-7.00s, load 6.5-8.9); 1 coverage run 111/111; 1 run with ps slowed to 0.6s 111/111; locks.test.ts 27/27; pnpm typecheck, oxlint and prettier --check clean.","remediation":"Follow the owner decision on tracker-new-comment-budget-shell-observation-flake (option A in-process priming transport, or option B default allowance for the priming only)."}
+{"schema":3,"ts":1796860577061,"firstTs":1796860577061,"updates":1,"kind":"failure","key":"1135-label-fallback-replacement-after-failed-read","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/issues.test.ts"],"summary":"A failed label read printed a replacement derived from an empty set for tracker fallback.","description":"A close transition without supplied labels could print only next:build after a failed provider read. The workflow fallback replaces all labels, risking phase, auto and unrelated labels. The local regression failed with that exact payload before the fix.","severity":"HIGH","status":"CLOSED","rootCause":"labelsWrite computed a full replacement from its empty default after readLabels failed.","remediation":"Print null labels with no add/remove operations when the read fails without a supplied current-label snapshot. Fallback instructions omit unknown labels and retain state and board handling. All 113 issues-command tests pass."}
+{"schema":3,"ts":1796860962086,"firstTs":1796860577061,"updates":2,"kind":"failure","key":"1135-label-fallback-replacement-after-failed-read","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/issues.test.ts"],"summary":"A failed label read printed a replacement derived from an empty set for tracker fallback.","description":"A close transition without supplied labels could print only next:build after a failed provider read. workflows fail --post similarly printed only bkit:failed and next:debug. The workflow fallback replaces all labels, risking phase, auto and unrelated labels. Separate local regressions failed with those payloads before each source fix.","severity":"HIGH","status":"CLOSED","rootCause":"labelsWrite computed a replacement from its empty default after readLabels failed; failVerb printed its outer supplied-label transition instead of the fresh labels read by writeFailedLabels.","remediation":"Print null labels with no label operations when the read fails without a supplied current-label snapshot. Preserve a replacement from a successful read even when the subsequent write fails. Shared fallback instructions omit unknown labels and retain state and board handling. Both command suites pass all 370 tests."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 6abbe7fc1..7f97ea264 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -196,3 +196,4 @@
 {"schema":3,"ts":1796120084658,"firstTs":1796120084658,"updates":1,"kind":"knowledge","key":"plan-test-first-gt-separator-splits-as-junit-suite-path","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":[".bkit/core/engine/commands/workflow/tests.ts"],"summary":"A TEST FIRST test title containing ' > ' is split as a JUnit suite path by testSpan and false-matches existing tokens","description":"In .bkit/core/engine/commands/workflow/tests.ts, testSpan falls back to name.split(' > ').pop() to extract the leaf of a JUnit 'suite > test' path, then matches that leaf as a whole word across the target test file.","rootCause":"A planned test title containing an inequality such as 'NORMAL_ATTEMPT > 1' splits on ' > ' into leaf '1', which matches any standalone '1' in the target file and classifies a brand-new test as an existing test to edit in place.","remediation":"Avoid literal ' > ' in TEST FIRST test titles (write 'after round 1' or 'greater than 1' instead) unless intentionally naming a JUnit suite hierarchy, and inspect the 'existing' array of 'bkit tests plan-check --json'.","status":"ACTIVE"}
 {"schema":3,"ts":1796207152747,"firstTs":1796207152747,"updates":1,"kind":"knowledge","key":"changed-generated-shell-permission-rows-linger-as-consumer-rows","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":[".bkit/core/engine/install/write.ts",".bkit/core/engine/install/modules/opencode.ts",".bkit/core/engine/install/shell-permissions.ts"],"summary":"Changing a hook rule table leaves the old generated Bash(...) and permission.bash rows in an existing .claude/settings.json and .opencode/opencode.json","description":"After SHELL_DENY_TABLE rootGlobs moved from `~*` / `$HOME*` / `${HOME}*` back to delimited globs, `bkit upgrade` added the new rows but kept the six un-delimited rows in bkit's own .claude/settings.json and .opencode/opencode.json, so the over-deny the change fixed stayed in force.","rootCause":"Install merges with the existing file as base: a row the rendered template no longer carries is indistinguishable from a consumer-added row, and only exact values registered in RETIRED_SETTINGS_ENTRIES / RETIRED_OPENCODE_BASH_ENTRIES are pruned.","remediation":"When a released generator output changes, register each dropped row as retired (with a docs/migrations.md row). For rows only an unreleased branch generated, remove them from the dogfood mirrors in the same change and confirm with `bkit check` (0 writes).","status":"ACTIVE"}
 {"schema":3,"ts":1796601328005,"firstTs":1796601328005,"updates":1,"kind":"knowledge","key":"live-host-deny-checks-need-hook-free-config-and-stdin-prompt","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-5"},"references":[".bkit/core/.bkit/providers.md"],"summary":"A live host-deny check proves nothing unless the scratch repo loads no hook, and `claude -p --allowedTools \"Bash\" \"<prompt>\"` swallows the prompt","description":"Checking that Claude Code or OpenCode refuses a hard-deny command on its own needs a scratch repo outside the bkit checkout whose rendered config carries no hook. A copied `.claude/settings.json` still holds the `hooks` key and `.opencode/opencode.json` still holds the `plugin` list, and user-level Claude settings can add hooks. Separately, `--allowedTools` takes a variadic list, so a prompt passed after it is read as a tool name and the run exits with 'Input must be provided either through stdin or as a prompt argument'.","rootCause":"Rendered host config bundles hooks or plugins with the deny rows, and the Claude CLI parses `--allowedTools <tools...>` greedily.","remediation":"In the scratch copy run `jq 'del(.hooks)'` on .claude/settings.json and `jq 'del(.plugin)'` on .opencode/opencode.json, run Claude with `--setting-sources project`, and pipe the prompt on stdin (`echo \"<prompt>\" | claude -p ... --allowedTools \"Bash\" --output-format stream-json --verbose`). Create the bare origin with `git clone --bare` instead of a push, because the bkit guard refuses a push to a default branch even to a local folder.","status":"ACTIVE"}
+{"schema":3,"ts":1796862711986,"firstTs":1796862711986,"updates":1,"kind":"knowledge","key":"tracker-fallback-replacement-needs-authoritative-labels","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/workflows.ts"],"summary":"A replace-all tracker fallback needs authoritative current labels, including when its native write failed.","description":"A failed provider read must not turn an empty default into a full replacement. A successful read followed by a failed write must expose that fresh set to fallback, rather than an earlier supplied/default set. Preserve state and board fallback independently.","rootCause":"The native writer and printed fallback payload used different sources of label truth.","remediation":"Use null for unavailable labels and omit fallback label writes. Retain a replacement computed from a successful read when its subsequent write fails. Keep an empty array distinct from unknown labels.","status":"ACTIVE"}
