diff --git a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
index 7764fbac4..06bb9049a 100644
--- a/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-auto/SKILL.md
@@ -68,12 +68,12 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Antigravity)"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed`. `{LABELS_OUT}` = `labels`; null: one read via MCP, labels read plus `add` minus `remove`, else `add` alone:
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`.
-   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`.
+   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS_OUT}] })`.
 3. **STOP**, no further downstream steps.
 
 ---
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index e91a5a6eb..5930597cd 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -97,7 +97,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -127,9 +127,8 @@ An unconfigured host keeps its wait mechanism.
 ## 🤖 Failure Path
 
 Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
-Steps 1–6 omit `NEXT_STEP`.
 
-Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -477,7 +476,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```bash
    "{BKIT}" issues labels --write --phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -693,8 +692,6 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
-
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 13bc2e668..4d8b5893a 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -76,7 +76,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -280,7 +280,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    ```bash
    "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 513a3e11e..1dfbaf72e 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -63,7 +63,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -142,7 +142,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    ```bash
    "{BKIT}" issues labels --write --phase=design --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 7. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -536,7 +536,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
    ```
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 5957b6bce..c63f8e3fb 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -63,7 +63,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -151,7 +151,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
    ```bash
    "{BKIT}" issues labels --write --phase=plan --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 8. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index fc8e73f07..0565c8fcb 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -62,7 +62,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -189,7 +189,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    ```bash
    "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
     ```bash
diff --git a/.agents/skills/bkit-auto/SKILL.md b/.agents/skills/bkit-auto/SKILL.md
index 2d6567bcf..3529716ed 100644
--- a/.agents/skills/bkit-auto/SKILL.md
+++ b/.agents/skills/bkit-auto/SKILL.md
@@ -70,12 +70,12 @@ description: "Auto — Phase-routed dispatch of any bkit phase (Codex)"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed`. `{LABELS_OUT}` = `labels`; null: one read via MCP, labels read plus `add` minus `remove`, else `add` alone:
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`.
-   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`.
+   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS_OUT}] })`.
 3. **STOP**, no further downstream steps.
 
 ---
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index fe5f9c830..d24be2d61 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -98,7 +98,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -128,9 +128,8 @@ An unconfigured host keeps its wait mechanism.
 ## 🤖 Failure Path
 
 Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
-Steps 1–6 omit `NEXT_STEP`.
 
-Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -478,7 +477,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```bash
    "{BKIT}" issues labels --write --phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -694,8 +693,6 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
-
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 3f1d278da..4210aff6e 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -77,7 +77,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -281,7 +281,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    ```bash
    "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index be7fef409..944e720d2 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -64,7 +64,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -143,7 +143,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    ```bash
    "{BKIT}" issues labels --write --phase=design --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 7. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -537,7 +537,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
    ```
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index f3ee746cc..c87d3e1f9 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -64,7 +64,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -152,7 +152,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
    ```bash
    "{BKIT}" issues labels --write --phase=plan --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 8. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index ff79cf7ba..840ca8067 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -63,7 +63,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -191,7 +191,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    ```bash
    "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
     ```bash
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index eab4a9395..ab7fc09b4 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1450,7 +1450,7 @@ Phase labels carry the `bkit:` namespace, so they cannot clash with consumer lab
 
 Close keeps the phase label and sets the review status. Independent `next:*` labels identify issues waiting for another workflow, including completed phases. Bare `/bkit-auto` keeps `bkit:*` precedence over `next:*`; queue labels are tracker and board filters.
 
