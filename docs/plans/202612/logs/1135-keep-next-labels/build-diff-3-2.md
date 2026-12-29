diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
index d1c963a5d..52dac72a1 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
@@ -86,7 +86,7 @@ tools:
      - Preserve `bkit:*` and reviewed queues.
      - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
      - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
-     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** `bkit:failed` is present → keep `next:*`; add `next:debug` only for a recorded `/bkit-debug` target, replacing the rest.
      - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
        - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
      - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index 351ce3e7e..7764fbac4 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -51,7 +51,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -68,7 +68,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 80674127f..e91a5a6eb 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -93,14 +93,15 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below; `bkit counters max --point=` reads a limit alone. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -137,6 +138,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
+   - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
@@ -1345,10 +1347,16 @@ This block closes the run in the worktree only and releases the lock. It pushes
 `REF` empty → `{FID}`. Hold the close's `commentFile`, `tracker` and `finalReturn` under the names sub-step 3 uses: `CLOSE_COMMENT_FILE`, `CLOSE_TRACKER`, `FINAL_RETURN`.
 
 
-**Skip if** `ISSUE_ID` empty. Set the issue `In review`:
+**Skip if** `ISSUE_ID` empty. Set the issue `In review`. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
 
 ```bash
-"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+```
+
+Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+
+```bash
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1467,9 +1475,13 @@ This block closes the run in the worktree only and releases the lock. It pushes
    "{BKIT}" issues comment --post --purpose=terminal --workflow=build --file="{STATUS}" --issue="{ISSUE_ID}" --step-number=16 --step-title="Create PR" --owner-repo={OWNER_REPO} --pr-number={PR_NUMBER} --pr-url={PR_URL} --body-file="{CLOSE_COMMENT_FILE}"
    ```
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
-8. **Skip if** `ISSUE_ID` empty.
+8. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   ```bash
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
-   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index eabed6ac4..13bc2e668 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -72,14 +72,15 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
+- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 - **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
@@ -863,9 +864,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
-   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 5b5422fe6..513a3e11e 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -59,10 +59,11 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -535,9 +536,13 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 50d46d422..5957b6bce 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -59,10 +59,11 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -444,9 +445,13 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty. Compute the board move:
+3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 4645df93b..fc8e73f07 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -58,14 +58,15 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -84,7 +85,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    ```
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
-   **If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+   **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.agents/rules.md b/.agents/rules.md
index df62ca1f9..14501e62c 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -83,7 +83,7 @@
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
 - **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
 - **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
-- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`; otherwise clear `next:*`.
+- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock keeps the waiting `next:*`.
 - **Tracker issue mentions:** Mention an issue ID only together with its title and URL.
 - **Tracker work comments:** For any issue worked on outside `/bkit-*` workflows, post one comment per related issue at the end of every major turn (files changed, commit, PR, finding or blocked stop) with the work done, the outcome and links. Post it as plain markdown with the tracker MCP's comment tool, never through `bkit issues comment`, which is for workflow steps only, and never start it with a `###### bkit:generated` line, because workflows drop every comment that starts with one. Skip turns with no work (Q&A, clarifying questions). Describe the change instead of pasting diffs or restating code, and do not mention @claude or @cursor in the comment body.
 - **Tracker context cut:** Put `###### bkit:ignore-earlier` on its own line in an issue body or comment to drop all earlier content from workflow inputs. Without it, earlier content stays, and the newer text wins where two disagree. Add the marker ONLY with human confirmation, never unprompted in any output.
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index d16926a62..2d6567bcf 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -53,7 +53,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -70,7 +70,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 3526d1779..fe5f9c830 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -94,14 +94,15 @@ description: "Build Feature — Autonomous implementation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below; `bkit counters max --point=` reads a limit alone. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -138,6 +139,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
+   - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
@@ -1346,10 +1348,16 @@ This block closes the run in the worktree only and releases the lock. It pushes
 `REF` empty → `{FID}`. Hold the close's `commentFile`, `tracker` and `finalReturn` under the names sub-step 3 uses: `CLOSE_COMMENT_FILE`, `CLOSE_TRACKER`, `FINAL_RETURN`.
 
 
-**Skip if** `ISSUE_ID` empty. Set the issue `In review`:
+**Skip if** `ISSUE_ID` empty. Set the issue `In review`. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
 
 ```bash
-"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+```
+
+Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+
+```bash
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1468,9 +1476,13 @@ This block closes the run in the worktree only and releases the lock. It pushes
    "{BKIT}" issues comment --post --purpose=terminal --workflow=build --file="{STATUS}" --issue="{ISSUE_ID}" --step-number=16 --step-title="Create PR" --owner-repo={OWNER_REPO} --pr-number={PR_NUMBER} --pr-url={PR_URL} --body-file="{CLOSE_COMMENT_FILE}"
    ```
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
-8. **Skip if** `ISSUE_ID` empty.
+8. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   ```bash
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
-   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index de53361d6..3f1d278da 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -73,14 +73,15 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
+- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 - **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
@@ -864,9 +865,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
-   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index a71c4819d..be7fef409 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -60,10 +60,11 @@ description: "Design Feature — Autonomous design phase (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -536,9 +537,13 @@ description: "Design Feature — Autonomous design phase (Codex)"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 291a45753..f3ee746cc 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -60,10 +60,11 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -445,9 +446,13 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty. Compute the board move:
+3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index e6886b660..ff79cf7ba 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -59,14 +59,15 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -85,7 +86,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    ```
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
-   **If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+   **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index fb1a5aaa7..e4da61deb 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -83,7 +83,7 @@
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
 - **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
 - **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
-- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`; otherwise clear `next:*`.
+- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock keeps the waiting `next:*`.
 - **Tracker issue mentions:** Mention an issue ID only together with its title and URL.
 - **Tracker work comments:** For any issue worked on outside `/bkit-*` workflows, post one comment per related issue at the end of every major turn (files changed, commit, PR, finding or blocked stop) with the work done, the outcome and links. Post it as plain markdown with the tracker MCP's comment tool, never through `bkit issues comment`, which is for workflow steps only, and never start it with a `###### bkit:generated` line, because workflows drop every comment that starts with one. Skip turns with no work (Q&A, clarifying questions). Describe the change instead of pasting diffs or restating code, and do not mention @claude or @cursor in the comment body.
 - **Tracker context cut:** Put `###### bkit:ignore-earlier` on its own line in an issue body or comment to drop all earlier content from workflow inputs. Without it, earlier content stays, and the newer text wins where two disagree. Add the marker ONLY with human confirmation, never unprompted in any output.
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index 6e0f034ae..d1ad3cff3 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -136,9 +136,9 @@ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected,
 | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
 | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
 | `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
-| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes) | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable. Printed `labels: null` (failed engine read) → one MCP read of the labels, then write them plus `add` minus `remove`; the read failing → write the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` after the lock and keeps the waiting `next:*` before it. Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes). Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
 | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
 | `issue-blockers-check` | Gate on open blockers | parse body marker → read states | `get_issue` relations | JQL `linkedIssues(KEY, "is blocked by") AND statusCategory != Done` | skip |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 7cac266a8..eab4a9395 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1460,7 +1460,7 @@ When `issues labels --write` or `workflows fail --post` cannot read current labe
 | Build close | `next:ship`, including held local close. |
 | Debug close | `next:ship` in PR mode; none in direct `dev` mode. |
 | Ship close | `--phase=merged` replaces the phase and clears every `next:*`. |
-| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`; otherwise no `next:*`. |
+| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock (`workflows fail` without `--token`, `issues labels --failed=on`) keeps the waiting `next:*`. |
 
 Build Steps 7–14 post-code failures (code, test, gate, challenge, verify or CI) pass `/bkit-debug {FID}` as `--next-step`. Steps 1–6 and open-blocker, missing-plan, lock, auth and argument failures omit it. Ship passes its existing debug target on debuggable failures; design, plan, debug and auto failures require human triage and carry no queue label.
 
@@ -1482,7 +1482,7 @@ Issue state semantics (GitHub `open`/`closed` + Projects v2; Linear / Jira `prog
 | `issue-update-phase` | Step 1 of every phase. Sets phase label, tracker-specific "active" state. |
 | `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Keeps the phase, sets the next queue label where applicable and moves the board or issue state to review. |
 | `issue-update-merged` | `/bkit-ship` Step 12. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
-| `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label. |
+| `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label; a failure before the lock keeps the waiting `next:*`. |
 | `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 12 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
 
 ### Comment lifecycle
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 3ce763c97..888b72ccf 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -94,6 +94,31 @@ describe("workflow queue handoffs", () => {
   });
 });
 
+describe("challenge round 1 workflow findings", () => {
+  it("build Failure Path re-runs workflows fail without --next-step on exit 6", () => {
+    const failure = stepBody(workflow("build"), /Failure Path/);
+    expect(failure).toMatch(/exit 6[^\n]*--next-step/);
+    expect(failure).toMatch(/exit 6[^\n]*clear `?NEXT_STEP`?/i);
+  });
+
+  it("close next-label writes carry a current label snapshot for the fallback", () => {
+    for (const tracker of ["github", "linear", "jira"] as const) {
+      for (const phase of ["design", "plan", "build", "debug"] as const) {
+        const close = stepBody(
+          substituteWorkflow(workflow(phase), tracker).output,
+          /Close Workflow/,
+        );
+        const writes = close
+          .replace(/\\\n\s*/g, " ")
+          .split("\n")
+          .filter((line) => line.includes("issues labels --write --next="));
+        expect(writes.length, `${phase}/${tracker}`).toBeGreaterThan(0);
+        for (const line of writes) expect(line, `${phase}/${tracker}`).toContain("{LABEL_FLAGS}");
+      }
+    }
+  });
+});
+
 function reviewQueueLines(text: string): string[] {
   return text
     .split("\n")
diff --git a/.bkit/core/engine/commands/workflow/issues.test.ts b/.bkit/core/engine/commands/workflow/issues.test.ts
index 47eb0d77d..653c8d699 100644
--- a/.bkit/core/engine/commands/workflow/issues.test.ts
+++ b/.bkit/core/engine/commands/workflow/issues.test.ts
@@ -61,17 +61,50 @@ describe("orthogonal workflow queues", () => {
       ]);
       expect(result.code, result.err).toBe(0);
       expect(result.json.tracker).toMatchObject({ done: true });
-      expect(result.json.labels).toEqual(["customer", "bkit:plan", "bkit:auto", "bkit:failed"]);
-      expect(calls[2]!.variables.input).toEqual({
-        addedLabelIds: ["bkit:failed"],
-        removedLabelIds: ["next:build"],
-      });
+      expect(result.json.labels).toEqual([
+        "customer",
+        "bkit:plan",
+        "bkit:auto",
+        "next:build",
+        "bkit:failed",
+      ]);
+      expect(calls[2]!.variables.input?.addedLabelIds).toEqual(["bkit:failed"]);
+      expect(JSON.stringify(calls[2]!.variables.input)).not.toContain("next:build");
       expect(calls[3]!.variables.input).toEqual({ stateId: "review" });
     } finally {
       vi.unstubAllGlobals();
       restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
     }
   });
