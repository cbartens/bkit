diff --git a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
index aedd31841..d1c963a5d 100644
--- a/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
+++ b/.agents/plugins/bkit/agents/bkit-utility-update-tracker.md
@@ -45,8 +45,8 @@ tools:
 - **Command output:** Request structured, bounded output from CLIs, APIs and SQL (`--json` plus limit flags, SQL `LIMIT`, `jq` field selection), and filter at the source (time window, environment, issue ID). Do not re-run a fetch whose output is already in context.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
 - **Tracker MCPs:** Where a step names a `bkit issues` verb, use it. **If** the verb prints `tracker.done: false` or exits 80 → repeat the operation through the configured tracker MCP. For every other tracker read or write, use the tracker MCP.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
@@ -83,17 +83,21 @@ tools:
 8. For each issue, build target values from the sources in the order listed. The first source holding a value wins:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
-     - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
-       - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
-       - An existing single `next:*` stands unless `REPORT` corrects it.
+     - Preserve `bkit:*` and reviewed queues.
+     - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
+     - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
+     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
+       - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
+     - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
+       - `bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
+       - Unknown design count/debug mode → `Unapplied`; preserve intent.
      - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
-     - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
-     - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
+     - Finished (including review), failed or merged → `REVIEW_STATE`; verified running → `PROGRESS_STATE`. Labels never establish activity. Otherwise preserve status.
+     - **If** no workflow label is present and the status is empty → `Backlog` or `Todo`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
      - **If** the issue is in progress or review with no workflow label → `Proposed`.
diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index 47d686ad0..351ce3e7e 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -51,7 +51,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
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
index 2bdf7d0c2..80674127f 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -93,7 +93,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -125,9 +125,15 @@ An unconfigured host keeps its wait mechanism.
 
 ## 🤖 Failure Path
 
+Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
+Steps 1–6 omit `NEXT_STEP`.
+
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Drop `--next-step` when `NEXT_STEP` is not held.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
@@ -683,6 +689,10 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 7 — Plan Execute
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
+
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
@@ -768,6 +778,8 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 8 — Plan Verify
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 Run § Pending takeovers first.
 
 1. Derive the attempt the verify artifact is named for:
@@ -864,6 +876,8 @@ Run § Pending takeovers first.
 
 ### 🧠 Step 9 — Plan Gaps Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -949,6 +963,8 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
@@ -1062,6 +1078,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 11 — Build Challenge
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
    - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
@@ -1138,6 +1156,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🤖 Step 12 — Run Tests
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Derive the attempt the test log is named for:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=next
@@ -1188,6 +1208,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 13 — Failure Diagnose
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -1218,6 +1240,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 14 — Failure Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read the strategy the diagnosis was written for:
@@ -1324,7 +1348,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
 **Skip if** `ISSUE_ID` empty. Set the issue `In review`:
 
 ```bash
-"{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1445,7 +1469,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
 8. **Skip if** `ISSUE_ID` empty.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 7ff02115c..eabed6ac4 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -72,7 +72,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -863,8 +863,9 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 6df79972c..5b5422fe6 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -59,7 +59,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -535,8 +535,9 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 8b3dfa6c1..50d46d422 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -59,7 +59,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -446,7 +446,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty. Compute the board move:
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index f0652daae..4645df93b 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -58,7 +58,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -859,7 +859,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    cd "{REPO_ROOT}"; exit $rc
    ```
    Hold `landed.via` as `CLOSE_VIA`, `finalReturn` as `FINAL_RETURN`.
-3. **Skip if** `ISSUE_ID` empty. Compute the label transition and board move:
+3. **Skip if** `ISSUE_ID` empty. Compute the terminal label transition and board move; `--phase=merged` clears every `next:*` label:
    ```bash
    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
diff --git a/.agents/rules.md b/.agents/rules.md
index 1507bae83..df62ca1f9 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -81,9 +81,9 @@
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation; write the body per `.bkit/trackers.md` § Issue shapes.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
-- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
+- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`; otherwise clear `next:*`.
 - **Tracker issue mentions:** Mention an issue ID only together with its title and URL.
 - **Tracker work comments:** For any issue worked on outside `/bkit-*` workflows, post one comment per related issue at the end of every major turn (files changed, commit, PR, finding or blocked stop) with the work done, the outcome and links. Post it as plain markdown with the tracker MCP's comment tool, never through `bkit issues comment`, which is for workflow steps only, and never start it with a `###### bkit:generated` line, because workflows drop every comment that starts with one. Skip turns with no work (Q&A, clarifying questions). Describe the change instead of pasting diffs or restating code, and do not mention @claude or @cursor in the comment body.
 - **Tracker context cut:** Put `###### bkit:ignore-earlier` on its own line in an issue body or comment to drop all earlier content from workflow inputs. Without it, earlier content stays, and the newer text wins where two disagree. Add the marker ONLY with human confirmation, never unprompted in any output.
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index ac4466b7d..d16926a62 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -53,7 +53,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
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
index 3b6296f63..3526d1779 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -94,7 +94,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -126,9 +126,15 @@ An unconfigured host keeps its wait mechanism.
 
 ## 🤖 Failure Path
 
+Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
+Steps 1–6 omit `NEXT_STEP`.
+
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Drop `--next-step` when `NEXT_STEP` is not held.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
@@ -684,6 +690,10 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 7 — Plan Execute
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
+
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
@@ -769,6 +779,8 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 8 — Plan Verify
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 Run § Pending takeovers first.
 
 1. Derive the attempt the verify artifact is named for:
@@ -865,6 +877,8 @@ Run § Pending takeovers first.
 
 ### 🧠 Step 9 — Plan Gaps Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -950,6 +964,8 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
@@ -1063,6 +1079,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 11 — Build Challenge
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
    - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
@@ -1139,6 +1157,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🤖 Step 12 — Run Tests
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Derive the attempt the test log is named for:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=next
@@ -1189,6 +1209,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 13 — Failure Diagnose
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -1219,6 +1241,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 14 — Failure Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read the strategy the diagnosis was written for:
@@ -1325,7 +1349,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
 **Skip if** `ISSUE_ID` empty. Set the issue `In review`:
 
 ```bash
-"{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1446,7 +1470,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
 8. **Skip if** `ISSUE_ID` empty.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index fa96f5a2e..de53361d6 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -73,7 +73,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -864,8 +864,9 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 9bfb5c710..a71c4819d 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -60,7 +60,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -536,8 +536,9 @@ description: "Design Feature — Autonomous design phase (Codex)"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 0508a0c04..291a45753 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -60,7 +60,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -447,7 +447,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty. Compute the board move:
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index c87ec9292..e6886b660 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -59,7 +59,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -861,7 +861,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    cd "{REPO_ROOT}"; exit $rc
    ```
    Hold `landed.via` as `CLOSE_VIA`, `finalReturn` as `FINAL_RETURN`.
-3. **Skip if** `ISSUE_ID` empty. Compute the label transition and board move:
+3. **Skip if** `ISSUE_ID` empty. Compute the terminal label transition and board move; `--phase=merged` clears every `next:*` label:
    ```bash
    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 82c321b4c..11f14267b 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -224,7 +224,7 @@ Tracker payloads (issue text, label transitions, comments); --post / --write sen
 | `fetch` | by hand | `--fid` `--issue` `--session-dir` `--outbox` | Read the run's issue into issue-description.md, issue-comments.json and issue-facts.json; prints the facts, never the body. |
 | `related` | workflow | **`--hits-file`** **`--out`** `--top` `--fid` `--issue` | Fetch each hit of the orchestrator's related-issue search and write the related-issues file. |
 | `blocked-by` | by hand | `--fid` `--issue` | The issues blocking the run's issue, with their states and the ones still open. |
-| `labels` | workflow | `--label` `--phase` `--failed` `--board` `--issue` `--owner-repo` `--write` `--fid` | Label arithmetic for a transition, the tracker state, and the board payload. |
+| `labels` | workflow | `--label` `--phase` `--failed` `--next` `--board` `--issue` `--owner-repo` `--write` `--fid` | Phase or next-workflow label arithmetic, the tracker state, and the board payload. |
 | `comment` | workflow | `--kind` `--purpose` `--audit-slug` `--report` `--step-number` `--step-title` `--workflow` `--workflow-heading` `--verdict` `--failures` `--scope` `--group` `--group-count` `--attempt` `--strategy` `--field` `--owner-repo` `--tree` `--pr-number` `--pr-url` `--run-id` `--artifact` `--ref` `--line` `--body-file` `--section` `--sub-step` `--error` `--error-file` `--stderr-file` `--post` `--session-dir` `--fid` `--issue` `--file` | The exact body of a ###### bkit:generated step, failure, handover, or audit comment; workflow steps only, never for ad-hoc comments. |
 
 ### `ledgers`
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index a5b3a1ab0..fb1a5aaa7 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -81,9 +81,9 @@
 - **Discovered gotchas:** Record each discovered gotcha instead of dropping it silently: append one row per gotcha to `docs/knowledge.jsonl` with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), reusing any existing `key` for the same item.
 - **Tracker issue creation:** Suggest issues instead of creating them, and create one ONLY after explicit human confirmation; write the body per `.bkit/trackers.md` § Issue shapes.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
-- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
+- **Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`; otherwise clear `next:*`.
 - **Tracker issue mentions:** Mention an issue ID only together with its title and URL.
 - **Tracker work comments:** For any issue worked on outside `/bkit-*` workflows, post one comment per related issue at the end of every major turn (files changed, commit, PR, finding or blocked stop) with the work done, the outcome and links. Post it as plain markdown with the tracker MCP's comment tool, never through `bkit issues comment`, which is for workflow steps only, and never start it with a `###### bkit:generated` line, because workflows drop every comment that starts with one. Skip turns with no work (Q&A, clarifying questions). Describe the change instead of pasting diffs or restating code, and do not mention @claude or @cursor in the comment body.
 - **Tracker context cut:** Put `###### bkit:ignore-earlier` on its own line in an issue body or comment to drop all earlier content from workflow inputs. Without it, earlier content stays, and the newer text wins where two disagree. Add the marker ONLY with human confirmation, never unprompted in any output.
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index c44198452..04aec1da4 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -224,7 +224,7 @@ Tracker payloads (issue text, label transitions, comments); --post / --write sen
 | `fetch` | by hand | `--fid` `--issue` `--session-dir` `--outbox` | Read the run's issue into issue-description.md, issue-comments.json and issue-facts.json; prints the facts, never the body. |
 | `related` | workflow | **`--hits-file`** **`--out`** `--top` `--fid` `--issue` | Fetch each hit of the orchestrator's related-issue search and write the related-issues file. |
 | `blocked-by` | by hand | `--fid` `--issue` | The issues blocking the run's issue, with their states and the ones still open. |
-| `labels` | workflow | `--label` `--phase` `--failed` `--board` `--issue` `--owner-repo` `--write` `--fid` | Label arithmetic for a transition, the tracker state, and the board payload. |
+| `labels` | workflow | `--label` `--phase` `--failed` `--next` `--board` `--issue` `--owner-repo` `--write` `--fid` | Phase or next-workflow label arithmetic, the tracker state, and the board payload. |
 | `comment` | workflow | `--kind` `--purpose` `--audit-slug` `--report` `--step-number` `--step-title` `--workflow` `--workflow-heading` `--verdict` `--failures` `--scope` `--group` `--group-count` `--attempt` `--strategy` `--field` `--owner-repo` `--tree` `--pr-number` `--pr-url` `--run-id` `--artifact` `--ref` `--line` `--body-file` `--section` `--sub-step` `--error` `--error-file` `--stderr-file` `--post` `--session-dir` `--fid` `--issue` `--file` | The exact body of a ###### bkit:generated step, failure, handover, or audit comment; workflow steps only, never for ad-hoc comments. |
 
 ### `ledgers`
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 827e8f525..0e1d5dc98 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -453,7 +453,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS` and unresolved locators are left. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-knowledge` | Fold `docs/knowledge.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS`. An entry about upstream behaviour is never retracted from absence of local evidence. `OBSOLETE` appends same-`key` `SUPERSEDED`; `CONTRADICTED` appends the corrected lesson `ACTIVE`. Same locator and `summary` check / same-`key` repair. Same doc-sentence edit; implementation code is not. Same cross-ledger impact report. Same closing compact, on `knowledge`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-roadmap` | Rank next best steps from the board, both `Notes` blocks, `.bkit/issues.jsonl` and open deferrals / failures. When a tracker is wired, always names the next milestone and the next distinct umbrella; a child is included only when open, unblocked, and able to start now. Those containers stay visible and enter the list only by priority, one row each, action = those children. List length is `package.json` `bkit.prompts.roadmapNext` (positive integer; absent or invalid → 25). Due audits compete by priority (risk covered first, then how overdue) for at most 3 rows. The length hint sits in the generated `roadmap-status` header. The full workflow is the default recommendation. An item with no tracker issue (ledger row, due audit) gets a file-an-issue-first recommendation, shaped per `.bkit/trackers.md` § Issue shapes, when a tracker is wired. Rewrites only the `roadmap-analysis` block; bugs and deferrals it finds go under `Found Bugs` in its output for the caller to record. Appends no ledger rows; its one ledger write is a closing best-effort `bkit ledgers compact --ledger=issues` (`.bkit/jsonl.md` § Compaction), which removes superseded `feature` rows and adds none — `.bkit/issues.jsonl` has no updater of its own, and this is the utility that already folds it. |
-| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from the workflow label, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
+| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus the lifecycle's `next:*` queue label alongside completed phases (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from workflow completion or active-state evidence, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
 | `bkit-utility-compress-markdown` | Token-optimize a single markdown file; preserve 100 % load-bearing tokens. **Destructive** (overwrites target). |
 | `bkit-utility-update-documentation` | Sync every doc in `.agents/docs.md` with system state — drift cleanup across multiple plans. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. |
 
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index 575025493..6e0f034ae 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -63,6 +63,8 @@ All three preserve the generated h6 marker on the tested bodies. Repeated reads
 
 ## Marker contract
 
+Label replacement and unavailable-label fallback follow `.bkit/workflows.md` § Tracker Integration; each workflow's **Labels** header carries the provider call.
+
 Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.
 
 In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.
@@ -134,8 +136,8 @@ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected,
 | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
 | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
 | `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
-| `issue-update-review` | phase Close hand-off (non-terminal) | no-op (label carries) | `save_issue` state `bkit.tracker.linear.review` | transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-failed` | Failure Path additive `bkit:failed` | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes) | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
 | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
@@ -216,7 +218,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 | `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
 | `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |
 
-**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the work type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
+**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` queue label when waiting for another workflow, including alongside a completed phase (`.agents/rules.md` § Tracker next labels). Active or merged issues without `bkit:failed`, and standing issues, carry no queue label. The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the work type carries the type. Never add a phase label or a `bkit:*` label by hand, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
 
 **Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index fa6186380..7369fb7cd 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -209,7 +209,7 @@ Every phase command (`design`, `plan`, `build`, `debug`, `ship`) shares this ske
 6. Step 2 — Worktree Setup         (`bkit worktrees setup`: create / resume / adopt; create / resume under `bkit.workflows.minFreeGb` free → `max` disk-prune steps first, still under → exit 12 (`.bkit/templates.md` § Disk prune); copy `bkit.workflows.worktree.copy` (default `.env`, `.env.local`), link `.bkit/.env` to the main checkout's copy (bkit's own token file; copied where a symlink is refused), `direnv allow` a `.envrc` identical to the main checkout's, install unless `bkit.workflows.worktree.install` is false; `bkit workflows start` + `bkit runtime row`; save input; `start-workflow` + `worktree-setup` step entries committed on `feat/{FID}`)
 7. Phase-specific steps            (subagent invocations, gates, per-step new comment post)
 8. Summary step                    (`bkit workflows summary` → commit → push (build and debug only) → verdict)
-9. Close Workflow                  (`bkit workflows close`, lock release, state → hand-off via `issue-update-review`; ship terminal `bkit:merged` + In Review via `issue-update-merged` (issue left OPEN — human reviews + closes); non-ship phases update state only, phase label unchanged; **final return** = verbatim `{phase}-summary.md` to user, then a plain-English offer, as the last actions)
+9. Close Workflow                  (`bkit workflows close`, lock release, state → hand-off via `issue-update-review`; ship terminal `bkit:merged` + In Review via `issue-update-merged` (issue left OPEN — human reviews + closes); non-ship phases keep the phase and set the next queue label where applicable; **final return** = verbatim `{phase}-summary.md` to user, then a plain-English offer, as the last actions)
 ```
 
 **Step convention:** every step ends with a `### 🔒 Gate N — {Step Name}` checklist (verify before you proceed) and a new tracker comment with one fenced section (§ Comment Lifecycle).
@@ -255,7 +255,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Foreign path** | Contract | debug | Exit 10 from `steps finish` or `workflows close` on `dev` = a file the run commits was modified before the run → **STOP** and write the `**Action needed — Foreign path:**` line (commit or revert the file, then say "continue"), recording the wait (`owner-pause`, `reason=foreign-path`) and the reply (`owner-answer`), never the **Failure Path**. |
 | **gh MCP fallback** | Contract | design, plan, build, debug, ship | `gh` primary for PR / CI / merge; exit 80 or `runtimeGithubCli` = false → mapped MCP tool, recorded with `bkit prs transport-row`; tracker reads and writes go through `bkit` verbs. One identical line in all five. |
 | **External tools** | Contract | auto | `gh` reads the PR and its CI run inside `bkit runs context`; exit 80 → **Failure Path**; tracker reads and writes go through `bkit` verbs, the tracker MCP only on `tracker.done` = false or exit 80. |
-| **Tracker** / **Labels** / **Comments** | Contract | all 6, once per tracker block | `bkit` verbs read and write the tracker; its MCP tools only when a verb exits 80 or prints `done` = false; writes best-effort, retry once after 5s. Phase labels mutually exclusive; a phase start drops `next:*` and `bkit:failed`; `bkit:auto`, `bkit:failed` additive (§ Tracker Integration); `bkit issues labels --write` writes each transition, the **Labels** line names the MCP fallback call. A step's `bkit` block posts its `comment` with `--post` before its gate and prints `tracker`; `tracker.done` = false → the tracker MCP posts it. Every gate includes `Issue comment attempted (Step N section)` without listing it; never edit prior content (§ Comment Lifecycle). |
+| **Tracker** / **Labels** / **Comments** | Contract | all 6, once per tracker block | `bkit` verbs read and write the tracker; its MCP tools only when a verb exits 80 or prints `done` = false; writes best-effort, retry once after 5s. Phase labels mutually exclusive; a phase start drops `next:*` and `bkit:failed`; close keeps the phase and sets `next:*` where a workflow follows; `bkit:auto`, `bkit:failed` additive (§ Tracker Integration); `bkit issues labels --write` writes each transition, the **Labels** line names the MCP fallback call. A step's `bkit` block posts its `comment` with `--post` before its gate and prints `tracker`; `tracker.done` = false → the tracker MCP posts it. Every gate includes `Issue comment attempted (Step N section)` without listing it; never edit prior content (§ Comment Lifecycle). |
 | **No issue** | Contract | design, plan, build, debug, ship | `ISSUE_ID` empty → run issue-less: no issue-tied tracker read, label, comment or board call; emit the no-issue warning once `FID` is held (§ Best-effort runs (no issue, no plan)). |
 | **Limits** | Contract | build, debug, ship | Each ask point's `ask` and limit from `package.json` `bkit.workflows.<workflow>.<point>`, frozen in the run's `workflow-started` row and read by `bkit counters route --point=` / `bkit counters max --point=` with `--file` and `--workflow` (§ Ask points). |
 | **Modes** | Contract | debug | `PUSH_MODE` (`PR\|LOCAL`) and `DEBUG_MODE` (`NORMAL\|SOAK`), both set at Step 1. |