-When `issues labels --write` or `workflows fail --post` cannot read current labels and has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case, while retaining state and board fallback. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
+When `issues labels --write` or `workflows fail --post` cannot read current labels, it prints `labels: null` with `add` / `remove`, whether or not `--label` was passed. The fallback makes one MCP read and writes the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`; with no snapshot it writes `add` alone. It makes no second read, and state and board fallback still apply. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
 
 <!-- prettier-ignore -->
 | Transition | Queue intent |
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index a57f3cabf..81ee37350 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -115,9 +115,8 @@ An unconfigured host keeps its wait mechanism.
 ## 🤖 Failure Path
 
 Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
-Steps 1–6 omit `NEXT_STEP`.
 
-Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -646,8 +645,6 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
-
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
diff --git a/.bkit/core/engine/tools/instructions.test.ts b/.bkit/core/engine/tools/instructions.test.ts
index d5dbed6ed..b63844856 100644
--- a/.bkit/core/engine/tools/instructions.test.ts
+++ b/.bkit/core/engine/tools/instructions.test.ts
@@ -151,6 +151,54 @@ it("workflow-labels-transition fallback applies the delta to one MCP read, else
   expect(text).toMatch(/no (?:further|second) read|no retry/i);
 });
 
+it("auto failure label fallback reads labels before applying the delta", () => {
+  const auto = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-auto.md"), "utf8");
+  const start = auto.indexOf("Add `bkit:failed`");
+  expect(start).toBeGreaterThan(-1);
+  const end = auto.indexOf("**STOP**, no further downstream steps", start);
+  expect(end).toBeGreaterThan(start);
+  const step = auto.slice(start, end);
+  expect(step).toMatch(/one read[^\n]*MCP|MCP[^\n]*one read/i);
+  expect(step).toMatch(/labels read[^\n]*plus[^\n]*add[^\n]*minus[^\n]*remove/i);
+  expect(step).not.toContain("labels: [{LABELS}]");
+  expect(step).not.toMatch(/null `labels`: apply `add`\/`remove`/);
+});
+
+it("Tracker Integration label fallback matches the workflow-labels-transition clause", () => {
+  const doc = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf8");
+  const start = doc.indexOf("## Tracker Integration");
+  expect(start).toBeGreaterThan(-1);
+  const section = doc.slice(start).split("\n## ")[0];
+  expect(section).not.toContain("Omit fallback label writes");
+  expect(section).not.toContain("has no supplied `--label` snapshot");
+  expect(section).toContain("labels: null");
+  expect(section).toMatch(/one (?:MCP )?read|MCP[^\n]*one read/i);
+  expect(section).toMatch(/labels read[^\n]*plus[^\n]*add[^\n]*minus[^\n]*remove/i);
+  expect(section).toMatch(
+    /Step 1[^\n]*`--label`[^\n]*snapshot[^\n]*plus[^\n]*add[^\n]*minus[^\n]*remove/i,
+  );
+});
+
+it("workflow-labels-transition fallback writes only the rule additions from an empty snapshot", () => {
+  const entry = parseClauses(STORE).find((item) => item.name === "workflow-labels-transition");
+  expect(entry).toBeDefined();
+  const text = entry!.texts.join("\n");
+  expect(text).toMatch(/(?:empty|null|no)[^\n]*`--label`[^\n]*snapshot/i);
+  expect(text).toMatch(/(?:only|alone)[^\n]*`add`|`add`[^\n]*(?:only|alone)/i);
+  expect(text).toContain("bkit:failed");
+});
+
+it("phase-start label write keeps the snapshot when labels is null", () => {
+  const build = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"), "utf8");
+  const from = build.indexOf("--phase=build --board=progress");
+  expect(from).toBeGreaterThan(-1);
+  const to = build.indexOf("\n9. ", from);
+  expect(to).toBeGreaterThan(from);
+  const line = build.slice(from, to);
+  expect(line).toContain("Hold `labels` as `LABELS`");
+  expect(line).toMatch(/keep[^\n]*`--label`|`--label`[^\n]*(?:keep|snapshot)/i);
+});
+
 const REPO_ROOT = path.resolve(__dirname, "../../../..");
 const STORE = fs.readFileSync(path.join(REPO_ROOT, ".bkit/instructions.md"), "utf-8");
 const CLAUSES = parseInstructions(STORE).clauses;
@@ -2202,3 +2250,25 @@ describe("forbidden-step routes in the code-writing prompts", () => {
     expect(tasks[0]).toContain("build-decision-");
   });
 });
+
+it("auto Linear failure fallback writes labels and state in separate calls", () => {
+  const auto = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/workflows/bkit-auto.md"), "utf8");
+  const start = auto.indexOf("Add `bkit:failed`");
+  expect(start).toBeGreaterThan(-1);
+  const end = auto.indexOf("**STOP**, no further downstream steps", start);
+  expect(end).toBeGreaterThan(start);
+  const step = auto.slice(start, end);
+  const linear = step.slice(
+    step.indexOf("<!-- bkit:tracker linear start -->"),
+    step.indexOf("<!-- bkit:tracker linear end -->"),
+  );
+  expect(linear).toContain("mcp__linear__save_issue_label");
+  const calls = [...linear.matchAll(/mcp__linear__save_issue\(\{.*?\}\)/g)].map((m) => m[0]);
+  expect(calls).toHaveLength(2);
+  const labelsCall = calls.findIndex((c) => c.includes("labels: [{LABELS_OUT}]"));
+  const stateCall = calls.findIndex((c) => c.includes('state: "{TRACKER_STATE}"'));
+  expect(labelsCall).toBeGreaterThan(-1);
+  expect(stateCall).toBeGreaterThan(labelsCall);
+  expect(calls[labelsCall]).not.toContain("state:");
+  expect(calls[stateCall]).not.toContain("labels:");
+});
diff --git a/.bkit/core/workflows/bkit-auto.md b/.bkit/core/workflows/bkit-auto.md
index 4cb745d58..654ebdce5 100644
--- a/.bkit/core/workflows/bkit-auto.md
+++ b/.bkit/core/workflows/bkit-auto.md
@@ -85,20 +85,20 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    ```
    <!-- bkit:tracker true end -->
 2. <!-- bkit:tracker true start -->
-   **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
+   **Skip if** `ISSUE_ID` empty. Add `bkit:failed`. `{LABELS_OUT}` = `labels`; null: one read via MCP, labels read plus `add` minus `remove`, else `add` alone:
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`.
    <!-- bkit:tracker true end -->
    <!-- bkit:tracker github start -->
-   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`.
+   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS_OUT}] })`.
    <!-- bkit:tracker github end -->
    <!-- bkit:tracker linear start -->
-   Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
+   Fallback (`tracker.done` false): create `add` labels with `mcp__linear__save_issue_label({ name })`, then `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS_OUT}] })`, then `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
    <!-- bkit:tracker linear end -->
    <!-- bkit:tracker jira start -->
