diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index f2804d30a..5fde6bf0f 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -131,6 +131,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 5f4156ce1..182cf05a2 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -98,6 +98,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 956afba99..939d1846b 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -81,6 +81,10 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index a4f01cf9e..904035539 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -81,6 +81,10 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 7c7fbddd0..30db3e588 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -86,7 +86,11 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
 4. Write the run's diff to the file the agent reads (a failure leaves it out):
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 0ebbe2f8f..931519f4c 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -132,6 +132,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index af888dc46..22eb401b0 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -99,6 +99,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 220fd60e4..d6c6e71d0 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -82,6 +82,10 @@ description: "Design Feature — Autonomous design phase (Codex)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 79433c41a..460404604 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -82,6 +82,10 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index c35805219..a76b96885 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -87,7 +87,11 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
 4. Write the run's diff to the file the agent reads (a failure leaves it out):
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 966b97cbf..62aa6a7fb 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -160,7 +160,8 @@ Attempt counters derived from status.jsonl, and the ask points' limits.
 | `derive` | workflow | **`--file`** **`--workflow`** **`--step`** `--group` **`--position`** `--all-runs` | Count a step's DONE rows in the active run, at one of three positions. |
 | `run` | workflow | **`--file`** **`--workflow`** | Which run of the workflow this invocation is (1-based; a resume keeps its number). |
 | `route` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` `--max` `--point` `--continue` `--exceeded` | Compare a counter to its max: exit 0 continue, exit 1 exceeded; with --point, also whether to ask. |
-| `grant` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` **`--point`** | Give one loop one more full allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, or ask off or headless with no owner answer). |
+| `grant` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` **`--point`** | Give one loop or manager unstick cap one more allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, ask off or headless with no owner answer, or missing owner answer for escalate). |
+| `escalate` | workflow | **`--file`** **`--workflow`** | Check distinct manager unstick episodes against bkit.workflows.<workflow>.escalate: exit 0 allowed, exit 1 cap reached (with owner question when ask is true), exit 3 bad status, exit 5 missing setting. |
 | `correction` | workflow | **`--file`** **`--workflow`** **`--scope`** **`--operation`** `--request-hash` `--limit` | Spend one corrected retry of a rejected sub-step: exit 0 allowed (or a replay of a counted operation), exit 1 the scope's budget is used up. The budget is two per scope in the active run unless a stricter --limit names one. |
 | `max` | workflow | `--point` `--file` `--workflow` `--group` | The ask points' limits and ask settings: one by --point, or all. |
 | `progress` | workflow | **`--file`** **`--workflow`** **`--check`** **`--fix`** `--group` `--since-clean` | Progress report for a fix loop in the active run: counts per round, code change, strategy, trend. |
@@ -412,7 +413,7 @@ Start, fail, hand over, summarize and close a phase workflow run; promote and li

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `start` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--session-dir` `--lock-held` `--token` `--branch` | Take the feature lock and open a run (workflow-started unless resuming). |
-| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
+| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--escalate-declined` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
 | `handover` | workflow | **`--workflow`** **`--fid`** `--month` `--push` `--flush` `--open-pr` `--ref` `--list-stray` `--worktree` `--owner-repo` `--post` | Keep a failed run's record: commit and push it on the feature branch, or land its logs and ledgers on dev (--push from dev / main, ship's --flush); print the handover comment. |
 | `close` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--pr-number` `--squash-sha` `--ref` `--owner-repo` `--outbox` `--record-step` `--message` `--label` `--verbose-ci-local` `--number` `--title` `--post` `--tree` `--ending` `--publish` `--flush` `--token` `--branch` `--session-dir` `--final-return` `--summary-file` `--summary` `--summary-missing` `--warning` `--line` `--suggest` | Grade compliance, workflow-done row, counter + outcome telemetry, report, artifact links; --flush lands ship's close on dev. |
 | `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 731adc618..59198cc99 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -160,7 +160,8 @@ Attempt counters derived from status.jsonl, and the ask points' limits.
 | `derive` | workflow | **`--file`** **`--workflow`** **`--step`** `--group` **`--position`** `--all-runs` | Count a step's DONE rows in the active run, at one of three positions. |
 | `run` | workflow | **`--file`** **`--workflow`** | Which run of the workflow this invocation is (1-based; a resume keeps its number). |
 | `route` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` `--max` `--point` `--continue` `--exceeded` | Compare a counter to its max: exit 0 continue, exit 1 exceeded; with --point, also whether to ask. |
-| `grant` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` **`--point`** | Give one loop one more full allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, or ask off or headless with no owner answer). |
+| `grant` | workflow | **`--name`** `--value` `--of` `--rows` `--file` `--workflow` `--group` `--all-runs` **`--point`** | Give one loop or manager unstick cap one more allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, ask off or headless with no owner answer, or missing owner answer for escalate). |
+| `escalate` | workflow | **`--file`** **`--workflow`** | Check distinct manager unstick episodes against bkit.workflows.<workflow>.escalate: exit 0 allowed, exit 1 cap reached (with owner question when ask is true), exit 3 bad status, exit 5 missing setting. |
 | `correction` | workflow | **`--file`** **`--workflow`** **`--scope`** **`--operation`** `--request-hash` `--limit` | Spend one corrected retry of a rejected sub-step: exit 0 allowed (or a replay of a counted operation), exit 1 the scope's budget is used up. The budget is two per scope in the active run unless a stricter --limit names one. |
 | `max` | workflow | `--point` `--file` `--workflow` `--group` | The ask points' limits and ask settings: one by --point, or all. |
 | `progress` | workflow | **`--file`** **`--workflow`** **`--check`** **`--fix`** `--group` `--since-clean` | Progress report for a fix loop in the active run: counts per round, code change, strategy, trend. |
@@ -412,7 +413,7 @@ Start, fail, hand over, summarize and close a phase workflow run; promote and li

<!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
 | `start` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--session-dir` `--lock-held` `--token` `--branch` | Take the feature lock and open a run (workflow-started unless resuming). |
-| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
+| `fail` | workflow | **`--workflow`** `--fid` `--month` `--file` `--token` `--max-exceeded` `--label` `--pr` `--step-number` `--step-title` `--sub-step` `--error-file` `--error` `--stderr-file` `--next-step` `--post` `--issue` `--escalate-declined` `--session-dir` | Failure Path: workflow-failed row, abort rebase, release lock, clear sentinels (with --token); the bkit:failed labels and the failure comment. |
 | `handover` | workflow | **`--workflow`** **`--fid`** `--month` `--push` `--flush` `--open-pr` `--ref` `--list-stray` `--worktree` `--owner-repo` `--post` | Keep a failed run's record: commit and push it on the feature branch, or land its logs and ledgers on dev (--push from dev / main, ship's --flush); print the handover comment. |
 | `close` | workflow | **`--workflow`** **`--fid`** `--month` `--file` `--pr-number` `--squash-sha` `--ref` `--owner-repo` `--outbox` `--record-step` `--message` `--label` `--verbose-ci-local` `--number` `--title` `--post` `--tree` `--ending` `--publish` `--flush` `--token` `--branch` `--session-dir` `--final-return` `--summary-file` `--summary` `--summary-missing` `--warning` `--line` `--suggest` | Grade compliance, workflow-done row, counter + outcome telemetry, report, artifact links; --flush lands ship's close on dev. |
 | `input` | workflow | **`--workflow`** **`--fid`** `--month` `--file` **`--run`** **`--prompt-file`** `--description-file` `--comments-file` `--plan` `--design` `--audit` | Write logs/{FID}/{workflow}-input-{run}.md: the session prompt, the issue description and each human comment, then the plan, design and audit reports, each section dated. An existing {workflow}-grill-{run}.md in the same folder is appended at the end. |
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index c26e18f09..8bf09af4f 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -16,7 +16,16 @@ import { ASK_POINTS } from "../../shared/settings";
 
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const WORKFLOWS_DIR = path.join(REPO_ROOT, ".bkit/core/workflows");
-const REASONS = new Set(["decision", "grill", "draft", "loop", "foreign-path", "assumed", "merge"]);
+const REASONS = new Set([
+  "decision",
+  "grill",
+  "draft",
+  "loop",
+  "foreign-path",
+  "assumed",
+  "merge",
+  "escalate",
+]);
 
 const workflows = fs
   .readdirSync(WORKFLOWS_DIR)
@@ -39,6 +48,7 @@ describe("every owner wait writes owner-pause and owner-answer", () => {
       "bkit-build.md",
       "bkit-debug.md",
       "bkit-design.md",
+      "bkit-plan.md",
       "bkit-ship.md",
     ]);
   });
@@ -65,6 +75,25 @@ describe("every owner wait writes owner-pause and owner-answer", () => {
       );
     });
   }