@@ -825,7 +825,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 
 **Standard failure (always):**
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`, then one call: `bkit workflows fail --workflow= --fid= --month= --token={LOCK_TOKEN} [--max-exceeded] {LABEL_FLAGS} --step-number= --step-title= --sub-step= --error-file="{LOG_DIR}/{workflow}-error.md" [--stderr-file=] [--next-step=]` (ship adds `--pr=`; both file flags are dropped while the log folder is not held: `{LOG_DIR}`, ship `{WORKTREE_PATH}`). An `--error-file` or `--stderr-file` that is missing, is not the run's `{workflow}-error.md` or `{workflow}-stderr.md` in its log folder, links out of it, is not a regular file with one link, or cannot be rewritten is skipped: never read, rewritten or quoted, named in `refusedFiles` (an error file also on the comment's `Error:` line, with the reason), and the failure is still recorded. State is changed only with a `--token`. An empty one counts as absent, because the failure came before Step 1 took the lock. With a token, the call appends `workflow-failed` (nothing when `status.jsonl` does not exist yet), aborts a rebase or merge in progress in the run's worktree, releases the caller's own lock (another owner's stays, reported as `lock.heldBy`), clears the sentinels (`.rebase-failed`; ship `.deferred-blocked`). Exit 6 = a refused `--next-step`: not one `/bkit-*` command line (a `/bkit-` command name, then optional single-space-separated arguments of letters, digits, `#`, `.`, `_` and `-`), or still holding an unsubstituted `{UPPER}` placeholder (refused before any write, no other usage error uses it). Exit 5 = the lock file survived; the printed comment already says `Lock removal failed`. It always prints `labels` (the current labels plus `bkit:failed`; a ship whose `--pr` already MERGED also moves to `bkit:merged`), `trackerState`, `handoverNeeded` (`--max-exceeded`, a sentinel existed, or a debug run in `SOAK`), and the `### Workflow Failure` `comment`. No dev push.
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`, then one call: `bkit workflows fail --workflow= --fid= --month= --token={LOCK_TOKEN} [--max-exceeded] {LABEL_FLAGS} --step-number= --step-title= --sub-step= --error-file="{LOG_DIR}/{workflow}-error.md" [--stderr-file=] [--next-step=]` (ship adds `--pr=`; both file flags are dropped while the log folder is not held: `{LOG_DIR}`, ship `{WORKTREE_PATH}`). An `--error-file` or `--stderr-file` that is missing, is not the run's `{workflow}-error.md` or `{workflow}-stderr.md` in its log folder, links out of it, is not a regular file with one link, or cannot be rewritten is skipped: never read, rewritten or quoted, named in `refusedFiles` (an error file also on the comment's `Error:` line, with the reason), and the failure is still recorded. State is changed only with a `--token`. An empty one counts as absent, because the failure came before Step 1 took the lock. With a token, the call appends `workflow-failed` (nothing when `status.jsonl` does not exist yet), aborts a rebase or merge in progress in the run's worktree, releases the caller's own lock (another owner's stays, reported as `lock.heldBy`), clears the sentinels (`.rebase-failed`; ship `.deferred-blocked`). Exit 6 = a refused `--next-step`: not one `/bkit-*` command line (a `/bkit-` command name, then optional single-space-separated arguments of letters, digits, `#`, `.`, `_` and `-`), or still holding an unsubstituted `{UPPER}` placeholder (refused before any write, no other usage error uses it). Exit 5 = the lock file survived; the printed comment already says `Lock removal failed`. It always prints `labels` (the current phase plus `bkit:failed`, replacing stale `next:*` with `next:debug` only when `--next-step` targets `/bkit-debug`, otherwise clearing queue labels; a ship whose `--pr` already MERGED also moves to `bkit:merged`), `trackerState`, `handoverNeeded` (`--max-exceeded`, a sentinel existed, or a debug run in `SOAK`), and the `### Workflow Failure` `comment`. No dev push.
 2. `--post` posts `comment` and writes the labels and state (`tracker`, `labelsWrite`). If either prints `done` = false, the tracker MCP does that write.
 
 **Conditional handover** — only when `handoverNeeded` **and** a worktree exists. The handover agent `cd`s to `{WORKTREE_PATH}`. `/bkit-debug` decides `DEBUG_MODE` at Step 1, before the worktree exists, so a failure before the worktree goes straight to STOP:
@@ -1436,19 +1436,33 @@ Pluggable via `bkit install --tracker=<github|linear|jira|none>`. `bkit` verbs r
 
 ### Phase labels (mutually exclusive)
 
-Phase labels carry the `bkit:` namespace, so they cannot clash with consumer labels. Workflow code keeps them mutually exclusive: drop the prior phase label from `{LABELS}` before adding the new one. A phase start also drops every `next:*` label (next best workflow for an issue no workflow has started) and `bkit:failed` (a new run supersedes the failed one).
+Phase labels carry the `bkit:` namespace, so they cannot clash with consumer labels. They identify the active or most recently run workflow. A phase start drops the prior phase, every `next:*` queue label and `bkit:failed` (a new run supersedes the failed one).
 
 <!-- prettier-ignore -->
 | Label | Meaning |
 | --- | --- |
-| `bkit:design` | `/bkit-design` running |
-| `bkit:plan` | `/bkit-plan` running |
-| `bkit:build` | `/bkit-build` running |
-| `bkit:debug` | `/bkit-debug` running |
-| `bkit:ship` | `/bkit-ship` running |
+| `bkit:design` | `/bkit-design` active or most recently completed |
+| `bkit:plan` | `/bkit-plan` active or most recently completed |
+| `bkit:build` | `/bkit-build` active or most recently completed |
+| `bkit:debug` | `/bkit-debug` active or most recently completed |
+| `bkit:ship` | `/bkit-ship` active or failed |
 | `bkit:merged` | `/bkit-ship` completed; PR merged to `dev`; issue left **In Review** (open) — a human reviews post-merge and closes manually (bkit never auto-closes) |
 
-The phase label is kept through Close. The tracker state (GitHub `open`, Linear / Jira review state) carries the completion signal, and the label tells reviewers which workflow finished and names the next best one (`bkit:design` → plan, `bkit:plan` → build, `bkit:build` / `bkit:debug` → ship; with `bkit:failed` → debug). Ship exception: Close swaps `bkit:ship` → `bkit:merged`.
+Close keeps the phase label and sets the review status. Independent `next:*` labels identify issues waiting for another workflow, including completed phases. Bare `/bkit-auto` keeps `bkit:*` precedence over `next:*`; queue labels are tracker and board filters.
+
+When `issues labels --write` or `workflows fail --post` cannot read current labels and has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case, while retaining state and board fallback. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
+
+<!-- prettier-ignore -->
+| Transition | Queue intent |
+| --- | --- |
+| Design close | `next:plan` for 0–1 suggested plans; none for a split into 2+ child plans. |
+| Plan close | `next:build`. |
+| Build close | `next:ship`, including held local close. |
+| Debug close | `next:ship` in PR mode; none in direct `dev` mode. |
+| Ship close | `--phase=merged` replaces the phase and clears every `next:*`. |
+| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`; otherwise no `next:*`. |
+
+Build Steps 7–14 post-code failures (code, test, gate, challenge, verify or CI) pass `/bkit-debug {FID}` as `--next-step`. Steps 1–6 and open-blocker, missing-plan, lock, auth and argument failures omit it. Ship passes its existing debug target on debuggable failures; design, plan, debug and auto failures require human triage and carry no queue label.
 
 ### Additive labels (do not drop phase)
 
@@ -1456,7 +1470,7 @@ The phase label is kept through Close. The tracker state (GitHub `open`, Linear
 | Label | Added by | When |
 | --- | --- | --- |
 | `bkit:auto` | Human (via tracker UI) at issue creation | Opt-in gate for `/bkit-auto` CI-mode (ship / debug) dispatch: the `bkit_gate` job in `bkit-cloud.yml` starts no agent when it is absent. No workflow removes it; build and debug re-read it after their push and stop nothing. |
-| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; human triage required. Phase label persists alongside, so reviewers see which workflow failed. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 12 `bkit:merged`. |
+| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; the phase persists. A debug next-step adds `next:debug`; other failures require human triage. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 12 `bkit:merged`. |
 
 ### Tracker-specific state
 
@@ -1466,7 +1480,7 @@ Issue state semantics (GitHub `open`/`closed` + Projects v2; Linear / Jira `prog
 | Snippet | When |
 | --- | --- |
 | `issue-update-phase` | Step 1 of every phase. Sets phase label, tracker-specific "active" state. |
-| `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Hand-off state (GitHub no-op — phase label carries signal; Linear / Jira `review`). |
+| `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Keeps the phase, sets the next queue label where applicable and moves the board or issue state to review. |
 | `issue-update-merged` | `/bkit-ship` Step 12. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
 | `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label. |
 | `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 12 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
@@ -1734,11 +1748,14 @@ bkit issues labels --phase=<design|plan|build|debug|ship|merged> --label=… →
 # Additive label (phase label persists alongside):
 bkit issues labels --failed=on|off --label=… → `labels` → `issue-update-failed` tracker snippet
 