-   Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
+   Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue` on `{ISSUE_ID}` in `{TRACKER_SITE}` sets `fields.labels` to `{LABELS_OUT}`; then move the status to `{TRACKER_STATE}` (**Tracker** status change).
    <!-- bkit:tracker jira end -->
 3. **STOP**, no further downstream steps.
 
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 0f0300427..a11516ce3 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -110,7 +110,7 @@ description: "Build Feature — Autonomous implementation"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
@@ -141,9 +141,8 @@ An unconfigured host keeps its wait mechanism.
 ## 🤖 Failure Path
 
 Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
-Steps 1–6 omit `NEXT_STEP`.
 
-Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -509,7 +508,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```bash
    "{BKIT}" issues labels --write --phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 9. <!-- bkit:tracker true start -->
@@ -732,8 +731,6 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
-
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 35cf5d255..7aa7a7c78 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -89,7 +89,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
@@ -313,7 +313,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```bash
    "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 9. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 147b91bd7..b0971f288 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -76,7 +76,7 @@ description: "Design Feature — Autonomous design phase"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
@@ -175,7 +175,7 @@ description: "Design Feature — Autonomous design phase"
    ```bash
    "{BKIT}" issues labels --write --phase=design --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 7. <!-- bkit:tracker true start -->
@@ -598,7 +598,7 @@ description: "Design Feature — Autonomous design phase"
    - **Else** → **Failure Path**.
 3. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
    ```
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index e491966d4..514b1ddc7 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -76,7 +76,7 @@ description: "Plan Feature — Autonomous plan generation"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
@@ -186,7 +186,7 @@ description: "Plan Feature — Autonomous plan generation"
    ```bash
    "{BKIT}" issues labels --write --phase=plan --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 8. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 6a89c9a08..6cabbcaeb 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -75,7 +75,7 @@ description: "Ship Feature — Autonomous merge and archive"
 <!-- bkit:tracker jira end -->
 <!-- bkit:tracker true start -->
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 <!-- bkit:tracker true end -->
@@ -225,7 +225,7 @@ description: "Ship Feature — Autonomous merge and archive"
    ```bash
    "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
 10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 3e7b72593..5e91f5282 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -92,3 +92,4 @@
 {"schema":3,"ts":1796782726896,"kind":"friction","key":"codex-review-local-plan-close","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Automatic approval review refused the plan workflow's local close for issue 885.","description":"Automatic review identified possible landing or final cleanup. The plan source records the close in Step 8.1 and runs branches land separately in Step 8.2. The writer preserved the local promoted plan and pending records. The manager requested explicit permission for the local close.","status":"OPEN"}
 {"schema":3,"ts":1796870416027,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":18,"lastConfirmed":1796870416027}
 {"schema":3,"ts":1796884414130,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":19,"lastConfirmed":1796884414130}
+{"schema":3,"ts":1796901872879,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":7,"lastConfirmed":1796901872879}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index c55300fbf..e993acf6e 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1233,7 +1233,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:546`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:545`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -5944,10 +5944,15 @@ Record the reply before anything else:
 - carriers: workflow all except `bkit-auto`
 
 ```text
-`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 ```
 
 ```retired
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone. No retry.
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (`bkit:failed`). No retry.
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (`bkit:failed`, `next:debug`). No retry.
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`; with no (empty or null) `--label` snapshot, write `add` alone (`bkit:failed`, plus `next:debug` where the rules name it). No retry.
+`labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 `labels: null`: via MCP one read, write the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 `labels: null`: via MCP make one read, write the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
 `labels: null`: via the tracker MCP make one read, write the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
@@ -5976,6 +5981,20 @@ Null `labels`: omit label writes; apply state and board.
 **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 ```
 
+### workflow-phase-start-labels-null
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+Null → keep `--label`.
+```
+
+```retired
+Null → keep the `--label` snapshot.
+Printed `labels: null` → keep the passed-in `--label` snapshot as `LABELS`.
+```
+
 ### workflow-labels-fallback-github
 
 - workflow: where-used
@@ -5988,7 +6007,7 @@ Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update",
 ### workflow-labels-fallback-linear
 
 - workflow: where-used
-- carriers: workflow all
+- carriers: workflow all except `bkit-auto`
 
 ```text
 Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per printed `add` entry → `mcp__linear__save_issue({ id: "{ISSUE_ID}", labels: [{LABELS}] })` → `mcp__linear__save_issue({ id: "{ISSUE_ID}", state: "{TRACKER_STATE}" })`.
@@ -5997,7 +6016,7 @@ Fallback (`tracker.done` = false): `mcp__linear__save_issue_label({ name })` per
 ### workflow-labels-fallback-jira
 
 - workflow: where-used
