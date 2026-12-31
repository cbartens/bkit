diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 34afe9cd8..424a5efcb 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -187,7 +187,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 35faae081..044758101 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -137,7 +137,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `debug-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -843,6 +843,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```
      Route:
      - **If** exit 81 → end turn, re-run this block.
+     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
@@ -907,6 +908,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      "{BKIT}" runs dispatch --sha="{DEV_SHA}" --fid={FID} {LABEL_FLAGS} --file="{STATUS}" --workflow=debug --step=debug-close-workflow {LIVE_SKIPPED} --invocation="{INVOCATION}"
      ```
 
+     A non-null `localDev.line` replaces `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 0 → hold the printed `head` as `DEV_SHA` → wait below.
      - **If** exit 81 **or** 80 → hold `head` as `DEV_SHA` → **CI wait turn-loop** polling `runs wait --head="{DEV_SHA}" --branch=dev --once`, recording with `runs handoff` (`--pr=` empty, `--head="{DEV_SHA}"`) → re-run this block with `--invocation="{INVOCATION}"`, `--sha="{DEV_SHA}"` re-held from each printed `head` (including `repoll`).
@@ -972,7 +974,7 @@ Clear `SENSITIVE_APPROVED` on entry.
     ```bash
     "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --step-number=11 --step-title="Close Workflow" --owner-repo={OWNER_REPO} --tree={BRANCH} {PR_LINKS} {CI_PROOF_FIELDS} --section="Artifacts={OUTBOX}/close-artifacts.md" --section="Telemetry={OUTBOX}/close-telemetry.md" --session-dir="{SESSION_DIR}"
     ```
-11. Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+11. Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 12. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
 ### 🔒 Gate 11 — Close Workflow
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index a7d45b7bb..f9a2cb8b1 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -111,7 +111,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `design-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -637,7 +637,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -656,7 +656,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index 613111252..505729863 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -111,7 +111,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `plan-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -553,7 +553,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -571,7 +571,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index e49548513..4f1e8e968 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -4,7 +4,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 ---
 <!-- bkit:managed v6.4.0 — do not edit; run `bkit upgrade` to refresh -->
 
-**Whole prompt:** Read this file in full with `read_file` / `view_file` (`.agents/plugins/bkit/skills/bkit-ship/SKILL.md`) before you do anything else, because the skill loader passes on only its first 24,000 bytes. The last section is § 🔒 Gate 12 — Close Workflow.
+**Whole prompt:** Read this file in full with `read_file` / `view_file` (`.agents/plugins/bkit/skills/bkit-ship/SKILL.md`) before you do anything else, because the skill loader passes on only its first 24,000 bytes. The last section is § 🔒 Gate 11 — Close Workflow.
 
 # Ship Feature (Workflow 5/5)
 
@@ -53,9 +53,9 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. `run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. `run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 
@@ -130,6 +130,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
    **If** the push failed → do not claim success on the tracker.
+   Add a non-null `localDev.line` to the final message.
 
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted. **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
 
@@ -858,7 +859,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
    - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
@@ -875,24 +876,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 ---
 
-## 🤖 Step 11 — Update Local Dev
-
-**Run only if** `state` = MERGED.
-
-1. Fast-forward local `dev` to `origin/dev`, then finish:
-   ```bash
-   "{BKIT}" branches sync-dev || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
-   ```
-
-### 🔒 Gate 11 — Update Local Dev
-
-- [ ] Local `dev` synced (`branches sync-dev`)
-- [ ] Mechanical checks passed (`steps finish`)
-
----
-
-## 🤖 Step 12 — Close Workflow
+## 🤖 Step 11 — Close Workflow
 
 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
    ```bash
@@ -910,7 +894,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
    ```bash
-   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=11 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
    cd "{REPO_ROOT}"; exit $rc
    ```
 
@@ -925,7 +909,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
-### 🔒 Gate 12 — Close Workflow
+### 🔒 Gate 11 — Close Workflow
 
 ```bash
 "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index aef6b91c0..13ad1fa41 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -186,7 +186,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index b6abc5244..b7e496c3d 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -136,7 +136,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `debug-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -842,6 +842,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```
      Route:
      - **If** exit 81 → end turn, re-run this block.
+     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
@@ -906,6 +907,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      "{BKIT}" runs dispatch --sha="{DEV_SHA}" --fid={FID} {LABEL_FLAGS} --file="{STATUS}" --workflow=debug --step=debug-close-workflow {LIVE_SKIPPED} --invocation="{INVOCATION}"
      ```
 
+     A non-null `localDev.line` replaces `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 0 → hold the printed `head` as `DEV_SHA` → wait below.
      - **If** exit 81 **or** 80 → hold `head` as `DEV_SHA` → **CI wait turn-loop** polling `runs wait --head="{DEV_SHA}" --branch=dev --once`, recording with `runs handoff` (`--pr=` empty, `--head="{DEV_SHA}"`) → re-run this block with `--invocation="{INVOCATION}"`, `--sha="{DEV_SHA}"` re-held from each printed `head` (including `repoll`).
@@ -971,7 +973,7 @@ Clear `SENSITIVE_APPROVED` on entry.
     ```bash
     "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --step-number=11 --step-title="Close Workflow" --owner-repo={OWNER_REPO} --tree={BRANCH} {PR_LINKS} {CI_PROOF_FIELDS} --section="Artifacts={OUTBOX}/close-artifacts.md" --section="Telemetry={OUTBOX}/close-telemetry.md" --session-dir="{SESSION_DIR}"
     ```
-11. Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+11. Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 12. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
 ### 🔒 Gate 11 — Close Workflow
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 703b624f5..cd5270d74 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -110,7 +110,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `design-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -636,7 +636,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -655,7 +655,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 4f7f76824..702b3c3f2 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -110,7 +110,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `plan-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -552,7 +552,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -570,7 +570,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 15172441a..568d350c4 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -52,9 +52,9 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 
@@ -129,6 +129,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
    **If** the push failed → do not claim success on the tracker.
+   Add a non-null `localDev.line` to the final message.
 
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted. **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
 
@@ -858,7 +859,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
    - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
@@ -875,24 +876,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 ---
 
-## 🤖 Step 11 — Update Local Dev
-
-**Run only if** `state` = MERGED.
-
-1. Fast-forward local `dev` to `origin/dev`, then finish:
-   ```bash
-   "{BKIT}" branches sync-dev || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
-   ```
-
-### 🔒 Gate 11 — Update Local Dev
-
-- [ ] Local `dev` synced (`branches sync-dev`)
-- [ ] Mechanical checks passed (`steps finish`)
-
----
-
-## 🤖 Step 12 — Close Workflow
+## 🤖 Step 11 — Close Workflow
 
 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
    ```bash
@@ -910,7 +894,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
    ```bash
-   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=11 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
    cd "{REPO_ROOT}"; exit $rc
    ```
 
@@ -925,7 +909,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
-### 🔒 Gate 12 — Close Workflow
+### 🔒 Gate 11 — Close Workflow
 
 ```bash
 "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
diff --git a/.bkit/README.md b/.bkit/README.md
index 61912e9fd..c17015a65 100644
--- a/.bkit/README.md
+++ b/.bkit/README.md
@@ -53,7 +53,7 @@ Plans are sized by `bkit.workflows.plan.tasks` in `package.json`. Each group hol
 | Plan | `/bkit-plan` | 8 | `docs/plans/{YYYYMM}/{FID}-plan.md` | Yes — review before build |
 | Build | `/bkit-build` | 16 | PR to `dev` | No — CI continues |
 | Debug | `/bkit-debug` | 11 | Remediation commit on feature branch | No |
-| Ship | `/bkit-ship` | 12 | Squash-merged PR, issue `In Review` + `bkit:merged` (plans stay canonical at `docs/plans/{YYYYMM}/`) | Yes |
+| Ship | `/bkit-ship` | 11 | Squash-merged PR, issue `In Review` + `bkit:merged` (plans stay canonical at `docs/plans/{YYYYMM}/`) | Yes |
 
 **Where an issue starts.** The issue body and its comments are every workflow's first input. Issue shapes and machine-read lines are in `.bkit/trackers.md` § Issue shapes, the opt-in filing guide is in `.bkit/trackers.md` § Set up the tracker, and the shipped `Feature`, `Task` and `Bug` forms are in `.bkit/templates.md` § Issue forms.
 
diff --git a/.bkit/core/.bkit/README.md b/.bkit/core/.bkit/README.md
index 6825d7784..10e6f1f9b 100644
--- a/.bkit/core/.bkit/README.md
+++ b/.bkit/core/.bkit/README.md
@@ -53,7 +53,7 @@ Plans are sized by `bkit.workflows.plan.tasks` in `package.json`. Each group hol
 | Plan | `/bkit-plan` | 8 | `docs/plans/{YYYYMM}/{FID}-plan.md` | Yes — review before build |
 | Build | `/bkit-build` | 16 | PR to `dev` | No — CI continues |
 | Debug | `/bkit-debug` | 11 | Remediation commit on feature branch | No |
-| Ship | `/bkit-ship` | 12 | Squash-merged PR, issue `In Review` + `bkit:merged` (plans stay canonical at `docs/plans/{YYYYMM}/`) | Yes |
+| Ship | `/bkit-ship` | 11 | Squash-merged PR, issue `In Review` + `bkit:merged` (plans stay canonical at `docs/plans/{YYYYMM}/`) | Yes |
 
 **Where an issue starts.** The issue body and its comments are every workflow's first input. Issue shapes and machine-read lines are in `.bkit/trackers.md` § Issue shapes, the opt-in filing guide is in `.bkit/trackers.md` § Set up the tracker, and the shipped `Feature`, `Task` and `Bug` forms are in `.bkit/templates.md` § Issue forms.
 
diff --git a/.bkit/core/.bkit/pipeline.md b/.bkit/core/.bkit/pipeline.md
index b74befbcc..22c251acc 100644
--- a/.bkit/core/.bkit/pipeline.md
+++ b/.bkit/core/.bkit/pipeline.md
@@ -268,7 +268,7 @@ Output: a squash-merged PR, updated docs, pruned skills and a torn-down worktree
 | `bkit-ship-deferred-sweep` | Pre-merge completeness gate | Builds the intended-delivery set from the plan's `Acceptance Scenario` sections and `DONE WHEN` fields. FAILs the merge if it finds any unplanned gap (a silent `TODO`, a skipped test). Declared deferrals are resurfaced, never blocking. Gates only what the repo can prove: plan gate checkboxes, `Verification Plan` boxes and `Manual Verification` steps are build-phase process and never gated, and no plan precondition or merge condition blocks, however a log or summary restates it. |
 | `bkit-ship-update-docs` | Docs | Syncs the cataloged docs before the merge, excluding the knowledge and decision ledgers. |
 
-Orchestrator-only ship steps: regression guard, merge, skill pruning, update local dev (`bkit branches sync-dev`, which never checks out `dev`) and close (which removes the worktree). The orchestrator performs the guarded git and tracker operations itself, not through subagents.
+Orchestrator-only ship steps: regression guard, merge, skill pruning and close (which fast-forwards local `dev` without checking it out and removes the worktree). The orchestrator performs the guarded git and tracker operations itself, not through subagents.
 
 ## Audits
 
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index 8d8ecf085..e44b3b072 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -330,7 +330,7 @@ chmod +x .husky/pre-commit .husky/pre-push
   - The hook passes each remote-old and pushed-new commit as `bkit ci min-push --update=<old>:<new>`. A fast-forward bookkeeping increment also qualifies when a successful local full-gate receipt covers an ancestor of the old commit and every change since that checked commit is allowed. A new branch qualifies the same way: a receipt on an ancestor of the pushed commit, with only bookkeeping paths changed since it and no later failure, takes the minimum gate.
   - `bkit ci push-gate --gate=<script>` runs the selected consumer script. A successful deepest full push gate records its clean, unchanged commit and script definitions in the repository's Git metadata. A failed or interrupted full check prevents reuse of earlier evidence until a later full check succeeds. A check still running blocks reuse too; one whose process has exited without finishing counts as failed, and the next full check on that commit clears it. A tests-lock wait that gives up (the lock script's exit 75, with `gave-up` in its status file) is not a check, so it leaves the evidence as it was. `bkit tests run` records the same receipt when it runs the deepest full gate (build Step 12) without `--changed-since`; there, uncommitted paths inside the min-push (bookkeeping) paths do not block it, since every engine call appends to `status.jsonl`, and any uncommitted code, a lock wait (exit 81) or a lighter gate records none. Minimum and revert gates create no full-gate evidence. Receipts are local; a new clone starts without them.
   - `BKIT_PUSH_FAST=1` in front of `git push` runs that push's gate on the whole machine, ahead of every waiting test run (§ Machine lock).
-  - What bkit writes = ship's `--scope=pr` allow-list (`.bkit/workflows.md` § `/bkit-ship` — 12 steps) plus `docs/plans/**` and `docs/audits/**`.
+  - What bkit writes = ship's `--scope=pr` allow-list (`.bkit/workflows.md` § `/bkit-ship` — 11 steps) plus `docs/plans/**` and `docs/audits/**`.
   - A change to a top-level `docs/templates/bkit-audit-*.md` also counts as written by bkit when the file's text through its single `<!-- bkit:end -->` line is the same at both ends of the range, so only the `Project Instructions` section below it changed. A new, deleted or renamed template, a second marker line, or any change at or above the marker keeps the full gate. A template with CRLF line endings never qualifies, because a marker followed by `\r` is not line-anchored. Other templates, such as `docs/templates/bkit-plan.md`, keep the full gate. "What bkit writes" in the `bkit ci min-push` summary covers the audit reports and the audit templates' project sections.
   - The setting takes `package.json` globs: `*` matches one folder and `**` any depth. The default is `[]`, which leaves what bkit writes alone, because the setting only adds to it.
   - `bkit ci min-push` decides from files, never from `[skip ci]`, because that is a typed label and GitHub reads the last commit only.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 5c529f349..d7e352d99 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -28,7 +28,7 @@ Design, plan, build, debug and ship route on `canSwitch` from `worktrees serena-
 ├── bkit-plan.md           # Workflow 2/5 — 8 steps; hard stop after summary
 ├── bkit-build.md          # Workflow 3/5 — 16 steps; CI takes over after PR
 ├── bkit-debug.md          # Workflow 4/5 — 11 steps; normal / soak modes, `[repro]`
-├── bkit-ship.md           # Workflow 5/5 — 12 steps; merge → archive → In Review (human closes)
+├── bkit-ship.md           # Workflow 5/5 — 11 steps; merge → archive → In Review (human closes)
 └── bkit-auto.md          # Utility — phase-routed cloud dispatch (plan/build by dispatch; debug/ship by CI on a PR or post-merge `dev`)
 ```
 
@@ -150,7 +150,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
 - **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
-- **Ship never checks out `dev`:** Step 11 `bkit branches sync-dev` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved). Local-only `dev` commits are listed with the publish command and never pushed, because they are unreviewed work. Step 12 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
+- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved). Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
@@ -159,8 +159,8 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is. A tracked `*.bkit-lock` re-created between the deleted-file listing and the commit is committed with its live body, and the next ledger commit after the lock is released commits the deletion.
 - **Bookkeeping selection:** `bkit ledgers commit --path` names one literal file, including punctuation in its filename, and refuses directories. Only `bkit ci bookkeeping-push` enables the checker's all-months exemption, through its explicit caller allowance.
 - **Ship Step 7 never prunes `bkit-*` skills:** they are bkit render output (Codex host workflow entry points), absent from `.agents/skills.md`. `bkit skills prune` keeps every `bkit-*` skill; without that guard every ship uninstalls them. A missing `.agents/skills.md` skips the prune with a warning (`skipped: "no-registry"`) rather than uninstall everything; a failed uninstall is warned and listed in `failed`. Both exit 0: pruning is housekeeping, so the ship carries on and still closes.
-- **Staging routes through `bkit ledgers commit`, never a shell pathspec:** a pathspec rebuilt inline per block with unquoted word-splitting and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` glob aborts under zsh when unmatched — silently dropping every ledger in a fresh consumer repo, and (worse) swallowing a failed `git add` into a false "nothing to commit" success, since nothing in these blocks sets `set -e`. `bkit ledgers commit` builds the pathspec with `git ls-files` — an unmatched glob is empty output, never an abort — and stages / commits it via `--pathspec-from-file --pathspec-file-nul` rather than a re-interpolated shell string. It refuses to reach `commit` when that list is empty (exit 6): `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index. Ship's markdown stages through it at the Step 8 bookkeeping commit and the Step 12 fix commit, each stopping the step on failure (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`); the Failure Path flush and the Close flush run the same code inside `bkit workflows handover --flush` / `bkit workflows close --flush`. `commands/workflow/ledgers.test.ts` covers the command itself.
-- **Failure Path never calls `bkit runtime assert`:** its non-zero route would loop into itself. `workflows fail` / `handover --push` / `--flush` behave identically in every runtime: record written in the run's tree, then pushed on the feature branch or landed via the throwaway `origin/dev` checkout; refused → `--flush` opens a `ship-failed/{FID}` PR (building on a branch an earlier attempt left, reusing its open PR), else it stays in the run's tree, lost in a cloud container.
+- **Staging routes through `bkit ledgers commit`, never a shell pathspec:** a pathspec rebuilt inline per block with unquoted word-splitting and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` glob aborts under zsh when unmatched — silently dropping every ledger in a fresh consumer repo, and (worse) swallowing a failed `git add` into a false "nothing to commit" success, since nothing in these blocks sets `set -e`. `bkit ledgers commit` builds the pathspec with `git ls-files` — an unmatched glob is empty output, never an abort — and stages / commits it via `--pathspec-from-file --pathspec-file-nul` rather than a re-interpolated shell string. It refuses to reach `commit` when that list is empty (exit 6): `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index. Ship's markdown stages through it at the Step 8 bookkeeping commit, stopping the step on failure (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`); the Failure Path flush and the Close flush run the same code inside `bkit workflows handover --flush` / `bkit workflows close --flush`. `commands/workflow/ledgers.test.ts` covers the command itself.
+- **Failure Path never calls `bkit runtime assert`:** its non-zero route would loop into itself. `workflows fail` / `handover --push` / `--flush` behave identically in every runtime: record written in the run's tree, then pushed on the feature branch or landed via the throwaway `origin/dev` checkout; refused → `--flush` opens a `ship-failed/{FID}` PR (building on a branch an earlier attempt left, reusing its open PR), else it stays in the run's tree, lost in a cloud container. A handover's non-null `localDev.line` goes into the final message.
 - **Ship's dev commits carry the book:** ship books in `{WORKTREE_PATH}` (`BOOK_ROOT`); a failed ship never merges. Close and Failure Path copy the book's `*.md` logs the throwaway checkout lacks and union ledgers line-wise (`bkit ledgers union` code; each tree holds rows the other lacks). `handover --worktree=` names the book; default = current tree.
 - **`context-fetch` blocks are selected by ordinal, not by `context` + name:** two blocks may legitimately share a pair — the context-coverage advisory tells consumers a second test lane needs its own `context=e2e` block, and naming is optional — and matching on the pair splices both bodies into one block and writes them to one artifact path. `bkit context list-blocks` numbers every block (`idx`) in one enumeration pass and `bkit context run-block --idx=` runs exactly that one, so selection is total; the artifact path only grows the ordinal when the pair actually repeats, keeping the documented `context-<context>-<name>-<attempt>.md` shape for every single-block context.
 - **Unknown `context-fetch` context is never run:** `fetch` / `run-block` report `not-run` with the bad `context=` named. Running it would make a paid API call in the `web` case and write its output under an empty prefix — a path the `context-*` glob cannot match, dropping the artifact from `artifacts` and from `FETCH_VERDICT`. The narration and the behaviour agree.
@@ -227,9 +227,9 @@ Every phase command (`design`, `plan`, `build`, `debug`, `ship`) shares this ske
 - `build` / `ship`: the base is local `dev` while it is a fast-forward of `origin/dev`. The run narrates the unpushed count, so publish `dev` before the feature PR. The base is `origin/dev` when the two have diverged.
 - `debug`: setup adopts or resumes the existing branch without starting a rebase, preserving the original failed commit for CI evidence ancestry checks. It prepares the worktree's inputs and dependencies, and reports any rebase already in progress for resolution before proceeding.
 
-Local `dev` being ahead of origin does not matter at start or at close. Every close lands from a throwaway `.worktrees/_land-{FID}` off a fresh `origin/dev` and never pushes local-only `dev` commits. Afterwards local `dev` is fast-forwarded only when it is a pure fast-forward, without a checkout (design / plan: `bkit branches land`; ship: Step 11 `bkit branches sync-dev`). Rationale: blocking on unpushed local `dev` would force manual intervention before isolated work. A `design` / `plan` branch never carries those commits, and a `build` / `ship` branch has them published before its PR.
+Local `dev` being ahead of origin does not matter at start or at close. Every close lands from a throwaway `.worktrees/_land-{FID}` off a fresh `origin/dev` and never pushes local-only `dev` commits. Afterwards local `dev` is fast-forwarded only when it is a pure fast-forward, without a checkout (design / plan: `bkit branches land`; ship: Step 11 `bkit workflows close`). Every verb that pushes `dev` reports `localDev`, and the final message shows its `line`. Rationale: blocking on unpushed local `dev` would force manual intervention before isolated work. A `design` / `plan` branch never carries those commits, and a `build` / `ship` branch has them published before its PR.
 
-**Branch placement:** `design`/`plan`/`build`/`debug` write and commit `status.jsonl` on `feat/{FID}`, with no `dev` push mid-lifecycle. The state reaches `dev` once, through the Close squash-merge (design / plan) or the ship PR squash (build / debug). `ship` books every step in the feature worktree (`BOOK_ROOT` = `{WORKTREE_PATH}`) and never checks out `dev`. Its pre-merge rows ride the PR, and its post-merge rows land with the Step 12 close commit. `cloud` is a stateless dispatcher with no `status.jsonl` (tracker comment only). See § `status.jsonl` — workflow state SoT.
+**Branch placement:** `design`/`plan`/`build`/`debug` write and commit `status.jsonl` on `feat/{FID}`, with no `dev` push mid-lifecycle. The state reaches `dev` once, through the Close squash-merge (design / plan) or the ship PR squash (build / debug). `ship` books every step in the feature worktree (`BOOK_ROOT` = `{WORKTREE_PATH}`) and never checks out `dev`. Its pre-merge rows ride the PR, and its post-merge rows land with the Step 11 close commit. `cloud` is a stateless dispatcher with no `status.jsonl` (tracker comment only). See § `status.jsonl` — workflow state SoT.
 
 ### Header bullets
 
@@ -323,7 +323,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
 | `completeness` | `{type, workflow, at, verdict, preJournal, journalSuspect, observed, evidenceHoles, stepHoles, unexercised, unexpected, unattributable, sourceSha}` | The run's completeness verdict, appended at close. `verdict` `CLEAN\|HOLEY` (evidence + step holes only); `preJournal` = the run has no `engine-call` rows (steps-only); `journalSuspect` = closing engine journals but recorded none. A run that closes twice carries one per close; the read path takes the last. Not folded; step minutes skip it. |
 | `ship-gate-refusal` | `{type, workflow, at, exitCode, head}` | One `bkit runs gate` refusal at Step 10, with the gate's exit code and the head it asserted against. Not folded. |