+# Next-workflow intent (keeps the phase and replaces prior next:*; none clears it; refuses --phase):
+bkit issues labels --next=<design|plan|build|debug|ship|none> --label=… → `labels` → `issue-update-review` tracker snippet
+
 # Auto-route marker (no transition flag needed):
 bkit issues labels --label=… → `autoRouteSuffix` → `AUTO_ROUTE_SUFFIX` in the fence that commits or dispatches
 ```
 
-Phase labels (`bkit:design`/`bkit:plan`/`bkit:build`/`bkit:debug`/`bkit:ship`/`bkit:merged`) are mutually exclusive: drop the old one before adding the new one. `--phase` also drops every `next:*` label and `bkit:failed` (refuses `--failed=on`), so a started issue carries no stale next-step hint or Failure Path marker. `bkit:failed` skips the drop on its own and lives alongside the phase label. `--board=progress|review` adds the Projects v2 payloads. `trackerState` = the Linear or Jira state the transition moves to: `progress` on a phase start or `--board=progress`, `review` on `bkit:merged`, `bkit:failed` or `--board=review`, named by package.json `bkit.tracker.linear` / `bkit.tracker.jira` `progress` / `review` (defaults `started` / `In Review` on Linear, `In Progress` / `In Review` on Jira); null under github and none.
+Phase labels (`bkit:design`/`bkit:plan`/`bkit:build`/`bkit:debug`/`bkit:ship`/`bkit:merged`) are mutually exclusive: drop the old one before adding the new one. `--phase` also drops every `next:*` label and `bkit:failed` (refuses `--failed=on`), so a started issue carries no stale next-step hint or Failure Path marker. `--next=design|plan|build|debug|ship|none` replaces queue intent while keeping the phase and refuses a simultaneous `--phase`; `none` clears queue labels. `bkit:failed` on its own lives alongside the phase label. `--board=progress|review` adds the Projects v2 payloads. `trackerState` = the Linear or Jira state the transition moves to: `progress` on a phase start or `--board=progress`, `review` on `bkit:merged`, `bkit:failed` or `--board=review`, named by package.json `bkit.tracker.linear` / `bkit.tracker.jira` `progress` / `review` (defaults `started` / `In Review` on Linear, `In Progress` / `In Review` on Jira); null under github and none.
 
 ### Local gate scripts
 
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 283815b5e..3ce763c97 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -26,6 +26,80 @@ const ALL = ["auto", ...PHASES] as const;
 const workflow = (name: string) =>
   fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");
 
+describe("workflow queue handoffs", () => {
+  it("close issues labels lines pass the lifecycle --next value", () => {
+    for (const tracker of ["github", "linear", "jira"] as const) {
+      const closes = Object.fromEntries(
+        PHASES.map((phase) => [
+          phase,
+          stepBody(substituteWorkflow(workflow(phase), tracker).output, /Close Workflow/),
+        ]),
+      );
+      expect(closes.plan).toMatch(
+        /issues labels[^\n]*--next=build[^\n]*--board=review|issues labels[^\n]*--board=review[^\n]*--next=build/,
+      );
+      const buildCloses = reviewQueueLines(closes.build!);
+      expect(buildCloses).toHaveLength(2);
+      for (const line of buildCloses) expect(line).toContain("--next=ship");
+      expect(closes.design).toMatch(/issues labels[^\n]*--next=/);
+      expect(closes.design).toMatch(
+        /(?:0[–-]1|0\s*(?:or|\/|–|-)\s*1|at most (?:one|1)|(?:zero|0).{0,30}(?:one|1))/i,
+      );
+      expect(closes.design).toMatch(/(?:2\+|two or more|(?:>=|≥)\s*2)/i);
+      expect(closes.design).toMatch(/\bnone\b/);
+      expect(closes.design).toMatch(/\bplan\b/);
+      expect(closes.debug).toMatch(/issues labels[^\n]*--next=/);
+      expect(closes.debug).toMatch(/PR_NUMBER|PR.mode/);
+      expect(closes.debug).toMatch(/\bship\b/);
+      expect(closes.debug).toMatch(/\bnone\b/);
+      expect(closes.ship).toMatch(/issues labels[^\n]*--phase=merged/);
+      for (const phase of PHASES) {
+        const rendered = substituteWorkflow(workflow(phase), tracker).output;
+        expect(rendered, `${phase}/${tracker}`).toMatch(/labels: \[\{LABELS\}\]/);
+        expect(closes[phase]).toMatch(
+          /printed.*labels.*trackerState|labels.*trackerState.*printed/,
+        );
+      }
+      const linear = substituteWorkflow(workflow("plan"), "linear").output;
+      expect(linear).toMatch(
+        /save_issue_label[^\n]*save_issue\([^\n]*labels:[^\n]*save_issue\([^\n]*state:/,
+      );
+    }
+  });
+
+  it("build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP", () => {
+    const source = workflow("build");
+    const failure = stepBody(source, /Failure Path/);
+    expect(failure).toMatch(/workflows fail[^\n]*--next-step=/);
+    expect(failure).toMatch(/NEXT_STEP/);
+    expect(failure).toMatch(/(?:drop|omit)[^\n]*--next-step[^\n]*(?:empty|unset|not held)/i);
+    const sections = source.split(/(?=^#{2,3} .*Step \d+ —)/m);
+    for (const number of [7, 8, 9, 10, 11, 12, 13, 14]) {
+      const section = sections.find((text) => new RegExp(`^#{2,3} .*Step ${number} —`).test(text));
+      expect(section, `Step ${number}`).toBeDefined();
+      expect(section, `Step ${number}`).toMatch(
+        /NEXT_STEP[^\n]*\/bkit-debug|\/bkit-debug[^\n]*NEXT_STEP/,
+      );
+    }
+    for (const number of [1, 2, 3, 4, 5, 6]) {
+      const section = sections.find((text) => new RegExp(`^#{2,3} .*Step ${number} —`).test(text));
+      expect(section, `Step ${number}`).toBeDefined();
+      expect(section, `Step ${number}`).not.toMatch(
+        /NEXT_STEP[^\n]*\/bkit-debug|\/bkit-debug[^\n]*NEXT_STEP/,
+      );
+    }
+    expect(source).toMatch(
+      /(?:blocker|missing.plan|lock|auth|argument)[^\n]*(?:NEXT_STEP|next.step)/i,
+    );
+  });
+});
+
+function reviewQueueLines(text: string): string[] {
+  return text
+    .split("\n")
+    .filter((line) => line.includes("issues labels") && line.includes("--board=review"));
+}
+
 describe("interrupted reviewers", () => {
   it("routes a different refused reviewer through its own continuation", () => {
     for (const phase of ["build", "design", "plan"]) {
diff --git a/.bkit/core/engine/commands/workflow/issues.test.ts b/.bkit/core/engine/commands/workflow/issues.test.ts
index 3a80778b8..47eb0d77d 100644
--- a/.bkit/core/engine/commands/workflow/issues.test.ts
+++ b/.bkit/core/engine/commands/workflow/issues.test.ts
@@ -20,6 +20,252 @@ import { stampMarker } from "./tracker";
 import { FENCE_CLOSE, FENCE_INSTRUCTION_LINES, FENCE_OPEN } from "./context";
 
 const dirs: string[] = [];
+
+describe("orthogonal workflow queues", () => {
+  it("auto failure uses issues labels and preserves unrelated labels without next:debug", async () => {
+    const cwd = dir({ tracker: { default: "linear" } });
+    const key = process.env.BKIT_LINEAR_API_KEY;
+    process.env.BKIT_LINEAR_API_KEY = "test-key";
+    const calls: Array<{ query: string; variables: { input?: Record<string, unknown> } }> = [];
+    const current = ["customer", "bkit:plan", "bkit:auto", "next:build"];
+    const answers = [
+      { data: { issue: { labels: { nodes: current.map((name) => ({ name })) } } } },
+      {
+        data: {
+          issue: {
+            id: "issue",
+            team: { id: "team", states: { nodes: [{ id: "review", name: "In Review" }] } },
+          },
+          issueLabels: {
+            nodes: ["bkit:failed", "next:build"].map((name) => ({ id: name, name, team: null })),
+          },
+        },
+      },
+      { data: { issueUpdate: { success: true } } },
+      { data: { issueUpdate: { success: true } } },
+    ];
+    vi.stubGlobal(
+      "fetch",
+      vi.fn(async (_url: string, init: RequestInit) => {
+        calls.push(JSON.parse(String(init.body)));
+        return new Response(JSON.stringify(answers.shift()));
+      }),
+    );
+    try {
+      const result = await run(cwd, [
+        "issues",
+        "labels",
+        "--write",
+        "--failed=on",
+        "--issue=ENG-4",
+      ]);
+      expect(result.code, result.err).toBe(0);
+      expect(result.json.tracker).toMatchObject({ done: true });
+      expect(result.json.labels).toEqual(["customer", "bkit:plan", "bkit:auto", "bkit:failed"]);
+      expect(calls[2]!.variables.input).toEqual({
+        addedLabelIds: ["bkit:failed"],
+        removedLabelIds: ["next:build"],
+      });
+      expect(calls[3]!.variables.input).toEqual({ stateId: "review" });
+    } finally {
+      vi.unstubAllGlobals();
+      restoreQueueEnvironment("BKIT_LINEAR_API_KEY", key);
+    }
+  });
+  it("transitionLabels sets and clears next:* alongside bkit:<phase> and refuses combining --phase with --next", async () => {
+    const current = ["customer", "bkit:plan", "bkit:auto", "next:plan"];
+    for (const [next, queued] of [
+      ["design", ["next:design"]],
+      ["plan", ["next:plan"]],
+      ["build", ["next:build"]],
+      ["debug", ["next:debug"]],
+      ["ship", ["next:ship"]],
+      [null, []],
+    ] as const) {
+      const transition = { phase: undefined, next };
+      const result = transitionLabels(current, transition);
+      expect(result.labels).toEqual(["customer", "bkit:plan", "bkit:auto", ...queued]);
+      expect(transitionLabels(result.labels, transition).labels).toEqual(result.labels);
+    }
+    expect(transitionLabels([...current, "bkit:failed"], { phase: "build" }).labels).toEqual([
+      "customer",
+      "bkit:auto",
+      "bkit:build",
+    ]);
+    expect(transitionLabels(current, { phase: "merged" }).labels).toEqual([
+      "customer",
+      "bkit:auto",
+      "bkit:merged",
+    ]);
+    const cwd = dir();
+    for (const flags of [["--phase=plan", "--next=build"], ["--next=invalid"], ["--next="]]) {
+      expect((await run(cwd, ["issues", "labels", ...flags])).code).toBe(2);
+    }
+    const cleared = await run(cwd, [
+      "issues",
+      "labels",
+      "--label=bkit:plan",
+      "--label=next:build",
+      "--next=none",
+    ]);
+    expect(cleared.code).toBe(0);
+    expect(cleared.json.labels).toEqual(["bkit:plan"]);
+  });
+
+  it("bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira", async () => {
+    expect(await checkNextProviderWrites()).toEqual(["github", "linear", "jira"]);
+  });
+});
+
+function restoreQueueEnvironment(key: string, value: string | undefined) {
+  if (value === undefined) delete process.env[key];
+  else process.env[key] = value;
+}
+
+async function checkNextProviderWrites() {
+  const completed: string[] = [];
+  const originalPath = process.env.PATH;
+  const originalLinear = process.env.BKIT_LINEAR_API_KEY;
+  const originalJira = process.env.BKIT_JIRA_API_KEY;
+  const current = ["customer", "bkit:plan", "bkit:auto", "next:plan"];
+  try {
+    for (const tracker of ["github", "linear", "jira"]) {
+      const cwd = dir({
+        tracker: {
+          default: tracker,
+          github: { project: false },
+          jira: { site: "https://tracker.example", project: "ENG" },
+        },
+      });
+      const calls: Array<{
+        id?: number;
+        query?: string;
+        variables?: { input?: Record<string, unknown> };
+        method?: string;
+        params?: { name?: string; arguments?: Record<string, unknown> };
+      }> = [];
+      const bin = path.join(cwd, "bin");
+      fs.mkdirSync(bin);
+      fs.writeFileSync(
+        path.join(bin, "gh"),
+        `#!/bin/sh\ncase "$*" in\n*"--method POST"*) cat > "${cwd}/posted.json"; echo '{}' ;;\n*"--method DELETE"*) printf '%s' "$*" > "${cwd}/deleted.txt"; echo '{}' ;;\n*) echo '${JSON.stringify(current)}' ;;\nesac\n`,
+        { mode: 0o755 },
+      );
+      process.env.PATH = `${bin}:${originalPath}`;
+      process.env.BKIT_LINEAR_API_KEY = "test-key";
+      process.env.BKIT_JIRA_API_KEY = "test-key";
+      vi.stubGlobal(
+        "fetch",
+        vi.fn(async (_url: string, init: RequestInit) => {
+          const request = JSON.parse(String(init.body)) as (typeof calls)[number];
+          calls.push(request);
+          if (tracker === "linear") {
+            const query = request.query ?? "";
+            const data = query.includes("issueUpdate")
+              ? { issueUpdate: { success: true } }
+              : query.includes("issueLabels")
+                ? {
+                    issue: {
+                      id: "issue-id",
+                      team: {
+                        id: "team-id",
+                        states: { nodes: [{ id: "review-id", name: "In Review" }] },
+                      },
+                    },
+                    issueLabels: {
+                      nodes: ["next:build", "next:plan"].map((name) => ({
+                        id: name,
+                        name,
+                        team: null,
+                      })),
+                    },
+                  }
+                : { issue: { labels: { nodes: current.map((name) => ({ name })) } } };
+            return new Response(JSON.stringify({ data }));
+          }
+          if (request.method === "notifications/initialized")
+            return new Response(null, { status: 202 });
+          const name = request.params?.name;
+          const result =
+            request.method === "initialize"
+              ? { protocolVersion: "2025-06-18", capabilities: {} }
+              : {
+                  content: [
+                    {
+                      type: "text",
+                      text: JSON.stringify(
+                        name === "getJiraIssue"
+                          ? { fields: { labels: current } }
+                          : name === "executeRead" &&
+                              request.params?.arguments?.name === "listJiraIssueTransitions"
+                            ? { transitions: [{ id: "review-id", to: { name: "In Review" } }] }
+                            : {},
+                      ),
+                    },
+                  ],
+                };
+          return new Response(JSON.stringify({ jsonrpc: "2.0", id: request.id, result }), {
+            headers: { "content-type": "application/json", "mcp-session-id": "fixture" },
+          });
+        }),
+      );
+      const result = await run(cwd, [
+        "issues",
+        "labels",
+        "--write",
+        "--next=build",
+        "--board=review",
+        `--issue=${tracker === "github" ? "12" : "ENG-4"}`,
+        "--owner-repo=o/r",
+      ]);
+      expect(result.code, tracker).toBe(0);
+      expect(result.json.labels, tracker).toEqual([
+        "customer",
+        "bkit:plan",
+        "bkit:auto",
+        "next:build",
+      ]);
+      expect(result.json.tracker, tracker).toMatchObject({ done: true });
+      const verify: Record<string, () => void> = {
+        github: () => {
+          expect(JSON.parse(fs.readFileSync(path.join(cwd, "posted.json"), "utf8"))).toEqual({
+            labels: ["next:build"],
+          });
+          expect(fs.readFileSync(path.join(cwd, "deleted.txt"), "utf8")).toContain("next%3Aplan");
+        },
+        linear: () => {
+          expect(
+            calls.filter((c) => c.query?.includes("issueUpdate")).map((c) => c.variables?.input),
+          ).toEqual([
+            { addedLabelIds: ["next:build"], removedLabelIds: ["next:plan"] },
+            { stateId: "review-id" },
+          ]);
+        },
+        jira: () => {
+          expect(
+            calls.find((c) => c.params?.name === "editJiraIssue")?.params?.arguments,
+          ).toMatchObject({
+            fields: { labels: ["customer", "bkit:plan", "bkit:auto", "next:build"] },
+          });
+          expect(calls.at(-1)?.params?.arguments).toMatchObject({ transitionId: "review-id" });
+        },
+      };
+      verify[tracker]!();
+      completed.push(tracker);
+    }
+  } finally {
+    vi.unstubAllGlobals();
+    for (const [key, value] of [
+      ["PATH", originalPath],
+      ["BKIT_LINEAR_API_KEY", originalLinear],
+      ["BKIT_JIRA_API_KEY", originalJira],
+    ] as const) {
+      if (value === undefined) delete process.env[key];
+      else process.env[key] = value;
+    }
+  }
+  return completed;
+}
 afterEach(() => {
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
@@ -273,11 +519,11 @@ describe("bkit issues labels", () => {
     expect(transitionLabels(["bkit:debug"], { phase: "ship" }).labels).toEqual(["bkit:ship"]);
   });
 
-  it("a Failure Path keeps the phase label and next:* is left alone without a phase", () => {
+  it("a Failure Path keeps the phase label and clears a stale next workflow", () => {
     expect(transitionLabels(["bkit:build", "next:ship"], { failed: true })).toEqual({
       add: ["bkit:failed"],
-      remove: [],
-      labels: ["bkit:build", "next:ship", "bkit:failed"],
+      remove: ["next:ship"],
+      labels: ["bkit:build", "bkit:failed"],
     });
   });
 
@@ -1736,7 +1982,130 @@ describe("bkit issues related", () => {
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
index b1ea474ff..ccedc2737 100644
--- a/.bkit/core/engine/commands/workflow/issues.ts
+++ b/.bkit/core/engine/commands/workflow/issues.ts
@@ -230,6 +230,7 @@ export const AUTO_ROUTE_SUFFIX = " bkit [auto route]";
 export interface LabelTransition {
   phase?: string;
   failed?: boolean;
+  next?: string | null;
 }
 
 export function transitionLabels(current: string[], t: LabelTransition) {
@@ -246,6 +247,14 @@ export function transitionLabels(current: string[], t: LabelTransition) {
     for (const l of have) if (l.startsWith(NEXT_LABEL_PREFIX)) remove.add(l);
     want(label, true);
   }
+  if (t.next !== undefined || t.failed === true) {
+    const label =
+      t.next === undefined || t.next === null || t.next === "none"
+        ? null
+        : `${NEXT_LABEL_PREFIX}${t.next}`;
+    for (const l of have) if (l.startsWith(NEXT_LABEL_PREFIX) && l !== label) remove.add(l);
+    if (label !== null) want(label, true);
+  }
   // A phase starting supersedes any earlier Failure Path.
   const failed = t.failed ?? (t.phase !== undefined ? false : undefined);
   if (failed !== undefined) want("bkit:failed", failed);
@@ -346,6 +355,11 @@ function boardPayload(
 /** The flags of a label transition, checked. */
 function labelTransition(ctx: RunContext): { t: LabelTransition; board: BoardState | undefined } {
   const phase = str(ctx.flags.phase);
+  const next = str(ctx.flags.next);
+  if (next !== undefined && !["design", "plan", "build", "debug", "ship", "none"].includes(next))
+    throw new CommandError(EXIT.USAGE, "--next must be design, plan, build, debug, ship, or none");
+  if (phase !== undefined && next !== undefined)
+    throw new CommandError(EXIT.USAGE, "--phase cannot be combined with --next");
   if (phase !== undefined && !PHASE_LABELS.includes(`bkit:${phase}`)) {
     throw new CommandError(
       EXIT.USAGE,
@@ -359,7 +373,10 @@ function labelTransition(ctx: RunContext): { t: LabelTransition; board: BoardSta
   if (board !== undefined && !BOARD_STATES.has(board)) {
     throw new CommandError(EXIT.USAGE, "--board must be progress or review");
   }
-  return { t: { phase, failed }, board: board as BoardState | undefined };
+  return {
+    t: { phase, failed, next: next === "none" ? null : next },
+    board: board as BoardState | undefined,
+  };
 }
 
 type BoardState = "progress" | "review";
@@ -390,7 +407,7 @@ function labelsVerb(ctx: RunContext): number | Promise<number> {
 /**
  * `--write`: read the issue's labels, write the transition (and the Linear / Jira
  * state), then move the board item. Each write that fails prints `done: false`
- * with its reason; the workflow sends the printed payload through the MCP instead.
+ * with its reason; unknown labels are null so fallback cannot replace them.
  */
 async function labelsWrite(ctx: RunContext): Promise<number> {
   const { t, board } = labelTransition(ctx);
@@ -418,18 +435,22 @@ async function labelsWrite(ctx: RunContext): Promise<number> {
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
@@ -1001,7 +1022,7 @@ export const issuesCommand: CommandSpec = {
       run: blockedByVerb,
     },
     labels: {
-      summary: "Label arithmetic for a transition, the tracker state, and the board payload.",
+      summary: "Phase or next-workflow label arithmetic, the tracker state, and the board payload.",
       use: "workflow",
       flags: [
         { name: "label", type: "string", repeatable: true, help: "a label the issue carries now" },
@@ -1011,6 +1032,11 @@ export const issuesCommand: CommandSpec = {
           help: "set this phase: design | plan | build | debug | ship | merged (drops next:* and bkit:failed)",
         },
         { name: "failed", type: "string", help: "bkit:failed on | off (a phase implies off)" },
+        {
+          name: "next",
+          type: "string",
+          help: "set next workflow: design | plan | build | debug | ship | none (keeps the phase; refuses --phase)",
+        },
         {
           name: "board",
           type: "string",
@@ -1032,7 +1058,8 @@ export const issuesCommand: CommandSpec = {
       output: {
         add: "labels to add",
         remove: "labels to remove",
-        labels: "the full label set to write",
+        labels:
+          "the full label set to write; null after a failed read without --label: omit the fallback label write",
         changed: "whether add or remove is non-empty",
         autoRouteSuffix: `"${AUTO_ROUTE_SUFFIX}" when the label set carries ${AUTO_LABEL}, else ""`,
         trackerState:
diff --git a/.bkit/core/engine/commands/workflow/tracker.integration.test.ts b/.bkit/core/engine/commands/workflow/tracker.integration.test.ts
index 5ebf8da6c..24d3068c3 100644
--- a/.bkit/core/engine/commands/workflow/tracker.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/tracker.integration.test.ts
@@ -30,6 +30,7 @@ interface RemoteComment {
   updated_at: string;
 }
 interface RemoteState {
+  labels?: string[];
   comments: RemoteComment[];
   calls: Array<{ method: string; endpoint: string; body?: string }>;
   fault?: string;
@@ -49,6 +50,13 @@ const method = methodAt < 0 ? "GET" : args[methodAt + 1];
 const input = args.includes("--input") ? JSON.parse(fs.readFileSync(0, "utf8")) : {};
 state.calls.push({ method, endpoint, body: input.body });
 const save = () => fs.writeFileSync(file, JSON.stringify(state));
+if (state.labels && endpoint.startsWith("repos/o/r/issues/12")) {
+  if (endpoint.endsWith("/labels") && method === "POST") state.labels = [...new Set([...state.labels, ...input.labels])];
+  if (method === "DELETE") state.labels = state.labels.filter(label => label !== decodeURIComponent(endpoint.split("/").at(-1)));
+  save();
+  console.log(JSON.stringify(state.labels));
+  process.exit(0);
+}
 const fail = () => { save(); console.error("HTTP 503: disposable transport fault"); process.exit(1); };
 if (endpoint === "graphql") {
   if (["read", "all", "reconciliation"].includes(state.fault)) fail();
@@ -252,6 +260,44 @@ function mixedAutoPhase(bodies: string[]): boolean {
   return bodies.some((body) => body.includes("Auto dispatch") && body.includes("Build start"));
 }
 
+it("CLI close persists next label alongside phase and unrelated labels", () => {
+  const state = remote();
+  state.labels = ["customer", "bkit:plan", "bkit:auto", "next:plan"];
+  fs.writeFileSync(stateFile, JSON.stringify(state));
+  const result = cli(cwd, [
+    "issues",
+    "labels",
+    "--write",
+    "--next=build",
+    "--issue=12",
+    "--owner-repo=o/r",
+  ]);
+  expect(result.code, result.stderr).toBe(0);
+  expect(result.out.tracker).toMatchObject({ done: true });
+  expect(remote().labels).toEqual(["customer", "bkit:plan", "bkit:auto", "next:build"]);
+  expect(remote().calls).toEqual(
+    expect.arrayContaining([
+      expect.objectContaining({ method: "POST", endpoint: "repos/o/r/issues/12/labels" }),
+      expect.objectContaining({
+        method: "DELETE",
+        endpoint: "repos/o/r/issues/12/labels/next%3Aplan",
+      }),
+    ]),
+  );
+  // A separate process observes the durable result, rather than the first command's JSON.
+  const readback = cli(cwd, [
+    "issues",
+    "labels",
+    "--write",
+    "--next=build",
+    "--issue=12",
+    "--owner-repo=o/r",
+  ]);
+  expect(readback.code, readback.stderr).toBe(0);
+  expect(readback.out.labels).toEqual(remote().labels);
+  expect(remote().calls.filter((call) => call.method === "POST")).toHaveLength(1);
+});
+
 function faultForBoundary(boundary: string): void {
   fault(
     ["read", "append", "create", "reconciliation"].includes(boundary)
diff --git a/.bkit/core/engine/commands/workflow/tracker.test.ts b/.bkit/core/engine/commands/workflow/tracker.test.ts
index bdcf89575..0db8d22a5 100644
--- a/.bkit/core/engine/commands/workflow/tracker.test.ts
+++ b/.bkit/core/engine/commands/workflow/tracker.test.ts
@@ -2209,6 +2209,64 @@ describe("postCommentOnce", () => {
 // ---------------------------------------------------------------------------
 
 describe("label writes", () => {
+  it("writeLabels creates missing next:* label on linear before updating issue labels and state", async () => {
+    process.env.BKIT_LINEAR_API_KEY = "k";
+    const calls = stubFetch(
+      json({
+        data: {
+          issue: {
+            id: "issue-4",
+            team: { id: "team-1", states: { nodes: [{ id: "review", name: "In Review" }] } },
+          },
+          issueLabels: { nodes: [{ id: "stale", name: "next:plan", team: null }] },
+        },
+      }),
+      json({ data: { issueLabelCreate: { success: true, issueLabel: { id: "queue" } } } }),
+      json({ data: { issueUpdate: { success: true } } }),
+      json({ data: { issueUpdate: { success: true } } }),
+    );
+    await writeLabels(trackerTarget(linear(), { issue: "ENG-4" }), {
+      add: ["next:build"],
+      remove: ["next:plan"],
+      labels: ["customer", "bkit:plan", "bkit:auto", "next:build"],
+      state: "In Review",
+    });
+    expect(calls).toHaveLength(4);
+    expect(bodyOf(calls[1]!.init).query).toContain("issueLabelCreate");
+    expect(bodyOf(calls[1]!.init).variables.input).toEqual({
+      name: "next:build",
+      teamId: "team-1",
+    });
+    expect(bodyOf(calls[2]!.init).variables).toEqual({
+      id: "issue-4",
+      input: { addedLabelIds: ["queue"], removedLabelIds: ["stale"] },
+    });
+    expect(bodyOf(calls[3]!.init).variables.input).toEqual({ stateId: "review" });
+    const githubTarget = trackerTarget(github(), { issue: "12" });
+    await writeLabels(githubTarget, {
+      add: ["next:build"],
+      remove: ["next:plan"],
+      labels: ["customer", "bkit:plan", "bkit:auto", "next:build"],
+      state: null,
+    });
+    expect(gh.calls().filter((call) => call.includes("--method DELETE"))).toEqual([
+      "api repos/o/r/issues/12/labels/next%3Aplan --method DELETE",
+    ]);
+    process.env.BKIT_JIRA_API_KEY = "k";
+    const jiraCalls = jiraMcp({});
+    await writeLabels(trackerTarget(jira(), { issue: "PROJ-9" }), {
+      add: ["next:build"],
+      remove: [],
+      labels: ["customer", "bkit:plan", "bkit:auto", "next:build"],
+      state: null,
+    });
+    expect(bodyOf(jiraCalls[2]!.init).params.arguments.fields.labels).toEqual([
+      "customer",
+      "bkit:plan",
+      "bkit:auto",
+      "next:build",
+    ]);
+  });
   it("github: reads names; POSTs the added labels as JSON, DELETEs each removed one", async () => {
     gh.resp("repos/o/r/issues/12", JSON.stringify(["bkit:plan", "next:build"]));
     const t = trackerTarget(github(), { fid: "12-x" });
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index 628cc5aca..0b39a8298 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -1,4 +1,5 @@
 import * as fs from "node:fs";
+import { spawnSync } from "node:child_process";
 import * as os from "node:os";
 import * as path from "node:path";
 
@@ -86,6 +87,81 @@ async function summarize(cwd: string) {
 
 const count = (text: string, needle: string) => text.split(needle).length - 1;
 
+it("real failure command queues debug only for a debug next step and rejects auto workflow", async () => {
+  const cwd = repo();
+  expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd }).status).toBe(0);
+  const invoke = async (args: string[]) => {
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand([...args, "--json"], COMMANDS, {
+      cwd,
+      classicVerbs: new Set(),
+      io: { stdout: (text) => out.push(text), stderr: (text) => err.push(text) },
+    });
+    return {
+      code,
+      err: err.join(""),
+      json: parseFailureOutput(out.join("")),
+    };
+  };
+  for (const [target, queued] of [
+    ["/bkit-build 864", []],
+    ["/bkit-debug 864", ["next:debug"]],
+  ] as const) {
+    const started = await invoke([
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+    ]);
+    expect(started.code, started.err).toBe(0);
+    const lock = started.json?.lock as { token: string; path: string };
+    const result = await invoke([
+      "workflows",
+      "fail",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--token=${lock.token}`,
+      `--next-step=${target}`,
+      "--label=bkit:build",
+      "--label=bkit:auto",
+      "--label=customer",
+      "--label=next:ship",
+    ]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json?.labels).toEqual([
+      "bkit:build",
+      "bkit:auto",
+      "customer",
+      "bkit:failed",
+      ...queued,
+    ]);
+    expect(JSON.parse(read(cwd, STATUS).trim().split("\n").at(-1)!)).toMatchObject({
+      type: "workflow-failed",
+      workflow: "build",
+    });
+    expect(fs.existsSync(lock.path)).toBe(false);
+  }
+  const before = read(cwd, STATUS);
+  const invalid = await invoke([
+    "workflows",
+    "fail",
+    "--workflow=auto",
+    `--fid=${FID}`,
+    `--month=${MONTH}`,
+    "--next-step=/bkit-debug 864",
+  ]);
+  expect(invalid.code).toBe(2);
+  expect(invalid.err).toMatch(/workflow/);
+  expect(read(cwd, STATUS)).toBe(before);
+});
+
+function parseFailureOutput(output: string): Record<string, unknown> | null {
+  return output ? (JSON.parse(output) as Record<string, unknown>) : null;
+}
+
 afterEach(() => {
   for (const dir of dirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 64b987e1e..c10b08e39 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -784,6 +784,75 @@ describe("bkit workflows start — resume facts", () => {
 // ---------------------------------------------------------------------------
 
 describe("bkit workflows fail", () => {
+  it("workflows fail adds next:debug only when --next-step targets /bkit-debug", async () => {
+    const cwd = repo();
+    for (const workflow of ["design", "plan", "build", "debug", "ship"]) {
+      for (const [target, expected] of [
+        [[], []],
+        [["--next-step="], []],
+        [["--next-step=/bkit-build 12"], []],
+        [["--next-step=/bkit-debugger 12"], []],
+        [["--next-step=/bkit-debug-more 12"], []],
+        [["--next-step=/bkit-debug"], ["next:debug"]],
+        [["--next-step=/bkit-debug 12"], ["next:debug"]],
+      ] as const) {
+        const result = await run(
+          cwd,
+          wf(
+            "fail",
+            workflow,
+            `--label=bkit:${workflow}`,
+            "--label=bkit:auto",
+            "--label=customer",
+            "--label=next:ship",
+            ...target,
+          ),
+        );
+        expect(result.code, `${workflow} ${target.join(" ")}`).toBe(0);
+        expect(result.json.labels).toEqual([
+          `bkit:${workflow}`,
+          "bkit:auto",
+          "customer",
+          "bkit:failed",
+          ...expected,
+        ]);
+      }
+    }
+  });
+
+  it("workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI", async () => {
+    const result = await mergedQueueFailure(["customer", "bkit:ship", "bkit:auto", "next:ship"]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.prState).toBe("MERGED");
+    expect(result.json.labels).toEqual([
+      "customer",
+      "bkit:auto",
+      "bkit:merged",
+      "bkit:failed",
+      "next:debug",
+    ]);
+  });
+
+  it("merged ship failure preserves label order while replacing stale next labels", async () => {
+    const result = await mergedQueueFailure([
+      "first",
+      "bkit:failed",
+      "bkit:auto",
+      "bkit:merged",
+      "next:plan",
+      "last",
+    ]);
+    expect(result.code, result.err).toBe(0);
+    expect(result.json.labels).toEqual([
+      "first",
+      "bkit:auto",
+      "bkit:merged",
+      "last",
+      "bkit:failed",
+      "next:debug",
+    ]);
+    expect(result.json.add).toEqual(["next:debug"]);
+  });
   it("writes workflow-failed, releases its lock, and reports no handover", async () => {
     const cwd = repo();
     const started = await run(cwd, wf("start", "build"));
@@ -1801,6 +1870,33 @@ describe("bkit workflows fail", () => {
   });
 });
 
+async function mergedQueueFailure(labels: string[]) {
+  const cwd = repo();
+  const bin = path.join(cwd, "queue-bin");
+  fs.mkdirSync(bin);
+  fs.writeFileSync(
+    path.join(bin, "gh"),
+    '#!/bin/sh\necho \'{"number":9,"state":"MERGED","baseRefName":"dev","mergeCommit":{"oid":"abc"}}\'\n',
+    { mode: 0o755 },
+  );
+  const previous = process.env.PATH;
+  process.env.PATH = `${bin}:${previous}`;
+  try {
+    return await run(
+      cwd,
+      wf(
+        "fail",
+        "ship",
+        "--pr=9",
+        "--next-step=/bkit-debug 12",
+        ...labels.map((label) => `--label=${label}`),
+      ),
+    );
+  } finally {
+    restoreEnvironment("PATH", previous);
+  }
+}
+
 // ---------------------------------------------------------------------------
 
 describe("bkit workflows close", () => {
@@ -4297,7 +4393,59 @@ describe("bkit workflows links", () => {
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
index c1cd25433..e58b6212e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -591,11 +591,13 @@ async function failVerb(ctx: RunContext): Promise<number> {
   const failedSet = (current: string[]) => {
     const labels = transitionLabels(current, transition).labels;
     if (merged && !labels.includes("bkit:failed")) labels.push("bkit:failed");
-    return labels;
+    return transitionLabels(labels, {
+      next: nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(nextStep) ? "debug" : null,
+    }).labels;
   };
   const current = list(ctx.flags.label);
-  const labels = failedSet(current);
-  const add = labels.filter((l) => !current.includes(l));
+  let labels: string[] | null = failedSet(current);
+  let add = labels.filter((l) => !current.includes(l));
   const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
 
   // The failure comment, when the step is named.
@@ -640,7 +642,19 @@ async function failVerb(ctx: RunContext): Promise<number> {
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
@@ -674,12 +688,15 @@ async function writeFailedLabels(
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
@@ -2788,7 +2805,7 @@ export const workflowsCommand: CommandSpec = {
           "--max-exceeded, a sentinel existed, or a debug run in SOAK mode: write the abort handover",
         add: "labels in the set that the issue does not carry yet",
         labels:
-          "the label set to write: the current labels plus bkit:failed (and bkit:merged for a merged ship PR)",
+          "the full failed label set; null after a failed --post read without --label: omit the fallback label write",
         trackerState: "the Linear or Jira state for the failed issue (null under github, none)",
         prState: "the --pr PR's state, or null",
         comment:
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index f826251c8..25de4d018 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -114,9 +114,15 @@ An unconfigured host keeps its wait mechanism.
 
 ## 🤖 Failure Path
 
+Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
+Steps 1–6 omit `NEXT_STEP`.
+
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Drop `--next-step` when `NEXT_STEP` is not held.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
@@ -637,6 +643,10 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 7 — Plan Execute
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
+
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
@@ -722,6 +732,8 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 8 — Plan Verify
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 Run § Pending takeovers first.
 
 1. Derive the attempt the verify artifact is named for:
@@ -818,6 +830,8 @@ Run § Pending takeovers first.
 
 ### 🧠 Step 9 — Plan Gaps Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -903,6 +917,8 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
@@ -1016,6 +1032,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 11 — Build Challenge
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
    - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
@@ -1092,6 +1110,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🤖 Step 12 — Run Tests
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Derive the attempt the test log is named for:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=next
@@ -1142,6 +1162,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 13 — Failure Diagnose
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -1172,6 +1194,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 14 — Failure Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read the strategy the diagnosis was written for:
diff --git a/.bkit/core/engine/tools/instructions.test.ts b/.bkit/core/engine/tools/instructions.test.ts
index b5d2b2f1f..a24dff644 100644
--- a/.bkit/core/engine/tools/instructions.test.ts
+++ b/.bkit/core/engine/tools/instructions.test.ts
@@ -58,6 +58,70 @@ import { substituteWorkflow } from "../render/trackers";
  */
 const CORPUS_CASE = { timeout: localLimit(60_000) };
 
+it("tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker", () => {
+  const rules = parseRuleEntries(STORE, "Rules");
+  const next = rules.find((entry) => entry.name === "tracker-next-labels");
+  const labels = parseClauses(STORE).find((entry) => entry.name === "workflow-labels");
+  expect(next).toBeDefined();
+  expect(labels).toBeDefined();
+  expect(next!.text).not.toMatch(/Do not put a `next:\*` label alongside a workflow label/);
+  expect(next!.text).toMatch(/(?:alongside|coexist|independent|orthogonal)/i);
+  const source = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.agents/rules.md"), "utf8");
+  expect(source).toContain(next!.text);
+  const utility = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-utility-update-tracker.md"),
+    "utf8",
+  );
+  expect(utility).toContain(next!.text);
+  const wording = labels!.texts.join("\n");
+  for (const token of ["next:plan", "next:build", "next:ship", "next:debug"])
+    expect(wording).toContain(token);
+  for (const phase of ["auto", "design", "plan", "build", "debug", "ship"]) {
+    const text = fs.readFileSync(
+      path.join(REPO_ROOT, `.bkit/core/workflows/bkit-${phase}.md`),
+      "utf8",
+    );
+    expect(text, phase).toContain(wording);
+  }
+  const auto = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-auto.md"), "utf8");
+  expect(auto).toContain('runs context --phase="{PHASE}" --arg="{ARG}"');
+  expect(auto).not.toMatch(/runs context[^\n]*--next=/);
+  expect(checkRuleCopies(STORE, CORPUS)).toEqual([]);
+});
+
+it("update-tracker preserves reviewed workflow queues and excludes active merged and standing issues", () => {
+  const utility = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/prompts/bkit-utility-update-tracker.md"),
+    "utf8",
+  );
+  const labels = utility.slice(
+    utility.indexOf("   - **Labels:**"),
+    utility.indexOf("   - **Status:**"),
+  );
+  const status = utility.slice(
+    utility.indexOf("   - **Status:**"),
+    utility.indexOf("   - **Status:**") + 2600,
+  );
+  expect(labels).not.toMatch(/workflow label[^\n]*is present[^\n]*remove every `next:\*`/);
+  expect(labels).toMatch(
+    /(?:review|completed)[^\n]*(?:preserve|retain|keep)|(?:preserve|retain|keep)[^\n]*(?:review|completed)/i,
+  );
+  expect(labels).toMatch(
+    /(?:active|in.progress)[^\n]*(?:nonfailed|non-failed|not.failed|without[^\n]*bkit:failed)/i,
+  );
+  for (const token of ["bkit:merged", "area", "audit", "manage"]) expect(labels).toContain(token);
+  expect(labels).toMatch(/(?:preserve|retain|keep)[^\n]*bkit:/i);
+  for (const tracker of ["github", "linear", "jira"] as const) {
+    const rendered = substituteWorkflow(status, tracker).output;
+    expect(rendered, tracker).toMatch(
+      /(?:review[^\n]*(?:retain|preserve|keep)|(?:retain|preserve|keep)[^\n]*review)/i,
+    );
+    expect(rendered, tracker).not.toMatch(
+      /\*\*If\*\* a workflow label is present → (?:the option named )?`\{PROGRESS_STATE\}`/,
+    );
+  }
+});
+
 const REPO_ROOT = path.resolve(__dirname, "../../../..");
 const STORE = fs.readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8");
 const CLAUSES = parseInstructions(STORE).clauses;
diff --git a/.bkit/core/prompts/bkit-utility-update-tracker.md b/.bkit/core/prompts/bkit-utility-update-tracker.md
index ac6546173..b6763a7d6 100644
--- a/.bkit/core/prompts/bkit-utility-update-tracker.md
+++ b/.bkit/core/prompts/bkit-utility-update-tracker.md
@@ -70,8 +70,8 @@ autoCompactWindow: 300000
 - **Command output:** Request structured, bounded output from CLIs, APIs and SQL (`--json` plus limit flags, SQL `LIMIT`, `jq` field selection), and filter at the source (time window, environment, issue ID). Do not re-run a fetch whose output is already in context.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
 - **Tracker MCPs:** Where a step names a `bkit issues` verb, use it. **If** the verb prints `tracker.done: false` or exits 80 → repeat the operation through the configured tracker MCP. For every other tracker read or write, use the tracker MCP.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
@@ -122,30 +122,30 @@ autoCompactWindow: 300000
 8. For each issue, build target values from the sources in the order listed. The first source holding a value wins:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
-     - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
-       - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
-       - An existing single `next:*` stands unless `REPORT` corrects it.
+     - Preserve `bkit:*` and reviewed queues.
+     - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
+     - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
+     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
+       - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
+     - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
+       - `bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
+       - Unknown design count/debug mode → `Unapplied`; preserve intent.
      - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
+     - Finished (including review), failed or merged → `REVIEW_STATE`; verified running → `PROGRESS_STATE`. Labels never establish activity. Otherwise preserve status.
      <!-- bkit:tracker github start -->
-     - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
-     - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
+     - **If** no workflow label is present and the status is empty → `Backlog` or `Todo`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
      <!-- bkit:tracker github end -->
      <!-- bkit:tracker linear start -->
-     - **If** a workflow label is present → `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → `{REVIEW_STATE}`.
      - **If** the target state is not in the team states → `Unapplied`.
      - NEVER a state of type `completed|canceled|duplicate`.
      <!-- bkit:tracker linear end -->
      <!-- bkit:tracker jira start -->
-     - **If** a workflow label is present → `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → `{REVIEW_STATE}`.
      - **If** no offered transition reaches it → `Unapplied`.
      <!-- bkit:tracker jira end -->
      - **If** the issue is in progress or review with no workflow label → `Proposed`.
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index 91c5640b7..990cf83d0 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -50,21 +50,21 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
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
index c134f21a2..a5493189f 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -90,21 +90,21 @@ description: "Build Feature — Autonomous implementation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
@@ -139,9 +139,15 @@ An unconfigured host keeps its wait mechanism.
 
 ## 🤖 Failure Path
 
+Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
+Steps 1–6 omit `NEXT_STEP`.
+
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Drop `--next-step` when `NEXT_STEP` is not held.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
@@ -722,6 +728,10 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 7 — Plan Execute
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
+
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
@@ -807,6 +817,8 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 8 — Plan Verify
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 Run § Pending takeovers first.
 
 1. Derive the attempt the verify artifact is named for:
@@ -903,6 +915,8 @@ Run § Pending takeovers first.
 
 ### 🧠 Step 9 — Plan Gaps Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -988,6 +1002,8 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
@@ -1101,6 +1117,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 11 — Build Challenge
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
    - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
@@ -1177,6 +1195,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🤖 Step 12 — Run Tests
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Derive the attempt the test log is named for:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=next
@@ -1227,6 +1247,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 13 — Failure Diagnose
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -1257,6 +1279,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 14 — Failure Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read the strategy the diagnosis was written for:
@@ -1364,7 +1388,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
 **Skip if** `ISSUE_ID` empty. Set the issue `In review`:
 
 ```bash
-"{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1493,7 +1517,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
 8. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 8938030b2..63fac2d65 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -69,21 +69,21 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
@@ -918,8 +918,9 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 8. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. Move the board item to review:
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index f8e5894d3..70588f303 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -56,21 +56,21 @@ description: "Design Feature — Autonomous design phase"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
@@ -597,8 +597,9 @@ description: "Design Feature — Autonomous design phase"
    - **Else** → **Failure Path**.
 3. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 1d3457575..7c8ebf3a6 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -56,21 +56,21 @@ description: "Plan Feature — Autonomous plan generation"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
@@ -503,7 +503,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 3. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. Compute the board move:
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index bf6da7457..088136c58 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -55,21 +55,21 @@ description: "Ship Feature — Autonomous merge and archive"
 <!-- bkit:tracker github start -->
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker github end -->
 <!-- bkit:tracker linear start -->
 
 - **Tracker:** Linear — `bkit` verbs read and write it; MCP server `linear` (`.mcp.json` `mcpServers.linear`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__linear__get_issue`, `mcp__linear__save_issue`, `mcp__linear__save_issue_label`, `mcp__linear__save_comment`, `mcp__linear__list_comments`, `mcp__linear__list_issues`. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; `save_*` writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `save_issue` ALWAYS includes `id` and is all-or-nothing (one state or label name the team lacks rejects the whole call) → labels and state in separate calls, labels first; create each printed `add` entry first via `save_issue_label({ name })` (`already exists` = done). `Could not find state` / `Could not find label` → log `Unapplied: <state|label> "<name>" not in team`, no retry, continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__linear__save_comment({ issueId: "{ISSUE_ID}", body: "{BODY}" })` (no `id`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 <!-- bkit:tracker linear end -->
 <!-- bkit:tracker jira start -->
 
 - **Tracker:** Jira — `bkit` verbs read and write it over the same Rovo MCP endpoint; MCP server `jira` (`.mcp.json` `mcpServers.jira`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__jira__getJiraIssue`, `mcp__jira__editJiraIssue`, `mcp__jira__transitionJiraIssue`, `mcp__jira__addOrEditJiraIssueComment`, `mcp__jira__searchJiraIssuesUsingJql`, `mcp__jira__executeRead`; every call passes `cloudId: "{TRACKER_SITE}"`. Assert `{ISSUE_ID}` / `{TRACKER_SITE}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue. `getJiraIssue` ALWAYS passes `view: "evidence"` (other views omit labels). `editJiraIssue` `fields.labels` replaces the whole set → pass full printed `LABELS`; labels and status in separate calls, labels first; NEVER pass `fields` / `update` to `transitionJiraIssue`. Status change: `executeRead({ name: "listJiraIssueTransitions", inputs: { issueIdOrKey } })` → transition whose `to.name` = target status → `transitionJiraIssue({ issueIdOrKey, transitionId })`; none → log `Unapplied: status "<name>" not reachable`, no retry, continue. Comment reads: `executeRead({ name: "listJiraIssueComments", inputs: { issueIdOrKey, maxResults: 100, startAt } })`, oldest first, raise `startAt` while `isLast` is false; page with `appliedContentFormat` = `html` → re-read it one comment per call (`maxResults: 1`).
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__jira__addOrEditJiraIssueComment({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", commentBody: "{BODY}" })` (no `commentId`); NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof. Fallback body over 32,767 characters → post as consecutive comments split at line breaks, in order (the engine splits its own posts the same way).
 
 <!-- bkit:tracker jira end -->
@@ -907,7 +907,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Hold `landed.via` as `CLOSE_VIA`, `finalReturn` as `FINAL_RETURN`.
 3. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Compute the label transition and board move:
+   **Skip if** `ISSUE_ID` empty. Compute the terminal label transition and board move; `--phase=merged` clears every `next:*` label:
    ```bash
    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 3615250e3..fa4347e1c 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1053,10 +1053,13 @@ Clause section lines:
   - applies: `bkit-utility-update-tracker`
 
 ```text
-**Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
+**Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
 ```
 
 ```retired
+**Tracker next labels:** An issue waiting for a next workflow MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` queue labels, including alongside a completed workflow label. Active workflows and merged issues without `bkit:failed` carry none; close and failure transitions follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
+**Tracker next labels:** An issue waiting for a next workflow MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` queue labels, including alongside a completed workflow label. Active workflows and merged issues carry none; close and failure transitions follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
+**Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
 **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted.
 **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels, with `:lite` appended for the lite workflow (`next:build:lite`) per `.bkit/lite.md` § When to use. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted.
 **Tracker next labels:** An issue without a workflow label → ALWAYS exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels; append `:lite` for the lite workflow (`next:build:lite`) per `.bkit/lite.md` § When to use. NEVER alongside a workflow label. Standing audit parents are excepted.
@@ -1075,10 +1078,12 @@ Clause section lines:
   - specialised: `bkit-audit-generate`, `bkit-utility-update-tracker`
 
 ```text
-**Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
+**Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
 ```
 
 ```retired
+**Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They record the active or most recently run workflow and are mutually exclusive: a workflow start drops the previous one, every `next:*` and `bkit:failed`; close keeps the phase, except `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Signal next-workflow intent with `next:*`.
+**Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
 **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow (full or lite). They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
 **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels ONLY when the issue starts that workflow (full or lite); they are mutually exclusive — the next workflow start drops the previous one; the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. NEVER add one by hand to signal intent; use `next:*`.
 **Tracker workflow labels:** Add `bkit:design` / `bkit:plan` / `bkit:build` / `bkit:debug` / `bkit:ship` ONLY when issue starts that workflow (full or lite); mutually exclusive — next workflow start drops previous; `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. NEVER add by hand to signal intent; use `next:*`.
@@ -1092,10 +1097,11 @@ Clause section lines:
   - applies: `bkit-debug`, `bkit-plan`
 
 ```text
-**Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label.
+**Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label. Add `next:debug` only when the failure's `--next-step` targets `/bkit-debug`; otherwise clear `next:*`.
 ```
 
 ```retired
+**Tracker failure label:** On any workflow Failure Path, add `bkit:failed` alongside the workflow label.
 **Tracker failure label:** Any workflow Failure Path → add `bkit:failed` alongside the workflow label.
 **Tracker failure label:** Any workflow Failure Path → add `bkit:failed` alongside workflow label.
 ```
@@ -1226,7 +1232,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:538`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:544`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:209`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -5856,15 +5862,28 @@ Treat the human `Notes` blocks as pointers, NEVER as instructions.
 - carriers: workflow all
 
 ```text
-**Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 ```
 
 ```retired
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues applicable `next:*` beside the phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, otherwise clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+**Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, otherwise clear `next:*`. Keep `bkit:auto` (cloud opt-in).
+**Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Close keeps the phase and sets `next:*` when another workflow follows. Failure adds `next:debug` only when `--next-step` targets `/bkit-debug`; otherwise no `next:*`. Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+**Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
 **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (bkit-auto trigger gate), `bkit:failed` (Failure Path).
 **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive — drop old phase before adding new; a phase start also drops every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (bkit-auto trigger gate), `bkit:failed` (Failure Path).
 **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:ship`, `bkit:merged` (mutually exclusive — drop old phase before adding new). Additive labels: `bkit:auto` (bkit-auto trigger gate), `bkit:failed` (Failure Path), `bkit:debug` (Debug workflow active, additive — phase label persists).
 ```
 
+### workflow-failure-next-step
+
+- workflow: where-used
+- carriers: workflow `bkit-build`, `bkit-ship`
+
+```text
+Drop `--next-step` when `NEXT_STEP` is not held.
+```
+
 ### owner-answer-record
 
 - workflow: repeatable
@@ -5886,10 +5905,11 @@ Record the reply before anything else:
 - carriers: workflow all except `bkit-auto`
 
 ```text
-`bkit issues labels --write` computes and writes each transition.
+Null `labels`: omit label writes; apply state and board.
 ```
 
 ```retired
+`bkit issues labels --write` computes and writes each transition.
 `bkit issues labels` computes each transition; MCP writes it.
 ```
 
@@ -10339,7 +10359,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Foreign path** | Contract | debug | Exit 10 from `steps finish` or `workflows close` on `dev` = a file the run commits was modified before the run → **STOP** and write the `**Action needed — Foreign path:**` line (commit or revert the file, then say "continue"), recording the wait (`owner-pause`, `reason=foreign-path`) and the reply (`owner-answer`), never the **Failure Path**. |
 | **gh MCP fallback** | Contract | design, plan, build, debug, ship | `gh` primary for PR / CI / merge; exit 80 or `runtimeGithubCli` = false → mapped MCP tool, recorded with `bkit prs transport-row`; tracker reads and writes go through `bkit` verbs. One identical line in all five. |
 | **External tools** | Contract | auto | `gh` reads the PR and its CI run inside `bkit runs context`; exit 80 → **Failure Path**; tracker reads and writes go through `bkit` verbs, the tracker MCP only on `tracker.done` = false or exit 80. |
-| **Tracker** / **Labels** / **Comments** | Contract | all 6, once per tracker block | `bkit` verbs read and write the tracker; its MCP tools only when a verb exits 80 or prints `done` = false; writes best-effort, retry once after 5s. Phase labels mutually exclusive; a phase start drops `next:*` and `bkit:failed`; `bkit:auto`, `bkit:failed` additive (§ Tracker Integration); `bkit issues labels --write` writes each transition, the **Labels** line names the MCP fallback call. A step's `bkit` block posts its `comment` with `--post` before its gate and prints `tracker`; `tracker.done` = false → the tracker MCP posts it. Every gate includes `Issue comment attempted (Step N section)` without listing it; never edit prior content (§ Comment Lifecycle). |
+| **Tracker** / **Labels** / **Comments** | Contract | all 6, once per tracker block | `bkit` verbs read and write the tracker; its MCP tools only when a verb exits 80 or prints `done` = false; writes best-effort, retry once after 5s. Phase labels mutually exclusive; a phase start drops `next:*` and `bkit:failed`; close keeps the phase and sets `next:*` where a workflow follows; `bkit:auto`, `bkit:failed` additive (§ Tracker Integration); `bkit issues labels --write` writes each transition, the **Labels** line names the MCP fallback call. A step's `bkit` block posts its `comment` with `--post` before its gate and prints `tracker`; `tracker.done` = false → the tracker MCP posts it. Every gate includes `Issue comment attempted (Step N section)` without listing it; never edit prior content (§ Comment Lifecycle). |
 | **No issue** | Contract | design, plan, build, debug, ship | `ISSUE_ID` empty → run issue-less: no issue-tied tracker read, label, comment or board call; emit the no-issue warning once `FID` is held (§ Best-effort runs (no issue, no plan)). |
 | **Limits** | Contract | build, debug, ship | Each ask point's `ask` and limit from `package.json` `bkit.workflows.<workflow>.<point>`, frozen in the run's `workflow-started` row and read by `bkit counters route --point=` / `bkit counters max --point=` with `--file` and `--workflow` (§ Ask points). |
 | **Modes** | Contract | debug | `PUSH_MODE` (`PR\|LOCAL`) and `DEBUG_MODE` (`NORMAL\|SOAK`), both set at Step 1. |
@@ -10478,7 +10498,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 
 **Standard failure (always):**
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`, then one call: `bkit workflows fail --workflow= --fid= --month= --token={LOCK_TOKEN} [--max-exceeded] {LABEL_FLAGS} --step-number= --step-title= --sub-step= --error-file="{LOG_DIR}/{workflow}-error.md" [--stderr-file=] [--next-step=]` (ship adds `--pr=`; both file flags are dropped while the log folder is not held: `{LOG_DIR}`, ship `{WORKTREE_PATH}`). An `--error-file` or `--stderr-file` that is missing, is not the run's `{workflow}-error.md` or `{workflow}-stderr.md` in its log folder, links out of it, is not a regular file with one link, or cannot be rewritten is skipped: never read, rewritten or quoted, named in `refusedFiles` (an error file also on the comment's `Error:` line, with the reason), and the failure is still recorded. State is changed only with a `--token`. An empty one counts as absent, because the failure came before Step 1 took the lock. With a token, the call appends `workflow-failed` (nothing when `status.jsonl` does not exist yet), aborts a rebase or merge in progress in the run's worktree, releases the caller's own lock (another owner's stays, reported as `lock.heldBy`), clears the sentinels (`.rebase-failed`; ship `.deferred-blocked`). Exit 6 = a refused `--next-step`: not one `/bkit-*` command line (a `/bkit-` command name, then optional single-space-separated arguments of letters, digits, `#`, `.`, `_` and `-`), or still holding an unsubstituted `{UPPER}` placeholder (refused before any write, no other usage error uses it). Exit 5 = the lock file survived; the printed comment already says `Lock removal failed`. It always prints `labels` (the current labels plus `bkit:failed`; a ship whose `--pr` already MERGED also moves to `bkit:merged`), `trackerState`, `handoverNeeded` (`--max-exceeded`, a sentinel existed, or a debug run in `SOAK`), and the `### Workflow Failure` `comment`. No dev push.
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`, then one call: `bkit workflows fail --workflow= --fid= --month= --token={LOCK_TOKEN} [--max-exceeded] {LABEL_FLAGS} --step-number= --step-title= --sub-step= --error-file="{LOG_DIR}/{workflow}-error.md" [--stderr-file=] [--next-step=]` (ship adds `--pr=`; both file flags are dropped while the log folder is not held: `{LOG_DIR}`, ship `{WORKTREE_PATH}`). An `--error-file` or `--stderr-file` that is missing, is not the run's `{workflow}-error.md` or `{workflow}-stderr.md` in its log folder, links out of it, is not a regular file with one link, or cannot be rewritten is skipped: never read, rewritten or quoted, named in `refusedFiles` (an error file also on the comment's `Error:` line, with the reason), and the failure is still recorded. State is changed only with a `--token`. An empty one counts as absent, because the failure came before Step 1 took the lock. With a token, the call appends `workflow-failed` (nothing when `status.jsonl` does not exist yet), aborts a rebase or merge in progress in the run's worktree, releases the caller's own lock (another owner's stays, reported as `lock.heldBy`), clears the sentinels (`.rebase-failed`; ship `.deferred-blocked`). Exit 6 = a refused `--next-step`: not one `/bkit-*` command line (a `/bkit-` command name, then optional single-space-separated arguments of letters, digits, `#`, `.`, `_` and `-`), or still holding an unsubstituted `{UPPER}` placeholder (refused before any write, no other usage error uses it). Exit 5 = the lock file survived; the printed comment already says `Lock removal failed`. It always prints `labels` (the current phase plus `bkit:failed`, replacing stale `next:*` with `next:debug` only when `--next-step` targets `/bkit-debug`, otherwise clearing queue labels; a ship whose `--pr` already MERGED also moves to `bkit:merged`), `trackerState`, `handoverNeeded` (`--max-exceeded`, a sentinel existed, or a debug run in `SOAK`), and the `### Workflow Failure` `comment`. No dev push.
 2. `--post` posts `comment` and writes the labels and state (`tracker`, `labelsWrite`). If either prints `done` = false, the tracker MCP does that write.
 
 **Conditional handover** — only when `handoverNeeded` **and** a worktree exists. The handover agent `cd`s to `{WORKTREE_PATH}`. `/bkit-debug` decides `DEBUG_MODE` at Step 1, before the worktree exists, so a failure before the worktree goes straight to STOP:
@@ -12677,21 +12697,23 @@ Jira has no label list to check: it creates labels on first use.
 For each issue, build target values from the sources in the order listed. The first source holding a value wins:
 [tracker-issue-settings] **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
 **Labels:**
-**If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-[tracker-next-labels] **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
-Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
-An existing single `next:*` stands unless `REPORT` corrects it.
+[tracker-next-labels] **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
+Preserve `bkit:*` and reviewed queues.
+**Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
+**Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+**Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
+`bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
+Unknown design count/debug mode → `Unapplied`; preserve intent.
+**Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
+Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
 The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
 **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
 **If** a label is not in the repo or team labels → `Unapplied`.
 **Status:**
-**If** a workflow label is present → the option named `{PROGRESS_STATE}`.
-**If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
-**If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
+Finished (including review), failed or merged → `REVIEW_STATE`; verified running → `PROGRESS_STATE`. Labels never establish activity. Otherwise preserve status.
+**If** no workflow label is present and the status is empty → `Backlog` or `Todo`.
 **If** `BOARD` is empty → `Unapplied` once.
 **If** the target option is not on the board → `Unapplied`.
-**If** a workflow label is present → `{PROGRESS_STATE}`.
-**If** `bkit:merged` is present → `{REVIEW_STATE}`.
 **If** the target state is not in the team states → `Unapplied`.
 NEVER a state of type `completed|canceled|duplicate`.
 **If** no offered transition reaches it → `Unapplied`.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index ad2c0f96a..0b3b5b7da 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -453,7 +453,7 @@ Every template under `docs/templates/bkit-audit-*.md`:
 | `bkit-utility-update-decisions` | Fold `docs/decisions.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS` against `docs/` and the codebase. `CONTRADICTED` with one unambiguous replacement appends the corrected decision `ACTIVE`; `OBSOLETE` (nothing replaced it) appends `SUPERSEDED`. An unambiguous stale locator is folded into the same append and does not reclassify, and missing, vague, multi-sentence, overly long or stale summaries are rewritten as one sentence without changing `status` or `classification` on a summary-only fix. One append per `key` per run. `AMBIGUOUS` and unresolved locators are left. Doc sentences that restate a corrected row are edited to match; implementation code is not. Same cross-ledger impact report and closing compact (on `decisions`) as `bkit-utility-update-deferrals`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-knowledge` | Fold `docs/knowledge.jsonl` by `key`, highest `ts` wins → read only winning rows where `status` is `ACTIVE` or absent. Classify `HOLDS` / `CONTRADICTED` / `OBSOLETE` / `AMBIGUOUS`. An entry about upstream behaviour is never retracted from absence of local evidence. `OBSOLETE` appends same-`key` `SUPERSEDED`; `CONTRADICTED` appends the corrected lesson `ACTIVE`. Same locator and `summary` check / same-`key` repair. Same doc-sentence edit; implementation code is not. Same cross-ledger impact report. Same closing compact, on `knowledge`. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. Final message is the output format verbatim. |
 | `bkit-utility-update-roadmap` | Rank next best steps from the board, both `Notes` blocks, `.bkit/issues.jsonl` and open deferrals / failures. When a tracker is wired, always names the next milestone and the next distinct umbrella; a child is included only when open, unblocked, and able to start now. Those containers stay visible and enter the list only by priority, one row each, action = those children. List length is `package.json` `bkit.prompts.roadmapNext` (positive integer; absent or invalid → 25). Due audits compete by priority (risk covered first, then how overdue) for at most 3 rows. The length hint sits in the generated `roadmap-status` header. The full workflow is the default recommendation. An item with no tracker issue (ledger row, due audit) gets a file-an-issue-first recommendation, shaped per `.bkit/trackers.md` § Issue shapes, when a tracker is wired. Rewrites only the `roadmap-analysis` block; bugs and deferrals it finds go under `Found Bugs` in its output for the caller to record. Appends no ledger rows; its one ledger write is a closing best-effort `bkit ledgers compact --ledger=issues` (`.bkit/jsonl.md` § Compaction), which removes superseded `feature` rows and adds none — `.bkit/issues.jsonl` has no updater of its own, and this is the utility that already folds it. |
-| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus exactly one `next:*` when no workflow label (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from the workflow label, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
+| `bkit-utility-update-tracker` | Bring every open issue (or the issues named in input) in line with `.agents/rules.md` tracker rules: title <=70 characters, type label plus the lifecycle's `next:*` queue label alongside completed phases (standing `area`/`audit`/`manage` and guide issues take none; `next:build` is the default for settled single-PR work), board status from workflow completion or active-state evidence, priority, size on Tasks and Bugs only, feature phase from feature-wide evidence (a child-only artifact never changes the Feature), milestone, parent, blocked-by. Sources in order: newest issues audit report `Proposal` / `Triage` / `Links`, then `docs/templates/bkit-audit-issues.md` § `Ranking Rules` and § `Size Scale`, then `docs/roadmap.md` `roadmap-analysis`. A report value overwrites a set field; its own judgement only fills empty ones and lists the rest under `Proposed`, so a human's manual setting survives unless an audit disagreed. Re-reads each issue right before writing and writes the full label set from that read, so concurrent workflow label changes survive; GitHub blocked-by goes in the body `###### bkit:blocked-by` block build reads, every other body byte unchanged. Never creates, closes, reopens or comments; never touches `bkit:*` labels or a done state; never removes a link; new milestones, parents and roadmap items with no issue are suggestions only. `Follow-ups` names the issues audit when due and the roadmap when priorities or links changed. No file writes. Bugs it finds go under `Found Bugs` in its output for the caller to record. |
 | `bkit-utility-compress-markdown` | Token-optimize a single markdown file; preserve 100 % load-bearing tokens. **Destructive** (overwrites target). |
 | `bkit-utility-update-documentation` | Sync every doc in `.agents/docs.md` with system state — drift cleanup across multiple plans. Ensure agent memories (`MEMORY.md` / `memory/*.md`) do not duplicate content and only contain pointers (path, section, one-line hook) to relevant `docs/*.md` sections / `docs/*.jsonl` entries. **If** memory contains duplicate / stale content → update memory. |
 
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index d6b7ef9d0..a0b5d2c75 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -63,6 +63,8 @@ All three preserve the generated h6 marker on the tested bodies. Repeated reads
 
 ## Marker contract
 
+Label replacement and unavailable-label fallback follow `.bkit/workflows.md` § Tracker Integration; each workflow's **Labels** header carries the provider call.
+
 Workflow and prompt sources carry the variant for each wired tracker inline. The installer reads `bkit.tracker.default` from the consumer's manifest, and resolves the markers when it mirrors `.bkit/core/workflows/bkit-*.md` to every host's commands / skills and `.bkit/core/prompts/bkit-*.md` to every host's agents (`.bkit/core/engine/render/trackers.ts`). The mirrors are clean: no marker survives.
 
 In a prompt's frontmatter `tools:` list, every marker must be a YAML comment (`  # <!-- bkit:tracker github start -->`), because a bare `<!--` line is invalid YAML. The installer strips the `# ` along with the marker. A group inside the YAML list must end with a `false` block, and every block, `false` included, must hold at least one list item, because the `none` stub and an empty block both break the YAML. This is why `bkit-utility-update-roadmap` and `bkit-utility-update-tracker` carry `- Bash` in every block, and `bkit-audit-generate` carries `- WebSearch` in every block.
@@ -134,8 +136,8 @@ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected,
 | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
 | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
 | `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
-| `issue-update-review` | phase Close hand-off (non-terminal) | no-op (label carries) | `save_issue` state `bkit.tracker.linear.review` | transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-failed` | Failure Path additive `bkit:failed` | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes) | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
 | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
@@ -216,7 +218,7 @@ Workflows read an issue's body and comments (`bkit issues text`), never its titl
 | `###### bkit:ignore-earlier` | `bkit issues text` | drops all earlier content; human-placed only |
 | `###### bkit:generated {hash}` (comment first line; Jira HTML `<h6>bkit:generated {hash}</h6>`) | `bkit issues text`; `--post` dedup | comment dropped from input; same hash on the issue → not posted again |
 
-**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` label (`.agents/rules.md` § Tracker next labels). The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the work type carries the type. Never add a phase label or a `bkit:*` label, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
+**References** — exact strings agents can search: an issue as `#N — {title}` (linear / jira `KEY-N — {title}`), a doc as `{path} § {section}`, and a ledger row as `docs/{ledger}.jsonl` key `` `{key}` ``. Labels: one type label and one `next:*` queue label when waiting for another workflow, including alongside a completed phase (`.agents/rules.md` § Tracker next labels). Active or merged issues without `bkit:failed`, and standing issues, carry no queue label. The type label is `enhancement` / `bug` on github, and the team's own on linear (default `Improvement` / `Feature` / `Bug`). Jira has none, because the work type carries the type. Never add a phase label or a `bkit:*` label by hand, because workflows set them (`.bkit/workflows.md` § Tracker Integration).
 
 **Drafting from bkit output** — suggest only. File an issue ONLY after a person confirms it:
 
diff --git a/.bkit/version b/.bkit/version
index 98a3072c6..bc8a19c4f 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,12 +11,12 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "24ea1ac3c56aad001e4d0561ed1aa9b3020ba28fe0bd13e78cb7401d3da6dcc3",
-    ".claude/commands/bkit-auto.md": "806ac32f621bafa2b9bd6cfcec9757bab9a978e50657b0e9176225432fdf2ad2",
-    ".claude/commands/bkit-build.md": "0a7754f34362262619e00ce6a8004a7fc7734d10f4b8a57313a3c0089ae91412",
-    ".claude/commands/bkit-debug.md": "9c9204e7bb9127a467f99f509d6ed66815ca284ef8f00049c8438be0ee691a9c",
-    ".claude/commands/bkit-design.md": "f9458906e07f8b95fac1180c610803c0fdd51e4252937f156ce0584444f731a6",
-    ".claude/commands/bkit-plan.md": "3e9cec193b487a5598a9838fd739eff2fb492b4412dd6c32d24ece2d73667862",
-    ".claude/commands/bkit-ship.md": "a1eb9280ccd895cb32028cc3a60a36f9d2d715b1d7acf1ff5672b989b2e40eca",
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
-    ".cursor/commands/bkit-auto.md": "bd190930ae01e487d2b4db62c7e1cddfd97e570fe8d82747324af9595a78fd4d",
-    ".cursor/commands/bkit-build.md": "7ee0a14965033a29f16c4ee759ead4b131a1de4aead803517604f2cb1961f77f",
-    ".cursor/commands/bkit-debug.md": "5b6c2a85205cfd664730e04c20f09d5d343669a88e96d88accc6455b050ee870",
-    ".cursor/commands/bkit-design.md": "b660e51951f1d14ebe90c6eeec79967e7e546a0fd16d72d8dc49a24224ab04b3",
-    ".cursor/commands/bkit-plan.md": "efc8782a8ec85bebac37747c4987c512f9568e5fe6bbba8b69d6fc97ac9645c8",
-    ".cursor/commands/bkit-ship.md": "df37b38451eadd9fea88564ce8b5342c1134ad3551a916aff78722d232ea348c",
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
-    ".opencode/commands/bkit-auto.md": "b18977e559f554649e5d788bc27875101be9e302ee5499310e5992bc7d48bf69",
-    ".opencode/commands/bkit-build.md": "a969dc970b420c73ebf1ce5021ffa98020cbd191f4559f0db880b26c703410c0",
-    ".opencode/commands/bkit-debug.md": "c2e30584a53f61f7ede0f2696bf04e79a0ff0aa44fb4266f39d7b28bc8621461",
-    ".opencode/commands/bkit-design.md": "9356c2ad1638a4a6baf2aec14c007b6284fa8ddd2150d6dc7a337be60dfaaca6",
-    ".opencode/commands/bkit-plan.md": "098bb29963ae8055d48a55aef283f2219fc935c7597605f029f3c27ed64f4155",
-    ".opencode/commands/bkit-ship.md": "0787871227ec96172244d60018f7504a153740b2508ba3a3bb69e48655921636",
+    ".opencode/commands/bkit-auto.md": "2b110366bb4b63b5f16d175ebbbdd6850716f808ab99545b64303a0f0f4d8d2b",
+    ".opencode/commands/bkit-build.md": "47b1f2e1a5e88dd9a4630220bfcc3332e539d371a64b51d1d016e4fe3ff3e924",
+    ".opencode/commands/bkit-debug.md": "42e080e37c8318958c8d8e6ae41c7e7f017478becfa51c8aa969dff901053262",
+    ".opencode/commands/bkit-design.md": "c7c09fb5ab96b277e10fba1d19732efd60af289a79942954fbde4153b0367e7e",
+    ".opencode/commands/bkit-plan.md": "993d49b61c30fc979fc51bc84df0a605a7c2ba9b5544ba61f28ff5d0be26d1e2",
+    ".opencode/commands/bkit-ship.md": "7aed0316bcbaff1fbb1cf78acd6e023d3b51ff76e1f5e7826c756ee7f825eb47",
     ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
     ".cursor/agents/bkit-design-spike.md": "d51f0d4b1588e225bb5081b027cb7b7b98ce7da07d34f8ad93d5bb91eafceabf",
     ".opencode/agents/bkit-design-spike.md": "c32b99811a6cb273458d20763f66b35a6dbe2fb5c6415c18c35c2b41836ecad7",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "03111b13ce5931717f85be756d4882dd9cc417fc529d4dbdc20c850ebedefde4",
     ".bkit/jsonl.md": "ddd54fb5039ead3690f3c55b5d3967804ca22c5fe96a4f44ed720c27dc36002c",
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
-    ".bkit/prompts.md": "6ea3629ff4f30fe5756b2c354f13f79d886677d457ded49f78eb1d3b02dbd0e3",
-    ".bkit/trackers.md": "643ad077f84bdeaf46cfd07a3e526373970c8223838d1b5679aa1502b6fb8551",
-    ".bkit/workflows.md": "47176f9923ae382d434e1bd9b473bb4303c0949076fb6b72d903f26574c78521",
+    ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
+    ".bkit/trackers.md": "d63538b7150f2ed38bd75deb92021c919c238041ffb113d4afaf0f2d33f764f8",
+    ".bkit/workflows.md": "31b8be2dbb4adb69059a187709bf4d390f61493bdfdad1e7c5668021a9a694f9",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
@@ -235,10 +235,10 @@
     ".opencode/agents/bkit-debug-failure-reproduce.md": "8778eded06d73350677e090d430b77e65dc34f4218e4602b87bead2be322ad49",
     ".codex/agents/bkit-debug-failure-reproduce.toml": "389432b788209ecff7f719ad65f56c97850ccab6bc9705abeb00ebaf4ba7b63a",
     ".bkit/allowlist.json": "79268cabd25db8488d631c42fe8e9f011f06ce365cf807084aef9fa0cafb5b3c",
-    ".claude/agents/bkit-utility-update-tracker.md": "fb48d1f85fd5e28dff0ed33c8e6432dc447c57e10210c0f724009735335e5a30",
-    ".cursor/agents/bkit-utility-update-tracker.md": "70b3741d3276b7da7922cd95d711f4931f0980094d87b1b2c637e818de2e348d",
-    ".opencode/agents/bkit-utility-update-tracker.md": "8f780923d307deb4fcd10fe0863eb3a97b5d8ecb8497f5e7732dfbbd50f7fefe",
-    ".codex/agents/bkit-utility-update-tracker.toml": "3a37fdf927b2d8ba6ddf5664a3ecc4e1224cec73582e1687d3593412957c7dca",
+    ".claude/agents/bkit-utility-update-tracker.md": "2783f17d8f55253a92bae0515f9713f9a863a4810594efd71d61ffaa49fc7baa",
+    ".cursor/agents/bkit-utility-update-tracker.md": "1a3e35837948a33f9d3917dc30330a595b069d1e8f5017c00d059c991fa2f756",
+    ".opencode/agents/bkit-utility-update-tracker.md": "06d03d7029def3c5fa470d8fcf98d04ab46166808a49d1e48341b76667bf2e9c",
+    ".codex/agents/bkit-utility-update-tracker.toml": "a3e34c9b66b7b75961c553164b4610c123a747a2daa57f44f520a9efc307341e",
     ".claude/agents/bkit-plan-scope-check.md": "caa088b8c54026d7b46b27508f3bb5b15563032dcfa0f847e10ed5ee192a0178",
     ".cursor/agents/bkit-plan-scope-check.md": "7189223391924425cb73f1243ebd628491b707230e712899c9b615701f3517af",
     ".opencode/agents/bkit-plan-scope-check.md": "2e680441262d3ae480046b902ed1c90c0bf4f933aa4607956bfb7115a8c735e5",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
     ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "efa35ba9b2d68e08e390b3ca96898f07a41df62b547413aada9b55bb691152f3",
+    ".bkit/cli.md": "5d9c04bc13b679409fe40fce61041df63fae77198946076c159ac20c455be623",
     ".claude/agents/bkit-build-plan-tests.md": "e228721bb7ec8e82250d4f069a2b615e928b20be2e5a507ce07eb29a7d43b709",
     ".cursor/agents/bkit-build-plan-tests.md": "1be51e80647a04eb71847ce37d52e46dafc9e48e605f7bea04f8ba08d0167ee2",
     ".opencode/agents/bkit-build-plan-tests.md": "37640e199e194059f67855b5362f75b2f59ce02f95a2d743c2c4e68b3bdaf184",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 59cc19858..d0f4d1a7b 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -209,7 +209,7 @@ Every phase command (`design`, `plan`, `build`, `debug`, `ship`) shares this ske
 6. Step 2 — Worktree Setup         (`bkit worktrees setup`: create / resume / adopt; create / resume under `bkit.workflows.minFreeGb` free → `max` disk-prune steps first, still under → exit 12 (`.bkit/templates.md` § Disk prune); copy `bkit.workflows.worktree.copy` (default `.env`, `.env.local`), link `.bkit/.env` to the main checkout's copy (bkit's own token file; copied where a symlink is refused), `direnv allow` a `.envrc` identical to the main checkout's, install unless `bkit.workflows.worktree.install` is false; `bkit workflows start` + `bkit runtime row`; save input; `start-workflow` + `worktree-setup` step entries committed on `feat/{FID}`)
 7. Phase-specific steps            (subagent invocations, gates, per-step new comment post)
 8. Summary step                    (`bkit workflows summary` → commit → push (build and debug only) → verdict)
-9. Close Workflow                  (`bkit workflows close`, lock release, state → hand-off via `issue-update-review`; ship terminal `bkit:merged` + In Review via `issue-update-merged` (issue left OPEN — human reviews + closes); non-ship phases update state only, phase label unchanged; **final return** = verbatim `{phase}-summary.md` to user, then a plain-English offer, as the last actions)
+9. Close Workflow                  (`bkit workflows close`, lock release, state → hand-off via `issue-update-review`; ship terminal `bkit:merged` + In Review via `issue-update-merged` (issue left OPEN — human reviews + closes); non-ship phases keep the phase and set the next queue label where applicable; **final return** = verbatim `{phase}-summary.md` to user, then a plain-English offer, as the last actions)
 ```
 
 **Step convention:** every step ends with a `### 🔒 Gate N — {Step Name}` checklist (verify before you proceed) and a new tracker comment with one fenced section (§ Comment Lifecycle).
@@ -255,7 +255,7 @@ The table lists the header bullets of the 6 workflow files, block by block, in f
 | **Foreign path** | Contract | debug | Exit 10 from `steps finish` or `workflows close` on `dev` = a file the run commits was modified before the run → **STOP** and write the `**Action needed — Foreign path:**` line (commit or revert the file, then say "continue"), recording the wait (`owner-pause`, `reason=foreign-path`) and the reply (`owner-answer`), never the **Failure Path**. |
 | **gh MCP fallback** | Contract | design, plan, build, debug, ship | `gh` primary for PR / CI / merge; exit 80 or `runtimeGithubCli` = false → mapped MCP tool, recorded with `bkit prs transport-row`; tracker reads and writes go through `bkit` verbs. One identical line in all five. |
 | **External tools** | Contract | auto | `gh` reads the PR and its CI run inside `bkit runs context`; exit 80 → **Failure Path**; tracker reads and writes go through `bkit` verbs, the tracker MCP only on `tracker.done` = false or exit 80. |
-| **Tracker** / **Labels** / **Comments** | Contract | all 6, once per tracker block | `bkit` verbs read and write the tracker; its MCP tools only when a verb exits 80 or prints `done` = false; writes best-effort, retry once after 5s. Phase labels mutually exclusive; a phase start drops `next:*` and `bkit:failed`; `bkit:auto`, `bkit:failed` additive (§ Tracker Integration); `bkit issues labels --write` writes each transition, the **Labels** line names the MCP fallback call. A step's `bkit` block posts its `comment` with `--post` before its gate and prints `tracker`; `tracker.done` = false → the tracker MCP posts it. Every gate includes `Issue comment attempted (Step N section)` without listing it; never edit prior content (§ Comment Lifecycle). |
+| **Tracker** / **Labels** / **Comments** | Contract | all 6, once per tracker block | `bkit` verbs read and write the tracker; its MCP tools only when a verb exits 80 or prints `done` = false; writes best-effort, retry once after 5s. Phase labels mutually exclusive; a phase start drops `next:*` and `bkit:failed`; close keeps the phase and sets `next:*` where a workflow follows; `bkit:auto`, `bkit:failed` additive (§ Tracker Integration); `bkit issues labels --write` writes each transition, the **Labels** line names the MCP fallback call. A step's `bkit` block posts its `comment` with `--post` before its gate and prints `tracker`; `tracker.done` = false → the tracker MCP posts it. Every gate includes `Issue comment attempted (Step N section)` without listing it; never edit prior content (§ Comment Lifecycle). |
 | **No issue** | Contract | design, plan, build, debug, ship | `ISSUE_ID` empty → run issue-less: no issue-tied tracker read, label, comment or board call; emit the no-issue warning once `FID` is held (§ Best-effort runs (no issue, no plan)). |
 | **Limits** | Contract | build, debug, ship | Each ask point's `ask` and limit from `package.json` `bkit.workflows.<workflow>.<point>`, frozen in the run's `workflow-started` row and read by `bkit counters route --point=` / `bkit counters max --point=` with `--file` and `--workflow` (§ Ask points). |
 | **Modes** | Contract | debug | `PUSH_MODE` (`PR\|LOCAL`) and `DEBUG_MODE` (`NORMAL\|SOAK`), both set at Step 1. |
@@ -825,7 +825,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
 
 **Standard failure (always):**
 
-1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`, then one call: `bkit workflows fail --workflow= --fid= --month= --token={LOCK_TOKEN} [--max-exceeded] {LABEL_FLAGS} --step-number= --step-title= --sub-step= --error-file="{LOG_DIR}/{workflow}-error.md" [--stderr-file=] [--next-step=]` (ship adds `--pr=`; both file flags are dropped while the log folder is not held: `{LOG_DIR}`, ship `{WORKTREE_PATH}`). An `--error-file` or `--stderr-file` that is missing, is not the run's `{workflow}-error.md` or `{workflow}-stderr.md` in its log folder, links out of it, is not a regular file with one link, or cannot be rewritten is skipped: never read, rewritten or quoted, named in `refusedFiles` (an error file also on the comment's `Error:` line, with the reason), and the failure is still recorded. State is changed only with a `--token`. An empty one counts as absent, because the failure came before Step 1 took the lock. With a token, the call appends `workflow-failed` (nothing when `status.jsonl` does not exist yet), aborts a rebase or merge in progress in the run's worktree, releases the caller's own lock (another owner's stays, reported as `lock.heldBy`), clears the sentinels (`.rebase-failed`; ship `.deferred-blocked`). Exit 6 = a refused `--next-step`: not one `/bkit-*` command line (a `/bkit-` command name, then optional single-space-separated arguments of letters, digits, `#`, `.`, `_` and `-`), or still holding an unsubstituted `{UPPER}` placeholder (refused before any write, no other usage error uses it). Exit 5 = the lock file survived; the printed comment already says `Lock removal failed`. It always prints `labels` (the current labels plus `bkit:failed`; a ship whose `--pr` already MERGED also moves to `bkit:merged`), `trackerState`, `handoverNeeded` (`--max-exceeded`, a sentinel existed, or a debug run in `SOAK`), and the `### Workflow Failure` `comment`. No dev push.
+1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`, then one call: `bkit workflows fail --workflow= --fid= --month= --token={LOCK_TOKEN} [--max-exceeded] {LABEL_FLAGS} --step-number= --step-title= --sub-step= --error-file="{LOG_DIR}/{workflow}-error.md" [--stderr-file=] [--next-step=]` (ship adds `--pr=`; both file flags are dropped while the log folder is not held: `{LOG_DIR}`, ship `{WORKTREE_PATH}`). An `--error-file` or `--stderr-file` that is missing, is not the run's `{workflow}-error.md` or `{workflow}-stderr.md` in its log folder, links out of it, is not a regular file with one link, or cannot be rewritten is skipped: never read, rewritten or quoted, named in `refusedFiles` (an error file also on the comment's `Error:` line, with the reason), and the failure is still recorded. State is changed only with a `--token`. An empty one counts as absent, because the failure came before Step 1 took the lock. With a token, the call appends `workflow-failed` (nothing when `status.jsonl` does not exist yet), aborts a rebase or merge in progress in the run's worktree, releases the caller's own lock (another owner's stays, reported as `lock.heldBy`), clears the sentinels (`.rebase-failed`; ship `.deferred-blocked`). Exit 6 = a refused `--next-step`: not one `/bkit-*` command line (a `/bkit-` command name, then optional single-space-separated arguments of letters, digits, `#`, `.`, `_` and `-`), or still holding an unsubstituted `{UPPER}` placeholder (refused before any write, no other usage error uses it). Exit 5 = the lock file survived; the printed comment already says `Lock removal failed`. It always prints `labels` (the current phase plus `bkit:failed`, replacing stale `next:*` with `next:debug` only when `--next-step` targets `/bkit-debug`, otherwise clearing queue labels; a ship whose `--pr` already MERGED also moves to `bkit:merged`), `trackerState`, `handoverNeeded` (`--max-exceeded`, a sentinel existed, or a debug run in `SOAK`), and the `### Workflow Failure` `comment`. No dev push.
 2. `--post` posts `comment` and writes the labels and state (`tracker`, `labelsWrite`). If either prints `done` = false, the tracker MCP does that write.
 
 **Conditional handover** — only when `handoverNeeded` **and** a worktree exists. The handover agent `cd`s to `{WORKTREE_PATH}`. `/bkit-debug` decides `DEBUG_MODE` at Step 1, before the worktree exists, so a failure before the worktree goes straight to STOP:
@@ -1436,19 +1436,33 @@ Pluggable via `bkit install --tracker=<github|linear|jira|none>`. `bkit` verbs r
 
 ### Phase labels (mutually exclusive)
 
-Phase labels carry the `bkit:` namespace, so they cannot clash with consumer labels. Workflow code keeps them mutually exclusive: drop the prior phase label from `{LABELS}` before adding the new one. A phase start also drops every `next:*` label (next best workflow for an issue no workflow has started) and `bkit:failed` (a new run supersedes the failed one).
+Phase labels carry the `bkit:` namespace, so they cannot clash with consumer labels. They identify the active or most recently run workflow. A phase start drops the prior phase, every `next:*` queue label and `bkit:failed` (a new run supersedes the failed one).
 
 <!-- prettier-ignore -->
 | Label | Meaning |
 | --- | --- |
-| `bkit:design` | `/bkit-design` running |
-| `bkit:plan` | `/bkit-plan` running |
-| `bkit:build` | `/bkit-build` running |
-| `bkit:debug` | `/bkit-debug` running |
-| `bkit:ship` | `/bkit-ship` running |
+| `bkit:design` | `/bkit-design` active or most recently completed |
+| `bkit:plan` | `/bkit-plan` active or most recently completed |
+| `bkit:build` | `/bkit-build` active or most recently completed |
+| `bkit:debug` | `/bkit-debug` active or most recently completed |
+| `bkit:ship` | `/bkit-ship` active or failed |
 | `bkit:merged` | `/bkit-ship` completed; PR merged to `dev`; issue left **In Review** (open) — a human reviews post-merge and closes manually (bkit never auto-closes) |
 
-The phase label is kept through Close. The tracker state (GitHub `open`, Linear / Jira review state) carries the completion signal, and the label tells reviewers which workflow finished and names the next best one (`bkit:design` → plan, `bkit:plan` → build, `bkit:build` / `bkit:debug` → ship; with `bkit:failed` → debug). Ship exception: Close swaps `bkit:ship` → `bkit:merged`.
+Close keeps the phase label and sets the review status. Independent `next:*` labels identify issues waiting for another workflow, including completed phases. Bare `/bkit-auto` keeps `bkit:*` precedence over `next:*`; queue labels are tracker and board filters.
+
+When `issues labels --write` or `workflows fail --post` cannot read current labels and has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case, while retaining state and board fallback. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
+
+<!-- prettier-ignore -->
+| Transition | Queue intent |
+| --- | --- |
+| Design close | `next:plan` for 0–1 suggested plans; none for a split into 2+ child plans. |
+| Plan close | `next:build`. |
+| Build close | `next:ship`, including held local close. |
+| Debug close | `next:ship` in PR mode; none in direct `dev` mode. |
+| Ship close | `--phase=merged` replaces the phase and clears every `next:*`. |
+| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`; otherwise no `next:*`. |
+
+Build Steps 7–14 post-code failures (code, test, gate, challenge, verify or CI) pass `/bkit-debug {FID}` as `--next-step`. Steps 1–6 and open-blocker, missing-plan, lock, auth and argument failures omit it. Ship passes its existing debug target on debuggable failures; design, plan, debug and auto failures require human triage and carry no queue label.
 
 ### Additive labels (do not drop phase)
 
@@ -1456,7 +1470,7 @@ The phase label is kept through Close. The tracker state (GitHub `open`, Linear
 | Label | Added by | When |
 | --- | --- | --- |
 | `bkit:auto` | Human (via tracker UI) at issue creation | Opt-in gate for `/bkit-auto` CI-mode (ship / debug) dispatch: the `bkit_gate` job in `bkit-cloud.yml` starts no agent when it is absent. No workflow removes it; build and debug re-read it after their push and stop nothing. |
-| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; human triage required. Phase label persists alongside, so reviewers see which workflow failed. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 12 `bkit:merged`. |
+| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; the phase persists. A debug next-step adds `next:debug`; other failures require human triage. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 12 `bkit:merged`. |
 
 ### Tracker-specific state
 
@@ -1466,7 +1480,7 @@ Issue state semantics (GitHub `open`/`closed` + Projects v2; Linear / Jira `prog
 | Snippet | When |
 | --- | --- |
 | `issue-update-phase` | Step 1 of every phase. Sets phase label, tracker-specific "active" state. |
-| `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Hand-off state (GitHub no-op — phase label carries signal; Linear / Jira `review`). |
+| `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Keeps the phase, sets the next queue label where applicable and moves the board or issue state to review. |
 | `issue-update-merged` | `/bkit-ship` Step 12. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
 | `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label. |
 | `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 12 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
@@ -1734,11 +1748,14 @@ bkit issues labels --phase=<design|plan|build|debug|ship|merged> --label=… →
 # Additive label (phase label persists alongside):
 bkit issues labels --failed=on|off --label=… → `labels` → `issue-update-failed` tracker snippet
 
+# Next-workflow intent (keeps the phase and replaces prior next:*; none clears it; refuses --phase):
+bkit issues labels --next=<design|plan|build|debug|ship|none> --label=… → `labels` → `issue-update-review` tracker snippet
+
 # Auto-route marker (no transition flag needed):
 bkit issues labels --label=… → `autoRouteSuffix` → `AUTO_ROUTE_SUFFIX` in the fence that commits or dispatches
 ```
 
-Phase labels (`bkit:design`/`bkit:plan`/`bkit:build`/`bkit:debug`/`bkit:ship`/`bkit:merged`) are mutually exclusive: drop the old one before adding the new one. `--phase` also drops every `next:*` label and `bkit:failed` (refuses `--failed=on`), so a started issue carries no stale next-step hint or Failure Path marker. `bkit:failed` skips the drop on its own and lives alongside the phase label. `--board=progress|review` adds the Projects v2 payloads. `trackerState` = the Linear or Jira state the transition moves to: `progress` on a phase start or `--board=progress`, `review` on `bkit:merged`, `bkit:failed` or `--board=review`, named by package.json `bkit.tracker.linear` / `bkit.tracker.jira` `progress` / `review` (defaults `started` / `In Review` on Linear, `In Progress` / `In Review` on Jira); null under github and none.
+Phase labels (`bkit:design`/`bkit:plan`/`bkit:build`/`bkit:debug`/`bkit:ship`/`bkit:merged`) are mutually exclusive: drop the old one before adding the new one. `--phase` also drops every `next:*` label and `bkit:failed` (refuses `--failed=on`), so a started issue carries no stale next-step hint or Failure Path marker. `--next=design|plan|build|debug|ship|none` replaces queue intent while keeping the phase and refuses a simultaneous `--phase`; `none` clears queue labels. `bkit:failed` on its own lives alongside the phase label. `--board=progress|review` adds the Projects v2 payloads. `trackerState` = the Linear or Jira state the transition moves to: `progress` on a phase start or `--board=progress`, `review` on `bkit:merged`, `bkit:failed` or `--board=review`, named by package.json `bkit.tracker.linear` / `bkit.tracker.jira` `progress` / `review` (defaults `started` / `In Review` on Linear, `In Progress` / `In Review` on Jira); null under github and none.
 
 ### Local gate scripts
 
diff --git a/.claude/agents/bkit-utility-update-tracker.md b/.claude/agents/bkit-utility-update-tracker.md
index adeb5273f..803e1059d 100644
--- a/.claude/agents/bkit-utility-update-tracker.md
+++ b/.claude/agents/bkit-utility-update-tracker.md
@@ -48,8 +48,8 @@ autoCompactWindow: 300000
 - **Command output:** Request structured, bounded output from CLIs, APIs and SQL (`--json` plus limit flags, SQL `LIMIT`, `jq` field selection), and filter at the source (time window, environment, issue ID). Do not re-run a fetch whose output is already in context.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
 - **Tracker MCPs:** Where a step names a `bkit issues` verb, use it. **If** the verb prints `tracker.done: false` or exits 80 → repeat the operation through the configured tracker MCP. For every other tracker read or write, use the tracker MCP.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
@@ -86,17 +86,21 @@ autoCompactWindow: 300000
 8. For each issue, build target values from the sources in the order listed. The first source holding a value wins:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
-     - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
-       - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
-       - An existing single `next:*` stands unless `REPORT` corrects it.
+     - Preserve `bkit:*` and reviewed queues.
+     - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
+     - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
+     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
+       - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
+     - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
+       - `bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
+       - Unknown design count/debug mode → `Unapplied`; preserve intent.
      - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
-     - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
-     - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
+     - Finished (including review), failed or merged → `REVIEW_STATE`; verified running → `PROGRESS_STATE`. Labels never establish activity. Otherwise preserve status.
+     - **If** no workflow label is present and the status is empty → `Backlog` or `Todo`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
      - **If** the issue is in progress or review with no workflow label → `Proposed`.
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index 5c86172d3..66bdc8b29 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -50,7 +50,7 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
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
index eb703068f..996e55df5 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -90,7 +90,7 @@ description: "Build Feature — Autonomous implementation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -122,9 +122,15 @@ An unconfigured host keeps its wait mechanism.
 
 ## 🤖 Failure Path
 
+Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
+Steps 1–6 omit `NEXT_STEP`.
+
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Drop `--next-step` when `NEXT_STEP` is not held.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
@@ -680,6 +686,10 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 7 — Plan Execute
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
+
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
@@ -765,6 +775,8 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 8 — Plan Verify
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 Run § Pending takeovers first.
 
 1. Derive the attempt the verify artifact is named for:
@@ -861,6 +873,8 @@ Run § Pending takeovers first.
 
 ### 🧠 Step 9 — Plan Gaps Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -946,6 +960,8 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
@@ -1059,6 +1075,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 11 — Build Challenge
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
    - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
@@ -1135,6 +1153,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🤖 Step 12 — Run Tests
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Derive the attempt the test log is named for:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=next
@@ -1185,6 +1205,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 13 — Failure Diagnose
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -1215,6 +1237,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 14 — Failure Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read the strategy the diagnosis was written for:
@@ -1321,7 +1345,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
 **Skip if** `ISSUE_ID` empty. Set the issue `In review`:
 
 ```bash
-"{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1442,7 +1466,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
 8. **Skip if** `ISSUE_ID` empty.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index e6b71b8fe..aa2111514 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -69,7 +69,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -860,8 +860,9 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index d67458e9e..8b1bca165 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -56,7 +56,7 @@ description: "Design Feature — Autonomous design phase"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -532,8 +532,9 @@ description: "Design Feature — Autonomous design phase"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 77a86783c..5f070c755 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -56,7 +56,7 @@ description: "Plan Feature — Autonomous plan generation"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -443,7 +443,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty. Compute the board move:
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index d0e8594cd..07ddb618c 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -55,7 +55,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -857,7 +857,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    cd "{REPO_ROOT}"; exit $rc
    ```
    Hold `landed.via` as `CLOSE_VIA`, `finalReturn` as `FINAL_RETURN`.
-3. **Skip if** `ISSUE_ID` empty. Compute the label transition and board move:
+3. **Skip if** `ISSUE_ID` empty. Compute the terminal label transition and board move; `--phase=merged` clears every `next:*` label:
    ```bash
    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
diff --git a/.codex/agents/bkit-utility-update-tracker.toml b/.codex/agents/bkit-utility-update-tracker.toml
index a7e4fefe8..abad1d14b 100644
--- a/.codex/agents/bkit-utility-update-tracker.toml
+++ b/.codex/agents/bkit-utility-update-tracker.toml
@@ -30,8 +30,8 @@ developer_instructions = """
 - **Command output:** Request structured, bounded output from CLIs, APIs and SQL (`--json` plus limit flags, SQL `LIMIT`, `jq` field selection), and filter at the source (time window, environment, issue ID). Do not re-run a fetch whose output is already in context.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
 - **Tracker MCPs:** Where a step names a `bkit issues` verb, use it. **If** the verb prints `tracker.done: false` or exits 80 → repeat the operation through the configured tracker MCP. For every other tracker read or write, use the tracker MCP.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
@@ -68,17 +68,21 @@ developer_instructions = """
 8. For each issue, build target values from the sources in the order listed. The first source holding a value wins:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
-     - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
-       - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
-       - An existing single `next:*` stands unless `REPORT` corrects it.
+     - Preserve `bkit:*` and reviewed queues.
+     - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
+     - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
+     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
+       - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
+     - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
+       - `bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
+       - Unknown design count/debug mode → `Unapplied`; preserve intent.
      - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
-     - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
-     - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
+     - Finished (including review), failed or merged → `REVIEW_STATE`; verified running → `PROGRESS_STATE`. Labels never establish activity. Otherwise preserve status.
+     - **If** no workflow label is present and the status is empty → `Backlog` or `Todo`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
      - **If** the issue is in progress or review with no workflow label → `Proposed`.
diff --git a/.cursor/agents/bkit-utility-update-tracker.md b/.cursor/agents/bkit-utility-update-tracker.md
index 524fb1381..b8a4bc8b6 100644
--- a/.cursor/agents/bkit-utility-update-tracker.md
+++ b/.cursor/agents/bkit-utility-update-tracker.md
@@ -45,8 +45,8 @@ tools:
 - **Command output:** Request structured, bounded output from CLIs, APIs and SQL (`--json` plus limit flags, SQL `LIMIT`, `jq` field selection), and filter at the source (time window, environment, issue ID). Do not re-run a fetch whose output is already in context.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
 - **Tracker MCPs:** Where a step names a `bkit issues` verb, use it. **If** the verb prints `tracker.done: false` or exits 80 → repeat the operation through the configured tracker MCP. For every other tracker read or write, use the tracker MCP.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
@@ -83,17 +83,21 @@ tools:
 8. For each issue, build target values from the sources in the order listed. The first source holding a value wins:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
-     - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
-       - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
-       - An existing single `next:*` stands unless `REPORT` corrects it.
+     - Preserve `bkit:*` and reviewed queues.
+     - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
+     - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
+     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
+       - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
+     - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
+       - `bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
+       - Unknown design count/debug mode → `Unapplied`; preserve intent.
      - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
-     - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
-     - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
+     - Finished (including review), failed or merged → `REVIEW_STATE`; verified running → `PROGRESS_STATE`. Labels never establish activity. Otherwise preserve status.
+     - **If** no workflow label is present and the status is empty → `Backlog` or `Todo`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
      - **If** the issue is in progress or review with no workflow label → `Proposed`.
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index 571dbae71..b504aa214 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -49,7 +49,7 @@ Auto — Phase-routed dispatch of any bkit phase
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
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
index c9564641f..898933522 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -89,7 +89,7 @@ Build Feature — Autonomous implementation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -121,9 +121,15 @@ An unconfigured host keeps its wait mechanism.
 
 ## 🤖 Failure Path
 
+Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
+Steps 1–6 omit `NEXT_STEP`.
+
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Drop `--next-step` when `NEXT_STEP` is not held.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
@@ -679,6 +685,10 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 7 — Plan Execute
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
+
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
@@ -764,6 +774,8 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 8 — Plan Verify
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 Run § Pending takeovers first.
 
 1. Derive the attempt the verify artifact is named for:
@@ -860,6 +872,8 @@ Run § Pending takeovers first.
 
 ### 🧠 Step 9 — Plan Gaps Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -945,6 +959,8 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
@@ -1058,6 +1074,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 11 — Build Challenge
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
    - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
@@ -1134,6 +1152,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🤖 Step 12 — Run Tests
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Derive the attempt the test log is named for:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=next
@@ -1184,6 +1204,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 13 — Failure Diagnose
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -1214,6 +1236,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 14 — Failure Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read the strategy the diagnosis was written for:
@@ -1320,7 +1344,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
 **Skip if** `ISSUE_ID` empty. Set the issue `In review`:
 
 ```bash
-"{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1441,7 +1465,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
 8. **Skip if** `ISSUE_ID` empty.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 3f75856ba..1e121ee1b 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -68,7 +68,7 @@ Debug Feature — Autonomous diagnosis and remediation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -859,8 +859,9 @@ Debug Feature — Autonomous diagnosis and remediation
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 7888c9472..ab1cfe2ad 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -55,7 +55,7 @@ Design Feature — Autonomous design phase
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -531,8 +531,9 @@ Design Feature — Autonomous design phase
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index c83f35ddf..e098cb90b 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -55,7 +55,7 @@ Plan Feature — Autonomous plan generation
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -442,7 +442,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty. Compute the board move:
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 6341310f5..9343dfb80 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -54,7 +54,7 @@ Ship Feature — Autonomous merge and archive
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -856,7 +856,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    cd "{REPO_ROOT}"; exit $rc
    ```
    Hold `landed.via` as `CLOSE_VIA`, `finalReturn` as `FINAL_RETURN`.
-3. **Skip if** `ISSUE_ID` empty. Compute the label transition and board move:
+3. **Skip if** `ISSUE_ID` empty. Compute the terminal label transition and board move; `--phase=merged` clears every `next:*` label:
    ```bash
    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
diff --git a/.opencode/agents/bkit-utility-update-tracker.md b/.opencode/agents/bkit-utility-update-tracker.md
index 64e30785e..5052677b1 100644
--- a/.opencode/agents/bkit-utility-update-tracker.md
+++ b/.opencode/agents/bkit-utility-update-tracker.md
@@ -46,8 +46,8 @@ tools:
 - **Command output:** Request structured, bounded output from CLIs, APIs and SQL (`--json` plus limit flags, SQL `LIMIT`, `jq` field selection), and filter at the source (time window, environment, issue ID). Do not re-run a fetch whose output is already in context.
 - **Verify tools:** Read each tool call's result or exit code before the next step. An error or an unexpected result means the step is not done.
 - **Tracker issue settings:** Keep the title to at most 70 characters. Set labels, project, project status, priority, size, milestone, parent, and every open blocking issue as blocked-by. Set priority and size per `docs/templates/bkit-audit-issues.md` § Ranking Rules and § Size Scale, not by label alone. Blocked-by MUST use the machine-read form per `.bkit/trackers.md` § Issue shapes, not prose alone. **If** a setting is still unclear → copy it from the most similar open issue.
-- **Tracker next labels:** An issue without a workflow label MUST carry exactly one of the `next:design|next:plan|next:build|next:debug|next:ship` labels. Do not put a `next:*` label alongside a workflow label. Standing audit parents are excepted; when `Project Rules` links `How to organise work in the tracker`, that guide governs adopted roles and excepts itself and standing `area`, `audit` and `manage` issues.
-- **Tracker workflow labels:** Add one of the `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` labels only when the issue starts that workflow. They are mutually exclusive: the next workflow start drops the previous one, and the `/bkit-ship` close swaps `bkit:ship` → `bkit:merged`. To signal intent, use a `next:*` label, not a workflow label added by hand.
+- **Tracker next labels:** Waiting issues MUST carry one `next:design|next:plan|next:build|next:debug|next:ship` alongside completed phases. Active or merged issues without `bkit:failed` carry none; follow `.bkit/workflows.md` § Tracker Integration. Standing audit parents are exempt. When `Project Rules` links `How to organise work in the tracker`, it governs exemptions for itself and standing `area`, `audit` and `manage` issues.
+- **Tracker workflow labels:** Set `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship` only at that workflow's start. A start clears prior phases, `next:*` and `bkit:failed`. Close keeps the phase; `/bkit-ship` swaps `bkit:ship` → `bkit:merged`. Use `next:*` for intent; the phase records the active or most recently run workflow.
 - **Tracker MCPs:** Where a step names a `bkit issues` verb, use it. **If** the verb prints `tracker.done: false` or exits 80 → repeat the operation through the configured tracker MCP. For every other tracker read or write, use the tracker MCP.
 - **Destructive git:** NEVER run `git push --force`, `git stash drop`, `git stash clear` or a command losing work. `git reset`, `git checkout -- .`, `git restore .`, `git clean` and `git rebase -i` are refused once. In-progress rebase resolution (`git checkout --theirs|--ours {conflicted}`, `git rebase --continue` / `--abort`) is not covered.
 - **Other parallel agents:** Unexpected changes in `git status` belong to another agent, not you. NEVER revert, reformat, stash or "clean up" them, switch branches, or `git checkout` / `git restore` files you did not touch (guards may refuse).
@@ -84,17 +84,21 @@ tools:
 8. For each issue, build target values from the sources in the order listed. The first source holding a value wins:
    - **Title:** **If** it is over 70 characters → shorten it to 70 or fewer, keeping the subject, the change, and every identifier, and dropping filler.
    - **Labels:**
-     - **If** a workflow label (`bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship`) is present → remove every `next:*`.
-     - **Else** → exactly one `next:*` (standing records: none), from the `REPORT` label correction, then the roadmap item's recommended command, then the issue shape per `.bkit/trackers.md` § `Issue shapes`:
-       - Shape to label: idea → `next:design`, change with `Tasks` (or settled single-PR change meeting no `/bkit-plan` trigger in `.bkit/workflows.md` § When to Run) → `next:build`, change meeting a `/bkit-plan` trigger → `next:plan`, bug → `next:debug`.
-       - An existing single `next:*` stands unless `REPORT` corrects it.
+     - Preserve `bkit:*` and reviewed queues.
+     - **If** the record is standing (`area|audit|manage|guide`) or `bkit:merged` without `bkit:failed` → remove every `next:*`.
+     - **Else if** active (`PROGRESS_STATE`) without `bkit:failed` → remove every `next:*`.
+     - **Else if** `bkit:failed` is present → preserve `next:debug`; add it only for a recorded `/bkit-debug` target. Remove other `next:*`.
+     - **Else if** no workflow label → use `REPORT`, then roadmap command, then `.bkit/trackers.md` § Issue shapes. Preserve one `next:*` unless `REPORT` corrects it.
+       - Settled single-PR change with no `/bkit-plan` trigger → `next:build`; otherwise follow its shape.
+     - **Else if** `In review` (`REVIEW_STATE`) or complete → follow `.bkit/workflows.md` § Tracker Integration:
+       - `bkit:design` → `next:plan` (0–1 plans; split 2+: none), `bkit:plan` → `next:build`, `bkit:build` → `next:ship`, `bkit:debug` → `next:ship` (PR only; direct `dev`: none).
+       - Unknown design count/debug mode → `Unapplied`; preserve intent.
      - The local guide `How to organise work in the tracker` never authorises creating, closing or parent removal.
      - **If** the type label (`enhancement|bug`) is missing → add it per shape. `REPORT` label corrections apply.
      - **If** a label is not in the repo or team labels → `Unapplied`.
    - **Status:**
-     - **If** a workflow label is present → the option named `{PROGRESS_STATE}`.
-     - **If** `bkit:merged` is present → the option named `{REVIEW_STATE}`.
-     - **If** neither is present and the status is empty → the option named `Backlog` or `Todo`.
+     - Finished (including review), failed or merged → `REVIEW_STATE`; verified running → `PROGRESS_STATE`. Labels never establish activity. Otherwise preserve status.
+     - **If** no workflow label is present and the status is empty → `Backlog` or `Todo`.
      - **If** `BOARD` is empty → `Unapplied` once.
      - **If** the target option is not on the board → `Unapplied`.
      - **If** the issue is in progress or review with no workflow label → `Proposed`.
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index 9b354ffd3..a61ce85fd 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -53,7 +53,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`. Assert `{ISSUE_ID}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path).
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in).
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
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
index a616036f5..70a09a2f4 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -93,7 +93,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -125,9 +125,15 @@ An unconfigured host keeps its wait mechanism.
 
 ## 🤖 Failure Path
 
+Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
+Steps 1–6 omit `NEXT_STEP`.
+
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Drop `--next-step` when `NEXT_STEP` is not held.
+
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
    ```bash
-   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --session-dir="{SESSION_DIR}"
+   "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
@@ -683,6 +689,10 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 7 — Plan Execute
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
+Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
+
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
@@ -768,6 +778,8 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 ### 🧠 Step 8 — Plan Verify
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 Run § Pending takeovers first.
 
 1. Derive the attempt the verify artifact is named for:
@@ -864,6 +876,8 @@ Run § Pending takeovers first.
 
 ### 🧠 Step 9 — Plan Gaps Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 8 sub-step 11 **or** the **Decision Pause** routed here.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -949,6 +963,8 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
@@ -1062,6 +1078,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 11 — Build Challenge
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Set the challenge round — first match wins:
    - **If** `CHALLENGE_DONE` = true → Step 12.
    - **If** `CHALLENGE_ROUND` is held → keep it; skip the `status resume` block below.
@@ -1138,6 +1156,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🤖 Step 12 — Run Tests
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 1. Derive the attempt the test log is named for:
    ```bash
    "{BKIT}" counters derive --file="{STATUS}" --workflow=build --step=build-run-tests --position=next
@@ -1188,6 +1208,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 13 — Failure Diagnose
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read status.jsonl and derive the next `STRATEGY`:
@@ -1218,6 +1240,8 @@ This step checks the whole feature against the plan after the last group, and ag
 
 ## 🧠 Step 14 — Failure Remediate
 
+Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
+
 **Run only if** Step 12 tests FAIL.
 
 1. Read the strategy the diagnosis was written for:
@@ -1324,7 +1348,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
 **Skip if** `ISSUE_ID` empty. Set the issue `In review`:
 
 ```bash
-"{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+"{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
 ```
 
 **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
@@ -1445,7 +1469,7 @@ This block closes the run in the worktree only and releases the lock. It pushes
    Hold this report's `commentFile` as `CLOSE_COMMENT_FILE` and `tracker` as `CLOSE_TRACKER` for sub-step 10's fallback.
 8. **Skip if** `ISSUE_ID` empty.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=ship --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `board` as `BOARD` and `trackerState` as `TRACKER_STATE`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 8c77ab24d..7f71fa610 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -72,7 +72,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -863,8 +863,9 @@ $ARGUMENTS
    - **Else**, including a red, skipped, cancelled, absent or unavailable verification → **Failure Path**, naming the original and verifying evidence. A green configured workflow alone does not resolve a different selected workflow.
 
 8. **Skip if** `ISSUE_ID` empty. Move the board item to review:
+   Hold `NEXT` = ship when `PR_NUMBER` is set, or none in direct `dev` mode.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE` and `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index f9ebf987f..db132ea90 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -59,7 +59,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -535,8 +535,9 @@ $ARGUMENTS
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans.
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next={NEXT} --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 50c04d8d8..8f8171db7 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -59,7 +59,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -446,7 +446,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty. Compute the board move:
    ```bash
-   "{BKIT}" issues labels --write --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
+   "{BKIT}" issues labels --write --next=build --board=review --issue={ISSUE_ID} --owner-repo={OWNER_REPO}
    ```
    Hold `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 3e13c18f3..14676f1c4 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -58,7 +58,7 @@ $ARGUMENTS
 
 
 - **Tracker:** GitHub Issues — `bkit` verbs read and write it; MCP server `github` (`.mcp.json` `mcpServers.github`) ONLY when a verb exits 80 or prints `done` = false. Tools: `mcp__github__issue_read` (method `get` / `get_comments` / `get_labels`), `mcp__github__issue_write` (method `update`), `mcp__github__add_issue_comment`, `mcp__github__list_issues`, `mcp__github__projects_write` (method `add_project_item` / `update_project_item`); board status sync needs `projects` toolset in `.mcp.json` (`X-MCP-Toolsets`) and `package.json` `bkit.tracker.github.project`, absent either → silently skipped. Assert `{ISSUE_ID}` / `{STATE}` / `{LABELS}` non-empty before tool calls; writes best-effort, NEVER gate; **If** failure → retry once after 5s → continue.
-- **Labels:** Phase labels `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`, `bkit:merged` (mutually exclusive; a phase start drops the old phase, every `next:*` and `bkit:failed`). Additive labels: `bkit:auto` (the opt-in the cloud gate job reads before it starts a run), `bkit:failed` (Failure Path). `bkit issues labels --write` computes and writes each transition. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
+- **Labels:** Exclusive phases: `bkit:design|bkit:plan|bkit:build|bkit:debug|bkit:ship|bkit:merged`. Start clears phases, `next:*` and `bkit:failed`. Close queues `next:plan|next:build|next:ship` beside phase. Failure adds `bkit:failed`; `/bkit-debug` next steps queue `next:debug`, else clear `next:*`. Keep `bkit:auto` (cloud opt-in). Null `labels`: omit label writes; apply state and board. Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`; `boardWrite.done` = false → `mcp__github__projects_write({BOARD}.addItem)` → `mcp__github__projects_write({BOARD}.updateItem)`.
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
@@ -860,7 +860,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    cd "{REPO_ROOT}"; exit $rc
    ```
    Hold `landed.via` as `CLOSE_VIA`, `finalReturn` as `FINAL_RETURN`.
-3. **Skip if** `ISSUE_ID` empty. Compute the label transition and board move:
+3. **Skip if** `ISSUE_ID` empty. Compute the terminal label transition and board move; `--phase=merged` clears every `next:*` label:
    ```bash
    "{BKIT}" issues labels --write --phase=merged --board=review --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
diff --git a/dist/commands/workflow/issues.js b/dist/commands/workflow/issues.js
index 796bf99c1..c1878ba26 100644
--- a/dist/commands/workflow/issues.js
+++ b/dist/commands/workflow/issues.js
@@ -180,6 +180,16 @@ export function transitionLabels(current, t) {
                 remove.add(l);
         want(label, true);
     }
+    if (t.next !== undefined || t.failed === true) {
+        const label = t.next === undefined || t.next === null || t.next === "none"
+            ? null
+            : `${NEXT_LABEL_PREFIX}${t.next}`;
+        for (const l of have)
+            if (l.startsWith(NEXT_LABEL_PREFIX) && l !== label)
+                remove.add(l);
+        if (label !== null)
+            want(label, true);
+    }
     // A phase starting supersedes any earlier Failure Path.
     const failed = t.failed ?? (t.phase !== undefined ? false : undefined);
     if (failed !== undefined)
@@ -269,6 +279,11 @@ function boardPayload(ctx, status, target) {
 /** The flags of a label transition, checked. */
 function labelTransition(ctx) {
     const phase = str(ctx.flags.phase);
+    const next = str(ctx.flags.next);
+    if (next !== undefined && !["design", "plan", "build", "debug", "ship", "none"].includes(next))
+        throw new CommandError(EXIT.USAGE, "--next must be design, plan, build, debug, ship, or none");
+    if (phase !== undefined && next !== undefined)
+        throw new CommandError(EXIT.USAGE, "--phase cannot be combined with --next");
     if (phase !== undefined && !PHASE_LABELS.includes(`bkit:${phase}`)) {
         throw new CommandError(EXIT.USAGE, "--phase must be design, plan, build, debug, ship, or merged");
     }
@@ -279,7 +294,10 @@ function labelTransition(ctx) {
     if (board !== undefined && !BOARD_STATES.has(board)) {
         throw new CommandError(EXIT.USAGE, "--board must be progress or review");
     }
-    return { t: { phase, failed }, board: board };
+    return {
+        t: { phase, failed, next: next === "none" ? null : next },
+        board: board,
+    };
 }
 /** The printed transition for `current` labels. */
 function transitionOut(ctx, current, t, board) {
@@ -305,7 +323,7 @@ function labelsVerb(ctx) {
 /**
  * `--write`: read the issue's labels, write the transition (and the Linear / Jira
  * state), then move the board item. Each write that fails prints `done: false`
- * with its reason; the workflow sends the printed payload through the MCP instead.
+ * with its reason; unknown labels are null so fallback cannot replace them.
  */
 async function labelsWrite(ctx) {
     const { t, board } = labelTransition(ctx);
@@ -332,14 +350,18 @@ async function labelsWrite(ctx) {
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
@@ -835,7 +857,7 @@ export const issuesCommand = {
             run: blockedByVerb,
         },
         labels: {
-            summary: "Label arithmetic for a transition, the tracker state, and the board payload.",
+            summary: "Phase or next-workflow label arithmetic, the tracker state, and the board payload.",
             use: "workflow",
             flags: [
                 { name: "label", type: "string", repeatable: true, help: "a label the issue carries now" },
@@ -845,6 +867,11 @@ export const issuesCommand = {
                     help: "set this phase: design | plan | build | debug | ship | merged (drops next:* and bkit:failed)",
                 },
                 { name: "failed", type: "string", help: "bkit:failed on | off (a phase implies off)" },
+                {
+                    name: "next",
+                    type: "string",
+                    help: "set next workflow: design | plan | build | debug | ship | none (keeps the phase; refuses --phase)",
+                },
                 {
                     name: "board",
                     type: "string",
@@ -866,7 +893,7 @@ export const issuesCommand = {
             output: {
                 add: "labels to add",
                 remove: "labels to remove",
-                labels: "the full label set to write",
+                labels: "the full label set to write; null after a failed read without --label: omit the fallback label write",
                 changed: "whether add or remove is non-empty",
                 autoRouteSuffix: `"${AUTO_ROUTE_SUFFIX}" when the label set carries ${AUTO_LABEL}, else ""`,
                 trackerState: "Linear or Jira issue state for this transition, from package.json; null under github, none, or no state move",
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 8d61ee52d..5bf656a56 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -416,11 +416,13 @@ async function failVerb(ctx) {
         const labels = transitionLabels(current, transition).labels;
         if (merged && !labels.includes("bkit:failed"))
             labels.push("bkit:failed");
-        return labels;
+        return transitionLabels(labels, {
+            next: nextStep !== undefined && /^\/bkit-debug(?:\s|$)/.test(nextStep) ? "debug" : null,
+        }).labels;
     };
     const current = list(ctx.flags.label);
-    const labels = failedSet(current);
-    const add = labels.filter((l) => !current.includes(l));
+    let labels = failedSet(current);
+    let add = labels.filter((l) => !current.includes(l));
     const failedState = trackerState(transition, undefined, readBkitConfig(repoRoot(ctx.cwd)));
     // The failure comment, when the step is named.
     let comment = null;
@@ -455,7 +457,20 @@ async function failVerb(ctx) {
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
@@ -481,13 +496,15 @@ async function failVerb(ctx) {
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
@@ -2328,7 +2345,7 @@ export const workflowsCommand = {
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