-- carriers: workflow all
+- carriers: workflow all except `bkit-auto`
 
 ```text
 Fallback (`tracker.done` = false): `mcp__jira__editJiraIssue({ cloudId: "{TRACKER_SITE}", issueIdOrKey: "{ISSUE_ID}", fields: { labels: [{LABELS}] } })` → move status to `{TRACKER_STATE}` (**Tracker** status change).
diff --git a/.bkit/version b/.bkit/version
index 5c78dc77a..e4150cbe0 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -11,12 +11,12 @@
     ".mcp.json": "65b29f1bb28dd6296d1dc8ea34aca4826d9ca072d7cef9d2971a7045280505d9",
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "24ea1ac3c56aad001e4d0561ed1aa9b3020ba28fe0bd13e78cb7401d3da6dcc3",
-    ".claude/commands/bkit-auto.md": "bebc0a6ef3c6e1e05ad76ac5c4e6b57e4f31e35a21f3cce62d478026945a8d54",
-    ".claude/commands/bkit-build.md": "636014fb05634a59354ead0514c25f7aa51c94bae598c92e935dd44e09c20325",
-    ".claude/commands/bkit-debug.md": "6e6c749044bbba5c4500342c9f7f745454ba1dbaa0cf4567d508aa1777c2d143",
-    ".claude/commands/bkit-design.md": "0f1c147f35fac05ed447c427dc9d7b4c928a89015afbf3b3af7df027b62f0779",
-    ".claude/commands/bkit-plan.md": "941cce07a4864f32439ab717da0852f6fc735ab5282d16226aaf86f9967e9d58",
-    ".claude/commands/bkit-ship.md": "fae4c16d943b676ea1781999a79c1353ada159e22ebc50a8d643c0ec744b16f0",
+    ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
+    ".claude/commands/bkit-build.md": "def4e005ce5feac7e03ef19ffd1fc3055afe7c29ad8f217247642b64405d5c97",
+    ".claude/commands/bkit-debug.md": "8a25c5ec660fdf962045395ae64fd49314b2b325da6abc78ab73401d9d328b44",
+    ".claude/commands/bkit-design.md": "3984ac1e6787e38c89b69f60b96d3bbb35ce2e40d5f7967b16a9c4c4f7532601",
+    ".claude/commands/bkit-plan.md": "1ce1112c2a6bb2ab3dc5862385e96aff787273fbebbec01e1bde98cef9334df8",
+    ".claude/commands/bkit-ship.md": "c3851eba52b6bf3dae792a9e8de021cb543a0a64926016e8dae1373a43f924d6",
     ".claude/agents/bkit-build-challenge-1.md": "db35931f0d332cb8e689323c9a64aea379b5cbd817ee0212bdac97f96b1a1b34",
     ".claude/agents/bkit-build-challenge-2.md": "0fa9e691f6be4428bc72c6e37ec2ca2918b2cb2071da39e09be89b6a612de2e9",
     ".claude/agents/bkit-build-install-skills.md": "0bcdaca32c88e4ec2c86b7e7a1060909ad1d7ba63b19dbf8d4b60abf4f95f30a",
@@ -43,12 +43,12 @@
     ".claude/agents/bkit-ship-update-docs.md": "2ba90415509aea0675e32d1f8edfcb32a145e2a7a70e57e80aa45087ee4e005a",
     ".claude/agents/bkit-utility-compress-markdown.md": "815bef2be9ba4e7ba43ee4c6c70ccc4b65e13f9a323f55105aec0a995dc3ac2e",
     ".claude/agents/bkit-utility-update-documentation.md": "61d31b23b52542e52ee769e39d05b313e5658f942437471ed091d06c30fda57f",
-    ".cursor/commands/bkit-auto.md": "fc82373b270e49442eae0da5b3b908d83bc514e002c8608dba1e32f70e03f69f",
-    ".cursor/commands/bkit-build.md": "4473eb6f7e858e1b684517973893770996d988cabfda7600349ac579d88e3d03",
-    ".cursor/commands/bkit-debug.md": "9ce0b5659eea1b62188d5a8d61d0ab1c055c10ecfb2360847578d95f935daad0",
-    ".cursor/commands/bkit-design.md": "317b65190b85c738224797f610a90101a0150b95c7de83a0b2f82106ac37d258",
-    ".cursor/commands/bkit-plan.md": "ce111d76407d3a830b1a78fdfdd3139824e54021212f141fbddc6ccf22238855",
-    ".cursor/commands/bkit-ship.md": "83b5ca7db8e6c45a905fc36f1bdb72cda263670522f22adff2e58755981eb279",
+    ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
+    ".cursor/commands/bkit-build.md": "4fb0f9c0fe65b86ca2f1d682e631e12fee3786ea42d295f67731af10ca872c11",
+    ".cursor/commands/bkit-debug.md": "dd28d0fedcd48aa3c6db5d699f18c2db1a0f0a3a71770d736a544741719933ca",
+    ".cursor/commands/bkit-design.md": "3a2b60665cb6df261cfc2840421114f720eb4a7d65c5024910da3cb39af506bd",
+    ".cursor/commands/bkit-plan.md": "d67692b5f554861ce9efe717a026d3fdc191db3cbe58c8cccb955da2c27ff378",
+    ".cursor/commands/bkit-ship.md": "bf6041c83e730df74fc5743aed9dd47ef5c93911eb20565e71dbd9d46509baed",
     ".cursor/agents/bkit-build-challenge-1.md": "30e47ab6fa637bcb66fe7b5815df4b2bef29541b39b6eae9fe883e5fcd2c0369",
     ".cursor/agents/bkit-build-challenge-2.md": "4b64590a5bbd385abbc2c8a6d22b4ef2459dd0ae333bdb0cdccb244cbbf8ae8e",
     ".cursor/agents/bkit-build-install-skills.md": "46e7baaa75b53f22a3332a025657f62494234db13c577b147ba031533be8072d",
@@ -101,12 +101,12 @@
     ".opencode/agents/bkit-ship-update-docs.md": "dfec681eff1ee5690bbc8aa5968b93d1f079dd4286bd7af93c8f48da6fa638a4",
     ".opencode/agents/bkit-utility-compress-markdown.md": "57881b82b0b28b8ffcbd4c004d315ca67711f75bd78c02cb427f9e869779101e",
     ".opencode/agents/bkit-utility-update-documentation.md": "383445623dc675e75fca7a899fa4f76c328217d73041a94867c8a720fd39d5ab",
-    ".opencode/commands/bkit-auto.md": "47f7d658027a7aee60a86c867e561f3b0cc005470e76bd9d10fcd1b330ef2c12",
-    ".opencode/commands/bkit-build.md": "8d6355ef4565439cc03840c0c02b49a5340af5ad8c7e3a417db90b984b828849",
-    ".opencode/commands/bkit-debug.md": "d03539012bd7989960c0950e0c0a654c31e2a2d20de5701d8fd5266c1989fe1b",
-    ".opencode/commands/bkit-design.md": "4752e5b29d10aa6a20b00d60df229d68b5652251f6cac2a805a865f8d9ca73b9",
-    ".opencode/commands/bkit-plan.md": "30f0e751400f537daf0ebc4c9617a34a9ffed209ec093ef02962a10355eb306f",
-    ".opencode/commands/bkit-ship.md": "e5921b34c52143ed030c8e941c2a30879c4efc6230bdc744edb96a0f0a61196a",
+    ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
+    ".opencode/commands/bkit-build.md": "8900aadb1606a415b0fc7bd5d145570730a4f6802d55d23f41d3f73986c5e299",
+    ".opencode/commands/bkit-debug.md": "c62fbe75b36b655eea2e44cffbd1c885c9d9f544ea27541a286090915985935c",
+    ".opencode/commands/bkit-design.md": "ceb3a91fd07df0a62bfac9cd505fbb231f909ac9341e4e0bdfc444b279fef360",
+    ".opencode/commands/bkit-plan.md": "d28548927a3f3b8ac3854d34b8038b621a6f81152d79a335daffc8f21ad01a75",
+    ".opencode/commands/bkit-ship.md": "d0f3df814a60fd71d25a6a0a27ac17dad142a63109cdc93e2d3443aeeebc6bd4",
     ".claude/agents/bkit-design-spike.md": "896cf09edb0e966a0996bff7b5d009a76fd74003aa81a1416e9a0077506d72ff",
     ".cursor/agents/bkit-design-spike.md": "d51f0d4b1588e225bb5081b027cb7b7b98ce7da07d34f8ad93d5bb91eafceabf",
     ".opencode/agents/bkit-design-spike.md": "c32b99811a6cb273458d20763f66b35a6dbe2fb5c6415c18c35c2b41836ecad7",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "509f2fceb2b37a58a169aba788f2304f635f6b81cb30ff1d1e5044a762631339",
     ".bkit/prompts.md": "e2e4b3d3ac9253d461d484a9edaef72a13de1424a0d4434834683ce0dab37d2e",
     ".bkit/trackers.md": "f33aa4d855d3da042c401ed0c4dc014c249e53b93de46a09e80a33280332f89a",
-    ".bkit/workflows.md": "86a149d1fee2ea588da71c9f11e28ecd08ef43af85f55627059e7503166b67a1",
+    ".bkit/workflows.md": "c64d2d01e96b2f9c3260db05e214ef34bcec834433a41cc01a4167f653faebd1",
     ".bkit/README.md": "d732f3260d56de07e9feb8c485003725a763c561c760d89dc02e10b684fc950b",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "e07add463d6b376a8bf10d293dee8fb5a06b09f9c1436173348f38f543fdb427",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 5284094d0..d1f70b5de 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1450,7 +1450,7 @@ Phase labels carry the `bkit:` namespace, so they cannot clash with consumer lab
 
 Close keeps the phase label and sets the review status. Independent `next:*` labels identify issues waiting for another workflow, including completed phases. Bare `/bkit-auto` keeps `bkit:*` precedence over `next:*`; queue labels are tracker and board filters.
 
-When `issues labels --write` or `workflows fail --post` cannot read current labels and has no supplied `--label` snapshot, it prints `labels: null`. Omit fallback label writes in that case, while retaining state and board fallback. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
+When `issues labels --write` or `workflows fail --post` cannot read current labels, it prints `labels: null` with `add` / `remove`, whether or not `--label` was passed. The fallback makes one MCP read and writes the labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`; with no snapshot it writes `add` alone. It makes no second read, and state and board fallback still apply. A successful read or supplied current labels supports the replacement payload, including an empty array for explicit clearing. A failed write after a successful read retains that read's complete replacement.
 
 <!-- prettier-ignore -->
 | Transition | Queue intent |