-| `ship-merge-ci` | `{type, workflow, at, sha, run, verdict, reason}` | Step 12's squash-merge CI verdict, written before routing: `verdict` `PASS\|FAIL`, `reason` empty on PASS. Written only for a final verdict: no row while the squash commit has no run (exit 10) or its run is still going (exit 11). A red merge is recorded, never inferred from a missing close row. Not folded. |
+| `ship-merge-ci` | `{type, workflow, at, sha, run, verdict, reason}` | Step 11's squash-merge CI verdict, written before routing: `verdict` `PASS\|FAIL`, `reason` empty on PASS. Written only for a final verdict: no row while the squash commit has no run (exit 10) or its run is still going (exit 11). A red merge is recorded, never inferred from a missing close row. Not folded. |
 | `ship-revalidate-timeout` | `{type, workflow, at, attempt, timeout_s}` | One Step 9 CI wait that ran out: `attempt` = polls made, `timeout_s` = seconds waited. Written by `bkit status row`, not folded. |
 | `ship-revalidate-dispatch` | `{type, workflow, at, head, probe, reason, dispatched, attempts}` | One Step 9 wait. `head` = `VALIDATED_HEAD`; `probe` = presence-probe outcome (`found`/`none`/`err`); `reason` = `head-move` or `gate-refusal`; `dispatched` = whether `bkit runs wait --dispatch-if-absent` ran `gh workflow run {bkit.testing.ciWorkflow}` after the probe found no run. Written by `bkit status row`, not folded. Telemetry only; gate-refusal re-entry is bounded by `ship-gate-refusal` rows (`ship.merge.maxAttempts`). |
 | `engine-action` | `{type, action, key, hash, ref, at}` | An engine action unsafe to repeat, recorded once done (`.bkit/jsonl.md` § `engine-action` rows). No `workflow`; not folded, every reader skips it. |
@@ -732,7 +732,7 @@ The engine returns `progressLine` after a successful numbered completion. The or
 
 ```text
 Progress: █████░░░░░ 50% · Step 8/16 Plan Verify · Group 2 of 3
-Progress: ████████░░ 83% · Step 10/12 Merge Gate + Merge PR · Attempt 2 of 3
+Progress: █████████░ 91% · Step 10/11 Merge Gate + Merge PR · Attempt 2 of 3
 ```
 
 The line describes the current numbered position, rather than elapsed time or a count of completed rows. Flat workflows divide the current number by their distinct numbered positions. Build expands Steps 7-9 for each current plan group: with `G` groups its total is `6 + 3G + 7`; inside group ordinal `g`, completed units are `6 + 3(g - 1) + (n - 6)`, and after the loop they are `6 + 3G + (n - 9)`. Sparse group markers map to their order in the plan. A missing plan uses one group, and each emission reads the plan again, so added groups immediately change the denominator.
@@ -855,6 +855,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
    - **Feature branch:** `git add -A` minus the `bkit.workflows.worktrees.copy` entries (`.env` never lands) → commit `docs({FID}): {phase} aborted bkit [skip ci]` (handover or not) → push `--mode=abort`. With an open PR it exits 9 and does not push, because a `[skip ci]` head empties the PR's check rollup. The record stays committed locally. `gh` cannot answer → exit 80, no push → probe via `list_pull_requests`, re-run with `--open-pr=<n>|none`.
    - **`dev` / `main` / detached** (debug adopting `dev` / `main`): nothing staged, committed or pushed from the checkout; half-done code never reaches a shared branch. Only the run's own record is carried into a throwaway `origin/dev` checkout: the `.md` logs it wrote in its log folder, that folder's `.jsonl` lines `HEAD` lacks, and the uncommitted rows of that workflow at or after the run's `workflow-started` in `docs/*.jsonl` / `.bkit/*.jsonl` (not `.bkit/issues.jsonl` or the stats script's `chat` / `run` rows; no start row → none) → one `chore({FID}): {phase} FAILED bkit [skip ci]` commit, as ship's flush. Refused / out of retries → exit 10; fetch / checkout failure → exit 11; record stays in the checkout. A run in place on `dev` also keeps its own commits on local `dev` unpushed (the Failure Path never pushes them), and the hand-back never resets or removes a path its shared-checkout record lists, nor carries the record's foreign ledger rows; the record is removed once the hand-back has run. Landed → hand-back removes from the checkout only what was carried, so a later `dev` fast-forward does not stop on it: a carried log identical to the landed copy → removed (untracked) or restored to `HEAD` (tracked); a carried ledger loses exactly the carried lines (equal to `HEAD` → restored; untracked and empty → removed). Staged paths, or a log changed since it landed, stay, logged.
    - Prints the `### Workflow Handover` `comment` (null without a handover): blob link at the pushed ref (none if nothing pushed) + verbatim body; the orchestrator posts it.
+   - Reports `localDev`; the orchestrator adds a non-null `line` to the final message.
 
 5. **STOP** — no downstream steps.
 
@@ -1224,7 +1225,7 @@ The following table describes the local discovery route and shared step mechanic
 
 **Failure Path** includes a conditional handover via `@bkit-debug-abort-handover` when a `MAX_*` limit is exhausted, a `.rebase-failed` sentinel existed, or the run is in `SOAK` mode → `debug-handover.md`; **Loop Question** `Stop` runs the same `context diff` + `@bkit-debug-abort-handover` handover (opening with the question and answer, ending with the resume line), posts it via `workflows handover --post --push`, and releases the lock in its own step with the run staying `IN_PROGRESS` (never `workflows fail`). `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`. In PR mode `bkit [verbose ci]` is kept (not stripped), because the investigator wants verbose CI to continue (§ `bkit [verbose ci]` Marker Propagation, cleanup invariant).
 
-### `/bkit-ship` — 12 steps
+### `/bkit-ship` — 11 steps
 
 **Goal:** reconcile the local and remote feature branches, verify the resulting PR, land docs and bookkeeping on it, merge to `dev`, and remove only landed work. Staging is path-scoped via `bkit ledgers commit` (frozen allow-list). `BOOK_ROOT` = `{WORKTREE_PATH}` resolves the single tree every status write targets. `{OUTBOX}` (`.bkit/cli.md`) survives guarded cleanup.
 
@@ -1265,7 +1266,7 @@ The following table describes the local discovery route and shared step mechanic
 - The remote feature ref is deleted only at its proved landed tip, through a lease-guarded push, and retained when origin refuses it. This does not block close-record landing or lock release. GitHub's repository-managed automatic branch deletion is a separate setting outside this guarantee.
 - `bkit ledgers union` never carries `.bkit/issues.jsonl`: the `SHIPPED` row is pre-merge, so unioning it into `dev` after a pre-merge failure would mark an unmerged feature shipped.
 
-**Tier-1 carrier:** `bkit runs gate` + `bkit ledgers` + the `TIMEOUTS` table (`commands/workflow/runs.test.ts`, `commands/workflow/ledgers.test.ts`, `.bkit/core/engine/shared/timeouts.test.ts`). **Tier-2 carrier:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` (no `git add -A`, `bkit ledgers` staging, `BOOK_ROOT` status writes, `--match-head-commit`, canonical 14 step keys, pre-merge pushes confined to Step 2 PR open + Step 4 merge push + Commit + Push Bookkeeping, none forced, no hand-written `dev` checkout or push, `.deferred-blocked` writer under `BOOK_ROOT`). **Tier-3 carrier:** detector corpus.
+**Tier-1 carrier:** `bkit runs gate` + `bkit ledgers` + the `TIMEOUTS` table (`commands/workflow/runs.test.ts`, `commands/workflow/ledgers.test.ts`, `.bkit/core/engine/shared/timeouts.test.ts`). **Tier-2 carrier:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` (no `git add -A`, `bkit ledgers` staging, `BOOK_ROOT` status writes, `--match-head-commit`, canonical 11 step keys, pre-merge pushes confined to Step 2 PR open + Step 4 merge push + Commit + Push Bookkeeping, none forced, no hand-written `dev` checkout or push, `.deferred-blocked` writer under `BOOK_ROOT`). **Tier-3 carrier:** detector corpus.
 
 <!-- prettier-ignore -->
 | Step | Subagent(s) | Notes |
@@ -1280,9 +1281,8 @@ The following table describes the local discovery route and shared step mechanic
 | 7 — Prune Skills | — | `skills recommend` reports each current skill, recommendation and reason only on success without a skip. `skills prune --artifact` removes unlisted non-`bkit-*` skills from the union of folders and lock entries, retaining recommendations and outcomes in `ship-prune-skills.md`. Missing-registry, recommendation, uninstall and summary-refresh warnings are narrated without blocking. `steps finish` records the report before refreshing `ship-summary.md`. |
 | 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
 | 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
-| 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
-| 11 — Update Local Dev | — | `bkit branches sync-dev`: fetch + fast-forward local `dev` to `origin/dev`, no checkout (`merge --ff-only` + frozen install when the main checkout is on `dev` and `dev` moved; install failure → exit 16 → **Failure Path**). Local-only `dev` commits → logged with the publish command, never pushed; step still passes. Step key `ship-switch-to-dev`. |
-| 12 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 12 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
+| 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 11 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
+| 11 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 11 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
 
 **Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.rebase-failed` and `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when `.rebase-failed` or `.deferred-blocked` was present or max-retry is exhausted. **Merge Question** `Stop` runs `context diff` + `@bkit-debug-abort-handover` to write `ship-handover.md` (with the question, answer, resume line and any `Next step:`), pushes it via `workflows handover --post --push` in its own block with exit 80 and route/message handling, then releases the lock in a separate step and stops with the run `IN_PROGRESS` (never `workflows fail`).
 
@@ -1541,7 +1541,7 @@ Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a d
 | --- | --- |
 | `/bkit-design`, `/bkit-plan` | Squash feature branch to `dev`, push `dev`, `bkit worktrees remove --branch=feat/{FID}` (workflow-created worktree only; local + remote branch deleted unless another worktree holds it). |
 | `/bkit-build`, `/bkit-debug` | Worktree persists for follow-up phases. |
-| `/bkit-ship` | Step 12 dedicated cleanup: `bkit worktrees remove --branch={SHIP_BRANCH}` (removes uncommitted changes too, clears the marker, prunes, deletes the branch unless another worktree holds it). |
+| `/bkit-ship` | Step 11 dedicated cleanup: `bkit worktrees remove --branch={SHIP_BRANCH}` (removes uncommitted changes too, clears the marker, prunes, deletes the branch unless another worktree holds it). |
 
 **Manual cross-IDE handoff** (user-triggered):
 
@@ -1591,7 +1591,7 @@ Build Steps 7-14 post-code failures (code, test, gate, challenge, verify or CI)
 | Label | Added by | When |
 | --- | --- | --- |
 | `bkit:auto` | Human (via tracker UI) at issue creation | Opt-in gate for `/bkit-auto` CI-mode (ship / debug) dispatch: the `bkit_gate` job in `bkit-cloud.yml` starts no agent when it is absent. No workflow removes it; build and debug re-read it after their push and stop nothing. |
-| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; the phase persists and `bkit:question` is cleared. A debug next-step adds `next:debug`; other failures require human triage. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 12 `bkit:merged`. |
+| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; the phase persists and `bkit:question` is cleared. A debug next-step adds `next:debug`; other failures require human triage. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 11 `bkit:merged`. |
 | `bkit:question` | Question handover of any workflow | Workflow stopped `IN_PROGRESS` waiting on an open question; the phase persists, `bkit:failed` and `next:*` are cleared, and Linear/Jira moves to `review`. Cleared by every phase start, failure or `--next` transition. |
 
 ### Tracker-specific state
