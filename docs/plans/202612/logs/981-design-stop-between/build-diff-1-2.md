diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 4efd93aa5..6bff269e5 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -55,7 +55,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → setup `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`; no `git worktree add`. `run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -633,15 +633,16 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    "{BKIT}" workflows close --workflow=design --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/design-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty:
    Hold `NEXT` = plan for 0-1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
@@ -657,7 +658,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -693,7 +694,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical design promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
index dd6cb9fb5..96789a0d7 100644
--- a/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-plan/SKILL.md
@@ -55,7 +55,7 @@ description: "Plan Feature — Autonomous plan generation (Antigravity)"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. `run_command` runs each command in a fresh shell (no persistent `cd`); prefix worktree commands with `cd "{WORKTREE_PATH}" && ...` and do not treat a fresh shell starting in the repository root as a **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -545,15 +545,16 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
@@ -568,7 +569,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -614,7 +615,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical plan promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index a475a41e7..235d5dfca 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -54,7 +54,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → setup `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`; no `git worktree add`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -632,15 +632,16 @@ description: "Design Feature — Autonomous design phase (Codex)"
    "{BKIT}" workflows close --workflow=design --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/design-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty:
    Hold `NEXT` = plan for 0-1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
@@ -656,7 +657,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -692,7 +693,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical design promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.agents/skills/bkit-plan/SKILL.md b/.agents/skills/bkit-plan/SKILL.md
index 3e491f6d6..0d4bf42bb 100644
--- a/.agents/skills/bkit-plan/SKILL.md
+++ b/.agents/skills/bkit-plan/SKILL.md
@@ -54,7 +54,7 @@ description: "Plan Feature — Autonomous plan generation (Codex)"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -544,15 +544,16 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
@@ -567,7 +568,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -613,7 +614,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical plan promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c54631f26..2232ce972 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -118,7 +118,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 **Rationale for the workflow files** (kept here, not in them, per `.bkit/authoring.md` § Prompts and Workflows):
 
 - **Recovery precedes failure routing:** All six workflows allow one permitted host-approved retry for a sandbox denial, or one corrected retry for an agent-authored, read-only inspection helper's logic error. Helper recovery requires both operations to read existing inputs and print to stdout, with the same inputs and intended read on retry. Verified exit status and complete output resume the interrupted sub-step without failure bookkeeping. Rewriting a helper or changing tools does not reset its retry limit. Writes, other side effects, uncertain effects, repository code, bkit commands, tests and gates keep their explicit recovery or failure routes. Pending sandbox approval pauses the operation; denied or unavailable approval retains its failure route.
-- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green`, `bkit tests replay` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Each workflow's Commands contract governs re-entry. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
+- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green`, `bkit tests replay` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). `bkit branches land` also exits 81 when its landing gate or a PR-close push gave up waiting for the tests lock; its landing gate skips the load check. Each workflow's Commands contract governs re-entry. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
 
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
@@ -150,6 +150,9 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - Exits 18 (landed, but a check after the landing failed or `{BRANCH}` holds work `dev` lacks) and 19 (landed, the lock file could not be removed) of `bkit branches land` count as landed: design / plan finish the run and show the reason as a warning.
+  - A stop without a landing logs `To repeat the landing:` with the command that repeats the call.
+  - A run stopped between `bkit workflows close` and `bkit branches land` is not detected or resumed. Finish it from the main checkout with `bkit branches land --workflow={design|plan} --fid={FID} --month={YYYYMM} --branch={BRANCH}` (plus `--issue={ISSUE_ID}` when the run has one), then set the issue's labels and post the closing comment by hand.
   - A `bkit branches land` re-run lands a `{BRANCH}` that still exists again, as on a first run. With nothing new on it, `dev` gains one bookkeeping commit (`.bkit/issues.jsonl`, `docs/roadmap.md`).
   - A re-run without `--pr` whose `{BRANCH}` is gone looks on the fetched `origin/dev` for the newest commit that holds the canonical doc and is titled `docs({FID}): {phase} DONE` or `docs({FID}): {phase} DONE bkit [skip ci]`, each with or without GitHub's ` (#{number})`.
     - Found → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`).
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index dbb6732d6..369597fd0 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -2819,6 +2819,80 @@ describe("design and plan close", () => {
       );
     }
   });
+
+  /** The `**If**` / `**Else**` lines of the `Route:` under a close's `branches land` block. */
+  const landRoutes = (name: string) => {
+    const close = section(workflow(name), /Close Workflow/);
+    const landing = close.slice(close.indexOf(`"{BKIT}" branches land --workflow=${name}`));
+    return landing
+      .split(/^3\. /m)[0]!
+      .split("\n")
+      .map((l) => l.trim())
+      .filter((l) => /^- \*\*(?:If|Else)\*\*/.test(l));
+  };
+  /** A route whose condition, the text before `→`, names both exit 18 and exit 19. */
+  const LANDED_ROUTE = /^- \*\*If\*\* (?=[^→]*\b18\b)(?=[^→]*\b19\b)[^→]*→/;
+
+  it("design and plan route branches land exits 18 and 19 as landed with a warning", () => {
+    for (const name of ["design", "plan"]) {
+      const routes = landRoutes(name);
+      const landed = routes.filter((l) => LANDED_ROUTE.test(l));
+      expect(landed, `bkit-${name}.md routes exits 18 and 19`).toHaveLength(1);
+      expect(landed[0], name).toContain("`CANONICAL_REF`");
+      expect(landed[0], name).toContain("`origin/dev`");
+      expect(landed[0], name).toContain("`LAND_WARNING`");
+      expect(landed[0], name).not.toContain("Failure Path");
+      // Routes match from the top: the landed one must come before the catch-all.
+      expect(routes.indexOf(landed[0]!), name).toBeLessThan(
+        routes.findIndex((l) => l.startsWith("- **Else**")),
+      );
+      const final = section(workflow(name), /Close Workflow/)
+        .split("\n")
+        .find((l) => l.includes("Final return:"));
+      expect(final, `bkit-${name}.md final return`).toMatch(
+        /display `\{FINAL_RETURN\}`.*`\{LAND_WARNING\}`/,
+      );
+    }
+  });
+
+  it("design and plan carry the same landing routes and show the command to repeat on Failure Path", () => {
+    expect(landRoutes("plan")).toEqual(landRoutes("design"));
+    for (const name of ["design", "plan"]) {
+      // Exit 81 is the shared contract's: the landing names no route of its own for it.
+      const contract = workflow(name)
+        .split("\n")
+        .find((l) => l.startsWith("- **Commands:**"));
+      expect(contract, name).toContain(
+        "exit 81 → end turn, re-run block before any step **Route** is matched, its **Else** included",
+      );
+      const routes = landRoutes(name);
+      expect(
+        routes.filter((l) => /\bexit 81\b/.test(l)),
+        name,
+      ).toEqual([]);
+      const other = routes.find((l) => l.startsWith("- **Else**"));
+      expect(other, `bkit-${name}.md other exits`).toContain("**Failure Path**");
+      expect(other, `bkit-${name}.md shows the command`).toMatch(/command/i);
+      expect(other, `bkit-${name}.md shows it last`).toMatch(/final message/i);
+    }
+  });
+
+  it("design and plan accept a lock or worktree left behind after the landing", () => {
+    for (const name of ["design", "plan"]) {
+      const locks = workflow(name)
+        .split("\n")
+        .find((l) => l.startsWith("- **Locks:**"));
+      expect(locks, name).toBeDefined();
+      expect(locks, `bkit-${name}.md Locks`).not.toContain(
+        "a lock left in place → **Failure Path**",
+      );
+      expect(locks, `bkit-${name}.md Locks`).toMatch(/LAND_WARNING|warning/i);
+      const worktree = section(workflow(name), /Close Workflow/)
+        .split("\n")
+        .find((l) => l.startsWith("- [ ] Worktree removed"));
+      expect(worktree, `bkit-${name}.md worktree gate item`).toContain("`LAND_WARNING`");
+    }
+  });
 });
 
 describe("PR fallback", () => {
diff --git a/.bkit/core/engine/commands/land.test.ts b/.bkit/core/engine/commands/land.test.ts
index 7ea832b90..a1fc84317 100644
--- a/.bkit/core/engine/commands/land.test.ts
+++ b/.bkit/core/engine/commands/land.test.ts
@@ -10,7 +10,7 @@ import { tierTimeouts } from "../../../../vitest.timeout-budget";
 import { requireTsx } from "../../../../vitest.tsx-bin";
 
 import { ciCommand } from "./ci/ci";
-import { runCommand } from "./lib";
+import { EXIT, runCommand } from "./lib";
 import { replayBuild } from "./workflow/branches";
 import {
   devMoved,
@@ -18,6 +18,7 @@ import {
   devRefused,
   landBackoffMs,
   landDir,
+  LandLockWait,
   pushToDev,
   withoutHooks,
 } from "./land";
@@ -940,4 +941,31 @@ describe("pushToDev", { timeout: tierTimeouts(true).testTimeout }, () => {
       verb: "prose",
     });
   });
+
+  it("throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock", async () => {
+    const { root, remote, dir } = fixture({
+      script:
+        "fs.writeFileSync(process.env.LOCAL_STACK_LOCK_STATUS_FILE, 'lock=tests\\noutcome=gave-up\\n'); process.exit(75);",
+    });
+    const before = git(remote, "rev-parse", "dev");
+    let builds = 0;
+    const error = await pushToDev({
+      root,
+      dir,
+      build: (d) => {
+        builds++;
+        commitIn(d, "code.ts", "changed\n");
+      },
+      log: () => {},
+    }).then(
+      () => null,
+      (thrown: unknown) => thrown,
+    );
+    expect(error).toBeInstanceOf(LandLockWait);
+    expect(error).toMatchObject({ code: EXIT.NO });
+    expect(builds).toBe(1);
+    expect(fs.readFileSync(path.join(root, ".git", "gate-runs"), "utf8")).toBe("unit\n");
+    expect(git(remote, "rev-parse", "dev")).toBe(before);
+    expect(fs.existsSync(dir)).toBe(false);
+  });
 });
diff --git a/.bkit/core/engine/commands/land.ts b/.bkit/core/engine/commands/land.ts
index f1408a3e4..2c06c1d32 100644
--- a/.bkit/core/engine/commands/land.ts
+++ b/.bkit/core/engine/commands/land.ts
@@ -11,7 +11,7 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { CommandError, DEV, EXIT, git, runGit } from "./lib.js";
+import { CommandError, DEV, EXIT, git, LOCK_STATUS_FILE_ENV, runGit } from "./lib.js";
 import { TIMEOUTS } from "../shared/timeouts.js";
 import { gitEnv } from "../ledgers/telemetry.js";
 import { readBkitConfig } from "../shared/settings.js";
@@ -19,6 +19,7 @@ import { readPackageJson } from "../shared/package-json.js";
 import { installCommand } from "../shared/package-manager.js";
 import { minPushOutside, minPushPathspecs } from "./ci/ci.js";
 import { requiredPushGate, runPushGate } from "./ci/push-gate.js";
+import { underTestsLock } from "./workflow/junit.js";
 
 const REMOTE = "origin";
 const UPSTREAM = `${REMOTE}/${DEV}`;
@@ -183,6 +184,13 @@ function prepareLandInputs(root: string, dir: string, log: (line: string) => voi
   }
 }
 
+/** The landing gate gave up waiting for the tests lock: nothing was pushed. */
+export class LandLockWait extends CommandError {
+  constructor(gate: string) {
+    super(EXIT.NO, `landing ${gate} gave up waiting for the tests lock — nothing pushed`);
+  }
+}
+
 /** Validate the committed landing against the freshly fetched base before sending it. */
 function checkLanding(root: string, dir: string, base: string, log: (line: string) => void): void {
   const head = git(dir, ["rev-parse", "HEAD"]);
@@ -201,12 +209,20 @@ function checkLanding(root: string, dir: string, base: string, log: (line: strin
   prepareLandInputs(root, dir, log);
   if (!unchanged())
     throw new CommandError(EXIT.NO, "landing preparation changed the checkout — nothing pushed");
-  const status = runPushGate(dir, gate, log, {
-    skipLoadCheck: true,
-    env: { BKIT_ENGINE_JOURNAL: "off" },
-  });
-  if (status !== 0)
-    throw new CommandError(EXIT.NO, `landing ${gate} failed (exit ${status}) — nothing pushed`);
+  const run = underTestsLock(
+    (env) =>
+      runPushGate(dir, gate, log, {
+        skipLoadCheck: true,
+        env: { BKIT_ENGINE_JOURNAL: "off", ...env },
+      }),
+    process.env[LOCK_STATUS_FILE_ENV],
+  );
+  if (run.lock === "lock-wait") throw new LandLockWait(gate);
+  if (run.exitCode !== 0)
+    throw new CommandError(
+      EXIT.NO,
+      `landing ${gate} failed (exit ${run.exitCode}) — nothing pushed`,
+    );
   if (!unchanged())
     throw new CommandError(EXIT.NO, "landing gate changed the checkout — nothing pushed");
 }
diff --git a/.bkit/core/engine/commands/workflow/branches-sync.test.ts b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
index 501517a08..fad8fb7f0 100644
--- a/.bkit/core/engine/commands/workflow/branches-sync.test.ts
+++ b/.bkit/core/engine/commands/workflow/branches-sync.test.ts
@@ -1,6 +1,7 @@
 // branches-sync.test.ts — `bkit branches sync`, `sync-dev` and `land`; the other verbs are in
 // branches.test.ts.
 
+import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
 
@@ -2347,4 +2348,218 @@ describe("branches land", { timeout: GIT_TIMEOUT }, () => {
     expect(r.err).toContain("did not reach MERGED (state=CLOSED)");
     expect(fs.existsSync(path.join(gh.base, "updates"))).toBe(false);
   });
+
+  /** Gate or hook shell lines that report a tests-lock wait, as the machine lock's wrapper does. */
+  const LOCK_WAIT = `printf 'lock=tests\\noutcome=gave-up\\n' > "$LOCAL_STACK_LOCK_STATUS_FILE"`;
+  /** Make `script` every landing gate on origin/dev; leaves the main checkout on dev. */
+  const gateOnDev = (repo: string, script: string) => {
+    git(repo, "checkout", "-q", "dev");
+    const scripts = { "bkit:gate:min": script, "bkit:gate:static-unit": script };
+    write(repo, "package.json", JSON.stringify({ scripts }));
+    git(repo, "commit", "-qam", "gate");
+    git(repo, "push", "-q", "origin", "dev");
+  };
+  /** Every push from `repo` runs into the held tests lock in its pre-push hook. */
+  const pushWaitsOnLock = (repo: string) =>
+    fs.writeFileSync(
+      path.join(repo, ".git", "hooks", "pre-push"),
+      `#!/bin/sh\n${LOCK_WAIT}\nexit 1\n`,
+      { mode: 0o755 },
+    );
+
+  it("returns exit 81 when the direct landing waits on the tests lock", async () => {
+    const { repo, remote } = fixture();
+    gateOnDev(repo, `${LOCK_WAIT}; exit 75`);
+    const before = sha(remote, "dev");
+    const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
+    expect(r.code, r.err).toBe(81);
+    expect(sha(remote, "dev")).toBe(before);
+    expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(true);
+  });
+
+  it("returns exit 81 when a PR-close push waits on the tests lock", async () => {
+    const first = fixture();
+    protectDev(first.remote);
+    pushWaitsOnLock(first.repo);
+    const opening = await land(
+      first.repo,
+      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(stubBin({ gh: "exit 4" })) },
+      "--issue=12",
+      `--branch=feat/${FID}`,
+    );
+    expect(opening.code, opening.err).toBe(81);
+    expect(git(first.remote, "rev-parse", "-q", "--verify", `refs/heads/feat/${FID}`).ok).toBe(
+      false,
+    );
+
+    const second = fixture();
+    const gh = ghMergingOnRetry(squashOnRemote(second.repo));
+    pushWaitsOnLock(second.repo);
+    const merging = await land(
+      second.repo,
+      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(gh.bin) },
+      "--pr=5",
+      `--branch=feat/${FID}`,
+    );
+    expect(merging.code, merging.err).toBe(81);
+    // The wait is the one of the push that follows the merge of dev, after one refused merge.
+    expect(read(gh.base, "n").trim()).toBe("1");
+    expect(git(second.repo, "merge-base", "--is-ancestor", "origin/dev", `feat/${FID}`).ok).toBe(
+      true,
+    );
+  });
+
+  it("returns exit 19 when removing the workflow lock throws after the landing", async () => {
+    const { repo, remote } = fixture();
+    git(repo, "checkout", "-q", "-b", "other", "dev");
+    const lock = `docs/plans/${M}/logs/${FID}/.lock`;
+    write(repo, lock, `2027-01-01T00:00:00Z design ${FID} abcd1234\n`);
+    // A read-only folder refuses the removal; `bkit:test:file` drops root's override of it.
+    const logs = path.dirname(path.join(repo, lock));
+    fs.chmodSync(logs, 0o555);
+    try {
+      const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
+      expect(r.code, r.err).toBe(19);
+      expect(r.err).toContain("Lock removal failed");
+      expect(r.err).toContain(lock);
+      expect(r.err).not.toMatch(/\bbranches\s+land\b/);
+      expect(git(remote, "log", "-1", "--format=%s", "dev").out).toBe(DONE);
+      expect(fs.existsSync(path.join(repo, lock))).toBe(true);
+    } finally {
+      fs.chmodSync(logs, 0o755);
+    }
+  });
+
+  /** The command `branches land` prints to repeat: from its `cd` to the end of that line. */
+  const repeatOf = (err: string) => /\bcd\s.*\bbranches\s+land\b.*$/m.exec(err)?.[0];
+  /**
+   * Make a recording stand-in the repo's pinned `bkit`, and return the file it records
+   * to. `branches land` names the binary that exists when it prints, so pin it first.
+   */
+  const pinStandIn = (repo: string) => {
+    const calls = path.join(tmp("repeat"), "calls");
+    write(repo, ".git/info/exclude", "node_modules/\n");
+    write(
+      repo,
+      "node_modules/.bin/bkit",
+      `#!/bin/sh\nprintf '%s\\n' "$(pwd -P)" "$@" > "${calls}"\n`,
+    );
+    fs.chmodSync(path.join(repo, "node_modules/.bin/bkit"), 0o755);
+    return calls;
+  };
+  /**
+   * Run `command` in a POSIX shell from another folder, and read what the stand-in
+   * recorded in `calls`: the folder it was called in, and its arguments with
+   * `--flag value` read as `--flag=value`.
+   */
+  const runPrinted = (calls: string, command: string) => {
+    const shell = spawnSync("/bin/sh", ["-c", command], {
+      cwd: tmp("elsewhere"),
+      encoding: "utf-8",
+    });
+    expect(shell.status, `${command}\n${shell.stderr}`).toBe(0);
+    const [cwd, ...args] = fs.readFileSync(calls, "utf-8").trimEnd().split("\n");
+    const flags = args
+      .join("\n")
+      .replace(/^(--[a-z-]+)\n(?!--)/gm, "$1=")
+      .split("\n")
+      .filter((a) => a !== "--json");
+    return { cwd, args: flags.sort() };
+  };
+
+  it("prints the command to repeat when nothing landed, and not on exit 18", async () => {
+    // A value only correct quoting carries through a shell.
+    const token = `it's a $HOME "lock"`;
+    const stops: [number, (repo: string, remote: string) => Record<string, string>][] = [
+      [
+        8,
+        (repo, remote) => {
+          git(repo, "checkout", "-q", "dev");
+          return { PATH: withBin(racingGit(remote, false)) };
+        },
+      ],
+      [
+        17,
+        (repo) => {
+          commit(repo, { "src/app.ts": "export {};\n" }, "code on a design branch");
+          git(repo, "checkout", "-q", "dev");
+          return {};
+        },
+      ],
+      [
+        81,
+        (repo) => {
+          gateOnDev(repo, `${LOCK_WAIT}; exit 75`);
+          return {};
+        },
+      ],
+      [
+        1,
+        (repo) => {
+          gateOnDev(repo, "exit 7");
+          return {};
+        },
+      ],
+    ];
+    for (const [code, arrange] of stops) {
+      const { repo, remote } = fixture();
+      const env = arrange(repo, remote);
+      const calls = pinStandIn(repo);
+      const r = await land(
+        repo,
+        { BKIT_RUNTIME: "LOCAL", ...env },
+        "--issue=12",
+        `--branch=feat/${FID}`,
+        `--token=${token}`,
+      );
+      expect(r.code, r.err).toBe(code);
+      const command = repeatOf(r.err);
+      expect(command, `exit ${code}: ${r.err}`).toBeDefined();
+      expect(runPrinted(calls, command!), `exit ${code}`).toEqual({
+        cwd: repo,
+        args: [
+          "branches",
+          "land",
+          `--branch=feat/${FID}`,
+          `--fid=${FID}`,
+          "--issue=12",
+          `--month=${M}`,
+          `--token=${token}`,
+          "--workflow=design",
+        ].sort(),
+      });
+    }
+
+    const landed = fixture();
+    git(landed.repo, "checkout", "-q", "dev");
+    const done = await land(landed.repo, { BKIT_RUNTIME: "LOCAL" });
+    expect(done.code, done.err).toBe(0);
+    expect(done.err).not.toMatch(/\bbranches\s+land\b/);
+
+    const handed = fixture();
+    protectDev(handed.remote);
+    const mcp = await land(
+      handed.repo,
+      { BKIT_RUNTIME: "CLOUD_CLAUDE", PATH: withBin(stubBin({ gh: "exit 4" })) },
+      "--issue=12",
+      `--branch=feat/${FID}`,
+    );
+    expect(mcp.code, mcp.err).toBe(80);
+    expect(mcp.err).not.toMatch(/\bbranches\s+land\b/);
+
+    const late = fixture();
+    const merged = squashOnRemote(late.repo);
+    commit(late.repo, { [`docs/plans/${M}/logs/${FID}/late.md`]: "after the merge\n" }, "late");
+    git(late.repo, "checkout", "-q", "dev");
+    // The refused first merge needs a checkout of the branch to merge dev into.
+    ownedWorktree(late.repo);
+    const unverified = await land(
+      late.repo,
+      { BKIT_RUNTIME: "LOCAL", PATH: withBin(ghMergingOnRetry(merged).bin) },
+      "--pr=5",
+      `--branch=feat/${FID}`,
+    );
+    expect(unverified.code, unverified.err).toBe(18);
+    expect(unverified.err).not.toMatch(/\bbranches\s+land\b/);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/branches.ts b/.bkit/core/engine/commands/workflow/branches.ts
index f4d841190..35eb63f4a 100644
--- a/.bkit/core/engine/commands/workflow/branches.ts
+++ b/.bkit/core/engine/commands/workflow/branches.ts
@@ -51,7 +51,15 @@ import {
   serializeBkitVersion,
   type BkitVersion,
 } from "../../install/version-file.js";
-import { DEV_REFSPEC, fetchDev, landBackoffMs, landDir, pushToDev, sleep } from "../land.js";
+import {
+  DEV_REFSPEC,
+  fetchDev,
+  landBackoffMs,
+  landDir,
+  LandLockWait,
+  pushToDev,
+  sleep,
+} from "../land.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
 import { schedule as scheduleDiskPrune } from "./disk.js";
@@ -80,6 +88,7 @@ import {
 } from "./prs.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { appendFeature } from "./roadmap.js";
+import { resolveBkitBinary } from "./repo.js";
 import { detect } from "./runtime.js";
 import { FID_PATTERNS } from "./fids.js";
 import { defaultRange } from "./feature-base.js";
@@ -3121,6 +3130,10 @@ interface Landed {
 
 class Stop extends CommandError {}
 
+/** A landing push that gave up waiting for the tests lock keeps that exit; any other failure is exit 8. */
+const pushStop = (pushed: PushOutcome, message: string) =>
+  new Stop(pushed.code === EXIT.AGENT_WAIT ? EXIT.AGENT_WAIT : EXIT_PUSH_FAILED, message);
+
 function worktreeLabel(root: string, fid: string, wt: string): string {
   return wt === worktreeDir(root, fid) ? `.worktrees/${fid}` : wt;
 }
@@ -3276,7 +3289,15 @@ async function landDirect(
   o: { workflow: string; fid: string; month: string; branch: string },
 ): Promise<Landed | null> {
   const dir = landDir(root, o.fid);
-  const res = await pushToDev({ root, dir, build: (d) => buildClose(ctx, d, o), log: ctx.log });
+  const res = await pushToDev({
+    root,
+    dir,
+    build: (d) => buildClose(ctx, d, o),
+    log: ctx.log,
+  }).catch((err: unknown) => {
+    if (err instanceof LandLockWait) throw new Stop(EXIT.AGENT_WAIT, err.message);
+    throw err;
+  });
   switch (res.kind) {
     case "landed":
       return {
@@ -3397,7 +3418,7 @@ async function mergeDevIntoPrBranch(
   if (!m.merged) return;
   const pushed = await pushBranch(tree, { mode: "feature" }, log);
   if (pushed.code !== EXIT.OK)
-    throw new Stop(EXIT_PUSH_FAILED, `push of ${branch} after merging ${DEV} failed`);
+    throw pushStop(pushed, `push of ${branch} after merging ${DEV} failed`);
   log(`merged ${UPSTREAM} into ${branch} and pushed it`);
 }
 
@@ -3458,8 +3479,8 @@ async function landPr(
       );
     const pushed = await pushBranch(tree, { mode: "feature" }, ctx.log);
     if (pushed.code !== EXIT.OK)
-      throw new Stop(
-        EXIT_PUSH_FAILED,
+      throw pushStop(
+        pushed,
         "close-commit push failed — the PR would not carry the roadmap row or the close status rows",
       );
     const opened = openPrFor(
@@ -3574,6 +3595,17 @@ function uncommitted(
   return status.stdout.split("\n").filter((l) => l !== "");
 }
 
+const shellWord = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;
+
+/** The POSIX shell command that runs this `branches land` call again from the main checkout. */
+function repeatLand(root: string, flags: RunContext["flags"]): string {
+  const args = Object.entries(flags).map(([key, value]) => {
+    const name = key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
+    return `--${name}=${shellWord(String(value))}`;
+  });
+  return `cd ${shellWord(root)} && ${shellWord(resolveBkitBinary(root))} branches land ${args.join(" ")}`;
+}
+
 async function landVerb(ctx: RunContext): Promise<number> {
   const workflow = String(ctx.flags.workflow);
   if (!["design", "plan"].includes(workflow))
@@ -3700,23 +3732,32 @@ async function landVerb(ctx: RunContext): Promise<number> {
         ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${(err as Error).message}`);
       }
     }
-    const released = releaseLock(workflowLockPath(root, month, fid), {
-      workflow,
-      fid,
-      token: str(ctx.flags.token),
-    });
+    const lockFile = workflowLockPath(root, month, fid);
+    let lockLeft: boolean;
+    try {
+      const released = releaseLock(lockFile, { workflow, fid, token: str(ctx.flags.token) });
+      lockLeft = released.removeFailed === true;
+    } catch (err) {
+      ctx.log(
+        `Lock removal failed — remove ${path.relative(root, lockFile)} by hand: ${(err as Error).message}`,
+      );
+      lockLeft = true;
+    }
     close = {
       devPushes,
       landed,
       fetched,
       scanResult,
       worktree,
-      lockLeft: released.removeFailed === true,
+      lockLeft,
     };
   } catch (err) {
-    if (!(err instanceof Stop)) throw err;
-    ctx.log(err.message);
-    return err.code;
+    const stop = err instanceof Stop ? err : null;
+    if (stop) ctx.log(stop.message);
+    if (stop?.code !== EXIT_LANDED_UNVERIFIED)
+      ctx.log(`To repeat the landing: ${repeatLand(root, ctx.flags)}`);
+    if (!stop) throw err;
+    return stop.code;
   }
 
   // The landing is verified and the exit code is fixed: the sync only reports.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index d05b31666..fa6d6b8cc 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -49,7 +49,7 @@ description: "Design Feature — Autonomous design phase"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → setup `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`; no `git worktree add`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -563,18 +563,19 @@ _No tracker connected, skip step._
    "{BKIT}" workflows close --workflow=design --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/design-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3.
 4.
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -606,6 +607,6 @@ _No tracker connected, skip step._
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical design promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
index cd5bc869c..e883fd406 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-plan.none.txt
@@ -49,7 +49,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -494,18 +494,19 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3.
 4.
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -547,6 +548,6 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical plan promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index b0403d392..a8cfe7fbd 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -49,7 +49,7 @@ description: "Design Feature — Autonomous design phase"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → setup `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`; no `git worktree add`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -692,15 +692,16 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows close --workflow=design --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/design-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty:
    Hold `NEXT` = plan for 0-1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
@@ -720,7 +721,7 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
    <!-- bkit:tracker true end -->
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -758,7 +759,7 @@ description: "Design Feature — Autonomous design phase"
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical design promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 <!-- bkit:tracker true start -->
diff --git a/.bkit/core/workflows/bkit-plan.md b/.bkit/core/workflows/bkit-plan.md
index fe15d36f8..a8f367ca8 100644
--- a/.bkit/core/workflows/bkit-plan.md
+++ b/.bkit/core/workflows/bkit-plan.md
@@ -49,7 +49,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -599,15 +599,16 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
@@ -626,7 +627,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
    <!-- bkit:tracker true end -->
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -674,7 +675,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical plan promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 <!-- bkit:tracker true start -->
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index b68461b13..2932c1f0a 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -71,3 +71,5 @@
 {"schema":3,"ts":1798873964008,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":13,"lastConfirmed":1798873964008}
 {"schema":3,"ts":1798874186083,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":14,"lastConfirmed":1798874186083}
 {"schema":3,"ts":1798875447787,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":15,"lastConfirmed":1798875447787}
+{"schema":3,"ts":1798875801278,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":16,"lastConfirmed":1798875801278}
+{"schema":3,"ts":1798877308848,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1425#issuecomment-8279341899"],"recurrenceCount":17,"lastConfirmed":1798877308848}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index c8f8c3ce4..c77170f76 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -7615,6 +7615,10 @@ Final return: Display `{{summary}}` content verbatim as final message to user; d
 - carriers: workflow `bkit-design`, `bkit-plan`
 
 ```text
+End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
+```
+
+```retired
 End with `{LOCAL_DEV_LINE}` when held.
 ```
 
@@ -8402,9 +8406,31 @@ Settled open questions applied and recorded (`decisions record`)
 - carriers: workflow `bkit-design`, `bkit-plan`
 
 ```text
+Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
+```
+
+```retired
 Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
 ```
 
+### workflow-land-loose-end
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+**If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
+```
+
+### workflow-land-stopped
+
+- workflow: where-used
+- carriers: workflow `bkit-design`, `bkit-plan`
+
+```text
+**Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
+```
+
 ### workflow-land-open-fallback
 
 - workflow: where-used
diff --git a/.bkit/version b/.bkit/version
index 53587a65d..5bfaf855a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -14,8 +14,8 @@
     ".claude/commands/bkit-auto.md": "ccce70c076a053a391f0ca897e1e8f525cbbbed8f16eb66afec331e40fc367e3",
     ".claude/commands/bkit-build.md": "92993b7f9a77596835bc0cd3ea2aab14c810a516b40dbcebad5e44246e66123d",
     ".claude/commands/bkit-debug.md": "abf56f211a3a6db8a395d7cd8802d4ed66caecf7c5ea397a0ce62efe06a349e1",
-    ".claude/commands/bkit-design.md": "1d7009fcf7f09b19862c83fb3eae15f6b80a1a225a191ad6550e2f98106554f8",
-    ".claude/commands/bkit-plan.md": "4a3ecc3e838c885ee3459d75efe729ce004d8582ea3b39203c05dd6cc13449f0",
+    ".claude/commands/bkit-design.md": "94c54d3121e0b55dc95a2079f3f52cade317e33152c0de0748923c5887493220",
+    ".claude/commands/bkit-plan.md": "43c149d12a5e127e263e5cf1e9ae25dffe1e178fde23840078cc259666a3e21d",
     ".claude/commands/bkit-ship.md": "99a27170c785fa794274f62b60e249cd6dc5df89a42eb481f0d9e8584a756973",
     ".claude/agents/bkit-build-challenge-1.md": "70aee4eb21dab9b5686cb8e98d088f35194eb191d67255f0de884a65ea6a252e",
     ".claude/agents/bkit-build-challenge-2.md": "45ef1f4d43a3f1f05bf48fad6583d14245650619c15d913326f566bec7d6aae3",
@@ -46,8 +46,8 @@
     ".cursor/commands/bkit-auto.md": "bf86464aa4587805083ea9f25dca44baef129330e3047ee82b247f527668c6a4",
     ".cursor/commands/bkit-build.md": "6c2cc7c7aa7cf795d7774e89ad6c7c5d8bb7a3c96063e28b3264c2f4ed45a3a5",
     ".cursor/commands/bkit-debug.md": "02801e04f773ea333e150c50d414c68aa658b5ca9604d3008288c9f9245bccb8",
-    ".cursor/commands/bkit-design.md": "f1a461be20074806c56dfd856a7ec5aad5d7923201f14377982cfb05d6b2fd7d",
-    ".cursor/commands/bkit-plan.md": "8762191bba1a2a40c0311e48b88a1409e7712b79d7d1b7a2f3f2eda936d01ead",
+    ".cursor/commands/bkit-design.md": "cd21da746ccb18bcf9e51b750b587cee37d711f19b917335a188b46ee3ddb4f8",
+    ".cursor/commands/bkit-plan.md": "ffca48127ba4bd8543390472400cd0df29ed6451324775d4b0a5f432ddbbd542",
     ".cursor/commands/bkit-ship.md": "0b5576c461708767de28e60eeb05ff2a3c1fbf44cec1e2cd95b3efcd930bb46a",
     ".cursor/agents/bkit-build-challenge-1.md": "46124a05a4f4ef06f818f4c6ef65f9e5176bb22df13c090cb229fd09e9287da4",
     ".cursor/agents/bkit-build-challenge-2.md": "54614baa412afad7a920e088852232208931820bdd7d337f2eb2cad25bcadf85",
@@ -104,8 +104,8 @@
     ".opencode/commands/bkit-auto.md": "63ece1a8156d4e21e08b7e286241b9c44b2f390edf9f8c2f67c4e0b9aa5de8f8",
     ".opencode/commands/bkit-build.md": "5ecb2a804c9dd05a2a6f159f9db33dbbdb2e4aa81dad688922d722e6ec53a564",
     ".opencode/commands/bkit-debug.md": "d37f8675c77f7d6b0533187b7d25625bfb4e8396becfb76fee8b2218ab4bcafa",
-    ".opencode/commands/bkit-design.md": "e4f5d739912a11d534bf20e10274a29522e52f433625cf758b908f305f77cc03",
-    ".opencode/commands/bkit-plan.md": "0598555b28b19c631738a34675dbb4c21cb8009d13260d09d124cea5cc0c3bb3",
+    ".opencode/commands/bkit-design.md": "4f750af0d34eb74064651b4628c51981bfd47a16548af6f84a4d96c5d2f917f8",
+    ".opencode/commands/bkit-plan.md": "1a69f9ba291b28b70b6d39adca6b40b15015bad744ad1d19048d4b50316de4b3",
     ".opencode/commands/bkit-ship.md": "fee37f06a8cde05cdf68b3a2cb15320ae09ce320b93ea429e6a840fdaa314296",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "630d9ad446f974c6a59aeda71208438bbcd9b48c368bcb8599a7580d64f1dde7",
     ".bkit/prompts.md": "c75159cb854f96c293088e013747713c71ee2da76952b903950167e2243e8db0",
     ".bkit/trackers.md": "f501a3a345e46aeefda36b5938843d2ac1bb765cb8f1ded3c77e30ae964f5d4d",
-    ".bkit/workflows.md": "d15c541c32b1f0103887b2cd8fa17d509861d4539901eb6af457ebd164304325",
+    ".bkit/workflows.md": "d1707c399f2b084c56bfcd2ca37c495c8bc1901414084a84199cd62227dd544f",
     ".bkit/README.md": "dd9ae748c358bb9385196cbae48f4d50c4d51db6906a6a655085510246dea167",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index a675626f3..fa15edfa1 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -118,7 +118,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 **Rationale for the workflow files** (kept here, not in them, per `.bkit/authoring.md` § Prompts and Workflows):
 
 - **Recovery precedes failure routing:** All six workflows allow one permitted host-approved retry for a sandbox denial, or one corrected retry for an agent-authored, read-only inspection helper's logic error. Helper recovery requires both operations to read existing inputs and print to stdout, with the same inputs and intended read on retry. Verified exit status and complete output resume the interrupted sub-step without failure bookkeeping. Rewriting a helper or changing tools does not reset its retry limit. Writes, other side effects, uncertain effects, repository code, bkit commands, tests and gates keep their explicit recovery or failure routes. Pending sandbox approval pauses the operation; denied or unavailable approval retains its failure route.
-- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green`, `bkit tests replay` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). Each workflow's Commands contract governs re-entry. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
+- **Tests-lock wait:** `bkit tests run`, `bkit tests red`, `bkit tests green`, `bkit tests replay` and `bkit branches push` exit 81 when the machine-wide tests lock stays held or the machine's 1-minute load stays at or above its limit past the host's wait budget (`--lock-wait-s` for `tests run`; `BKIT_LOCK_WAIT_S` for every command). `bkit branches land` also exits 81 when its landing gate or a PR-close push gave up waiting for the tests lock; its landing gate skips the load check. Each workflow's Commands contract governs re-entry. A holder that keeps the lock too long is stopped by the lock script at its hold limit (§ Tests lock).
 
 - **`bkit branches push` leases a personal branch:** Step 2's rebase onto `origin/dev` rewrites SHAs, so a plain push is non-fast-forward. `--mode=feature` / `--mode=abort` push with `--force-with-lease`. `dev` / `main` push plain and are never forced. Each call makes exactly one `git push`. This mirrors `rules.md` § Force push.
 - **`BKIT_VER` reads `pinnedVersion`, not `version`:** the fallback is `[ -z … ] &&`, not a piped one. A pipeline's status is the last command's, so a `| tr … || echo` fallback never fires when the grep fails.
@@ -150,6 +150,9 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
   - `bkit workflows handover --flush` (ship Failure Path) / `--push` from `dev` / `main` / detached (design / plan / build / debug Failure Path): `chore({FID}): {phase} FAILED bkit [skip ci]`; `--push` refused → tree keeps it; `--flush` → `ship-failed/{FID}` PR (a branch left on origin by an earlier attempt is merged into the record, gated by the landing gate before the branch push, and its open PR reused). From a `dev` / `main` / detached checkout only the run's own record is carried (§ Failure Path), then handed back.
   - `bkit roadmap mirror`: build / debug; an attempt that committed nothing never counts as mirrored.
   - `bkit branches land` reads `RUNTIME_DEVPUSHES` from the run's `runtime-resolved` row (no row → fresh detect). It picks the default `{BRANCH}` (`true` → `feat/{FID}`, `false` → the current branch) and gates only what surrounds the landing: stray-artifact check, local `dev` fast-forward, worktree + `feat/{FID}` teardown.
+  - Exits 18 (landed, but a check after the landing failed or `{BRANCH}` holds work `dev` lacks) and 19 (landed, the lock file could not be removed) of `bkit branches land` count as landed: design / plan finish the run and show the reason as a warning.
+  - A stop without a landing logs `To repeat the landing:` with the command that repeats the call.
+  - A run stopped between `bkit workflows close` and `bkit branches land` is not detected or resumed. Finish it from the main checkout with `bkit branches land --workflow={design|plan} --fid={FID} --month={YYYYMM} --branch={BRANCH}` (plus `--issue={ISSUE_ID}` when the run has one), then set the issue's labels and post the closing comment by hand.
   - A `bkit branches land` re-run lands a `{BRANCH}` that still exists again, as on a first run. With nothing new on it, `dev` gains one bookkeeping commit (`.bkit/issues.jsonl`, `docs/roadmap.md`).
   - A re-run without `--pr` whose `{BRANCH}` is gone looks on the fetched `origin/dev` for the newest commit that holds the canonical doc and is titled `docs({FID}): {phase} DONE` or `docs({FID}): {phase} DONE bkit [skip ci]`, each with or without GitHub's ` (#{number})`.
     - Found → nothing is pushed, and that landing is audited, cleaned up after and reported (`shape: local`, `transport: git`).
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index c25b1bd47..76c5b5cfa 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -50,7 +50,7 @@ description: "Design Feature — Autonomous design phase"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → setup `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`; no `git worktree add`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -628,15 +628,16 @@ description: "Design Feature — Autonomous design phase"
    "{BKIT}" workflows close --workflow=design --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/design-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty:
    Hold `NEXT` = plan for 0-1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
@@ -652,7 +653,7 @@ description: "Design Feature — Autonomous design phase"
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -688,7 +689,7 @@ description: "Design Feature — Autonomous design phase"
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical design promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.claude/commands/bkit-plan.md b/.claude/commands/bkit-plan.md
index 44c4c7252..bfed5ae21 100644
--- a/.claude/commands/bkit-plan.md
+++ b/.claude/commands/bkit-plan.md
@@ -50,7 +50,7 @@ description: "Plan Feature — Autonomous plan generation"
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -540,15 +540,16 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
@@ -563,7 +564,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -609,7 +610,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical plan promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 768e76ee6..ec675a885 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -49,7 +49,7 @@ Design Feature — Autonomous design phase
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → setup `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`; no `git worktree add`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -627,15 +627,16 @@ Design Feature — Autonomous design phase
    "{BKIT}" workflows close --workflow=design --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/design-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty:
    Hold `NEXT` = plan for 0-1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
@@ -651,7 +652,7 @@ Design Feature — Autonomous design phase
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -687,7 +688,7 @@ Design Feature — Autonomous design phase
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical design promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.cursor/commands/bkit-plan.md b/.cursor/commands/bkit-plan.md
index 3f0b1f9b5..bd0074335 100644
--- a/.cursor/commands/bkit-plan.md
+++ b/.cursor/commands/bkit-plan.md
@@ -49,7 +49,7 @@ Plan Feature — Autonomous plan generation
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -539,15 +539,16 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
@@ -562,7 +563,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -608,7 +609,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical plan promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index f7b4781d1..949af7040 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -53,7 +53,7 @@ $ARGUMENTS
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=design --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true (mint mode) → setup `cd`s into `.worktrees/{FID}`. **Else** → adopt current branch in place, `WORKTREE_PATH=$REPO_ROOT`; no `git worktree add`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -631,15 +631,16 @@ $ARGUMENTS
    "{BKIT}" workflows close --workflow=design --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/design-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=design --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty:
    Hold `NEXT` = plan for 0-1 entries in emitted `PLANS`, none for 2+. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
@@ -655,7 +656,7 @@ $ARGUMENTS
    ```bash
    "{BKIT}" workflows links --workflow=design --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=12 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-plan`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/design-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step.
 8. **If** the user answers one or more `Open Questions` items or `design.questions` items under `## Decisions Taken Without You` in `design-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -691,7 +692,7 @@ $ARGUMENTS
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical design promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/.opencode/commands/bkit-plan.md b/.opencode/commands/bkit-plan.md
index 6c15f63a8..fd5517be1 100644
--- a/.opencode/commands/bkit-plan.md
+++ b/.opencode/commands/bkit-plan.md
@@ -53,7 +53,7 @@ $ARGUMENTS
 - **Interrupted review:** Share one continuation per reviewer across turn-limit interruption and report repair. Resume: `"Complete the existing report from collected evidence, preserving findings and disclosing gaps."` Require successful current-dispatch host completion before finishing. Preserve completed siblings and the round. Another `reask.agent` gets its own allowance. If that reviewer needs recovery after exhausting its allowance → **Failure Path** before invocation. Retry `steps finish`; exit 0 → continue.
 - **Resume:** After Step 2, `"{BKIT}" status resume --workflow=plan --file="{STATUS}"` names where the active `IN_PROGRESS` run picks up — after its last `DONE` step; Steps 1-2 run again on every resume, and rows of steps this workflow no longer has are ignored → continue at Step `number`.
 - **Status:** `status.jsonl` = append-only NDJSON event log, one event per line. `step-done` carries `parentSha` captured at step START, optional `verdict` (`PASS|CONCERNS|FAIL`, or a word the step's agent adds, e.g. execute's `HANDOVER`), `failures`, `attempt`. **If** `failures` present → `PASS => failures=0`, `FAIL => failures>0`, `CONCERNS => failures>=0`.
-- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
+- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); `bkit branches land` or `bkit workflows fail` releases it; a leftover lock is a warning. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed.
 - **Status branch:** status.jsonl committed on `{BRANCH}` (`$(git rev-parse --show-toplevel)/docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`); per-step commits, no mid-lifecycle pushes. State reaches `dev` once, in Close Workflow: `bkit branches land` pushes a squash built off `origin/dev`, or squash-merges a PR when that push is refused.
 - **Worktrees:** **If** `runtimeWorktrees` = true → Step 2 `bkit worktrees setup` mints / resumes `.worktrees/{FID}`. **Else** → adopts the current branch in place (`WORKTREE_PATH` = main checkout). Its block `cd`s into `worktreePath`. cwd persists across subsequent Bash calls. **If** steps ever find `pwd` != `{WORKTREE_PATH}` → **Failure Path**.
 - **gh MCP fallback:** `gh` primary for PR / CI / merge surface. **If** a command exits 80, **or** `runtimeGithubCli` = false in the `runtime-resolved` row of `{STATUS}` → use mapped MCP tool (needs `actions` toolset in `.mcp.json`): `bkit prs open` / `bkit branches land` stage `open` → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`, byte-for-byte; `bkit prs probe --number` → `pull_request_read` (`get`, minimal fields); `bkit prs probe --head` / `bkit workflows handover --push` → `list_pull_requests`; `bkit prs merge` / `bkit branches land` stage `merge` → `merge_pull_request` (printed skip-token-free `subject` as `commit_message`, empty body; `--match-head` SHA as `sha`); `bkit prs verbose-ci` → `update_pull_request`; `bkit prs update-branch --number` → `update_pull_request_branch`; `bkit prs checks --number` → `pull_request_read` (`get_check_runs`, the check-run conclusions for the PR head; or `actions_list` runs for the head SHA), never `get_status`; `bkit runs wait` / `bkit runs dispatch` / `bkit runs revalidate` / `bkit runs gate` → `actions_list`; `gh run view {id} --json jobs` → `actions_get`; `gh run view --log-failed` → `get_job_logs` (`failed_only=true`). Max 1 transition per run, recorded as a `transport-fallback` row via `bkit prs transport-row --file={STATUS} --kind=fallback --from=<gh command> --to=<MCP tool> --reason=<why> --asserted-by=<re-read>` — **Skip if** `{STATUS}` not set. Tracker reads and writes go through `bkit` verbs; the tracker MCP ONLY when a verb prints `tracker.done: false` or exits 80.
@@ -543,15 +543,16 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    "{BKIT}" workflows close --workflow=plan --fid={FID} --month={YYYYMM} --record-step --outbox="{OUTBOX}" --message="chore({FID}): close-workflow" --final-return --summary-file="docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md" --session-dir="{SESSION_DIR}"
    ```
    Hold `finalReturn` as `FINAL_RETURN`.
-2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` in a throwaway worktree and push it as `dev` (`dev` moved → rebuild and push again, with backoff); push refused → the PR squash-merge — audit it, fast-forward local `dev` when that is a pure fast-forward, release the lock:
+2. Land on `dev` — squash `{BRANCH}` onto `origin/dev` (push refused → PR squash-merge), audit it, fast-forward local `dev` if that is possible, release the lock:
    ```bash
    cd "{REPO_ROOT}" && "{BKIT}" branches land --workflow=plan --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} --issue="{ISSUE_ID}" --branch="{BRANCH}"
    ```
    Route:
    - **If** exit 0 → hold `canonicalRef` as `CANONICAL_REF` and `localDev.line` as `LOCAL_DEV_LINE`.
+   - **If** exit 18 **or** 19 (landed) → hold `CANONICAL_REF` = `origin/dev`, and the printed reason as `LAND_WARNING`.
    - **If** exit 80 at `stage` = open → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body` → re-run with `--pr=<number>`.
    - **If** exit 80 at `stage` = merge → `pull_request_read` (`get`) and assert `base.ref` = `dev`; mismatch → **Failure Path** with nothing merged; then `merge_pull_request` with the printed `subject`, empty body → re-run with `--pr={prNumber} --merged-sha=<merge commit>`.
-   - **Else** → **Failure Path**.
+   - **Else** → **Failure Path**, ending its final message with any printed `To repeat the landing:` command.
 3. **Skip if** `ISSUE_ID` empty. Re-read labels; `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per `LABELS` entry:
    ```bash
    "{BKIT}" issues fetch --issue="{ISSUE_ID}" --outbox="{OUTBOX}"
@@ -566,7 +567,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
    ```bash
    "{BKIT}" workflows links --workflow=plan --fid={FID} --month={YYYYMM} --ref={CANONICAL_REF} --outbox="{OUTBOX}" --number=8 --post --title="Close Workflow"
    ```
-5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` when held.
+5. Final return: display `{FINAL_RETURN}` verbatim as the final message to the user; do not summarise or trim; do not auto-invoke. **HARD STOP** — do not invoke `/bkit-build`. End with `{LOCAL_DEV_LINE}` and `{LAND_WARNING}` when held.
 6. **If** user requests plain English explanation → restate the summary in plain English; name terms and say what they mean; identifiers stay verbatim; plainness lives in sentences, not nouns; do not re-run any step.
 7. **If** user requests the open questions one by one → ask each item under `## Open Questions` in `docs/plans/{YYYYMM}/logs/{FID}/plan-summary.md` on its own, in the shared question shape, using the available host question tool when permitted, or intact in plain text, keeping its options, `Recommended` and `Default if unanswered` as written; wait for the answer before asking the next; do not re-run any step. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 8. **If** the user answers one or more `Open Questions` items or `plan.questions` items under `## Decisions Taken Without You` in `plan-summary.md` (in the one-by-one pass, once its last question is answered, or in any chat message) → record the round in this order:
@@ -612,7 +613,7 @@ Before generating, ask the engine for this step's invocation id and keep the pri
 
 - [ ] Mechanical checks passed (`steps gate`)
 - [ ] Canonical plan promoted and landed (`branches land`)
-- [ ] Worktree removed and feature branch deleted
+- [ ] Worktree removed and feature branch deleted, or `LAND_WARNING` held
 - [ ] Final return displayed
 
 
diff --git a/DETAILS.md b/DETAILS.md
index 2467e9894..1039c355c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3199 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3204 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/land.js b/dist/commands/land.js
index a0150a627..bc153161f 100644
--- a/dist/commands/land.js
+++ b/dist/commands/land.js
@@ -10,7 +10,7 @@
 import { spawnSync } from "node:child_process";
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { CommandError, DEV, EXIT, git, runGit } from "./lib.js";
+import { CommandError, DEV, EXIT, git, LOCK_STATUS_FILE_ENV, runGit } from "./lib.js";
 import { TIMEOUTS } from "../shared/timeouts.js";
 import { gitEnv } from "../ledgers/telemetry.js";
 import { readBkitConfig } from "../shared/settings.js";
@@ -18,6 +18,7 @@ import { readPackageJson } from "../shared/package-json.js";
 import { installCommand } from "../shared/package-manager.js";
 import { minPushOutside, minPushPathspecs } from "./ci/ci.js";
 import { requiredPushGate, runPushGate } from "./ci/push-gate.js";
+import { underTestsLock } from "./workflow/junit.js";
 const REMOTE = "origin";
 const UPSTREAM = `${REMOTE}/${DEV}`;
 /** dev moved before git sent anything: git compared the remote's dev and stopped. */
@@ -158,6 +159,12 @@ function prepareLandInputs(root, dir, log) {
         }
     }
 }
+/** The landing gate gave up waiting for the tests lock: nothing was pushed. */
+export class LandLockWait extends CommandError {
+    constructor(gate) {
+        super(EXIT.NO, `landing ${gate} gave up waiting for the tests lock — nothing pushed`);
+    }
+}
 /** Validate the committed landing against the freshly fetched base before sending it. */
 function checkLanding(root, dir, base, log) {
     const head = git(dir, ["rev-parse", "HEAD"]);
@@ -177,12 +184,14 @@ function checkLanding(root, dir, base, log) {
     prepareLandInputs(root, dir, log);
     if (!unchanged())
         throw new CommandError(EXIT.NO, "landing preparation changed the checkout — nothing pushed");
-    const status = runPushGate(dir, gate, log, {
+    const run = underTestsLock((env) => runPushGate(dir, gate, log, {
         skipLoadCheck: true,
-        env: { BKIT_ENGINE_JOURNAL: "off" },
-    });
-    if (status !== 0)
-        throw new CommandError(EXIT.NO, `landing ${gate} failed (exit ${status}) — nothing pushed`);
+        env: { BKIT_ENGINE_JOURNAL: "off", ...env },
+    }), process.env[LOCK_STATUS_FILE_ENV]);
+    if (run.lock === "lock-wait")
+        throw new LandLockWait(gate);
+    if (run.exitCode !== 0)
+        throw new CommandError(EXIT.NO, `landing ${gate} failed (exit ${run.exitCode}) — nothing pushed`);
     if (!unchanged())
         throw new CommandError(EXIT.NO, "landing gate changed the checkout — nothing pushed");
 }
diff --git a/dist/commands/workflow/branches.js b/dist/commands/workflow/branches.js
index def5a0b70..1ecf27615 100644
--- a/dist/commands/workflow/branches.js
+++ b/dist/commands/workflow/branches.js
@@ -21,7 +21,7 @@ import { actionHash, actionKey, alreadyDone, recordAction, withTargetLock, } fro
 import { bodySkipToken, CommandError, DEV, EXIT, ghUnavailable, git, isSharedBranch, OUTPUT_LIMIT, outboxRel, parseJson, repoRoot, runGh, runGit, SKIP_CI_TOKEN, wholeNumber, } from "../lib.js";
 import { bkitVersionStatus } from "../../shared/bkit-latest.js";
 import { parseBkitVersion, serializeBkitVersion, } from "../../install/version-file.js";
-import { DEV_REFSPEC, fetchDev, landBackoffMs, landDir, pushToDev, sleep } from "../land.js";
+import { DEV_REFSPEC, fetchDev, landBackoffMs, landDir, LandLockWait, pushToDev, sleep, } from "../land.js";
 import { readBkitConfig } from "../../shared/settings.js";
 import { TIMEOUTS } from "../../shared/timeouts.js";
 import { schedule as scheduleDiskPrune } from "./disk.js";
@@ -32,6 +32,7 @@ import { appendTestSpan, testsLockStatus, underTestsLock } from "./junit.js";
 import { EXIT_BASE_NOT_DEV, FORCE_BUILD, closeTransportRow, crossCheckRows, mergePr, openPrFor, probePr, } from "./prs.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { appendFeature } from "./roadmap.js";
+import { resolveBkitBinary } from "./repo.js";
 import { detect } from "./runtime.js";
 import { FID_PATTERNS } from "./fids.js";
 import { defaultRange } from "./feature-base.js";
@@ -2602,6 +2603,8 @@ function devPushesOf(root, status, log) {
 }
 class Stop extends CommandError {
 }
+/** A landing push that gave up waiting for the tests lock keeps that exit; any other failure is exit 8. */
+const pushStop = (pushed, message) => new Stop(pushed.code === EXIT.AGENT_WAIT ? EXIT.AGENT_WAIT : EXIT_PUSH_FAILED, message);
 function worktreeLabel(root, fid, wt) {
     return wt === worktreeDir(root, fid) ? `.worktrees/${fid}` : wt;
 }
@@ -2716,7 +2719,16 @@ function buildClose(ctx, dir, o) {
  */
 async function landDirect(ctx, root, o) {
     const dir = landDir(root, o.fid);
-    const res = await pushToDev({ root, dir, build: (d) => buildClose(ctx, d, o), log: ctx.log });
+    const res = await pushToDev({
+        root,
+        dir,
+        build: (d) => buildClose(ctx, d, o),
+        log: ctx.log,
+    }).catch((err) => {
+        if (err instanceof LandLockWait)
+            throw new Stop(EXIT.AGENT_WAIT, err.message);
+        throw err;
+    });
     switch (res.kind) {
         case "landed":
             return {
@@ -2808,7 +2820,7 @@ async function mergeDevIntoPrBranch(root, branch, log) {
         return;
     const pushed = await pushBranch(tree, { mode: "feature" }, log);
     if (pushed.code !== EXIT.OK)
-        throw new Stop(EXIT_PUSH_FAILED, `push of ${branch} after merging ${DEV} failed`);
+        throw pushStop(pushed, `push of ${branch} after merging ${DEV} failed`);
     log(`merged ${UPSTREAM} into ${branch} and pushed it`);
 }
 /**
@@ -2847,7 +2859,7 @@ async function landPr(ctx, root, o) {
             throw new Stop(EXIT_LAND_STOPPED, `${o.workflow} close diff carries non-doc files:\n${stray.join("\n")}`);
         const pushed = await pushBranch(tree, { mode: "feature" }, ctx.log);
         if (pushed.code !== EXIT.OK)
-            throw new Stop(EXIT_PUSH_FAILED, "close-commit push failed — the PR would not carry the roadmap row or the close status rows");
+            throw pushStop(pushed, "close-commit push failed — the PR would not carry the roadmap row or the close status rows");
         const opened = openPrFor(tree, {
             fid: o.fid,
             title: landTitle(o),
@@ -2941,6 +2953,15 @@ function uncommitted(root, fid, branch, wt = resolveFeatureWorktree(root, fid, b
         return [`git status in ${wt} failed: ${status.stderr}`];
     return status.stdout.split("\n").filter((l) => l !== "");
 }
+const shellWord = (value) => `'${value.replaceAll("'", `'\\''`)}'`;
+/** The POSIX shell command that runs this `branches land` call again from the main checkout. */
+function repeatLand(root, flags) {
+    const args = Object.entries(flags).map(([key, value]) => {
+        const name = key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
+        return `--${name}=${shellWord(String(value))}`;
+    });
+    return `cd ${shellWord(root)} && ${shellWord(resolveBkitBinary(root))} branches land ${args.join(" ")}`;
+}
 async function landVerb(ctx) {
     const workflow = String(ctx.flags.workflow);
     if (!["design", "plan"].includes(workflow))
@@ -3030,25 +3051,34 @@ async function landVerb(ctx) {
                 ctx.log(`worktree removal failed — remove ${wtLabel} by hand: ${err.message}`);
             }
         }
-        const released = releaseLock(workflowLockPath(root, month, fid), {
-            workflow,
-            fid,
-            token: str(ctx.flags.token),
-        });
+        const lockFile = workflowLockPath(root, month, fid);
+        let lockLeft;
+        try {
+            const released = releaseLock(lockFile, { workflow, fid, token: str(ctx.flags.token) });
+            lockLeft = released.removeFailed === true;
+        }
+        catch (err) {
+            ctx.log(`Lock removal failed — remove ${path.relative(root, lockFile)} by hand: ${err.message}`);
+            lockLeft = true;
+        }
         close = {
             devPushes,
             landed,
             fetched,
             scanResult,
             worktree,
-            lockLeft: released.removeFailed === true,
+            lockLeft,
         };
     }
     catch (err) {
-        if (!(err instanceof Stop))
+        const stop = err instanceof Stop ? err : null;
+        if (stop)
+            ctx.log(stop.message);
+        if (stop?.code !== EXIT_LANDED_UNVERIFIED)
+            ctx.log(`To repeat the landing: ${repeatLand(root, ctx.flags)}`);
+        if (!stop)
             throw err;
-        ctx.log(err.message);
-        return err.code;
+        return stop.code;
     }
     // The landing is verified and the exit code is fixed: the sync only reports.
     const { devPushes, landed, fetched, scanResult, worktree, lockLeft } = close;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index e6970e39c..cc75b66b4 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3199 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3204 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -285,13 +285,13 @@ flowchart LR
         n_bkit_core_engine_commands_ci_push_gate["push-gate<br/>18 symbols · 1 files"]
       end
       n_bkit_core_engine_commands_install_doctor[".bkit/core/engine/commands/install/doctor<br/>12 symbols · 1 files"]
-      n_bkit_core_engine_commands_land["land<br/>17 symbols · 1 files"]
+      n_bkit_core_engine_commands_land["land<br/>19 symbols · 1 files"]
       n_bkit_core_engine_commands_lib["lib<br/>121 symbols · 1 files"]
       n_bkit_core_engine_commands_setup_setup[".bkit/core/engine/commands/setup/setup<br/>11 symbols · 1 files"]
       n_bkit_core_engine_commands_tips["tips<br/>4 symbols · 1 files"]
       subgraph gn_bkit_core_engine_commands_workflow[".bkit/core/engine/commands/workflow"]
         n_bkit_core_engine_commands_workflow_audit_report["audit-report<br/>27 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_branches["branches<br/>165 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_branches["branches<br/>168 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
@@ -435,11 +435,11 @@ flowchart LR
   n_bkit_core_engine_install_modules_opencode -->|22| n_bkit_core_engine_install_write
   n_bkit_core_engine_tools_instructions -->|22| n_bkit_core_engine_tools_instructions_sources
   n_bkit_core_engine_checks_after_index -->|21| n_bkit_core_engine_checks_after_ci_yml
+  n_bkit_core_engine_commands_workflow_branches -->|21| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_review -->|21| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_workflows -->|21| n_bkit_core_engine_commands_workflow_issues
   n_bkit_core_engine_commands_workflow_workflows -->|21| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
-  n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_counters -->|20| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_tasks -->|20| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tests -->|20| n_bkit_core_engine_commands_workflow_tests_changed
@@ -451,6 +451,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_run_facts -->|19| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_land -->|18| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_plans -->|18| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_prs -->|18| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|18| n_bkit_core_engine_ledgers_status
@@ -459,7 +460,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_steps -->|17| n_bkit_core_engine_commands_workflow_context
   n_bkit_core_engine_commands_workflow_tests -->|17| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_install_upgrade -->|16| n_bkit_core_engine_install_cloud_env
-  n_bkit_core_engine_commands_land -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_runs -->|16| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_runtime -->|16| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|16| n_bkit_core_engine_commands_lib