diff --git a/.claude/commands/bkit-auto.md b/.claude/commands/bkit-auto.md
index 58aa68c3c..630589704 100644
--- a/.claude/commands/bkit-auto.md
+++ b/.claude/commands/bkit-auto.md
@@ -67,12 +67,12 @@ description: "Auto — Phase-routed dispatch of any bkit phase"
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed`. `{LABELS_OUT}` = `labels`; null: one read via MCP, labels read plus `add` minus `remove`, else `add` alone:
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`.
-   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`.
+   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS_OUT}] })`.
 3. **STOP**, no further downstream steps.
 
 ---
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 42044fb07..aecca67e3 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -94,7 +94,7 @@ description: "Build Feature — Autonomous implementation"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -124,9 +124,8 @@ An unconfigured host keeps its wait mechanism.
 ## 🤖 Failure Path
 
 Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
-Steps 1–6 omit `NEXT_STEP`.
 
-Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -474,7 +473,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```bash
    "{BKIT}" issues labels --write --phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -690,8 +689,6 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
-
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 892c78a0e..603df3888 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -73,7 +73,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -277,7 +277,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```bash
    "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index f9f69af64..bb37ad72c 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -60,7 +60,7 @@ description: "Design Feature — Autonomous design phase"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -139,7 +139,7 @@ description: "Design Feature — Autonomous design phase"
    ```bash
    "{BKIT}" issues labels --write --phase=design --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 7. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -533,7 +533,7 @@ description: "Design Feature — Autonomous design phase"
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
    ```
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 37c77fb2b..a98ebd04c 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -60,7 +60,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -148,7 +148,7 @@ description: "Plan Feature — Autonomous plan generation"
    ```bash
    "{BKIT}" issues labels --write --phase=plan --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 8. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 49bfcff50..4385bef26 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -59,7 +59,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -187,7 +187,7 @@ description: "Ship Feature — Autonomous merge and archive"
    ```bash
    "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
     ```bash
diff --git a/.cursor/commands/bkit-auto.md b/.cursor/commands/bkit-auto.md
index 5d455b70a..9b2ace840 100644
--- a/.cursor/commands/bkit-auto.md
+++ b/.cursor/commands/bkit-auto.md
@@ -66,12 +66,12 @@ Auto — Phase-routed dispatch of any bkit phase
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed`. `{LABELS_OUT}` = `labels`; null: one read via MCP, labels read plus `add` minus `remove`, else `add` alone:
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`.
-   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`.
+   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS_OUT}] })`.
 3. **STOP**, no further downstream steps.
 
 ---
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index ea6a06e82..0c11ac372 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -93,7 +93,7 @@ Build Feature — Autonomous implementation
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -123,9 +123,8 @@ An unconfigured host keeps its wait mechanism.
 ## 🤖 Failure Path
 
 Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
-Steps 1–6 omit `NEXT_STEP`.
 
-Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -473,7 +472,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```bash
    "{BKIT}" issues labels --write --phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -689,8 +688,6 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