@@ -1603,9 +1603,9 @@ Issue state semantics (GitHub `open`/`closed` + Projects v2; Linear / Jira `prog
 | --- | --- |
 | `issue-update-phase` | Step 1 of every phase. Sets phase label, tracker-specific "active" state. |
 | `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Keeps the phase, sets the next queue label where applicable and moves the board or issue state to review. |
-| `issue-update-merged` | `/bkit-ship` Step 12. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
+| `issue-update-merged` | `/bkit-ship` Step 11. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
 | `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label; a failure before the lock keeps the waiting `next:*`. |
-| `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 12 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
+| `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 11 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
 
 ### Comment lifecycle
 
@@ -1678,7 +1678,7 @@ Precedence: `bkit [force build]` wins. bkit's own `bkit-ci.yml` reads markers fr
 | `chore({FID}): summary bkit [skip ci]` (design Step 10 summary, plan Step 7 summary) | `bkit [skip ci]` |
 | `fix({FID}): {description}` (debug Step 7 failure-remediate) | none — Step 9 pushes this commit directly so `fix(...)` becomes the CI-triggering HEAD (dodges `^chore:`-prefix Vercel-ignore rules and partial-tier demotion). `{description}` derived from first `DONE — Step` line in `debug-failure-remediate-{NORMAL_ATTEMPT}-log.md`. Debug Step 8 adds no intermediate `chore(...)` commit before push. |
 | `docs({FID}): ship bookkeeping` (ship Step 8, on `{SHIP_BRANCH}` before the merge) | `bkit [skip ci]` — CI is carried forward from `CODE_HEAD` (§ `/bkit-ship` — Validated-head carry-forward), so the push must not fire a run. |
-| `docs({FID}): ship DONE` (ship Step 12 close-workflow on `dev`, or its `ship-close/{FID}` PR squash subject) | `bkit [skip ci]` |
+| `docs({FID}): ship DONE` (ship Step 11 close-workflow on `dev`, or its `ship-close/{FID}` PR squash subject) | `bkit [skip ci]` |
 | `docs({FID}): {phase} aborted` (design / plan / build / debug Failure Path record on the feature branch) | `bkit [skip ci]` |
 | `chore({FID}): {phase} FAILED` (ship Failure Path — the single flush, carrying the handover and the reconciled branch-side artifacts, so ship emits no `aborted` commit; design / plan / build / debug Failure Path from a `dev` / `main` checkout, logs and ledgers only) | `bkit [skip ci]` |
 | `chore({FID}): close-workflow` (build Step 16 — opted-in: `bkit [auto route]` suffix when issue carried `bkit:auto` at close time) | none on base commit; opted-in adds `bkit [auto route]` (loud, not a suppressor) — final HEAD on push, fires `pull_request` synchronize + CI auto-route gate |
@@ -1703,7 +1703,7 @@ An outcome-verification gate. After the final loud push, it confirms that the bk
 - **Build Step 16:** close-workflow commit → `bkit branches push --mode=feature --require-ci` (no PR yet, no CI; on an unshared branch the push first merges `origin/dev`'s `docs/` and ledger commits, as `branches sync --merge-docs` does, so the PR it opens never conflicts on a union-merged ledger) → `bkit prs open` (the PR creation fires CI) → `bkit runs dispatch --pr=`.
 - **Debug Step 11 PR-mode:** close-workflow push (sub-step 2, `--require-ci`) = CI trigger; gate in sub-step 7.
 - **Debug Step 11 LOCAL-mode:** create-pr push (sub-step 6, `--require-ci`) = CI trigger, its block re-deriving `AUTO_ROUTE_SUFFIX`; gate in sub-step 7.
-- **Ship:** out of scope. Step 12 waits for the squash commit's CI run and reads it with one `bkit runs gate --squash-of=<PR> --capstone-only --wait`, which records `ship-merge-ci`. CI-Dispatch at ship would mask the "essential tests skipped" signal that ship backstops.
+- **Ship:** out of scope. Step 11 waits for the squash commit's CI run and reads it with one `bkit runs gate --squash-of=<PR> --capstone-only --wait`, which records `ship-merge-ci`. CI-Dispatch at ship would mask the "essential tests skipped" signal that ship backstops.
 - **Ship Step 9 duplicate-dispatch probe (not the gate):** `bkit runs wait --head=<VALIDATED_HEAD> --branch= --until=present --dispatch-if-absent` probes for a CI-workflow run at that head, presence only (`SHIP_PROBE_ATTEMPTS` x `SHIP_PROBE_INTERVAL_S`), and runs `gh workflow run {bkit.testing.ciWorkflow}` only on no-run. The head move it follows (Path B's Step 4 push of the local `origin/dev` merge) carries `[skip ci]`, so no `pull_request` run fires and the probe dispatches one; a run that did fire at the same SHA is found and reused instead, and the template `bkit-ci.yml` groups `pull_request` by PR number but `workflow_dispatch` by ref — different groups, so neither cancels the other and both runs complete. The probe carries no outcome vocabulary and is never a pass condition (no `self-healed`/`no-ci` path exists at ship): the head-anchored completion poll (`--until=completed`) and `bkit runs gate` at Gate 10 still own the verdict, so the "masks essential tests skipped" objection does not apply. Probe `err` → dispatch. Row `ship-revalidate-dispatch` records `probe` / `dispatched` / `attempts`. The 60s budget is load-bearing: a `pull_request` run surfacing after it reproduces the duplicate this probe removes. Auto-fired runs typically appear ~10-20s after the push, but auto-fire is intermittent, so the probe must keep failing safe to dispatch rather than reading a slow or absent run as "no CI".
 - **Ship Gate 10 + squash `--body ""`:** merge — squash subject = dev HEAD.
 
@@ -1772,9 +1772,9 @@ Rationale: the invariant depends on context, because bkit pushes `[skip ci]` alo
 | `/bkit-build` | 16 (close-workflow) | Final commit `chore({FID}): close-workflow`, no skip tags + `bkit branches push --require-ci` + `bkit prs open` + CI-Dispatch poll | Drops `bkit [skip ci]` from the existing status commit; the PR creation on that head fires `pull_request`; gate confirms dispatch |
 | `/bkit-debug` | 11 (close-workflow) PR-mode | Final commit `chore({FID}): close-workflow`, no skip tags + `git push` + CI-Dispatch poll | PR-mode: close-workflow push is the CI-triggering push; gate in sub-step 7 |
 | `/bkit-debug` | 11 (close-workflow) LOCAL-mode | Separate create-pr push in sub-step 6 + CI-Dispatch poll | LOCAL-mode: create-pr push is the CI-triggering push; gate in sub-step 7 |
-| `/bkit-ship` | 10 (merge-pr) | `bkit prs merge` (`gh pr merge --squash --body ""`) — squash subject becomes dev HEAD, body empty | `gh pr merge` is the only API; empty body strips PR-body `bkit [skip ci]` from the squash subject. Step 12 then gates the squash commit with `bkit runs gate --squash-of=<PR>` (not a CI-Dispatch Gate) |
+| `/bkit-ship` | 10 (merge-pr) | `bkit prs merge` (`gh pr merge --squash --body ""`) — squash subject becomes dev HEAD, body empty | `gh pr merge` is the only API; empty body strips PR-body `bkit [skip ci]` from the squash subject. Step 11 then gates the squash commit with `bkit runs gate --squash-of=<PR>` (not a CI-Dispatch Gate) |
 | `/bkit-ship` | 8 (pre-merge bookkeeping) | `docs({FID}): ship bookkeeping bkit [skip ci]` pushed to `{SHIP_BRANCH}` | Docs, logs, ledgers, skill removals ride the PR; CI carried forward from `CODE_HEAD` by the gate's `--validated`, so no run is spent on them. |
-| `/bkit-ship` | 12 (post-merge close) | `docs({FID}): ship DONE bkit [skip ci]` → `dev`, or a `ship-close/{FID}` PR when `dev` refuses the push | Post-merge status / telemetry only; PR already merged, dev's CI fired by Step 10, no re-trigger needed. |
+| `/bkit-ship` | 11 (post-merge close) | `docs({FID}): ship DONE bkit [skip ci]` → `dev`, or a `ship-close/{FID}` PR when `dev` refuses the push | Post-merge status / telemetry only; PR already merged, dev's CI fired by Step 10, no re-trigger needed. |
 
 All intermediate workflow commits keep `bkit [skip ci]`. Only the trailing `close-workflow` (debug LOCAL: `create-pr`) is unmarked. It is the last commit before the final push, and every close pushes it explicitly.
 
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index cc11d869d..fbe152911 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -321,7 +321,7 @@ describe("ship reconciliation and retry contracts", () => {
     const mergeCommands = fencedLinesByStep(ship).filter(({ line }) => /prs merge\b/.test(line));
     expect(mergeCommands.length).toBeGreaterThan(0);
     for (const { line } of mergeCommands) expect(line).not.toContain("--delete-branch");
-    expect(step(ship, 12)).toMatch(/workflows close[^\n]*--flush[^\n]*--branch=/);
+    expect(step(ship, 11)).toMatch(/workflows close[^\n]*--flush[^\n]*--branch=/);
   });
 
   it("routes MCP safety facts through engine decisions with transport accounting", () => {
@@ -386,12 +386,12 @@ describe("ship reconciliation and retry contracts", () => {
 });
 
 // ---------------------------------------------------------------------------
-// FROZEN — canonical 12 ship-* step-key set
+// FROZEN — canonical 11 ship-* step-key set
 // ---------------------------------------------------------------------------
 //
 // Step NUMBERS may move; KEYS may not.
 //
-// 12 keys total (the canonical ship step set), in run order. Keys are added,
+// 11 keys total (the canonical ship step set), in run order. Keys are added,
 // never renamed.
 
 export const CANONICAL_SHIP_STEP_KEYS: readonly string[] = [
@@ -405,7 +405,6 @@ export const CANONICAL_SHIP_STEP_KEYS: readonly string[] = [
   "ship-prune-skills",
   "ship-bookkeeping-push",
   "ship-merge-pr",
-  "ship-switch-to-dev",
   "ship-close-workflow",
 ] as const;
 
@@ -691,11 +690,11 @@ describe("bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --
 });
 
 // ---------------------------------------------------------------------------
-// POSITIVE — canonical 12 ship-* step-key set
+// POSITIVE — canonical 11 ship-* step-key set
 // ---------------------------------------------------------------------------
 
-describe("bkit-ship.md — canonical 12 ship-* step-key set", () => {
-  it("bkit-ship.md — canonical 12 ship-* step-key set publishes the canonical 12 ship-* step-key set (no invented names)", () => {
+describe("bkit-ship.md — canonical 11 ship-* step-key set", () => {
+  it("bkit-ship.md — canonical 11 ship-* step-key set publishes the canonical 11 ship-* step-key set (no invented names)", () => {
     // Finding 7: agents invent step names. Every canonical key is written, and
     // nothing else is. `ship-close-workflow` is written by `workflows close --flush`
     // (commands/workflow/workflows-close.test.ts); every other key by a
@@ -748,14 +747,26 @@ describe("bkit-ship.md — the merge is pinned to the head the gate passed", ()
 // ---------------------------------------------------------------------------
 
 describe("bkit-ship.md — dev writes live in commands", () => {
-  it("no fence checks out, commits to or pushes dev by hand; sync-dev, close and flush do", () => {
+  it("no fence checks out, commits to or pushes dev by hand; close and flush do", () => {
     const ship = readShip();
     expect(ship).not.toMatch(/locks acquire --kind=dev\b/);
     expect(ship).not.toMatch(/\btrap\b/);
     const lines = fencedLinesByStep(ship).map((l) => l.line);
     expect(lines.some((l) => /\bgit (?:checkout|switch) dev\b/.test(l))).toBe(false);
     expect(lines.some((l) => /\bgit push\b.*\bdev\b/.test(l))).toBe(false);
-    expect(lines.some((l) => /"\{BKIT\}" branches sync-dev\b/.test(l))).toBe(true);
+    expect(
+      lines.some((l) => /"\{BKIT\}" workflows close --workflow=ship\b.*--flush\b/.test(l)),
+    ).toBe(true);
+    expect(
+      lines.some((l) =>
+        /"\{BKIT\}" workflows handover --post --workflow=ship\b.*--flush\b/.test(l),
+      ),
+    ).toBe(true);
+  });
+
+  it("no fence runs branches sync-dev; the close and the flush bring local dev level", () => {
+    const lines = fencedLinesByStep(readShip()).map((l) => l.line);
+    expect(lines.filter((l) => /"\{BKIT\}" branches sync-dev\b/.test(l))).toEqual([]);
     expect(
       lines.some((l) => /"\{BKIT\}" workflows close --workflow=ship\b.*--flush\b/.test(l)),
     ).toBe(true);
@@ -990,8 +1001,8 @@ describe("bkit-ship.md — issue-less runs and the main guard", () => {
     expect(between).toContain("**Failure Path**");
   });
 
-  it("Step 12.3 labels skip when ISSUE_ID is empty", () => {
-    const lines = section(readShip(), /^## .*Step 12 — Close Workflow/, /^### .*Gate/).split("\n");
+  it("Step 11.3 labels skip when ISSUE_ID is empty", () => {
+    const lines = section(readShip(), /^## .*Step 11 — Close Workflow/, /^### .*Gate/).split("\n");
     const start = lines.findIndex((l) => /^3\. /.test(l));
     const end = nextAfter(lines, start, /^4\. /);
     expect(start).toBeGreaterThanOrEqual(0);
@@ -1178,8 +1189,8 @@ describe("bkit-ship.md — red CI names /bkit-debug", () => {
   });
 
   it("Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP", () => {
-    const step12 = section(readShip(), /^## .*Step 12 — /, /^## /);
-    const gate = section(step12, /^1\. Assert that the capstone/, /^2\. /);
+    const step11 = section(readShip(), /^## .*Step 11 — /, /^## /);
+    const gate = section(step11, /^1\. Assert that the capstone/, /^2\. /);
     expect(gate, "no Route: after runs gate --capstone-only").toMatch(/Route:/);
     const route = gate.slice(gate.indexOf("Route:"));
     expect(route).toMatch(/Failure Path/);
diff --git a/.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts b/.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts
index a8164a9d3..8fab43ab8 100644
--- a/.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts
@@ -194,13 +194,14 @@ describe("skip-ci subject convention", () => {
   });
 
   describe("(iv) ship never publishes local dev commits", () => {
-    // `bkit branches sync-dev` lists local-only dev commits and pushes none of
-    // them (commands/workflow/branches-sync.test.ts); ship's own dev commits are
-    // built off origin/dev and carry the token — (i) pins the subjects.
+    // The close brings local dev level by fast-forward only and pushes none of
+    // its commits (commands/workflow/local-dev.test.ts); ship's own dev commits
+    // are built off origin/dev and carry the token — (i) pins the subjects.
     const shipMd = readWorkflow("bkit-ship.md");
 
-    it("ship brings local dev level through bkit branches sync-dev", () => {
-      expect(shipMd).toMatch(/"\{BKIT\}" branches sync-dev\b/);
+    it("ship brings local dev level through bkit workflows close", () => {
+      expect(shipMd).not.toMatch(/"\{BKIT\}" branches sync-dev\b/);
+      expect(shipMd).toMatch(/"\{BKIT\}" workflows close --workflow=ship\b.*--flush\b/);
     });
   });
 });
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index c26f406da..6d7e74480 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -1073,6 +1073,34 @@ describe("pre-worktree commit", () => {
 });
 
 describe("Failure Path", () => {
+  it("every handover that pushes the record ends the final message with its localDev line", () => {
+    const shows = /^(?=.*`localDev\.line`)(?=.*final message)/im;
+    // The question stops of build and debug may take the Failure Path's route, checked here too.
+    const showsOrDelegates = new RegExp(
+      `${shows.source}|Route:? (?:as )?.*\\*\\*Failure Path\\*\\* step 5`,
+      "im",
+    );
+    const sites: Array<[string, RegExp, RegExp]> = [
+      ["design", /Failure Path/, shows],
+      ["plan", /Failure Path/, shows],
+      ["build", /Failure Path/, shows],
+      ["build", /Decision Pause/, showsOrDelegates],
+      ["debug", /Failure Path/, shows],
+      ["debug", /Loop Question/, showsOrDelegates],
+      ["ship", /Failure Path/, shows],
+      ["ship", /Merge Question/, shows],
+    ];
+    const silent = sites.filter(([name, heading, accepted]) => {
+      const lines = section(workflow(name), heading).split("\n");
+      const push = lines.findIndex((l) =>
+        /"\{BKIT\}" workflows handover --post\b.* --(?:push|flush)\b/.test(l),
+      );
+      expect(push, `${name} ${heading}: no pushing handover`).toBeGreaterThanOrEqual(0);
+      return !accepted.test(lines.slice(push + 1).join("\n"));
+    });
+    expect(silent.map(([name, heading]) => `bkit-${name}.md ${heading.source}`)).toEqual([]);
+  });
+
   it.each(PHASES)("%s records the failure through one `workflows fail` call", (name) => {
     const failure = section(workflow(name), /Failure Path/);
     const calls = commandLines(failure, "workflows fail");
@@ -2342,7 +2370,7 @@ describe("diff per reader", () => {
 describe("ship", () => {
   const ship = workflow("ship");
 
-  it("ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-12", () => {
+  it("ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-11", () => {
     expect(ship).not.toContain("Failure Diagnose");
     expect(ship).not.toContain("Failure Remediate");
     expect(ship).not.toContain("ship-failure");
@@ -2350,27 +2378,26 @@ describe("ship", () => {
       .split("\n")
       .filter((l) => /^## \S+ Step \d+ — /.test(l))
       .map((l) => Number(/Step (\d+) —/.exec(l)![1]));
-    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
-    expect(section(ship, /Step 12 — /)).toContain("Close Workflow");
-    expect(section(ship, /Step 11 — /)).toContain("Update Local Dev");
+    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
+    expect(section(ship, /Step 11 — /)).toContain("Close Workflow");
   });
 
   it("post-merge check reads the capstone job alone, at the squash commit", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close).toContain(
       '"{BKIT}" runs gate --squash-of="{PR_NUMBER}" --repo="{OWNER_REPO}" --capstone-only --record="{STATUS}" --wait',
     );
   });
 
   it("the post-merge gate does its own wait: one command, no separate probe or wait", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close.match(/"\{BKIT\}" runs gate /g)).toHaveLength(1);
     expect(close).not.toContain("runs wait");
     expect(close).not.toContain("prs probe");
   });
 
   it("the close removes the worktree and deletes the branch through the command, then leaves it", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close).toContain('--branch="{SHIP_BRANCH}"');
     expect(close).toContain('cd "{REPO_ROOT}"; exit $rc');
     expect(ship).not.toContain('"{BKIT}" worktrees remove');
@@ -2379,10 +2406,11 @@ describe("ship", () => {
     expect(ship).not.toContain("push origin --delete");
   });
 
-  it("brings local dev level through `branches sync-dev`, never a checkout", () => {
-    const step11 = section(ship, /Step 11 — Update Local Dev/);
-    expect(step11).toContain('"{BKIT}" branches sync-dev || exit 1');
-    expect(step11).not.toContain('cd "{REPO_ROOT}"');
+  it("brings local dev level through the close, never a checkout", () => {
+    const close = section(ship, /Step 11 — Close Workflow/);
+    expect(close).toContain('"{BKIT}" workflows close --workflow=ship');
+    expect(ship).not.toContain("branches sync-dev");
+    expect(ship).not.toMatch(/git (?:checkout|switch) dev\b/);
   });
 
   it("skill prune warns and carries on rather than stopping the ship", () => {
@@ -2404,7 +2432,7 @@ describe("ship", () => {
   });
 
   it("closes through `workflows close --flush`", () => {
-    const close = section(ship, /Step 12 — Close Workflow/);
+    const close = section(ship, /Step 11 — Close Workflow/);
     expect(close).toContain('"{BKIT}" workflows close --workflow=ship');
     expect(close).toContain('--flush --token="{LOCK_TOKEN}"');
     expect(close).not.toContain("gh pr create");
@@ -2664,6 +2692,20 @@ describe("design and plan close", () => {
     expect(offer, name).toHaveLength(2);
     for (const l of offer) expect(l, name).toContain(file);
   });
+
+  it("shows the landing's localDev line after FINAL_RETURN", () => {
+    for (const name of ["design", "plan"]) {
+      const close = section(workflow(name), /Close Workflow/);
+      const landing = close.slice(close.indexOf(`"{BKIT}" branches land --workflow=${name}`));
+      expect(landing, `bkit-${name}.md holds the landing's line`).toMatch(
+        /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
+      );
+      const final = close.split("\n").find((l) => l.includes("Final return:"));
+      expect(final, `bkit-${name}.md final return`).toMatch(
+        /display `\{FINAL_RETURN\}`[^\n]*`\{LOCAL_DEV_LINE\}`/,
+      );
+    }
+  });
 });
 
 describe("PR fallback", () => {
@@ -3323,6 +3365,27 @@ describe("debug on dev", () => {
     expect(line).toContain("**Action needed — Foreign path:**");
     expect(line).not.toMatch(/→ \*\*Failure Path\*\*/);
   });
+
+  it("shows the last dev-pushing verb's localDev line after the close's", () => {
+    const close = section(debug, /Step 11 — Close Workflow/);
+    const push = close.indexOf('"{BKIT}" branches push --mode=dev');
+    const dispatch = close.indexOf('"{BKIT}" runs dispatch --sha="{DEV_SHA}"');
+    const wait = close.indexOf('"{BKIT}" runs wait --head="{DEV_SHA}" --branch=dev --until');
+    expect(push).toBeGreaterThanOrEqual(0);
+    expect(dispatch).toBeGreaterThan(push);
+    expect(wait).toBeGreaterThan(dispatch);
+    expect(close.slice(push, dispatch), "the push holds its line").toMatch(
+      /`localDev\.line`[^\n]*`LOCAL_DEV_LINE`/,
+    );
+    const afterDispatch = close.slice(dispatch, wait);
+    expect(afterDispatch, "the dispatch replaces the line").toContain("`LOCAL_DEV_LINE`");
+    // A resumed dispatch can print null, which must not erase a held line.
+    expect(afterDispatch).toMatch(
+      /(?:non-null|not null)[^\n]*`localDev\.line`|`localDev\.line`[^\n]*(?:non-null|not null)/,
+    );
+    const final = close.split("\n").find((l) => l.includes("Final return:"));
+    expect(final, "final return").toMatch(/display `\{FINAL_RETURN\}`[^\n]*`\{LOCAL_DEV_LINE\}`/);
+  });
 });
 
 describe("ship deferred sweep base", () => {
diff --git a/.bkit/core/engine/checks/status-holes.test.ts b/.bkit/core/engine/checks/status-holes.test.ts
index 399ad01f6..b799eca99 100644
--- a/.bkit/core/engine/checks/status-holes.test.ts
+++ b/.bkit/core/engine/checks/status-holes.test.ts
@@ -390,7 +390,7 @@ describe("computeMandatoryForPath", () => {
     expect(mandatory.has("ship-conflict-resolve")).toBe(false);
     expect(mandatory.has("ship-deferred-sweep")).toBe(false);
     expect(mandatory.has("ship-merge-pr")).toBe(false);
-    expect(mandatory.has("ship-switch-to-dev")).toBe(true);
+    expect(mandatory.has("ship-switch-to-dev")).toBe(false);
     expect(mandatory.has("ship-close-workflow")).toBe(true);
   });
 
@@ -522,6 +522,30 @@ describe("detectHoles", () => {
     expect(missing).toEqual([]);
     expect(unexpected).toEqual([]);
   });
+
+  it("an old ship log that recorded ship-switch-to-dev reports no unexpected step", () => {
+    const status = pathAStatus();
+    const observed = new Set(
+      status.split("\n").map((l) => (JSON.parse(l) as { step: string }).step),
+    );
+    expect(observed).toContain("ship-switch-to-dev");
+    // The step order without the retired step, which only the old log still names.
+    const current = universe.filter((k) => k !== "ship-switch-to-dev");
+    expect(detectHoles(observed, current, "PATH_A").unexpected).toEqual([]);
+    // The full audit lists unexpected steps on its own, so it must accept the key too.
+    expect(auditStatusJsonl(status, shipMd).unexpected).toEqual([]);
+  });
+
+  it("a new ship run without ship-switch-to-dev reports no missing step", () => {
+    const status = pathAStatus()
+      .split("\n")
+      .filter((l) => !l.includes("ship-switch-to-dev"));
+    const observed = new Set(status.map((l) => (JSON.parse(l) as { step: string }).step));
+    expect(detectHoles(observed, universe, "PATH_A").missing).toEqual([]);
+    const merged = new Set(["ship-start-workflow", "ship-close-workflow"]);
+    expect(detectHoles(merged, universe, "MERGED_ON_ENTRY").missing).toEqual([]);
+    expect(auditStatusJsonl(status.join("\n"), shipMd).missing).toEqual([]);
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -772,7 +796,7 @@ describe("step conditionality", () => {
     plan: [8],
     build: [6, 9, 13, 14, 15, 16],
     debug: [4, 5, 6, 7, 8, 9, 10, 11],
-    ship: [4, 11],
+    ship: [4],
   } as const;
 
   it("classifies a step conditional only under the column-0 marker rule", () => {
diff --git a/.bkit/core/engine/checks/status-holes.ts b/.bkit/core/engine/checks/status-holes.ts
index 28c981035..04f4cac8f 100644
--- a/.bkit/core/engine/checks/status-holes.ts
+++ b/.bkit/core/engine/checks/status-holes.ts
@@ -40,7 +40,7 @@ import { ciRoundMatches } from "../ledgers/status.js";
 // three repos and orphans the detector corpus.
 // ---------------------------------------------------------------------------
 
-export const SHIP_STEP_ORDER = [
+export const SHIP_STEP_ORDER: readonly string[] = [
   "ship-start-workflow",
   "ship-worktree-setup",
   "ship-regression-guard",
@@ -51,9 +51,11 @@ export const SHIP_STEP_ORDER = [
   "ship-prune-skills",
   "ship-bookkeeping-push",
   "ship-merge-pr",
-  "ship-switch-to-dev",
   "ship-close-workflow",
-] as const;
+];
+
+/** Ship step keys that old logs hold: never expected and never unexpected. */
+const RETIRED_SHIP_STEPS: ReadonlySet<string> = new Set(["ship-switch-to-dev"]);
 
 /** The step that Path A skips (dev is ancestor → no integration needed). */
 const PATH_B_ONLY_STEPS = new Set<string>(["ship-conflict-resolve"]);
@@ -904,7 +906,7 @@ export function check(
 
   const unexpected: Array<CallRef | { step: string }> = [
     ...[...observed]
-      .filter((k) => !unitOf.has(k) && !pauseRows.has(k))
+      .filter((k) => !unitOf.has(k) && !pauseRows.has(k) && !RETIRED_SHIP_STEPS.has(k))
       .sort()
       .map((step) => ({ step })),
     ...(preJournal ? [] : unexpectedCalls.values()),
@@ -1069,7 +1071,9 @@ export function detectHoles(
   const universeSet = new Set(sourceUniverse);
 
   // Unexpected = observed but not in the source universe
-  const unexpected = [...observed].filter((s) => !universeSet.has(s)).sort();
+  const unexpected = [...observed]
+    .filter((s) => !universeSet.has(s) && !RETIRED_SHIP_STEPS.has(s))
+    .sort();
 
   // Missing = mandatory but not observed
   if (path === "ABORTED") {
diff --git a/.bkit/core/engine/commands/workflow/progress.integration.test.ts b/.bkit/core/engine/commands/workflow/progress.integration.test.ts
index 668d97b69..54d1c8655 100644
--- a/.bkit/core/engine/commands/workflow/progress.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/progress.integration.test.ts
@@ -362,9 +362,9 @@ describe("workflow progress command wiring", () => {
         point: "ship.merge",
         title: "Merge Gate + Merge PR",
         number: 10,
-        total: 12,
-        percent: 83,
-        bar: "████████░░",
+        total: 11,
+        percent: 91,
+        bar: "█████████░",
       },
       {
         workflow: "build",
@@ -544,7 +544,7 @@ describe("workflow progress command wiring", () => {
     expect(flushed.code).toBe(0);
     expect
       .soft(flushed.json.progressLine)
-      .toBe("Progress: ██████████ 100% · Step 12/12 Close Workflow");
+      .toBe("Progress: ██████████ 100% · Step 11/11 Close Workflow");
     expect(flushed.out).toHaveLength(1);
     expect(fs.existsSync(ship.worktree)).toBe(false);
     const landed = git(ship.remote, "show", `dev:${STATUS}`)
@@ -570,7 +570,7 @@ describe("workflow progress command wiring", () => {
       "--placeholder=BASE_PATH=A",
     ]);
     expect(result.code).toBe(0);
-    expect(result.json?.progressLine).toBe("Progress: ███░░░░░░░ 25% · Step 3/12 Base Check");
+    expect(result.json?.progressLine).toBe("Progress: ███░░░░░░░ 27% · Step 3/11 Base Check");
     expect(domainRows(cwd)).toEqual(before);
   });
 
@@ -583,8 +583,8 @@ describe("workflow progress command wiring", () => {
     fs.appendFileSync(path.join(cwd, STATUS), jsonl([setup, book]));
     const before = domainRows(cwd);
     for (const [step, number, expected] of [
-      ["ship-worktree-setup", "3", "Progress: ███░░░░░░░ 25% · Step 3/12 Base Check"],
-      ["ship-bookkeeping-push", "9", "Progress: ████████░░ 75% · Step 9/12 Re-validate"],
+      ["ship-worktree-setup", "3", "Progress: ███░░░░░░░ 27% · Step 3/11 Base Check"],
+      ["ship-bookkeeping-push", "9", "Progress: ████████░░ 82% · Step 9/11 Re-validate"],
     ]) {
       const result = await run(cwd, [
         "steps",
diff --git a/.bkit/core/engine/commands/workflow/step-table.test.ts b/.bkit/core/engine/commands/workflow/step-table.test.ts
index 0be523b3e..16ea1cc83 100644
--- a/.bkit/core/engine/commands/workflow/step-table.test.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.test.ts
@@ -99,8 +99,8 @@ function expectedProgressStep(position: { step?: string; number: number }): numb
 describe("workflow progress", () => {
   it("workflow progress runProgress flat workflow", () => {
     expect(runProgress({ workflow: "ship", step: "ship-merge-pr" })).toMatchObject({
-      percent: 83,
-      progressLine: "Progress: ████████░░ 83% · Step 10/12 Merge Gate + Merge PR",
+      percent: 91,
+      progressLine: "Progress: █████████░ 91% · Step 10/11 Merge Gate + Merge PR",
     });
   });
 
@@ -156,7 +156,7 @@ describe("workflow progress", () => {
   });
 
   it("workflow progress runProgress all workflow numbers", () => {
-    const totals = { design: 12, plan: 8, build: 16, debug: 11, ship: 12 };
+    const totals = { design: 12, plan: 8, build: 16, debug: 11, ship: 11 };
     for (const workflow of Object.keys(totals) as ResumableWorkflow[]) {
       for (const position of WORKFLOW_STEPS[workflow]) {
         const result = runProgress({ workflow, step: position.step, number: position.number });
@@ -168,17 +168,17 @@ describe("workflow progress", () => {
       }
     }
     expect(runProgress({ workflow: "ship", number: 3 }).progressLine).toBe(
-      "Progress: ███░░░░░░░ 25% · Step 3/12 Base Check",
+      "Progress: ███░░░░░░░ 27% · Step 3/11 Base Check",
     );
     expect(
       runProgress({ workflow: "ship", step: "ship-regression-guard", number: 3 }).progressLine,
-    ).toBe("Progress: ███░░░░░░░ 25% · Step 3/12 Base Check");
+    ).toBe("Progress: ███░░░░░░░ 27% · Step 3/11 Base Check");
     expect(runProgress({ workflow: "ship", number: 9 }).progressLine).toBe(
-      "Progress: ████████░░ 75% · Step 9/12 Re-validate",
+      "Progress: ████████░░ 82% · Step 9/11 Re-validate",
     );
     expect(
       runProgress({ workflow: "ship", step: "ship-bookkeeping-push", number: 9 }).progressLine,
-    ).toBe("Progress: ████████░░ 75% · Step 9/12 Re-validate");
+    ).toBe("Progress: ████████░░ 82% · Step 9/11 Re-validate");
     expect(runProgress({ workflow: "build", step: "build-plan-tests" }).percent).toBe(
       runProgress({ workflow: "build", step: "build-plan-tasks" }).percent,
     );
@@ -201,12 +201,12 @@ describe("workflow progress", () => {
   it("workflow progress runProgress attempt suffix", () => {
     expect(
       runProgress({ workflow: "ship", step: "ship-merge-pr", attempt: 1, max: 3 }).progressLine,
-    ).toBe("Progress: ████████░░ 83% · Step 10/12 Merge Gate + Merge PR");
+    ).toBe("Progress: █████████░ 91% · Step 10/11 Merge Gate + Merge PR");
     expect(
       runProgress({ workflow: "ship", step: "ship-merge-pr", attempt: 2, max: 3 }).progressLine,
-    ).toBe("Progress: ████████░░ 83% · Step 10/12 Merge Gate + Merge PR · Attempt 2 of 3");
+    ).toBe("Progress: █████████░ 91% · Step 10/11 Merge Gate + Merge PR · Attempt 2 of 3");
     expect(runProgress({ workflow: "ship", step: "ship-merge-pr", attempt: 2 }).progressLine).toBe(
-      "Progress: ████████░░ 83% · Step 10/12 Merge Gate + Merge PR · Attempt 2",
+      "Progress: █████████░ 91% · Step 10/11 Merge Gate + Merge PR · Attempt 2",
     );
   });
 
@@ -449,6 +449,19 @@ describe("bkit status resume", () => {
     });
   });
 
+  it("a ship stopped after ship-switch-to-dev resumes at Close Workflow (Step 11)", async () => {
+    const file = log([
+      ...setUp("ship"),
+      done("ship", "ship-merge-pr"),
+      done("ship", "ship-switch-to-dev"),
+    ]);
+    expect((await resume("ship", file)).json).toMatchObject({
+      step: "ship-close-workflow",
+      number: 11,
+      title: "Close Workflow",
+    });
+  });
+
   it("a retry decision with no loop row before it places no resume point", async () => {
     const file = log([
       ...setUp("build"),
diff --git a/.bkit/core/engine/commands/workflow/step-table.ts b/.bkit/core/engine/commands/workflow/step-table.ts
index 9b4156660..c8d32e386 100644
--- a/.bkit/core/engine/commands/workflow/step-table.ts
+++ b/.bkit/core/engine/commands/workflow/step-table.ts
@@ -198,15 +198,14 @@ export const WORKFLOW_STEPS: Readonly<Record<ResumableWorkflow, readonly Workflo
       title: "Merge Gate + Merge PR",
       resumeAt: "ship-merge-pr",
     },
-    { step: "ship-switch-to-dev", number: 11, title: "Update Local Dev" },
-    { step: "ship-close-workflow", number: 12, title: "Close Workflow" },
+    { step: "ship-close-workflow", number: 11, title: "Close Workflow" },
   ],
 };
 
 /**
- * Rows of steps a workflow no longer has that still place a resume point: the
- * old build challenge steps ran after the reports, so a run stopped in them
- * resumes at Run Tests.
+ * Rows of steps a workflow no longer has that still place a resume point: a run
+ * stopped in an old build challenge step resumes at Run Tests, and a ship run
+ * stopped after the old `dev` sync step resumes at Close Workflow.
  */
 export const RETIRED_STEPS: Readonly<Partial<Record<ResumableWorkflow, Record<string, string>>>> = {
   build: {
@@ -214,6 +213,7 @@ export const RETIRED_STEPS: Readonly<Partial<Record<ResumableWorkflow, Record<st
     "build-challenge-remediate": "build-run-tests",
     "build-challenge-tests": "build-run-tests",
   },
+  ship: { "ship-switch-to-dev": "ship-close-workflow" },
 };
 
 /**
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 18e234170..3a1204443 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -173,7 +173,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim.
 
 ---
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 11970e356..412e25b33 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -123,7 +123,7 @@ _No tracker connected, skip step._
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `debug-summary.md` content verbatim.
 
 ---
@@ -785,6 +785,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```
      Route:
      - **If** exit 81 → end turn, re-run this block.
+     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
@@ -849,6 +850,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      "{BKIT}" runs dispatch --sha="{DEV_SHA}" --fid={FID} {LABEL_FLAGS} --file="{STATUS}" --workflow=debug --step=debug-close-workflow {LIVE_SKIPPED} --invocation="{INVOCATION}"
      ```
 
+     A non-null `localDev.line` replaces `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 0 → hold the printed `head` as `DEV_SHA` → wait below.
      - **If** exit 81 **or** 80 → hold `head` as `DEV_SHA` → **CI wait turn-loop** polling `runs wait --head="{DEV_SHA}" --branch=dev --once`, recording with `runs handoff` (`--pr=` empty, `--head="{DEV_SHA}"`) → re-run this block with `--invocation="{INVOCATION}"`, `--sha="{DEV_SHA}"` re-held from each printed `head` (including `repoll`).
@@ -891,7 +893,7 @@ Clear `SENSITIVE_APPROVED` on entry.
 9. **If** `PR_NUMBER` is set (PR-mode only) → re-read the issue's labels after the push, to report a removed `bkit:auto`:
 
 10.
-11. Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+11. Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 12. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
 ### 🔒 Gate 11 — Close Workflow
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index 2478ce2de..299a7c0c4 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -97,7 +97,7 @@ _No tracker connected, skip step._
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `design-summary.md` content verbatim.
 
 ---
@@ -567,13 +567,13 @@ _No tracker connected, skip step._
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3.
 4.
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index 6905c52e3..483f3b9df 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -97,7 +97,7 @@ _No tracker connected, skip step._
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `plan-summary.md` content verbatim.
 
 ---
@@ -502,13 +502,13 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
 3.
 4.
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 7966eb115..d4cfd3c74 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -47,9 +47,9 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 _No tracker connected, skip step._
@@ -116,6 +116,7 @@ _No tracker connected, skip step._
    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
    **If** the push failed → do not claim success on the tracker.
+   Add a non-null `localDev.line` to the final message.
 
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim. **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
 
@@ -813,7 +814,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
    - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
@@ -830,24 +831,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 ---
 
-## 🤖 Step 11 — Update Local Dev
-
-**Run only if** `state` = MERGED.
-
-1. Fast-forward local `dev` to `origin/dev`, then finish:
-   ```bash
-   "{BKIT}" branches sync-dev || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
-   ```
-
-### 🔒 Gate 11 — Update Local Dev
-
-- [ ] Local `dev` synced (`branches sync-dev`)
-- [ ] Mechanical checks passed (`steps finish`)
-
----
-
-## 🤖 Step 12 — Close Workflow
+## 🤖 Step 11 — Close Workflow
 
 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
    ```bash
@@ -863,7 +847,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 
    ```bash
-   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=11 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
    cd "{REPO_ROOT}"; exit $rc
    ```
 
@@ -873,7 +857,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
-### 🔒 Gate 12 — Close Workflow
+### 🔒 Gate 11 — Close Workflow
 
 ```bash
 "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index b2e6fd742..324ad8369 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -201,7 +201,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->
 
 ---
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 927bbe152..66283cbf9 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -151,7 +151,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `debug-summary.md` content verbatim.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->
 
 ---
@@ -895,6 +895,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```
      Route:
      - **If** exit 81 → end turn, re-run this block.
+     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
@@ -959,6 +960,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      "{BKIT}" runs dispatch --sha="{DEV_SHA}" --fid={FID} {LABEL_FLAGS} --file="{STATUS}" --workflow=debug --step=debug-close-workflow {LIVE_SKIPPED} --invocation="{INVOCATION}"
      ```
 
+     A non-null `localDev.line` replaces `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 0 → hold the printed `head` as `DEV_SHA` → wait below.
      - **If** exit 81 **or** 80 → hold `head` as `DEV_SHA` → **CI wait turn-loop** polling `runs wait --head="{DEV_SHA}" --branch=dev --once`, recording with `runs handoff` (`--pr=` empty, `--head="{DEV_SHA}"`) → re-run this block with `--invocation="{INVOCATION}"`, `--sha="{DEV_SHA}"` re-held from each printed `head` (including `repoll`).
@@ -1032,7 +1034,7 @@ Clear `SENSITIVE_APPROVED` on entry.
     "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --step-number=11 --step-title="Close Workflow" --owner-repo={OWNER_REPO} --tree={BRANCH} {PR_LINKS} {CI_PROOF_FIELDS} --section="Artifacts={OUTBOX}/close-artifacts.md" --section="Telemetry={OUTBOX}/close-telemetry.md" --session-dir="{SESSION_DIR}"
     ```
     <!-- bkit:tracker true end -->
-11. Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+11. Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 12. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
 ### 🔒 Gate 11 — Close Workflow
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index 74016e521..d2b71ccfe 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -125,7 +125,7 @@ description: "Design Feature — Autonomous design phase"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `design-summary.md` content verbatim.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->
 
 ---
@@ -696,7 +696,7 @@ description: "Design Feature — Autonomous design phase"
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -719,7 +719,7 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
    <!-- bkit:tracker true end -->
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index 4cb85a503..277023d86 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -125,7 +125,7 @@ description: "Plan Feature — Autonomous plan generation"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `plan-summary.md` content verbatim.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end -->
 
 ---
@@ -607,7 +607,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -629,7 +629,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
    <!-- bkit:tracker true end -->
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 51a6ca8e9..4b1031d65 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -47,9 +47,9 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 <!-- bkit:tracker github start -->
@@ -144,6 +144,7 @@ description: "Ship Feature — Autonomous merge and archive"
    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
    **If** the push failed → do not claim success on the tracker.
+   Add a non-null `localDev.line` to the final message.
 
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim.<!-- bkit:tracker true start --> Line 1 of the final message = the no-issue warning, when one was emitted.<!-- bkit:tracker true end --> **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
 
@@ -901,7 +902,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
    - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
@@ -918,24 +919,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 ---
 
-## 🤖 Step 11 — Update Local Dev
-
-**Run only if** `state` = MERGED.
-
-1. Fast-forward local `dev` to `origin/dev`, then finish:
-   ```bash
-   "{BKIT}" branches sync-dev || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
-   ```
-
-### 🔒 Gate 11 — Update Local Dev
-
-- [ ] Local `dev` synced (`branches sync-dev`)
-- [ ] Mechanical checks passed (`steps finish`)
-
----
-
-## 🤖 Step 12 — Close Workflow
+## 🤖 Step 11 — Close Workflow
 
 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
    ```bash
@@ -955,7 +939,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    <!-- bkit:tracker true end -->
 
    ```bash
-   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=11 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
    cd "{REPO_ROOT}"; exit $rc
    ```
 
@@ -972,7 +956,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
-### 🔒 Gate 12 — Close Workflow
+### 🔒 Gate 11 — Close Workflow
 
 ```bash
 "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index f85b349df..546d43369 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -28,3 +28,9 @@
 {"schema":3,"ts":1798616338678,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":24,"lastConfirmed":1798616338678}
 {"schema":3,"ts":1798616820885,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":25,"lastConfirmed":1798616820885}
 {"schema":3,"ts":1798618094040,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":26,"lastConfirmed":1798618094040}
+{"schema":3,"ts":1798618411403,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":27,"lastConfirmed":1798618411403}
+{"schema":3,"ts":1798621603547,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":28,"lastConfirmed":1798621603547}
+{"schema":3,"ts":1798622034871,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":29,"lastConfirmed":1798622034871}
+{"schema":3,"ts":1798622377630,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":30,"lastConfirmed":1798622377630}
+{"schema":3,"ts":1798622729996,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":31,"lastConfirmed":1798622729996}
+{"schema":3,"ts":1798624662748,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":32,"lastConfirmed":1798624662748}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 26846fbef..5924205c7 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1489,7 +1489,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:690`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:691`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1733,7 +1733,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:690`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:691`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -6403,6 +6403,15 @@ After the owner replies, record the answer (`"{BKIT}" status row --file="{STATUS
 **Else** → post `comment` (when non-null) → step {{step}}.
 ```
 
+### workflow-handover-local-dev
+
+- workflow: where-used
+- carriers: workflow all except `bkit-auto`
+
+```text
+Add a non-null `localDev.line`.
+```
+
 ### workflow-record-not-pushed
 
 - retired: yes
@@ -7578,6 +7587,15 @@ Final return: Display `{{summary}}` content verbatim as final message to user; d
 Final return: Display `{{summary}}` content verbatim as final message to user; do NOT summarise or trim; do NOT auto-invoke.
 ```
 
+### workflow-final-local-dev
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+End with `{LOCAL_DEV_LINE}` when held.
+```
+
 ### workflow-final-warning
 
 - workflow: where-used
@@ -11121,6 +11139,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
    - **Feature branch:** `git add -A` minus the `bkit.workflows.worktrees.copy` entries (`.env` never lands) → commit `docs({FID}): {phase} aborted bkit [skip ci]` (handover or not) → push `--mode=abort`. With an open PR it exits 9 and does not push, because a `[skip ci]` head empties the PR's check rollup. The record stays committed locally. `gh` cannot answer → exit 80, no push → probe via `list_pull_requests`, re-run with `--open-pr=<n>|none`.
    - **`dev` / `main` / detached** (debug adopting `dev` / `main`): nothing staged, committed or pushed from the checkout; half-done code never reaches a shared branch. Only the run's own record is carried into a throwaway `origin/dev` checkout: the `.md` logs it wrote in its log folder, that folder's `.jsonl` lines `HEAD` lacks, and the uncommitted rows of that workflow at or after the run's `workflow-started` in `docs/*.jsonl` / `.bkit/*.jsonl` (not `.bkit/issues.jsonl` or the stats script's `chat` / `run` rows; no start row → none) → one `chore({FID}): {phase} FAILED bkit [skip ci]` commit, as ship's flush. Refused / out of retries → exit 10; fetch / checkout failure → exit 11; record stays in the checkout. A run in place on `dev` also keeps its own commits on local `dev` unpushed (the Failure Path never pushes them), and the hand-back never resets or removes a path its shared-checkout record lists, nor carries the record's foreign ledger rows; the record is removed once the hand-back has run. Landed → hand-back removes from the checkout only what was carried, so a later `dev` fast-forward does not stop on it: a carried log identical to the landed copy → removed (untracked) or restored to `HEAD` (tracked); a carried ledger loses exactly the carried lines (equal to `HEAD` → restored; untracked and empty → removed). Staged paths, or a log changed since it landed, stay, logged.
    - Prints the `### Workflow Handover` `comment` (null without a handover): blob link at the pushed ref (none if nothing pushed) + verbatim body; the orchestrator posts it.
+   - Reports `localDev`; the orchestrator adds a non-null `line` to the final message.
 
 5. **STOP** — no downstream steps.
 
@@ -11671,7 +11690,7 @@ Require `outcome: checked` in this generation.
 **If** CI is selected **and** `REPRO` = true **and** `CI_REPRODUCED` != true → Step 5 once for this generation, including a CI evidence FAIL.
 **If** exit 11 → the selected workflow is still running; poll this exact-head gate once per turn for at most six turns with the same workflow ID and path. Exhaustion → **Failure Path**.
 **Else** (red, skipped, cancelled, absent or unavailable) → **Failure Path**, naming original and verifying evidence. A green configured workflow does not resolve a different selected workflow.
-Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 **Scope:** Fix the feature's failures, and push the fixes to its branch.
 **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or on an open run that spent its fix limit. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
@@ -12048,8 +12067,6 @@ PR merge attempted (`prs merge`)
 The merge options:
 Wait and reply recorded (`status row`)
 Used-up limit given one more allowance only on `Try again` (`counters grant`)
-Fast-forward local `dev` to `origin/dev`, then finish:
-Local `dev` synced (`branches sync-dev`)
 Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
 **If** exit 12 → the squash commit's CI is red. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
 **If** `CLOSE_VIA` = close-pr-open → drop `--ref`, and gate with `--file="{STATUS}"`.
diff --git a/.bkit/pipeline.md b/.bkit/pipeline.md
index 8631db546..4dcdd0868 100644
--- a/.bkit/pipeline.md
+++ b/.bkit/pipeline.md
@@ -268,7 +268,7 @@ Output: a squash-merged PR, updated docs, pruned skills and a torn-down worktree
 | `bkit-ship-deferred-sweep` | Pre-merge completeness gate | Builds the intended-delivery set from the plan's `Acceptance Scenario` sections and `DONE WHEN` fields. FAILs the merge if it finds any unplanned gap (a silent `TODO`, a skipped test). Declared deferrals are resurfaced, never blocking. Gates only what the repo can prove: plan gate checkboxes, `Verification Plan` boxes and `Manual Verification` steps are build-phase process and never gated, and no plan precondition or merge condition blocks, however a log or summary restates it. |
 | `bkit-ship-update-docs` | Docs | Syncs the cataloged docs before the merge, excluding the knowledge and decision ledgers. |
 
-Orchestrator-only ship steps: regression guard, merge, skill pruning, update local dev (`bkit branches sync-dev`, which never checks out `dev`) and close (which removes the worktree). The orchestrator performs the guarded git and tracker operations itself, not through subagents.
+Orchestrator-only ship steps: regression guard, merge, skill pruning and close (which fast-forwards local `dev` without checking it out and removes the worktree). The orchestrator performs the guarded git and tracker operations itself, not through subagents.
 
 ## Audits
 
diff --git a/.bkit/templates.md b/.bkit/templates.md
index 499e4267d..5b66445f8 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -330,7 +330,7 @@ chmod +x .husky/pre-commit .husky/pre-push
   - The hook passes each remote-old and pushed-new commit as `bkit ci min-push --update=<old>:<new>`. A fast-forward bookkeeping increment also qualifies when a successful local full-gate receipt covers an ancestor of the old commit and every change since that checked commit is allowed. A new branch qualifies the same way: a receipt on an ancestor of the pushed commit, with only bookkeeping paths changed since it and no later failure, takes the minimum gate.
   - `bkit ci push-gate --gate=<script>` runs the selected consumer script. A successful deepest full push gate records its clean, unchanged commit and script definitions in the repository's Git metadata. A failed or interrupted full check prevents reuse of earlier evidence until a later full check succeeds. A check still running blocks reuse too; one whose process has exited without finishing counts as failed, and the next full check on that commit clears it. A tests-lock wait that gives up (the lock script's exit 75, with `gave-up` in its status file) is not a check, so it leaves the evidence as it was. `bkit tests run` records the same receipt when it runs the deepest full gate (build Step 12) without `--changed-since`; there, uncommitted paths inside the min-push (bookkeeping) paths do not block it, since every engine call appends to `status.jsonl`, and any uncommitted code, a lock wait (exit 81) or a lighter gate records none. Minimum and revert gates create no full-gate evidence. Receipts are local; a new clone starts without them.
   - `BKIT_PUSH_FAST=1` in front of `git push` runs that push's gate on the whole machine, ahead of every waiting test run (§ Machine lock).
-  - What bkit writes = ship's `--scope=pr` allow-list (`.bkit/workflows.md` § `/bkit-ship` — 12 steps) plus `docs/plans/**` and `docs/audits/**`.
+  - What bkit writes = ship's `--scope=pr` allow-list (`.bkit/workflows.md` § `/bkit-ship` — 11 steps) plus `docs/plans/**` and `docs/audits/**`.
   - A change to a top-level `docs/templates/bkit-audit-*.md` also counts as written by bkit when the file's text through its single `<!-- bkit:end -->` line is the same at both ends of the range, so only the `Project Instructions` section below it changed. A new, deleted or renamed template, a second marker line, or any change at or above the marker keeps the full gate. A template with CRLF line endings never qualifies, because a marker followed by `\r` is not line-anchored. Other templates, such as `docs/templates/bkit-plan.md`, keep the full gate. "What bkit writes" in the `bkit ci min-push` summary covers the audit reports and the audit templates' project sections.
   - The setting takes `package.json` globs: `*` matches one folder and `**` any depth. The default is `[]`, which leaves what bkit writes alone, because the setting only adds to it.
   - `bkit ci min-push` decides from files, never from `[skip ci]`, because that is a typed label and GitHub reads the last commit only.
diff --git a/.bkit/version b/.bkit/version
index b936ba20d..6cb24ea31 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "0f67b0f15c0faf6f2e9a3e41ed580d960bf937a004aea174da92bd4e6ba3e5b6",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "ef687d8f108136c52104dcc51fca5138dcd0beda7d14acdc0a72b29c49fe75a3",
-    ".claude/commands/bkit-build.md": "366e64abf285e02e28e3898e0b5677176b91dca0eabb2922317096667e2cdcc5",
-    ".claude/commands/bkit-debug.md": "cfedd1891fa7f9024b96b5dc546923699f5696188c98f67a522b8674b1b5f03d",
-    ".claude/commands/bkit-design.md": "1c60b3b3ae6cf2f974377b14584d4f355989d386900242d7f37f6e11012b3f23",
-    ".claude/commands/bkit-plan.md": "c6a63218e0082d613e1bdd2d19e4db426e999e8c8eafef4379c46dff93f413af",
-    ".claude/commands/bkit-ship.md": "2bb31655ef1ab8c23ff5a79129fc3e0869b4d038b6be131d803afdd8a4182477",
+    ".claude/commands/bkit-build.md": "1697d7812e8465615503caed20beccb4ad8ebea8cfca87c71333533605082a7f",
+    ".claude/commands/bkit-debug.md": "28f8ac81cf81cdbfbd3427f917d8f7c04de628558a2ea5c95d2960d57c16fc0f",
+    ".claude/commands/bkit-design.md": "9978dff121e4c9b726474a45e91cb1daee677ef62a65f2c8d95ddcb83e621426",
+    ".claude/commands/bkit-plan.md": "82c002baeb1c9a365ccf40de0528e6c9bac5c254a5c9fb29cf1d8b3eeb4e3002",
+    ".claude/commands/bkit-ship.md": "e523aca571ca591917ddae0951062dd1fa0c8f3ec35975fbb736cd0bbc70f40c",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "fe03b235b10f00509e019ef48f9d1fdf16c6d330e3f68266e20ac6caafa8b92d",
     ".claude/agents/bkit-utility-update-documentation.md": "504d4981a2aa36e2da5028045cf67cd33ca12c06a7209cdfea1ae408fa25c24e",
     ".cursor/commands/bkit-auto.md": "3ca714babcce31ee28148f8346ad45357dc87064e3aa440398a6281a6e87f876",
-    ".cursor/commands/bkit-build.md": "b8e27b8fbb3ae7aaf493b734b18caf39c99b57161c70c2241f3888a0d3498945",
-    ".cursor/commands/bkit-debug.md": "df5de9852d1bb5582bb325b74548dae8e2d6550a0cc9d5c042979710dd35cfc0",
-    ".cursor/commands/bkit-design.md": "3200909a3fd85a6a65693fb4325e4a000249075dca70bbb270ed5f15da9ab0bb",
-    ".cursor/commands/bkit-plan.md": "45ea9a4d4df4678cea01ef505231aedddd442ed1e32c5edded65d033f55badb4",
-    ".cursor/commands/bkit-ship.md": "28dc4274cb9492bdc4aee6e4489d9f8046daf8cfc240d34daa6fbb9b5a0aa71d",
+    ".cursor/commands/bkit-build.md": "bd58fba35d866cd14a77e5dfa46f6920e83f6ee5c49563741eb060c47ea7722b",
+    ".cursor/commands/bkit-debug.md": "6d204db3348faefdeaf09e440b16ba015a88951edf52509ce3d24321bf1d4103",
+    ".cursor/commands/bkit-design.md": "048b09f979a3fde97c48609067f7d88971642cb0cdd3050ac645f34ec73674a0",
+    ".cursor/commands/bkit-plan.md": "3f15994fd8858e7b17472eb95facecaa4b471fd5d1f2c08fccbeff8884f9d0f9",
+    ".cursor/commands/bkit-ship.md": "ec02a837308aaf9b8f0704fbcdcfa63f37e08ae80eb35752383f5ffdebeea298",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "af812d9212e14f0b4a23a834e41dd50420d879d40c509750dc0cf401ded182ef",
     ".opencode/agents/bkit-utility-update-documentation.md": "c65ee616c339011a0d05548f418ef3985cae741dac24408dff9ff7b4e048ff05",
     ".opencode/commands/bkit-auto.md": "ae41bd1b3f901ba94dee36e75cecc47411dea947f82b9f2ff8f3ead373630be9",
-    ".opencode/commands/bkit-build.md": "7aa6bc897d6a009700b8befc6a8f9dddffa567fa846da5982ed8200297c8f65a",
-    ".opencode/commands/bkit-debug.md": "7f96774b740ceaf286eb7347b207ad507fe9b4134126a2fc3d6d1f63c29aa445",
-    ".opencode/commands/bkit-design.md": "5ba9cd2a75190867c4a6ca8ee5eb6bf23b7bc5b5ef8068ae87e4c3ab5667be19",
-    ".opencode/commands/bkit-plan.md": "30009454f1bb76e0705c9f3e5fca646a8b14788fea2a90c2f12c23a2c795ae3f",
-    ".opencode/commands/bkit-ship.md": "b9226eca7bf76f6cee71baef48a90c18252816dc1742eac6c00f20f7add65e35",
+    ".opencode/commands/bkit-build.md": "b40770eac99ba48d65fe3df37fe1c0fbd5de115f8b2c80bf444ee4c9e379668e",
+    ".opencode/commands/bkit-debug.md": "9c7542cbed653b8cf1eb984e087dd11706a936210b98669c9f569ea81b8a9a85",
+    ".opencode/commands/bkit-design.md": "3cd6006d4b1d8ecf89e876e2f0083b11e02ef0818ca83fc6f1b43916df7f2dd0",
+    ".opencode/commands/bkit-plan.md": "54c2b44ab0fea00bfa60dc80e45d68c9688f1acb3246a6e862a87589a5457298",
+    ".opencode/commands/bkit-ship.md": "b5e505c9f316b42207b180acc9755ae4be24313fdc99ad3fb2a0e508b5ac7ca9",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
     ".opencode/agents/bkit-design-spike.md": "5b6de01b48ef5cec31d92ce87be48ecf6e2243371f344319c69db426e2887485",
@@ -202,7 +202,7 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "2092a70022bd1817c6a3c61c556b1e8baf8d4893cf408584e70271f261793138",
+    ".bkit/templates.md": "80f808958fb51b808f2e84fd9cc0cb3620e9a172d882bc96dbf955cf06d96bc1",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
     ".bkit/cloud.md": "1547cff805dd5dba5c18d7050871def5f74fc18ae184d7d6629bdb122f7612c5",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
@@ -211,8 +211,8 @@
     ".bkit/providers.md": "f2c5e5fb6392e9edc1f871cc971c5571ebd38ffecd7ab34beb2c01c261dcb645",
     ".bkit/prompts.md": "fc122077160697fe48fe0014d59f4e93cbd57a13cf6a19a27b91368117e1cd2b",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "e5faed1b86d12e88c38c4f8a37ef0848bb14ec265ddd11a972799ff6cfdc8c83",
-    ".bkit/README.md": "bc452634ab6693d1a8b7165c0671f482c3c2fd76f6894ba3cee5cf6ec96e3084",
+    ".bkit/workflows.md": "9c04a9963b8c33d936155566abf7c066553ab9343d3e7aa77451fb0ee9b95ef7",
+    ".bkit/README.md": "d836e242993cff5d5dbb26066a0d6be5f14bcfa9df704520e98ec4d4c786c8b2",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
     ".claude/hooks/bkit-guardrails.cjs": "1a7567c4b35e43f41ae71f51ac7bd8f9cd184fa7852d4694541ec1c39f0ef69b",
@@ -229,7 +229,7 @@
     ".cursor/hooks/bkit-readguard.cjs": "5256a60338604d19399c16cdaa51d00a80864fb6b59d88deea8b00c27a6b46e2",
     ".opencode/plugin/bkit-readguard.js": "b3f404358912721c06dc0516b5d8921ee89e14ed8da1b6a2d07d3376801c51c4",
     ".codex/hooks/bkit-readguard.cjs": "c38f691f070b1f67a489590e6948dbfcb88b733ce4b28479e6b7e9d0f5957dc1",
-    ".bkit/pipeline.md": "c22c4f95bd7356db1e53409364a3aca9e8b734db94dfb60924603c91308a20ce",
+    ".bkit/pipeline.md": "d2dd910f8a1f359b6551f629c0ed4089a495a5656f4c5a5a0d992ee3e1181c8b",
     ".claude/agents/bkit-debug-failure-reproduce.md": "94687f58dba742e9def8dd22b387ac0a71dfd6061e6acca88bddff072fc08b82",
     ".cursor/agents/bkit-debug-failure-reproduce.md": "7ee9afe309fe3c3a1e0cec178b5186de81baae50b48b2f79003d0885a1012ddc",
     ".opencode/agents/bkit-debug-failure-reproduce.md": "b233380bcddaea7d22b2b8b94808a009147642b0018e74eed9708a1be33b3a0a",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 0ee68e110..07890497d 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -28,7 +28,7 @@ Design, plan, build, debug and ship route on `canSwitch` from `worktrees serena-
 ├── bkit-plan.md           # Workflow 2/5 — 8 steps; hard stop after summary
 ├── bkit-build.md          # Workflow 3/5 — 16 steps; CI takes over after PR
 ├── bkit-debug.md          # Workflow 4/5 — 11 steps; normal / soak modes, `[repro]`
-├── bkit-ship.md           # Workflow 5/5 — 12 steps; merge → archive → In Review (human closes)
+├── bkit-ship.md           # Workflow 5/5 — 11 steps; merge → archive → In Review (human closes)
 └── bkit-auto.md          # Utility — phase-routed cloud dispatch (plan/build by dispatch; debug/ship by CI on a PR or post-merge `dev`)
 ```
 
@@ -150,7 +150,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Design / plan close never waits for CI:** it creates no PR on the local path, and on the PR path the merge subject carries `bkit [skip ci]` so no run is dispatched. A PR-create-then-wait-then-merge shape (build / debug + ship) is for code, not docs-only closes.
 - **`--delete-branch` is not used by the design / plan PR close:** `gh` also deletes the local branch. That fails when the branch is checked out in a worktree (`git branch -D` refuses), so `gh` returns non-zero after a successful merge. In adopt mode it checks out the base first, which strands a cloud session on `dev`. Head-branch cleanup relies on the repo's auto-delete-head-branches setting.
 - **Adopt mode does no `git worktree add`:** `RUNTIME_WORKTREES` takes the same conservative default as `RUNTIME_DEVPUSHES` (`false` for `CLOUD_CLAUDE` / `UNKNOWN`): a push to `dev` cannot be tested without making it, and a wrong guess strands a session. The claude.ai GitHub proxy does not limit which branches a push can update; it rejects only branch deletions and non-branch pushes such as tags (https://code.claude.com/docs/en/cloud-environments § GitHub proxy). `RUNTIME_WORKTREES=false` works in place on whatever branch the session is already on, with `WORKTREE_PATH=$REPO_ROOT`, and refuses outright if that branch is `dev`. `/bkit-debug` is the exception: it adopts in place in every runtime once there is no `feat/{FID}` to take, `dev` included, because a fix has to land on the branch that went red.
-- **Ship never checks out `dev`:** Step 11 `bkit branches sync-dev` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved). Local-only `dev` commits are listed with the publish command and never pushed, because they are unreviewed work. Step 12 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
+- **Ship never checks out `dev`:** Step 11's `bkit workflows close` fetches and fast-forwards local `dev` without a checkout (`git merge --ff-only` + frozen install only when the main checkout is on `dev` and `dev` moved). Local-only `dev` commits are never pushed, because they are unreviewed work; the `localDev` line counts them. Step 11 stays in the feature worktree until the close lands; the close then removes it and `cd`s to `REPO_ROOT`.
 - **Close-transport audit rows:** `runtime-resolved` (capability table), `transport-fallback` (one gh → MCP transition), `close-transport` (which shape landed which SHA, plus the body-scan result). All three are additive and none is folded. `bkit runtime row` and `bkit prs transport-row` write them, and `bkit runtime assert` and `bkit prs cross-check` read them back.
 - **`FID` slug assertions (`bkit-auto` Step 1, `bkit runs context`):** `bkit fids` holds the regexes (`runs context` checks a CI_DEV slug against the `any` allowlist and recovers a PR's FID with the same marker parsing as `bkit fids parse`, and a strict branch parsing); they are allowlists (canonical `^[0-9]+-[a-z0-9-]+$` for GitHub issue-prefixed slugs, `^[a-z]+-[0-9]+-[a-z0-9-]+$` for Linear-prefixed slugs, `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` for Jira-prefixed slugs, safe `^[a-z0-9][a-z0-9-]*$` for the no-tracker + branch-derive fallback, tracker-agnostic `^([0-9]+|[a-z][a-z0-9]*-[0-9]+)-[a-z0-9-]+$` for the CI_DEV slug arg, `--tracker=any`). They reject path traversal and shell metacharacters in the untrusted PR-body marker before `{FID}` reaches any filesystem path or downstream dispatch. `bkit fids parse` tries the marker first and falls back to the `feat/{FID}` branch only when the marker is missing or malformed, and the fallback resolves `{ISSUE_ID}` too — from the `{FID}` slug (github: leading numeric segment; linear / jira: first two dash-segments, uppercased), each behind its own allowlist — but keeps it only when `.bkit/issues.jsonl` holds a feature row keyed by that FID shape; otherwise it returns `issueId: null` and the run is issue-less with the suffix verbatim as `{FID}`. A branch suffix that is not a lowercase slug exits 3. `bkit runs context` (the `bkit-auto` dispatch) keeps the strict branch parsing, with no feature-row lookup: an FID that embeds an issue id gives that id, an issue-less slug gives none, and any other shape is rejected. Under the no-tracker variant `{ISSUE_ID}` stays empty by design and the comment is skipped. The branch-derive accepts `feat/**` only — the cloud router's `workflow_run` surface is `feat/**` plus `dev`, and no bkit phase mints any other branch prefix.
 - **Step 1 FID resolution in every phase workflow:** design, plan, build, debug and ship write the session prompt verbatim to `{SESSION_DIR}/prompt.md` (`repo info` prints a fresh `sessionDir` per call under `{OUTBOX_ROOT}/sessions/`, pruned after 7 days) and run `bkit fids resolve` on it, under every tracker, `none` included. First hit wins: a `FID` the prompt names (slug, `feat/{FID}`, or a `docs/plans/` path), the `feat/{FID}` branch (with an issue, only when the FID starts with it), the feature logged for the issue in the working tree or on `dev` (several → exit 4), a mint, a free `-b`, `-c`, … suffix. The format check runs last on whichever link won: with an issue the FID must embed that id; with none any lowercase slug passes. A bad `FID` fails before any work, not at `bkit prs open`, which keeps its own check as a backstop.
@@ -159,8 +159,8 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Host skill mirrors are in the `--scope=full` bookkeeping pathspec:** `npx skills remove` deletes `.claude/skills` / `.cursor/skills` / `.opencode/skills` alongside `.agents/skills/<name>`, so the close staging must be able to carry those deletions. `bkit ledgers commit` builds its pathspec via `git ls-files -z --cached --others --exclude-standard`, so an unmatched glob is empty output (never fatal) and `--cached` still emits a tracked-but-deleted mirror, so the deletion stages cleanly. A claude-only consumer with no `.cursor` / `.opencode` mirror sweeps zero for those globs rather than aborting. Without them the prune commit holds only `.agents/skills` + `skills-lock.json` and the mirror deletions leak into the working tree, where the next unrelated staging sweeps them into a foreign commit. A tracked `*.bkit-lock` that was deleted is staged as a deletion too, unless the run's shared-checkout record lists it, and an untracked or changed one never is. A tracked `*.bkit-lock` re-created between the deleted-file listing and the commit is committed with its live body, and the next ledger commit after the lock is released commits the deletion.
 - **Bookkeeping selection:** `bkit ledgers commit --path` names one literal file, including punctuation in its filename, and refuses directories. Only `bkit ci bookkeeping-push` enables the checker's all-months exemption, through its explicit caller allowance.
 - **Ship Step 7 never prunes `bkit-*` skills:** they are bkit render output (Codex host workflow entry points), absent from `.agents/skills.md`. `bkit skills prune` keeps every `bkit-*` skill; without that guard every ship uninstalls them. A missing `.agents/skills.md` skips the prune with a warning (`skipped: "no-registry"`) rather than uninstall everything; a failed uninstall is warned and listed in `failed`. Both exit 0: pruning is housekeeping, so the ship carries on and still closes.
-- **Staging routes through `bkit ledgers commit`, never a shell pathspec:** a pathspec rebuilt inline per block with unquoted word-splitting and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` glob aborts under zsh when unmatched — silently dropping every ledger in a fresh consumer repo, and (worse) swallowing a failed `git add` into a false "nothing to commit" success, since nothing in these blocks sets `set -e`. `bkit ledgers commit` builds the pathspec with `git ls-files` — an unmatched glob is empty output, never an abort — and stages / commits it via `--pathspec-from-file --pathspec-file-nul` rather than a re-interpolated shell string. It refuses to reach `commit` when that list is empty (exit 6): `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index. Ship's markdown stages through it at the Step 8 bookkeeping commit and the Step 12 fix commit, each stopping the step on failure (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`); the Failure Path flush and the Close flush run the same code inside `bkit workflows handover --flush` / `bkit workflows close --flush`. `commands/workflow/ledgers.test.ts` covers the command itself.
-- **Failure Path never calls `bkit runtime assert`:** its non-zero route would loop into itself. `workflows fail` / `handover --push` / `--flush` behave identically in every runtime: record written in the run's tree, then pushed on the feature branch or landed via the throwaway `origin/dev` checkout; refused → `--flush` opens a `ship-failed/{FID}` PR (building on a branch an earlier attempt left, reusing its open PR), else it stays in the run's tree, lost in a cloud container.
+- **Staging routes through `bkit ledgers commit`, never a shell pathspec:** a pathspec rebuilt inline per block with unquoted word-splitting and an `ls docs/plans/*/logs/*/*.jsonl docs/*.jsonl .bkit/*.jsonl` glob aborts under zsh when unmatched — silently dropping every ledger in a fresh consumer repo, and (worse) swallowing a failed `git add` into a false "nothing to commit" success, since nothing in these blocks sets `set -e`. `bkit ledgers commit` builds the pathspec with `git ls-files` — an unmatched glob is empty output, never an abort — and stages / commits it via `--pathspec-from-file --pathspec-file-nul` rather than a re-interpolated shell string. It refuses to reach `commit` when that list is empty (exit 6): `git commit --pathspec-from-file=<empty file>` does not commit nothing, it silently commits whatever is already staged in the index. Ship's markdown stages through it at the Step 8 bookkeeping commit, stopping the step on failure (`.bkit/core/engine/audits/workflows/ship-invariants.test.ts`); the Failure Path flush and the Close flush run the same code inside `bkit workflows handover --flush` / `bkit workflows close --flush`. `commands/workflow/ledgers.test.ts` covers the command itself.
+- **Failure Path never calls `bkit runtime assert`:** its non-zero route would loop into itself. `workflows fail` / `handover --push` / `--flush` behave identically in every runtime: record written in the run's tree, then pushed on the feature branch or landed via the throwaway `origin/dev` checkout; refused → `--flush` opens a `ship-failed/{FID}` PR (building on a branch an earlier attempt left, reusing its open PR), else it stays in the run's tree, lost in a cloud container. A handover's non-null `localDev.line` goes into the final message.
 - **Ship's dev commits carry the book:** ship books in `{WORKTREE_PATH}` (`BOOK_ROOT`); a failed ship never merges. Close and Failure Path copy the book's `*.md` logs the throwaway checkout lacks and union ledgers line-wise (`bkit ledgers union` code; each tree holds rows the other lacks). `handover --worktree=` names the book; default = current tree.
 - **`context-fetch` blocks are selected by ordinal, not by `context` + name:** two blocks may legitimately share a pair — the context-coverage advisory tells consumers a second test lane needs its own `context=e2e` block, and naming is optional — and matching on the pair splices both bodies into one block and writes them to one artifact path. `bkit context list-blocks` numbers every block (`idx`) in one enumeration pass and `bkit context run-block --idx=` runs exactly that one, so selection is total; the artifact path only grows the ordinal when the pair actually repeats, keeping the documented `context-<context>-<name>-<attempt>.md` shape for every single-block context.
 - **Unknown `context-fetch` context is never run:** `fetch` / `run-block` report `not-run` with the bad `context=` named. Running it would make a paid API call in the `web` case and write its output under an empty prefix — a path the `context-*` glob cannot match, dropping the artifact from `artifacts` and from `FETCH_VERDICT`. The narration and the behaviour agree.
@@ -227,9 +227,9 @@ Every phase command (`design`, `plan`, `build`, `debug`, `ship`) shares this ske
 - `build` / `ship`: the base is local `dev` while it is a fast-forward of `origin/dev`. The run narrates the unpushed count, so publish `dev` before the feature PR. The base is `origin/dev` when the two have diverged.
 - `debug`: setup adopts or resumes the existing branch without starting a rebase, preserving the original failed commit for CI evidence ancestry checks. It prepares the worktree's inputs and dependencies, and reports any rebase already in progress for resolution before proceeding.
 
-Local `dev` being ahead of origin does not matter at start or at close. Every close lands from a throwaway `.worktrees/_land-{FID}` off a fresh `origin/dev` and never pushes local-only `dev` commits. Afterwards local `dev` is fast-forwarded only when it is a pure fast-forward, without a checkout (design / plan: `bkit branches land`; ship: Step 11 `bkit branches sync-dev`). Rationale: blocking on unpushed local `dev` would force manual intervention before isolated work. A `design` / `plan` branch never carries those commits, and a `build` / `ship` branch has them published before its PR.
+Local `dev` being ahead of origin does not matter at start or at close. Every close lands from a throwaway `.worktrees/_land-{FID}` off a fresh `origin/dev` and never pushes local-only `dev` commits. Afterwards local `dev` is fast-forwarded only when it is a pure fast-forward, without a checkout (design / plan: `bkit branches land`; ship: Step 11 `bkit workflows close`). Every verb that pushes `dev` reports `localDev`, and the final message shows its `line`. Rationale: blocking on unpushed local `dev` would force manual intervention before isolated work. A `design` / `plan` branch never carries those commits, and a `build` / `ship` branch has them published before its PR.
 
-**Branch placement:** `design`/`plan`/`build`/`debug` write and commit `status.jsonl` on `feat/{FID}`, with no `dev` push mid-lifecycle. The state reaches `dev` once, through the Close squash-merge (design / plan) or the ship PR squash (build / debug). `ship` books every step in the feature worktree (`BOOK_ROOT` = `{WORKTREE_PATH}`) and never checks out `dev`. Its pre-merge rows ride the PR, and its post-merge rows land with the Step 12 close commit. `cloud` is a stateless dispatcher with no `status.jsonl` (tracker comment only). See § `status.jsonl` — workflow state SoT.
+**Branch placement:** `design`/`plan`/`build`/`debug` write and commit `status.jsonl` on `feat/{FID}`, with no `dev` push mid-lifecycle. The state reaches `dev` once, through the Close squash-merge (design / plan) or the ship PR squash (build / debug). `ship` books every step in the feature worktree (`BOOK_ROOT` = `{WORKTREE_PATH}`) and never checks out `dev`. Its pre-merge rows ride the PR, and its post-merge rows land with the Step 11 close commit. `cloud` is a stateless dispatcher with no `status.jsonl` (tracker comment only). See § `status.jsonl` — workflow state SoT.
 
 ### Header bullets
 
@@ -323,7 +323,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `engine-call` | `{type, workflow, at, noun, verb, flags}` | One bkit command dispatched while the run is active: `noun` + `verb` and the flag names (never values). Records the attempt at dispatch entry, not its success. A command git launched (a hook, seen by `GIT_EXEC_PATH` in its environment) writes none, so a hook never leaves the tracked status file dirty after a commit. A command run while the run's repo has a rebase paused writes none either, because `git rebase --continue` refuses a tracked file with an unstaged change. Not folded; step minutes skip it. |
 | `completeness` | `{type, workflow, at, verdict, preJournal, journalSuspect, observed, evidenceHoles, stepHoles, unexercised, unexpected, unattributable, sourceSha}` | The run's completeness verdict, appended at close. `verdict` `CLEAN\|HOLEY` (evidence + step holes only); `preJournal` = the run has no `engine-call` rows (steps-only); `journalSuspect` = closing engine journals but recorded none. A run that closes twice carries one per close; the read path takes the last. Not folded; step minutes skip it. |
 | `ship-gate-refusal` | `{type, workflow, at, exitCode, head}` | One `bkit runs gate` refusal at Step 10, with the gate's exit code and the head it asserted against. Not folded. |
-| `ship-merge-ci` | `{type, workflow, at, sha, run, verdict, reason}` | Step 12's squash-merge CI verdict, written before routing: `verdict` `PASS\|FAIL`, `reason` empty on PASS. Written only for a final verdict: no row while the squash commit has no run (exit 10) or its run is still going (exit 11). A red merge is recorded, never inferred from a missing close row. Not folded. |
+| `ship-merge-ci` | `{type, workflow, at, sha, run, verdict, reason}` | Step 11's squash-merge CI verdict, written before routing: `verdict` `PASS\|FAIL`, `reason` empty on PASS. Written only for a final verdict: no row while the squash commit has no run (exit 10) or its run is still going (exit 11). A red merge is recorded, never inferred from a missing close row. Not folded. |
 | `ship-revalidate-timeout` | `{type, workflow, at, attempt, timeout_s}` | One Step 9 CI wait that ran out: `attempt` = polls made, `timeout_s` = seconds waited. Written by `bkit status row`, not folded. |
 | `ship-revalidate-dispatch` | `{type, workflow, at, head, probe, reason, dispatched, attempts}` | One Step 9 wait. `head` = `VALIDATED_HEAD`; `probe` = presence-probe outcome (`found`/`none`/`err`); `reason` = `head-move` or `gate-refusal`; `dispatched` = whether `bkit runs wait --dispatch-if-absent` ran `gh workflow run {bkit.testing.ciWorkflow}` after the probe found no run. Written by `bkit status row`, not folded. Telemetry only; gate-refusal re-entry is bounded by `ship-gate-refusal` rows (`ship.merge.maxAttempts`). |
 | `engine-action` | `{type, action, key, hash, ref, at}` | An engine action unsafe to repeat, recorded once done (`.bkit/jsonl.md` § `engine-action` rows). No `workflow`; not folded, every reader skips it. |
@@ -732,7 +732,7 @@ The engine returns `progressLine` after a successful numbered completion. The or
 
 ```text
 Progress: █████░░░░░ 50% · Step 8/16 Plan Verify · Group 2 of 3
-Progress: ████████░░ 83% · Step 10/12 Merge Gate + Merge PR · Attempt 2 of 3
+Progress: █████████░ 91% · Step 10/11 Merge Gate + Merge PR · Attempt 2 of 3
 ```
 
 The line describes the current numbered position, rather than elapsed time or a count of completed rows. Flat workflows divide the current number by their distinct numbered positions. Build expands Steps 7-9 for each current plan group: with `G` groups its total is `6 + 3G + 7`; inside group ordinal `g`, completed units are `6 + 3(g - 1) + (n - 6)`, and after the loop they are `6 + 3G + (n - 9)`. Sparse group markers map to their order in the plan. A missing plan uses one group, and each emission reads the plan again, so added groups immediately change the denominator.
@@ -855,6 +855,7 @@ Every command has a `🤖 Failure Path` section before Step 1. Any step, tool or
    - **Feature branch:** `git add -A` minus the `bkit.workflows.worktrees.copy` entries (`.env` never lands) → commit `docs({FID}): {phase} aborted bkit [skip ci]` (handover or not) → push `--mode=abort`. With an open PR it exits 9 and does not push, because a `[skip ci]` head empties the PR's check rollup. The record stays committed locally. `gh` cannot answer → exit 80, no push → probe via `list_pull_requests`, re-run with `--open-pr=<n>|none`.
    - **`dev` / `main` / detached** (debug adopting `dev` / `main`): nothing staged, committed or pushed from the checkout; half-done code never reaches a shared branch. Only the run's own record is carried into a throwaway `origin/dev` checkout: the `.md` logs it wrote in its log folder, that folder's `.jsonl` lines `HEAD` lacks, and the uncommitted rows of that workflow at or after the run's `workflow-started` in `docs/*.jsonl` / `.bkit/*.jsonl` (not `.bkit/issues.jsonl` or the stats script's `chat` / `run` rows; no start row → none) → one `chore({FID}): {phase} FAILED bkit [skip ci]` commit, as ship's flush. Refused / out of retries → exit 10; fetch / checkout failure → exit 11; record stays in the checkout. A run in place on `dev` also keeps its own commits on local `dev` unpushed (the Failure Path never pushes them), and the hand-back never resets or removes a path its shared-checkout record lists, nor carries the record's foreign ledger rows; the record is removed once the hand-back has run. Landed → hand-back removes from the checkout only what was carried, so a later `dev` fast-forward does not stop on it: a carried log identical to the landed copy → removed (untracked) or restored to `HEAD` (tracked); a carried ledger loses exactly the carried lines (equal to `HEAD` → restored; untracked and empty → removed). Staged paths, or a log changed since it landed, stay, logged.
    - Prints the `### Workflow Handover` `comment` (null without a handover): blob link at the pushed ref (none if nothing pushed) + verbatim body; the orchestrator posts it.
+   - Reports `localDev`; the orchestrator adds a non-null `line` to the final message.
 
 5. **STOP** — no downstream steps.
 
@@ -1224,7 +1225,7 @@ The following table describes the local discovery route and shared step mechanic
 
 **Failure Path** includes a conditional handover via `@bkit-debug-abort-handover` when a `MAX_*` limit is exhausted, a `.rebase-failed` sentinel existed, or the run is in `SOAK` mode → `debug-handover.md`; **Loop Question** `Stop` runs the same `context diff` + `@bkit-debug-abort-handover` handover (opening with the question and answer, ending with the resume line), posts it via `workflows handover --post --push`, and releases the lock in its own step with the run staying `IN_PROGRESS` (never `workflows fail`). `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`. In PR mode `bkit [verbose ci]` is kept (not stripped), because the investigator wants verbose CI to continue (§ `bkit [verbose ci]` Marker Propagation, cleanup invariant).
 
-### `/bkit-ship` — 12 steps
+### `/bkit-ship` — 11 steps
 
 **Goal:** reconcile the local and remote feature branches, verify the resulting PR, land docs and bookkeeping on it, merge to `dev`, and remove only landed work. Staging is path-scoped via `bkit ledgers commit` (frozen allow-list). `BOOK_ROOT` = `{WORKTREE_PATH}` resolves the single tree every status write targets. `{OUTBOX}` (`.bkit/cli.md`) survives guarded cleanup.
 
@@ -1265,7 +1266,7 @@ The following table describes the local discovery route and shared step mechanic
 - The remote feature ref is deleted only at its proved landed tip, through a lease-guarded push, and retained when origin refuses it. This does not block close-record landing or lock release. GitHub's repository-managed automatic branch deletion is a separate setting outside this guarantee.
 - `bkit ledgers union` never carries `.bkit/issues.jsonl`: the `SHIPPED` row is pre-merge, so unioning it into `dev` after a pre-merge failure would mark an unmerged feature shipped.
 
-**Tier-1 carrier:** `bkit runs gate` + `bkit ledgers` + the `TIMEOUTS` table (`commands/workflow/runs.test.ts`, `commands/workflow/ledgers.test.ts`, `.bkit/core/engine/shared/timeouts.test.ts`). **Tier-2 carrier:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` (no `git add -A`, `bkit ledgers` staging, `BOOK_ROOT` status writes, `--match-head-commit`, canonical 14 step keys, pre-merge pushes confined to Step 2 PR open + Step 4 merge push + Commit + Push Bookkeeping, none forced, no hand-written `dev` checkout or push, `.deferred-blocked` writer under `BOOK_ROOT`). **Tier-3 carrier:** detector corpus.
+**Tier-1 carrier:** `bkit runs gate` + `bkit ledgers` + the `TIMEOUTS` table (`commands/workflow/runs.test.ts`, `commands/workflow/ledgers.test.ts`, `.bkit/core/engine/shared/timeouts.test.ts`). **Tier-2 carrier:** `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` (no `git add -A`, `bkit ledgers` staging, `BOOK_ROOT` status writes, `--match-head-commit`, canonical 11 step keys, pre-merge pushes confined to Step 2 PR open + Step 4 merge push + Commit + Push Bookkeeping, none forced, no hand-written `dev` checkout or push, `.deferred-blocked` writer under `BOOK_ROOT`). **Tier-3 carrier:** detector corpus.
 
 <!-- prettier-ignore -->
 | Step | Subagent(s) | Notes |
@@ -1280,9 +1281,8 @@ The following table describes the local discovery route and shared step mechanic
 | 7 — Prune Skills | — | `skills recommend` reports each current skill, recommendation and reason only on success without a skip. `skills prune --artifact` removes unlisted non-`bkit-*` skills from the union of folders and lock entries, retaining recommendations and outcomes in `ship-prune-skills.md`. Missing-registry, recommendation, uninstall and summary-refresh warnings are narrated without blocking. `steps finish` records the report before refreshing `ship-summary.md`. |
 | 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
 | 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
-| 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
-| 11 — Update Local Dev | — | `bkit branches sync-dev`: fetch + fast-forward local `dev` to `origin/dev`, no checkout (`merge --ff-only` + frozen install when the main checkout is on `dev` and `dev` moved; install failure → exit 16 → **Failure Path**). Local-only `dev` commits → logged with the publish command, never pushed; step still passes. Step key `ship-switch-to-dev`. |
-| 12 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 12 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
+| 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 11 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
+| 11 — Close Workflow | — | `runs gate --squash-of= --capstone-only --record= --wait` reads the squash commit, waits for its CI run on the PR's base branch to finish, then records the post-merge verdict; only the squash capstone decides. A run still going when the wait runs out is exit 11, with no row. `workflows close --flush` lands the path-scoped close record through the throwaway dev checkout, or a close PR when refused. Guarded cleanup removes a clean workflow-owned worktree and landed local ref only with fresh, matching evidence; dirty/index/unlanded work and changed refs are reported and retained. The remote ref is deleted at its proved landed tip, or remains when origin refuses. Record landing and lock release continue independently of retained work. Gate 11 reads status from dev. Copy/display the summary and tips, update the issue to review, then stop. |
 
 **Failure Path** books in `BOOK_ROOT` (not `--git-common-dir`), runs `bkit workflows fail` (aborts a rebase or merge, appends `workflow-failed`, releases the lock, clears `.rebase-failed` and `.deferred-blocked`), and includes conditional handover via `@bkit-debug-abort-handover` writing `ship-handover.md` when `.rebase-failed` or `.deferred-blocked` was present or max-retry is exhausted. **Merge Question** `Stop` runs `context diff` + `@bkit-debug-abort-handover` to write `ship-handover.md` (with the question, answer, resume line and any `Next step:`), pushes it via `workflows handover --post --push` in its own block with exit 80 and route/message handling, then releases the lock in a separate step and stops with the run `IN_PROGRESS` (never `workflows fail`).
 
@@ -1541,7 +1541,7 @@ Refused (exit 7): `dev` / `main` as the working branch (debug: `main` only), a d
 | --- | --- |
 | `/bkit-design`, `/bkit-plan` | Squash feature branch to `dev`, push `dev`, `bkit worktrees remove --branch=feat/{FID}` (workflow-created worktree only; local + remote branch deleted unless another worktree holds it). |
 | `/bkit-build`, `/bkit-debug` | Worktree persists for follow-up phases. |
-| `/bkit-ship` | Step 12 dedicated cleanup: `bkit worktrees remove --branch={SHIP_BRANCH}` (removes uncommitted changes too, clears the marker, prunes, deletes the branch unless another worktree holds it). |
+| `/bkit-ship` | Step 11 dedicated cleanup: `bkit worktrees remove --branch={SHIP_BRANCH}` (removes uncommitted changes too, clears the marker, prunes, deletes the branch unless another worktree holds it). |
 
 **Manual cross-IDE handoff** (user-triggered):
 
@@ -1591,7 +1591,7 @@ Build Steps 7-14 post-code failures (code, test, gate, challenge, verify or CI)
 | Label | Added by | When |
 | --- | --- | --- |
 | `bkit:auto` | Human (via tracker UI) at issue creation | Opt-in gate for `/bkit-auto` CI-mode (ship / debug) dispatch: the `bkit_gate` job in `bkit-cloud.yml` starts no agent when it is absent. No workflow removes it; build and debug re-read it after their push and stop nothing. |
-| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; the phase persists and `bkit:question` is cleared. A debug next-step adds `next:debug`; other failures require human triage. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 12 `bkit:merged`. |
+| `bkit:failed` | Failure Path of any workflow | Workflow hit its Failure Path; the phase persists and `bkit:question` is cleared. A debug next-step adds `next:debug`; other failures require human triage. Cleared by every phase start (`--phase=*` implies `--failed=off`), including `/bkit-debug` Step 1 and `/bkit-ship` Step 11 `bkit:merged`. |
 | `bkit:question` | Question handover of any workflow | Workflow stopped `IN_PROGRESS` waiting on an open question; the phase persists, `bkit:failed` and `next:*` are cleared, and Linear/Jira moves to `review`. Cleared by every phase start, failure or `--next` transition. |
 
 ### Tracker-specific state
@@ -1603,9 +1603,9 @@ Issue state semantics (GitHub `open`/`closed` + Projects v2; Linear / Jira `prog
 | --- | --- |
 | `issue-update-phase` | Step 1 of every phase. Sets phase label, tracker-specific "active" state. |
 | `issue-update-review` | Close Workflow of `/bkit-design`, `/bkit-plan`, `/bkit-build`, `/bkit-debug`. Keeps the phase, sets the next queue label where applicable and moves the board or issue state to review. |
-| `issue-update-merged` | `/bkit-ship` Step 12. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
+| `issue-update-merged` | `/bkit-ship` Step 11. Ship terminal — drop phase labels, add `bkit:merged`; GitHub left **open**, Linear / Jira `review`. bkit never closes / never sets Done — a human closes on acceptance (merge != acceptance). |
 | `issue-update-failed` | Failure Path. Adds `bkit:failed` additive label; a failure before the lock keeps the waiting `next:*`. |
-| `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 12 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
+| `issue-update-status` | Step 1 (design/plan/build/debug/ship) → "In progress"; phase Close (design/plan/build/debug) → "In review"; `/bkit-ship` Step 11 → "In review" (never "Done" — the board mirrors the issue, which stays open for human close). GitHub Projects v2 board (`bkit.tracker.github.project`; skipped if unset / absent). Linear / Jira no-op (issue state already carries it). |
 
 ### Comment lifecycle
 
@@ -1678,7 +1678,7 @@ Precedence: `bkit [force build]` wins. bkit's own `bkit-ci.yml` reads markers fr
 | `chore({FID}): summary bkit [skip ci]` (design Step 10 summary, plan Step 7 summary) | `bkit [skip ci]` |
 | `fix({FID}): {description}` (debug Step 7 failure-remediate) | none — Step 9 pushes this commit directly so `fix(...)` becomes the CI-triggering HEAD (dodges `^chore:`-prefix Vercel-ignore rules and partial-tier demotion). `{description}` derived from first `DONE — Step` line in `debug-failure-remediate-{NORMAL_ATTEMPT}-log.md`. Debug Step 8 adds no intermediate `chore(...)` commit before push. |
 | `docs({FID}): ship bookkeeping` (ship Step 8, on `{SHIP_BRANCH}` before the merge) | `bkit [skip ci]` — CI is carried forward from `CODE_HEAD` (§ `/bkit-ship` — Validated-head carry-forward), so the push must not fire a run. |
-| `docs({FID}): ship DONE` (ship Step 12 close-workflow on `dev`, or its `ship-close/{FID}` PR squash subject) | `bkit [skip ci]` |
+| `docs({FID}): ship DONE` (ship Step 11 close-workflow on `dev`, or its `ship-close/{FID}` PR squash subject) | `bkit [skip ci]` |
 | `docs({FID}): {phase} aborted` (design / plan / build / debug Failure Path record on the feature branch) | `bkit [skip ci]` |
 | `chore({FID}): {phase} FAILED` (ship Failure Path — the single flush, carrying the handover and the reconciled branch-side artifacts, so ship emits no `aborted` commit; design / plan / build / debug Failure Path from a `dev` / `main` checkout, logs and ledgers only) | `bkit [skip ci]` |
 | `chore({FID}): close-workflow` (build Step 16 — opted-in: `bkit [auto route]` suffix when issue carried `bkit:auto` at close time) | none on base commit; opted-in adds `bkit [auto route]` (loud, not a suppressor) — final HEAD on push, fires `pull_request` synchronize + CI auto-route gate |
@@ -1703,7 +1703,7 @@ An outcome-verification gate. After the final loud push, it confirms that the bk
 - **Build Step 16:** close-workflow commit → `bkit branches push --mode=feature --require-ci` (no PR yet, no CI; on an unshared branch the push first merges `origin/dev`'s `docs/` and ledger commits, as `branches sync --merge-docs` does, so the PR it opens never conflicts on a union-merged ledger) → `bkit prs open` (the PR creation fires CI) → `bkit runs dispatch --pr=`.
 - **Debug Step 11 PR-mode:** close-workflow push (sub-step 2, `--require-ci`) = CI trigger; gate in sub-step 7.
 - **Debug Step 11 LOCAL-mode:** create-pr push (sub-step 6, `--require-ci`) = CI trigger, its block re-deriving `AUTO_ROUTE_SUFFIX`; gate in sub-step 7.
-- **Ship:** out of scope. Step 12 waits for the squash commit's CI run and reads it with one `bkit runs gate --squash-of=<PR> --capstone-only --wait`, which records `ship-merge-ci`. CI-Dispatch at ship would mask the "essential tests skipped" signal that ship backstops.
+- **Ship:** out of scope. Step 11 waits for the squash commit's CI run and reads it with one `bkit runs gate --squash-of=<PR> --capstone-only --wait`, which records `ship-merge-ci`. CI-Dispatch at ship would mask the "essential tests skipped" signal that ship backstops.
 - **Ship Step 9 duplicate-dispatch probe (not the gate):** `bkit runs wait --head=<VALIDATED_HEAD> --branch= --until=present --dispatch-if-absent` probes for a CI-workflow run at that head, presence only (`SHIP_PROBE_ATTEMPTS` x `SHIP_PROBE_INTERVAL_S`), and runs `gh workflow run {bkit.testing.ciWorkflow}` only on no-run. The head move it follows (Path B's Step 4 push of the local `origin/dev` merge) carries `[skip ci]`, so no `pull_request` run fires and the probe dispatches one; a run that did fire at the same SHA is found and reused instead, and the template `bkit-ci.yml` groups `pull_request` by PR number but `workflow_dispatch` by ref — different groups, so neither cancels the other and both runs complete. The probe carries no outcome vocabulary and is never a pass condition (no `self-healed`/`no-ci` path exists at ship): the head-anchored completion poll (`--until=completed`) and `bkit runs gate` at Gate 10 still own the verdict, so the "masks essential tests skipped" objection does not apply. Probe `err` → dispatch. Row `ship-revalidate-dispatch` records `probe` / `dispatched` / `attempts`. The 60s budget is load-bearing: a `pull_request` run surfacing after it reproduces the duplicate this probe removes. Auto-fired runs typically appear ~10-20s after the push, but auto-fire is intermittent, so the probe must keep failing safe to dispatch rather than reading a slow or absent run as "no CI".
 - **Ship Gate 10 + squash `--body ""`:** merge — squash subject = dev HEAD.
 
@@ -1772,9 +1772,9 @@ Rationale: the invariant depends on context, because bkit pushes `[skip ci]` alo
 | `/bkit-build` | 16 (close-workflow) | Final commit `chore({FID}): close-workflow`, no skip tags + `bkit branches push --require-ci` + `bkit prs open` + CI-Dispatch poll | Drops `bkit [skip ci]` from the existing status commit; the PR creation on that head fires `pull_request`; gate confirms dispatch |
 | `/bkit-debug` | 11 (close-workflow) PR-mode | Final commit `chore({FID}): close-workflow`, no skip tags + `git push` + CI-Dispatch poll | PR-mode: close-workflow push is the CI-triggering push; gate in sub-step 7 |
 | `/bkit-debug` | 11 (close-workflow) LOCAL-mode | Separate create-pr push in sub-step 6 + CI-Dispatch poll | LOCAL-mode: create-pr push is the CI-triggering push; gate in sub-step 7 |
-| `/bkit-ship` | 10 (merge-pr) | `bkit prs merge` (`gh pr merge --squash --body ""`) — squash subject becomes dev HEAD, body empty | `gh pr merge` is the only API; empty body strips PR-body `bkit [skip ci]` from the squash subject. Step 12 then gates the squash commit with `bkit runs gate --squash-of=<PR>` (not a CI-Dispatch Gate) |
+| `/bkit-ship` | 10 (merge-pr) | `bkit prs merge` (`gh pr merge --squash --body ""`) — squash subject becomes dev HEAD, body empty | `gh pr merge` is the only API; empty body strips PR-body `bkit [skip ci]` from the squash subject. Step 11 then gates the squash commit with `bkit runs gate --squash-of=<PR>` (not a CI-Dispatch Gate) |
 | `/bkit-ship` | 8 (pre-merge bookkeeping) | `docs({FID}): ship bookkeeping bkit [skip ci]` pushed to `{SHIP_BRANCH}` | Docs, logs, ledgers, skill removals ride the PR; CI carried forward from `CODE_HEAD` by the gate's `--validated`, so no run is spent on them. |
-| `/bkit-ship` | 12 (post-merge close) | `docs({FID}): ship DONE bkit [skip ci]` → `dev`, or a `ship-close/{FID}` PR when `dev` refuses the push | Post-merge status / telemetry only; PR already merged, dev's CI fired by Step 10, no re-trigger needed. |
+| `/bkit-ship` | 11 (post-merge close) | `docs({FID}): ship DONE bkit [skip ci]` → `dev`, or a `ship-close/{FID}` PR when `dev` refuses the push | Post-merge status / telemetry only; PR already merged, dev's CI fired by Step 10, no re-trigger needed. |
 
 All intermediate workflow commits keep `bkit [skip ci]`. Only the trailing `close-workflow` (debug LOCAL: `create-pr`) is unmarked. It is the last commit before the final push, and every close pushes it explicitly.
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 722456260..733211373 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -182,7 +182,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 191a2c691..cf0dbf0bf 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -132,7 +132,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `debug-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -838,6 +838,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```
      Route:
      - **If** exit 81 → end turn, re-run this block.
+     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
@@ -902,6 +903,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      "{BKIT}" runs dispatch --sha="{DEV_SHA}" --fid={FID} {LABEL_FLAGS} --file="{STATUS}" --workflow=debug --step=debug-close-workflow {LIVE_SKIPPED} --invocation="{INVOCATION}"
      ```
 
+     A non-null `localDev.line` replaces `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 0 → hold the printed `head` as `DEV_SHA` → wait below.
      - **If** exit 81 **or** 80 → hold `head` as `DEV_SHA` → **CI wait turn-loop** polling `runs wait --head="{DEV_SHA}" --branch=dev --once`, recording with `runs handoff` (`--pr=` empty, `--head="{DEV_SHA}"`) → re-run this block with `--invocation="{INVOCATION}"`, `--sha="{DEV_SHA}"` re-held from each printed `head` (including `repoll`).
@@ -967,7 +969,7 @@ Clear `SENSITIVE_APPROVED` on entry.
     ```bash
     "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --step-number=11 --step-title="Close Workflow" --owner-repo={OWNER_REPO} --tree={BRANCH} {PR_LINKS} {CI_PROOF_FIELDS} --section="Artifacts={OUTBOX}/close-artifacts.md" --section="Telemetry={OUTBOX}/close-telemetry.md" --session-dir="{SESSION_DIR}"
     ```
-11. Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+11. Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 12. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
 ### 🔒 Gate 11 — Close Workflow
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index 00b52e7c1..8c20d6334 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -106,7 +106,7 @@ description: "Design Feature — Autonomous design phase"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `design-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -632,7 +632,7 @@ description: "Design Feature — Autonomous design phase"
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -651,7 +651,7 @@ description: "Design Feature — Autonomous design phase"
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 7c0631df0..336e12b15 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -106,7 +106,7 @@ description: "Plan Feature — Autonomous plan generation"
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `plan-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -548,7 +548,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -566,7 +566,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index deaa9d030..f67fb7cc5 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -48,9 +48,9 @@ description: "Ship Feature — Autonomous merge and archive"
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 
@@ -125,6 +125,7 @@ description: "Ship Feature — Autonomous merge and archive"
    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
    **If** the push failed → do not claim success on the tracker.
+   Add a non-null `localDev.line` to the final message.
 
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted. **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
 
@@ -854,7 +855,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
    - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
@@ -871,24 +872,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 ---
 
-## 🤖 Step 11 — Update Local Dev
-
-**Run only if** `state` = MERGED.
-
-1. Fast-forward local `dev` to `origin/dev`, then finish:
-   ```bash
-   "{BKIT}" branches sync-dev || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
-   ```
-
-### 🔒 Gate 11 — Update Local Dev
-
-- [ ] Local `dev` synced (`branches sync-dev`)
-- [ ] Mechanical checks passed (`steps finish`)
-
----
-
-## 🤖 Step 12 — Close Workflow
+## 🤖 Step 11 — Close Workflow
 
 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
    ```bash
@@ -906,7 +890,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
    ```bash
-   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=11 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
    cd "{REPO_ROOT}"; exit $rc
    ```
 
@@ -921,7 +905,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
-### 🔒 Gate 12 — Close Workflow
+### 🔒 Gate 11 — Close Workflow
 
 ```bash
 "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 76d4f16bb..ded02b463 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -181,7 +181,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 2aab88f66..879c0ea0f 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -131,7 +131,7 @@ Debug Feature — Autonomous diagnosis and remediation
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `debug-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -837,6 +837,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```
      Route:
      - **If** exit 81 → end turn, re-run this block.
+     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
@@ -901,6 +902,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      "{BKIT}" runs dispatch --sha="{DEV_SHA}" --fid={FID} {LABEL_FLAGS} --file="{STATUS}" --workflow=debug --step=debug-close-workflow {LIVE_SKIPPED} --invocation="{INVOCATION}"
      ```
 
+     A non-null `localDev.line` replaces `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 0 → hold the printed `head` as `DEV_SHA` → wait below.
      - **If** exit 81 **or** 80 → hold `head` as `DEV_SHA` → **CI wait turn-loop** polling `runs wait --head="{DEV_SHA}" --branch=dev --once`, recording with `runs handoff` (`--pr=` empty, `--head="{DEV_SHA}"`) → re-run this block with `--invocation="{INVOCATION}"`, `--sha="{DEV_SHA}"` re-held from each printed `head` (including `repoll`).
@@ -966,7 +968,7 @@ Clear `SENSITIVE_APPROVED` on entry.
     ```bash
     "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --step-number=11 --step-title="Close Workflow" --owner-repo={OWNER_REPO} --tree={BRANCH} {PR_LINKS} {CI_PROOF_FIELDS} --section="Artifacts={OUTBOX}/close-artifacts.md" --section="Telemetry={OUTBOX}/close-telemetry.md" --session-dir="{SESSION_DIR}"
     ```
-11. Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+11. Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 12. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
 ### 🔒 Gate 11 — Close Workflow
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index a6627b1da..e3337ab83 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -105,7 +105,7 @@ Design Feature — Autonomous design phase
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `design-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -631,7 +631,7 @@ Design Feature — Autonomous design phase
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -650,7 +650,7 @@ Design Feature — Autonomous design phase
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 63cf7eec0..15ba4f391 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -105,7 +105,7 @@ Plan Feature — Autonomous plan generation
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `plan-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -547,7 +547,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -565,7 +565,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 6fb6028b6..dbe8bddda 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -47,9 +47,9 @@ Ship Feature — Autonomous merge and archive
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 
@@ -124,6 +124,7 @@ Ship Feature — Autonomous merge and archive
    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
    **If** the push failed → do not claim success on the tracker.
+   Add a non-null `localDev.line` to the final message.
 
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted. **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
 
@@ -853,7 +854,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
    - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
@@ -870,24 +871,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 ---
 
-## 🤖 Step 11 — Update Local Dev
-
-**Run only if** `state` = MERGED.
-
-1. Fast-forward local `dev` to `origin/dev`, then finish:
-   ```bash
-   "{BKIT}" branches sync-dev || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
-   ```
-
-### 🔒 Gate 11 — Update Local Dev
-
-- [ ] Local `dev` synced (`branches sync-dev`)
-- [ ] Mechanical checks passed (`steps finish`)
-
----
-
-## 🤖 Step 12 — Close Workflow
+## 🤖 Step 11 — Close Workflow
 
 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
    ```bash
@@ -905,7 +889,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
    ```bash
-   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=11 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
    cd "{REPO_ROOT}"; exit $rc
    ```
 
@@ -920,7 +904,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
-### 🔒 Gate 12 — Close Workflow
+### 🔒 Gate 11 — Close Workflow
 
 ```bash
 "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index becc8dab8..f7210a33b 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -185,7 +185,7 @@ Drop `--next-step` when `NEXT_STEP` is not held.
      ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `build-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 97602e8c4..a1322c697 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -135,7 +135,7 @@ $ARGUMENTS
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 6. Add a non-null `localDev.line`.
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `debug-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -841,6 +841,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      ```
      Route:
      - **If** exit 81 → end turn, re-run this block.
+     - **If** exit 0 → hold `localDev.line` as `LOCAL_DEV_LINE`.
      - **If** exit 0 **and** `skipped` null → hold `sha` as `DEV_SHA` (never the local HEAD); `BRANCH` = `dev` → `{CLOSE_PARENT}` = `{DEV_SHA}`; `DEV_PUSHED` = true.
      - **If** exit 0 **and** `skipped` = `no-run-commits` → narrate `[bkit-debug] dev push: every run commit is already on origin/dev; nothing pushed, no CI run to gate` → `DEV_PUSHED` = false. With a saved CI selection and no held pushed SHA, take **Failure Path** with the missing verification reference.
      - **If** exit 8 (push failed or refused), exit 10 (fetch failed), exit 11 (replay conflict, the conflicting paths printed) or exit 20 (the run's record is gone, nothing pushed) → **Failure Path**.
@@ -905,6 +906,7 @@ Clear `SENSITIVE_APPROVED` on entry.
      "{BKIT}" runs dispatch --sha="{DEV_SHA}" --fid={FID} {LABEL_FLAGS} --file="{STATUS}" --workflow=debug --step=debug-close-workflow {LIVE_SKIPPED} --invocation="{INVOCATION}"
      ```
 
+     A non-null `localDev.line` replaces `LOCAL_DEV_LINE`.
      Route:
      - **If** exit 0 → hold the printed `head` as `DEV_SHA` → wait below.
      - **If** exit 81 **or** 80 → hold `head` as `DEV_SHA` → **CI wait turn-loop** polling `runs wait --head="{DEV_SHA}" --branch=dev --once`, recording with `runs handoff` (`--pr=` empty, `--head="{DEV_SHA}"`) → re-run this block with `--invocation="{INVOCATION}"`, `--sha="{DEV_SHA}"` re-held from each printed `head` (including `repoll`).
@@ -970,7 +972,7 @@ Clear `SENSITIVE_APPROVED` on entry.
     ```bash
     "{BKIT}" issues comment --post --issue="{ISSUE_ID}" --step-number=11 --step-title="Close Workflow" --owner-repo={OWNER_REPO} --tree={BRANCH} {PR_LINKS} {CI_PROOF_FIELDS} --section="Artifacts={OUTBOX}/close-artifacts.md" --section="Telemetry={OUTBOX}/close-telemetry.md" --session-dir="{SESSION_DIR}"
     ```
-11. Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
+11. Final return: display `{FINAL_RETURN}` verbatim, then `{LOCAL_DEV_LINE}` when held, unless already shown there. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 12. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
 ### 🔒 Gate 11 — Close Workflow
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index f43b1fb39..139c4be7f 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -109,7 +109,7 @@ $ARGUMENTS
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `design-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -635,7 +635,7 @@ $ARGUMENTS
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -654,7 +654,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 3883b07c2..f8fa46303 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -109,7 +109,7 @@ $ARGUMENTS
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
 4. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `plan-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted.
 
 ---
@@ -551,7 +551,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
-   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF`.
+   - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
    - **Else** → **Failure Path**.
@@ -569,7 +569,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index b2caa7533..3ec1cb546 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -51,9 +51,9 @@ $ARGUMENTS
 - **Finish:** `bkit steps finish` derives the attempt (`--attempt-of`; `<attempt>` in a path becomes it), checks artifacts and row, writes the row (ship: `--commit=none`, bookkeeping to `$BOOK_ROOT`), prints `comment`. **Interrupted review** overrides review repair. Exit 5 **or** 6 → invoke `reask.agent` again: `"Your prior output '<reask.artifact>' was refused: <problem>."` → wait, retry once; if unsuccessful → **Failure Path**, otherwise continue. Exit 8 changes nothing: fix hook, retry. Hold `verdict`, `fields`, `attempt` as its attempt.
 - **Resume:** After Step 2, unless Step 1 or 2 routed elsewhere, `"{BKIT}" status resume --workflow=ship --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`. For `number` from 3 through 10, return to Step 3 instead, which compares recorded feature coverage before reusing completed agents.
 - **Status:** `$BOOK_ROOT/.../status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 12 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); Step 11 releases it via `bkit workflows close --flush --token=`, the **Failure Path** via `bkit workflows fail --token=`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** From Step 2 all steps write `$BOOK_ROOT/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (`{STATUS}`); `BOOK_ROOT` = `{WORKTREE_PATH}`. Stage path-scoped via `bkit ledgers commit`; NEVER stage all files (`-A`) or blanket `docs/`. One commit per flush block: Commit + Push Bookkeeping → `docs({FID}): ship bookkeeping bkit [skip ci]` → push `{SHIP_BRANCH}` (pre-merge: docs, logs, ledgers, skill removals); Close Workflow → `docs({FID}): ship DONE bkit [skip ci]`, **Failure Path** → `chore({FID}): ship FAILED bkit [skip ci]` → push `dev` from a throwaway `origin/dev` checkout; a refused close push → close PR.
-- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 12 ends in `{REPO_ROOT}`.
+- **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → Step 2 `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**; Step 11 ends in `{REPO_ROOT}`.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
 
 
@@ -128,6 +128,7 @@ $ARGUMENTS
    The block posts a non-null `comment`, which links the handover only where the flush pushed it.
    **If** `tracker.done` = false → post `comment` from `commentFile` via the tracker MCP per the header's fallback section.
    **If** the push failed → do not claim success on the tracker.
+   Add a non-null `localDev.line` to the final message.
 
 6. **STOP**, no further downstream steps. **If** `SUMMARY_VERDICT` = FAIL → the final message is `ship-summary.md` content verbatim. Line 1 of the final message = the no-issue warning, when one was emitted. **If** `NEXT_STEP` is held → the final message's last line is `Next step: {NEXT_STEP}`, after any verbatim summary.
 
@@ -857,7 +858,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
-   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4. Add a non-null `localDev.line`.
    - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
@@ -874,24 +875,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 
 ---
 
-## 🤖 Step 11 — Update Local Dev
-
-**Run only if** `state` = MERGED.
-
-1. Fast-forward local `dev` to `origin/dev`, then finish:
-   ```bash
-   "{BKIT}" branches sync-dev || exit 1
-   "{BKIT}" steps finish --workflow=ship --step=ship-switch-to-dev --file="{STATUS}" --commit=none --number=11 --post --title="Update Local Dev" --tree=dev
-   ```
-
-### 🔒 Gate 11 — Update Local Dev
-
-- [ ] Local `dev` synced (`branches sync-dev`)
-- [ ] Mechanical checks passed (`steps finish`)
-
----
-
-## 🤖 Step 12 — Close Workflow
+## 🤖 Step 11 — Close Workflow
 
 1. Assert that the capstone passed at the squash commit. The block reads the squash commit, waits until its CI run has finished, and records the squash-merge CI verdict (`ship-merge-ci`) before routing; it writes no row while the run is missing or still running:
    ```bash
@@ -909,7 +893,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the no-issue warning was emitted → add `--warning="<that warning>"`.
 
    ```bash
-   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=12 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
+   "{BKIT}" workflows close --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --pr-number="{PR_NUMBER}" --squash-sha="{SQUASH_SHA}" --owner-repo="{OWNER_REPO}" --outbox="{OUTBOX}" --flush --token="{LOCK_TOKEN}" --branch="{SHIP_BRANCH}" --number=11 --post --title="Close Workflow" --final-return --summary="docs/plans/{YYYYMM}/logs/{FID}/ship-summary.md" --summary-missing="PR was already merged — no ship summary this run." --session-dir="{SESSION_DIR}"; rc=$?
    cd "{REPO_ROOT}"; exit $rc
    ```
 
@@ -924,7 +908,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
 4. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP**.
 5. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 
-### 🔒 Gate 12 — Close Workflow
+### 🔒 Gate 11 — Close Workflow
 
 ```bash
 "{BKIT}" steps gate --file="{REPO_ROOT}/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl" --ref=origin/dev --workflow=ship --step=ship-close-workflow
diff --git a/dist/checks/status-holes.js b/dist/checks/status-holes.js
index 77bb9cc29..c5b506c55 100644
--- a/dist/checks/status-holes.js
+++ b/dist/checks/status-holes.js
@@ -46,9 +46,10 @@ export const SHIP_STEP_ORDER = [
     "ship-prune-skills",
     "ship-bookkeeping-push",
     "ship-merge-pr",
-    "ship-switch-to-dev",
     "ship-close-workflow",
 ];
+/** Ship step keys that old logs hold: never expected and never unexpected. */
+const RETIRED_SHIP_STEPS = new Set(["ship-switch-to-dev"]);
 /** The step that Path A skips (dev is ancestor → no integration needed). */
 const PATH_B_ONLY_STEPS = new Set(["ship-conflict-resolve"]);
 /**
@@ -698,7 +699,7 @@ export function check(rows, contract, options = {}) {
         .map((u) => u.keys[0]);
     const unexpected = [
         ...[...observed]
-            .filter((k) => !unitOf.has(k) && !pauseRows.has(k))
+            .filter((k) => !unitOf.has(k) && !pauseRows.has(k) && !RETIRED_SHIP_STEPS.has(k))
             .sort()
             .map((step) => ({ step })),
         ...(preJournal ? [] : unexpectedCalls.values()),
@@ -835,7 +836,9 @@ export function computeMandatoryForPath(path, sourceUniverse) {
 export function detectHoles(observed, sourceUniverse, path) {
     const universeSet = new Set(sourceUniverse);
     // Unexpected = observed but not in the source universe
-    const unexpected = [...observed].filter((s) => !universeSet.has(s)).sort();
+    const unexpected = [...observed]
+        .filter((s) => !universeSet.has(s) && !RETIRED_SHIP_STEPS.has(s))
+        .sort();
     // Missing = mandatory but not observed
     if (path === "ABORTED") {
         // Determine the last observed step in canonical order
diff --git a/dist/commands/workflow/step-table.js b/dist/commands/workflow/step-table.js
index dd5ab973c..1d196a7a3 100644
--- a/dist/commands/workflow/step-table.js
+++ b/dist/commands/workflow/step-table.js
@@ -178,14 +178,13 @@ export const WORKFLOW_STEPS = {
             title: "Merge Gate + Merge PR",
             resumeAt: "ship-merge-pr",
         },
-        { step: "ship-switch-to-dev", number: 11, title: "Update Local Dev" },
-        { step: "ship-close-workflow", number: 12, title: "Close Workflow" },
+        { step: "ship-close-workflow", number: 11, title: "Close Workflow" },
     ],
 };
 /**
- * Rows of steps a workflow no longer has that still place a resume point: the
- * old build challenge steps ran after the reports, so a run stopped in them
- * resumes at Run Tests.
+ * Rows of steps a workflow no longer has that still place a resume point: a run
+ * stopped in an old build challenge step resumes at Run Tests, and a ship run
+ * stopped after the old `dev` sync step resumes at Close Workflow.
  */
 export const RETIRED_STEPS = {
     build: {
@@ -193,6 +192,7 @@ export const RETIRED_STEPS = {
         "build-challenge-remediate": "build-run-tests",
         "build-challenge-tests": "build-run-tests",
     },
+    ship: { "ship-switch-to-dev": "ship-close-workflow" },
 };
 /**
  * Decision Pause rows (`build-decision`, no step number) that place a resume point: the
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index e8c5a3290..0fa90f83f 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1267,3 +1267,4 @@
 {"schema":3,"ts":1798596111376,"firstTs":1798596111376,"updates":1,"kind":"decision","key":"1316-build-takeover-gaps-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1316#issuecomment-8205065360","https://github.com/cbartens/bkit/issues/1316#issuecomment-8205219659"],"summary":"The owner accepted the plan of #1316 with its five tasks, the smaller Task 5 and the protected edits that the question lists.","description":"Task 5 is one condition in `loops.ts`: a build goes on when a group's verify is clean and its gate failed only on tests that open tasks of later groups name. It is the one exception to `Strict, no exceptions` in `.bkit/workflows.md` § Group gate.","rationale":"answered by owner (2026-12-30, chat): Q29 A.","alternatives":"Build the plan without Task 5.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798596111382,"firstTs":1798596111382,"updates":1,"kind":"decision","key":"1321-commit-lint-staged-plan-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1321#issuecomment-8205269396","https://github.com/cbartens/bkit/issues/1321#issuecomment-8205479767"],"summary":"The owner accepted the plan of #1321 with its two protected files, `.lintstagedrc.json` and `dogfood-templates.test.ts`.","description":"A commit is refused when a staged engine file breaks a lint rule or a staged hook source is badly formatted. The lint rules of today cover only test files, and the plan adds none.","rationale":"answered by owner (2026-12-30, chat): Q31 A.","alternatives":"Leave the check to the pre-push hook.","status":"ACTIVE","decided":{"by":"owner"}}
 {"schema":3,"ts":1798596928816,"firstTs":1798596928816,"updates":1,"kind":"decision","key":"min-free-disk-default-20-gb","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/shared/settings.ts",".bkit/core/engine/commands/workflow/disk.ts","shipped-setting-defaults-match-bkits-own"],"status":"ACTIVE","summary":"bkit.workflows.worktrees.minFreeGb defaults to 20 GB, and bkit's own package.json uses the same value","description":"Under 20 GB free, bkit runs the max clean-up steps before it makes a worktree, and hourly instead of daily in the background. The default applies to a new install, to a key that install or upgrade finds missing, and to an invalid value. A value already in a repo's package.json stays.","rationale":"Owner request of 2026-12-30: 20 GB is sufficient. A worktree measured 0.9 GB in this repo and 3.2 GB in a large consumer repo, so 20 GB leaves room for three parallel builds.","alternatives":"Keep 40 GB, for which no reason was recorded.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798621486746,"firstTs":1794353599294,"updates":2,"kind":"decision","key":"849-ship-close-renumbered-step-13","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["849",".bkit/core/workflows/bkit-ship.md","docs/plans/202611/849-keep-local-dev-plan.md","849-refresh-plan-fold-publish-dev-advice"],"summary":"With ship's Step 13 (Update Local Dev, key ship-switch-to-dev) removed, ship's Close Workflow is renumbered from Step 14 / Gate 14 to Step 13 / Gate 13, and its --number=14 becomes --number=13","rationale":"Superseded by 849-refresh-plan-fold-publish-dev-advice: ship has had 12 steps since #911, so the retired step is Step 11 and Close Workflow becomes Step 11 / Gate 11.","alternatives":"Keep Close Workflow as Step 14 and leave Step 13 unused (smallest change, but every reader and Step N route lives with a gap).","status":"SUPERSEDED","decided":{"by":"owner"}}
diff --git a/docs/deployments.md b/docs/deployments.md
index f9e9cfe8a..bd619385a 100644
--- a/docs/deployments.md
+++ b/docs/deployments.md
@@ -655,7 +655,7 @@ GitHub Actions suppresses `pull_request` + `push` when HEAD has `[skip ci]` or `
 
 **Poll anchors the check namespace, not a lane name**: the capstone `bkit.testing.ciCapstone` minus its last `-segment` (`bkit-tests-check` → any check containing `bkit-tests`). Single-job anchor PROHIBITED. Alignment: `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts`; legacy scaffolds: `ci-legacy-scaffold-job-names` advisory.
 
-**Gate sites (2):** build Step 16; debug Step 11 sub-step 7 (PR-mode and LOCAL-mode). Ship out — Step 12 waits for the squash commit's CI run with `bkit runs wait --head=<SQUASH_SHA> --branch=dev --until=completed`, then reads its capstone with `bkit runs gate --squash-of=<PR> --capstone-only`; CI-Dispatch there masks "essential tests skipped".
+**Gate sites (2):** build Step 16; debug Step 11 sub-step 7 (PR-mode and LOCAL-mode). Ship out — Step 11 waits for the squash commit's CI run with `bkit runs wait --head=<SQUASH_SHA> --branch=dev --until=completed`, then reads its capstone with `bkit runs gate --squash-of=<PR> --capstone-only`; CI-Dispatch there masks "essential tests skipped".
 
 **Open-PR pre-flight (build Step 16):** `bkit prs probe --base=dev` first; open PR → Failure Path (`feat/{FID} already has open PR #N to dev`). `bkit prs open` probes `--head` again before creating: exit 3 on an existing open PR (`--existing=fail`, the default), exit 5 on a `gh` error, never a blind create.
 
@@ -678,7 +678,7 @@ GitHub Actions suppresses `pull_request` + `push` when HEAD has `[skip ci]` or `
 | build / debug PR push (final close-workflow) | `chore({FID}): close-workflow` — no skip tags; loud. Opted-in builds additionally append `bkit [auto route]` (conditional on issue `bkit:auto` at close time). Pushed with `bkit branches push --require-ci`, which on an unshared feature branch first merges `origin/dev`'s `docs/` and ledger commits. Debug PR-mode: the push fires `pull_request` synchronize. Build: the push lands before the PR exists; `bkit prs open` then creates the PR, which fires `pull_request`. |
 | build `worktree-setup` commit | `chore({FID}): worktree-setup bkit [skip ci]` — bookkeeping; no CI trigger. |
 | debug LOCAL-mode `create-pr` commit | `chore({FID}): create-pr` — loud; the CI-triggering HEAD in LOCAL mode, pushed with `bkit branches push --require-ci`. Build has no `create-pr` commit. |
-| ship squash merge | `gh pr merge --squash --body ""` — empty body strips PR-body `bkit [skip ci]` from the squash subject so `dev`'s merge HEAD is clean. Step 12 then waits for that commit's CI run to finish (`bkit runs wait --head=<SQUASH_SHA> --branch=dev --until=completed`), runs `bkit runs gate --squash-of=<PR> --capstone-only` (the capstone job's result alone; deploy and other jobs never fail the close) and records its run in the `ship-merge-ci` row, which is written only once the run has a final verdict. |
+| ship squash merge | `gh pr merge --squash --body ""` — empty body strips PR-body `bkit [skip ci]` from the squash subject so `dev`'s merge HEAD is clean. Step 11 then waits for that commit's CI run to finish (`bkit runs wait --head=<SQUASH_SHA> --branch=dev --until=completed`), runs `bkit runs gate --squash-of=<PR> --capstone-only` (the capstone job's result alone; deploy and other jobs never fail the close) and records its run in the `ship-merge-ci` row, which is written only once the run has a final verdict. |
 
 All other docs-only intermediates (start-workflow, summary, install-skills, update-docs, archive, worktree-cleanup) keep `bkit [skip ci]`. Only trailing `close-workflow` (build / debug; debug LOCAL mode: `create-pr`) + squash-merge subject (ship) are loud.
 
diff --git a/docs/testing.md b/docs/testing.md
index 69a3a0314..9105adefd 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -872,7 +872,7 @@ The merge gate shells out to `gh api` against the GitHub Actions REST surface. T
 1. **Stub tree under `tests/fixtures/gh/`** — canned JSON payloads per named behaviour under `runs/`, `jobs/`, `ratelimit/`, dispatched by `tests/fixtures/gh/bin/gh` on `$1/$2` (`api` + the path tail) with the CLI's real exit code. Env knobs (`BKIT_FAKE_GH_API_ERROR`, `BKIT_FAKE_RATELIMITED`, `BKIT_FAKE_RATELIMIT_STATE`) select failure shapes; an unmocked argv exits non-zero, and a `../`-laden SHA is refused.
 2. **`PATH` shim per test** — the test prepends `tests/fixtures/gh/bin` to `PATH`, so the command resolves `gh` to the stub with no source edit. The shipped command runs unchanged, so the test exercises the real dispatch, exit-code mapping, and `[bkit-runs]` stderr, not a re-implementation. `tests/shell/bkit-gh-stub.bats` pins the stub itself.
 
-`commands/workflow/runs.test.ts` covers every gate exit code (0/2/10/11/12/13/14/15/16/17/20/80), the `--validated` carry-forward (bookkeeping-only commits on a green head → pass; source change past it → code 17; validated SHA's own CI must be green; non-ancestor → 17), the `--event` filter (a `pull_request` run at the head never counts toward `--event push`, and a newer green PR run cannot mask a red push run), the `BKIT_SHIP_GATE_OVERRIDE=<refused-head>` honoured-vs-ignored split (audit row to `--file`, else stderr), and the `bkit.testing.ciCapstone` / `bkit.testing.ciWorkflow` / `bkit.testing.ciRequired` package.json config resolution. Code 16's opt-in contract has its own block: a skipped lane alone exits 0, the skip is still reported on stderr (never silent), a lane named in `bkit.testing.ciRequired` exits 16, an unrelated declaration does not refuse, and an absent or malformed `bkit.testing.ciRequired` degrades to the empty list. `commands/workflow/ledgers.test.ts` covers the bookkeeping staging (allow-list per scope, empty-pathspec refusal, `--squash-of`, `union` never carrying `.bkit/issues.jsonl`, `only-bookkeeping`) and `append` (minted `ts`, all-or-nothing refusal, writer check); `commands/workflow/worktrees.test.ts` + `worktrees.integration.test.ts` cover the worktree-ownership marker in the outbox; `commands/workflow/workflows.test.ts` and `workflows-close.test.ts` cover ship's run opening in the shipped worktree with its lock in the main checkout, the Failure Path state (lock release, sentinel clearing in the run's worktree, `handoverNeeded`, labels, failure comment, nothing changed without `--token`), the handover push / ship flush (one throwaway-checkout commit on `dev`; `--push` on `dev` lands only the record and hands it back), the ship close landing then removing the worktree, the close's commit / outbox / comment, `promote` and `links`; `--pr` / `--squash-of` / `--snapshot` / `--record` and `prs merge` are in `runs.test.ts` / `prs.test.ts`. The prose contract (no `git add -A`, staging only through `bkit ledgers`, `{STATUS}` status writes, the merge pinned to the gate's head, canonical 12 step keys, pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced, no fence checks out, commits to or pushes `dev` by hand — `branches sync-dev`, the close and the flush do) is asserted by `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` — Tier 2, a regression is a one-line fix.
+`commands/workflow/runs.test.ts` covers every gate exit code (0/2/10/11/12/13/14/15/16/17/20/80), the `--validated` carry-forward (bookkeeping-only commits on a green head → pass; source change past it → code 17; validated SHA's own CI must be green; non-ancestor → 17), the `--event` filter (a `pull_request` run at the head never counts toward `--event push`, and a newer green PR run cannot mask a red push run), the `BKIT_SHIP_GATE_OVERRIDE=<refused-head>` honoured-vs-ignored split (audit row to `--file`, else stderr), and the `bkit.testing.ciCapstone` / `bkit.testing.ciWorkflow` / `bkit.testing.ciRequired` package.json config resolution. Code 16's opt-in contract has its own block: a skipped lane alone exits 0, the skip is still reported on stderr (never silent), a lane named in `bkit.testing.ciRequired` exits 16, an unrelated declaration does not refuse, and an absent or malformed `bkit.testing.ciRequired` degrades to the empty list. `commands/workflow/ledgers.test.ts` covers the bookkeeping staging (allow-list per scope, empty-pathspec refusal, `--squash-of`, `union` never carrying `.bkit/issues.jsonl`, `only-bookkeeping`) and `append` (minted `ts`, all-or-nothing refusal, writer check); `commands/workflow/worktrees.test.ts` + `worktrees.integration.test.ts` cover the worktree-ownership marker in the outbox; `commands/workflow/workflows.test.ts` and `workflows-close.test.ts` cover ship's run opening in the shipped worktree with its lock in the main checkout, the Failure Path state (lock release, sentinel clearing in the run's worktree, `handoverNeeded`, labels, failure comment, nothing changed without `--token`), the handover push / ship flush (one throwaway-checkout commit on `dev`; `--push` on `dev` lands only the record and hands it back), the ship close landing then removing the worktree, the close's commit / outbox / comment, `promote` and `links`; `--pr` / `--squash-of` / `--snapshot` / `--record` and `prs merge` are in `runs.test.ts` / `prs.test.ts`. The prose contract (no `git add -A`, staging only through `bkit ledgers`, `{STATUS}` status writes, the merge pinned to the gate's head, canonical 11 step keys, pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced, no fence checks out, commits to or pushes `dev` by hand or runs `branches sync-dev` — the close and the flush bring local `dev` level) is asserted by `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` — Tier 2, a regression is a one-line fix.
 
 #### Tier-3 fail-open advisory channel
 
@@ -884,8 +884,10 @@ Replay a stored verdict: each `completeness` row carries `sourceSha` (the sha256
 | File | Tier | Scope |
 | --- | --- | --- |
 | `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub + `PATH` shim) | `bkit runs gate`: every exit code (0/2/10/11/12/13/14/15/16/17/19/20/80); `--fresh-base` ancestry before overrides and bookkeeping carry-forward; repository/PR/head/base-scoped MCP facts; `--validated` carry-forward; `--capstone-only` (red run with green capstone passes, capstone still running polls); full mode refuses a green run whose capstone concluded `cancelled` / `skipped` / `timed_out` / `neutral` / `action_required` / `stale` / `startup_failure` (12); override honoured-vs-ignored; config resolution; code 16 opt-in via `bkit.testing.ciRequired`; code 12's `failedSteps` (`{job}/{step}` outside the capstone, `{job}/` for a failed, timed-out or cancelled job with no failed step) and `regenerable` (true only when every failed step is on the floor or `bkit.testing.ciGenerated`, a step name matched in its own job only); `--event` filter. `gate --squash-of --wait`: a run still going at the squash commit is waited for, then judged and recorded; a wait that runs out exits 11 with no `ship-merge-ci` row; an unreadable squash commit exits 20 before any wait; `--wait` without `--squash-of` exits 2. Also `runs mirror`, `runs wait`, `runs dispatch`, `runs declared` |
-| `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Unit (markdown-invariant) | No `git add -A`; staging only through `bkit ledgers`; every status write targets `{STATUS}`; the merge pinned to the gate's head (`runs gate --pr` before `prs merge --match-head`); canonical 12 step keys; Step 2 runs `status path` after the `cd` into the worktree; pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced; no fence checks out or pushes `dev` by hand, `branches sync-dev` brings it level; Failure Path = one `workflows fail` + one `workflows handover --flush`; issue-less runs and the main guard — a ship of `dev` / `main` prints the engine refusal, releases the lock and stops, the naming warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty, the Step 10 label re-read and Step 12 label calls skip when `ISSUE_ID` is empty, and the MCP merge asserts base `dev`; Step 2's exit-80 (MCP) arm reads check-run conclusions (`get_check_runs` or `actions_list`, never `get_status`), stops on a cancelled, action-required or stale check, sends a failed, timed-out, startup-failure or error check to `/bkit-debug`, and continues only when every check passed. Step 7 recommendations precede pruning and refresh the summary. |
+| `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Unit (markdown-invariant) | No `git add -A`; staging only through `bkit ledgers`; every status write targets `{STATUS}`; the merge pinned to the gate's head (`runs gate --pr` before `prs merge --match-head`); canonical 11 step keys; Step 2 runs `status path` after the `cd` into the worktree; pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced; no fence checks out or pushes `dev` by hand or runs `branches sync-dev`, the close and the flush bring it level; Failure Path = one `workflows fail` + one `workflows handover --flush`; issue-less runs and the main guard — a ship of `dev` / `main` prints the engine refusal, releases the lock and stops, the naming warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty, the Step 10 label re-read and Step 11 label calls skip when `ISSUE_ID` is empty, and the MCP merge asserts base `dev`; Step 2's exit-80 (MCP) arm reads check-run conclusions (`get_check_runs` or `actions_list`, never `get_status`), stops on a cancelled, action-required or stale check, sends a failed, timed-out, startup-failure or error check to `/bkit-debug`, and continues only when every check passed. Step 7 recommendations precede pruning and refresh the summary. |
 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | Unit with real Git repositories | Local/remote feature reconciliation, inherited `dev` guards, unrelated staged/unstaged work preservation, and a pinned public merge target checked against the actual pending merge. |
+| `.bkit/core/engine/commands/workflow/local-dev.test.ts` | Unit (boundary: real temp git repo) | `syncLocalDev`: each result state with its counts and line, the fast-forward move, `blocked` reasons read from git state, a failed install reported, and no local commit, staged change, edit or other worktree changed. |
+| `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` | Unit (source parse) | Every verb reachable from a push to `dev` declares `localDev` in its output spec; the pushes that never reach `dev` are named exemptions. |
 | `.bkit/core/engine/commands/workflow/prs.test.ts` | Unit (`gh` process stub) | Merged-on-entry coverage and `--ship-retry` classification: moved head revalidates, a new conflict reintegrates, and other merge refusals remain terminal. Scoped MCP facts follow the same routes. `prs checks` counts a cancelled, action-required or stale check as `cancelled`, apart from `failed`, and never green. |
 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | Integration with real remote refs and worktrees | Landed-work proof for squash merges, independent index and working-tree content, modes, types and deletions; expected-tip deletion of the local ref, lease-guarded deletion of the remote ref at its proved tip (kept and reported when origin refuses), and preservation when evidence is missing or a ref moves. A plan-closed branch with a leftover push: `branches rebase` keeps `dev`'s copy of the feature's plan logs and `setup` then starts the build; a code conflict beside them still stops the start and the reason names the rule. |
 | `.bkit/core/engine/checks/status-holes.test.ts` | Unit | Expected steps and commands derived from each of the five workflow mds (no parallel table); step / evidence / unexercised / unexpected classification; no orphan rows in any workflow, build's pause and sub-rows named by the contract; a fix agent's gate label `{key}-fix` left out of the step universe when a step names `{key}`, and kept when none does; verdict metadata; advisory exit 0 on holey fixture; sweep summary line counting holey runs |
@@ -1005,15 +1007,15 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/challenge.integration.test.ts` | Integration (real `runCommand` with `COMMANDS`, temporary git checkout) | `bkit challenge merge` appends an `out-of-goal` deferral row to `docs/deferrals.jsonl`; the real ledger check accepts it and `ledgers triage` reports it `Exempt`. Two `steps finish` rows drive the round-2 merge to `pause` on a `stuck` trend. |
 | `commands/workflow/challenge.test.ts` | Unit (boundary: real temp git repo) | `bkit challenge merge`: findings appended as task blocks in new last groups within the caps (7 findings → groups of 3, 3 and 1), one `Derived Test Matrix` row per appended task, repeats deduped by `path:line`, severity and normalized title, two distinct findings at one line kept, an open earlier task reopened vs a done one getting a new task, `LOW` → a `low-severity` deferral row (a failed append leaves the plan unchanged), overflow → `pause` writing only the deferral rows, the `**Goal:**` mark (`in`, `out`, `unnamed-attacker`) resolved by `findingGoal` (out-of-goal findings → `out-of-goal` deferral rows, never tasks; an unmarked finding counts as in goal; a mark outside the set → exit 22), the round trend (`stuck` / `worse` → `pause`, `closing` → `fix`, `first-round`, `unknown`, accepted locations dropped, round 3 against the first recorded round, overflow merges), exit 23 for a block that fails `plan-check` with `packing` excluded, round-2 findings appending without exit 23 while a round-1 challenge group stays open; a structured finding whose `title`, `cls`, `doneWhen` or a `tests` entry holds a line break refused naming the finding and field. `bkit challenge merge` appends one `challenge-merge` row, and none when `status.jsonl` is absent. `bkit challenge gate`: sizes the diff, fetches `origin/dev` first, writes a `challenge-gate` row. |
 | `commands/workflow/locks.test.ts` | Unit (boundary: real temp git repo + linked worktree) | `bkit locks acquire / release`: month bucket (existing, UTC new, split refused); live vs reclaimable holder (a step in the last 30 minutes is live and refused with exit 8 and `heldBy`, a taken lock prints `heldBy` null; an idle, finished or log-less holder is reclaimed whatever the lock file's age; worktree copy first); ship's lock in the main checkout from its worktree; only the workflow kind; release by token, never another owner's; `acquire` prints `route` `go` with an empty `message` when it takes the lock, `route` `stop` with a `message` naming the holder on a live one, and nothing on stdout when the month bucket is split. |
-| `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
+| `commands/workflow/workflows.test.ts`, `workflows-close.test.ts` (`fail`, `close` and `close --flush`) | Unit (boundary: real temp git repos + bare remote) | `bkit workflows start / fail / handover / close / promote / links`: run opened vs resumed (a run still resumes after another workflow's run), `--lock-held`, `lastDoneStep` and, as `openDecision` with its `status`, `sourceChanged` (the `Source changed` header) and `holisticAttempt` (the `Holistic attempt` header) on a resume, the run's own `OPEN` decision or a `DECIDED` / `ASSUMED` one that no `build-decision` row names; failed row, own-lock release, rebase or merge abort only when in progress, sentinel clearing, `handoverNeeded` (incl. debug `SOAK`), nothing changed without `--token` (empty values count as absent), labels, failure comment from `--error-file`; handover `--push` (the record committed and pushed on the feature branch with or without a handover, open PR → 9 with no link, pushed → linked comment, the named worktree committed in, and from `dev` only the logs and ledgers landed through a throwaway checkout with the checkout's code untouched, then the landed copies handed back so local `dev` fast-forwards onto them while a staged ledger stays and is named, a refusal → 10 with the record kept) and ship `--flush` (one FAILED commit landed on `dev` from a throwaway checkout with the main checkout untouched, nothing-to-commit, the named worktree's logs carried, a refused flush published through a `ship-failed/{FID}` PR, also when an earlier attempt left that branch (merged into the new record, its open PR reused; a leftover tip refused, its paths named JSON-quoted, when it changes code or another feature's log folder, deletes ledger rows or turns a ledger binary, adds a path that differs from another path on `dev` or on the tip only in letter case or Unicode normal form, or names a log file outside `[A-Za-z0-9._-]`; a shared-ledger line the tip adds lands only when the same ledger in the run's checkout holds it byte for byte, so a blank line or a forged row is left out while the rest of the tip merges), an unmerged flush's handover link at the pushed commit, exit 10 only when the PR path fails too); ship `close --flush` (one DONE commit on `dev` carrying the book, a refused close published through a `ship-close/{FID}` PR that reuses an open one, then the owned worktree and branch removed; an unowned worktree and its branch left in place); `localDev` from `handover`, ship `close --flush` and published build / debug closes, with its line in `--final-return`; compliance rows before counter + outcome rows, one `run.parentSha` on all three, a `build-plan-convert` row → `plan.source` `converted` with groups, plan tasks counted from task headings, unwritable stats never failing the close, ship size + coverage, artifact links, `--message` commit with the exact-match auto-route marker and `--verbose-ci-local`, `--record-step`, `--outbox` + `--number` comment; promote (`--resolve`, exit 12, archive of a changed canonical, anchor from the base commit, bkit release and outdated warning in the anchor, the plan copied alone, a stray `{FID}-plan-N.md` neither copied nor archived); links (comment, branch name in URLs); `close --ending=held --publish=false` writing `ending: held` and `publish: false` on the `workflow-done` row (default `done`, an unknown ending refused) and passing `publish` into the summary; `handover` prints `route` `stop` on every exit it reaches (0, 9 with ship's push skipped on an open PR, 10, 11, `--ref`) and the not-pushed line as `message` on each non-zero one; the run's summary counts an assumed item once; the error and stderr files a failure commits have tokens, home paths and database passwords scrubbed; an `--error-file` / `--stderr-file` that is outside the run's log folder (a symbolic link followed; a linked worktree outside the main checkout counts as the run's), another log-folder file, a directory, a FIFO, a second hard link or a file it cannot rewrite is skipped before any write, named in `refusedFiles` and on the comment's Error line with the reason, and the failure is still recorded. |
 | `commands/workflow/worktrees.test.ts`, `worktrees.integration.test.ts` | Unit and Integration (real git remote) | `bkit worktrees setup / remove`: adopt in place, adopt the linked worktree a host already made on `feat/{FID}` for every workflow (no second `git worktree add`; `worktreePath` and `logDir` point into it; a session on another branch still mints; design / plan / build run in place in the main checkout on `feat/{FID}` under `--worktrees` exit 7 with no log directory), debug / ship branch rules, mint off a freshly fetched `origin/dev` — always for design / plan, and off local `dev` when it is ahead for build / debug (diverged → `origin/dev`, narrated) —, a resumed design / plan branch carrying unpushed `dev` commits refused (7) while the same worktree resumes for build, resume rebase onto the same base + sentinel, a failed run's record (log folder, plan and design files, ledger files) committed before that rebase while every other uncommitted leftover, untracked, binary or with a space in its path, is set aside in `set-aside/{time}/leftovers.patch` and taken out of the tree (`carriedAside`, `asidePatch`; an unwritable patch → exit 9, tree unchanged; a record-only resume writes no patch; the repo's diff config and textconv ignored; a staged index-only leftover set aside and kept out of the carry commit; a nested git repository folder left in place and logged, the rebase still passing hook-appended `engine-call` rows; a failed HEAD or index listing → exit 9, tree and unstaged edits untouched; a staged-then-deleted leftover puts only itself in the patch, never the record or a copied entry; a `.worktrees/{FID}` symlink to the main checkout refused with exit 10 before any set-aside) (logs dev already holds dropped, a differing one, a dangling symlink or a symlink to a folder kept under `dropped-logs/`, a symlink as a link with its target untouched, copied entries never committed; a refused commit → exit 9), `direnv allow` only for a `.envrc` identical to the main checkout's (direnv stubbed on PATH), `bkit.workflows.worktrees.copy` list with missing entries narrated, install in every workflow (design / plan included), install failure vs could-not-run exits, on pnpm's no-terminal error the worktree's own real `node_modules` removed and the install repeated once with the same environment (no `CI` added; inside the same time limit; a file outside the worktree that a link inside `node_modules` points to is kept), no repeat when `node_modules` is a link, does not exist or cannot be removed, `--detect` taking mint vs adopt from the runtime (exclusive with `--worktrees`), ownership marker, removal only of a marked worktree, `--branch` deleting the local and remote branch unless another worktree holds it (`branchBlockedBy`); debug in place on `dev` writes the shared-checkout record (`startSha`, `aheadAtStart`) and exits 13 when another feature's live run holds the checkout; a ship of `dev` / `main` and `main` for design / plan / build exit 7. `remove --branch` still removes the worktree and deletes the local and remote branch when a later `dev` commit changed the branch's file. A plan-closed branch left on the remote: the resume rebase keeps `dev`'s copy of the feature's plan logs and the build starts, while a code conflict beside them still stops it (`worktrees.integration.test.ts`). |
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
-| `commands/workflow/branches.test.ts`, `branches-sync.test.ts` (`sync`, `sync-dev` and `land`) | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), listing local-only `dev` commits with the publish command and pushing none (10 on a failed fetch); a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev: skipped`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git push origin dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
+| `commands/workflow/branches.test.ts`, `branches-sync.test.ts` (`sync`, `sync-dev` and `land`) | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), reporting `localDev` with local-only `dev` commits counted and never pushed (10 on a failed fetch); `land`, `push` and `force-build` reporting `localDev`; the reworded advice for unpushed `dev` commits; a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev` `divergent`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git log --oneline origin/dev..dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
 | `commands/land.test.ts` | Unit (boundary: real temp git repos + bare remote) | `pushToDev`, the one routine every `dev` write goes through: commit built in a throwaway `origin/dev` checkout and pushed as `dev`, the main checkout untouched, local-only `dev` commits never pushed, `dev` moving under the push rebuilt and retried or exhausted, any other refusal handed to the caller's `refused` hook with the throwaway checkout still there, fetch failure, a throwing build; the throwaway checkout gone on every path; `landBackoffMs` schedule. |
 | `commands/workflow/skills.test.ts` | Unit (stub skills CLI) | `bkit skills prune`: union of folders and lock keys, never `bkit-*`, whole-name and literal matching, skips with a warning (exit 0) without `.agents/skills.md`, CLI failure and could-not-run warned and listed in `failed` (exit 0). Historical install shapes, current reads, recommendation resume and prune artifact outcomes. |
 | `commands/workflow/prs.test.ts` | Unit (stub `gh`) | `bkit prs open / probe / merge / verbose-ci / scan-body / cross-check / transport-row`: marker first in every body, open-PR refusal vs reuse, one retry, base read-back, 80 with the printed title / body; probe states; merge (empty body, `--match-head`, `--delete-branch`, exact-match auto-route subject, already-merged skip, `--expect-merged` 7, 80; `--base=refs/heads/main` spellings refused; a base retarget after the merge fails loudly); verbose-ci on / off / no-op / 5 / 80; body-only token scan; fallback-row cross-check; `transport-row --scan` (clean, token recorded then exit 1, unreadable 8, `--cross-check` refusal unrecorded). |
 | `commands/workflow/issues.test.ts` | Unit | `bkit issues text / labels / comment`: generated drop before the last-marker cut, oldest-first sort; phase vs additive label arithmetic, `merged` clears `bkit:failed`, board payloads from `bkit.tracker.github.project`; comment bodies, defused cut marker, fenced stderr, `--error-file`, `comment --report` posting from an audit report. Never shells out, because tracker writes stay on MCP. |
-| `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub, stub `gh`) | `bkit runs gate / mirror / wait / dispatch / revalidate / context / declared` — see § Ship merge-gate. Locate: a CI selection keeps the failed job names in `failedJobs`, capstone left out. Gate `--pr` / `--squash-of` heads, title skip token (18), `--snapshot` written before deciding, `--record` refusal / `ship-merge-ci` rows (none while CI is missing or still running), unreadable PR (20); revalidate with no head move, unreadable PR (1), 80, bad `--reason`; auto context BRIEF / CI_DEV (slug refused, 9) / CI (marker, branch fallback, not open 7, no run 8, unknown phase 3, 80); dispatch `--file` / `--step` row + close transport. |
+| `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub, stub `gh`) | `bkit runs gate / mirror / wait / dispatch / revalidate / context / declared` — see § Ship merge-gate. Locate: a CI selection keeps the failed job names in `failedJobs`, capstone left out. Gate `--pr` / `--squash-of` heads, title skip token (18), `--snapshot` written before deciding, `--record` refusal / `ship-merge-ci` rows (none while CI is missing or still running), unreadable PR (20); revalidate with no head move, unreadable PR (1), 80, bad `--reason`; auto context BRIEF / CI_DEV (slug refused, 9) / CI (marker, branch fallback, not open 7, no run 8, unknown phase 3, 80); dispatch `--file` / `--step` row + close transport; a re-trigger on `dev` reporting `localDev`. |
 | `commands/workflow/ledgers.test.ts` | Unit (boundary: real temp git repo) | `bkit ledgers commit / union / only-bookkeeping / findings` (`findings` prints an audit report's totals and ledger rows): a `--month` that is not six digits or a `--fid` that is not a lowercase slug exits 2 naming the flag and stages nothing, a tracked `*.bkit-lock` that was deleted is committed as a deletion unless the run's shared-checkout record lists it, while an untracked or changed one never is, allow-list per scope, unmatched glob never aborts, empty pathspec refused (exit 6), staging failure no false success, `--squash-of`, `--only-if-dirty-tracked`; union append-only, never `.bkit/issues.jsonl`; carry-forward range check; `append` mints a non-round `ts` and fills `schema` / `repo` / `bkit.version`, fills `firstTs` / `updates` from the entry's earlier rows (across calls, within one batch, after compaction; supplied values replaced; none on other kinds), keeps a row's own `repo`, writes `status: "OPEN"` on a friction, deferral or failure row that gives none and keeps a given `status`, `query --status=OPEN` returns a friction, deferral or failure winner that has no `status` as stored, takes `compliance` / `counter` / `outcome` with `--ledger=stats`, refuses a supplied `ts` / `schema` / `bkit`, a flat top-level field `by` holds, a wrong kind, an invalid row, an empty rows file, an unlisted writer and the `issues` ledger, writing nothing on refusal; `check` passes when every `**Ledger rows:**` key has a `decision` / `deferral` row or the line reads `None`, and exits 11 naming keys with no row (a `knowledge` row does not count), on a missing line or an unfilled one. `triage --fid= --plan=`: a `low-severity` deferral stays `Exempt`, another feature's rows and a FID with no row print and write nothing, an unjustified row prints its `bucket` and appends one same-`key` `unjustified` / `TRIAGED` row with a minted `ts`, a row whose only declaration is itself stays `Lazy`, a `CLOSED` row stays `Exempt` with no test result and no write, an already-adjudicated `unjustified` row reports `Lazy` (never `Exempt`) and writes nothing on a re-run; a plan with no task blocks exits 1 with the no-markers reason, and a plan whose task blocks do not parse exits 2 naming the line, both writing nothing. `compact`: every keyed ledger by default with per-ledger counts, `--ledger` narrows, `--dry-run` writes nothing, a second run changes nothing, an unknown `--ledger` exits 2. |
 | `commands/workflow/context.test.ts` | Unit (boundary: real `bash` for blocks, real temp git repos for `diff`) | `bkit context clamp / clamp-log / ledger-scan / diff / brief / list-blocks / run-block / finalise` (`fetch` in `context-fetch.test.ts`): both profiles read against the clamped file, in-place loss markers, ceiling; ranked ledger scan; `diff` writes `{base}...HEAD` without `docs/plans/**` with `--numstat` totals, `--base` narrows to a group's start sha (a `build-group-start` row's `parentSha` via `status route`), unknown base exits 5 and writes nothing, empty range writes a one-line note, past the 10000-line guard a `partial diff coverage` first line + `--stat` + the largest files first cut to 500 lines each, `topFiles` / `totalLines` ceiling, record in the clamp log; `brief` `--next` picks the first group with an open task (none open: nothing written, `group: null`), leaves out a task with a `DONE — TASK N` log line, carries one-line summaries of earlier `DEPENDS ON` tasks, the note file under Deviations, the reds already recorded, the Reuse Inventory rows and Architecture entries naming the open tasks' files (past the 8 KB work cap left out and counted), prints only path / size / group / tasks / `workBytes` / `workCap`, an unknown group exits 2; block parsing by ordinal; fence written byte-for-byte, clamp inside the fence; finalise verdict / contexts / records; `finalise --record` writes + commits the `context-fetch` row and prints the comment (`--file` required). Validated per-group skills reach code and test briefs outside workBytes and appear in JSON output. |
 | `commands/workflow/roadmap.test.ts` | Unit (real fixture ledgers, real git remote for `mirror`) | `bkit roadmap fold`: ledger projection, deterministic regenerate, `ABANDONED` hidden, fail-open on malformed / absent ledger and unwritable board, consumer text preserved, notes blocks, `## Shipped` cap, marker self-heal. `feature --strict` (exit 1 when not appended); `feature` fills `firstTs` / `updates` from the same-identity rows. `mirror`: worktree row then the same row committed in a throwaway `origin/dev` checkout and pushed as `dev`, skipped only on `dev`, a refused push never fails the close. |
@@ -1024,7 +1026,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts`, `decision-order.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktrees.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); decision-step check (`isDecisionStep` true for whole numbers from 1 to `LAST_DECISION_STEP` only, false for a fraction, `NaN` and a value that is not a number); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
-| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; the `VERIFY_GAPS` list titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, build fix loops using `loops next` and preformatted `repeatLine`, with debug retaining `status route` and `repeatTests`, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 6 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to shared Step 9 with the engine-resolved `Holistic gate` command, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. Build skill mapping/read logs, Separate Gate 6 installation and group mapping checks, holistic skill input and two ship summary calls. |
+| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; the `VERIFY_GAPS` list titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, build fix loops using `loops next` and preformatted `repeatLine`, with debug retaining `status route` and `repeatTests`, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / no `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, the `localDev.line` shown in design / plan / debug final messages and after every pushing handover, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 6 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to shared Step 9 with the engine-resolved `Holistic gate` command, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. Build skill mapping/read logs, Separate Gate 6 installation and group mapping checks, holistic skill input and two ship summary calls. |
 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | Unit (markdown-invariant) | Local gates in workflows and prompts: a build close push retry that repeats no `workflows close`, no toolchain command inlined, every call site dispatching through a gate install seeds, workflows running gates only through `bkit tests run`, every `tests run`, `bkit tests changed` and `branches push` site (a Context command included) re-run on exit 81, the deepest declared gate tried first; only the migration scan names `origin/dev`; Step 8's group gate and the engine-resolved remediate `Group gate` command testing from the resolved group start and `--since-pass-of` the group gate and its fix run, the fix command writing `build-group-gate-{GROUP}-fix` rows; Step 10's holistic gate on every round from `--since-pass-of=build-holistic-gate,build-holistic-gate-fix` with `--changed-since=feature-base`, the `Holistic gate` command writing `build-holistic-gate-fix` rows, the holistic verifier running no tests and taking no `Test base`, the holistic remediate prompt running the `Holistic gate` command until exit 0 and again on exit 81; the soak prompt running the changed-files gate. |
 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` | Unit (real `bash` / `zsh`) | Every fenced shell block in `.bkit/core/workflows/*.md`, placeholders replaced, parses under `bash -n` and `zsh -n` (zsh half skipped when zsh is absent). |
 | `.bkit/core/engine/audits/workflows/language-server-switch.test.ts` | Unit (markdown-invariant) | Build, debug and ship switch the language server to the worktree only after `worktrees serena-check` and otherwise search the worktree as text; every close, handover, stop and Failure Path after a switch points it back at `{REPO_ROOT}`; no workflow quotes the registered project names when activation fails. |