+
+  it("recognizes escalate owner-pause reason across all five phase workflows", () => {
+    expect(REASONS.has("escalate")).toBe(true);
+    for (const wf of ["design", "plan", "build", "debug", "ship"] as const) {
+      const file = `bkit-${wf}.md`;
+      const content = workflows.find((w) => w.name === file)!.content;
+      const pauseToken = `--workflow=${wf} --type=owner-pause --field=reason=escalate`;
+      expect(content, `${file}: missing escalate owner-pause`).toContain(pauseToken);
+      const waitLines = waits(content).filter((l) => l.includes(pauseToken));
+      expect(waitLines.length, `${file}: escalate pause must end turn`).toBeGreaterThan(0);
+      expect(
+        waitLines.filter((l) => !/record the wait[^→]*→ end turn/i.test(l)),
+        `${file}: escalate wait must have no intervening arrow before end turn`,
+      ).toEqual([]);
+      expect(content, `${file}: missing owner-answer --field=by=owner`).toContain(
+        `"{BKIT}" status row --file="{STATUS}" --workflow=${wf} --type=owner-answer --field=by=owner`,
+      );
+    }
+  });
 });
 
 describe("the debug sensitive-file wait", () => {
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index d4c06a624..9d76b7102 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -834,6 +834,26 @@ describe("Failure Path", () => {
     expect(failure).not.toContain("cat <<");
   });
 
+  it("every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17", () => {
+    for (const name of PHASES) {
+      const failure = section(workflow(name), /Failure Path/);
+      expect(failure, `${name}: missing exit 8 handoff`).toMatch(/\bexit 8\b/);
+      expect(failure, `${name}: missing handoff manager`).toMatch(/handoff.*manager|manager/i);
+      expect(failure, `${name}: missing handoff owner`).toMatch(/handoff.*owner|owner/i);
+      expect(failure, `${name}: missing --escalate-declined`).toContain("--escalate-declined");
+      expect(failure, `${name}: missing exit 17 loud stop`).toMatch(/\bexit 17\b/);
+      expect(commandLines(failure, "workflows fail"), name).toHaveLength(1);
+    }
+    const shipFailure = section(workflow("ship"), /Failure Path/);
+    const exit8At = shipFailure.search(/\bexit 8\b/);
+    const exit17At = shipFailure.search(/\bexit 17\b/);
+    const lockFailedAt = shipFailure.indexOf("Lock removal failed");
+    expect(exit8At).toBeGreaterThanOrEqual(0);
+    expect(exit17At).toBeGreaterThanOrEqual(0);
+    expect(lockFailedAt).toBeGreaterThan(exit8At);
+    expect(lockFailedAt).toBeGreaterThan(exit17At);
+  });
+
   it.each(["design", "plan", "build", "debug"])(
     "%s always keeps its record through one `workflows handover --push` in the run's worktree",
     (name) => {
diff --git a/.bkit/core/engine/checks/before/index.test.ts b/.bkit/core/engine/checks/before/index.test.ts
index cf730f5e7..ab5f1d9b6 100644
--- a/.bkit/core/engine/checks/before/index.test.ts
+++ b/.bkit/core/engine/checks/before/index.test.ts
@@ -169,6 +169,18 @@ describe("runPreflight", () => {
     expect(advisories.filter((f) => f.id === "bkit-auto-compact-window-invalid")).toHaveLength(1);
   });
 
+  it("runPreflight emits bkit-escalate-settings-invalid when escalate setting is invalid", () => {
+    fs.writeFileSync(
+      path.join(tmpDir, "package.json"),
+      JSON.stringify({
+        bkit: { workflows: { build: { escalate: { ask: "yes", maxEscalate: -1 } } } },
+      }),
+      "utf-8",
+    );
+    const { advisories } = runPreflight(makeModules("core"), tmpDir);
+    expect(advisories.filter((f) => f.id === "bkit-escalate-settings-invalid")).toHaveLength(1);
+  });
+
   it("not-git-repo does NOT fire when --core is not requested", () => {
     // No package.json, no .git, but no --core either — not-git-repo should not fire
     fs.writeFileSync(path.join(tmpDir, "package.json"), '{"name":"test"}', "utf-8");
diff --git a/.bkit/core/engine/checks/before/index.ts b/.bkit/core/engine/checks/before/index.ts
index 3ffa86f3b..a6ff71ea6 100644
--- a/.bkit/core/engine/checks/before/index.ts
+++ b/.bkit/core/engine/checks/before/index.ts
@@ -24,6 +24,7 @@ import {
   detectNotGitRepo,
   detectInvalidAskSettings,
   detectInvalidAutoCompactWindow,
+  detectInvalidEscalateSettings,
   detectBuildPublish,
   detectInvalidTaskCaps,
   detectTaskCapFormStale,
@@ -153,6 +154,9 @@ export function runPreflight(
   const invalidAsks = detectInvalidAskSettings(cwd);
   if (invalidAsks) advisories.push(invalidAsks);
 
+  const invalidEscalate = detectInvalidEscalateSettings(cwd);
+  if (invalidEscalate) advisories.push(invalidEscalate);
+
   const unmarkedPlans = detectUnmarkedPlans(cwd);
   if (unmarkedPlans) advisories.push(unmarkedPlans);
 
diff --git a/.bkit/core/engine/checks/before/repo.test.ts b/.bkit/core/engine/checks/before/repo.test.ts
index 5ad426af2..b32f8d521 100644
--- a/.bkit/core/engine/checks/before/repo.test.ts
+++ b/.bkit/core/engine/checks/before/repo.test.ts
@@ -11,6 +11,7 @@ import {
   detectBkitNotOnPath,
   detectBuildPublish,
   detectInvalidAutoCompactWindow,
+  detectInvalidEscalateSettings,
   detectInvalidTaskCaps,
   detectTaskCapFormStale,
   detectUnmarkedPlans,
@@ -205,6 +206,45 @@ describe("detectInvalidTaskCaps", () => {
   });
 });
 
+// ---------------------------------------------------------------------------
+// detectInvalidEscalateSettings
+// ---------------------------------------------------------------------------
+
+describe("detectInvalidEscalateSettings", () => {
+  const pkg = (bkit: unknown) =>
+    fs.writeFileSync(path.join(tmpDir, "package.json"), JSON.stringify({ bkit }), "utf-8");
+
+  it("detectInvalidEscalateSettings flags invalid escalate ask or maxEscalate values", () => {
+    expect(detectInvalidEscalateSettings(tmpDir)).toBeNull();
+    pkg({
+      workflows: {
+        design: { escalate: { ask: true, maxEscalate: 2 } },
+        plan: { escalate: { ask: false, maxEscalate: 0 } },
+        build: { escalate: { ask: true, maxEscalate: 2 } },
+        debug: { escalate: { ask: true, maxEscalate: 2 } },
+        ship: { escalate: { ask: true, maxEscalate: 2 } },
+      },
+    });
+    expect(detectInvalidEscalateSettings(tmpDir)).toBeNull();
+
+    pkg({
+      workflows: {
+        build: { escalate: { ask: "yes", maxEscalate: -1 } },
+        plan: { escalate: "bad" },
+      },
+    });
+    const finding = detectInvalidEscalateSettings(tmpDir);
+    expect(finding).toMatchObject({
+      id: "bkit-escalate-settings-invalid",
+      severity: "advisory",
+    });
+    expect(finding!.detect).toContain("bkit.workflows.build.escalate.ask");
+    expect(finding!.detect).toContain("bkit.workflows.build.escalate.maxEscalate");
+    expect(finding!.detect).toContain("bkit.workflows.plan.escalate");
+    expect(finding!.action).toContain("package.json");
+  });
+});
+
 // ---------------------------------------------------------------------------
 // detectInvalidAutoCompactWindow
 // ---------------------------------------------------------------------------
diff --git a/.bkit/core/engine/checks/before/repo.ts b/.bkit/core/engine/checks/before/repo.ts
index da1254f15..e30017b1f 100644
--- a/.bkit/core/engine/checks/before/repo.ts
+++ b/.bkit/core/engine/checks/before/repo.ts
@@ -12,9 +12,12 @@ import {
   AUTO_COMPACT_WINDOW_MAX,
   AUTO_COMPACT_WINDOW_MIN,
   CONFIG_DEFAULTS,
+  ESCALATE_WORKFLOWS,
+  SEEDED_ESCALATE_DEFAULTS,
   invalidAskSettings,
   invalidAutoCompactWindow,
   invalidBuildPublish,
+  invalidEscalateSettings,
   invalidTaskCaps,
   limitKey,
   readBkitConfig,
@@ -254,6 +257,31 @@ export function detectInvalidAskSettings(cwd: string): PreflightFinding | null {
   };
 }
 
+/**
+ * Advisory when a `bkit.workflows.<workflow>.escalate` block holds a non-object, a non-boolean
+ * `ask`, or a `maxEscalate` that is not a whole number of 0 or more. Managed runs fail loudly on
+ * invalid or missing escalate settings rather than falling back to a default.
+ */
+export function detectInvalidEscalateSettings(cwd: string): PreflightFinding | null {
+  const workflows = bkitWorkflows(cwd);
+  if (workflows === null) return null;
+  const bad = invalidEscalateSettings(workflows);
+  if (bad.length === 0) return null;
+  const fixes = bad.map((k) => {
+    const wf = ESCALATE_WORKFLOWS.find(
+      (w) => k === `${w}.escalate` || k.startsWith(`${w}.escalate.`),
+    )!;
+    const d = SEEDED_ESCALATE_DEFAULTS[wf];
+    return `\`bkit.workflows.${wf}.escalate\` (e.g. \`{ "ask": ${d.ask}, "maxEscalate": ${d.maxEscalate} }\`)`;
+  });
+  return {
+    id: "bkit-escalate-settings-invalid",
+    severity: "advisory",
+    detect: `package.json ${bad.map((k) => `\`bkit.workflows.${k}\``).join(", ")} is not valid (\`ask\` takes true or false, \`maxEscalate\` a whole number of 0 or more), so managed runs will fail loudly.`,
+    action: `Fix each in package.json: ${[...new Set(fixes)].join(", ")}.`,
+  };
+}
+
 const PLAN_FILE = /^(.+)-plan\.md$/;
 
 /** The FID's `docs/plans/{month}/logs/{FID}/status.jsonl` holds a ship `workflow-done` row. */
diff --git a/.bkit/core/engine/commands/lib.ts b/.bkit/core/engine/commands/lib.ts
index e0276777a..ed0efac0f 100644
--- a/.bkit/core/engine/commands/lib.ts
+++ b/.bkit/core/engine/commands/lib.ts
@@ -1203,6 +1203,27 @@ export function outboxRoot(cwd: string): string | null {
   return common ? path.join(common, "bkit-outbox") : null;
 }
 
+/** Whether any manage run left an `active` marker under `<outboxRoot>/manage/*\/active` (fail-closed). */
+export function isManagedRun(cwd: string): boolean {
+  const outbox = outboxRoot(cwd);
+  if (outbox === null) return false;
+  const dir = path.join(outbox, "manage");
+  let parents: string[];
+  try {
+    parents = fs.readdirSync(dir);
+  } catch {
+    return false;
+  }
+  for (const parent of parents) {
+    try {
+      if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false })) return true;
+    } catch {
+      return true;
+    }
+  }
+  return false;
+}
+
 /** An outbox path as a committed record names it: relative to the main checkout, never a home path. */
 export function outboxRel(cwd: string, file: string): string {
   const root = outboxRoot(cwd);
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 10a02d397..36f2a0134 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -1835,3 +1835,229 @@ describe("bkit counters --since-clean retired from route and grant", () => {
     expect(r.err).toContain("unknown flag --since-clean");
   });
 });
+
+describe("bkit counters escalate and escalate grant", () => {
+  const managerFix = (
+    workflow: string,
+    at: string,
+    episode: string | undefined,
+    commit = "abc1234",
+  ): Record<string, unknown> => ({
+    type: "directed-fix",
+    workflow,
+    at,
+    by: "manager",
+    words: "unstick worker",
+    ...(episode === undefined ? {} : { episode }),
+    step: "build-plan-verify",
+    attempt: 2,
+    why: "test fix",
+    commit,
+    files: ["src/a.ts"],
+    fix: "fixed issue",
+    resume: "build-plan-verify attempt 3",
+    effortBefore: "medium",
+    effortAfter: "high",
+    modelBefore: "claude-sonnet-5-5",
+    modelAfter: "claude-sonnet-5-5",
+    redTest: "src/a.test.ts",
+  });
+
+  const ownerFix = (workflow: string, at: string, episode: string): Record<string, unknown> => ({
+    type: "directed-fix",
+    workflow,
+    at,
+    by: "owner",
+    via: "direct",
+    words: "owner fix",
+    episode,
+    step: "build-plan-verify",
+    attempt: 1,
+    why: "owner fix",
+    commit: "own1234",
+    files: ["src/a.ts"],
+    fix: "owner fixed",
+    resume: "build-plan-verify attempt 2",
+  });
+
+  const escalate = (file: string, workflow: string, cwd: string) =>
+    run(["counters", "escalate", `--file=${file}`, `--workflow=${workflow}`], cwd);
+
+  it("counters escalate exits 0 while distinct manager episodes remain under maxEscalate", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } } });
+    const file = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      ownerFix("build", "2026-12-08T10:01:00Z", "owner-ep-1"),
+      managerFix("build", "2026-12-08T10:02:00Z", "ep-1", "aaa1111"),
+      managerFix("build", "2026-12-08T10:03:00Z", "ep-1", "bbb2222"),
+    ]);
+    const r = await escalate(file, "build", cwd);
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      allowed: true,
+      used: 1,
+      max: 2,
+      remaining: 1,
+    });
+  });
+
+  it("counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode", async () => {
+    // Later package.json edit sets maxEscalate: 1, but frozen limit in workflow-started is 3.
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: false, maxEscalate: 1 } } } });
+    const file = log([
+      started("build", "2026-12-08T09:00:00Z"),
+      managerFix("build", "2026-12-08T09:01:00Z", "old-ep-1"),
+      managerFix("build", "2026-12-08T09:02:00Z", "old-ep-2"),
+      finished("build", "2026-12-08T09:05:00Z"),
+      {
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-08T10:00:00Z",
+        limits: { "build.escalate": { ask: true, maxEscalate: 3, max: 3 } },
+      },
+      managerFix("debug", "2026-12-08T10:01:00Z", "other-wf-ep"),
+      managerFix("build", "2026-12-08T10:02:00Z", "active-ep-1"),
+    ]);
+    const r = await escalate(file, "build", cwd);
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({
+      allowed: true,
+      used: 1,
+      max: 3,
+      remaining: 2,
+      limitsFrom: "run",
+    });
+
+    const badFile = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      managerFix("build", "2026-12-08T10:01:00Z", undefined),
+    ]);
+    const bad = await escalate(badFile, "build", cwd);
+    expect(bad.code).toBe(3);
+  });
+
+  it("counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } } });
+    const file = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+      managerFix("build", "2026-12-08T10:02:00Z", "ep-2"),
+    ]);
+    const r = await escalate(file, "build", cwd);
+    expect(r.code).toBe(1);
+    expect(r.json).toMatchObject({
+      allowed: false,
+      used: 2,
+      max: 2,
+      remaining: 0,
+      route: "ask-owner",
+    });
+    expect(typeof r.json.question).toBe("string");
+    expect(r.json.question.length).toBeGreaterThan(0);
+    expect(typeof r.json.grantCommand).toBe("string");
+    expect(r.json.grantCommand).toContain("counters grant");
+    expect(r.json.grantCommand).toContain("--point=build.escalate");
+  });
+
+  it("counters escalate exits 1 with route fail when ask is false or headless", async () => {
+    const offCwd = pkgDir({ workflows: { build: { escalate: { ask: false, maxEscalate: 1 } } } });
+    const file = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+    ]);
+    const off = await escalate(file, "build", offCwd);
+    expect(off.code).toBe(1);
+    expect(off.json).toMatchObject({ allowed: false, route: "fail", ask: false });
+
+    const onCwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
+    try {
+      const headless = await escalate(file, "build", onCwd);
+      expect(headless.code).toBe(1);
+      expect(headless.json).toMatchObject({ allowed: false, route: "fail", ask: false });
+    } finally {
+      vi.unstubAllEnvs();
+    }
+  });
+
+  it("counters escalate exits 5 loudly when maxEscalate setting is missing from package.json", async () => {
+    const cwd = pkgDir({ workflows: {} });
+    const file = log([started("build", "2026-12-08T10:00:00Z")]);
+    const r = await escalate(file, "build", cwd);
+    expect(r.code).toBe(5);
+    expect(r.err).toContain("bkit.workflows.build.escalate");
+  });
+
+  it("counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1", async () => {
+    const cwd = pkgDir({
+      workflows: {
+        build: { escalate: { ask: false, maxEscalate: 0 } },
+        plan: { escalate: { ask: true, maxEscalate: 1 } },
+      },
+    });
+    const grantEscalate = (file: string, workflow: string, value: number) =>
+      run(
+        [
+          "counters",
+          "grant",
+          "--name=ESCALATE",
+          `--value=${value}`,
+          `--file=${file}`,
+          `--workflow=${workflow}`,
+          `--point=${workflow}.escalate`,
+        ],
+        cwd,
+      );
+
+    // Build workflow with maxEscalate: 0 and ask: false — refuses without owner pause/answer,
+    // refuses by: manager, refuses non-escalate pause, succeeds with owner-answer after escalate pause,
+    // raises cap from 0 to 1, and refuses replay without a fresh pause/answer.
+    const buildFile = log([started("build", "2026-12-08T10:00:00Z")]);
+    expect((await grantEscalate(buildFile, "build", 0)).code).toBe(1);
+
+    // Non-escalate pause + owner answer must be refused.
+    fs.appendFileSync(
+      buildFile,
+      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "other" })}\n` +
+        `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:02:00Z", by: "owner", answer: "Grant" })}\n`,
+    );
+    expect((await grantEscalate(buildFile, "build", 0)).code).toBe(1);
+
+    // Escalate pause + manager answer must be refused.
+    fs.appendFileSync(
+      buildFile,
+      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "escalate" })}\n` +
+        `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:04:00Z", by: "manager", answer: "Grant" })}\n`,
+    );
+    expect((await grantEscalate(buildFile, "build", 0)).code).toBe(1);
+
+    // Escalate pause + owner answer succeeds and raises maxEscalate: 0 by 1.
+    fs.appendFileSync(
+      buildFile,
+      `${JSON.stringify({ type: "owner-answer", workflow: "build", at: "2026-12-08T10:05:00Z", by: "owner", answer: "Grant" })}\n`,
+    );
+    const grantedBuild = await grantEscalate(buildFile, "build", 0);
+    expect(grantedBuild.code).toBe(0);
+    expect(grantedBuild.json).toMatchObject({ granted: true, max: 1, grants: 1 });
+
+    // Replaying grant after the allowance-granted row without a new owner-answer must be refused.
+    expect((await grantEscalate(buildFile, "build", 1)).code).toBe(1);
+
+    // Non-build workflow (plan.escalate) also enforces owner-only pause/answer order.
+    const planFile = log([
+      started("plan", "2026-12-08T10:00:00Z"),
+      managerFix("plan", "2026-12-08T10:01:00Z", "ep-1"),
+      { type: "owner-pause", workflow: "plan", at: "2026-12-08T10:02:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "plan",
+        at: "2026-12-08T10:03:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+    ]);
+    const grantedPlan = await grantEscalate(planFile, "plan", 1);
+    expect(grantedPlan.code).toBe(0);
+    expect(grantedPlan.json).toMatchObject({ granted: true, max: 2, grants: 1 });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 506ae2ba1..c730246e2 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -20,16 +20,23 @@ import {
   cleanRound,
   CORRECTION_CANDIDATE_ROW,
   lastDoneStepAllRuns,
+  managerUnstickEpisodes,
   repeatStrategy,
   runNumber,
   statusTimestamp,
+  type StatusRow,
   type Step,
 } from "../../ledgers/status.js";
 import {
   ASK_POINTS,
+  ESCALATE_WORKFLOWS,
   readBkitConfig,
+  readEscalateSetting,
   type AskPoint,
   type AskSetting,
+  type EscalatePoint,
+  type EscalateSetting,
+  type EscalateWorkflow,
 } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
@@ -101,6 +108,35 @@ export function askSetting(cwd: string, point: AskPoint): AskSetting {
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
 
+/** Exit code: `bkit.workflows.<workflow>.escalate` is missing or invalid in package.json. */
+export const EXIT_MISSING_ESCALATE_SETTING = 5;
+
+const ESCALATE_POINTS: readonly EscalatePoint[] = ESCALATE_WORKFLOWS.map(
+  (w) => `${w}.escalate` as EscalatePoint,
+);
+
+const isEscalatePoint = (name: string): name is EscalatePoint =>
+  (ESCALATE_POINTS as readonly string[]).includes(name);
+
+function escalateWorkflow(name: string): EscalateWorkflow {
+  if (!(ESCALATE_WORKFLOWS as readonly string[]).includes(name)) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `unknown workflow ${name}; known: ${ESCALATE_WORKFLOWS.join(", ")}`,
+    );
+  }
+  return name as EscalateWorkflow;
+}
+
+function grantPoint(name: string): AskPoint | EscalatePoint {
+  if (isEscalatePoint(name)) return name;
+  if ((ASK_POINTS as readonly string[]).includes(name)) return name as AskPoint;
+  throw new CommandError(
+    EXIT.USAGE,
+    `unknown point ${name}; known: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(", ")}`,
+  );
+}
+
 const nonNegativeInt = (v: FlagValue, flag: string): number => {
   const s = String(v ?? "");
   if (!/^[0-9]+$/.test(s)) {
@@ -179,6 +215,184 @@ export function frozenAskSetting(
     : undefined;
 }
 
+/** The workflow's `escalate` limit as frozen in its active `workflow-started` row's `limits`. */
+export function frozenEscalateSetting(
+  file: string,
+  workflow: EscalateWorkflow,
+): EscalateSetting | undefined {
+  const limits = activeRunStart(file, workflow)?.limits;
+  const point: EscalatePoint = `${workflow}.escalate`;
+  const frozen =
+    limits !== null && typeof limits === "object"
+      ? (limits as Record<string, unknown>)[point]
+      : undefined;
+  if (frozen === null || typeof frozen !== "object") return undefined;
+  const rec = frozen as Record<string, unknown>;
+  const cap = rec.maxEscalate ?? rec.max;
+  return typeof rec.ask === "boolean" && Number.isInteger(cap) && (cap as number) >= 0
+    ? { ask: rec.ask, maxEscalate: cap as number }
+    : undefined;
+}
+
+function tsCompare(a: unknown, b: unknown): number {
+  const sa = String(a ?? "");
+  const sb = String(b ?? "");
+  const ma = Date.parse(sa);
+  const mb = Date.parse(sb);
+  if (!Number.isNaN(ma) && !Number.isNaN(mb)) return ma - mb;
+  return sa.localeCompare(sb);
+}
+
+/** Rows of `workflow`'s active run, scoped by `at >= started.at` for merge=union status logs. */
+function activeEscalateRunRows(rows: readonly StatusRow[], workflow: string): StatusRow[] {
+  const started = rows
+    .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
+    .sort((a, b) => tsCompare(a.at, b.at))
+    .at(-1);
+  if (!started) {
+    return rows.filter((r) => r.workflow === undefined || r.workflow === workflow);
+  }
+  return rows.filter(
+    (r) =>
+      tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow),
+  );
+}
+
+/** Format the owner question when the manager unstick cap is reached and `ask` is true. */
+export function formatEscalateOwnerQuestion(o: {
+  workflow: EscalateWorkflow;
+  used: number;
+  max: number;
+  grantCommand: string;
+}): string {
+  return [
+    `Manager unstick cap reached for ${o.workflow} (${o.used}/${o.max} distinct manager episodes used).`,
+    `A) Grant another unstick allowance — run \`${o.grantCommand}\` and hand control back to the manager.`,
+    `B) Stop — enter the Failure Path and close this run as failed.`,
+    `Recommended: A) Grant another unstick allowance — lets the manager unstick the worker once more without tearing down the run.`,
+    `Default if unanswered: wait for your reply.`,
+    `A reply that names a letter (\`B\`, \`B)\` or \`B) {option}\`) means the option that letter labels.`,
+  ].join("\n");
+}
+
+export interface EscalateCapResult {
+  allowed: boolean;
+  route: "escalate" | "ask-owner" | "fail";
+  used: number;
+  max: number;
+  remaining: number;
+  allowance: number;
+  grants: number;
+  ask: boolean;
+  limitsFrom: "run" | "package.json";
+  question?: string;
+  grantCommand?: string;
+}
+
+/**
+ * Check a workflow run's distinct manager unstick episodes against `bkit.workflows.<workflow>.escalate`
+ * (preferring the frozen `workflow-started.limits` entry). Throws `EXIT_NO_STATUS` on missing/malformed
+ * status or missing `episode`, and `EXIT_MISSING_ESCALATE_SETTING` when the setting is absent/invalid.
+ */
+export function checkEscalateCap(o: {
+  cwd: string;
+  file: string;
+  workflow: EscalateWorkflow;
+}): EscalateCapResult {
+  if (!fs.existsSync(o.file)) {
+    throw new CommandError(EXIT_NO_STATUS, `${o.file} does not exist`);
+  }
+  const rows = readStatusRows(o.file);
+  const activeRows = activeEscalateRunRows(rows, o.workflow);
+  let used: number;
+  try {
+    used = managerUnstickEpisodes(activeRows, { strict: true }).length;
+  } catch (err) {
+    throw new CommandError(EXIT_NO_STATUS, err instanceof Error ? err.message : String(err));
+  }
+  const frozen = frozenEscalateSetting(o.file, o.workflow);
+  let setting: EscalateSetting;
+  let limitsFrom: "run" | "package.json";
+  if (frozen !== undefined) {
+    setting = frozen;
+    limitsFrom = "run";
+  } else {
+    const read = readEscalateSetting(checkoutRoot(o.cwd), o.workflow);
+    if (!read.ok) {
+      throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, read.reason);
+    }
+    setting = { ask: read.ask, maxEscalate: read.maxEscalate };
+    limitsFrom = "package.json";
+  }
+  const point: EscalatePoint = `${o.workflow}.escalate`;
+  const grants = activeRows.filter(
+    (r) => r.type === ALLOWANCE_ROW && r.workflow === o.workflow && r.point === point,
+  ).length;
+  const allowance = setting.maxEscalate;
+  const max = allowance > 0 ? allowance * (1 + grants) : grants;
+  const remaining = Math.max(0, max - used);
+  const allowed = used < max;
+  const ask = setting.ask && !headlessRun(o.cwd);
+  const route: "escalate" | "ask-owner" | "fail" = allowed
+    ? "escalate"
+    : ask
+      ? "ask-owner"
+      : "fail";
+  if (route === "ask-owner") {
+    const grantCommand = `bkit counters grant --name=ESCALATE --file=${o.file} --workflow=${o.workflow} --point=${point} --value=${used}`;
+    return {
+      allowed,
+      route,
+      used,
+      max,
+      remaining,
+      allowance,
+      grants,
+      ask,
+      limitsFrom,
+      question: formatEscalateOwnerQuestion({ workflow: o.workflow, used, max, grantCommand }),
+      grantCommand,
+    };
+  }
+  return {
+    allowed,
+    route,
+    used,
+    max,
+    remaining,
+    allowance,
+    grants,
+    ask,
+    limitsFrom,
+  };
+}
+
+/**
+ * Whether the owner (never `by: "manager"`) answered an `owner-pause` (`reason: "escalate"`)
+ * strictly after that pause and strictly after any prior `allowance-granted` row for `point`.
+ */
+function continuedByOwnerEscalate(file: string, workflow: string, point: EscalatePoint): boolean {
+  const rows = readStatusRows(file);
+  const run = activeEscalateRunRows(rows, workflow);
+  const lastPause = lastIndex(
+    run,
+    (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate",
+  );
+  if (lastPause < 0) return false;
+  const lastGrant = lastIndex(
+    run,
+    (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point,
+  );
+  const lastOwnerAnswer = lastIndex(
+    run,
+    (r) =>
+      r.type === "owner-answer" &&
+      r.workflow === workflow &&
+      (r.by === undefined || r.by === "owner"),
+  );
+  return lastOwnerAnswer > lastPause && lastOwnerAnswer > lastGrant;
+}
+
 /** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
 function typedRowCount(file: string, workflow: string, type: string): number {
   const rows = readStatusRows(file);
@@ -654,11 +868,52 @@ export function grantLoopAllowance(o: {
   cwd: string;
   file: string;
   workflow: string;
-  point: AskPoint;
+  point: AskPoint | EscalatePoint;
   value: number;
   group?: number;
   allRuns?: boolean;
 }): { granted: boolean; reason: string | null; max: number; grants: number } {
+  if (isEscalatePoint(o.point)) {
+    const wf = o.point.slice(0, -".escalate".length) as EscalateWorkflow;
+    const frozen = frozenEscalateSetting(o.file, wf);
+    let setting: EscalateSetting;
+    if (frozen !== undefined) {
+      setting = frozen;
+    } else {
+      const read = readEscalateSetting(checkoutRoot(o.cwd), wf);
+      if (!read.ok) {
+        throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, read.reason);
+      }
+      setting = { ask: read.ask, maxEscalate: read.maxEscalate };
+    }
+    const rows = readStatusRows(o.file);
+    const scoped = o.allRuns === true ? rows : activeEscalateRunRows(rows, o.workflow);
+    const grants = scoped.filter(
+      (r) => r.type === ALLOWANCE_ROW && r.workflow === o.workflow && r.point === o.point,
+    ).length;
+    const allowance = setting.maxEscalate;
+    const max = allowance > 0 ? allowance * (1 + grants) : grants;
+    const owned = !headlessRun(o.cwd) && continuedByOwnerEscalate(o.file, o.workflow, o.point);
+    if (!owned) return { granted: false, reason: "owner-answer-required", max, grants };
+    if (o.value < max) return { granted: false, reason: "below-limit", max, grants };
+    fs.appendFileSync(
+      o.file,
+      appendLine({
+        type: ALLOWANCE_ROW,
+        workflow: o.workflow,
+        at: statusTimestamp(),
+        point: o.point,
+        value: o.value,
+      }),
+    );
+    const increment = allowance > 0 ? allowance : 1;
+    return {
+      granted: true,
+      reason: null,
+      max: max + increment,
+      grants: grants + 1,
+    };
+  }
   const limit = limitOf({
     cwd: o.cwd,
     point: o.point,
@@ -844,7 +1099,7 @@ export const countersCommand: CommandSpec = {
     },
     grant: {
       summary:
-        "Give one loop one more full allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, or ask off or headless with no owner answer).",
+        "Give one loop or manager unstick cap one more allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, ask off or headless with no owner answer, or missing owner answer for escalate).",
       use: "workflow",
       flags: [
         ...VALUE_FLAGS,
@@ -852,13 +1107,13 @@ export const countersCommand: CommandSpec = {
           name: "point",
           type: "string",
           required: true,
-          help: `the loop's ask point: ${ASK_POINTS.join(" | ")}`,
+          help: `the loop's ask point or escalate point: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(" | ")}`,
         },
       ],
       output: {
         granted: "true when an allowance-granted row was appended",
         reason:
-          "why nothing was granted: below-limit | ask-off (ask = false, or headless); null when granted",
+          "why nothing was granted: below-limit | ask-off (ask = false, or headless) | owner-answer-required; null when granted",
         value: "the counter compared",
         max: "the limit after the grant",
         grants: "allowance-granted rows for the point (and --group) after the grant",
@@ -866,6 +1121,8 @@ export const countersCommand: CommandSpec = {
       exitCodes: {
         [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
         [EXIT_NO_OWN_ROW]: "--of=<step>:current counted 0: the step's own row is missing",
+        [EXIT_MISSING_ESCALATE_SETTING]:
+          "bkit.workflows.<workflow>.escalate is missing or invalid in package.json",
       },
       run: (ctx) => {
         if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
@@ -878,7 +1135,7 @@ export const countersCommand: CommandSpec = {
           cwd: ctx.cwd,
           file,
           workflow: String(ctx.flags.workflow),
-          point: askPoint(String(ctx.flags.point)),
+          point: grantPoint(String(ctx.flags.point)),
           value,
           group,
           allRuns: ctx.flags.allRuns === true,
@@ -907,6 +1164,43 @@ export const countersCommand: CommandSpec = {
         return EXIT.OK;
       },
     },
+    escalate: {
+      summary:
+        "Check distinct manager unstick episodes against bkit.workflows.<workflow>.escalate: exit 0 allowed, exit 1 cap reached (with owner question when ask is true), exit 3 bad status, exit 5 missing setting.",
+      use: "workflow",
+      flags: [FILE_FLAG, WORKFLOW_FLAG],
+      output: {
+        allowed: "true when another manager unstick episode is allowed",
+        route: "escalate | ask-owner | fail",
+        used: "distinct manager unstick episodes in the active workflow run",
+        max: "effective unstick cap including owner grants",
+        remaining: "episodes remaining before the cap",
+        allowance: "base maxEscalate from run limits or package.json",
+        grants: "owner allowance-granted rows for <workflow>.escalate in the active run",
+        ask: "true when escalate.ask is true and the run is not headless",
+        limitsFrom: "run (frozen in workflow-started.limits) | package.json",
+        question: "owner question when route is ask-owner",
+        grantCommand: "ready bkit counters grant command when route is ask-owner",
+      },
+      exitCodes: {
+        [EXIT_NO_STATUS]:
+          "status.jsonl missing, unreadable, invalid NDJSON, or directed-fix row missing episode",
+        [EXIT_MISSING_ESCALATE_SETTING]:
+          "bkit.workflows.<workflow>.escalate is missing or invalid in package.json",
+      },
+      run: (ctx) => {
+        const file = statusFile(ctx);
+        const workflow = escalateWorkflow(String(ctx.flags.workflow));
+        const res = checkEscalateCap({ cwd: ctx.cwd, file, workflow });
+        if (!res.allowed) {
+          ctx.log(
+            `escalate cap reached for ${workflow} (${res.used}/${res.max}); route=${res.route}`,
+          );
+        }
+        ctx.emit({ ...res });
+        return res.allowed ? EXIT.OK : EXIT.NO;
+      },
+    },
     correction: {
       summary:
         "Spend one corrected retry of a rejected sub-step: exit 0 allowed (or a replay of a counted operation), exit 1 the scope's budget is used up. The budget is two per scope in the active run unless a stricter --limit names one.",
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index 0b1f578c8..9e1d83df7 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -7,6 +7,9 @@ import { afterEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
+
+const CLI = path.resolve(__dirname, "../../cli.ts");
 
 const FID = "864-doc-warnings";
 const MONTH = "202611";
@@ -243,4 +246,141 @@ describe("workflows summary documentation warnings", () => {
     expect(ignoreBoth.code).toBe(0);
     expect(read(cwd, SUMMARY)).not.toContain("## Documentation Warnings");
   });
+
+  const invokeCli = (cwd: string, args: string[]) => {
+    const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], { cwd, encoding: "utf-8" });
+    return {
+      code: res.status,
+      out: res.stdout ?? "",
+      err: res.stderr ?? "",
+    };
+  };
+
+  it("managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation", () => {
+    // Case 1: exit 8 handoff preserves lock, session dir, status.jsonl, and error/stderr files byte-for-byte.
+    const cwd8 = repo();
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd8 }).status).toBe(0);
+    write(
+      cwd8,
+      "package.json",
+      JSON.stringify({
+        name: "handoff-fixture",
+        private: true,
+        bkit: {
+          tracker: { default: "none" },
+          workflows: { build: { escalate: { ask: true, maxEscalate: 2 } } },
+        },
+      }),
+    );
+    const common8 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
+      cwd: cwd8,
+      encoding: "utf-8",
+    }).stdout.trim();
+    const sessionDir8 = path.join(common8, "bkit-outbox", "sessions", "20261215T000000Z-aaaa1111");
+    fs.mkdirSync(sessionDir8, { recursive: true });
+    fs.writeFileSync(path.join(sessionDir8, "marker"), "keep-session\n");
+
+    const start8 = invokeCli(cwd8, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--session-dir=${sessionDir8}`,
+    ]);
+    expect(start8.code, start8.err).toBe(0);
+    const lock8 = JSON.parse(start8.out).lock as { token: string; path: string };
+
+    const manageMarker8 = path.join(common8, "bkit-outbox", "manage", "run-1", "active");
+    fs.mkdirSync(path.dirname(manageMarker8), { recursive: true });
+    fs.writeFileSync(manageMarker8, "active\n");
+
+    const errFile8 = path.join(cwd8, LOG, "build-error.md");
+    const stderrFile8 = path.join(cwd8, LOG, "build-stderr.md");
+    const errBytes = "secret-token=ghp_1234567890abcdef1234567890abcdef1234\nraw error\n";
+    const stderrBytes = "raw stderr line\n";
+    fs.writeFileSync(errFile8, errBytes);
+    fs.writeFileSync(stderrFile8, stderrBytes);
+    const statusBefore8 = fs.readFileSync(path.join(cwd8, STATUS));
+    const lockBefore8 = fs.readFileSync(lock8.path);
+
+    const fail8 = invokeCli(cwd8, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--token=${lock8.token}`,
+      `--session-dir=${sessionDir8}`,
+      `--error-file=${errFile8}`,
+      `--stderr-file=${stderrFile8}`,
+      "--next-step=/bkit-debug 864",
+    ]);
+    expect(fail8.code, fail8.err).toBe(8);
+    expect(JSON.parse(fail8.out)).toMatchObject({ handoff: "manager" });
+    expect(fs.existsSync(lock8.path)).toBe(true);
+    expect(fs.readFileSync(lock8.path).equals(lockBefore8)).toBe(true);
+    expect(fs.existsSync(path.join(sessionDir8, "marker"))).toBe(true);
+    expect(fs.readFileSync(path.join(cwd8, STATUS)).equals(statusBefore8)).toBe(true);
+    expect(fs.readFileSync(errFile8, "utf-8")).toBe(errBytes);
+    expect(fs.readFileSync(stderrFile8, "utf-8")).toBe(stderrBytes);
+
+    // Case 2: exit 17 missing escalate setting also preserves lock, session dir, status.jsonl, and error/stderr bytes.
+    const cwd17 = repo();
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: cwd17 }).status).toBe(0);
+    const common17 = spawnSync("git", ["rev-parse", "--path-format=absolute", "--git-common-dir"], {
+      cwd: cwd17,
+      encoding: "utf-8",
+    }).stdout.trim();
+    const sessionDir17 = path.join(
+      common17,
+      "bkit-outbox",
+      "sessions",
+      "20261215T000001Z-bbbb2222",
+    );
+    fs.mkdirSync(sessionDir17, { recursive: true });
+    fs.writeFileSync(path.join(sessionDir17, "marker"), "keep-session\n");
+
+    const start17 = invokeCli(cwd17, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--session-dir=${sessionDir17}`,
+    ]);
+    expect(start17.code, start17.err).toBe(0);
+    const lock17 = JSON.parse(start17.out).lock as { token: string; path: string };
+
+    const manageMarker17 = path.join(common17, "bkit-outbox", "manage", "run-2", "active");
+    fs.mkdirSync(path.dirname(manageMarker17), { recursive: true });
+    fs.writeFileSync(manageMarker17, "active\n");
+
+    const errFile17 = path.join(cwd17, LOG, "build-error.md");
+    const stderrFile17 = path.join(cwd17, LOG, "build-stderr.md");
+    fs.writeFileSync(errFile17, errBytes);
+    fs.writeFileSync(stderrFile17, stderrBytes);
+    const statusBefore17 = fs.readFileSync(path.join(cwd17, STATUS));
+    const lockBefore17 = fs.readFileSync(lock17.path);
+
+    const fail17 = invokeCli(cwd17, [
+      "workflows",
+      "fail",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      `--token=${lock17.token}`,
+      `--session-dir=${sessionDir17}`,
+      `--error-file=${errFile17}`,
+      `--stderr-file=${stderrFile17}`,
+      "--next-step=/bkit-debug 864",
+    ]);
+    expect(fail17.code, fail17.err).toBe(17);
+    expect(fs.existsSync(lock17.path)).toBe(true);
+    expect(fs.readFileSync(lock17.path).equals(lockBefore17)).toBe(true);
+    expect(fs.existsSync(path.join(sessionDir17, "marker"))).toBe(true);
+    expect(fs.readFileSync(path.join(cwd17, STATUS)).equals(statusBefore17)).toBe(true);
+    expect(fs.readFileSync(errFile17, "utf-8")).toBe(errBytes);
+    expect(fs.readFileSync(stderrFile17, "utf-8")).toBe(stderrBytes);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index dde53fe90..94bb75496 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -6123,3 +6123,227 @@ describe("bkit workflows start — the run's progress link", () => {
     expect(friction).toContain("comment-association");
   });
 });
+
+describe("bkit workflows start & fail — manager escalate limits and Failure Path hand-off", () => {
+  const setEscalate = (
+    cwd: string,
+    workflow: string,
+    escalate: { ask: boolean; maxEscalate: number } | undefined,
+  ) => {
+    const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8")) as Record<
+      string,
+      unknown
+    >;
+    const bkit = (pkg.bkit ?? {}) as Record<string, unknown>;
+    const workflows = (bkit.workflows ?? {}) as Record<string, unknown>;
+    if (escalate === undefined) {
+      delete workflows[workflow];
+    } else {
+      workflows[workflow] = {
+        ...((workflows[workflow] as Record<string, unknown> | undefined) ?? {}),
+        escalate,
+      };
+    }
+    bkit.workflows = workflows;
+    pkg.bkit = bkit;
+    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify(pkg, null, 2));
+  };
+
+  const markManaged = (cwd: string, runId = "manage-1") => {
+    const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
+    const marker = path.join(common, "bkit-outbox", "manage", runId, "active");
+    fs.mkdirSync(path.dirname(marker), { recursive: true });
+    fs.writeFileSync(marker, "active\n");
+    return marker;
+  };
+
+  const appendManagerFix = (cwd: string, workflow: string, episode: string) => {
+    fs.appendFileSync(
+      statusOf(cwd),
+      `${JSON.stringify({
+        type: "directed-fix",
+        workflow,
+        at: new Date().toISOString(),
+        by: "manager",
+        words: "unstick worker",
+        episode,
+        step: "build-plan-verify",
+        attempt: 2,
+        why: "fix",
+        commit: "abc1234",
+        files: ["src/a.ts"],
+        fix: "applied fix",
+        resume: "build-plan-verify attempt 3",
+        effortBefore: "medium",
+        effortAfter: "high",
+        modelBefore: "claude-sonnet-5-5",
+        modelAfter: "claude-sonnet-5-5",
+        redTest: "src/a.test.ts",
+      })}\n`,
+    );
+  };
+
+  const startedRow = (cwd: string, workflow: string) =>
+    rows(statusOf(cwd)).find((r) => r.type === "workflow-started" && r.workflow === workflow);
+
+  const frozenEscalateCap = (frozen: Record<string, unknown> | undefined) =>
+    frozen?.maxEscalate ?? frozen?.max;
+
+  it("workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent", async () => {
+    const cwd = repo();
+    setEscalate(cwd, "build", { ask: true, maxEscalate: 3 });
+    const withSetting = await run(cwd, wf("start", "build", `--month=${M}`));
+    expect(withSetting.code, withSetting.err).toBe(0);
+    const buildStarted = startedRow(cwd, "build");
+    const frozen = (buildStarted?.limits as Record<string, Record<string, unknown>> | undefined)?.[
+      "build.escalate"
+    ];
+    expect(frozen).toBeDefined();
+    expect(frozen?.ask).toBe(true);
+    expect(frozenEscalateCap(frozen)).toBe(3);
+
+    const cwdAbsent = repo();
+    setEscalate(cwdAbsent, "plan", undefined);
+    const withoutSetting = await run(cwdAbsent, wf("start", "plan", `--month=${M}`));
+    expect(withoutSetting.code, withoutSetting.err).toBe(0);
+    const planStarted = startedRow(cwdAbsent, "plan");
+    const planLimits = planStarted?.limits as Record<string, unknown> | undefined;
+    expect(planLimits?.["plan.escalate"]).toBeUndefined();
+  });
+
+  it("workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged", async () => {
+    // 1. Managed active run with remaining episodes -> exit 8, handoff: "manager", lock + status intact.
+    const cwd = repo();
+    setEscalate(cwd, "build", { ask: true, maxEscalate: 2 });
+    const started = await run(cwd, wf("start", "build", `--month=${M}`));
+    expect(started.code, started.err).toBe(0);
+    const lock = started.json.lock as { token: string; path: string };
+    markManaged(cwd);
+
+    const managed = await run(
+      cwd,
+      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
+    );
+    expect(managed.code, managed.err).toBe(8);
+    expect(managed.json).toMatchObject({
+      handoff: "manager",
+      used: 0,
+      max: 2,
+      remaining: 2,
+    });
+    expect(typeof managed.json.message).toBe("string");
+    expect(fs.existsSync(lock.path)).toBe(true);
+    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);
+
+    // 2. Managed pre-lock failure (no --token) -> unchanged normal Failure Path (exit 0).
+    const preLock = await run(
+      cwd,
+      wf("fail", "build", `--month=${M}`, "--next-step=/bkit-build 12"),
+    );
+    expect(preLock.code, preLock.err).toBe(0);
+
+    // 3. Unmanaged active run -> unchanged normal Failure Path (exit 0, lock removed, workflow-failed written).
+    const unmanagedCwd = repo();
+    setEscalate(unmanagedCwd, "build", { ask: true, maxEscalate: 2 });
+    const uStart = await run(unmanagedCwd, wf("start", "build", `--month=${M}`));
+    expect(uStart.code, uStart.err).toBe(0);
+    const uLock = uStart.json.lock as { token: string; path: string };
+    const uFail = await run(
+      unmanagedCwd,
+      wf("fail", "build", `--month=${M}`, `--token=${uLock.token}`, "--next-step=/bkit-debug 12"),
+    );
+    expect(uFail.code, uFail.err).toBe(0);
+    expect(fs.existsSync(uLock.path)).toBe(false);
+    expect(rows(statusOf(unmanagedCwd)).some((r) => r.type === "workflow-failed")).toBe(true);
+  });
+
+  it("workflows fail stops with handoff owner and question at cap when ask is true", async () => {
+    const cwd = repo();
+    setEscalate(cwd, "build", { ask: true, maxEscalate: 1 });
+    const started = await run(cwd, wf("start", "build", `--month=${M}`));
+    expect(started.code, started.err).toBe(0);
+    const lock = started.json.lock as { token: string; path: string };
+    appendManagerFix(cwd, "build", "ep-1");
+    markManaged(cwd);
+
+    const atCap = await run(
+      cwd,
+      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
+    );
+    expect(atCap.code, atCap.err).toBe(8);
+    expect(atCap.json).toMatchObject({
+      handoff: "owner",
+      used: 1,
+      max: 1,
+      remaining: 0,
+      ask: true,
+    });
+    expect(typeof atCap.json.question).toBe("string");
+    expect(atCap.json.question.length).toBeGreaterThan(0);
+    expect(typeof atCap.json.grantCommand).toBe("string");
+    expect(atCap.json.grantCommand).toContain("counters grant");
+    expect(atCap.json.grantCommand).toContain("--point=build.escalate");
+    expect(fs.existsSync(lock.path)).toBe(true);
+    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);
+  });
+
+  it("workflows fail enters Failure Path when manager declined or cap used up with ask false", async () => {
+    // 1. Manager declined (--escalate-declined) enters normal Failure Path even when episodes remain.
+    const cwdDeclined = repo();
+    setEscalate(cwdDeclined, "build", { ask: true, maxEscalate: 2 });
+    const start1 = await run(cwdDeclined, wf("start", "build", `--month=${M}`));
+    expect(start1.code, start1.err).toBe(0);
+    const lock1 = start1.json.lock as { token: string; path: string };
+    markManaged(cwdDeclined);
+
+    const declined = await run(
+      cwdDeclined,
+      wf(
+        "fail",
+        "build",
+        `--month=${M}`,
+        `--token=${lock1.token}`,
+        "--next-step=/bkit-debug 12",
+        "--escalate-declined",
+      ),
+    );
+    expect(declined.code, declined.err).toBe(0);
+    expect(fs.existsSync(lock1.path)).toBe(false);
+    expect(rows(statusOf(cwdDeclined)).some((r) => r.type === "workflow-failed")).toBe(true);
+
+    // 2. Cap used up with ask: false enters normal Failure Path.
+    const cwdAskFalse = repo();
+    setEscalate(cwdAskFalse, "build", { ask: false, maxEscalate: 1 });
+    const start2 = await run(cwdAskFalse, wf("start", "build", `--month=${M}`));
+    expect(start2.code, start2.err).toBe(0);
+    const lock2 = start2.json.lock as { token: string; path: string };
+    appendManagerFix(cwdAskFalse, "build", "ep-1");
+    markManaged(cwdAskFalse);
+
+    const exhausted = await run(
+      cwdAskFalse,
+      wf("fail", "build", `--month=${M}`, `--token=${lock2.token}`, "--next-step=/bkit-debug 12"),
+    );
+    expect(exhausted.code, exhausted.err).toBe(0);
+    expect(fs.existsSync(lock2.path)).toBe(false);
+    expect(rows(statusOf(cwdAskFalse)).some((r) => r.type === "workflow-failed")).toBe(true);
+  });
+
+  it("workflows fail exits 17 loudly in managed run when escalate setting is missing", async () => {
+    const cwd = repo();
+    setEscalate(cwd, "build", undefined);
+    const started = await run(cwd, wf("start", "build", `--month=${M}`));
+    expect(started.code, started.err).toBe(0);
+    const lock = started.json.lock as { token: string; path: string };
+    markManaged(cwd);
+
+    const missing = await run(
+      cwd,
+      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
+    );
+    expect(missing.code, missing.err).toBe(17);
+    expect(missing.err).toContain("bkit.workflows.build.escalate");
+    expect(fs.existsSync(lock.path)).toBe(true);
+    expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed")).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index b0e41c569..8b871f796 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -55,7 +55,13 @@ import {
   type StatusRow as HoleRow,
 } from "../../checks/status-holes.js";
 import { getWorkflowsRoot } from "../../shared/package-roots.js";
-import { ASK_POINTS, readBkitConfig } from "../../shared/settings.js";
+import {
+  ASK_POINTS,
+  ESCALATE_WORKFLOWS,
+  readBkitConfig,
+  readEscalateSetting,
+  type EscalateWorkflow,
+} from "../../shared/settings.js";
 import { gradeCompliance } from "../comply.js";
 import { minPushOutside, minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runPushGate } from "../ci/push-gate.js";
@@ -66,6 +72,7 @@ import {
   DEV,
   EXIT,
   git,
+  isManagedRun,
   isSharedBranch,
   parseJson,
   repoRoot,
@@ -179,6 +186,10 @@ import {
 import type { TipsContext } from "../../cli.js";
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
+import {
+  checkEscalateCap,
+  EXIT_MISSING_ESCALATE_SETTING as EXIT_COUNTERS_MISSING_ESCALATE,
+} from "./counters.js";
 import { addAllButCopied, removeWorktree, type RemoveResult } from "./worktrees.js";
 
 /** Sentinels a workflow leaves in its logs folder; either one existing means a handover is due. */
@@ -186,6 +197,8 @@ export const SENTINELS = [".rebase-failed", ".deferred-blocked"] as const;
 
 /** Exit code (start --lock-held): the lock is missing or belongs to another owner. */
 export const EXIT_LOCK_NOT_HELD = 6;
+/** Exit code (fail): managed run hand-off to manager or owner; nothing written or released. */
+export const EXIT_ESCALATE_HANDOFF = 8;
 /** Exit code (handover --push): the branch has an open PR, so nothing was pushed. */
 export const EXIT_OPEN_PR_KEPT = 9;
 /** Exit code (handover, close --flush): a push failed. */
@@ -200,6 +213,8 @@ export const EXIT_NO_INPUT = 13;
 export const EXIT_WRONG_BRANCH = 15;
 /** Exit code (summary): the status file has no run of the workflow. */
 export const EXIT_NO_RUN = 16;
+/** Exit code (fail): managed run missing or invalid bkit.workflows.<workflow>.escalate setting. */
+export const EXIT_MISSING_ESCALATE_SETTING = 17;
 
 // ---------------------------------------------------------------------------
 // Where things live
@@ -564,6 +579,77 @@ async function failVerb(ctx: RunContext): Promise<number> {
   if (nextStep !== undefined && !NEXT_STEP_SHAPE.test(nextStep))
     throw new CommandError(EXIT_NEXT_STEP_REFUSED, "--next-step must be one /bkit-* command line");
 
+  // Managed-run Failure Path hand-off gate: runs before scrubFailureFiles, failState,
+  // probePr, tracker writes, and session removal so exit 8 / 17 leave everything untouched.
+  if (
+    isManagedRun(ctx.cwd) &&
+    ctx.flags.escalateDeclined !== true &&
+    token !== undefined &&
+    fid !== undefined &&
+    (ESCALATE_WORKFLOWS as readonly string[]).includes(workflow)
+  ) {
+    const root = repoRoot(ctx.cwd);
+    const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
+    const fileFlag = str(ctx.flags.file) || undefined;
+    const status = fileFlag
+      ? path.resolve(ctx.cwd, fileFlag)
+      : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
+    if (
+      fs.existsSync(status) &&
+      lastRun(fold(readStatusEvents(status)), workflow)?.status === "IN_PROGRESS"
+    ) {
+      const worktree = path.join(root, ".worktrees", fid);
+      const tree = fs.existsSync(worktree)
+        ? worktree
+        : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
+      let cap: ReturnType<typeof checkEscalateCap>;
+      try {
+        cap = checkEscalateCap({ cwd: tree, file: status, workflow: workflow as EscalateWorkflow });
+      } catch (err) {
+        if (err instanceof CommandError && err.code === EXIT_COUNTERS_MISSING_ESCALATE) {
+          throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, err.message);
+        }
+        throw err;
+      }
+      if (cap.allowed) {
+        const message = `Managed run hand-off: ${cap.remaining} of ${cap.max} manager unstick episodes remain for ${workflow}. Lock and session stay open; report the failing step and error to the manager (re-run with --escalate-declined if the manager declines).`;
+        ctx.log(message);
+        ctx.emit({
+          handoff: "manager",
+          route: "manager-handoff",
+          used: cap.used,
+          max: cap.max,
+          remaining: cap.remaining,
+          allowance: cap.allowance,
+          grants: cap.grants,
+          ask: cap.ask,
+          limitsFrom: cap.limitsFrom,
+          message,
+        });
+        return EXIT_ESCALATE_HANDOFF;
+      }
+      if (cap.ask) {
+        const message = `Managed run unstick cap reached for ${workflow} (${cap.used}/${cap.max}). Lock and session stay open; ask the owner the printed question verbatim, record owner-pause (reason=escalate) and owner-answer (by=owner), then run grantCommand or re-run with --escalate-declined.`;
+        ctx.log(message);
+        ctx.emit({
+          handoff: "owner",
+          route: "ask-owner",
+          used: cap.used,
+          max: cap.max,
+          remaining: 0,
+          allowance: cap.allowance,
+          grants: cap.grants,
+          ask: true,
+          limitsFrom: cap.limitsFrom,
+          question: cap.question,
+          grantCommand: cap.grantCommand,
+          message,
+        });
+        return EXIT_ESCALATE_HANDOFF;
+      }
+    }
+  }
+
   // A refused file is skipped, so the failure below is still recorded and the lock released.
   const { text, refused } = scrubFailureFiles(
     ctx.cwd,
@@ -2750,11 +2836,17 @@ export const workflowsCommand: CommandSpec = {
         if (holeyWarning !== null) ctx.log(holeyWarning);
         let row: Record<string, unknown> | null = null;
         if (!resumed) {
-          // The run's limits, frozen here: `counters route` reads them for the whole run.
+          // The run's limits, frozen here: `counters route` and `counters escalate` read them for the whole run.
           const asks = readBkitConfig(where.tree).asks;
-          const limits = Object.fromEntries(
+          const limits: Record<string, unknown> = Object.fromEntries(
             ASK_POINTS.filter((p) => p.startsWith(`${workflow}.`)).map((p) => [p, asks[p]]),
           );
+          if ((ESCALATE_WORKFLOWS as readonly string[]).includes(workflow)) {
+            const esc = readEscalateSetting(where.tree, workflow as EscalateWorkflow);
+            if (esc.ok) {
+              limits[`${workflow}.escalate`] = { ask: esc.ask, maxEscalate: esc.maxEscalate };
+            }
+          }
           let progress: string | undefined;
           try {
             progress = sessionPublication(ctx.cwd, str(ctx.flags.sessionDir), workflow)?.invocation;
@@ -2865,6 +2957,11 @@ export const workflowsCommand: CommandSpec = {
           type: "string",
           help: "with --post: the issue id when there is no --fid yet",
         },
+        {
+          name: "escalate-declined",
+          type: "boolean",
+          help: "managed run: manager declined unstick or owner chose Stop; bypass hand-off and run the Failure Path",
+        },
         SESSION_DIR_FLAG,
       ],
       output: {
@@ -2890,6 +2987,18 @@ export const workflowsCommand: CommandSpec = {
         labelsWrite:
           "with --post: the label and state write, read fresh from the issue: {done: true, action: labels} | {done: false, action, reason} (write `labels` / `trackerState` via the tracker MCP) | {skipped}",
         sessionRemoved: SESSION_REMOVED_OUTPUT,
+        handoff: "on exit 8: manager | owner",
+        route: "on exit 8: manager-handoff | ask-owner",
+        used: "on exit 8: distinct manager unstick episodes used in the active run",
+        max: "on exit 8: effective manager unstick cap",
+        remaining: "on exit 8: manager unstick episodes remaining",
+        allowance: "on exit 8: base maxEscalate allowance",
+        grants: "on exit 8: owner allowance-granted rows for <workflow>.escalate",
+        ask: "on exit 8: true when escalate.ask is true and the run is not headless",
+        limitsFrom: "on exit 8: run | package.json",
+        question: "on exit 8 (handoff=owner): owner question to ask verbatim",
+        grantCommand: "on exit 8 (handoff=owner): ready bkit counters grant command",
+        message: "on exit 8: self-contained hand-off guidance",
       },
       textOmit: ["row"],
       exitCodes: {
@@ -2898,6 +3007,10 @@ export const workflowsCommand: CommandSpec = {
         [EXIT_SPLIT_BUCKET]: "no --month and the feature has logs in more than one month bucket",
         [EXIT_REMOVE_FAILED]:
           "the lock file is still there after removing it (everything else was done; the comment says so)",
+        [EXIT_ESCALATE_HANDOFF]:
+          "managed run hand-off: lock, session dir, status.jsonl, and error files preserved; follow handoff (manager or owner)",
+        [EXIT_MISSING_ESCALATE_SETTING]:
+          "managed run: bkit.workflows.<workflow>.escalate is missing or invalid in package.json; nothing written",
       },
       run: failVerb,
     },
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index f659be66d..5654b0c84 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -33,6 +33,7 @@ import { readInstallingVersion } from "../../shared/package-json";
 import { getBkitDocsRoot, getPkgRoot, getTemplatesRoot } from "../../shared/package-roots";
 import { BKIT_GATE_CHANGED_SCRIPT, BKIT_GATE_SCRIPTS } from "../manifest";
 import { readBkitConfig } from "../../shared/settings";
+import { runUninstall } from "../../commands/install/uninstall";
 import { hashFile, readBkitVersion, readManagedVersion, writeBkitVersion } from "../version-file";
 import { applyTokens } from "../placeholders";
 import {
@@ -1313,6 +1314,7 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
       challenge: { ask: false, maxAttempts: 2 },
       tests: { ask: false, maxAttempts: 2 },
       holistic: { ask: false, maxAttempts: 2 },
+      escalate: { ask: true, maxEscalate: 2 },
       publish: { remote: true, local: true },
     });
   });
@@ -1321,16 +1323,19 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
     seed({});
     run();
     const workflows = JSON.parse(read()).bkit.workflows;
-    expect(workflows.design).toEqual({ grill: { ask: true, maxTurns: 6 } });
+    const esc = { ask: true, maxEscalate: 2 };
+    expect(workflows.design).toEqual({ grill: { ask: true, maxTurns: 6 }, escalate: esc });
+    expect(workflows.plan).toEqual({ escalate: esc });
     const off = { ask: false, maxAttempts: 2 };
     expect(workflows.build).toMatchObject({
       verify: off,
       holistic: off,
       challenge: off,
       tests: off,
+      escalate: esc,
     });
-    expect(workflows.debug).toEqual({ fix: off, soak: off });
-    expect(workflows.ship).toEqual({ merge: off });
+    expect(workflows.debug).toEqual({ fix: off, soak: off, escalate: esc });
+    expect(workflows.ship).toEqual({ merge: off, escalate: esc });
   });
 
   it("upgrade keeps an existing consumer ask true on non-grill points", () => {
@@ -1345,15 +1350,17 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
     run();
     const workflows = JSON.parse(read()).bkit.workflows;
     const off = { ask: false, maxAttempts: 2 };
+    const esc = { ask: true, maxEscalate: 2 };
     expect(workflows.build).toMatchObject({
       verify: { ask: true, maxAttempts: 3 },
       holistic: off,
       challenge: off,
       tests: off,
+      escalate: esc,
     });
-    expect(workflows.debug).toEqual({ fix: off, soak: off });
-    expect(workflows.ship).toEqual({ merge: { ask: true, maxAttempts: 2 } });
-    expect(workflows.design).toEqual({ grill: { ask: true, maxTurns: 6 } });
+    expect(workflows.debug).toEqual({ fix: off, soak: off, escalate: esc });
+    expect(workflows.ship).toEqual({ merge: { ask: true, maxAttempts: 2 }, escalate: esc });
+    expect(workflows.design).toEqual({ grill: { ask: true, maxTurns: 6 }, escalate: esc });
   });
 
   it("install seeds a build.holistic block and keeps an existing one", () => {
@@ -1379,6 +1386,41 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
     expect(build.verify).toEqual({ ask: false, maxAttempts: 2 });
   });
 
+  it("seeds bkit.workflows.<workflow>.escalate for all five workflows while preserving existing values", async () => {
+    seed({});
+    run();
+    const seeded = JSON.parse(read()).bkit.workflows;
+    for (const wf of ["design", "plan", "build", "debug", "ship"] as const) {
+      expect(seeded[wf]?.escalate).toEqual({ ask: true, maxEscalate: 2 });
+    }
+
+    seed({
+      bkit: {
+        workflows: {
+          plan: { escalate: { ask: false, maxEscalate: 0 } },
+          build: { escalate: { maxEscalate: 4 } },
+        },
+      },
+    });
+    run();
+    const preserved = JSON.parse(read()).bkit.workflows;
+    expect(preserved.plan.escalate).toEqual({ ask: false, maxEscalate: 0 });
+    expect(preserved.build.escalate).toEqual({ ask: true, maxEscalate: 4 });
+    expect(preserved.design.escalate).toEqual({ ask: true, maxEscalate: 2 });
+    expect(preserved.debug.escalate).toEqual({ ask: true, maxEscalate: 2 });
+    expect(preserved.ship.escalate).toEqual({ ask: true, maxEscalate: 2 });
+
+    await runUninstall(["core"], {
+      cwd: process.cwd(),
+      dryRun: false,
+      force: false,
+      nuke: false,
+      yes: true,
+      logPrefix: "[bkit-test]",
+    });
+    expect(JSON.parse(read()).bkit).toBeUndefined();
+  });
+
   it("leaves a non-object nested block alone", () => {
     seed({ bkit: { tracker: { github: "x" } } });
     run();
@@ -1655,7 +1697,10 @@ describe("migrateBkitLayout (via seedCorePackageJsonScripts)", () => {
     const bkit = bkitKey() as Record<string, Record<string, unknown>>;
     expect(bkit.tracker!.default).toBe("github");
     expect(bkit.workflows!.minFreeGb).toBe(12);
-    expect(bkit.workflows!.ship).toEqual({ merge: { ask: false, maxAttempts: 2 } });
+    expect(bkit.workflows!.ship).toEqual({
+      merge: { ask: false, maxAttempts: 2 },
+      escalate: { ask: true, maxEscalate: 2 },
+    });
     expect(bkit.testing!.ciSkipPaths).toEqual([]);
     expect(bkit).not.toHaveProperty("disk");
     expect(touched(run())).toBe(false);
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 4ac7aef81..948575e53 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -36,7 +36,14 @@ import { parseJson, readJsonFile } from "../../shared/json.js";
 import { compareSemver } from "../../shared/bkit-latest.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { detectDepUpdater, type DepUpdater } from "../../shared/dep-updater.js";
-import { ASK_POINTS, CONFIG_DEFAULTS, ciWorkflowPath, limitKey } from "../../shared/settings.js";
+import {
+  ASK_POINTS,
+  CONFIG_DEFAULTS,
+  ESCALATE_WORKFLOWS,
+  SEEDED_ESCALATE_DEFAULTS,
+  ciWorkflowPath,
+  limitKey,
+} from "../../shared/settings.js";
 import { CI_SCRIPT_UNITS } from "../../checks/after/ci-yml.js";
 import {
   getCoreRoot,
@@ -652,7 +659,7 @@ export const SEEDED_BKIT_DEFAULTS: Readonly<Record<string, unknown>> = {
   advisories: { ignore: [] },
 };
 
-/** `{design: {grill: {ask, maxTurns}}, build: {...}, ...}`, from `CONFIG_DEFAULTS.asks`. */
+/** `{design: {grill: ..., escalate: ...}, plan: {escalate: ...}, ...}`, from defaults. */
 function askBlocks(): Record<string, Record<string, Record<string, unknown>>> {
   const out: Record<string, Record<string, Record<string, unknown>>> = {};
   for (const point of ASK_POINTS) {
@@ -660,6 +667,10 @@ function askBlocks(): Record<string, Record<string, Record<string, unknown>>> {
     const d = CONFIG_DEFAULTS.asks[point];
     (out[workflow] ??= {})[name] = { ask: d.ask, [limitKey(point)]: d.max };
   }
+  for (const workflow of ESCALATE_WORKFLOWS) {
+    const d = SEEDED_ESCALATE_DEFAULTS[workflow];
+    (out[workflow] ??= {}).escalate = { ask: d.ask, maxEscalate: d.maxEscalate };
+  }
   return out;
 }
 
diff --git a/.bkit/core/engine/ledgers/status.test.ts b/.bkit/core/engine/ledgers/status.test.ts
index ab1059943..24a65325e 100644
--- a/.bkit/core/engine/ledgers/status.test.ts
+++ b/.bkit/core/engine/ledgers/status.test.ts
@@ -19,6 +19,7 @@ import {
   ledgerEffect,
   ledgerOperation,
   ledgerOperationsFile,
+  managerUnstickEpisodes,
   recordLedgerIntent,
   recordAction,
   recordLedgerOperation,
@@ -1035,4 +1036,103 @@ describe("directed status rows", () => {
     expect(problems.length).toBeGreaterThan(0);
     expect(problems.join("\n")).toContain("by");
   });
+
+  it("managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode", () => {
+    const rows = [
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:00:00Z",
+        ...validOwnerFix,
+        episode: "owner-ep-1",
+      },
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:01:00Z",
+        ...validManagerFix,
+        episode: "ep-1",
+        commit: "aaa1111",
+      },
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        ...validManagerFix,
+        episode: "ep-1",
+        commit: "bbb2222",
+      },
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:03:00Z",
+        ...validManagerFix,
+        episode: "ep-2",
+        commit: "ccc3333",
+      },
+    ];
+    const episodes = managerUnstickEpisodes(rows);
+    expect(episodes).toHaveLength(2);
+    expect(episodes.map((e) => e.episode)).toEqual(["ep-1", "ep-2"]);
+    expect(episodes[0]!.commits).toEqual(["aaa1111", "bbb2222"]);
+    expect(episodes[1]!.commits).toEqual(["ccc3333"]);
+
+    const missingEpisodeRow = {
+      type: "directed-fix",
+      workflow: "build",
+      at: "2026-12-08T10:04:00Z",
+      ...validManagerFix,
+      episode: "",
+    };
+    expect(() => managerUnstickEpisodes([missingEpisodeRow], { strict: true })).toThrow(/episode/i);
+    const { episode: _e, ...noEpisode } = validManagerFix;
+    expect(() =>
+      managerUnstickEpisodes(
+        [{ type: "directed-fix", workflow: "build", at: "2026-12-08T10:05:00Z", ...noEpisode }],
+        { strict: true },
+      ),
+    ).toThrow(/episode/i);
+  });
+
+  it("managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits", () => {
+    const rows = [
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:01:00Z",
+        ...validManagerFix,
+        episode: "ep-multi",
+        commit: "aaa1111",
+        files: "src/a.ts",
+        effortBefore: "medium",
+        effortAfter: "high",
+        modelBefore: "claude-sonnet-5-5",
+        modelAfter: "claude-sonnet-5-5",
+      },
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: "2026-12-08T10:05:00Z",
+        ...validManagerFix,
+        episode: "ep-multi",
+        commit: "bbb2222",
+        files: ["src/a.ts", "src/b.ts"],
+        effortBefore: "high",
+        effortAfter: "xhigh",
+        modelBefore: "claude-sonnet-5-5",
+        modelAfter: "claude-opus-5-5",
+      },
+    ];
+    const episodes = managerUnstickEpisodes(rows);
+    expect(episodes).toHaveLength(1);
+    expect(episodes[0]).toMatchObject({
+      episode: "ep-multi",
+      commits: ["aaa1111", "bbb2222"],
+      files: ["src/a.ts", "src/b.ts"],
+      effortBefore: "medium",
+      effortAfter: "xhigh",
+      modelBefore: "claude-sonnet-5-5",
+      modelAfter: "claude-opus-5-5",
+    });
+  });
 });
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 87dd88b99..24b4013b4 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -518,6 +518,84 @@ export function fold(events: StatusEvent[]): WorkflowRun[] {
 // rows it skips (runtime-resolved, transport-fallback, close-transport, ...).
 export type StatusRow = { type: string } & Record<string, unknown>;
 
+/** One distinct manager unstick episode aggregated from `directed-fix` (`by: "manager"`) rows. */
+export interface UnstickEpisode {
+  episode: string;
+  commits: string[];
+  step: string;
+  why: string;
+  files: string[];
+  effortBefore: string;
+  effortAfter: string;
+  modelBefore: string;
+  modelAfter: string;
+  redTest: string;
+}
+
+const trimmedString = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
+
+const rowFiles = (v: unknown): string[] => {
+  if (Array.isArray(v)) {
+    return v.map(trimmedString).filter((s) => s !== "");
+  }
+  const single = trimmedString(v);
+  return single !== "" ? [single] : [];
+};
+
+/**
+ * Extract distinct manager unstick episodes from `directed-fix` (`by: "manager"`) rows.
+ * Multi-commit episodes collapse by `episode` id in first-seen order, preserving the first
+ * `effortBefore`/`modelBefore`, the last `effortAfter`/`modelAfter`, all commits, and deduped
+ * `files`. Under `strict: true`, throws if a manager `directed-fix` row lacks a non-empty `episode`.
+ */
+export function managerUnstickEpisodes(
+  rows: readonly StatusRow[],
+  opts?: { strict?: boolean },
+): UnstickEpisode[] {
+  const byEpisode = new Map<string, UnstickEpisode>();
+  for (const row of rows) {
+    if (row.type !== "directed-fix" || row.by !== "manager") continue;
+    const episode = trimmedString(row.episode);
+    if (episode === "") {
+      if (opts?.strict) {
+        throw new Error('directed-fix row (by=manager) is missing required non-empty "episode"');
+      }
+      continue;
+    }
+    const commit = trimmedString(row.commit);
+    const files = rowFiles(row.files);
+    const effortBefore = trimmedString(row.effortBefore);
+    const effortAfter = trimmedString(row.effortAfter);
+    const modelBefore = trimmedString(row.modelBefore);
+    const modelAfter = trimmedString(row.modelAfter);
+    const redTest = trimmedString(row.redTest);
+    const existing = byEpisode.get(episode);
+    if (!existing) {
+      byEpisode.set(episode, {
+        episode,
+        commits: commit !== "" ? [commit] : [],
+        step: trimmedString(row.step),
+        why: trimmedString(row.why),
+        files: [...new Set(files)],
+        effortBefore,
+        effortAfter,
+        modelBefore,
+        modelAfter,
+        redTest,
+      });
+    } else {
+      if (commit !== "") existing.commits.push(commit);
+      for (const f of files) {
+        if (!existing.files.includes(f)) existing.files.push(f);
+      }
+      if (effortAfter !== "") existing.effortAfter = effortAfter;
+      if (modelAfter !== "") existing.modelAfter = modelAfter;
+      if (redTest !== "") existing.redTest = redTest;
+    }
+  }
+  return [...byEpisode.values()];
+}
+
 /** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES: ReadonlySet<string> = new Set([
   "decision-counts",
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index dc2c53890..a514fb21c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -119,6 +119,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 4e1d23653..832276256 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -86,6 +86,10 @@ _No tracker connected, skip step._
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index eb7118549..0df552033 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -69,6 +69,10 @@ _No tracker connected, skip step._
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index e83f25dd1..8b8589143 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -69,6 +69,10 @@ _No tracker connected, skip step._
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 7128bad7e..eec996744 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -74,7 +74,11 @@ _No tracker connected, skip step._
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2.
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
 4. Write the run's diff to the file the agent reads (a failure leaves it out):
diff --git a/.bkit/core/engine/shared/settings.test.ts b/.bkit/core/engine/shared/settings.test.ts
index cc4b2f80e..3557e29a8 100644
--- a/.bkit/core/engine/shared/settings.test.ts
+++ b/.bkit/core/engine/shared/settings.test.ts
@@ -14,8 +14,10 @@ import {
   invalidAskSettings,
   invalidAutoCompactWindow,
   invalidBuildPublish,
+  invalidEscalateSettings,
   invalidTaskCaps,
   readBkitConfig,
+  readEscalateSetting,
 } from "./settings";
 import {
   LOCKFILE_REGENERATE,
@@ -503,6 +505,79 @@ describe("readBkitConfig", () => {
       ).toBe(300000);
     }
   });
+
+  it("readEscalateSetting returns ok with ask and maxEscalate when configured", () => {
+    const dir = root(
+      JSON.stringify({
+        bkit: {
+          workflows: {
+            design: { escalate: { ask: true, maxEscalate: 2 } },
+            plan: { escalate: { ask: false, maxEscalate: 3 } },
+            build: { escalate: { ask: true, maxEscalate: 1 } },
+            debug: { escalate: { ask: false, maxEscalate: 4 } },
+            ship: { escalate: { ask: true, maxEscalate: 2 } },
+          },
+        },
+      }),
+    );
+    expect(readEscalateSetting(dir, "design")).toEqual({ ok: true, ask: true, maxEscalate: 2 });
+    expect(readEscalateSetting(dir, "plan")).toEqual({ ok: true, ask: false, maxEscalate: 3 });
+    expect(readEscalateSetting(dir, "build")).toEqual({ ok: true, ask: true, maxEscalate: 1 });
+    expect(readEscalateSetting(dir, "debug")).toEqual({ ok: true, ask: false, maxEscalate: 4 });
+    expect(readEscalateSetting(dir, "ship")).toEqual({ ok: true, ask: true, maxEscalate: 2 });
+    expect(invalidEscalateSettings({ build: { escalate: { ask: true, maxEscalate: 2 } } })).toEqual(
+      [],
+    );
+  });
+
+  it("readEscalateSetting fails loudly with no fallback default when missing or invalid", () => {
+    for (const dir of [
+      root(),
+      root("{nope"),
+      root(JSON.stringify({ bkit: {} })),
+      root(JSON.stringify({ bkit: { workflows: { build: {} } } })),
+      root(JSON.stringify({ bkit: { workflows: { build: { escalate: { ask: true } } } } })),
+      root(JSON.stringify({ bkit: { workflows: { build: { escalate: { maxEscalate: 2 } } } } })),
+      root(
+        JSON.stringify({
+          bkit: { workflows: { build: { escalate: { ask: "yes", maxEscalate: 2 } } } },
+        }),
+      ),
+      root(
+        JSON.stringify({
+          bkit: { workflows: { build: { escalate: { ask: true, maxEscalate: -1 } } } },
+        }),
+      ),
+      root(
+        JSON.stringify({
+          bkit: { workflows: { build: { escalate: { ask: true, maxEscalate: 1.5 } } } },
+        }),
+      ),
+      root(JSON.stringify({ bkit: { workflows: { build: { escalate: "bad" } } } })),
+    ]) {
+      const res = readEscalateSetting(dir, "build");
+      expect(res.ok).toBe(false);
+      expect(JSON.stringify(res)).toContain("bkit.workflows");
+    }
+    expect(
+      invalidEscalateSettings({
+        build: { escalate: { ask: "yes", maxEscalate: -1 } },
+        plan: { escalate: 3 },
+      }),
+    ).toEqual(["plan.escalate", "build.escalate.ask", "build.escalate.maxEscalate"]);
+  });
+
+  it("readEscalateSetting accepts maxEscalate 0 to disable episodes", () => {
+    const dir = root(
+      JSON.stringify({
+        bkit: { workflows: { build: { escalate: { ask: false, maxEscalate: 0 } } } },
+      }),
+    );
+    expect(readEscalateSetting(dir, "build")).toEqual({ ok: true, ask: false, maxEscalate: 0 });
+    expect(
+      invalidEscalateSettings({ build: { escalate: { ask: false, maxEscalate: 0 } } }),
+    ).toEqual([]);
+  });
 });
 
 describe("package manager", () => {
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index 401e8201f..6a42dd833 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -97,6 +97,32 @@ export const ASK_POINTS = [
 ] as const;
 export type AskPoint = (typeof ASK_POINTS)[number];
 
+/** Workflows that carry a `bkit.workflows.<workflow>.escalate` manager-unstick cap. */
+export const ESCALATE_WORKFLOWS = ["design", "plan", "build", "debug", "ship"] as const;
+export type EscalateWorkflow = (typeof ESCALATE_WORKFLOWS)[number];
+export type EscalatePoint = `${EscalateWorkflow}.escalate`;
+
+/** One `bkit.workflows.<workflow>.escalate` block. */
+export interface EscalateSetting {
+  /** Stop and ask the owner at the cap; false = enter Failure Path. Headless never asks. */
+  ask: boolean;
+  /** Maximum distinct manager unstick episodes in one workflow run; 0 disables episodes. */
+  maxEscalate: number;
+}
+
+/** Strict result of reading `bkit.workflows.<workflow>.escalate` (no fallback default). */
+export type EscalateSettingResult =
+  ({ ok: true } & EscalateSetting) | { ok: false; reason: string };
+
+/** Seeded install/upgrade values for `bkit.workflows.<workflow>.escalate` (never a runtime fallback). */
+export const SEEDED_ESCALATE_DEFAULTS: Readonly<Record<EscalateWorkflow, EscalateSetting>> = {
+  design: { ask: true, maxEscalate: 2 },
+  plan: { ask: true, maxEscalate: 2 },
+  build: { ask: true, maxEscalate: 2 },
+  debug: { ask: true, maxEscalate: 2 },
+  ship: { ask: true, maxEscalate: 2 },
+};
+
 /** One `bkit.workflows.<workflow>.<point>` block. */
 export interface AskSetting {
   /** Stop and ask the owner; false = carry on with the recommendation. Headless never asks. */
@@ -260,6 +286,8 @@ const TASK_CAP_KEYS = Object.keys(CONFIG_DEFAULTS.tasks) as (keyof TaskCaps)[];
 
 const validCap = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 1;
 
+const validMaxEscalate = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0;
+
 const validAutoCompactWindow = (v: unknown): v is number =>
   Number.isInteger(v) &&
   (v as number) >= AUTO_COMPACT_WINDOW_MIN &&
@@ -347,6 +375,64 @@ export function invalidAskSettings(workflows: unknown): string[] {
   return bad;
 }
 
+/**
+ * The dotted keys under `bkit.workflows` where a set `<workflow>.escalate` block is invalid:
+ * non-object block, non-boolean `ask`, or `maxEscalate` not an integer >= 0.
+ */
+export function invalidEscalateSettings(workflows: unknown): string[] {
+  const set = record(workflows);
+  const bad: string[] = [];
+  for (const workflow of ESCALATE_WORKFLOWS) {
+    const wfBlock = set[workflow];
+    if (wfBlock === null || typeof wfBlock !== "object" || Array.isArray(wfBlock)) continue;
+    const raw = (wfBlock as Record<string, unknown>).escalate;
+    if (raw === undefined) continue;
+    const point = `${workflow}.escalate`;
+    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
+      bad.push(point);
+      continue;
+    }
+    const block = raw as Record<string, unknown>;
+    if (block.ask !== undefined && typeof block.ask !== "boolean") bad.push(`${point}.ask`);
+    if (block.maxEscalate !== undefined && !validMaxEscalate(block.maxEscalate))
+      bad.push(`${point}.maxEscalate`);
+  }
+  return bad;
+}
+
+/**
+ * Strict reader for `bkit.workflows.<workflow>.escalate` from `root`'s `package.json`.
+ * Never substitutes a fallback default; missing or invalid values return `{ ok: false, reason }`.
+ */
+export function readEscalateSetting(
+  root: string,
+  workflow: EscalateWorkflow,
+): EscalateSettingResult {
+  const key = `bkit.workflows.${workflow}.escalate`;
+  const read = readPackageJson(root);
+  if (!read.ok) {
+    return { ok: false, reason: `${key}: package.json is missing or unreadable` };
+  }
+  const bkit = record(read.pkg.bkit);
+  const workflows = record(bkit.workflows);
+  const wf = workflows[workflow];
+  if (wf === null || typeof wf !== "object" || Array.isArray(wf)) {
+    return { ok: false, reason: `${key}: missing from package.json` };
+  }
+  const raw = (wf as Record<string, unknown>).escalate;
+  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
+    return { ok: false, reason: `${key}: missing or not an object` };
+  }
+  const block = raw as Record<string, unknown>;
+  if (typeof block.ask !== "boolean") {
+    return { ok: false, reason: `${key}.ask: must be a boolean` };
+  }
+  if (!validMaxEscalate(block.maxEscalate)) {
+    return { ok: false, reason: `${key}.maxEscalate: must be an integer >= 0` };
+  }
+  return { ok: true, ask: block.ask, maxEscalate: block.maxEscalate };
+}
+
 /** Every ask point read from `bkit.workflows`; a missing or invalid key takes its default. */
 function askSettings(workflows: Record<string, unknown>): Record<AskPoint, AskSetting> {
   const out = {} as Record<AskPoint, AskSetting>;
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index f5f5fd86d..e8093c9d8 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -145,6 +145,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index e6549eab9..b1e27f684 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -112,6 +112,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 082304c2a..c0cc5b89f 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -95,6 +95,10 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 7703d3fa8..56ee30bf7 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -95,6 +95,10 @@ description: "Plan Feature — Autonomous plan generation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 600f0d5a2..cab262d61 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -100,7 +100,11 @@ description: "Ship Feature — Autonomous merge and archive"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
    <!-- bkit:tracker true end -->
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 7eab1bf1a..66dfa9b6f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -156,3 +156,4 @@
 {"schema":3,"ts":1797214084425,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":13,"lastConfirmed":1797214084425}
 {"schema":3,"ts":1797244251569,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":21,"lastConfirmed":1797244251569}
 {"schema":3,"ts":1797319112919,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":3,"lastConfirmed":1797319112919}
+{"schema":3,"ts":1797371736125,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":16,"lastConfirmed":1797371736125}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 1e4754ab8..2de1e0c6b 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1258,11 +1258,11 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:502`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:506`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-design:214`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
-  - `bkit-plan:224`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-plan:228`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
 
 ```text
@@ -1465,7 +1465,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:668`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:672`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1707,7 +1707,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:668`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:672`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -5926,6 +5926,42 @@ Record the failure, abort any rebase, release the lock
 **If** exit 0 **or** 5 → hold {{held}} → step 2.
 ```
 
+### workflow-failure-handoff-manager
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+```
+
+### workflow-failure-handoff-owner
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow={{workflow}} --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+```
+
+### workflow-failure-handoff-reply
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow={{workflow}} --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+```
+
+### workflow-failure-handoff-missing-setting
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+**If** exit 17 → **STOP** and report the missing escalate setting.
+```
+
 ### workflow-handover-needed
 
 - workflow: where-used
@@ -11171,7 +11207,7 @@ Save the active knowledge rows and decisions for the reviewers, who have no shel
 [commits; docs-commits; workflow-pushes] **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
 **Single-write contract:** Every step before the flush creates no git object. Never route back to the **Failure Path**: log the error and continue to the flush.
 **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-**If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+**Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 **If** `SUMMARY_VERDICT` = FAIL → read `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md` now, because the flush removes the worktree.
 **If** the push failed → do not claim success on the tracker.
 Detect the runtime:
diff --git a/.bkit/version b/.bkit/version
index c1a602886..d856a4387 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "39b03c02fb33e69b77b4e0adc441100701109a1a0e59e2caef5dd48e9c23a57f",
-    ".claude/commands/bkit-debug.md": "78557d0d5886b578224d98a05ad56279c856a3a82e23e0c54108c828ce09daf0",
-    ".claude/commands/bkit-design.md": "c65fbfb12c037667724db18f1690a7e7a8a645bc6a4f1a36b547937c450a66b5",
-    ".claude/commands/bkit-plan.md": "4d80145dc2c8cff0323c54ccb14a964d022db9085254dba3a477d466a3dc98fa",
-    ".claude/commands/bkit-ship.md": "7bda52c94d670b75a5b83dbe663ae6ffbdfd95a23625608dcf2d4ca3aa62d1af",
+    ".claude/commands/bkit-build.md": "b84639ef53cbb91353781cab82c22c460f320858e8ce091c6a8bb22ba89360dc",
+    ".claude/commands/bkit-debug.md": "f6437a7f055fe8984886ace9e7648b9704d2dad01b8dee544e759dba8da8f187",
+    ".claude/commands/bkit-design.md": "1ded194a710c1ed80cf26afd56c5fea8323d1568d15ccce2fcc8a1ed915a592a",
+    ".claude/commands/bkit-plan.md": "65e1dfd84104b660cefe830dbe053dbc73037d4e452abd47216cf6bdee78cf2c",
+    ".claude/commands/bkit-ship.md": "8d070962e7a234ada9da6bd97dc5760364911ba0803cd3ca7850640ab2c10804",
     ".claude/agents/bkit-build-challenge-1.md": "4ac63f52402cdbdd2a179bf0c9a5105b0d50a2bf9ae9ef0c784be2c672ef816a",
     ".claude/agents/bkit-build-challenge-2.md": "6a6014f77125017d4affe1e69e3f0b4341043da78f720897f3ff26dd2f7d9311",
     ".claude/agents/bkit-build-install-skills.md": "68ba8b4919c8c6a021a9a36f10675532c9bd9f24c0910bac2fae060ec778616c",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "8f7f9abc0a968793d70410a9b273d99d457b7d733e3e3d8b64208248182e716e",
-    ".cursor/commands/bkit-debug.md": "66505a8cb93e14706b5f9eca31a6c6595b394d3c8a424a2d1c26519425153813",
-    ".cursor/commands/bkit-design.md": "f727271f92fa4c09d1886566dec804105dfcad7de97e160704c62bb3f26b83e8",
-    ".cursor/commands/bkit-plan.md": "23d431c829319a86d8134e71b8b85cbee1436bb25f54c691ee2d4819e4ab1c3b",
-    ".cursor/commands/bkit-ship.md": "e613df5a04a89488aafa4eab07c5d745219892740841c67a4147128361f40a65",
+    ".cursor/commands/bkit-build.md": "fbe4262d3b735bd5b58dbd6cfc7ac1d83de7f36cf80111a7bd7aaf3566f6c1d2",
+    ".cursor/commands/bkit-debug.md": "d9ad26b93bec8cb86794c28ff8ed7467b6f61db49425c68732a1a77655ddca76",
+    ".cursor/commands/bkit-design.md": "06a289c6ba63abf2a58e11ddd11b551c392a71fc2a8101c1bfeac68ee12cf7f4",
+    ".cursor/commands/bkit-plan.md": "86780c6ff30d8edc89317a11ae829fda5e8eeb6bfd0281a196d35cf6962956ed",
+    ".cursor/commands/bkit-ship.md": "2fd39382a57ef34a8016b915cfc39b5214ad49cd6c265de4a2ea2660cd86a036",
     ".cursor/agents/bkit-build-challenge-1.md": "2ff3ebbf85be59ad4c1ffda3ccc3c576c064e24f9314fd8d67e4676a43fd5d1e",
     ".cursor/agents/bkit-build-challenge-2.md": "4e54ba1da9af0c65cadd41005c2760f9041b93ce85f0aa1743f4de72a8da8bd8",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -102,18 +102,18 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "00616a4c2878a4578ccb1857583bb6168d400678e4b76dcfe6d7cb6ee5217c5f",
-    ".opencode/commands/bkit-debug.md": "3334335e29fdfa2ba5c2512ce6b205ac86bad85c279658b78ddb2d53ebb16070",
-    ".opencode/commands/bkit-design.md": "3875ab5922abc610e4872b0983cedf926d5944554bb9874720dbef326446386e",
-    ".opencode/commands/bkit-plan.md": "335a083589d90051d294eee99914fbf6550f65ca53189a54676445d488ea3a0e",
-    ".opencode/commands/bkit-ship.md": "c9261b6ad2973d2049833e2fbb91efc7254db3052dfa23899809a26d4636e2fe",
+    ".opencode/commands/bkit-build.md": "6900513ac405041146795ed067ee5b4183c311abcb960af81930b1caf20c5293",
+    ".opencode/commands/bkit-debug.md": "de7fd8a0f97ee5588ddbfd77b90f646c66651d42fa5eeca02f9996acc6ba9ae3",
+    ".opencode/commands/bkit-design.md": "cfcf9fa0a1fb7c8b570cdd4e46283b1ed3cac3e792e8fc1a9b5f607bcbca847d",
+    ".opencode/commands/bkit-plan.md": "c4ba566b4d3323ee79cadf95cbe1a37c1238a91a69f59e36b7f5d1d6a4b23f07",
+    ".opencode/commands/bkit-ship.md": "3186aa0b5e54053d3552b76bcb3f141411f33e79a822e78e3c9ea6807310684a",
     ".claude/agents/bkit-design-spike.md": "6acfabe57fef9612a88771edd8f67d1008e7845e33da44f4097d39af4296b7c2",
     ".cursor/agents/bkit-design-spike.md": "29ce7e3ea5335b3a2e3bdc90e977db80e918d879877bb12d989347a06d1588e8",
     ".opencode/agents/bkit-design-spike.md": "448f0549c2b7df3e046f76738bbcb65f6905df49d952944a85f111b44ab29388",
     ".claude/agents/bkit-build-plan-current.md": "b48763627fe80d43765bc372e009a7e9b908423db97e91ec92f8da4dfa0eb726",
     ".cursor/agents/bkit-build-plan-current.md": "07084679e94dabb3a141711356c7fd684a913f0b5c40966d5a8b834b29a0e6a3",
     ".opencode/agents/bkit-build-plan-current.md": "d5ceff3e24e270b9175111edfd0aae58ba3a0a9b4754100a2595d54ed0aaf51f",
-    "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
+    "package.json": "46f5133950ff030d1048c10d1b8d3fa08c4ce6f81f2826540881406b990d2981",
     ".codex/agents/bkit-build-challenge-1.toml": "7dc2d9852b5196dd5b348b8e2848945c4f6d254c3b352469007eb20a95c2b683",
     ".codex/agents/bkit-build-challenge-2.toml": "069cefc09b2b8f2a70b65feb961f322ccb1e53b9752e814494690eac7c3feaa8",
     ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "bfe9c426086773fb47bb6188702738536afe160d65c53441559b47e95ed2ba77",
+    ".bkit/cli.md": "26790a9667b3da95e1124649f3ded4cb4adc4c477acce8c1846a315537480f41",
     ".claude/agents/bkit-build-plan-tests.md": "dd40c5151e992e75a24e54b92fa071becbe8f81bb96efa2a42fb5a6073b6d39a",
     ".cursor/agents/bkit-build-plan-tests.md": "eda8dbf492dfd98e1680be019bf5d77c106c25dfe8d07faa866c42e48737700e",
     ".opencode/agents/bkit-build-plan-tests.md": "0b01284f9662793accc1d0f5e4186e8157aae4321f2f00cee8fb570836d8624c",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 894a53f8a..eafece407 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -128,6 +128,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 9821a0393..9b51e2b04 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -95,6 +95,10 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index c78482725..81f3cc506 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -78,6 +78,10 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index c2c3aae61..30f40f521 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -78,6 +78,10 @@ description: "Plan Feature — Autonomous plan generation"
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 5da69c0ba..54443d844 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -83,7 +83,11 @@ description: "Ship Feature — Autonomous merge and archive"
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
 4. Write the run's diff to the file the agent reads (a failure leaves it out):
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 99294c824..3c8b9948e 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -127,6 +127,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 094e5090e..691fa5a96 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -94,6 +94,10 @@ Debug Feature — Autonomous diagnosis and remediation
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index bfc3d51e4..5590e5cd4 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -77,6 +77,10 @@ Design Feature — Autonomous design phase
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index c1805579b..1170e4322 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -77,6 +77,10 @@ Plan Feature — Autonomous plan generation
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index b0ab626f5..06422102c 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -82,7 +82,11 @@ Ship Feature — Autonomous merge and archive
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
 4. Write the run's diff to the file the agent reads (a failure leaves it out):
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index b7820f455..800fc1037 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -131,6 +131,10 @@ Drop `--next-step` when `NEXT_STEP` is not held.
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/build-error.md" --stderr-file="{LOG_DIR}/build-stderr.md" --next-step="{NEXT_STEP}" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=build --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
    - **Else** → step 6.
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 26876783f..6a4b4429c 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -98,6 +98,10 @@ $ARGUMENTS
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --max-exceeded {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/debug-error.md" --stderr-file="{LOG_DIR}/debug-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 6.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index e818974fa..8507b63fe 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -81,6 +81,10 @@ $ARGUMENTS
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/design-error.md" --stderr-file="{LOG_DIR}/design-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 6c3cb5239..89748461f 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -81,6 +81,10 @@ $ARGUMENTS
    "{BKIT}" workflows fail --post --issue="{ISSUE_ID}" --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} {LABEL_FLAGS} --step-number={N} --step-title="{Step Name}" --sub-step={M} --error-file="{LOG_DIR}/plan-error.md" --stderr-file="{LOG_DIR}/plan-stderr.md" --session-dir="{SESSION_DIR}"
    ```
    Route:
+   - **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   - **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+     - After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=plan --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   - **If** exit 17 → **STOP** and report the missing escalate setting.
    - **If** exit 0 **or** 5 → hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE` → step 2.
    - **Else** → step 4.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 46c14bebc..85e589d6b 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -86,7 +86,11 @@ $ARGUMENTS
    Drop `--next-step` when `NEXT_STEP` is not held.
    Hold `handoverNeeded` as `HANDOVER_NEEDED`, `labels` as `LABELS` and `trackerState` as `TRACKER_STATE`.
    **If** exit 6 (`--next-step` refused before any write) → clear `NEXT_STEP`, run the block again without `--next-step`, then route on that exit.
-   **If** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
+   **If** exit 8 **and** `handoff` = manager → **STOP** and report `message` to the manager, or re-run with `--escalate-declined` on decline.
+   **If** exit 8 **and** `handoff` = owner → ask `question` verbatim using the available host question tool when permitted, or intact plain text, then record the wait with `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=escalate` → end turn → wait for the answer.
+   After the owner replies, record `"{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer --field=by=owner`, then run `grantCommand` on allow or re-run with `--escalate-declined` on stop.
+   **If** exit 17 → **STOP** and report the missing escalate setting.
+   **Else if** exit non-zero → log `Lock removal failed` with the printed `lock` to stderr, then continue.
 2. **Skip if** `ISSUE_ID` empty. **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 3. **If** `HANDOVER_NEEDED` = true → step 4. **Else** → step 5.
 4. Write the run's diff to the file the agent reads (a failure leaves it out):
diff --git a/DETAILS.md b/DETAILS.md
index 4744ba3d7..d2de14010 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,21 +347,21 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2511 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2526 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|481| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|577| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
+  n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|170| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|98| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|97| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
diff --git a/dist/checks/before/index.js b/dist/checks/before/index.js
index 6bfe1e26f..ea7b20cdb 100644
--- a/dist/checks/before/index.js
+++ b/dist/checks/before/index.js
@@ -14,7 +14,7 @@
 //   parsePlanBlocks       — from commands/workflow/plan-blocks.ts (a plan's group and task blocks)
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { readBkitConfig } from "../../shared/settings.js";
-import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectInvalidAutoCompactWindow, detectBuildPublish, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
+import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectInvalidAutoCompactWindow, detectInvalidEscalateSettings, detectBuildPublish, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
 import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCloudBootstrapFingerprintMissing, detectTier2JsonDrift, detectTier2TextDrift, } from "./files.js";
 import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
 import { detectContextFetchContextMissing, detectContextFetchMissing, detectContextFetchProvisionMissing, detectContextFetchSourceNotEnabled, detectContextFetchUnbounded, } from "./context-fetch.js";
@@ -102,6 +102,9 @@ export function runPreflight(modules, cwd = process.cwd(), installingVersion, is
     const invalidAsks = detectInvalidAskSettings(cwd);
     if (invalidAsks)
         advisories.push(invalidAsks);
+    const invalidEscalate = detectInvalidEscalateSettings(cwd);
+    if (invalidEscalate)
+        advisories.push(invalidEscalate);
     const unmarkedPlans = detectUnmarkedPlans(cwd);
     if (unmarkedPlans)
         advisories.push(unmarkedPlans);
diff --git a/dist/checks/before/repo.js b/dist/checks/before/repo.js
index 1652d2ba8..23d889383 100644
--- a/dist/checks/before/repo.js
+++ b/dist/checks/before/repo.js
@@ -5,7 +5,7 @@ import * as path from "node:path";
 import { spawnSync } from "node:child_process";
 import { parsePlanBlocks } from "../../commands/workflow/plan-blocks.js";
 import { parseJson, readJsonFile } from "../../shared/json.js";
-import { ASK_POINTS, AUTO_COMPACT_WINDOW_MAX, AUTO_COMPACT_WINDOW_MIN, CONFIG_DEFAULTS, invalidAskSettings, invalidAutoCompactWindow, invalidBuildPublish, invalidTaskCaps, limitKey, readBkitConfig, } from "../../shared/settings.js";
+import { ASK_POINTS, AUTO_COMPACT_WINDOW_MAX, AUTO_COMPACT_WINDOW_MIN, CONFIG_DEFAULTS, ESCALATE_WORKFLOWS, SEEDED_ESCALATE_DEFAULTS, invalidAskSettings, invalidAutoCompactWindow, invalidBuildPublish, invalidEscalateSettings, invalidTaskCaps, limitKey, readBkitConfig, } from "../../shared/settings.js";
 import { isCloudOrCi } from "./env.js";
 // ---------------------------------------------------------------------------
 // Blocker detectors
@@ -226,6 +226,30 @@ export function detectInvalidAskSettings(cwd) {
         action: `Fix or delete each in package.json: ${[...new Set(defaults)].join(", ")}.`,
     };
 }
+/**
+ * Advisory when a `bkit.workflows.<workflow>.escalate` block holds a non-object, a non-boolean
+ * `ask`, or a `maxEscalate` that is not a whole number of 0 or more. Managed runs fail loudly on
+ * invalid or missing escalate settings rather than falling back to a default.
+ */
+export function detectInvalidEscalateSettings(cwd) {
+    const workflows = bkitWorkflows(cwd);
+    if (workflows === null)
+        return null;
+    const bad = invalidEscalateSettings(workflows);
+    if (bad.length === 0)
+        return null;
+    const fixes = bad.map((k) => {
+        const wf = ESCALATE_WORKFLOWS.find((w) => k === `${w}.escalate` || k.startsWith(`${w}.escalate.`));
+        const d = SEEDED_ESCALATE_DEFAULTS[wf];
+        return `\`bkit.workflows.${wf}.escalate\` (e.g. \`{ "ask": ${d.ask}, "maxEscalate": ${d.maxEscalate} }\`)`;
+    });
+    return {
+        id: "bkit-escalate-settings-invalid",
+        severity: "advisory",
+        detect: `package.json ${bad.map((k) => `\`bkit.workflows.${k}\``).join(", ")} is not valid (\`ask\` takes true or false, \`maxEscalate\` a whole number of 0 or more), so managed runs will fail loudly.`,
+        action: `Fix each in package.json: ${[...new Set(fixes)].join(", ")}.`,
+    };
+}
 const PLAN_FILE = /^(.+)-plan\.md$/;
 /** The FID's `docs/plans/{month}/logs/{FID}/status.jsonl` holds a ship `workflow-done` row. */
 function fidShipped(monthDir, fid) {
diff --git a/dist/commands/lib.js b/dist/commands/lib.js
index c02a5cefa..bb5f56a44 100644
--- a/dist/commands/lib.js
+++ b/dist/commands/lib.js
@@ -937,6 +937,30 @@ export function outboxRoot(cwd) {
     const common = git(cwd, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
     return common ? path.join(common, "bkit-outbox") : null;
 }
+/** Whether any manage run left an `active` marker under `<outboxRoot>/manage/*\/active` (fail-closed). */
+export function isManagedRun(cwd) {
+    const outbox = outboxRoot(cwd);
+    if (outbox === null)
+        return false;
+    const dir = path.join(outbox, "manage");
+    let parents;
+    try {
+        parents = fs.readdirSync(dir);
+    }
+    catch {
+        return false;
+    }
+    for (const parent of parents) {
+        try {
+            if (fs.lstatSync(path.join(dir, parent, "active"), { throwIfNoEntry: false }))
+                return true;
+        }
+        catch {
+            return true;
+        }
+    }
+    return false;
+}
 /** An outbox path as a committed record names it: relative to the main checkout, never a home path. */
 export function outboxRel(cwd, file) {
     const root = outboxRoot(cwd);
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index f7853320e..816a02c96 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -10,8 +10,8 @@
 //            0 is a legal answer (that step simply has not run).
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, lastDoneStepAllRuns, repeatStrategy, runNumber, statusTimestamp, } from "../../ledgers/status.js";
-import { ASK_POINTS, readBkitConfig, } from "../../shared/settings.js";
+import { activeDoneSteps, activeDoneStepsSinceClean, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, lastDoneStepAllRuns, managerUnstickEpisodes, repeatStrategy, runNumber, statusTimestamp, } from "../../ledgers/status.js";
+import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { fixTestStep, gatedCheckStep, LOOPS } from "./loops.js";
 import { checkoutOf, SOURCE_PATHS, supersededDecisionNumber } from "./open-decision.js";
@@ -46,6 +46,23 @@ export function askSetting(cwd, point) {
 }
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
+/** Exit code: `bkit.workflows.<workflow>.escalate` is missing or invalid in package.json. */
+export const EXIT_MISSING_ESCALATE_SETTING = 5;
+const ESCALATE_POINTS = ESCALATE_WORKFLOWS.map((w) => `${w}.escalate`);
+const isEscalatePoint = (name) => ESCALATE_POINTS.includes(name);
+function escalateWorkflow(name) {
+    if (!ESCALATE_WORKFLOWS.includes(name)) {
+        throw new CommandError(EXIT.USAGE, `unknown workflow ${name}; known: ${ESCALATE_WORKFLOWS.join(", ")}`);
+    }
+    return name;
+}
+function grantPoint(name) {
+    if (isEscalatePoint(name))
+        return name;
+    if (ASK_POINTS.includes(name))
+        return name;
+    throw new CommandError(EXIT.USAGE, `unknown point ${name}; known: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(", ")}`);
+}
 const nonNegativeInt = (v, flag) => {
     const s = String(v ?? "");
     if (!/^[0-9]+$/.test(s)) {
@@ -103,6 +120,141 @@ export function frozenAskSetting(file, workflow, point) {
         ? { ask, max: max }
         : undefined;
 }
+/** The workflow's `escalate` limit as frozen in its active `workflow-started` row's `limits`. */
+export function frozenEscalateSetting(file, workflow) {
+    const limits = activeRunStart(file, workflow)?.limits;
+    const point = `${workflow}.escalate`;
+    const frozen = limits !== null && typeof limits === "object"
+        ? limits[point]
+        : undefined;
+    if (frozen === null || typeof frozen !== "object")
+        return undefined;
+    const rec = frozen;
+    const cap = rec.maxEscalate ?? rec.max;
+    return typeof rec.ask === "boolean" && Number.isInteger(cap) && cap >= 0
+        ? { ask: rec.ask, maxEscalate: cap }
+        : undefined;
+}
+function tsCompare(a, b) {
+    const sa = String(a ?? "");
+    const sb = String(b ?? "");
+    const ma = Date.parse(sa);
+    const mb = Date.parse(sb);
+    if (!Number.isNaN(ma) && !Number.isNaN(mb))
+        return ma - mb;
+    return sa.localeCompare(sb);
+}
+/** Rows of `workflow`'s active run, scoped by `at >= started.at` for merge=union status logs. */
+function activeEscalateRunRows(rows, workflow) {
+    const started = rows
+        .filter((r) => r.type === "workflow-started" && r.workflow === workflow)
+        .sort((a, b) => tsCompare(a.at, b.at))
+        .at(-1);
+    if (!started) {
+        return rows.filter((r) => r.workflow === undefined || r.workflow === workflow);
+    }
+    return rows.filter((r) => tsCompare(r.at, started.at) >= 0 && (r.workflow === undefined || r.workflow === workflow));
+}
+/** Format the owner question when the manager unstick cap is reached and `ask` is true. */
+export function formatEscalateOwnerQuestion(o) {
+    return [
+        `Manager unstick cap reached for ${o.workflow} (${o.used}/${o.max} distinct manager episodes used).`,
+        `A) Grant another unstick allowance — run \`${o.grantCommand}\` and hand control back to the manager.`,
+        `B) Stop — enter the Failure Path and close this run as failed.`,
+        `Recommended: A) Grant another unstick allowance — lets the manager unstick the worker once more without tearing down the run.`,
+        `Default if unanswered: wait for your reply.`,
+        `A reply that names a letter (\`B\`, \`B)\` or \`B) {option}\`) means the option that letter labels.`,
+    ].join("\n");
+}
+/**
+ * Check a workflow run's distinct manager unstick episodes against `bkit.workflows.<workflow>.escalate`
+ * (preferring the frozen `workflow-started.limits` entry). Throws `EXIT_NO_STATUS` on missing/malformed
+ * status or missing `episode`, and `EXIT_MISSING_ESCALATE_SETTING` when the setting is absent/invalid.
+ */
+export function checkEscalateCap(o) {
+    if (!fs.existsSync(o.file)) {
+        throw new CommandError(EXIT_NO_STATUS, `${o.file} does not exist`);
+    }
+    const rows = readStatusRows(o.file);
+    const activeRows = activeEscalateRunRows(rows, o.workflow);
+    let used;
+    try {
+        used = managerUnstickEpisodes(activeRows, { strict: true }).length;
+    }
+    catch (err) {
+        throw new CommandError(EXIT_NO_STATUS, err instanceof Error ? err.message : String(err));
+    }
+    const frozen = frozenEscalateSetting(o.file, o.workflow);
+    let setting;
+    let limitsFrom;
+    if (frozen !== undefined) {
+        setting = frozen;
+        limitsFrom = "run";
+    }
+    else {
+        const read = readEscalateSetting(checkoutRoot(o.cwd), o.workflow);
+        if (!read.ok) {
+            throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, read.reason);
+        }
+        setting = { ask: read.ask, maxEscalate: read.maxEscalate };
+        limitsFrom = "package.json";
+    }
+    const point = `${o.workflow}.escalate`;
+    const grants = activeRows.filter((r) => r.type === ALLOWANCE_ROW && r.workflow === o.workflow && r.point === point).length;
+    const allowance = setting.maxEscalate;
+    const max = allowance > 0 ? allowance * (1 + grants) : grants;
+    const remaining = Math.max(0, max - used);
+    const allowed = used < max;
+    const ask = setting.ask && !headlessRun(o.cwd);
+    const route = allowed
+        ? "escalate"
+        : ask
+            ? "ask-owner"
+            : "fail";
+    if (route === "ask-owner") {
+        const grantCommand = `bkit counters grant --name=ESCALATE --file=${o.file} --workflow=${o.workflow} --point=${point} --value=${used}`;
+        return {
+            allowed,
+            route,
+            used,
+            max,
+            remaining,
+            allowance,
+            grants,
+            ask,
+            limitsFrom,
+            question: formatEscalateOwnerQuestion({ workflow: o.workflow, used, max, grantCommand }),
+            grantCommand,
+        };
+    }
+    return {
+        allowed,
+        route,
+        used,
+        max,
+        remaining,
+        allowance,
+        grants,
+        ask,
+        limitsFrom,
+    };
+}
+/**
+ * Whether the owner (never `by: "manager"`) answered an `owner-pause` (`reason: "escalate"`)
+ * strictly after that pause and strictly after any prior `allowance-granted` row for `point`.
+ */
+function continuedByOwnerEscalate(file, workflow, point) {
+    const rows = readStatusRows(file);
+    const run = activeEscalateRunRows(rows, workflow);
+    const lastPause = lastIndex(run, (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate");
+    if (lastPause < 0)
+        return false;
+    const lastGrant = lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point);
+    const lastOwnerAnswer = lastIndex(run, (r) => r.type === "owner-answer" &&
+        r.workflow === workflow &&
+        (r.by === undefined || r.by === "owner"));
+    return lastOwnerAnswer > lastPause && lastOwnerAnswer > lastGrant;
+}
 /** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
 function typedRowCount(file, workflow, type) {
     const rows = readStatusRows(file);
@@ -472,6 +624,45 @@ function limitOf(o) {
  * grants nothing, so a repeat call after a grant grants nothing again.
  */
 export function grantLoopAllowance(o) {
+    if (isEscalatePoint(o.point)) {
+        const wf = o.point.slice(0, -".escalate".length);
+        const frozen = frozenEscalateSetting(o.file, wf);
+        let setting;
+        if (frozen !== undefined) {
+            setting = frozen;
+        }
+        else {
+            const read = readEscalateSetting(checkoutRoot(o.cwd), wf);
+            if (!read.ok) {
+                throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, read.reason);
+            }
+            setting = { ask: read.ask, maxEscalate: read.maxEscalate };
+        }
+        const rows = readStatusRows(o.file);
+        const scoped = o.allRuns === true ? rows : activeEscalateRunRows(rows, o.workflow);
+        const grants = scoped.filter((r) => r.type === ALLOWANCE_ROW && r.workflow === o.workflow && r.point === o.point).length;
+        const allowance = setting.maxEscalate;
+        const max = allowance > 0 ? allowance * (1 + grants) : grants;
+        const owned = !headlessRun(o.cwd) && continuedByOwnerEscalate(o.file, o.workflow, o.point);
+        if (!owned)
+            return { granted: false, reason: "owner-answer-required", max, grants };
+        if (o.value < max)
+            return { granted: false, reason: "below-limit", max, grants };
+        fs.appendFileSync(o.file, appendLine({
+            type: ALLOWANCE_ROW,
+            workflow: o.workflow,
+            at: statusTimestamp(),
+            point: o.point,
+            value: o.value,
+        }));
+        const increment = allowance > 0 ? allowance : 1;
+        return {
+            granted: true,
+            reason: null,
+            max: max + increment,
+            grants: grants + 1,
+        };
+    }
     const limit = limitOf({
         cwd: o.cwd,
         point: o.point,
@@ -642,7 +833,7 @@ export const countersCommand = {
             },
         },
         grant: {
-            summary: "Give one loop one more full allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, or ask off or headless with no owner answer).",
+            summary: "Give one loop or manager unstick cap one more allowance after the owner chose to continue at its used-up limit: exit 0 granted, exit 1 not (below the limit, ask off or headless with no owner answer, or missing owner answer for escalate).",
             use: "workflow",
             flags: [
                 ...VALUE_FLAGS,
@@ -650,12 +841,12 @@ export const countersCommand = {
                     name: "point",
                     type: "string",
                     required: true,
-                    help: `the loop's ask point: ${ASK_POINTS.join(" | ")}`,
+                    help: `the loop's ask point or escalate point: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(" | ")}`,
                 },
             ],
             output: {
                 granted: "true when an allowance-granted row was appended",
-                reason: "why nothing was granted: below-limit | ask-off (ask = false, or headless); null when granted",
+                reason: "why nothing was granted: below-limit | ask-off (ask = false, or headless) | owner-answer-required; null when granted",
                 value: "the counter compared",
                 max: "the limit after the grant",
                 grants: "allowance-granted rows for the point (and --group) after the grant",
@@ -663,6 +854,7 @@ export const countersCommand = {
             exitCodes: {
                 [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, or not valid NDJSON",
                 [EXIT_NO_OWN_ROW]: "--of=<step>:current counted 0: the step's own row is missing",
+                [EXIT_MISSING_ESCALATE_SETTING]: "bkit.workflows.<workflow>.escalate is missing or invalid in package.json",
             },
             run: (ctx) => {
                 if (ctx.flags.file === undefined || ctx.flags.workflow === undefined)
@@ -676,7 +868,7 @@ export const countersCommand = {
                     cwd: ctx.cwd,
                     file,
                     workflow: String(ctx.flags.workflow),
-                    point: askPoint(String(ctx.flags.point)),
+                    point: grantPoint(String(ctx.flags.point)),
                     value,
                     group,
                     allRuns: ctx.flags.allRuns === true,
@@ -703,6 +895,38 @@ export const countersCommand = {
                 return EXIT.OK;
             },
         },
+        escalate: {
+            summary: "Check distinct manager unstick episodes against bkit.workflows.<workflow>.escalate: exit 0 allowed, exit 1 cap reached (with owner question when ask is true), exit 3 bad status, exit 5 missing setting.",
+            use: "workflow",
+            flags: [FILE_FLAG, WORKFLOW_FLAG],
+            output: {
+                allowed: "true when another manager unstick episode is allowed",
+                route: "escalate | ask-owner | fail",
+                used: "distinct manager unstick episodes in the active workflow run",
+                max: "effective unstick cap including owner grants",
+                remaining: "episodes remaining before the cap",
+                allowance: "base maxEscalate from run limits or package.json",
+                grants: "owner allowance-granted rows for <workflow>.escalate in the active run",
+                ask: "true when escalate.ask is true and the run is not headless",
+                limitsFrom: "run (frozen in workflow-started.limits) | package.json",
+                question: "owner question when route is ask-owner",
+                grantCommand: "ready bkit counters grant command when route is ask-owner",
+            },
+            exitCodes: {
+                [EXIT_NO_STATUS]: "status.jsonl missing, unreadable, invalid NDJSON, or directed-fix row missing episode",
+                [EXIT_MISSING_ESCALATE_SETTING]: "bkit.workflows.<workflow>.escalate is missing or invalid in package.json",
+            },
+            run: (ctx) => {
+                const file = statusFile(ctx);
+                const workflow = escalateWorkflow(String(ctx.flags.workflow));
+                const res = checkEscalateCap({ cwd: ctx.cwd, file, workflow });
+                if (!res.allowed) {
+                    ctx.log(`escalate cap reached for ${workflow} (${res.used}/${res.max}); route=${res.route}`);
+                }
+                ctx.emit({ ...res });
+                return res.allowed ? EXIT.OK : EXIT.NO;
+            },
+        },
         correction: {
             summary: "Spend one corrected retry of a rejected sub-step: exit 0 allowed (or a replay of a counted operation), exit 1 the scope's budget is used up. The budget is two per scope in the active run unless a stricter --limit names one.",
             use: "workflow",
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 53dfb8a86..46ed34720 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -28,13 +28,13 @@ import { isAdvisorySuppressed } from "../../checks/after/suppression.js";
 import { listUnfilledProjectDocs } from "../../checks/after/tools.js";
 import { check as checkCompleteness, deriveContract, parseRows, readCompleteness, } from "../../checks/status-holes.js";
 import { getWorkflowsRoot } from "../../shared/package-roots.js";
-import { ASK_POINTS, readBkitConfig } from "../../shared/settings.js";
+import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
 import { gradeCompliance } from "../comply.js";
 import { minPushOutside, minPushPathspecs } from "../ci/ci.js";
 import { requiredPushGate, runPushGate } from "../ci/push-gate.js";
 import { readPackageJson } from "../../shared/package-json.js";
 import { fetchDev, landDir, pushToDev, sleep } from "../land.js";
-import { CommandError, DEV, EXIT, git, isSharedBranch, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
+import { CommandError, DEV, EXIT, git, isManagedRun, isSharedBranch, parseJson, repoRoot, runGh, runGit, statusLocation, statusRelPath, } from "../lib.js";
 import { anchorBkitStatus, pushBranch, readAnchor, restoreBranchRows, stampAnchor, } from "./branches.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX, buildComment, issueParts, parseComments, sortOldestFirst, trackerState, transitionLabels, } from "./issues.js";
 import { EXIT_EMPTY, activeRecord, changedOutside, appendRunCommits, commitBookkeeping, gitRaw, nulList, ownPathCommit, ownSet, removeRecord, appendLedgerRows, runRows, unionLedgers, writeParkedCommits, } from "./ledgers.js";
@@ -51,11 +51,14 @@ import { EXIT_NO_STATUS, WORKFLOW_FLAG, positiveInt, readRuns, readStatusEvents,
 import { COMMENT_FILE_OUTPUT, POST_FLAG, TRACKER_OUTPUT, attempt, commentFileOf, postForVerb, commentDiagnostic, sessionPublication, issueRef, readLabels, redact, runActionKey, skipOf, trackerTarget, writeLabels, } from "./tracker.js";
 import { tipsText } from "../tips.js";
 import { EXIT_NO_RECORD, requireRecordOnShared, writeStepRow } from "./steps.js";
+import { checkEscalateCap, EXIT_MISSING_ESCALATE_SETTING as EXIT_COUNTERS_MISSING_ESCALATE, } from "./counters.js";
 import { addAllButCopied, removeWorktree } from "./worktrees.js";
 /** Sentinels a workflow leaves in its logs folder; either one existing means a handover is due. */
 export const SENTINELS = [".rebase-failed", ".deferred-blocked"];
 /** Exit code (start --lock-held): the lock is missing or belongs to another owner. */
 export const EXIT_LOCK_NOT_HELD = 6;
+/** Exit code (fail): managed run hand-off to manager or owner; nothing written or released. */
+export const EXIT_ESCALATE_HANDOFF = 8;
 /** Exit code (handover --push): the branch has an open PR, so nothing was pushed. */
 export const EXIT_OPEN_PR_KEPT = 9;
 /** Exit code (handover, close --flush): a push failed. */
@@ -70,6 +73,8 @@ export const EXIT_NO_INPUT = 13;
 export const EXIT_WRONG_BRANCH = 15;
 /** Exit code (summary): the status file has no run of the workflow. */
 export const EXIT_NO_RUN = 16;
+/** Exit code (fail): managed run missing or invalid bkit.workflows.<workflow>.escalate setting. */
+export const EXIT_MISSING_ESCALATE_SETTING = 17;
 function workflowName(workflow) {
     if (!Object.hasOwn(FEATURE_STATUS, workflow))
         throw new CommandError(EXIT.USAGE, `--workflow must be ${Object.keys(FEATURE_STATUS).join(", ")}`);
@@ -388,6 +393,73 @@ async function failVerb(ctx) {
     const nextStep = str(ctx.flags.nextStep) || undefined;
     if (nextStep !== undefined && !NEXT_STEP_SHAPE.test(nextStep))
         throw new CommandError(EXIT_NEXT_STEP_REFUSED, "--next-step must be one /bkit-* command line");
+    // Managed-run Failure Path hand-off gate: runs before scrubFailureFiles, failState,
+    // probePr, tracker writes, and session removal so exit 8 / 17 leave everything untouched.
+    if (isManagedRun(ctx.cwd) &&
+        ctx.flags.escalateDeclined !== true &&
+        token !== undefined &&
+        fid !== undefined &&
+        ESCALATE_WORKFLOWS.includes(workflow)) {
+        const root = repoRoot(ctx.cwd);
+        const month = resolveMonth(root, fid, str(ctx.flags.month) || undefined);
+        const fileFlag = str(ctx.flags.file) || undefined;
+        const status = fileFlag
+            ? path.resolve(ctx.cwd, fileFlag)
+            : statusLocation({ cwd: ctx.cwd, workflow, fid, month }).path;
+        if (fs.existsSync(status) &&
+            lastRun(fold(readStatusEvents(status)), workflow)?.status === "IN_PROGRESS") {
+            const worktree = path.join(root, ".worktrees", fid);
+            const tree = fs.existsSync(worktree)
+                ? worktree
+                : (git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? root);
+            let cap;
+            try {
+                cap = checkEscalateCap({ cwd: tree, file: status, workflow: workflow });
+            }
+            catch (err) {
+                if (err instanceof CommandError && err.code === EXIT_COUNTERS_MISSING_ESCALATE) {
+                    throw new CommandError(EXIT_MISSING_ESCALATE_SETTING, err.message);
+                }
+                throw err;
+            }
+            if (cap.allowed) {
+                const message = `Managed run hand-off: ${cap.remaining} of ${cap.max} manager unstick episodes remain for ${workflow}. Lock and session stay open; report the failing step and error to the manager (re-run with --escalate-declined if the manager declines).`;
+                ctx.log(message);
+                ctx.emit({
+                    handoff: "manager",
+                    route: "manager-handoff",
+                    used: cap.used,
+                    max: cap.max,
+                    remaining: cap.remaining,
+                    allowance: cap.allowance,
+                    grants: cap.grants,
+                    ask: cap.ask,
+                    limitsFrom: cap.limitsFrom,
+                    message,
+                });
+                return EXIT_ESCALATE_HANDOFF;
+            }
+            if (cap.ask) {
+                const message = `Managed run unstick cap reached for ${workflow} (${cap.used}/${cap.max}). Lock and session stay open; ask the owner the printed question verbatim, record owner-pause (reason=escalate) and owner-answer (by=owner), then run grantCommand or re-run with --escalate-declined.`;
+                ctx.log(message);
+                ctx.emit({
+                    handoff: "owner",
+                    route: "ask-owner",
+                    used: cap.used,
+                    max: cap.max,
+                    remaining: 0,
+                    allowance: cap.allowance,
+                    grants: cap.grants,
+                    ask: true,
+                    limitsFrom: cap.limitsFrom,
+                    question: cap.question,
+                    grantCommand: cap.grantCommand,
+                    message,
+                });
+                return EXIT_ESCALATE_HANDOFF;
+            }
+        }
+    }
     // A refused file is skipped, so the failure below is still recorded and the lock released.
     const { text, refused } = scrubFailureFiles(ctx.cwd, workflow, { fid, month: str(ctx.flags.month) || undefined }, { errorFile: str(ctx.flags.errorFile), stderrFile: str(ctx.flags.stderrFile) });
     for (const { file, reason } of refused)
@@ -2275,9 +2347,15 @@ export const workflowsCommand = {
                     ctx.log(holeyWarning);
                 let row = null;
                 if (!resumed) {
-                    // The run's limits, frozen here: `counters route` reads them for the whole run.
+                    // The run's limits, frozen here: `counters route` and `counters escalate` read them for the whole run.
                     const asks = readBkitConfig(where.tree).asks;
                     const limits = Object.fromEntries(ASK_POINTS.filter((p) => p.startsWith(`${workflow}.`)).map((p) => [p, asks[p]]));
+                    if (ESCALATE_WORKFLOWS.includes(workflow)) {
+                        const esc = readEscalateSetting(where.tree, workflow);
+                        if (esc.ok) {
+                            limits[`${workflow}.escalate`] = { ask: esc.ask, maxEscalate: esc.maxEscalate };
+                        }
+                    }
                     let progress;
                     try {
                         progress = sessionPublication(ctx.cwd, str(ctx.flags.sessionDir), workflow)?.invocation;
@@ -2378,6 +2456,11 @@ export const workflowsCommand = {
                     type: "string",
                     help: "with --post: the issue id when there is no --fid yet",
                 },
+                {
+                    name: "escalate-declined",
+                    type: "boolean",
+                    help: "managed run: manager declined unstick or owner chose Stop; bypass hand-off and run the Failure Path",
+                },
                 SESSION_DIR_FLAG,
             ],
             output: {
@@ -2398,12 +2481,26 @@ export const workflowsCommand = {
                 tracker: TRACKER_OUTPUT,
                 labelsWrite: "with --post: the label and state write, read fresh from the issue: {done: true, action: labels} | {done: false, action, reason} (write `labels` / `trackerState` via the tracker MCP) | {skipped}",
                 sessionRemoved: SESSION_REMOVED_OUTPUT,
+                handoff: "on exit 8: manager | owner",
+                route: "on exit 8: manager-handoff | ask-owner",
+                used: "on exit 8: distinct manager unstick episodes used in the active run",
+                max: "on exit 8: effective manager unstick cap",
+                remaining: "on exit 8: manager unstick episodes remaining",
+                allowance: "on exit 8: base maxEscalate allowance",
+                grants: "on exit 8: owner allowance-granted rows for <workflow>.escalate",
+                ask: "on exit 8: true when escalate.ask is true and the run is not headless",
+                limitsFrom: "on exit 8: run | package.json",
+                question: "on exit 8 (handoff=owner): owner question to ask verbatim",
+                grantCommand: "on exit 8 (handoff=owner): ready bkit counters grant command",
+                message: "on exit 8: self-contained hand-off guidance",
             },
             textOmit: ["row"],
             exitCodes: {
                 [EXIT_NEXT_STEP_REFUSED]: "a refused --next-step (not one /bkit-* command line, or an unsubstituted placeholder): refused before any write, so the call can run again without it",
                 [EXIT_SPLIT_BUCKET]: "no --month and the feature has logs in more than one month bucket",
                 [EXIT_REMOVE_FAILED]: "the lock file is still there after removing it (everything else was done; the comment says so)",
+                [EXIT_ESCALATE_HANDOFF]: "managed run hand-off: lock, session dir, status.jsonl, and error files preserved; follow handoff (manager or owner)",
+                [EXIT_MISSING_ESCALATE_SETTING]: "managed run: bkit.workflows.<workflow>.escalate is missing or invalid in package.json; nothing written",
             },
             run: failVerb,
         },
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 101a3f615..5d8935b3b 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -17,7 +17,7 @@ import { parseJson, readJsonFile } from "../../shared/json.js";
 import { compareSemver } from "../../shared/bkit-latest.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { detectDepUpdater } from "../../shared/dep-updater.js";
-import { ASK_POINTS, CONFIG_DEFAULTS, ciWorkflowPath, limitKey } from "../../shared/settings.js";
+import { ASK_POINTS, CONFIG_DEFAULTS, ESCALATE_WORKFLOWS, SEEDED_ESCALATE_DEFAULTS, ciWorkflowPath, limitKey, } from "../../shared/settings.js";
 import { CI_SCRIPT_UNITS } from "../../checks/after/ci-yml.js";
 import { getCoreRoot, getSharedRoot, getBkitDocsRoot, getTemplatesRoot, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
 import { getInstallManifest, BKIT_GATE_SCRIPTS, BKIT_OPTIONAL_GATES, BKIT_PUSH_GATES, BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../manifest.js";
@@ -545,7 +545,7 @@ export const SEEDED_BKIT_DEFAULTS = {
     dependencies: { updater: "" },
     advisories: { ignore: [] },
 };
-/** `{design: {grill: {ask, maxTurns}}, build: {...}, ...}`, from `CONFIG_DEFAULTS.asks`. */
+/** `{design: {grill: ..., escalate: ...}, plan: {escalate: ...}, ...}`, from defaults. */
 function askBlocks() {
     const out = {};
     for (const point of ASK_POINTS) {
@@ -553,6 +553,10 @@ function askBlocks() {
         const d = CONFIG_DEFAULTS.asks[point];
         (out[workflow] ??= {})[name] = { ask: d.ask, [limitKey(point)]: d.max };
     }
+    for (const workflow of ESCALATE_WORKFLOWS) {
+        const d = SEEDED_ESCALATE_DEFAULTS[workflow];
+        (out[workflow] ??= {}).escalate = { ask: d.ask, maxEscalate: d.maxEscalate };
+    }
     return out;
 }
 /** Merge the `build.publish` choice beside the build ask blocks. */
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index 6da8b13f6..2adb985ee 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -383,6 +383,71 @@ export function fold(events) {
     }
     return runs;
 }
+const trimmedString = (v) => (typeof v === "string" ? v.trim() : "");
+const rowFiles = (v) => {
+    if (Array.isArray(v)) {
+        return v.map(trimmedString).filter((s) => s !== "");
+    }
+    const single = trimmedString(v);
+    return single !== "" ? [single] : [];
+};
+/**
+ * Extract distinct manager unstick episodes from `directed-fix` (`by: "manager"`) rows.
+ * Multi-commit episodes collapse by `episode` id in first-seen order, preserving the first
+ * `effortBefore`/`modelBefore`, the last `effortAfter`/`modelAfter`, all commits, and deduped
+ * `files`. Under `strict: true`, throws if a manager `directed-fix` row lacks a non-empty `episode`.
+ */
+export function managerUnstickEpisodes(rows, opts) {
+    const byEpisode = new Map();
+    for (const row of rows) {
+        if (row.type !== "directed-fix" || row.by !== "manager")
+            continue;
+        const episode = trimmedString(row.episode);
+        if (episode === "") {
+            if (opts?.strict) {
+                throw new Error('directed-fix row (by=manager) is missing required non-empty "episode"');
+            }
+            continue;
+        }
+        const commit = trimmedString(row.commit);
+        const files = rowFiles(row.files);
+        const effortBefore = trimmedString(row.effortBefore);
+        const effortAfter = trimmedString(row.effortAfter);
+        const modelBefore = trimmedString(row.modelBefore);
+        const modelAfter = trimmedString(row.modelAfter);
+        const redTest = trimmedString(row.redTest);
+        const existing = byEpisode.get(episode);
+        if (!existing) {
+            byEpisode.set(episode, {
+                episode,
+                commits: commit !== "" ? [commit] : [],
+                step: trimmedString(row.step),
+                why: trimmedString(row.why),
+                files: [...new Set(files)],
+                effortBefore,
+                effortAfter,
+                modelBefore,
+                modelAfter,
+                redTest,
+            });
+        }
+        else {
+            if (commit !== "")
+                existing.commits.push(commit);
+            for (const f of files) {
+                if (!existing.files.includes(f))
+                    existing.files.push(f);
+            }
+            if (effortAfter !== "")
+                existing.effortAfter = effortAfter;
+            if (modelAfter !== "")
+                existing.modelAfter = modelAfter;
+            if (redTest !== "")
+                existing.redTest = redTest;
+        }
+    }
+    return [...byEpisode.values()];
+}
 /** Row types only the engine appends: `decisions counts`, `decisions apply` and `decisions record`; `status row` refuses them. */
 export const ENGINE_ROW_TYPES = new Set([
     "decision-counts",
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 2e30cec61..acc6a4c66 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -25,6 +25,16 @@ export const ASK_POINTS = [
     "debug.soak",
     "ship.merge",
 ];
+/** Workflows that carry a `bkit.workflows.<workflow>.escalate` manager-unstick cap. */
+export const ESCALATE_WORKFLOWS = ["design", "plan", "build", "debug", "ship"];
+/** Seeded install/upgrade values for `bkit.workflows.<workflow>.escalate` (never a runtime fallback). */
+export const SEEDED_ESCALATE_DEFAULTS = {
+    design: { ask: true, maxEscalate: 2 },
+    plan: { ask: true, maxEscalate: 2 },
+    build: { ask: true, maxEscalate: 2 },
+    debug: { ask: true, maxEscalate: 2 },
+    ship: { ask: true, maxEscalate: 2 },
+};
 /** The limit key a point's block holds. */
 export const limitKey = (point) => point === "design.grill" ? "maxTurns" : "maxAttempts";
 /** Minimum accepted `bkit.autoCompactWindow` token count. */
@@ -99,6 +109,7 @@ function trackerStates(raw, defaults) {
 const parseDepUpdater = (v) => v === "none" || DEP_UPDATERS.includes(v) ? v : null;
 const TASK_CAP_KEYS = Object.keys(CONFIG_DEFAULTS.tasks);
 const validCap = (v) => Number.isInteger(v) && v >= 1;
+const validMaxEscalate = (v) => Number.isInteger(v) && v >= 0;
 const validAutoCompactWindow = (v) => Number.isInteger(v) &&
     v >= AUTO_COMPACT_WINDOW_MIN &&
     v <= AUTO_COMPACT_WINDOW_MAX;
@@ -187,6 +198,62 @@ export function invalidAskSettings(workflows) {
     }
     return bad;
 }
+/**
+ * The dotted keys under `bkit.workflows` where a set `<workflow>.escalate` block is invalid:
+ * non-object block, non-boolean `ask`, or `maxEscalate` not an integer >= 0.
+ */
+export function invalidEscalateSettings(workflows) {
+    const set = record(workflows);
+    const bad = [];
+    for (const workflow of ESCALATE_WORKFLOWS) {
+        const wfBlock = set[workflow];
+        if (wfBlock === null || typeof wfBlock !== "object" || Array.isArray(wfBlock))
+            continue;
+        const raw = wfBlock.escalate;
+        if (raw === undefined)
+            continue;
+        const point = `${workflow}.escalate`;
+        if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
+            bad.push(point);
+            continue;
+        }
+        const block = raw;
+        if (block.ask !== undefined && typeof block.ask !== "boolean")
+            bad.push(`${point}.ask`);
+        if (block.maxEscalate !== undefined && !validMaxEscalate(block.maxEscalate))
+            bad.push(`${point}.maxEscalate`);
+    }
+    return bad;
+}
+/**
+ * Strict reader for `bkit.workflows.<workflow>.escalate` from `root`'s `package.json`.
+ * Never substitutes a fallback default; missing or invalid values return `{ ok: false, reason }`.
+ */
+export function readEscalateSetting(root, workflow) {
+    const key = `bkit.workflows.${workflow}.escalate`;
+    const read = readPackageJson(root);
+    if (!read.ok) {
+        return { ok: false, reason: `${key}: package.json is missing or unreadable` };
+    }
+    const bkit = record(read.pkg.bkit);
+    const workflows = record(bkit.workflows);
+    const wf = workflows[workflow];
+    if (wf === null || typeof wf !== "object" || Array.isArray(wf)) {
+        return { ok: false, reason: `${key}: missing from package.json` };
+    }
+    const raw = wf.escalate;
+    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
+        return { ok: false, reason: `${key}: missing or not an object` };
+    }
+    const block = raw;
+    if (typeof block.ask !== "boolean") {
+        return { ok: false, reason: `${key}.ask: must be a boolean` };
+    }
+    if (!validMaxEscalate(block.maxEscalate)) {
+        return { ok: false, reason: `${key}.maxEscalate: must be an integer >= 0` };
+    }
+    return { ok: true, ask: block.ask, maxEscalate: block.maxEscalate };
+}
 /** Every ask point read from `bkit.workflows`; a missing or invalid key takes its default. */
 function askSettings(workflows) {
     const out = {};
diff --git a/docs/capabilities.md b/docs/capabilities.md
index f3120caf8..6bbc75b9f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -89,7 +89,7 @@ Not scanned; run the rollup with `--reachability`.
 
 ## Import-time side effects
 
-15 module-scope side effects in 6 of 132 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
+16 module-scope side effects in 7 of 132 source files. A call here runs on **import**, not on first use, so every file downstream pays for it, and a test that never touches the thing still has to stub it. Sorted by reach.
 
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
@@ -98,6 +98,7 @@ Not scanned; run the rollup with `--reachability`.
 | `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 228 | 142 |
 | `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 228 | 142 |
 | `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 228 | 142 |
+| `.bkit/core/engine/commands/workflow/counters.ts` | `ESCALATE_WORKFLOWS.map` | 228 | 142 |
 | `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 228 | 142 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
@@ -124,21 +125,21 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>363 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>364 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2511 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2526 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>522 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>277 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>281 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
-    n_bkit_core_engine_shared["shared<br/>295 symbols · 14 files<br/>1 open finding"]
+    n_bkit_core_engine_shared["shared<br/>304 symbols · 14 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|572| n_bkit_core_engine_ledgers
-  n_bkit_core_engine_commands -->|481| n_bkit_core_engine_shared
+  n_bkit_core_engine_commands -->|577| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|491| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
-  n_bkit_core_engine_install -->|200| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|166| n_bkit_core_engine_shared
+  n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|170| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|98| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|97| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
@@ -255,7 +256,7 @@ flowchart LR
         n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>20 symbols · 1 files"]
         n_bkit_core_engine_checks_before_env["env<br/>8 symbols · 1 files"]
         n_bkit_core_engine_checks_before_files["files<br/>17 symbols · 1 files"]
-        n_bkit_core_engine_checks_before_repo["repo<br/>17 symbols · 1 files"]
+        n_bkit_core_engine_checks_before_repo["repo<br/>18 symbols · 1 files"]
       end
       n_bkit_core_engine_checks_status_holes["status-holes<br/>56 symbols · 1 files"]
       subgraph gn_bkit_core_engine_checks_tips[".bkit/core/engine/checks/tips"]
@@ -272,7 +273,7 @@ flowchart LR
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>8 symbols · 1 files"]
       n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
-      n_bkit_core_engine_commands_lib["lib<br/>99 symbols · 1 files"]
+      n_bkit_core_engine_commands_lib["lib<br/>100 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
@@ -280,7 +281,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>54 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>39 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>51 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>38 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
@@ -311,7 +312,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>118 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>120 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>91 symbols · 1 files"]
       end
     end
@@ -333,7 +334,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
-      n_bkit_core_engine_ledgers_status["status<br/>103 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_status["status<br/>107 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
@@ -345,7 +346,7 @@ flowchart LR
       n_bkit_core_engine_shared_json["json<br/>10 symbols · 1 files"]
       n_bkit_core_engine_shared_package_json["package-json<br/>6 symbols · 1 files"]
       n_bkit_core_engine_shared_package_manager["package-manager<br/>7 symbols · 1 files"]
-      n_bkit_core_engine_shared_settings["settings<br/>39 symbols · 1 files"]
+      n_bkit_core_engine_shared_settings["settings<br/>48 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_tools[".bkit/core/engine/tools"]
       n_bkit_core_engine_tools_instructions["instructions<br/>101 symbols · 1 files"]
@@ -354,7 +355,7 @@ flowchart LR
   end
   nscripts_harvest["scripts/harvest<br/>182 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|132| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_workflows -->|84| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|88| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|82| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|59| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_worktrees -->|56| n_bkit_core_engine_commands_lib
@@ -370,27 +371,29 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tests_base -->|33| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_run_facts
-  n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_counters -->|31| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_counters -->|31| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_counters -->|28| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tests -->|26| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_workflows -->|26| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|25| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|25| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|25| n_bkit_core_engine_commands_workflow_plan_blocks
-  n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_workflows -->|24| n_bkit_core_engine_commands_workflow_locks
+  n_bkit_core_engine_commands_workflow_workflows -->|25| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|24| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_checks_after_tools -->|23| n_bkit_core_engine_install_project_docs
+  n_bkit_core_engine_checks_before_index -->|23| n_bkit_core_engine_checks_before_repo
   n_bkit_core_engine_checks_tips_catalogue -->|23| n_bkit_core_engine_checks_tips_detect
   n_bkit_core_engine_commands_workflow_summary_findings -->|23| n_bkit_core_engine_commands_workflow_challenge
+  n_bkit_core_engine_checks_before_repo -->|22| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_tests -->|22| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
-  n_bkit_core_engine_checks_before_index -->|21| n_bkit_core_engine_checks_before_repo
+  n_bkit_core_engine_commands_workflow_counters -->|21| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
@@ -405,7 +408,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
-  n_bkit_core_engine_checks_before_repo -->|18| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_challenge -->|18| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
@@ -414,7 +416,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_workflows -->|18| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_install_modules_opencode -->|18| n_bkit_core_engine_install_write
   n_bkit_core_engine_commands_workflow_branches -->|17| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_counters -->|17| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_ledgers_journal -->|17| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|16| n_bkit_core_engine_shared_chats
@@ -448,6 +449,7 @@ flowchart LR
   n_bkit_core_engine_checks_before_index -->|13| n_bkit_core_engine_checks_before_files
   n_bkit_core_engine_commands_ci_push_gate -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_context -->|13| n_bkit_core_engine_commands_workflow_status
+  n_bkit_core_engine_commands_workflow_counters -->|13| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_decisions -->|13| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
@@ -477,6 +479,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_workflows -->|11| n_bkit_core_engine_commands_workflow_branches
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_install_modules_core -->|11| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_render_models
   n_bkit_core_engine_install_modules_opencode -->|11| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_shared_settings -->|11| n_bkit_core_engine_install_manifest
@@ -513,7 +516,6 @@ flowchart LR
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_claude -->|9| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_codex -->|9| n_bkit_core_engine_shared_package_roots
-  n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_managed_block
   n_bkit_core_engine_install_modules_core -->|9| n_bkit_core_engine_install_template_copies
@@ -528,6 +530,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_step_base -->|8| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|8| n_bkit_core_engine_commands_workflow_tasks
   n_bkit_core_engine_commands_workflow_tests_jump -->|8| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_workflows -->|8| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_install_modules_antigravity -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_modules_codex -->|8| n_bkit_core_engine_install_write
   n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_install_project_docs
@@ -598,7 +601,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|6| n_bkit_core_engine_install_version_file
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_context -->|6| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_disk -->|6| n_bkit_core_engine_checks_before_env
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
@@ -918,8 +920,8 @@ flowchart LR
   linkStyle 176 stroke:#59636eb3,stroke-width:3px
   linkStyle 177 stroke:#59636eb3,stroke-width:3px
   linkStyle 178 stroke:#59636eb3,stroke-width:3px
-  linkStyle 179 stroke:#59636e80,stroke-width:2px
-  linkStyle 180 stroke:#59636e80,stroke-width:2px
+  linkStyle 179 stroke:#59636eb3,stroke-width:3px
+  linkStyle 180 stroke:#59636eb3,stroke-width:3px
   linkStyle 181 stroke:#59636e80,stroke-width:2px
   linkStyle 182 stroke:#59636e80,stroke-width:2px
   linkStyle 183 stroke:#59636e80,stroke-width:2px
@@ -1007,6 +1009,7 @@ flowchart LR
   linkStyle 265 stroke:#59636e80,stroke-width:2px
   linkStyle 266 stroke:#59636e80,stroke-width:2px
   linkStyle 267 stroke:#59636e80,stroke-width:2px
+  linkStyle 268 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/package.json b/package.json
index 1bf7ace17..a1fc915b7 100644
--- a/package.json
+++ b/package.json
@@ -197,6 +197,10 @@
         "grill": {
           "ask": true,
           "maxTurns": 6
+        },
+        "escalate": {
+          "ask": true,
+          "maxEscalate": 2
         }
       },
       "build": {
@@ -219,6 +223,10 @@
         "publish": {
           "remote": true,
           "local": false
+        },
+        "escalate": {
+          "ask": true,
+          "maxEscalate": 2
         }
       },
       "debug": {
@@ -229,15 +237,29 @@
         "soak": {
           "ask": false,
           "maxAttempts": 2
+        },
+        "escalate": {
+          "ask": true,
+          "maxEscalate": 2
         }
       },
       "ship": {
         "merge": {
           "ask": false,
           "maxAttempts": 2
+        },
+        "escalate": {
+          "ask": true,
+          "maxEscalate": 2
         }
       },
-      "maxLoadPerCore": 1
+      "maxLoadPerCore": 1,
+      "plan": {
+        "escalate": {
+          "ask": true,
+          "maxEscalate": 2
+        }
+      }
     },
     "prompts": {
       "roadmapNext": 25
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 85cc5f362..00b46b27c 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "1155: landing-review fixes for Step 14 APPROVED_SENSITIVE, debug Q1/headless resume, and TESTS_LOOP item shape"
   },
   "workflows": {
-    "ceiling": 56717,
-    "reason": "1155: landing-review fixes for Step 14 APPROVED_SENSITIVE, debug Q1/headless resume, and TESTS_LOOP item shape"
+    "ceiling": 57224,
+    "reason": "1188: Failure Path exit-8 manager/owner handoff and exit-17 clauses across 5 phase workflows"
   }
 }