-
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 20cd486fa..6607054fe 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -72,7 +72,7 @@ Debug Feature — Autonomous diagnosis and remediation
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -276,7 +276,7 @@ Debug Feature — Autonomous diagnosis and remediation
    ```bash
    "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 804714ed1..27406b53c 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -59,7 +59,7 @@ Design Feature — Autonomous design phase
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -138,7 +138,7 @@ Design Feature — Autonomous design phase
    ```bash
    "{BKIT}" issues labels --write --phase=design --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 7. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -532,7 +532,7 @@ Design Feature — Autonomous design phase
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
    ```
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 5074dd75b..5b416c29d 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -59,7 +59,7 @@ Plan Feature — Autonomous plan generation
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -147,7 +147,7 @@ Plan Feature — Autonomous plan generation
    ```bash
    "{BKIT}" issues labels --write --phase=plan --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 8. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 7718302db..fd948d65b 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -58,7 +58,7 @@ Ship Feature — Autonomous merge and archive
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -186,7 +186,7 @@ Ship Feature — Autonomous merge and archive
    ```bash
    "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
     ```bash
diff --git a/.opencode/commands/bkit-auto.md b/.opencode/commands/bkit-auto.md
index 05395e40c..4377bde58 100644
--- a/.opencode/commands/bkit-auto.md
+++ b/.opencode/commands/bkit-auto.md
@@ -70,12 +70,12 @@ $ARGUMENTS
    ```bash
    "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --kind=failure --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file=".worktrees/bkit-error-auto.md" --stderr-file="{STDERR_FILE}" --session-dir="{SESSION_DIR}"
    ```
-2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed` (null `labels`: apply `add`/`remove`):
+2. **Skip if** `ISSUE_ID` empty. Add `bkit:failed`. `{LABELS_OUT}` = `labels`; null: one read via MCP, labels read plus `add` minus `remove`, else `add` alone:
    ```bash
    "{BKIT}" issues labels --write --failed=on --issue={ISSUE_ID}
    ```
    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`.