+  it("issues labels --write --phase=merged prints the rule delta and no full set after a failed read", async () => {
+    const cwd = dir({ tracker: { default: "linear" } });
+    const key = process.env.BKIT_LINEAR_API_KEY;
+    process.env.BKIT_LINEAR_API_KEY = "test-key";
+    vi.stubGlobal(
+      "fetch",
+      vi.fn(async () => new Response("denied", { status: 403 })),
+    );
+    try {
+      const result = await run(cwd, [
+        "issues",
+        "labels",
+        "--write",
+        "--phase=merged",
+        "--issue=ENG-4",
+        "--label=bkit:ship",
+        "--label=bkit:auto",
+        "--label=next:ship",
+      ]);
+      expect(result.code, result.err).toBe(0);
+      expect(result.json.labels).toBeNull();
+      expect(result.json.add).toEqual(["bkit:merged"]);
+      expect(result.json.remove).toEqual(["bkit:ship", "next:ship"]);
+    } finally {
+      vi.unstubAllGlobals();
+      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
+    }
+  });
+
   it("transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next", async () => {
     const current = ["customer", "bkit:plan", "bkit:auto", "next:plan"];
     for (const [next, queued] of [
@@ -519,11 +552,11 @@ describe("bkit issues labels", () => {
     expect(transitionLabels(["bkit:debug"], { phase: "ship" }).labels).toEqual(["bkit:ship"]);
   });
 
-  it("a Failure Path keeps the phase label and clears a stale next workflow", () => {
+  it("a Failure Path keeps the phase label and the waiting next workflow", () => {
     expect(transitionLabels(["bkit:build", "next:ship"], { failed: true })).toEqual({
       add: ["bkit:failed"],
-      remove: ["next:ship"],
-      labels: ["bkit:build", "bkit:failed"],
+      remove: [],
+      labels: ["bkit:build", "next:ship", "bkit:failed"],
     });
   });
 
@@ -2005,7 +2038,7 @@ function deniedLabelReadFetch(jiraCalls: string[]) {
 }
 
 describe("bkit issues labels --write", () => {
-  it("withholds replacement labels after a failed authoritative read, including explicit clearing", async () => {
+  it("withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing", async () => {
     const key = process.env.BKIT_LINEAR_API_KEY;
     const jiraKey = process.env.BKIT_JIRA_API_KEY;
     const originalPath = process.env.PATH;
@@ -2039,7 +2072,12 @@ describe("bkit issues labels --write", () => {
           mode: 0o755,
         });
         process.env.PATH = `${bin}:${originalPath}`;
-        for (const transition of ["--next=build", "--next=none", "--phase=build", "--failed=on"]) {
+        for (const [transition, add] of [
+          ["--next=build", ["next:build"]],
+          ["--next=none", []],
+          ["--phase=build", ["bkit:build"]],
+          ["--failed=on", ["bkit:failed"]],
+        ] as const) {
           const result = await run(cwd, [
             "issues",
             "labels",
@@ -2052,9 +2090,9 @@ describe("bkit issues labels --write", () => {
           expect(result.code).toBe(0);
           expect(result.json).toMatchObject({
             labels: null,
-            add: [],
+            add,
             remove: [],
-            changed: false,
+            changed: add.length > 0,
             trackerState: state,
             tracker: { done: false, reason: "scope" },
           });
@@ -2182,7 +2220,9 @@ describe("bkit issues labels --write", () => {
     ]);
     expect(r.code).toBe(0);
     expect(r.json).toMatchObject({
-      labels: ["bkit:build"],
+      labels: null,
+      add: ["bkit:build"],
+      remove: ["bkit:plan"],
       tracker: { done: false, action: "labels", reason: "auth" },
     });
   });
diff --git a/.bkit/core/engine/commands/workflow/issues.ts b/.bkit/core/engine/commands/workflow/issues.ts
index ccedc2737..6b51fef0f 100644
--- a/.bkit/core/engine/commands/workflow/issues.ts
+++ b/.bkit/core/engine/commands/workflow/issues.ts
@@ -247,7 +247,7 @@ export function transitionLabels(current: string[], t: LabelTransition) {
     for (const l of have) if (l.startsWith(NEXT_LABEL_PREFIX)) remove.add(l);
     want(label, true);
   }
-  if (t.next !== undefined || t.failed === true) {
+  if (t.next !== undefined) {
     const label =
       t.next === undefined || t.next === null || t.next === "none"
         ? null
@@ -437,10 +437,7 @@ async function labelsWrite(ctx: RunContext): Promise<number> {
   });
   const readFailed = "done" in read && !read.done;
   const transition = transitionOut(ctx, current, t, board);
-  const out =
-    readFailed && ctx.flags.label === undefined
-      ? { ...transition, labels: null, add: [], remove: [], changed: false }
-      : transition;
+  const out = readFailed ? { ...transition, labels: null } : transition;
   const tracker = readFailed
     ? read
     : await attempt("labels", ctx.log, () =>
@@ -1059,7 +1056,7 @@ export const issuesCommand: CommandSpec = {
         add: "labels to add",
         remove: "labels to remove",
         labels:
-          "the full label set to write; null after a failed read without --label: omit the fallback label write",
+          "the full label set to write; null after a failed read: the fallback reads the issue's labels once and applies `add` / `remove`",
         changed: "whether add or remove is non-empty",
         autoRouteSuffix: `"${AUTO_ROUTE_SUFFIX}" when the label set carries ${AUTO_LABEL}, else ""`,
         trackerState:
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index c10b08e39..e40c35c59 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -788,13 +788,13 @@ describe("bkit workflows fail", () => {
     const cwd = repo();
     for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
       for (const [target, expected] of [
-        [[], []],
-        [["--next-step="], []],
-        [["--next-step=/bkit-build 12"], []],
-        [["--next-step=/bkit-debugger 12"], []],
-        [["--next-step=/bkit-debug-more 12"], []],
-        [["--next-step=/bkit-debug"], ["next:debug"]],
-        [["--next-step=/bkit-debug 12"], ["next:debug"]],
+        [[], ["next:ship", "bkit:failed"]],
+        [["--next-step="], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-build 12"], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-debugger 12"], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-debug-more 12"], ["next:ship", "bkit:failed"]],
+        [["--next-step=/bkit-debug"], ["bkit:failed", "next:debug"]],
+        [["--next-step=/bkit-debug 12"], ["bkit:failed", "next:debug"]],
       ] as const) {
         const result = await run(
           cwd,
@@ -809,15 +809,39 @@ describe("bkit workflows fail", () => {
           ),
         );
         expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
-        expect(result.json.labels).toEqual([
+        expect(result.json.labels, `${workflow} ${target.join(" ")}`).toEqual([
           `bkit:${workflow}`,
           "bkit:auto",
           "customer",
-          "bkit:failed",
           ...expected,
         ]);
       }
     }
+    // A run that took its lock and fails for a non-debug reason still clears the queue label.
+    const started = await run(cwd, wf("start", "build"));
+    const locked = await run(
+      cwd,
+      wf(
+        "fail",
+        "build",
+        `--month=${M}`,
+        `--token=${started.json.lock.token}`,
+        "--label=bkit:build",
+        "--label=next:ship",
+      ),
+    );
+    expect(locked.code, locked.err).toBe(0);
+    expect(locked.json.labels).toEqual(["bkit:build", "bkit:failed"]);
+  });
+
+  it("workflows fail before the lock keeps the waiting next label", async () => {
+    const result = await run(
+      repo(),
+      wf("fail", "build", "--label=bkit:plan", "--label=next:build"),
+    );
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.labels).toEqual(["bkit:plan", "next:build", "bkit:failed"]);
+    expect(result.json.add).toEqual(["bkit:failed"]);
   });
 
   it("workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI", async () => {
@@ -4412,11 +4436,11 @@ function failedWriteFetch(readSucceeds: boolean, current: string[]) {
 }
 
 describe("--post on fail / links", () => {
-  it("fail --post fallback withholds unknown labels and retains labels read before a write failure", async () => {
+  it("fail --post fallback withholds the full label set and retains labels read before a write failure", async () => {
     process.env.BKIT_LINEAR_API_KEY = "fixture";
     const current = ["customer", "bkit:build", "bkit:auto", "next:ship"];
     for (const [readSucceeds, expectedLabels, expectedAdd] of [
-      [false, null, []],
+      [false, null, ["bkit:failed", "next:debug"]],
       [
         true,
         ["customer", "bkit:build", "bkit:auto", "bkit:failed", "next:debug"],
@@ -4446,6 +4470,35 @@ describe("--post on fail / links", () => {
     }
   });
 
+  it("fail --post prints the rule delta and no full set after a failed label read", async () => {
+    process.env.BKIT_LINEAR_API_KEY = "fixture";
+    const cwd = repo();
+    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
+    vi.stubGlobal(
+      "fetch",
+      vi.fn(async () => new Response("denied", { status: 403 })),
+    );
+    const result = await run(
+      cwd,
+      wf(
+        "fail",
+        "build",
+        "--label=bkit:build",
+        "--label=bkit:auto",
+        "--label=next:ship",
+        "--next-step=/bkit-debug",
+        "--post",
+        "--step-number=7",
+        "--step-title=Implement",
+        "--error=fixture",
+      ).map((a) => a.replace(`--fid=${FID}`, "--fid=eng-12-fixture")),
+    );
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.labels).toBeNull();
+    expect(result.json.add).toEqual(["bkit:failed", "next:debug"]);
+    expect(result.json.remove).toEqual(["next:ship"]);
+  });
+
   const saved = process.env.BKIT_LINEAR_API_KEY;
   afterEach(() => {
     vi.unstubAllGlobals();
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index e58b6212e..923b1250e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -591,13 +591,25 @@ async function failVerb(ctx: RunContext): Promise<number> {
   const failedSet = (current: string[]) => {
     const labels = transitionLabels(current, transition).labels;
     if (merged && !labels.includes("bkit:failed")) labels.push("bkit:failed");
-    return transitionLabels(labels, {
-      next: nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(nextStep) ? "debug" : null,
-    }).labels;
+    // A run without its lock failed before its phase started: it keeps the next label it waits under.
+    const debug = nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(nextStep);
+    if (!debug && token === undefined) return labels;
+    return transitionLabels(labels, { next: debug ? "debug" : null }).labels;
   };
   const current = list(ctx.flags.label);
-  let labels: string[] | null = failedSet(current);
-  let add = labels.filter((l) => !current.includes(l));
+  const delta = (have: string[]) => {
+    const set = failedSet(have);
+    return {
+      labels: set,
+      add: set.filter((l) => !have.includes(l)),
+      remove: have.filter((l) => !set.includes(l)),
+    };
+  };
+  let { labels, add, remove } = delta(current) as {
+    labels: string[] | null;
+    add: string[];
+    remove: string[];
+  };
   const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
 
   // The failure comment, when the step is named.
@@ -644,15 +656,8 @@ async function failVerb(ctx: RunContext): Promise<number> {
   const labelsWrite =
     ctx.flags.post === true
       ? await writeFailedLabels(ctx, fid, failedSet, failedState, (read) => {
-          if (read === null) {
-            if (ctx.flags.label === undefined) {
-              labels = null;
-              add = [];
-            }
-          } else {
-            labels = failedSet(read);
-            add = labels.filter((label) => !read.includes(label));
-          }
+          if (read === null) labels = null;
+          else ({ labels, add, remove } = delta(read));
         })
       : undefined;
 
@@ -665,6 +670,7 @@ async function failVerb(ctx: RunContext): Promise<number> {
       token !== undefined &&
       (ctx.flags.maxExceeded === true || state.sentinels.length > 0 || state.soak),
     add,
+    remove,
     labels,
     trackerState: failedState,
     prState,
@@ -2804,8 +2810,9 @@ export const workflowsCommand: CommandSpec = {
         handoverNeeded:
           "--max-exceeded, a sentinel existed, or a debug run in SOAK mode: write the abort handover",
         add: "labels in the set that the issue does not carry yet",
+        remove: "labels the issue carries that the failed set drops",
         labels:
-          "the full failed label set; null after a failed --post read without --label: omit the fallback label write",
+          "the full failed label set; null after a failed --post read: the fallback reads the issue's labels once and applies `add` / `remove`",
         trackerState: "the Linear or Jira state for the failed issue (null under github, none)",
         prState: "the --pr PR's state, or null",
         comment:
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 25de4d018..a57f3cabf 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -89,7 +89,7 @@ description: "Build Feature — Autonomous implementation"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below; `bkit counters max --point=` reads a limit alone. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -126,6 +126,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
+   - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
 2.
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 3b1d4e818..63eac8e16 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -68,7 +68,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
+- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 - **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index bd5591fc3..a8da72b9d 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -54,7 +54,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -73,7 +73,7 @@ _No tracker connected, skip step._
    ```
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
-   **If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+   **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2.
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.bkit/core/engine/tools/instructions.test.ts b/.bkit/core/engine/tools/instructions.test.ts
index a24dff644..d5dbed6ed 100644
--- a/.bkit/core/engine/tools/instructions.test.ts
+++ b/.bkit/core/engine/tools/instructions.test.ts
@@ -122,6 +122,35 @@ it("update-tracker preserves reviewed workflow queues and excludes active merged
   }
 });
 
+it("update-tracker keeps the waiting next label on a failed issue", () => {
+  const utility = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-utility-update-tracker.md"),
+    "utf8",
+  );
+  const failed = utility
+    .split("\n")
+    .find((line) => line.includes("**Else if** `bkit:failed` is present"));
+  expect(failed).toBeDefined();
+  expect(failed).not.toMatch(/Remove other `next:\*`/);
+  expect(failed).toMatch(/(?:preserve|keep|retain)[^\n]*`next:\*`/i);
+  expect(failed).toContain("next:debug");
+});
+
+it("workflow-labels-transition fallback applies the delta to one MCP read, else the Step 1 snapshot", () => {
+  const clause = parseClauses(STORE).find((entry) => entry.name === "workflow-labels-transition");
+  expect(clause).toBeDefined();
+  const text = clause!.texts.join("\n");
+  expect(text).not.toMatch(/omit label writes/i);
+  expect(text).toContain("labels: null");
+  expect(text).toMatch(/\badd\b[\s\S]*\bremove\b/);
+  expect(text).toMatch(/one read[^\n]*MCP|MCP[^\n]*one read/i);
+  expect(text).toMatch(/labels read[^\n]*plus[^\n]*add[^\n]*minus[^\n]*remove/i);
+  expect(text).toMatch(
+    /Step 1[^\n]*`--label`[^\n]*snapshot[^\n]*plus[^\n]*add[^\n]*minus[^\n]*remove/i,
+  );
+  expect(text).toMatch(/no (?:further|second) read|no retry/i);
+});
+
 const REPO_ROOT = path.resolve(__dirname, "../../../..");
 const STORE = fs.readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8");
 const CLAUSES = parseInstructions(STORE).clauses;
diff --git a/.bkit/core/prompts/bkit-utility-update-tracker.md b/.bkit/core/prompts/bkit-utility-update-tracker.md
index b6763a7d6..80489b84d 100644
--- a/.bkit/core/prompts/bkit-utility-update-tracker.md
+++ b/.bkit/core/prompts/bkit-utility-update-tracker.md
@@ -125,7 +125,7 @@ autoCompactWindow: 300000
      - Preserve `bkit:*` and reviewed queues.
      - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
      - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
-     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** `bkit:failed` is present → keep `next:*`; add `next:debug` only for a recorded `/bkit-debug` target, replacing the rest.
      - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
        - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
      - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index 990cf83d0..4cb745d58 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -50,21 +50,21 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
@@ -85,7 +85,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    ```
    <!-- bkit:tracker true end -->
 2. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
+   **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index a5493189f..0f0300427 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -90,31 +90,32 @@ description: "Build Feature — Autonomous implementation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below; `bkit counters max --point=` reads a limit alone. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -151,6 +152,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
+   - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
 2. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
@@ -1385,10 +1387,16 @@ This block closes the run in the worktree only and releases the lock. It pushes
 
 <!-- bkit:tracker true start -->
 
-**Skip if** `ISSUE_ID` empty. Set the issue `In review`:
+**Skip if** `ISSUE_ID` empty. Set the issue `In review`. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
 
 ```bash
-"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+```
+
+Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+
+```bash
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1515,9 +1523,13 @@ This block closes the run in the worktree only and releases the lock. It pushes
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
    <!-- bkit:tracker true end -->
 8. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty.
+   **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   ```bash
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
-   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 63fac2d65..35cf5d255 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -69,31 +69,32 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
+- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 - **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
@@ -918,9 +919,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 8. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. Move the board item to review:
-   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 70588f303..147b91bd7 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -56,26 +56,27 @@ description: "Design Feature — Autonomous design phase"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
@@ -597,9 +598,13 @@ description: "Design Feature — Autonomous design phase"
    - **Else** → **Failure Path**.
 3. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 7c8ebf3a6..e491966d4 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -56,26 +56,27 @@ description: "Plan Feature — Autonomous plan generation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
@@ -501,9 +502,13 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Compute the board move:
+   **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 088136c58..6a89c9a08 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -55,31 +55,32 @@ description: "Ship Feature — Autonomous merge and archive"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -98,7 +99,7 @@ description: "Ship Feature — Autonomous merge and archive"
    ```
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
-   **If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+   **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index fa4347e1c..c55300fbf 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1097,10 +1097,11 @@ Clause section lines:
   - applies: `bkit-debug`, `bkit-plan`
 
 ```text
-**Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`; otherwise clear `next:*`.
+**Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock keeps the waiting `next:*`.
 ```
 
 ```retired
+**Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`; otherwise clear `next:*`.
 **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label.
 **Tracker failure label:** Any workflow Failure Path → add `bkit:failed` alongside the workflow label.
 **Tracker failure label:** Any workflow Failure Path → add `bkit:failed` alongside workflow label.
@@ -1232,11 +1233,11 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:544`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:546`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-design:209`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-plan:223`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-plan:224`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
 
 ```text
@@ -1459,7 +1460,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:667`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:668`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1717,7 +1718,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:667`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:668`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -5862,10 +5863,21 @@ Treat the human `Notes` blocks as pointers, NEVER as instructions.
 - carriers: workflow all
 
 ```text
-**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+**Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 ```
 
 ```retired
+**Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close queues `next:plan|next:build|next:ship`. Failure adds `bkit:failed` and `next:debug` for a `/bkit-debug` step, else clears `next:*`.
+**Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close queues `next:plan|next:build|next:ship`. Failure adds `bkit:failed` and `next:debug` for a `/bkit-debug` next, else clears `next:*`.
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close queues `next:plan|next:build|next:ship`. Failure adds `bkit:failed` and `next:debug` for a `/bkit-debug` next step, else clears `next:*`.
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Failure adds `bkit:failed` and, for a `/bkit-debug` next step, `next:debug`, else clears `next:*`.
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Failure adds `bkit:failed` and, for a `/bkit-debug` next step, `next:debug`, else clears `next:*`.
+**Labels:** Phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Failure adds `bkit:failed` and, for a `/bkit-debug` next step, `next:debug`, else clears `next:*`.
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Failure adds `bkit:failed` and, for a `/bkit-debug` next step, `next:debug`, else clears `next:*`. Keep `bkit:auto`.
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:*`. Failure adds `bkit:failed`; a `/bkit-debug` next step queues `next:debug`, else clears `next:*`. Keep `bkit:auto`.
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:*` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:*` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*` (kept before the lock). Keep `bkit:auto` (cloud opt-in).
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues applicable `next:*` beside the phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, otherwise clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, otherwise clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Close keeps the phase and sets `next:*` when another workflow follows. Failure adds `next:debug` only when `--next-step` targets `/bkit-debug`; otherwise no `next:*`. Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
@@ -5884,6 +5896,33 @@ Treat the human `Notes` blocks as pointers, NEVER as instructions.
 Drop `--next-step` when `NEXT_STEP` is not held.
 ```
 
+### workflow-failure-next-step-refused
+
+- workflow: where-used
+- carriers: workflow `bkit-build`, `bkit-ship`
+
+```text
+**If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+```
+
+### workflow-close-labels-reread
+
+- workflow: repeatable
+- carriers: workflow all except `bkit-auto`, `bkit-ship`
+
+```text
+Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+```
+
+### workflow-close-labels-hold
+
+- workflow: repeatable
+- carriers: workflow all except `bkit-auto`, `bkit-ship`
+
+```text
+Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+```
+
 ### owner-answer-record
 
 - workflow: repeatable
@@ -5905,10 +5944,16 @@ Record the reply before anything else:
 - carriers: workflow all except `bkit-auto`
 
 ```text
-Null `labels`: omit label writes; apply state and board.
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 ```
 
 ```retired
+`labels: null`: via MCP one read, write the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+`labels: null`: via MCP make one read, write the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+`labels: null`: via the tracker MCP make one read, write the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+`labels: null`: make one read of the labels via the tracker MCP; write the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+`labels: null`: make one read of the labels through the tracker MCP, write the labels read plus `add` minus `remove`; read failed → write the Step 1 `--label` snapshot plus `add` minus `remove`; then state and board. No further read.
+Null `labels`: omit label writes; apply state and board.
 `bkit issues labels --write` computes and writes each transition.
 `bkit issues labels` computes each transition; MCP writes it.
 ```
@@ -6041,10 +6086,11 @@ Body over 32,767 characters → post as consecutive comments split at line break
 - carriers: workflow `bkit-build`, `bkit-debug`, `bkit-ship`
 
 ```text
-**Limits:** {{caps}} `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below.
+**Limits:** {{caps}} `ask` and `maxAttempts`, read via `bkit counters route --point=`.
 ```
 
 ```retired
+**Limits:** {{caps}} `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below.
 **Limits:** {{caps}} resolved by name via `bkit counters route --limit=` in fenced routing blocks below.
 ```
 
@@ -11323,7 +11369,7 @@ Save the active knowledge rows for the reviewers, who have no shell:
 [prs] **Scope:** Merge the feature's PR into the default integration branch.
 [commits; docs-commits; workflow-pushes] **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
 **Single-write contract:** Every step before the flush creates no git object. Never route back to the **Failure Path**: log the error and continue to the flush.
-**If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+**If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
 **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 **If** `SUMMARY_VERDICT` = FAIL → read `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md` now, because the flush removes the worktree.
 **If** the push failed → do not claim success on the tracker.
@@ -12700,7 +12746,7 @@ For each issue, build target values from the sources in the order listed. The fi
 [tracker-next-labels] **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
 Preserve `bkit:*` and reviewed queues.
 **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
-**Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+**Else if** `bkit:failed` is present → keep `next:*`; add `next:debug` only for a recorded `/bkit-debug` target, replacing the rest.
 **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
 `bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
 Unknown design count/debug mode → `Unapplied`; preserve intent.
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index a0b5d2c75..2679a42c4 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -136,9 +136,9 @@ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected,
 | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
 | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
 | `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
-| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes) | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable. Printed `labels: null` (failed engine read) → one MCP read of the labels, then write them plus `add` minus `remove`; the read failing → write the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` after the lock and keeps the waiting `next:*` before it. Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes). Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
 | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
 | `issue-blockers-check` | Gate on open blockers | parse body marker → read states | `get_issue` relations | JQL `linkedIssues(KEY, "is blocked by") AND statusCategory != Done` | skip |
diff --git a/.bkit/version b/.bkit/version
index 000c85cec..5c78dc77a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,12 +11,12 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "24ea1ac3c56aad001e4d0561ed1aa9b3020ba28fe0bd13e78cb7401d3da6dcc3",
-    ".claude/commands/bkit-auto.md": "36b502c053b754389bb915295db446abbd7395e073cb7579800f8444a31d0baa",
-    ".claude/commands/bkit-build.md": "302b9a5ec28197d706f7629ab9918246036cf32c57881d00ee00fd49cd64b509",
-    ".claude/commands/bkit-debug.md": "85697f151b352aa5b01575c6ec3360a8735832c3ecc7a75b95c891f1541efac7",
-    ".claude/commands/bkit-design.md": "6764abe89b7661abf6f7fb6fe9b4cdfa4fe7f4defa027d2d6094a402a2b60c8e",
-    ".claude/commands/bkit-plan.md": "d9bb3e6558cd9a890153d2e4968c7c388ba764a7440ce3e1ae92c5b4e95f566d",
-    ".claude/commands/bkit-ship.md": "cc5ca3239143ad881e1e18ab7620e1ce945a81f042e397b031cb4454c9ece0cc",
+    ".claude/commands/bkit-auto.md": "bebc0a6ef3c6e1e05ad76ac5c4e6b57e4f31e35a21f3cce62d478026945a8d54",
+    ".claude/commands/bkit-build.md": "636014fb05634a59354ead0514c25f7aa51c94bae598c92e935dd44e09c20325",
+    ".claude/commands/bkit-debug.md": "6e6c749044bbba5c4500342c9f7f745454ba1dbaa0cf4567d508aa1777c2d143",
+    ".claude/commands/bkit-design.md": "0f1c147f35fac05ed447c427dc9d7b4c928a89015afbf3b3af7df027b62f0779",
+    ".claude/commands/bkit-plan.md": "941cce07a4864f32439ab717da0852f6fc735ab5282d16226aaf86f9967e9d58",
+    ".claude/commands/bkit-ship.md": "fae4c16d943b676ea1781999a79c1353ada159e22ebc50a8d643c0ec744b16f0",
     ".claude/agents/bkit-build-challenge-1.md": "db35931f0d332cb8e689323c9a64aea379b5cbd817ee0212bdac97f96b1a1b34",
     ".claude/agents/bkit-build-challenge-2.md": "0fa9e691f6be4428bc72c6e37ec2ca2918b2cb2071da39e09be89b6a612de2e9",
     ".claude/agents/bkit-build-install-skills.md": "0bcdaca32c88e4ec2c86b7e7a1060909ad1d7ba63b19dbf8d4b60abf4f95f30a",
@@ -43,12 +43,12 @@
     ".claude/agents/bkit-ship-update-docs.md": "2ba90415509aea0675e32d1f8edfcb32a145e2a7a70e57e80aa45087ee4e005a",
     ".claude/agents/bkit-utility-compress-markdown.md": "815bef2be9ba4e7ba43ee4c6c70ccc4b65e13f9a323f55105aec0a995dc3ac2e",
     ".claude/agents/bkit-utility-update-documentation.md": "61d31b23b52542e52ee769e39d05b313e5658f942437471ed091d06c30fda57f",
-    ".cursor/commands/bkit-auto.md": "3e59fa0858198916dea1ec2604c4aea172e84f0b040cac992c99e7f0a3566c12",
-    ".cursor/commands/bkit-build.md": "46dc45a592954039499bcef0f0deecc3f0123df61958e2c57df6e7cad6b4a7ec",
-    ".cursor/commands/bkit-debug.md": "68b3f48b86a97095cf66d2cdd04fd950f87063ea2eb61c7c827e10d12d64f42c",
-    ".cursor/commands/bkit-design.md": "f35fc0f15c2c2cc7dfd1e5193474ac523f733f4fb540d83e0158e74e3344d529",
-    ".cursor/commands/bkit-plan.md": "205c956399ff953b1d056ee779b90d2bcf384feaef3ec9fb96df285e6953a1f7",
-    ".cursor/commands/bkit-ship.md": "9c9cfcbfd079ee4d6c8c5c401c9db6b0959f1ce27e6577a2f32aa5be571e7d51",
+    ".cursor/commands/bkit-auto.md": "fc82373b270e49442eae0da5b3b908d83bc514e002c8608dba1e32f70e03f69f",
+    ".cursor/commands/bkit-build.md": "4473eb6f7e858e1b684517973893770996d988cabfda7600349ac579d88e3d03",
+    ".cursor/commands/bkit-debug.md": "9ce0b5659eea1b62188d5a8d61d0ab1c055c10ecfb2360847578d95f935daad0",
+    ".cursor/commands/bkit-design.md": "317b65190b85c738224797f610a90101a0150b95c7de83a0b2f82106ac37d258",
+    ".cursor/commands/bkit-plan.md": "ce111d76407d3a830b1a78fdfdd3139824e54021212f141fbddc6ccf22238855",
+    ".cursor/commands/bkit-ship.md": "83b5ca7db8e6c45a905fc36f1bdb72cda263670522f22adff2e58755981eb279",
     ".cursor/agents/bkit-build-challenge-1.md": "30e47ab6fa637bcb66fe7b5815df4b2bef29541b39b6eae9fe883e5fcd2c0369",
     ".cursor/agents/bkit-build-challenge-2.md": "4b64590a5bbd385abbc2c8a6d22b4ef2459dd0ae333bdb0cdccb244cbbf8ae8e",
     ".cursor/agents/bkit-build-install-skills.md": "46e7baaa75b53f22a3332a025657f62494234db13c577b147ba031533be8072d",
@@ -101,12 +101,12 @@
     ".opencode/agents/bkit-ship-update-docs.md": "dfec681eff1ee5690bbc8aa5968b93d1f079dd4286bd7af93c8f48da6fa638a4",
     ".opencode/agents/bkit-utility-compress-markdown.md": "57881b82b0b28b8ffcbd4c004d315ca67711f75bd78c02cb427f9e869779101e",
     ".opencode/agents/bkit-utility-update-documentation.md": "383445623dc675e75fca7a899fa4f76c328217d73041a94867c8a720fd39d5ab",
-    ".opencode/commands/bkit-auto.md": "2b110366bb4b63b5f16d175ebbbdd6850716f808ab99545b64303a0f0f4d8d2b",
-    ".opencode/commands/bkit-build.md": "47b1f2e1a5e88dd9a4630220bfcc3332e539d371a64b51d1d016e4fe3ff3e924",
-    ".opencode/commands/bkit-debug.md": "42e080e37c8318958c8d8e6ae41c7e7f017478becfa51c8aa969dff901053262",
-    ".opencode/commands/bkit-design.md": "c7c09fb5ab96b277e10fba1d19732efd60af289a79942954fbde4153b0367e7e",
-    ".opencode/commands/bkit-plan.md": "993d49b61c30fc979fc51bc84df0a605a7c2ba9b5544ba61f28ff5d0be26d1e2",
-    ".opencode/commands/bkit-ship.md": "7aed0316bcbaff1fbb1cf78acd6e023d3b51ff76e1f5e7826c756ee7f825eb47",
+    ".opencode/commands/bkit-auto.md": "47f7d658027a7aee60a86c867e561f3b0cc005470e76bd9d10fcd1b330ef2c12",
+    ".opencode/commands/bkit-build.md": "8d6355ef4565439cc03840c0c02b49a5340af5ad8c7e3a417db90b984b828849",
+    ".opencode/commands/bkit-debug.md": "d03539012bd7989960c0950e0c0a654c31e2a2d20de5701d8fd5266c1989fe1b",
+    ".opencode/commands/bkit-design.md": "4752e5b29d10aa6a20b00d60df229d68b5652251f6cac2a805a865f8d9ca73b9",
+    ".opencode/commands/bkit-plan.md": "30f0e751400f537daf0ebc4c9617a34a9ffed209ec093ef02962a10355eb306f",
+    ".opencode/commands/bkit-ship.md": "e5921b34c52143ed030c8e941c2a30879c4efc6230bdc744edb96a0f0a61196a",
     ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
     ".cursor/agents/bkit-design-spike.md": "d51f0d4b1588e225bb5081b027cb7b7b98ce7da07d34f8ad93d5bb91eafceabf",
     ".opencode/agents/bkit-design-spike.md": "c32b99811a6cb273458d20763f66b35a6dbe2fb5c6415c18c35c2b41836ecad7",
@@ -210,8 +210,8 @@
     ".bkit/jsonl.md": "ddd54fb5039ead3690f3c55b5d3967804ca22c5fe96a4f44ed720c27dc36002c",
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
-    ".bkit/trackers.md": "d63538b7150f2ed38bd75deb92021c919c238041ffb113d4afaf0f2d33f764f8",
-    ".bkit/workflows.md": "fe26d874c26e39a46ee2f9647ce1a97b25d9c5181cf4adcceb85215a7fbdc39f",
+    ".bkit/trackers.md": "f33aa4d855d3da042c401ed0c4dc014c249e53b93de46a09e80a33280332f89a",
+    ".bkit/workflows.md": "86a149d1fee2ea588da71c9f11e28ecd08ef43af85f55627059e7503166b67a1",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -235,10 +235,10 @@
     ".opencode/agents/bkit-debug-failure-reproduce.md": "8778eded06d73350677e090d430b77e65dc34f4218e4602b87bead2be322ad49",
     ".codex/agents/bkit-debug-failure-reproduce.toml": "389432b788209ecff7f719ad65f56c97850ccab6bc9705abeb00ebaf4ba7b63a",
     ".bkit/allowlist.json": "79268cabd25db8488d631c42fe8e9f011f06ce365cf807084aef9fa0cafb5b3c",
-    ".claude/agents/bkit-utility-update-tracker.md": "2783f17d8f55253a92bae0515f9713f9a863a4810594efd71d61ffaa49fc7baa",
-    ".cursor/agents/bkit-utility-update-tracker.md": "1a3e35837948a33f9d3917dc30330a595b069d1e8f5017c00d059c991fa2f756",
-    ".opencode/agents/bkit-utility-update-tracker.md": "06d03d7029def3c5fa470d8fcf98d04ab46166808a49d1e48341b76667bf2e9c",
-    ".codex/agents/bkit-utility-update-tracker.toml": "a3e34c9b66b7b75961c553164b4610c123a747a2daa57f44f520a9efc307341e",
+    ".claude/agents/bkit-utility-update-tracker.md": "501503a4d61b0961e925f7a26d201d00f925d62c164a5a247fbb1c63adf8519e",
+    ".cursor/agents/bkit-utility-update-tracker.md": "f69d2d52669a0ff83687ed9abe740e6f3ad812124ddd7dee2eb7f7aeae7e883a",
+    ".opencode/agents/bkit-utility-update-tracker.md": "a48f7ac9a16ecd64eaf7a7b180d24c1503e40803406fb6845f6c728e1cc64668",
+    ".codex/agents/bkit-utility-update-tracker.toml": "cda13b346eecf1f1f419f12b99124bc03a3337238c2d8c6e2730e75c9272ef6b",
     ".claude/agents/bkit-plan-scope-check.md": "caa088b8c54026d7b46b27508f3bb5b15563032dcfa0f847e10ed5ee192a0178",
     ".cursor/agents/bkit-plan-scope-check.md": "7189223391924425cb73f1243ebd628491b707230e712899c9b615701f3517af",
     ".opencode/agents/bkit-plan-scope-check.md": "2e680441262d3ae480046b902ed1c90c0bf4f933aa4607956bfb7115a8c735e5",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 7b90a5885..5284094d0 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1460,7 +1460,7 @@ When `issues labels --write` or `workflows fail --post` cannot read current labe
 | Build close | `next:ship`, including held local close. |
 | Debug close | `next:ship` in PR mode; none in direct `dev` mode. |
 | Ship close | `--phase=merged` replaces the phase and clears every `next:*`. |
-| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`; otherwise no `next:*`. |
+| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock (`workflows fail` without `--token`, `issues labels --failed=on`) keeps the waiting `next:*`. |
 
 Build Steps 7–14 post-code failures (code, test, gate, challenge, verify or CI) pass `/bkit-debug {FID}` as `--next-step`. Steps 1–6 and open-blocker, missing-plan, lock, auth and argument failures omit it. Ship passes its existing debug target on debuggable failures; design, plan, debug and auto failures require human triage and carry no queue label.
 
@@ -1482,7 +1482,7 @@ Issue state semantics (GitHub `open`/`closed` + Projects v2; Linear / Jira `prog
 | `issue-update-phase` | Step 1 of every phase. Sets phase label, tracker-specific "active" state. |
 | `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Keeps the phase, sets the next queue label where applicable and moves the board or issue state to review. |
 | `issue-update-merged` | `/bkit-ship` Step 12. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
-| `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label. |
+| `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label; a failure before the lock keeps the waiting `next:*`. |
 | `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 12 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
 
 ### Comment lifecycle
diff --git a/.claude/agents/bkit-utility-update-tracker.md b/.claude/agents/bkit-utility-update-tracker.md
index 803e1059d..ac38e3f37 100644
--- a/.claude/agents/bkit-utility-update-tracker.md
+++ b/.claude/agents/bkit-utility-update-tracker.md
@@ -89,7 +89,7 @@ autoCompactWindow: 300000
      - Preserve `bkit:*` and reviewed queues.
      - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
      - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
-     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** `bkit:failed` is present → keep `next:*`; add `next:debug` only for a recorded `/bkit-debug` target, replacing the rest.
      - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
        - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
      - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index 66bdc8b29..58aa68c3c 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -50,7 +50,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -67,7 +67,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 996e55df5..42044fb07 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -90,14 +90,15 @@ description: "Build Feature — Autonomous implementation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below; `bkit counters max --point=` reads a limit alone. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -134,6 +135,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
+   - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
@@ -1342,10 +1344,16 @@ This block closes the run in the worktree only and releases the lock. It pushes
 `REF` empty → `{FID}`. Hold the close's `commentFile`, `tracker` and `finalReturn` under the names sub-step 3 uses: `CLOSE_COMMENT_FILE`, `CLOSE_TRACKER`, `FINAL_RETURN`.
 
 
-**Skip if** `ISSUE_ID` empty. Set the issue `In review`:
+**Skip if** `ISSUE_ID` empty. Set the issue `In review`. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
 
 ```bash
-"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+```
+
+Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+
+```bash
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1464,9 +1472,13 @@ This block closes the run in the worktree only and releases the lock. It pushes
    "{BKIT}" issues comment --post --purpose=terminal --workflow=build --file="{STATUS}" --issue="{ISSUE_ID}" --step-number=16 --step-title="Create PR" --owner-repo={OWNER_REPO} --pr-number={PR_NUMBER} --pr-url={PR_URL} --body-file="{CLOSE_COMMENT_FILE}"
    ```
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
-8. **Skip if** `ISSUE_ID` empty.
+8. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   ```bash
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
-   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index aa2111514..892c78a0e 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -69,14 +69,15 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
+- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 - **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
@@ -860,9 +861,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
-   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 8b1bca165..f9f69af64 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -56,10 +56,11 @@ description: "Design Feature — Autonomous design phase"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -532,9 +533,13 @@ description: "Design Feature — Autonomous design phase"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 5f070c755..37c77fb2b 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -56,10 +56,11 @@ description: "Plan Feature — Autonomous plan generation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -441,9 +442,13 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty. Compute the board move:
+3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 07ddb618c..49bfcff50 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -55,14 +55,15 @@ description: "Ship Feature — Autonomous merge and archive"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -81,7 +82,7 @@ description: "Ship Feature — Autonomous merge and archive"
    ```
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
-   **If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+   **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.codex/agents/bkit-utility-update-tracker.toml b/.codex/agents/bkit-utility-update-tracker.toml
index abad1d14b..e311e3c02 100644
--- a/.codex/agents/bkit-utility-update-tracker.toml
+++ b/.codex/agents/bkit-utility-update-tracker.toml
@@ -71,7 +71,7 @@ developer_instructions = """
      - Preserve `bkit:*` and reviewed queues.
      - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
      - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
-     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** `bkit:failed` is present → keep `next:*`; add `next:debug` only for a recorded `/bkit-debug` target, replacing the rest.
      - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
        - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
      - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
diff --git a/.cursor/agents/bkit-utility-update-tracker.md b/.cursor/agents/bkit-utility-update-tracker.md
index b8a4bc8b6..fd9707d0f 100644
--- a/.cursor/agents/bkit-utility-update-tracker.md
+++ b/.cursor/agents/bkit-utility-update-tracker.md
@@ -86,7 +86,7 @@ tools:
      - Preserve `bkit:*` and reviewed queues.
      - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
      - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
-     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** `bkit:failed` is present → keep `next:*`; add `next:debug` only for a recorded `/bkit-debug` target, replacing the rest.
      - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
        - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
      - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index b504aa214..5d455b70a 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -49,7 +49,7 @@ Auto — Phase-routed dispatch of any bkit phase
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -66,7 +66,7 @@ Auto — Phase-routed dispatch of any bkit phase
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 898933522..ea6a06e82 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -89,14 +89,15 @@ Build Feature — Autonomous implementation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below; `bkit counters max --point=` reads a limit alone. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -133,6 +134,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
+   - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
@@ -1341,10 +1343,16 @@ This block closes the run in the worktree only and releases the lock. It pushes
 `REF` empty → `{FID}`. Hold the close's `commentFile`, `tracker` and `finalReturn` under the names sub-step 3 uses: `CLOSE_COMMENT_FILE`, `CLOSE_TRACKER`, `FINAL_RETURN`.
 
 
-**Skip if** `ISSUE_ID` empty. Set the issue `In review`:
+**Skip if** `ISSUE_ID` empty. Set the issue `In review`. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
 
 ```bash
-"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+```
+
+Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+
+```bash
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1463,9 +1471,13 @@ This block closes the run in the worktree only and releases the lock. It pushes
    "{BKIT}" issues comment --post --purpose=terminal --workflow=build --file="{STATUS}" --issue="{ISSUE_ID}" --step-number=16 --step-title="Create PR" --owner-repo={OWNER_REPO} --pr-number={PR_NUMBER} --pr-url={PR_URL} --body-file="{CLOSE_COMMENT_FILE}"
    ```
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
-8. **Skip if** `ISSUE_ID` empty.
+8. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   ```bash
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
-   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 1e121ee1b..20cd486fa 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -68,14 +68,15 @@ Debug Feature — Autonomous diagnosis and remediation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
+- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 - **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
@@ -859,9 +860,13 @@ Debug Feature — Autonomous diagnosis and remediation
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
-   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index ab1cfe2ad..804714ed1 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -55,10 +55,11 @@ Design Feature — Autonomous design phase
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -531,9 +532,13 @@ Design Feature — Autonomous design phase
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index e098cb90b..5074dd75b 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -55,10 +55,11 @@ Plan Feature — Autonomous plan generation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -440,9 +441,13 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty. Compute the board move:
+3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 9343dfb80..7718302db 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -54,14 +54,15 @@ Ship Feature — Autonomous merge and archive
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -80,7 +81,7 @@ Ship Feature — Autonomous merge and archive
    ```
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
-   **If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+   **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.opencode/agents/bkit-utility-update-tracker.md b/.opencode/agents/bkit-utility-update-tracker.md
index 5052677b1..ddf68b56a 100644
--- a/.opencode/agents/bkit-utility-update-tracker.md
+++ b/.opencode/agents/bkit-utility-update-tracker.md
@@ -87,7 +87,7 @@ tools:
      - Preserve `bkit:*` and reviewed queues.
      - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
      - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
-     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** `bkit:failed` is present → keep `next:*`; add `next:debug` only for a recorded `/bkit-debug` target, replacing the rest.
      - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
        - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
      - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index a61ce85fd..05395e40c 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -53,7 +53,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -70,7 +70,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: omit label writes):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 70a09a2f4..62b7f444d 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -93,14 +93,15 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below; `bkit counters max --point=` reads a limit alone. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further challenge round), tests counts test rounds, holistic counts its fix rounds over the whole run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop alone one more full allowance (`bkit counters grant`), and asks again once it is used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=headless`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -137,6 +138,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
+   - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
@@ -1345,10 +1347,16 @@ This block closes the run in the worktree only and releases the lock. It pushes
 `REF` empty → `{FID}`. Hold the close's `commentFile`, `tracker` and `finalReturn` under the names sub-step 3 uses: `CLOSE_COMMENT_FILE`, `CLOSE_TRACKER`, `FINAL_RETURN`.
 
 
-**Skip if** `ISSUE_ID` empty. Set the issue `In review`:
+**Skip if** `ISSUE_ID` empty. Set the issue `In review`. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
 
 ```bash
-"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+```
+
+Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+
+```bash
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1467,9 +1475,13 @@ This block closes the run in the worktree only and releases the lock. It pushes
    "{BKIT}" issues comment --post --purpose=terminal --workflow=build --file="{STATUS}" --issue="{ISSUE_ID}" --step-number=16 --step-title="Create PR" --owner-repo={OWNER_REPO} --pr-number={PR_NUMBER} --pr-url={PR_URL} --body-file="{CLOSE_COMMENT_FILE}"
    ```
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
-8. **Skip if** `ISSUE_ID` empty.
+8. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   ```bash
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
    ```bash
-   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 7f71fa610..7df8d8ba9 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -72,14 +72,15 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
+- **Limits:** `bkit.workflows.debug.fix` / `.soak` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. `{FIX_ATTEMPT}` (Remediate rows) and `{SOAK_ATTEMPT}` (Soak rows) count across every debug run of the feature (`--all-runs`), before and after merge; there is no limit on runs. `{DEBUG_ATTEMPT}` is the run number, `{NORMAL_ATTEMPT}` the run's test round. A limit used up → fix → SOAK. Soak attempts used up with `ask` = true and not headless → the **Loop Question**, where `Try again` gives soak one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. `ask` = true and not headless → the **Loop Question** before each further attempt; a question never resets a count.
 - **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
@@ -863,9 +864,13 @@ $ARGUMENTS
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
-   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index db132ea90..5bd94ae5f 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -59,10 +59,11 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -535,9 +536,13 @@ $ARGUMENTS
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 8f8171db7..56a093c33 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -59,10 +59,11 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -444,9 +445,13 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
-3. **Skip if** `ISSUE_ID` empty. Compute the board move:
+3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
-   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
+   ```
+   Hold `labels` as `LABELS`; exit 80 → read it via the tracker MCP.
+   ```bash
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 14676f1c4..ae0398f9e 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -58,14 +58,15 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*`, `bkit:failed`. Close: `next:plan|next:build|next:ship`. Failure adds `bkit:failed`, `next:debug` for `/bkit-debug`, else clears `next:*` once locked. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=` in fenced routing blocks below. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Failure Path**. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -84,7 +85,7 @@ $ARGUMENTS
    ```
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
-   **If** exit 6 (`--next-step` refused before any write, an unsubstituted placeholder included; no other usage error shares it) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+   **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/dist/commands/workflow/issues.js b/dist/commands/workflow/issues.js
index c1878ba26..691429549 100644
--- a/dist/commands/workflow/issues.js
+++ b/dist/commands/workflow/issues.js
@@ -180,7 +180,7 @@ export function transitionLabels(current, t) {
                 remove.add(l);
         want(label, true);
     }
-    if (t.next !== undefined || t.failed === true) {
+    if (t.next !== undefined) {
         const label = t.next === undefined || t.next === null || t.next === "none"
             ? null
             : `${NEXT_LABEL_PREFIX}${t.next}`;
@@ -352,9 +352,7 @@ async function labelsWrite(ctx) {
     });
     const readFailed = "done" in read && !read.done;
     const transition = transitionOut(ctx, current, t, board);
-    const out = readFailed && ctx.flags.label === undefined
-        ? { ...transition, labels: null, add: [], remove: [], changed: false }
-        : transition;
+    const out = readFailed ? { ...transition, labels: null } : transition;
     const tracker = readFailed
         ? read
         : await attempt("labels", ctx.log, () => writeLabels(target, {
@@ -893,7 +891,7 @@ export const issuesCommand = {
             output: {
                 add: "labels to add",
                 remove: "labels to remove",
-                labels: "the full label set to write; null after a failed read without --label: omit the fallback label write",
+                labels: "the full label set to write; null after a failed read: the fallback reads the issue's labels once and applies `add` / `remove`",
                 changed: "whether add or remove is non-empty",
                 autoRouteSuffix: `"${AUTO_ROUTE_SUFFIX}" when the label set carries ${AUTO_LABEL}, else ""`,
                 trackerState: "Linear or Jira issue state for this transition, from package.json; null under github, none, or no state move",
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 5bf656a56..1ceb31739 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -416,13 +416,22 @@ async function failVerb(ctx) {
         const labels = transitionLabels(current, transition).labels;
         if (merged && !labels.includes("bkit:failed"))
             labels.push("bkit:failed");
-        return transitionLabels(labels, {
-            next: nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(nextStep) ? "debug" : null,
-        }).labels;
+        // A run without its lock failed before its phase started: it keeps the next label it waits under.
+        const debug = nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(nextStep);
+        if (!debug && token === undefined)
+            return labels;
+        return transitionLabels(labels, { next: debug ? "debug" : null }).labels;
     };
     const current = list(ctx.flags.label);
-    let labels = failedSet(current);
-    let add = labels.filter((l) => !current.includes(l));
+    const delta = (have) => {
+        const set = failedSet(have);
+        return {
+            labels: set,
+            add: set.filter((l) => !have.includes(l)),
+            remove: have.filter((l) => !set.includes(l)),
+        };
+    };
+    let { labels, add, remove } = delta(current);
     const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
     // The failure comment, when the step is named.
     let comment = null;
@@ -459,16 +468,10 @@ async function failVerb(ctx) {
         : undefined;
     const labelsWrite = ctx.flags.post === true
         ? await writeFailedLabels(ctx, fid, failedSet, failedState, (read) => {
-            if (read === null) {
-                if (ctx.flags.label === undefined) {
-                    labels = null;
-                    add = [];
-                }
-            }
-            else {
-                labels = failedSet(read);
-                add = labels.filter((label) => !read.includes(label));
-            }
+            if (read === null)
+                labels = null;
+            else
+                ({ labels, add, remove } = delta(read));
         })
         : undefined;
     ctx.emit({
@@ -479,6 +482,7 @@ async function failVerb(ctx) {
         handoverNeeded: token !== undefined &&
             (ctx.flags.maxExceeded === true || state.sentinels.length > 0 || state.soak),
         add,
+        remove,
         labels,
         trackerState: failedState,
         prState,
@@ -2345,7 +2349,8 @@ export const workflowsCommand = {
                 sentinels: "[{name, path}] sentinels that existed before this call removed them",
                 handoverNeeded: "--max-exceeded, a sentinel existed, or a debug run in SOAK mode: write the abort handover",
                 add: "labels in the set that the issue does not carry yet",
-                labels: "the full failed label set; null after a failed --post read without --label: omit the fallback label write",
+                remove: "labels the issue carries that the failed set drops",
+                labels: "the full failed label set; null after a failed --post read: the fallback reads the issue's labels once and applies `add` / `remove`",
                 trackerState: "the Linear or Jira state for the failed issue (null under github, none)",
                 prState: "the --pr PR's state, or null",
                 comment: "the failure comment body (with --step-number), else null; a skipped --error-file is named on its Error line with the reason",
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 9b2e77447..7e8dc7a31 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   },
   "workflows": {
-    "ceiling": 56696,
+    "ceiling": 56674,
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   }
 }
