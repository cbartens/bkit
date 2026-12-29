diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 5fde6bf0f..3e6e7bd84 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -131,10 +131,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index c6bb4a0e1..5aff075e3 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -98,10 +98,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 939d1846b..6bdb0d029 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -81,10 +81,10 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 904035539..67b9fe63f 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -81,10 +81,10 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 30db3e588..4ff43e7c1 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -86,10 +86,11 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   **If** exit 3 → **STOP** and report the missing episode.
+   **If** exit 17 → **STOP**, report the missing escalate setting.
    **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 931519f4c..d704ebc3e 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -132,10 +132,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index 363c44c8d..5f30fcfac 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -99,10 +99,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index d6c6e71d0..bac9eb2b2 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -82,10 +82,10 @@ description: "Design Feature — Autonomous design phase (Codex)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 460404604..9044c8a78 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -82,10 +82,10 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index a76b96885..b4d89f737 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -87,10 +87,11 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   **If** exit 3 → **STOP** and report the missing episode.
+   **If** exit 17 → **STOP**, report the missing escalate setting.
    **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 9d76b7102..5bfe3cb2a 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -854,6 +854,37 @@ describe("Failure Path", () => {
     expect(lockFailedAt).toBeGreaterThan(exit17At);
   });
 
+  it("Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3", () => {
+    for (const name of PHASES) {
+      const failure = section(workflow(name), /Failure Path/);
+      const replyLine = failure
+        .split("\n")
+        .find((line) => line.includes("After the owner replies"));
+      expect(replyLine, `${name}: missing After the owner replies line`).toBeDefined();
+      expect(replyLine, `${name}: missing grantCommand`).toContain("grantCommand");
+      expect(
+        replyLine,
+        `${name}: After the owner replies must STOP after grantCommand on allow`,
+      ).toContain("**STOP**");
+      expect(
+        replyLine,
+        `${name}: After the owner replies must hand back to the manager after grantCommand on allow`,
+      ).toMatch(/\bmanager\b/i);
+    }
+
+    const workflowsCmd = COMMANDS.find((c) => c.noun === "workflows");
+    const failExitCodes = workflowsCmd?.verbs.fail?.exitCodes;
+    expect(failExitCodes?.[3], "workflows fail must declare EXIT_NO_STATUS (3)").toBeTruthy();
+
+    const shipFailure = section(workflow("ship"), /Failure Path/);
+    const exit3At = shipFailure.search(/\bexit 3\b/);
+    const lockFailedAt = shipFailure.indexOf("Lock removal failed");
+    expect(exit3At, "ship Failure Path must stop on exit 3").toBeGreaterThanOrEqual(0);
+    expect(lockFailedAt).toBeGreaterThan(exit3At);
+    const exit3Line = shipFailure.split("\n").find((line) => /\bexit 3\b/.test(line));
+    expect(exit3Line, "ship exit 3 route must STOP").toContain("**STOP**");
+  });
+
   it.each(["design", "plan", "build", "debug"])(
     "%s always keeps its record through one `workflows handover --push` in the run's worktree",
     (name) => {
diff --git a/.bkit/core/engine/commands/analysis.test.ts b/.bkit/core/engine/commands/analysis.test.ts
index c8e235318..ad237be6e 100644
--- a/.bkit/core/engine/commands/analysis.test.ts
+++ b/.bkit/core/engine/commands/analysis.test.ts
@@ -1412,4 +1412,58 @@ describe("computeUnstickStats", () => {
     const report = runAnalysis([statsPath]);
     expect(report.runs.workflow.unsticks).toEqual(stats);
   });
+
+  it("computeUnstickStats skips malformed unsticks blocks without crashing runAnalysis", () => {
+    const statsPath = path.join(tmpDir, "malformed-unsticks-run-analysis.jsonl");
+    const validRow = {
+      ...outcomeRow(1_700_000_070_000, 90, 2),
+      unsticks: {
+        episodes: 1,
+        rows: 1,
+        list: [
+          {
+            episode: "ep-valid",
+            commits: 1,
+            effortBefore: "medium",
+            effortAfter: "high",
+            modelBefore: "claude-opus-4-7",
+            modelAfter: "claude-opus-4-7",
+          },
+          { effortBefore: "medium", effortAfter: 42, modelBefore: "m", modelAfter: "m" },
+        ],
+      },
+    };
+    fs.writeFileSync(
+      statsPath,
+      [
+        { ...outcomeRow(1_700_000_071_000, 50, 1), unsticks: null },
+        {
+          ...outcomeRow(1_700_000_072_000, 50, 1),
+          unsticks: { episodes: 1, rows: 1, list: "not-an-array" },
+        },
+        { ...outcomeRow(1_700_000_073_000, 50, 1), unsticks: { episodes: 0, rows: 0, list: [] } },
+        validRow,
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+      "utf-8",
+    );
+
+    expect(() => runAnalysis([statsPath])).not.toThrow();
+    const report = runAnalysis([statsPath]);
+    expect(report.runs.workflow.unsticks).toEqual({
+      runs: 1,
+      episodes: 1,
+      rows: 1,
+      transitions: [
+        {
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          episodes: 1,
+        },
+      ],
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/lib.test.ts b/.bkit/core/engine/commands/lib.test.ts
index 47e2a9ef0..a93c9d81d 100644
--- a/.bkit/core/engine/commands/lib.test.ts
+++ b/.bkit/core/engine/commands/lib.test.ts
@@ -16,7 +16,9 @@ import {
   classifyLockOutcome,
   commandHelp,
   ghUnavailable,
+  isManagedRun,
   lockStatusFile,
+  outboxRoot,
   parseFlags,
   readAncestry,
   readLockStatus,
@@ -1371,3 +1373,71 @@ describe("readAncestry", () => {
     expect(withPs(["garbage"], () => readAncestry())).toEqual([]);
   });
 });
+
+describe("isManagedRun", () => {
+  const dirs: string[] = [];
+  const chmodRestore: string[] = [];
+  afterEach(() => {
+    for (const p of chmodRestore.splice(0)) {
+      try {
+        fs.chmodSync(p, 0o755);
+      } catch {
+        // ignore if already removed
+      }
+    }
+    for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
+  });
+
+  const makeGitRepo = () => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-managed-")));
+    dirs.push(root);
+    spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: root });
+    return root;
+  };
+
+  it("isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs", () => {
+    const root = makeGitRepo();
+    const outbox = outboxRoot(root);
+    expect(outbox).not.toBeNull();
+    const manageDir = path.join(outbox!, "manage");
+
+    // Absent manage dir returns false.
+    expect(isManagedRun(root)).toBe(false);
+
+    // Non-directory child under manage/ is ignored (ENOTDIR -> false).
+    fs.mkdirSync(manageDir, { recursive: true });
+    fs.writeFileSync(path.join(manageDir, "not-a-dir"), "x");
+    expect(isManagedRun(root)).toBe(false);
+
+    // Symlinked manage run directory containing an active marker returns true.
+    const externalRun = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-lib-managed-ext-")),
+    );
+    dirs.push(externalRun);
+    fs.writeFileSync(path.join(externalRun, "active"), "1\n");
+    const linkPath = path.join(manageDir, "symlink-run");
+    fs.symlinkSync(externalRun, linkPath);
+    expect(isManagedRun(root)).toBe(true);
+    fs.unlinkSync(linkPath);
+    expect(isManagedRun(root)).toBe(false);
+
+    // Unreadable manage run directory fails closed (true) without throwing EACCES.
+    const unreadable = path.join(manageDir, "unreadable-run");
+    fs.mkdirSync(unreadable, { recursive: true });
+    fs.chmodSync(unreadable, 0o000);
+    chmodRestore.push(unreadable);
+    expect(() => isManagedRun(root)).not.toThrow();
+    expect(isManagedRun(root)).toBe(true);
+    fs.chmodSync(unreadable, 0o755);
+    fs.rmSync(unreadable, { recursive: true, force: true });
+    expect(isManagedRun(root)).toBe(false);
+
+    // Symlink loop under manage/ fails closed (true) without throwing ELOOP.
+    const loopA = path.join(manageDir, "loop-a");
+    const loopB = path.join(manageDir, "loop-b");
+    fs.symlinkSync(loopB, loopA);
+    fs.symlinkSync(loopA, loopB);
+    expect(() => isManagedRun(root)).not.toThrow();
+    expect(isManagedRun(root)).toBe(true);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index c77ad6992..87a2536ce 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -2323,4 +2323,77 @@ describe("bkit counters escalate and escalate grant", () => {
     expect(formatted).not.toContain("\nB) Forged");
     expect(formatted.split("\n")[1]).toContain("``");
   });
+
+  it("counters escalate quotes status file paths containing spaces and metacharacters in grantCommand", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    const base = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-counters-space-"));
+    dirs.push(base);
+    const trickyDir = path.join(base, "my repo", "meta$x;y'z(1)");
+    fs.mkdirSync(trickyDir, { recursive: true });
+    const trickyFile = path.join(trickyDir, "status.jsonl");
+    fs.writeFileSync(
+      trickyFile,
+      [
+        started("build", "2026-12-08T10:00:00Z"),
+        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const r = await escalate(trickyFile, "build", cwd);
+    expect(r.code).toBe(1);
+    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });
+
+    const grantCommand = String(r.json.grantCommand);
+    const expectedQuoted = `'${trickyFile.replace(/'/g, "'\\''")}'`;
+    expect(grantCommand).toContain(`--file=${expectedQuoted}`);
+    expect(grantCommand).not.toContain(`--file=${trickyFile} `);
+
+    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
+    expect(argv).toContain(`--file=${trickyFile}`);
+  });
+
+  it("counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout", async () => {
+    const cwd = fs.realpathSync(
+      pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } }),
+    );
+    const relStatus = "docs/plans/202612/logs/1188-test/status.jsonl";
+    const inCheckoutFile = path.join(cwd, ...relStatus.split("/"));
+    fs.mkdirSync(path.dirname(inCheckoutFile), { recursive: true });
+    fs.writeFileSync(
+      inCheckoutFile,
+      [
+        started("build", "2026-12-08T10:00:00Z"),
+        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const inside = await escalate(inCheckoutFile, "build", cwd);
+    expect(inside.code).toBe(1);
+    expect(inside.json).toMatchObject({ allowed: false, route: "ask-owner" });
+    const insideGrant = String(inside.json.grantCommand);
+    const insideQuestion = String(inside.json.question);
+    expect(insideGrant).toContain(`--file='${relStatus}'`);
+    expect(insideGrant).not.toContain(cwd);
+    expect(insideQuestion).toContain(relStatus);
+    expect(insideQuestion).not.toContain(cwd);
+
+    // Status file outside the checkout falls back to the provided path (still single-quoted).
+    const outsideFile = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+    ]);
+    const outside = await escalate(outsideFile, "build", cwd);
+    expect(outside.code).toBe(1);
+    expect(String(outside.json.grantCommand)).toContain(
+      `--file='${outsideFile.replace(/'/g, "'\\''")}'`,
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index ace4390a5..027b739b0 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -263,6 +263,23 @@ function inlineCodeSpan(value: string): string {
   return `${fence}${pad}${sanitized}${pad}${fence}`;
 }
 
+/** Format `--file` for `grantCommand` as checkout-relative POSIX when inside the checkout, else `file`. */
+function grantCommandFilePath(file: string, cwd: string): string {
+  const root = checkoutRoot(cwd);
+  const canonical = (p: string): string => {
+    try {
+      return fs.realpathSync(p);
+    } catch {
+      return path.resolve(p);
+    }
+  };
+  const rel = path.relative(canonical(root), canonical(path.resolve(cwd, file)));
+  if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
+    return rel.split(path.sep).join("/");
+  }
+  return file;
+}
+
 /** Format the owner question when the manager unstick cap is reached and `ask` is true. */
 export function formatEscalateOwnerQuestion(o: {
   workflow: EscalateWorkflow;
@@ -354,7 +371,8 @@ export function checkEscalateCap(o: {
       ? "ask-owner"
       : "fail";
   if (route === "ask-owner") {
-    const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(o.file)} --workflow=${o.workflow} --point=${point} --value=${used}`;
+    const fileArg = grantCommandFilePath(o.file, o.cwd);
+    const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(fileArg)} --workflow=${o.workflow} --point=${point} --value=${used}`;
     return {
       allowed,
       route,
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index ea64656dd..1786f65df 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -3043,6 +3043,8 @@ export const workflowsCommand: CommandSpec = {
       },
       textOmit: ["row"],
       exitCodes: {
+        [EXIT_NO_STATUS]:
+          "managed run: status.jsonl is invalid or a manager directed-fix row lacks a non-empty episode; nothing written",
         [EXIT_NEXT_STEP_REFUSED]:
           "a refused --next-step (not one /bkit-* command line, or an unsubstituted placeholder): refused before any write, so the call can run again without it",
         [EXIT_SPLIT_BUCKET]: "no --month and the feature has logs in more than one month bucket",
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index a514fb21c..79ab30e96 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -119,10 +119,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 522dd409e..363af77c9 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -86,10 +86,10 @@ _No tracker connected, skip step._
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 0df552033..f56967e5b 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -69,10 +69,10 @@ _No tracker connected, skip step._
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 8b8589143..b6b9e28cd 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -69,10 +69,10 @@ _No tracker connected, skip step._
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index eec996744..8df2c0f85 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -74,10 +74,11 @@ _No tracker connected, skip step._
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   **If** exit 3 → **STOP** and report the missing episode.
+   **If** exit 17 → **STOP**, report the missing escalate setting.
    **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2.
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index e8093c9d8..e79b196c9 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -145,10 +145,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index ce9a26264..374d21d39 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -112,10 +112,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index c0cc5b89f..5d7149752 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -95,10 +95,10 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 56ee30bf7..7511a9f08 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -95,10 +95,10 @@ description: "Plan Feature — Autonomous plan generation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index cab262d61..96ba1a56a 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -100,10 +100,11 @@ description: "Ship Feature — Autonomous merge and archive"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   **If** exit 3 → **STOP** and report the missing episode.
+   **If** exit 17 → **STOP**, report the missing escalate setting.
    **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7d423e021..35f659691 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -158,3 +158,4 @@
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
 {"schema":3,"ts":1797371736125,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797371736125}
 {"schema":3,"ts":1797390057595,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":23,"lastConfirmed":1797390057595}
+{"schema":3,"ts":1797420331145,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797420331145}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 81110381d..c9e646b77 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1465,7 +1465,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:672`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:673`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1707,7 +1707,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:672`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:673`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -5932,7 +5932,7 @@ Record the failure, abort any rebase, release the lock
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+**If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
 ```
 
 ### workflow-failure-handoff-owner
@@ -5941,7 +5941,7 @@ Record the failure, abort any rebase, release the lock
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow={{workflow}} --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+**If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow={{workflow}} --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
 ```
 
 ### workflow-failure-handoff-reply
@@ -5950,7 +5950,7 @@ Record the failure, abort any rebase, release the lock
 - carriers: workflow all except `bkit-auto`
 
 ```text
-After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow={{workflow}} --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow={{workflow}} --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
 ```
 
 ### workflow-failure-handoff-missing-setting
@@ -5959,7 +5959,7 @@ After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflo
 - carriers: workflow all except `bkit-auto`
 
 ```text
-**If** exit 17 → **STOP** and report the missing escalate setting.
+**If** exit 17 → **STOP**, report the missing escalate setting.
 ```
 
 ### workflow-handover-needed
@@ -11206,6 +11206,7 @@ Save the active knowledge rows and decisions for the reviewers, who have no shel
 [commits; docs-commits; workflow-pushes] **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
 **Single-write contract:** Every step before the flush creates no git object. Never route back to the **Failure Path**: log the error and continue to the flush.
 **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
+**If** exit 3 → **STOP** and report the missing episode.
 **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 **If** `SUMMARY_VERDICT` = FAIL → read `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md` now, because the flush removes the worktree.
 **If** the push failed → do not claim success on the tracker.
diff --git a/.bkit/version b/.bkit/version
index 6d264b626..77dfeaa4e 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "b84639ef53cbb91353781cab82c22c460f320858e8ce091c6a8bb22ba89360dc",
-    ".claude/commands/bkit-debug.md": "d6296a8fd721dd8c693ea49a83b666337d746f79873571ccd3f5f99ebaf9a070",
-    ".claude/commands/bkit-design.md": "1ded194a710c1ed80cf26afd56c5fea8323d1568d15ccce2fcc8a1ed915a592a",
-    ".claude/commands/bkit-plan.md": "65e1dfd84104b660cefe830dbe053dbc73037d4e452abd47216cf6bdee78cf2c",
-    ".claude/commands/bkit-ship.md": "8d070962e7a234ada9da6bd97dc5760364911ba0803cd3ca7850640ab2c10804",
+    ".claude/commands/bkit-build.md": "02ff96ffd17018b33c00932e81ad6ba39aeb400cacf50f1673ec9f4625c7b2ef",
+    ".claude/commands/bkit-debug.md": "5b6838cb435c54af463d41690df925526e1de2cf60feb95e2a6df832e6c093c9",
+    ".claude/commands/bkit-design.md": "4c92f1b032d45fbdb8423b8ffc257598a778f334cf0246e88e1bde10b7050746",
+    ".claude/commands/bkit-plan.md": "92d0993e7981ea540e1e6a02256f8445777df90bf4df778e6cab013d3c8ceda7",
+    ".claude/commands/bkit-ship.md": "3f3121aefc1340866fdc097ec2b67a9b66308e5142d26143857e27c65e15625e",
     ".claude/agents/bkit-build-challenge-1.md": "4ac63f52402cdbdd2a179bf0c9a5105b0d50a2bf9ae9ef0c784be2c672ef816a",
     ".claude/agents/bkit-build-challenge-2.md": "6a6014f77125017d4affe1e69e3f0b4341043da78f720897f3ff26dd2f7d9311",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "fbe4262d3b735bd5b58dbd6cfc7ac1d83de7f36cf80111a7bd7aaf3566f6c1d2",
-    ".cursor/commands/bkit-debug.md": "8707242cbe3a11d6c01cbb56dafc33cfa16cc6124c6ff6d12cc562d86787be35",
-    ".cursor/commands/bkit-design.md": "06a289c6ba63abf2a58e11ddd11b551c392a71fc2a8101c1bfeac68ee12cf7f4",
-    ".cursor/commands/bkit-plan.md": "86780c6ff30d8edc89317a11ae829fda5e8eeb6bfd0281a196d35cf6962956ed",
-    ".cursor/commands/bkit-ship.md": "2fd39382a57ef34a8016b915cfc39b5214ad49cd6c265de4a2ea2660cd86a036",
+    ".cursor/commands/bkit-build.md": "adfbe94db1ee1fa70a31973553d022c99762748dece45489bec282c498eb6cb8",
+    ".cursor/commands/bkit-debug.md": "5ffac777dac54e3ba52d0d42b821d2c95c2580cf8f9672b7c58a69e26ce91563",
+    ".cursor/commands/bkit-design.md": "cd753c2e858abd263ab97469177fb0cd652f8668f433c90e13c2934fc08a42cd",
+    ".cursor/commands/bkit-plan.md": "2f4ebbcefca0cefdd98fdbb3b46514b27232cd463c532b071c79c0a6e83ad4a8",
+    ".cursor/commands/bkit-ship.md": "5b50f8097d3632af4c363986900a7dd6598dd96ca858fde191b3da83934366d8",
     ".cursor/agents/bkit-build-challenge-1.md": "2ff3ebbf85be59ad4c1ffda3ccc3c576c064e24f9314fd8d67e4676a43fd5d1e",
     ".cursor/agents/bkit-build-challenge-2.md": "4e54ba1da9af0c65cadd41005c2760f9041b93ce85f0aa1743f4de72a8da8bd8",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "6900513ac405041146795ed067ee5b4183c311abcb960af81930b1caf20c5293",
-    ".opencode/commands/bkit-debug.md": "88d67aecc385af4283c6791036ebdc3ab7e0f4fe593327930020f385fac07c1f",
-    ".opencode/commands/bkit-design.md": "cfcf9fa0a1fb7c8b570cdd4e46283b1ed3cac3e792e8fc1a9b5f607bcbca847d",
-    ".opencode/commands/bkit-plan.md": "c4ba566b4d3323ee79cadf95cbe1a37c1238a91a69f59e36b7f5d1d6a4b23f07",
-    ".opencode/commands/bkit-ship.md": "3186aa0b5e54053d3552b76bcb3f141411f33e79a822e78e3c9ea6807310684a",
+    ".opencode/commands/bkit-build.md": "ce5b4884d5704d0475d86445d6a2e0cdb13814d67c1ef507671d46e5607ab64a",
+    ".opencode/commands/bkit-debug.md": "b92cadc9ab241e82ee1f680a8e8a5d23c98403a581d2a445decfeb5565e76e7f",
+    ".opencode/commands/bkit-design.md": "0c668c2717ed3b2633f3f8955592caacb41bb66b13d0b05c71b5dc24a8276b1e",
+    ".opencode/commands/bkit-plan.md": "990e1639cea22649304ce7c525b80c5ed1773c9d6ae5b5e69c2cd55894b352f9",
+    ".opencode/commands/bkit-ship.md": "5b217ca2fd6ac5cb616a5d1bf652015d1fb4f82f9332f0eb884b55457cd1ed87",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
     ".opencode/agents/bkit-design-spike.md": "448f0549c2b7df3e046f76738bbcb65f6905df49d952944a85f111b44ab29388",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index eafece407..b151c6791 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -128,10 +128,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 5f84c9585..d06085d9f 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -95,10 +95,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 81f3cc506..26c8f3cdf 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -78,10 +78,10 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 30f40f521..683a3194d 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -78,10 +78,10 @@ description: "Plan Feature — Autonomous plan generation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 54443d844..6f060948e 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -83,10 +83,11 @@ description: "Ship Feature — Autonomous merge and archive"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   **If** exit 3 → **STOP** and report the missing episode.
+   **If** exit 17 → **STOP**, report the missing escalate setting.
    **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 3c8b9948e..2dd6a6539 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -127,10 +127,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index b89a909a6..6e3337c0a 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -94,10 +94,10 @@ Debug Feature — Autonomous diagnosis and remediation
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 5590e5cd4..f8f1634b0 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -77,10 +77,10 @@ Design Feature — Autonomous design phase
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 1170e4322..75168ad3f 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -77,10 +77,10 @@ Plan Feature — Autonomous plan generation
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 06422102c..747fddf2c 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -82,10 +82,11 @@ Ship Feature — Autonomous merge and archive
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   **If** exit 3 → **STOP** and report the missing episode.
+   **If** exit 17 → **STOP**, report the missing escalate setting.
    **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 800fc1037..8e6b2ea3a 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -131,10 +131,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 57a0e5eff..ca3b03e22 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -98,10 +98,10 @@ $ARGUMENTS
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index 8507b63fe..9f4c49505 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -81,10 +81,10 @@ $ARGUMENTS
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 89748461f..ec93656dd 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -81,10 +81,10 @@ $ARGUMENTS
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
-   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   - **If** exit 17 → **STOP** and report the missing escalate setting.
+   - **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP**, report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 85e589d6b..fae65c930 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -86,10 +86,11 @@ $ARGUMENTS
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
-   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
-   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
-   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **If** exit 8 **and** `handoff` = manager → **STOP**, report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim via the host question tool or plain text, and record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, run `grantCommand` and **STOP** for the manager on allow, or re-run with `--escalate-declined` on stop.
+   **If** exit 3 → **STOP** and report the missing episode.
+   **If** exit 17 → **STOP**, report the missing escalate setting.
    **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
diff --git a/DETAILS.md b/DETAILS.md
index 66ebff7aa..81b96c15c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,15 +349,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2533 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2534 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>284 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>289 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|592| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|492| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index b48d873b1..321588ba2 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -161,6 +161,23 @@ function inlineCodeSpan(value) {
     const pad = sanitized.startsWith("`") || sanitized.endsWith("`") ? " " : "";
     return `${fence}${pad}${sanitized}${pad}${fence}`;
 }
+/** Format `--file` for `grantCommand` as checkout-relative POSIX when inside the checkout, else `file`. */
+function grantCommandFilePath(file, cwd) {
+    const root = checkoutRoot(cwd);
+    const canonical = (p) => {
+        try {
+            return fs.realpathSync(p);
+        }
+        catch {
+            return path.resolve(p);
+        }
+    };
+    const rel = path.relative(canonical(root), canonical(path.resolve(cwd, file)));
+    if (rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel)) {
+        return rel.split(path.sep).join("/");
+    }
+    return file;
+}
 /** Format the owner question when the manager unstick cap is reached and `ask` is true. */
 export function formatEscalateOwnerQuestion(o) {
     return [
@@ -219,7 +236,8 @@ export function checkEscalateCap(o) {
             ? "ask-owner"
             : "fail";
     if (route === "ask-owner") {
-        const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(o.file)} --workflow=${o.workflow} --point=${point} --value=${used}`;
+        const fileArg = grantCommandFilePath(o.file, o.cwd);
+        const grantCommand = `bkit counters grant --name=ESCALATE --file=${posixSingleQuote(fileArg)} --workflow=${o.workflow} --point=${point} --value=${used}`;
         return {
             allowed,
             route,
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 0c2b8aba1..2e734736c 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -2533,6 +2533,7 @@ export const workflowsCommand = {
             },
             textOmit: ["row"],
             exitCodes: {
+                [EXIT_NO_STATUS]: "managed run: status.jsonl is invalid or a manager directed-fix row lacks a non-empty episode; nothing written",
                 [EXIT_NEXT_STEP_REFUSED]: "a refused --next-step (not one /bkit-* command line, or an unsubstituted placeholder): refused before any write, so the call can run again without it",
                 [EXIT_SPLIT_BUCKET]: "no --month and the feature has logs in more than one month bucket",
                 [EXIT_REMOVE_FAILED]: "the lock file is still there after removing it (everything else was done; the comment says so)",
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 80ea80222..5b12cca36 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,15 +127,15 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2533 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2534 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>284 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>289 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|583| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|592| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|492| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
@@ -281,7 +281,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>38 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
@@ -334,7 +334,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
-      n_bkit_core_engine_ledgers_status["status<br/>108 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_status["status<br/>113 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
@@ -365,6 +365,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|41| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|37| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_counters -->|35| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|35| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
@@ -374,11 +375,10 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_counters -->|31| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_counters -->|31| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