-   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS}] })`.
+   Fallback (`tracker.done` = false): `mcp__github__issue_write({ method: "update", owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, labels: [{LABELS_OUT}] })`.
 3. **STOP**, no further downstream steps.
 
 ---
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 62b7f444d..d5c506f5b 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -97,7 +97,7 @@ $ARGUMENTS
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -127,9 +127,8 @@ An unconfigured host keeps its wait mechanism.
 ## 🤖 Failure Path
 
 Steps 7–14 code, test, gate, challenge, verify or CI failures hold `/bkit-debug {FID}` as `NEXT_STEP`.
-Steps 1–6 omit `NEXT_STEP`.
 
-Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`, regardless of the step number.
+Blocker, missing-plan, lock, auth and argument failures omit `NEXT_STEP`.
 Drop `--next-step` when `NEXT_STEP` is not held.
 
 1. Write the error text with the file tool to `{LOG_DIR}/{workflow}-error.md`. `{STDERR_FILE}` = `{LOG_DIR}/{workflow}-stderr.md`, the last 20 lines of stderr — drop `--error-file` and `--stderr-file` while `{LOG_DIR}` is not held, `--stderr-file` also when no shell command failed; drop `--token` when `{LOCK_TOKEN}` is empty; `--max-exceeded` only when a `counters route` exit 1 (a `MAX_*` limit) sent the run here; `{LABEL_FLAGS}` = one `--label=<name>` per current `LABELS` entry. Record the failure, abort any rebase, release the lock, delete the session folder (drop `--session-dir` while `{SESSION_DIR}` is not held):
@@ -477,7 +476,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    ```bash
    "{BKIT}" issues labels --write --phase=build --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -693,8 +692,6 @@ Run Steps 7-9 for each open group: brief, red tests, code, verification, then fi
 
 Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 
-Use the failed step's actual outcome to choose this target. A code, test, gate, challenge, verify or CI failure after implementation needs debugging. A refusal about prerequisites needs that prerequisite resolved first. Keep the recorded error, failure labels, lock release and existing comment delivery behavior unchanged.
-
 1. Brief the first group with an open task. An open task is one neither ticked `[x]` nor logged `DONE` in a `build-plan-tasks-*-log.md`.
    Once per run, first: **If** the session prompt (`{SESSION_DIR}/prompt.md`) carries run instructions beyond naming the issue, such as a redo, a resume or a constraint → write them word for word to `{SESSION_DIR}/brief-note.md`.
    Run the block below, and drop `--note-file` when `{SESSION_DIR}/brief-note.md` does not exist:
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 7df8d8ba9..30a6552a0 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -76,7 +76,7 @@ $ARGUMENTS
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -280,7 +280,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" issues labels --write --phase=debug --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 9. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 5bd94ae5f..acb6c3054 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -63,7 +63,7 @@ $ARGUMENTS
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -142,7 +142,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" issues labels --write --phase=design --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 7. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
@@ -536,7 +536,7 @@ $ARGUMENTS
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3. **Skip if** `ISSUE_ID` empty:
-   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, or none for 2+ entries; split designs queue child plans. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
+   Hold `NEXT` = plan for 0–1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = one `--label=<name>` per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
    ```
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 56a093c33..68ef8a24a 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -63,7 +63,7 @@ $ARGUMENTS
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -151,7 +151,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" issues labels --write --phase=plan --board=progress --issue={ISSUE_ID} --owner-repo={OWNER_REPO} {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 8. **Skip if** `ISSUE_ID` empty. Comment:
    ```bash
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index ae0398f9e..8018e407a 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -62,7 +62,7 @@ $ARGUMENTS
 - **Comments:** The engine may append routine reports to its own eligible progress comment; explicit session/run ownership keeps invocations separate. Attention and terminal reports use new comments. Comment preparation, delivery, MCP fallback and friction failures are nonfatal: attempt best-effort friction and continue substantive work. **If** `tracker.done` = false and `commentFile` is available → attempt one new comment from that file byte-for-byte via `mcp__github__add_issue_comment({ owner: "{OWNER}", repo: "{REPO}", issue_number: {ISSUE_ID}, body: "{BODY}" })`; NEVER edit prior tracker content or rebuild the fallback body. A missing file or exhausted fallback is an attempted report, not a workflow blocker. Every comment gate requires an attempt or an applicable skip. **If** `SESSION_DIR` is not held → re-run the workflow's Step 1 `repo info` call and hold `sessionDir` as `SESSION_DIR` before the call; keep `--session-dir` on the call, because `bkit issues comment` refuses a call with no workflow-run proof.
 
 
-- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove`. No retry.
+- **Labels fallback:** `labels: null`: via MCP one read, write labels read plus `add` minus `remove`, else Step 1 `--label` snapshot plus `add` minus `remove`, else `add` alone (e.g. `bkit:failed`). No retry.
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
@@ -190,7 +190,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" issues labels --write --phase=ship --board=progress --issue="{ISSUE_ID}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS}
    ```
-   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`.
+   Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, and hold `boardSkipped`. Null → keep `--label`.
    **If** `tracker.done` = false **or** `boardWrite.done` = false → apply the printed `labels` / `trackerState` / `board` via the tracker MCP (**Labels** fallback).
 10. Create the outbox (`{OUTBOX}` = `{OUTBOX_ROOT}/{FID}`) and run the repo preflight:
     ```bash
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index 7f97ea264..d8d53e10f 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -197,3 +197,4 @@
 {"schema":3,"ts":1796207152747,"firstTs":1796207152747,"updates":1,"kind":"knowledge","key":"changed-generated-shell-permission-rows-linger-as-consumer-rows","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"gemini-4-carbon"},"references":[".bkit/core/engine/install/write.ts",".bkit/core/engine/install/modules/opencode.ts",".bkit/core/engine/install/shell-permissions.ts"],"summary":"Changing a hook rule table leaves the old generated Bash(...) and permission.bash rows in an existing .claude/settings.json and .opencode/opencode.json","description":"After SHELL_DENY_TABLE rootGlobs moved from `~*` / `$HOME*` / `${HOME}*` back to delimited globs, `bkit upgrade` added the new rows but kept the six un-delimited rows in bkit's own .claude/settings.json and .opencode/opencode.json, so the over-deny the change fixed stayed in force.","rootCause":"Install merges with the existing file as base: a row the rendered template no longer carries is indistinguishable from a consumer-added row, and only exact values registered in RETIRED_SETTINGS_ENTRIES / RETIRED_OPENCODE_BASH_ENTRIES are pruned.","remediation":"When a released generator output changes, register each dropped row as retired (with a docs/migrations.md row). For rows only an unreleased branch generated, remove them from the dogfood mirrors in the same change and confirm with `bkit check` (0 writes).","status":"ACTIVE"}
 {"schema":3,"ts":1796601328005,"firstTs":1796601328005,"updates":1,"kind":"knowledge","key":"live-host-deny-checks-need-hook-free-config-and-stdin-prompt","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-opus-5-5"},"references":[".bkit/core/.bkit/providers.md"],"summary":"A live host-deny check proves nothing unless the scratch repo loads no hook, and `claude -p --allowedTools \"Bash\" \"<prompt>\"` swallows the prompt","description":"Checking that Claude Code or OpenCode refuses a hard-deny command on its own needs a scratch repo outside the bkit checkout whose rendered config carries no hook. A copied `.claude/settings.json` still holds the `hooks` key and `.opencode/opencode.json` still holds the `plugin` list, and user-level Claude settings can add hooks. Separately, `--allowedTools` takes a variadic list, so a prompt passed after it is read as a tool name and the run exits with 'Input must be provided either through stdin or as a prompt argument'.","rootCause":"Rendered host config bundles hooks or plugins with the deny rows, and the Claude CLI parses `--allowedTools <tools...>` greedily.","remediation":"In the scratch copy run `jq 'del(.hooks)'` on .claude/settings.json and `jq 'del(.plugin)'` on .opencode/opencode.json, run Claude with `--setting-sources project`, and pipe the prompt on stdin (`echo \"<prompt>\" | claude -p ... --allowedTools \"Bash\" --output-format stream-json --verbose`). Create the bare origin with `git clone --bare` instead of a push, because the bkit guard refuses a push to a default branch even to a local folder.","status":"ACTIVE"}
 {"schema":3,"ts":1796862711986,"firstTs":1796862711986,"updates":1,"kind":"knowledge","key":"tracker-fallback-replacement-needs-authoritative-labels","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"gpt-6.1-sol"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/workflows.ts"],"summary":"A replace-all tracker fallback needs authoritative current labels, including when its native write failed.","description":"A failed provider read must not turn an empty default into a full replacement. A successful read followed by a failed write must expose that fresh set to fallback, rather than an earlier supplied/default set. Preserve state and board fallback independently.","rootCause":"The native writer and printed fallback payload used different sources of label truth.","remediation":"Use null for unavailable labels and omit fallback label writes. Retain a replacement computed from a successful read when its subsequent write fails. Keep an empty array distinct from unknown labels.","status":"ACTIVE"}
+{"schema":3,"ts":1796887684470,"firstTs":1796862711986,"updates":2,"kind":"knowledge","key":"tracker-fallback-replacement-needs-authoritative-labels","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-5"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/.bkit/workflows.md"],"summary":"A replace-all tracker fallback needs authoritative current labels, including when its native write failed.","description":"A failed provider read must not turn an empty default into a full replacement. A successful read followed by a failed write must expose that fresh set to fallback, rather than an earlier supplied/default set. Preserve state and board fallback independently.","rootCause":"The native writer and printed fallback payload used different sources of label truth.","remediation":"Print labels: null whenever the engine read fails, with add/remove. The fallback makes one MCP read and writes labels read plus add minus remove, else the Step 1 --label snapshot plus add minus remove, else add alone (owner decision 1135-unknown-labels-write-rule-adds-only). Do not omit label writes. Keep an empty array distinct from unknown labels."}
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 7e8dc7a31..ad8a377ea 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   },
   "workflows": {
-    "ceiling": 56674,
+    "ceiling": 56663,
     "reason": "1151 Task 6-7: Fix now on a forbids-it item adds the named line; wording in six fix prompts and bkit-build.md"
   }
 }
