diff --git a/.agents/context.md b/.agents/context.md
index b4948c517..985b9fa36 100644
--- a/.agents/context.md
+++ b/.agents/context.md
@@ -108,6 +108,7 @@ Each recipe runs on its own. A failing recipe never fails setup: it is named wit
 Provision block rules:
 
 - Self-guard the install (`command -v <cli> >/dev/null 2>&1 || <install>`), so a re-run is a no-op.
+- Install into system paths (`/opt`, `/usr/local`) only when `id -u` prints `0`, and into the tool's default user paths otherwise. Claude cloud runs the setup script as root, and Codex cloud runs it as the session user.
 - Install only, with no fetching.
 - Give the provision block the same name as its fetch block.
 - An MCP / `curl`/API fetch needs no CLI, so leave out its provision block. Only stack-CLI blocks need one.
@@ -321,6 +322,28 @@ command -v serena >/dev/null 2>&1 || {
 
 <!-- context-fetch:end -->
 
+<!-- context-fetch:provision graphify -->
+
+```bash
+# Install graphify in cloud when it is absent or another release. The block does nothing when the
+# pinned release is present. Keep GRAPHIFY_SPEC equal to the one in scripts/graphify/bkit-graphify.sh.
+# A setup script that runs as root would put uv's default paths in /root (mode 0700), which the
+# session user cannot read, so root pins the tool venv and its bin dir to world-readable paths.
+# Any other user is the session user, so uv's defaults under $HOME work.
+GRAPHIFY_SPEC='graphifyy[sql]==0.9.127'
+[ "$(graphify --version 2>/dev/null | awk '{print $2}')" = "${GRAPHIFY_SPEC##*==}" ] || {
+  command -v uv >/dev/null 2>&1 || { echo "graphify unavailable: uv not installed" >&2; exit 1; }
+  if [ "$(id -u)" -eq 0 ]; then
+    UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \
+      uv tool install --force "$GRAPHIFY_SPEC" && chmod -R a+rX /opt/uv-tools
+  else
+    uv tool install --force "$GRAPHIFY_SPEC"
+  fi
+}
+```
+
+<!-- context-fetch:end -->
+
 <!-- allowed-domains:start -->
 
 <!-- Model picks (.bkit/providers.md) -->
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 0735ef5f0..7234ba878 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -68,7 +68,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`; `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry` apply them and print `next`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -654,13 +654,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
    Route:
-   - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+   - **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+     - **If** `next` = step-3 → Step 3.
+     - **If** `next` = ask → **Merge Question**.
+     - **Else** (no `next`) → **Failure Path**.
    - **If** exit 0 → continue with the next instruction.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
@@ -688,56 +685,33 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```bash
    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
    ```
-   Route:
-   - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
-   - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+   Hold each of these fields that is printed and not null: `nextStep` as `NEXT_STEP`, `limitNext` as `LIMIT_NEXT`, `reconcileRequired` as `RECONCILE_REQUIRED`, `revalidateReason` as `REVALIDATE_REASON`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`.
+   Route on the printed `next`:
+   - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+   - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+     "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
      ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
-     - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-   - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+     Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+     - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
        ```bash
-       "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+       BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
        ```
-       Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
-       - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 
-         ```bash
-         BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
-         ```
+       Route:
+       - **If** exit 81 → end turn, re-run this block.
+       - **If** exit 0 → continue with the next instruction.
+       - **Else** → **Failure Path**.
 
-         Route:
-         - **If** exit 81 → end turn, re-run this block.
-         - **If** exit 0 → continue with the next instruction.
-         - **Else** → **Failure Path**.
+       Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 
-         Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
-
-       - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
-     - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-   - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+     - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+   - **If** `next` = ask (a used-up limit) → **Merge Question**.
+   - **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+   - **Else** (no `next` printed, outside exit 80) → **Failure Path**.
 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
    **Skip if** `ISSUE_ID` empty. Re-read the issue:
    ```bash
@@ -745,10 +719,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
    ```bash
-   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
@@ -756,9 +730,9 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
        ```bash
-       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
        ```
-     - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+     - Hold the same fields as the gh-backed result → sub-step 3.
    - **Else** → **Failure Path**.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
@@ -766,28 +740,16 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `attempt` as `MERGE_ATTEMPT`.
 4. Route:
-   - **If** `state` = MERGED → Step 11.
-   - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
-     - **If** exit 0 → Step 9.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+   - **If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+   - **If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+   - **If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+   - **If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+   - **Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 
 ### 🔒 Gate 10 — Merge Gate + Merge PR
 
 - [ ] Merge gate asserted (`runs gate`)
-- [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+- [ ] The printed `next` followed (`runs gate`, `prs merge`)
 - [ ] Used-up merge step sent to the **Merge Question**
 - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 - [ ] PR merge attempted (`prs merge`)
@@ -797,7 +759,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Merge Question
 
-Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held: `step-3` is Step 3, `step-9` is Step 9, and `sub-step-1` is Step 10 sub-step 1, which routes the red CI run again). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
    - **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 73650f765..59a55320b 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -67,7 +67,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`; `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry` apply them and print `next`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -654,13 +654,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
    Route:
-   - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+   - **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+     - **If** `next` = step-3 → Step 3.
+     - **If** `next` = ask → **Merge Question**.
+     - **Else** (no `next`) → **Failure Path**.
    - **If** exit 0 → continue with the next instruction.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
@@ -688,56 +685,33 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```bash
    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
    ```
-   Route:
-   - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
-   - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+   Hold each of these fields that is printed and not null: `nextStep` as `NEXT_STEP`, `limitNext` as `LIMIT_NEXT`, `reconcileRequired` as `RECONCILE_REQUIRED`, `revalidateReason` as `REVALIDATE_REASON`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`.
+   Route on the printed `next`:
+   - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+   - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+     "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
      ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
-     - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-   - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+     Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+     - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
        ```bash
-       "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+       BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
        ```
-       Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
-       - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 
-         ```bash
-         BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
-         ```
+       Route:
+       - **If** exit 81 → end turn, re-run this block.
+       - **If** exit 0 → continue with the next instruction.
+       - **Else** → **Failure Path**.
 
-         Route:
-         - **If** exit 81 → end turn, re-run this block.
-         - **If** exit 0 → continue with the next instruction.
-         - **Else** → **Failure Path**.
+       Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 
-         Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
-
-       - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
-     - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-   - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+     - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+   - **If** `next` = ask (a used-up limit) → **Merge Question**.
+   - **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+   - **Else** (no `next` printed, outside exit 80) → **Failure Path**.
 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
    **Skip if** `ISSUE_ID` empty. Re-read the issue:
    ```bash
@@ -745,10 +719,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
    ```bash
-   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
@@ -756,9 +730,9 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
        ```bash
-       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
        ```
-     - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+     - Hold the same fields as the gh-backed result → sub-step 3.
    - **Else** → **Failure Path**.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
@@ -766,28 +740,16 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `attempt` as `MERGE_ATTEMPT`.
 4. Route:
-   - **If** `state` = MERGED → Step 11.
-   - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
-     - **If** exit 0 → Step 9.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+   - **If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+   - **If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+   - **If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+   - **If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+   - **Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 
 ### 🔒 Gate 10 — Merge Gate + Merge PR
 
 - [ ] Merge gate asserted (`runs gate`)
-- [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+- [ ] The printed `next` followed (`runs gate`, `prs merge`)
 - [ ] Used-up merge step sent to the **Merge Question**
 - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 - [ ] PR merge attempted (`prs merge`)
@@ -797,7 +759,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Merge Question
 
-Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held: `step-3` is Step 3, `step-9` is Step 9, and `sub-step-1` is Step 10 sub-step 1, which routes the red CI run again). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
    - **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 39b507cd6..3d2cfbcfb 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -276,6 +276,7 @@ Parse the organised design's suggested plans and workstreams and build the advis
 | `comment` | workflow | **`--artifact`** **`--fid`** **`--month`** **`--owner-repo`** | The Step 11 comment body for the feature's own issue (posted via MCP by the workflow). |
 | `summary` | workflow | **`--plan`** **`--status`** `--decision-file` | Build a concise plan summary comment body (unstamped) highlighting up to two `[check this first]` points. |
 | `unreviewed` | by hand | — | List built plans waiting for the owner's review across checkout and worktrees. |
+| `prune` | by hand | `--all` `--fid` `--month` `--dry-run` | Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped. |
 
 ### `prs`
 
@@ -286,7 +287,7 @@ Open and probe pull requests, and audit the close transport.
 | --- | --- | --- | --- |
 | `open` | workflow | **`--fid`** **`--title-file`** `--issue` `--base` `--head` `--plan` `--note` `--existing` `--file` `--workflow` | Open a PR whose body carries the bkit:issue / bkit:fid marker, titled with the one line its --title-file holds, so the title never passes through a shell command (exit 2: the file is missing, empty or more than one line; exit 80: use MCP). |
 | `probe` | by hand | `--head` `--base` `--state` `--number` `--ship-entry` `--owner-repo` `--facts-file` | The open (or open-then-merged) PR for a branch, or one PR by number. |
-| `merge` | workflow | `--ship-retry` `--facts-file` `--owner-repo` **`--number`** `--subject` `--match-head` `--delete-branch` `--label` `--expect-merged` | Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back. |
+| `merge` | workflow | `--ship-retry` `--facts-file` `--owner-repo` **`--number`** `--subject` `--match-head` `--delete-branch` `--label` `--expect-merged` `--file` | Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back; with --ship-retry --file it prints next, nextStep and limitNext. |
 | `update-branch` | workflow | **`--number`** `--only-if-required` | Refresh a PR's head from its base server-side (exit 80: use update_pull_request_branch). |
 | `checks` | by hand | **`--number`** | A PR's check rollup, classified: green when present and none failed, cancelled or pending (exit 80: use MCP). |
 | `verbose-ci` | workflow | **`--number`** **`--state`** | Add ` bkit [verbose ci]` to a PR title, or strip it (with an optional `bkit ` prefix); a no-op when already so. |
@@ -336,8 +337,8 @@ CI runs: wait for one, prove one was dispatched, re-validate and gate a merge on
 | `wait` | by hand | `--pr` `--head` `--branch` `--until` `--budget-s` `--interval-s` `--once` `--dispatch-if-absent` | Bounded poll for a CI check on a PR (--pr) or a CI run at a head (--head --branch), present or completed. |
 | `handoff` | workflow | `--invocation` **`--repo`** `--pr` **`--head`** **`--branch`** `--budget-s` `--interval-s` **`--result`** **`--polls`** | Persist one batch of CI poll observations into the invocation's run and derive the phase, cumulative attempts and errors, next action and verdict from the persisted rows (poll-again \| retrigger \| reconcile-retrigger \| verdict). Rows for another repo, PR or head never count. |
 | `dispatch` | workflow | `--invocation` `--pr` `--sha` **`--fid`** `--label` `--file` `--workflow` `--step` `--artifact` `--field` `--budget-s` `--interval-s` | CI-Dispatch Gate after the last push: poll, one clean re-trigger, the ciDispatch verdict, and the body scan. A run in place on dev has no PR: it polls the push-event run at the pushed sha, and its re-trigger commits and pushes only the run's own work. It needs a workflow run's --invocation and resumes from the rows that run persisted (its own polls and `runs handoff` turns): attempts, errors and the re-trigger checkpoint are never supplied. |
-| `gate` | workflow | `--ci-selection-file` `--fresh-base` `--facts-file` `--head` `--pr` `--squash-of` `--snapshot` `--record` `--validated` `--month` `--fid` `--repo` `--branch` `--fetch` `--event` `--file` `--capstone-only` `--wait` `--budget-s` `--interval-s` | Ship merge gate: the capstone job present and green at the head (exit 0), or why not. |
-| `revalidate` | workflow | `--require-reconciled` **`--pr`** **`--entry-head`** **`--code-head`** **`--branch`** **`--month`** **`--fid`** **`--file`** `--reason` `--repo` | Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete. |
+| `gate` | workflow | `--ci-selection-file` `--fresh-base` `--facts-file` `--head` `--pr` `--squash-of` `--snapshot` `--record` `--validated` `--month` `--fid` `--repo` `--branch` `--fetch` `--event` `--file` `--capstone-only` `--wait` `--budget-s` `--interval-s` | Ship merge gate: the capstone job present and green at the head (exit 0), or why not; with --record or --file it prints next, nextStep and limitNext. |
+| `revalidate` | workflow | `--require-reconciled` **`--pr`** **`--entry-head`** **`--code-head`** **`--branch`** **`--month`** **`--fid`** **`--file`** `--reason` `--repo` | Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete; on exit 21 it prints next, nextStep and limitNext. |
 | `mirror` | workflow | **`--head`** `--branch` `--repo` `--ci-workflow` `--capstone` `--absent-minutes` `--max-minutes` `--interval-s` | Release PR: wait for the branch's push run at the head and copy its capstone verdict. |
 | `context` | workflow | **`--phase`** **`--arg`** `--marker` | /bkit-auto Step 1: the phase and mode, the repo, and the issue / FID / PR / run the dispatch carries. |
 | `declared` | by hand | — | Whether the repo declares a CI workflow: .github/workflows/<bkit.testing.ciWorkflow> exists (exit 0) or not (exit 1). |
diff --git a/.bkit/core/.agents/context.md b/.bkit/core/.agents/context.md
index 8e57c83af..114337a72 100644
--- a/.bkit/core/.agents/context.md
+++ b/.bkit/core/.agents/context.md
@@ -108,6 +108,7 @@ Each recipe runs on its own. A failing recipe never fails setup: it is named wit
 Provision block rules:
 
 - Self-guard the install (`command -v <cli> >/dev/null 2>&1 || <install>`), so a re-run is a no-op.
+- Install into system paths (`/opt`, `/usr/local`) only when `id -u` prints `0`, and into the tool's default user paths otherwise. Claude cloud runs the setup script as root, and Codex cloud runs it as the session user.
 - Install only, with no fetching.
 - Give the provision block the same name as its fetch block.
 - An MCP / `curl`/API fetch needs no CLI, so leave out its provision block. Only stack-CLI blocks need one.
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 6ab158d30..f6169b273 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -276,6 +276,7 @@ Parse the organised design's suggested plans and workstreams and build the advis
 | `comment` | workflow | **`--artifact`** **`--fid`** **`--month`** **`--owner-repo`** | The Step 11 comment body for the feature's own issue (posted via MCP by the workflow). |
 | `summary` | workflow | **`--plan`** **`--status`** `--decision-file` | Build a concise plan summary comment body (unstamped) highlighting up to two `[check this first]` points. |
 | `unreviewed` | by hand | — | List built plans waiting for the owner's review across checkout and worktrees. |
+| `prune` | by hand | `--all` `--fid` `--month` `--dry-run` | Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped. |
 
 ### `prs`
 
@@ -286,7 +287,7 @@ Open and probe pull requests, and audit the close transport.
 | --- | --- | --- | --- |
 | `open` | workflow | **`--fid`** **`--title-file`** `--issue` `--base` `--head` `--plan` `--note` `--existing` `--file` `--workflow` | Open a PR whose body carries the bkit:issue / bkit:fid marker, titled with the one line its --title-file holds, so the title never passes through a shell command (exit 2: the file is missing, empty or more than one line; exit 80: use MCP). |
 | `probe` | by hand | `--head` `--base` `--state` `--number` `--ship-entry` `--owner-repo` `--facts-file` | The open (or open-then-merged) PR for a branch, or one PR by number. |
-| `merge` | workflow | `--ship-retry` `--facts-file` `--owner-repo` **`--number`** `--subject` `--match-head` `--delete-branch` `--label` `--expect-merged` | Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back. |
+| `merge` | workflow | `--ship-retry` `--facts-file` `--owner-repo` **`--number`** `--subject` `--match-head` `--delete-branch` `--label` `--expect-merged` `--file` | Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back; with --ship-retry --file it prints next, nextStep and limitNext. |
 | `update-branch` | workflow | **`--number`** `--only-if-required` | Refresh a PR's head from its base server-side (exit 80: use update_pull_request_branch). |
 | `checks` | by hand | **`--number`** | A PR's check rollup, classified: green when present and none failed, cancelled or pending (exit 80: use MCP). |
 | `verbose-ci` | workflow | **`--number`** **`--state`** | Add ` bkit [verbose ci]` to a PR title, or strip it (with an optional `bkit ` prefix); a no-op when already so. |
@@ -336,8 +337,8 @@ CI runs: wait for one, prove one was dispatched, re-validate and gate a merge on
 | `wait` | by hand | `--pr` `--head` `--branch` `--until` `--budget-s` `--interval-s` `--once` `--dispatch-if-absent` | Bounded poll for a CI check on a PR (--pr) or a CI run at a head (--head --branch), present or completed. |
 | `handoff` | workflow | `--invocation` **`--repo`** `--pr` **`--head`** **`--branch`** `--budget-s` `--interval-s` **`--result`** **`--polls`** | Persist one batch of CI poll observations into the invocation's run and derive the phase, cumulative attempts and errors, next action and verdict from the persisted rows (poll-again \| retrigger \| reconcile-retrigger \| verdict). Rows for another repo, PR or head never count. |
 | `dispatch` | workflow | `--invocation` `--pr` `--sha` **`--fid`** `--label` `--file` `--workflow` `--step` `--artifact` `--field` `--budget-s` `--interval-s` | CI-Dispatch Gate after the last push: poll, one clean re-trigger, the ciDispatch verdict, and the body scan. A run in place on dev has no PR: it polls the push-event run at the pushed sha, and its re-trigger commits and pushes only the run's own work. It needs a workflow run's --invocation and resumes from the rows that run persisted (its own polls and `runs handoff` turns): attempts, errors and the re-trigger checkpoint are never supplied. |
-| `gate` | workflow | `--ci-selection-file` `--fresh-base` `--facts-file` `--head` `--pr` `--squash-of` `--snapshot` `--record` `--validated` `--month` `--fid` `--repo` `--branch` `--fetch` `--event` `--file` `--capstone-only` `--wait` `--budget-s` `--interval-s` | Ship merge gate: the capstone job present and green at the head (exit 0), or why not. |
-| `revalidate` | workflow | `--require-reconciled` **`--pr`** **`--entry-head`** **`--code-head`** **`--branch`** **`--month`** **`--fid`** **`--file`** `--reason` `--repo` | Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete. |
+| `gate` | workflow | `--ci-selection-file` `--fresh-base` `--facts-file` `--head` `--pr` `--squash-of` `--snapshot` `--record` `--validated` `--month` `--fid` `--repo` `--branch` `--fetch` `--event` `--file` `--capstone-only` `--wait` `--budget-s` `--interval-s` | Ship merge gate: the capstone job present and green at the head (exit 0), or why not; with --record or --file it prints next, nextStep and limitNext. |
+| `revalidate` | workflow | `--require-reconciled` **`--pr`** **`--entry-head`** **`--code-head`** **`--branch`** **`--month`** **`--fid`** **`--file`** `--reason` `--repo` | Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete; on exit 21 it prints next, nextStep and limitNext. |
 | `mirror` | workflow | **`--head`** `--branch` `--repo` `--ci-workflow` `--capstone` `--absent-minutes` `--max-minutes` `--interval-s` | Release PR: wait for the branch's push run at the head and copy its capstone verdict. |
 | `context` | workflow | **`--phase`** **`--arg`** `--marker` | /bkit-auto Step 1: the phase and mode, the repo, and the issue / FID / PR / run the dispatch carries. |
 | `declared` | by hand | — | Whether the repo declares a CI workflow: .github/workflows/<bkit.testing.ciWorkflow> exists (exit 0) or not (exit 1). |
diff --git a/.bkit/core/.bkit/jsonl.md b/.bkit/core/.bkit/jsonl.md
index 7d67417fe..6176bf936 100644
--- a/.bkit/core/.bkit/jsonl.md
+++ b/.bkit/core/.bkit/jsonl.md
@@ -200,6 +200,7 @@ An append that names its invocation fills `by` from it. `by.model` is then the m
 - Keep each item as the source wrote it. A trailing qualifier (`ISSUE-142 §A2`) is meaning, not noise.
 - No separate identity field exists: `key` is the identity, and `references` holds pointers only.
 - Omit the field when there is nothing to point at.
+- **If** a linked file under `docs/plans/*/logs/` is gone because it was pruned → run `git log -1 --diff-filter=D --format=%H -- {path}`, then `git show {sha}^:{path}` with the sha it printed.
 - Pointers between ledgers never need rewriting: a correction is a same-`key` append. When a correction affects rows in other ledgers that point at it, the ledger updater (`@bkit-utility-update-decisions`, `-knowledge`, `-deferrals`, `-failures`) reports those rows under `Cross-Ledger Impact`. Each row's own ledger writer appends any change.
 
 ## Friction Is a Drained Queue — the non-append-only rows
diff --git a/.bkit/core/.bkit/templates.md b/.bkit/core/.bkit/templates.md
index a19e02836..bd53c3756 100644
--- a/.bkit/core/.bkit/templates.md
+++ b/.bkit/core/.bkit/templates.md
@@ -131,6 +131,7 @@ For selected CI, `context fetch --ci-selection-file` supplies the four `BKIT_CI_
 | `bkit-cloudrun.md` | Google Cloud Run | `runtime` | container errors + memory-limit kills; service account only when the gcloud login cannot mint a token | `GCP_CLIENT_EMAIL`, `GCP_PRIVATE_KEY` (headless) / `GCP_PROJECT_ID`, `GCP_SERVICE`, `GCP_FILTER` | `googleapis.com`, `google.com` | `gcloud` (yes) |
 | `bkit-expo.md` | Expo EAS Build + EAS Workflows (Maestro) | `runtime`, `e2e` | `runtime`: newest 50 builds' status + errored-build log lines (capped per build); `e2e`: recent and FAILURE run lists, failed jobs' per-flow exceptions, JUnit (capped), screenshots, Maestro commands, hierarchy dumps, XCUITest + JS console | `EXPO_TOKEN` / `EXPO_APP_DIR`, `EAS_PLATFORM`, `EAS_PROFILE`, `EAS_N`, `EAS_LOG_N` (`runtime`); `EAS_WF_FILE`, `EAS_WF_N`, `EAS_WF_FAIL_N`, `EAS_JUNIT_N` (`e2e`) | `expo.dev`, `googleapis.com` (`runtime`), `eascdn.net` (`e2e`) | `eas` (yes) |
 | `bkit-serena.md` | Serena MCP server | — | nothing: provision only, installs `serena` in cloud; requires Node and npm for TypeScript | — | — | `uv` (yes) |
+| `bkit-graphify.md` | graphify capability register | — | nothing: provision only, installs the pinned `graphify` in cloud | — | — | `uv` (yes) |
 
 The MCP names these files list are `sentry` / `Sentry`, `vercel` / `Vercel`, `supabase` / `Supabase`, `inngest` and `serena`. Every tool on a listed server runs without a prompt, writes included, on Claude, Cursor CLI and OpenCode (pair each listed server with `default_tools_approval_mode = "approve"` in `.codex/config.toml` on Codex and UI Permission Grants on Antigravity), so list only servers you trust with that.
 
@@ -149,6 +150,7 @@ Placeholders: each one sits on a commented assignment line or an env default in
 | `dev`, `bkit-ci.yml` | `bkit-github.md` `context=diff` (`BASELINE_BRANCH`, `BASELINE_WORKFLOW`) | trunk branch, CI workflow file |
 | `apps/mobile` | `bkit-expo.md`, both blocks (`EXPO_APP_DIR`) | the EAS-linked app folder |
 | `serena-agent==1.7.0` | `bkit-serena.md` | the Serena version you run locally |
+| the `GRAPHIFY_SPEC` value | `bkit-graphify.md` | the `GRAPHIFY_SPEC` value in your `scripts/graphify/bkit-graphify.sh` |
 
 Adopt:
 
@@ -160,7 +162,7 @@ Adopt:
 - **If** credentials are missing, or the block hits an API / auth error → it self-skips with `exit 0` and `[context-fetch:<name>] skipped — …` on stderr. `/bkit-debug` narrates that as not checked, never as clean.
 - `TRUNCATED` on stdout means the page cap or a failed later page stopped the read. Raise the block's `*_MAX_PAGES` knob.
 - The `# Customise:` note in the runtime and EAS blocks suggests a positive control: run the block once over a window that holds a known event. Nothing back means the reader is broken, not that the source is clean.
-- `bkit check` advisories point at these files: `context-fetch-missing`, `context-fetch-context-missing`, `context-fetch-source-not-enabled`, `context-fetch-provision-missing`, `context-fetch-unbounded`.
+- `bkit check` advisories point at these files: `context-fetch-missing`, `context-fetch-context-missing`, `context-fetch-source-not-enabled`, `context-fetch-provision-missing`, `context-fetch-provision-root-only`, `context-fetch-unbounded`.
 - For another backend, author a block in the same shape. The rules are in the managed block of `.agents/context.md`.
 
 ## Gate tool scripts — `package.json`
@@ -819,6 +821,8 @@ export GRAPHIFY_OUT=docs/graphify-out
 graphify-out/
 ```
 
+- For cloud sessions, copy the provision block from `.bkit/templates/context/bkit-graphify.md` into `.agents/context.md` (§ Context-fetch blocks).
+  - **If** `GRAPHIFY_SPEC` in the script changes → change it in the block in the same change. Renovate bumps only the script.
 - Copy `scripts/graphify/bkit-graph-pre-push.sh`. The `.husky/pre-push` template runs it above the gates, so a stale register blocks in ~30s, not after the full gate. It is skipped while the script is absent, and on a min push.
   - **If** your hook lacks the `Capability register` block → paste it from the template, above the gates.
   - It checks wherever CI's `Check Capability Register` would fail: a push to dev, and a push of a branch that has an open PR into dev (`gh pr list --head <branch> --base dev --state open`). It runs `check-at` on the pushed commit in a throwaway checkout, and blocks the push on a mismatch. Uncommitted edits, a concurrent session's included, cannot change the answer.
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index da857cbea..3d3f8f61f 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -129,7 +129,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Ship Step 6 fold runs after the two subagents and stages nothing itself:** the same fence runs `bkit roadmap feature --root="$WT" --step=ship-update-docs` (`$WT` = `{WORKTREE_PATH}`), which appends the `SHIPPED` row and folds. Both paths ride the PR in Step 8's `--scope=pr` commit (§ `/bkit-ship` — Docs and bookkeeping ride the PR). `DOCS_VERDICT` requires the command to report the row appended with `status` = `SHIPPED`. A `BUILT` row from the build close must not turn it green.
 - **Phase closes are mechanical-tier only:** a ship close writes its own feature's ledger row and re-renders the `roadmap-status` board. It runs no analysis, because analysis is a review a human invokes, never a cost paid on every ship.
 - **Ship re-validate probes before dispatching:** the head move already fires `pull_request` at that SHA. `bkit-ci.yml` keys `pull_request` concurrency by PR number and `workflow_dispatch` by ref. These are separate groups, so a duplicate is never cancelled and burns a full run. `bkit runs wait --head=<VALIDATED_HEAD> --until=present --dispatch-if-absent` probes for a run at that SHA (6 polls) and dispatches only when there is no run. The probe is never a pass condition. It uses `--head`, not `--pr`: a PR target reads the PR head's `statusCheckRollup`, and the PR head (ship's `[skip ci]` bookkeeping commit) never gets a run. Run targets are anchored to the head, because the newest run on the branch can be a COMPLETED run from a superseded head.
-- **Ship retries reuse only matching feature coverage:** gate codes 10 / 11 / 14 return to CI validation; gate code 17 and revalidation code 21 return to reconciliation and refreshed feature coverage. Fresh-base code 19 returns to reconciliation and integration. Merge refusals use `route=revalidate` when the head moved and `route=integrate` for a conflict with dev. Each gate refusal or attempted merge consumes one arrival in `ship.merge.maxAttempts`. `branches sync --feature-state` recomputes coverage before each sweep/docs reuse decision. Imported feature merges and semantic conflict resolutions invalidate coverage; bookkeeping and proven automatic dev-only merges retain it.
+- **Ship retries reuse only matching feature coverage:** gate codes 10 / 11 / 14 return to CI validation; gate code 17 and revalidation code 21 return to reconciliation and refreshed feature coverage. Fresh-base code 19 returns to reconciliation and integration. Merge refusals use `route=revalidate` when the head moved and `route=integrate` for a conflict with dev. Each gate refusal or attempted merge consumes one arrival in `ship.merge.maxAttempts`. At Steps 9 and 10, `runs gate`, `runs revalidate` (exit 21) and `prs merge --ship-retry` apply that limit and print `next`, which ship follows. `branches sync --feature-state` recomputes coverage before each sweep/docs reuse decision. Imported feature merges and semantic conflict resolutions invalidate coverage; bookkeeping and proven automatic dev-only merges retain it.
 - **Build close-workflow push does not trigger CI:** there is no PR yet. `bkit prs open` on the pushed HEAD is the single CI trigger.
 - **Design / plan close on HARD STOP:** a human must review before the next phase.
 - **No archive step in ship:** artifacts sit at the canonical `docs/plans/{YYYYMM}/` from the start of design, so there is nothing to move at close.
@@ -614,6 +614,11 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 
 **Naming:** `logs/{FID}/{workflow}-v{N}-{action}.md`, with an incrementing `N` and `action` naming the producer. The directory conveys the FID, so do not prefix the filename with it.
 
+**After an issue is finished:** `bkit plans prune` deletes the run files in `logs/{FID}/` and commits the deletions.
+
+- These stay: `{FID}-plan.md`, `{FID}-design.md`, `status.jsonl`, each `{workflow}-decision-{RUN}-{N}.md` and `build-install-skills.md`.
+- An untracked or changed file stays too, so Git can bring back every deleted file.
+
 **Step output classification** (each step picks exactly one):
 
 <!-- prettier-ignore -->
@@ -834,7 +839,7 @@ Verdict-bearing agents with a meaningful "addressable" middle state use the 3-wa
 | Ship presence probe | 6 x 10s | Step 9 run-at-head probe before any dispatch (`SHIP_PROBE_ATTEMPTS` x `SHIP_PROBE_INTERVAL_S`) |
 | Newest-bkit lookup | 5s / 86400s / 3600s | Registry query limit / answer reuse / failure reuse for the outdated-bkit check (`BKIT_LATEST_LOOKUP_TIMEOUT_S` / `BKIT_LATEST_CACHE_S` / `BKIT_LATEST_RETRY_S`) |
 
-Ask point limits live in `CONFIG_DEFAULTS.asks` (`.bkit/core/engine/shared/settings.ts`), overridden per repo in `package.json`, and are read by ask point in routing blocks (`bkit counters route --point=`) — never a literal. Fixed repair retries (the subagent header re-ask, the plan check fix, the convert retry, `LAND_ATTEMPTS`, the `gh` → MCP switch, the tracker retry, the CI wait) keep no setting. Waits live in `TIMEOUTS` (`.bkit/core/engine/shared/timeouts.ts`).
+Ask point limits live in `CONFIG_DEFAULTS.asks` (`.bkit/core/engine/shared/settings.ts`), overridden per repo in `package.json`, and are read by ask point in routing blocks (`bkit counters route --point=`) or by the engine verb that prints the route (`ship.merge`) — never a literal. Fixed repair retries (the subagent header re-ask, the plan check fix, the convert retry, `LAND_ATTEMPTS`, the `gh` → MCP switch, the tracker retry, the CI wait) keep no setting. Waits live in `TIMEOUTS` (`.bkit/core/engine/shared/timeouts.ts`).
 
 ### Failure Path
 
diff --git a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
index 39a24e40c..9616d135d 100644
--- a/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
+++ b/.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts
@@ -1588,12 +1588,8 @@ it("mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping
 });
 
 it("advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny", () => {
-  const { secretFileKind, classifyShell } = loadParts(FETCH_PARTS, [
-    "secretFileKind",
-    "classifyShell",
-  ]) as {
+  const { secretFileKind } = loadParts(FETCH_PARTS, ["secretFileKind"]) as {
     secretFileKind: (filePath: string) => string | null;
-    classifyShell: Classify;
   };
   const cases: [string, string][] = [
     ["50 KiB unclosed brackets", "{" + "*[,".repeat(17000) + "}"],
@@ -1605,10 +1601,10 @@ it("advanceGlob stays linear on brace-separated unclosed brackets and preserves
     expect(performance.now() - start, label).toBeLessThan(localLimit(1000));
   }
 
-  fs.mkdirSync(path.join(tmp, ".git"));
-  const ctx = { cwd: tmp, root: tmp, dirs: [tmp] };
+  // The controlled clocks keep the guard's deadline out of the verdict on a slow machine.
+  const classify = classifyPastDeadline(() => false);
   const arg = "{" + "*[,".repeat(14000) + "}";
-  const verdict = classifyShell(`cat ${arg} && echo x > .claude/settings.json`, "claude", ctx);
+  const verdict = classify(`cat ${arg} && echo x > .claude/settings.json`);
   expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "live-file-write" });
 });
 
diff --git a/.bkit/core/engine/audits/repo/package-json.test.ts b/.bkit/core/engine/audits/repo/package-json.test.ts
index 81b984fe0..1a750725c 100644
--- a/.bkit/core/engine/audits/repo/package-json.test.ts
+++ b/.bkit/core/engine/audits/repo/package-json.test.ts
@@ -22,6 +22,11 @@ function generationFixture(graphify: boolean, syncFailure: boolean) {
   const dispatcher = path.resolve("tests/fixtures/gh/bin/gh");
   for (const name of ["pnpm", "vitest", "prettier", ...(graphify ? ["graphify"] : [])])
     fs.symlinkSync(dispatcher, path.join(bin, name));
+  // The script starts Vitest through bkit's own start script, which needs `node` and these files.
+  fs.symlinkSync(process.execPath, path.join(bin, "node"));
+  fs.mkdirSync(path.join(dir, "scripts", "ci"), { recursive: true });
+  for (const file of ["scripts/ci/bkit-test-powers.mjs", "scripts/ci/bkit-test-awake.mjs"])
+    fs.copyFileSync(path.resolve(file), path.join(dir, file));
   const body = path.join(dir, "tool.sh");
   fs.writeFileSync(
     body,
diff --git a/.bkit/core/engine/audits/templates/context-templates.test.ts b/.bkit/core/engine/audits/templates/context-templates.test.ts
index a9297ea98..f593f46fd 100644
--- a/.bkit/core/engine/audits/templates/context-templates.test.ts
+++ b/.bkit/core/engine/audits/templates/context-templates.test.ts
@@ -289,6 +289,75 @@ describe(".bkit/templates/context/", () => {
     expect(guarded.status, guarded.stderr).toBe(0);
   });
 
+  describe("bkit-graphify.md provision block", () => {
+    const block = files.includes("bkit-graphify.md")
+      ? findBlock(
+          fs.readFileSync(path.join(CONTEXT_DIR, "bkit-graphify.md"), "utf-8"),
+          "provision",
+          "graphify",
+        )
+      : undefined;
+    const spec = /^GRAPHIFY_SPEC="([^"]+)"$/m.exec(
+      fs.readFileSync(
+        path.join(getTemplatesRoot(), "scripts", "graphify", "bkit-graphify.sh"),
+        "utf-8",
+      ),
+    )![1]!;
+    const pinned = spec.split("==")[1]!;
+
+    /** Runs the recipe with stub commands: `uid` is the setup user, `installed` a release or "". */
+    function provision(uid: string, installed: string) {
+      const dir = fs.mkdtempSync(path.join(scratch, "graphify-"));
+      const stub = (name: string, body: string): void =>
+        fs.writeFileSync(path.join(dir, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
+      stub("id", `echo ${uid}`);
+      stub("uv", 'echo "uv dir=$UV_TOOL_DIR bin=$UV_TOOL_BIN_DIR $*"');
+      stub("chmod", 'echo "chmod $*"');
+      if (installed !== "") stub("graphify", `echo "graphify ${installed}"`);
+      const r = spawnSync("/bin/bash", ["-c", block!.body], {
+        cwd: dir,
+        encoding: "utf-8",
+        timeout: 10_000,
+        env: { PATH: `${dir}:/usr/bin:/bin`, HOME: dir },
+      });
+      expect(r.status, r.stderr).toBe(0);
+      return r.stdout.trim();
+    }
+
+    const ROOT_INSTALL =
+      `uv dir=/opt/uv-tools bin=/usr/local/bin tool install --force ${spec}\n` +
+      "chmod -R a+rX /opt/uv-tools";
+    const USER_INSTALL = `uv dir= bin= tool install --force ${spec}`;
+
+    it("pins the release GRAPHIFY_SPEC names, and no other", () => {
+      expect(spec).toMatch(/^graphifyy\[sql\]==\d+\.\d+\.\d+$/);
+      expect(block?.body).toContain(`'${spec}'`);
+      expect(new Set(block!.body.match(/\d+\.\d+\.\d+/g))).toEqual(new Set([pinned]));
+    });
+
+    it.each([
+      ["root, not installed", "0", "", ROOT_INSTALL],
+      ["root, another release installed", "0", "0.0.1", ROOT_INSTALL],
+      ["root, the pinned release installed", "0", pinned, ""],
+      ["non-root, not installed", "1000", "", USER_INSTALL],
+      ["non-root, another release installed", "1000", "0.0.1", USER_INSTALL],
+      ["non-root, the pinned release installed", "1000", pinned, ""],
+    ])("%s", (_case, uid, installed, expected) => {
+      expect(provision(uid, installed)).toBe(expected);
+    });
+
+    it("exits 1 with an unavailable message when uv is absent", () => {
+      const emptyBin = fs.mkdtempSync(path.join(scratch, "graphify-no-uv-"));
+      const r = spawnSync("/bin/bash", ["-c", block!.body], {
+        encoding: "utf-8",
+        timeout: 10_000,
+        env: { PATH: emptyBin, HOME: emptyBin },
+      });
+      expect(r.status).toBe(1);
+      expect(r.stderr.trim().split("\n").at(-1)).toBe("graphify unavailable: uv not installed");
+    });
+  });
+
   it("bkit-tavily.md fallback names every host family's web tools", () => {
     const tavilyDoc = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-tavily.md"), "utf-8");
     const prose = tavilyDoc.slice(0, tavilyDoc.indexOf("<!-- context-fetch:start"));
@@ -320,6 +389,15 @@ describe(".bkit/templates/context/", () => {
     }
   });
 
+  it("live .agents/context.md graphify block stays synced with the template", () => {
+    const liveDoc = fs.readFileSync(path.join(getPkgRoot(), ".agents", "context.md"), "utf-8");
+    const consumerSection = liveDoc.slice(liveDoc.indexOf("<!-- bkit:end -->"));
+    const template = fs.readFileSync(path.join(CONTEXT_DIR, "bkit-graphify.md"), "utf-8");
+    const shipped = findBlock(template, "provision", "graphify")?.body;
+    expect(shipped).toBeDefined();
+    expect(findBlock(consumerSection, "provision", "graphify")?.body).toBe(shipped);
+  });
+
   it("live .agents/context.md serena and tavily blocks stay synced with the updated templates", () => {
     const liveDoc = fs.readFileSync(path.join(getPkgRoot(), ".agents", "context.md"), "utf-8");
     const consumerSection = liveDoc.slice(liveDoc.indexOf("<!-- bkit:end -->"));
diff --git a/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts b/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
index de2851fe5..d81cc4729 100644
--- a/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts
@@ -1467,20 +1467,21 @@ describe(".husky/pre-push direnv", () => {
     return fs.existsSync(p) ? fs.readFileSync(p, "utf-8").trim().split("\n") : [];
   };
 
-  /** A bin dir holding every tool on PATH except `direnv`, so the hook finds none. */
+  /**
+   * PATH with no `direnv`, so the hook finds none: each folder stays in its place, and a folder
+   * that holds `direnv` becomes a folder of links to its other tools.
+   */
   const pathWithoutDirenv = (): string => {
-    const dir = path.join(tmp, "nodirenv");
-    fs.mkdirSync(dir);
-    const linked = new Set<string>();
-    for (const d of (process.env.PATH ?? "").split(path.delimiter)) {
-      if (!d || !fs.existsSync(d)) continue;
+    const folders = (process.env.PATH ?? "").split(path.delimiter).map((d, i) => {
+      if (!d || !fs.existsSync(path.join(d, "direnv"))) return d;
+      const links = path.join(tmp, "nodirenv", String(i));
+      fs.mkdirSync(links, { recursive: true });
       for (const name of fs.readdirSync(d)) {
-        if (name === "direnv" || linked.has(name)) continue;
-        linked.add(name);
-        fs.symlinkSync(path.join(d, name), path.join(dir, name));
+        if (name !== "direnv") fs.symlinkSync(path.join(d, name), path.join(links, name));
       }
-    }
-    return `${path.join(tmp, "bin-pnpm")}:${dir}`;
+      return links;
+    });
+    return [path.join(tmp, "bin-pnpm"), ...folders].join(path.delimiter);
   };
 
   const runHook = (
diff --git a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
index 96768a13b..1231d20c0 100644
--- a/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/machine-lock.integration.test.ts
@@ -2537,14 +2537,11 @@ describe("machine lock waiting order", { timeout: BUDGET.testTimeout }, () => {
 
 // ---- run stops a command that holds its lock past LOCAL_STACK_LOCK_HOLD_S ----
 
+/** Whether `pid` still runs; a finished process the machine has not cleared (state Z) counts as stopped. */
 function pidAlive(pid: number): boolean {
-  try {
-    process.kill(pid, 0);
-    return true;
-  } catch (error) {
-    if (error instanceof Error && "code" in error && error.code === "ESRCH") return false;
-    throw error;
-  }
+  return /^[^Z]/.test(
+    spawnSync("ps", ["-o", "stat=", "-p", String(pid)], { encoding: "utf-8" }).stdout.trim(),
+  );
 }
 
 function readPid(file: string): number {
diff --git a/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts b/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts
index 2aeaba3e8..30621eb88 100644
--- a/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts
+++ b/.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts
@@ -235,8 +235,21 @@ describe("bkit-ship.md — Step 9 re-validates through runs revalidate", () => {
 // unbounded loop otherwise, with nothing in it able to change the gate's answer.
 // ---------------------------------------------------------------------------
 describe("bkit-ship.md — Step 10 gate-refusal re-entry is a bounded poll", () => {
+  const step10 = shipMd.split(/^## .*Step 10 —/m)[1]!.split(/^## /m)[0]!;
+  /** The line of each `**If**` arm that routes on the printed `next` = `value`. */
+  const armsOn = (value: string) =>
+    step10
+      .split("\n")
+      .filter((line) =>
+        new RegExp(`\\*\\*If\\*\\*.*\`(?:next|MERGE_NEXT)\`.*(?<![\\w-])${value}(?![\\w-])`).test(
+          line,
+        ),
+      );
+
   it("a refusal re-enters Step 9 as gate-refusal", () => {
-    expect(shipMd).toContain("set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9");
+    // `runs gate` prints the reason (runs.test.ts); ship holds it and follows the route.
+    expect(step10).toMatch(/`revalidateReason`[^\n]*REVALIDATE_REASON/);
+    expect(armsOn("step-9").length).toBeGreaterThan(0);
   });
 
   it("re-validate sits after the deferred sweep and the bookkeeping commit, before the merge gate", () => {
@@ -256,26 +269,31 @@ describe("bkit-ship.md — Step 10 gate-refusal re-entry is a bounded poll", ()
     expect([...idx].sort((a, b) => a - b)).toEqual(idx);
   });
 
-  it("bounds the re-entry by bkit.workflows.ship.merge through bkit counters route, never a local value", () => {
-    expect(shipMd).toMatch(
-      /"\{BKIT\}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="\{STATUS\}" --workflow=ship --point=ship\.merge --continue=step-9 --exceeded=failure-path/,
-    );
+  it("bounds the re-entry by bkit.workflows.ship.merge through the printed next route, never a local value", () => {
+    expect(shipMd).toContain("bkit.workflows.ship.merge");
+    expect(armsOn("step-9").length).toBeGreaterThan(0);
+    expect(armsOn("ask").length).toBeGreaterThan(0);
+    expect(shipMd).not.toMatch(/counters route --name=MERGE_ATTEMPT/);
     expect(shipMd).not.toMatch(/^\s*MERGE_ATTEMPT=/m);
   });
 
-  it("one count covers refusals and failed merges: each merge route reads both row types", () => {
-    // Run scoping (a resumed run does not inherit a prior run's rows) is
-    // pinned in commands/workflow/counters.test.ts 'bkit counters rows'.
+  it("one count covers refusals and failed merges: the workflow holds no routing block of its own", () => {
+    // Both row types are counted by `routeShipMergeAttempt` (counters.test.ts).
     const blocks = fences(shipMd).filter((f) =>
       /"\{BKIT\}" counters route --name=MERGE_ATTEMPT\b/.test(f),
     );
-    // Step 9: late-code reconciliation. Step 10: stale-base and late-code
-    // reconciliation, polling, regeneration and both merge transports.
-    expect(blocks.length, "MERGE_ATTEMPT routing blocks, including two late-code routes").toBe(7);
-    for (const block of blocks) {
-      expect(block).toContain("--of=ship-merge-pr:count --rows=ship-gate-refusal:count");
-      expect(block).not.toMatch(/MERGE_ATTEMPT=|\bjq\b/);
+    expect(blocks, "MERGE_ATTEMPT routing blocks").toEqual([]);
+    // Every call that can refuse hands the engine the log it counts from.
+    for (const [command, flag, count] of [
+      [/"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"', 1],
+      [/"\{BKIT\}" runs gate\b/, '--record="{STATUS}"', 2],
+      [/"\{BKIT\}" prs merge\b/, '--file="{STATUS}"', 2],
+    ] as const) {
+      const calls = fences(shipMd).filter((f) => command.test(f));
+      expect(calls, String(command)).toHaveLength(count);
+      for (const call of calls) expect(call).toContain(flag);
     }
+    expect(shipMd).not.toMatch(/MERGE_ATTEMPT=\$|\bjq\b[^\n]*ship-gate-refusal/);
   });
 });
 
diff --git a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
index a626a0f02..8ec6d8bf9 100644
--- a/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
+++ b/.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts
@@ -450,11 +450,11 @@ describe("3. commit cadence — every counted step commits in-block or is explic
 // 4. Completeness — a block that routes on or writes a counter derives it
 // ---------------------------------------------------------------------------
 
-/** Every counter the corpus routes on or derives. */
+/** Every counter the corpus routes on, grants or derives. */
 function counterNames(files: Corpus): string[] {
   const names = new Set<string>();
   for (const f of files) {
-    for (const m of f.content.matchAll(/\bcounters route --name=([A-Z][A-Z0-9_]*)/g))
+    for (const m of f.content.matchAll(/\bcounters (?:route|grant) --name=([A-Z][A-Z0-9_]*)/g))
       names.add(m[1]!);
     for (const m of f.content.matchAll(
       /\b([A-Z][A-Z0-9_]*)=\$\(\s*"\{BKIT\}" counters (?:derive|run|rows)\b/g,
@@ -529,15 +529,31 @@ describe("4. completeness — every block that routes on or writes a counter der
     );
   });
 
-  it("MERGE_ATTEMPT counts ship-merge-pr rows plus ship-gate-refusal rows through `bkit counters route`", () => {
-    const blocks = files.flatMap((f) => fencedBlocks(f.content).map((b) => b.block));
+  it("MERGE_ATTEMPT is granted via counters grant and routed by the engine", () => {
+    const blocks = files.flatMap((f) =>
+      fencedBlocks(f.content).map((b) => b.block.replace(/\\\n\s*/g, " ")),
+    );
     expect(
       blocks.some((b) =>
-        /"\{BKIT\}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="\{STATUS\}" --workflow=ship\b/.test(
+        /"\{BKIT\}" counters grant --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --point=ship\.merge --file="\{STATUS\}" --workflow=ship\b/.test(
           b,
         ),
       ),
     ).toBe(true);
+    expect(blocks.filter((b) => /counters route --name=MERGE_ATTEMPT\b/.test(b))).toEqual([]);
+    // The engine routes the counter from the log ship's three calls name.
+    const ship = fencedBlocks(readRepo(".bkit/core/workflows/bkit-ship.md")).map((b) =>
+      b.block.replace(/\\\n\s*/g, " "),
+    );
+    for (const [command, flag] of [
+      [/"\{BKIT\}" runs gate\b/, '--record="{STATUS}"'],
+      [/"\{BKIT\}" runs revalidate\b/, '--file="{STATUS}"'],
+      [/"\{BKIT\}" prs merge\b/, '--file="{STATUS}"'],
+    ] as const) {
+      const calls = ship.filter((b) => command.test(b));
+      expect(calls.length, String(command)).toBeGreaterThan(0);
+      for (const call of calls) expect(call).toContain(flag);
+    }
   });
 
   it("real corpus: no counter is derived by raw jq over status.jsonl", () => {
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index 1a28352e6..a02dc555e 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -294,7 +294,9 @@ describe("every ask point records the choice it takes without asking", () => {
 
   it("ship.merge records its unasked Stop and never takes the Failure Path on a used-up limit", () => {
     const ship = lines("bkit-ship.md");
-    const used = ship.filter((l) => /\*\*If\*\* exit 1 →.*\*\*Merge Question\*\*/.test(l));
+    const used = ship.filter((l) =>
+      /\*\*If\*\* `(?:next|MERGE_NEXT)` = ask\b.*→.*\*\*Merge Question\*\*/.test(l),
+    );
     expect(used.length).toBeGreaterThan(0);
     expect(ship.filter((l) => /`MERGE_ASK` = true/.test(l))).toEqual([]);
     expect(ship.some((l) => /`MERGE_ASK` = false/.test(l))).toBe(true);
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index cc11d869d..6d444dda7 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -131,6 +131,21 @@ function section(content: string, start: RegExp, end: RegExp): string {
   return lines.slice(startIdx, endIdx + 1).join("\n");
 }
 
+/** Each `**If**` arm routing on the printed `next` = `value`, with its nested lines. */
+function nextArms(block: string, value: string): string[] {
+  const lead = new RegExp(
+    `^(\\s*)- \\*\\*If\\*\\*.*\`(?:next|MERGE_NEXT)\`.*(?<![\\w-])${value}(?![\\w-])`,
+  );
+  const lines = block.split("\n");
+  return lines.flatMap((line, i) => {
+    const indent = lead.exec(line)?.[1]?.length;
+    if (indent === undefined) return [];
+    const after = lines.slice(i + 1);
+    const end = after.findIndex((l) => l !== "" && l.search(/\S/) <= indent);
+    return [[line, ...after.slice(0, end < 0 ? undefined : end)].join("\n")];
+  });
+}
+
 function failurePathBlock(ship: string): string {
   return section(ship, /^## .*Failure Path/, /^---$/);
 }
@@ -252,18 +267,18 @@ describe("ship reconciliation and retry contracts", () => {
     expect(merge).toMatch(/runs gate[^\n]*--fresh-base/);
     expect(merge).toMatch(/prs merge[^\n]*--ship-retry/);
     expect(merge).toMatch(/(?:exit|code)[^\n]*19[^\n]*(?:stale|base)|(?:stale|base)[^\n]*19/i);
-    for (const destination of ["step-3", "step-9"]) {
-      const routes = fencedLinesByStep(merge)
-        .filter(({ line }) => line.includes("counters route"))
-        .filter(({ line }) => line.includes(`--continue=${destination}`));
-      expect(routes.length, destination).toBeGreaterThan(0);
-      for (const { line } of routes) {
-        expect(line).toContain("--name=MERGE_ATTEMPT");
-        expect(line).toContain("--of=ship-merge-pr:count");
-        expect(line).toContain("--rows=ship-gate-refusal:count");
-        expect(line).toContain("--exceeded=failure-path");
+    for (const [next, destination] of [
+      ["step-3", "Step 3"],
+      ["step-9", "Step 9"],
+    ] as const) {
+      const arms = nextArms(merge, next);
+      expect(arms.length, next).toBeGreaterThan(0);
+      for (const arm of arms) {
+        expect(arm).toContain(destination);
+        expect(arm).not.toContain("Failure Path");
       }
     }
+    expect(merge).not.toContain("counters route");
     expect(merge).toMatch(/(?:exit[^\n]*9|revalidate)[^\n]*(?:Step 9|step-9)/i);
     expect(merge).toMatch(/(?:exit[^\n]*10|integrate)[^\n]*(?:Step 3|step-3)/i);
     expect(merge).not.toContain("--continue=step-11");
@@ -276,22 +291,18 @@ describe("ship reconciliation and retry contracts", () => {
     expect(revalidate).toMatch(/runs revalidate[^\n]*--require-reconciled/);
     expect(revalidate).toMatch(/`reconcileRequired`[^\n]*RECONCILE_REQUIRED/);
     const lateCode = section(revalidate, /^   - \*\*If\*\* exit 21\b/, /^   - \*\*(?:If|Else)\*\*/);
-    const gateMovement = section(
-      step(ship, 10),
-      /^   - \*\*If\*\* exit 17\b/,
-      /^   - \*\*(?:If|Else)\*\*/,
-    );
+    const gate = step(ship, 10);
+    expect(gate).toMatch(/`reconcileRequired`[^\n]*RECONCILE_REQUIRED/);
+    const gateMovement = nextArms(gate, "step-3").join("\n");
     expect(lateCode.length).toBeGreaterThan(0);
-    expect(gateMovement.length).toBeGreaterThan(0);
+    expect(gateMovement).toMatch(/\b17\b/);
+    expect(lateCode).toMatch(/RECONCILE_REQUIRED[^\n]*true/);
+    expect(lateCode).toMatch(/`next`/);
+    expect(lateCode).toContain("Merge Question");
     for (const block of [lateCode, gateMovement]) {
-      expect(block).toMatch(/RECONCILE_REQUIRED[^\n]*true/);
-      expect(block).toMatch(
-        /counters route[^\n]*--name=MERGE_ATTEMPT[^\n]*--of=ship-merge-pr:count[^\n]*--rows=ship-gate-refusal:count/,
-      );
-      expect(block).toContain("--continue=step-3");
-      expect(block).toContain("--exceeded=failure-path");
       expect(block).toContain("Step 3");
-      expect(block).not.toContain("--continue=step-9");
+      expect(block).not.toContain("counters route");
+      expect(block).not.toMatch(/Step 9|step-9/);
       expect(block).not.toContain("Failure Diagnose");
     }
     expect(revalidate.indexOf("exit 21")).toBeLessThan(revalidate.indexOf("Hold `validatedHead`"));
@@ -821,10 +832,57 @@ describe("bkit-ship.md — build-challenge remediation regressions", () => {
     expect(idx, "code 11 must have a routing lead-in").toBeGreaterThan(-1);
     expect(lines[idx]).toMatch(/\b14\b/);
     expect(lines[idx]).toMatch(/\b10\b/);
-    const block = lines.slice(idx, idx + 12).join("\n");
-    expect(block, "codes 10/11/14 must route to Step 9, not Failure Path").toMatch(
-      /"\{BKIT\}" counters route --name=MERGE_ATTEMPT .*--continue=step-9 /,
-    );
+    expect(lines[idx], "codes 10/11/14 route on the printed next").toMatch(/`next`.*step-9/);
+    const arm = nextArms(lines.slice(idx).join("\n"), "step-9").slice(0, 1).join("");
+    expect(arm, "codes 10/11/14 must route to Step 9").toContain("Step 9");
+    expect(arm, "codes 10/11/14 must not route to Failure Path").not.toContain("Failure Path");
+    expect(readShip()).not.toMatch(/counters route --name=MERGE_ATTEMPT/);
+  });
+
+  it("Step 10 routes via runs gate and prs merge next output with zero counters route MERGE_ATTEMPT blocks and fewer than 34 condition lines", () => {
+    const ship = readShip();
+    const revalidate = section(ship, /^## .*Step 9 —/, /^## /);
+    const merge = section(ship, /^## .*Step 10 —/, /^## /);
+    expect(ship).not.toMatch(/counters route --name=MERGE_ATTEMPT/);
+    expect(
+      merge.split("\n").filter((line) => /\*\*(?:If|Else)\*\*/.test(line)).length,
+    ).toBeLessThan(34);
+
+    const calls = (command: RegExp) => fences(merge).filter((block) => command.test(block));
+    const gates = calls(/"\{BKIT\}" runs gate\b/);
+    const merges = calls(/"\{BKIT\}" prs merge\b/);
+    expect(gates).toHaveLength(2);
+    expect(merges).toHaveLength(2);
+    for (const call of gates) expect(call).toContain('--record="{STATUS}"');
+    for (const call of merges) {
+      expect(call).toContain("--ship-retry");
+      expect(call).toContain('--file="{STATUS}"');
+    }
+
+    for (const [next, destination] of [
+      ["merge", "GATE_HEAD"],
+      ["step-3", "Step 3"],
+      ["step-9", "Step 9"],
+      ["regenerate", "branches regenerate"],
+      ["ask", "Merge Question"],
+      ["failure", "Failure Path"],
+    ] as const) {
+      expect(nextArms(merge, next).join("\n"), next).toContain(destination);
+    }
+    expect(merge).toMatch(/`limitNext`[^\n]*LIMIT_NEXT/);
+    for (const [name, held] of [
+      ["mergeRounds", "MERGE_ROUNDS"],
+      ["mergeMax", "MERGE_MAX"],
+      ["mergeAsk", "MERGE_ASK"],
+    ] as const) {
+      expect(merge).toMatch(new RegExp(`\`${name}\`.*${held}`));
+    }
+    // A count the engine could not read prints no `next`: that run must not go on to merge.
+    const unrouted = /(?:\bno\b|missing|without)[^\n]*`next`|`next`[^\n]*(?:missing|absent|empty)/i;
+    for (const block of [revalidate, merge]) {
+      const lines = block.split("\n").filter((line) => unrouted.test(line));
+      expect(lines.join("\n")).toContain("Failure Path");
+    }
   });
 });
 
@@ -1052,25 +1110,26 @@ describe("bkit-ship.md — red CI names /bkit-debug", () => {
   it("Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other", () => {
     const step10 = section(readShip(), /^## .*Step 10 — /, /^## /);
     const sub1 = section(step10, /^1\. Assert the gate/, /^2\. /);
-    const arms = routeArms(sub1);
-    const red = arms.filter((a) => /^ {3}- \*\*If\*\* exit 12\b/.test(a));
-    expect(
-      red.length,
-      "need a regenerable and a non-regenerable exit 12 arm",
-    ).toBeGreaterThanOrEqual(2);
-    for (const arm of red) {
-      expect(arm, "exit 12 arm holds no NEXT_STEP").toMatch(/NEXT_STEP/);
-      expect(arm).toMatch(HOLDS_DEBUG);
-      const redRoutes = redRouteBullets(arm);
-      for (const b of redRoutes) {
-        expect(b, `no NEXT_STEP held on: ${b.split("\n")[0]}`).toMatch(/NEXT_STEP/);
-      }
-    }
-    const regenerable = red.find((a) => /regenerable.*= true/.test(a))!;
+    // The engine prints `nextStep` on red-run routes only (runs.test.ts), so one hold covers them.
+    const hold = /^.*`nextStep`.*`NEXT_STEP`.*$/m;
+    expect(sub1, "sub-step 1 holds the printed nextStep").toMatch(hold);
+    const regenerable = nextArms(sub1, "regenerate").join("\n");
+    const red = [
+      regenerable,
+      nextArms(sub1, "failure").join("\n"),
+      nextArms(sub1, "ask").join("\n"),
+    ];
+    expect(red[1]).toContain("Failure Path");
+    expect(red[2]).toContain("Merge Question");
+    expect(regenerable).toMatch(HOLDS_DEBUG);
     expect(regenerable).toMatch(/unchanged[^\n]*NEXT_STEP|NEXT_STEP[^\n]*unchanged/);
-    expect(regenerable).toMatch(/exit 1[^\n]*NEXT_STEP[^\n]*Merge Question/);
-    for (const arm of arms.filter((a) => !red.includes(a))) {
-      expect(arm, "a non-red arm holds NEXT_STEP").not.toMatch(/NEXT_STEP/);
+    for (const b of redRouteBullets(regenerable)) {
+      expect(b, `no NEXT_STEP held on: ${b.split("\n")[0]}`).toMatch(/NEXT_STEP/);
+    }
+    for (const next of ["merge", "step-3", "step-9"]) {
+      const arm = nextArms(sub1, next).join("\n");
+      expect(arm, `no arm for next = ${next}`).not.toBe("");
+      expect(arm, "a non-red arm holds NEXT_STEP").not.toMatch(/NEXT_STEP|\/bkit-debug/);
     }
   });
 
diff --git a/.bkit/core/engine/checks/before/context-fetch.test.ts b/.bkit/core/engine/checks/before/context-fetch.test.ts
index e2f6a437c..cca8a29ef 100644
--- a/.bkit/core/engine/checks/before/context-fetch.test.ts
+++ b/.bkit/core/engine/checks/before/context-fetch.test.ts
@@ -9,6 +9,7 @@ import {
   blockBoundsOutput,
   detectContextFetchMissing,
   detectContextFetchProvisionMissing,
+  detectContextFetchProvisionRootOnly,
   detectContextFetchContextMissing,
   detectContextFetchSourceNotEnabled,
   detectContextFetchUnbounded,
@@ -456,6 +457,69 @@ describe("detectContextFetchProvisionMissing", () => {
   });
 });
 
+describe("detectContextFetchProvisionRootOnly", () => {
+  function writeConfig(content: string): void {
+    fs.mkdirSync(path.join(tmpDir, ".agents"), { recursive: true });
+    fs.writeFileSync(path.join(tmpDir, ".agents", "context.md"), content, "utf-8");
+  }
+
+  const MANAGED = "<!-- bkit:start -->\nmanaged\n<!-- bkit:end -->\n";
+  const provision = (name: string, body: string): string =>
+    `\n<!-- context-fetch:provision ${name} -->\n\`\`\`bash\n${body}\n\`\`\`\n<!-- context-fetch:end -->\n`;
+  const ROOT_INSTALL =
+    "UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \\\n" +
+    "  uv tool install --force 'graphifyy[sql]==0.9.127' && chmod -R a+rX /opt/uv-tools";
+
+  it("names each recipe that installs to system uv directories for every user", () => {
+    const text =
+      MANAGED +
+      provision("serena", `command -v serena || {\n${ROOT_INSTALL}\n}`) +
+      provision("vercel", "command -v vercel >/dev/null 2>&1 || pnpm add -g vercel") +
+      provision("graphify", `# Check id -u first.\n${ROOT_INSTALL}`);
+    writeConfig(text);
+    const f = detectContextFetchProvisionRootOnly(tmpDir);
+    expect(f?.id).toBe("context-fetch-provision-root-only");
+    expect(f?.severity).toBe("advisory");
+    expect(f?.detect).toContain("serena, graphify");
+    expect(f?.detect).not.toContain("vercel");
+    expect(f?.action).toContain('if [ "$(id -u)" -eq 0 ]');
+    expect(f?.action).toContain("bkit install");
+    // The consumer owns the recipe: the check reports it and leaves the file alone.
+    expect(fs.readFileSync(path.join(tmpDir, ".agents", "context.md"), "utf-8")).toBe(text);
+  });
+
+  it.each([
+    ["id -u", `if [ "$(id -u)" -eq 0 ]; then\n${ROOT_INSTALL}\nelse\nuv tool install x\nfi`],
+    ["EUID", `if [ "$EUID" -eq 0 ]; then\n${ROOT_INSTALL}\nfi`],
+    ["a user directory", 'UV_TOOL_DIR="$HOME/uv" uv tool install x'],
+    ["a comment", "# UV_TOOL_DIR=/opt/uv-tools needs root\nuv tool install x"],
+  ])("does NOT flag a recipe with %s", (_case, body) => {
+    writeConfig(MANAGED + provision("tool", body));
+    expect(detectContextFetchProvisionRootOnly(tmpDir)).toBeNull();
+  });
+
+  it("does NOT flag any shipped template's provision block", () => {
+    const dir = path.join(getTemplatesRoot(), "context");
+    for (const file of fs.readdirSync(dir)) {
+      writeConfig(MANAGED + fs.readFileSync(path.join(dir, file), "utf-8"));
+      expect(detectContextFetchProvisionRootOnly(tmpDir), file).toBeNull();
+    }
+  });
+
+  it("is dismissed by the context-fetch:none opt-out marker", () => {
+    writeConfig(
+      `${MANAGED}\n<!-- context-fetch:none intentional -->\n${provision("graphify", ROOT_INSTALL)}`,
+    );
+    expect(detectContextFetchProvisionRootOnly(tmpDir)).toBeNull();
+  });
+
+  it("returns null without the file or without a managed block", () => {
+    expect(detectContextFetchProvisionRootOnly(tmpDir)).toBeNull();
+    writeConfig(`# Config\n${provision("graphify", ROOT_INSTALL)}`);
+    expect(detectContextFetchProvisionRootOnly(tmpDir)).toBeNull();
+  });
+});
+
 describe("blockBoundsOutput", () => {
   it.each([
     ["a gh --limit", ["gh run list --branch main --limit 1 --json databaseId"]],
diff --git a/.bkit/core/engine/checks/before/context-fetch.ts b/.bkit/core/engine/checks/before/context-fetch.ts
index 02a920adf..dc712a6c2 100644
--- a/.bkit/core/engine/checks/before/context-fetch.ts
+++ b/.bkit/core/engine/checks/before/context-fetch.ts
@@ -555,6 +555,44 @@ export function detectContextFetchProvisionMissing(cwd: string): PreflightFindin
   };
 }
 
+/** A uv tool directory set to a system path, which only root can write. */
+const SYSTEM_UV_DIR_RE = /\bUV_TOOL_(?:BIN_)?DIR=["']?\/(?:opt|usr)\b/;
+/** The recipe looks at which user runs it. */
+const CHECKS_USER_RE = /\bid -u\b|\bEUID\b/;
+
+/**
+ * Advisory: a `context-fetch:provision` recipe below `<!-- bkit:end -->` points uv at system
+ * directories without checking the user. The Claude cloud setup script runs as root, but the
+ * Codex one runs as the session user, where the install stops with `Permission denied` and the
+ * tool is missing for the whole session. The consumer owns the recipe, so the check names it
+ * and nothing rewrites it. Dismissable via `<!-- context-fetch:none intentional -->`.
+ */
+export function detectContextFetchProvisionRootOnly(cwd: string): PreflightFinding | null {
+  const filePath = path.join(cwd, ".agents", "context.md");
+  if (!fs.existsSync(filePath)) return null;
+  const content = fs.readFileSync(filePath, "utf-8");
+  const endIdx = content.search(/^<!-- bkit:end -->$/m);
+  if (endIdx === -1) return null;
+  const consumer = content.slice(endIdx);
+  if (contextFetchDismissesAll(consumer)) return null;
+
+  const names = parseContextFetchBlocks(consumer)
+    .filter((b) => {
+      if (b.kind !== "provision") return false;
+      const code = stripShellComments(b.body.join("\n"));
+      return SYSTEM_UV_DIR_RE.test(code) && !CHECKS_USER_RE.test(code);
+    })
+    .map((b) => b.name);
+  if (names.length === 0) return null;
+
+  return {
+    id: "context-fetch-provision-root-only",
+    severity: "advisory",
+    detect: `\`.agents/context.md\` has \`context-fetch:provision\` recipes that install with uv into system directories for every user: ${names.join(", ")}. Only root can write there. Codex cloud runs the setup script as a non-root user, so the install fails with \`Permission denied\` and the tool is missing in the session.`,
+    action: `In each named recipe, keep the system directories for root only: \`if [ "$(id -u)" -eq 0 ]; then UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin uv tool install <spec> && chmod -R a+rX /opt/uv-tools; else uv tool install <spec>; fi\`. Keep your own version pin and any other change you made; bkit does not rewrite these recipes. \`.bkit/templates/context/bkit-graphify.md\` and \`bkit-serena.md\` hold complete examples. Then run \`bkit install\` and paste the new setup script from \`bkit-cloud.md\` into each Claude, Codex or Antigravity cloud environment. Cursor runs the recipes itself and needs no paste.`,
+  };
+}
+
 /**
  * Advisory: the consumer section enables a `context-fetch` block whose bash body bounds no
  * output — no row / line cap, page cap or window filter. `/bkit-debug` runs every enabled
diff --git a/.bkit/core/engine/checks/before/index.ts b/.bkit/core/engine/checks/before/index.ts
index 667ced50e..127276554 100644
--- a/.bkit/core/engine/checks/before/index.ts
+++ b/.bkit/core/engine/checks/before/index.ts
@@ -47,6 +47,7 @@ import {
   detectContextFetchContextMissing,
   detectContextFetchMissing,
   detectContextFetchProvisionMissing,
+  detectContextFetchProvisionRootOnly,
   detectContextFetchSourceNotEnabled,
   detectContextFetchUnbounded,
 } from "./context-fetch.js";
@@ -185,6 +186,9 @@ export function runPreflight(
   const contextFetchProvision = detectContextFetchProvisionMissing(cwd);
   if (contextFetchProvision) advisories.push(contextFetchProvision);
 
+  const contextFetchRootOnly = detectContextFetchProvisionRootOnly(cwd);
+  if (contextFetchRootOnly) advisories.push(contextFetchRootOnly);
+
   const contextFetchUnbounded = detectContextFetchUnbounded(cwd);
   if (contextFetchUnbounded) advisories.push(contextFetchUnbounded);
 
diff --git a/.bkit/core/engine/checks/before/repo.ts b/.bkit/core/engine/checks/before/repo.ts
index f2ee4642a..7f47c642b 100644
--- a/.bkit/core/engine/checks/before/repo.ts
+++ b/.bkit/core/engine/checks/before/repo.ts
@@ -314,7 +314,7 @@ export function detectInvalidEscalateSettings(cwd: string): PreflightFinding | n
 const PLAN_FILE = /^(.+)-plan\.md$/;
 
 /** The FID's `docs/plans/{month}/logs/{FID}/status.jsonl` holds a ship `workflow-done` row. */
-function fidShipped(monthDir: string, fid: string): boolean {
+export function fidShipped(monthDir: string, fid: string): boolean {
   const file = path.join(monthDir, "logs", fid, "status.jsonl");
   if (!fs.existsSync(file)) return false;
   return fs
diff --git a/.bkit/core/engine/cli.test.ts b/.bkit/core/engine/cli.test.ts
index 5108c7b95..dc0b3f5b3 100644
--- a/.bkit/core/engine/cli.test.ts
+++ b/.bkit/core/engine/cli.test.ts
@@ -477,8 +477,8 @@ describe("parseArgs — --opencode flag", () => {
 // ---------------------------------------------------------------------------
 
 describe("parseArgs — --opencode provider strict allowlist", () => {
-  // The full allowlist — openrouter + ollama (npm driver) and both opencode gateways.
-  const accepted = ["openrouter", "ollama"] as const;
+  // openrouter + ollama (npm driver) and the direct model vendors; both opencode gateways follow.
+  const accepted = ["openrouter", "ollama", "anthropic", "openai", "google"] as const;
   for (const value of accepted) {
     it(`--opencode=${value} is accepted`, () => {
       expect(parseArgs(["install", `--opencode=${value}`]).opencodeProvider).toBe(value);
@@ -495,9 +495,7 @@ describe("parseArgs — --opencode provider strict allowlist", () => {
   });
 
   const rejected: Array<[string, string]> = [
-    ["gemini", "still descoped — not added in #245"],
-    ["openai", "well-formed but unsupported (Codex CLI lane, #247)"],
-    ["anthropic", "well-formed but unsupported"],
+    ["gemini", "near-miss (the key is google)"],
     ["my-provider", "arbitrary user slug — no generic fallback"],
     ["ollama-cloud", "near-miss (cloud key is the bare `ollama`)"],
     ["MY_PROVIDER", "uppercase"],
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 509c7754a..f9c23438f 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -8,7 +8,13 @@ import { afterEach, describe, expect, it, vi } from "vitest";
 import { runCommand } from "../lib";
 import { COMMANDS } from "../registry";
 import type { Step } from "../../ledgers/status";
-import { continuedByOwner, formatEscalateOwnerQuestion, loopProgress, loopTrend } from "./counters";
+import {
+  continuedByOwner,
+  formatEscalateOwnerQuestion,
+  loopProgress,
+  loopTrend,
+  routeShipMergeAttempt,
+} from "./counters";
 import { ASK_POINTS } from "../../shared/settings";
 import { sourceChangedSinceVerify } from "./open-decision";
 
@@ -4309,3 +4315,119 @@ describe("bkit counters escalate and escalate grant", () => {
     expect(rPause.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
   });
 });
+
+describe("routeShipMergeAttempt", () => {
+  afterEach(() => vi.unstubAllEnvs());
+
+  const start = (extra: Record<string, unknown> = {}) => ({
+    ...started("ship", "2026-10-02T00:00:00Z"),
+    ...extra,
+  });
+  const merged = (at: string) => done("ship", "ship-merge-pr", at);
+  const refused = (at: string) => ({ type: "ship-gate-refusal", workflow: "ship", at });
+  const granted = (at: string) => ({
+    type: "allowance-granted",
+    workflow: "ship",
+    at,
+    point: "ship.merge",
+  });
+  /** The `counters route` call the helper replaces, over the same log. */
+  const routed = (file: string, cwd: string) =>
+    run(
+      [
+        "counters",
+        "route",
+        "--name=MERGE_ATTEMPT",
+        "--of=ship-merge-pr:count",
+        "--rows=ship-gate-refusal:count",
+        `--file=${file}`,
+        "--workflow=ship",
+        "--point=ship.merge",
+      ],
+      cwd,
+    );
+
+  it("routeShipMergeAttempt matches ship.merge frozen limits, grants, extraAttempts, and headless ask suppression", async () => {
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+    const cwd = pkgDir({ workflows: { ship: { merge: { ask: true, maxAttempts: 5 } } } });
+    const frozen = { limits: { "ship.merge": { ask: true, max: 2 } } };
+    // Rows of an earlier run are not this run's arrivals.
+    const earlier = [
+      started("ship", "2026-10-01T00:00:00Z"),
+      merged("2026-10-01T00:10:00Z"),
+      refused("2026-10-01T00:20:00Z"),
+      granted("2026-10-01T00:30:00Z"),
+    ];
+    const rows = [
+      ...earlier,
+      start(frozen),
+      merged("2026-10-02T00:10:00Z"),
+      refused("2026-10-02T00:20:00Z"),
+    ];
+    const within = log(rows);
+    expect(routeShipMergeAttempt({ cwd, file: within })).toEqual({
+      value: 2,
+      max: 2,
+      ask: true,
+      exceeded: false,
+    });
+    expect((await routed(within, cwd)).json).toMatchObject({
+      value: 2,
+      max: 2,
+      ask: true,
+      exceeded: false,
+    });
+    expect(routeShipMergeAttempt({ cwd, file: within, extraAttempts: 1 })).toEqual({
+      value: 3,
+      max: 2,
+      ask: true,
+      exceeded: true,
+    });
+
+    const used = log([...rows, refused("2026-10-02T00:30:00Z")]);
+    expect(routeShipMergeAttempt({ cwd, file: used })).toEqual({
+      value: 3,
+      max: 2,
+      ask: true,
+      exceeded: true,
+    });
+    expect((await routed(used, cwd)).json).toMatchObject({ value: 3, max: 2, exceeded: true });
+
+    const allowed = log([
+      ...rows,
+      refused("2026-10-02T00:30:00Z"),
+      granted("2026-10-02T00:40:00Z"),
+    ]);
+    expect(routeShipMergeAttempt({ cwd, file: allowed })).toEqual({
+      value: 3,
+      max: 4,
+      ask: true,
+      exceeded: false,
+    });
+    expect((await routed(allowed, cwd)).json).toMatchObject({ value: 3, max: 4, exceeded: false });
+
+    // No frozen limit: package.json is read live.
+    const live = log([start(), merged("2026-10-02T00:10:00Z")]);
+    expect(routeShipMergeAttempt({ cwd, file: live })).toEqual({
+      value: 1,
+      max: 5,
+      ask: true,
+      exceeded: false,
+    });
+    const off = log([start({ limits: { "ship.merge": { ask: false, max: 2 } } })]);
+    expect(routeShipMergeAttempt({ cwd, file: off, extraAttempts: 1 })).toEqual({
+      value: 1,
+      max: 2,
+      ask: false,
+      exceeded: false,
+    });
+
+    vi.stubEnv("BKIT_RUNTIME", "GITHUB_ACTION");
+    expect(routeShipMergeAttempt({ cwd, file: used })).toEqual({
+      value: 3,
+      max: 2,
+      ask: false,
+      exceeded: true,
+    });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index b6059d469..d387f1dbd 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -1160,6 +1160,66 @@ export function limitOf(o: {
   };
 }
 
+/**
+ * The active ship run's merge arrivals (`ship-merge-pr` DONE rows plus `ship-gate-refusal`
+ * rows, plus `extraAttempts` for arrivals not yet recorded) against its `ship.merge` limit.
+ */
+export function routeShipMergeAttempt(o: { cwd: string; file: string; extraAttempts?: number }): {
+  value: number;
+  max: number;
+  ask: boolean;
+  exceeded: boolean;
+} {
+  const file = path.resolve(o.cwd, o.file);
+  const value =
+    activeDoneSteps(readRuns(file), "ship", { step: "ship-merge-pr" }).length +
+    typedRowCount(file, "ship", "ship-gate-refusal") +
+    (o.extraAttempts ?? 0);
+  const limit = limitOf({
+    cwd: o.cwd,
+    point: "ship.merge",
+    run: { file, workflow: "ship" },
+    group: undefined,
+    allRuns: false,
+  });
+  return { value, max: limit.max, ask: limit.ask, exceeded: value > limit.max };
+}
+
+function readShipMergeAttempt(o: Parameters<typeof routeShipMergeAttempt>[0]) {
+  try {
+    return { ok: true as const, attempt: routeShipMergeAttempt(o) };
+  } catch (error) {
+    return { ok: false as const, error };
+  }
+}
+
+/**
+ * The printed route of a merge arrival the `ship.merge` limit bounds: `within` while the
+ * limit holds, else `ask` with `limitNext`. No fields when the count cannot be read.
+ */
+export function shipMergeRoute(o: {
+  cwd: string;
+  file: string;
+  within: "step-3" | "step-9" | "regenerate";
+  limitNext: "step-3" | "step-9" | "sub-step-1";
+  extraAttempts?: number;
+  log: (m: string) => void;
+}): Record<string, unknown> {
+  const read = readShipMergeAttempt(o);
+  if (!read.ok) {
+    o.log(`cannot count merge attempts in ${o.file}: ${String(read.error)}`);
+    return {};
+  }
+  const { value, max, ask, exceeded } = read.attempt;
+  return {
+    next: exceeded ? "ask" : o.within,
+    limitNext: exceeded ? o.limitNext : null,
+    mergeRounds: value,
+    mergeMax: max,
+    mergeAsk: ask,
+  };
+}
+
 /** The ask-only plan point's ask and where it came from: the run's frozen setting, else package.json. */
 function planAskOf(ctx: RunContext): { ask: boolean; limitsFrom: "run" | "package.json" } {
   const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
diff --git a/.bkit/core/engine/commands/workflow/plans.integration.test.ts b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
new file mode 100644
index 000000000..116eecbf4
--- /dev/null
+++ b/.bkit/core/engine/commands/workflow/plans.integration.test.ts
@@ -0,0 +1,1281 @@
+// `bkit plans prune` through the source CLI, against real temporary Git checkouts.
+// The command deletes files, so every checkout here is a throwaway one under the temp folder.
+
+import { spawn, spawnSync } from "node:child_process";
+import { randomBytes } from "node:crypto";
+import * as fs from "node:fs";
+import * as os from "node:os";
+import * as path from "node:path";
+import { pathToFileURL } from "node:url";
+
+import { afterEach, describe, expect, it } from "vitest";
+
+import { localLimit } from "../../../../../vitest.timeout-budget";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
+
+const CLI = path.resolve(".bkit/core/engine/cli.ts");
+const MONTH = "202612";
+const PLANS = `docs/plans/${MONTH}`;
+
+/** Run files a prune deletes, relative to a feature's log folder. */
+const RUN_FILES = [
+  "build-plan-tests-1-log.md",
+  "build-diff.patch",
+  "build-brief-1-1.md",
+  "build-run-1/test.log",
+];
+/** Files a prune keeps, relative to a feature's log folder. */
+const KEPT_FILES = [
+  "status.jsonl",
+  "build-decision-1-1.md",
+  "build-run-1/build-decision-1-1.md",
+  "build-install-skills.md",
+];
+
+// Answers the one question a prune asks GitHub (is this issue closed?) and records every call.
+const FAKE_GH = `#!/usr/bin/env node
+const fs = require("node:fs");
+const args = process.argv.slice(2);
+fs.appendFileSync(process.env.FAKE_GH_LOG, JSON.stringify(args) + "\\n");
+if (args[0] === "auth") process.exit(0);
+if (args[0] === "repo") { console.log("o/r"); process.exit(0); }
+const line = args.join(" ");
+const n = /issues\\/(\\d+)/.exec(line)?.[1]
+  ?? /(?:^| )(?:number|n|issue)=(\\d+)/.exec(line)?.[1]
+  ?? (args[0] === "issue" && args[1] === "view" ? /(\\d+)$/.exec(args[2])?.[1] : undefined);
+if (!n) { console.error("unexpected gh call: " + line); process.exit(1); }
+// A test acts in the middle of a run by naming a shell script here: it runs at each issue read.
+if (process.env.FAKE_GH_ON_READ)
+  require("node:child_process").execFileSync("sh", [process.env.FAKE_GH_ON_READ, n], { stdio: "ignore" });
+const listed = (key) => (process.env[key] ?? "").split(",").includes(n);
+if (listed("FAKE_GH_BROKEN")) { console.error("HTTP 502: Bad Gateway"); process.exit(1); }
+const state = listed("FAKE_GH_CLOSED") ? "closed" : "open";
+const jqAt = args.findIndex((a) => a === "--jq" || a === "-q");
+const shown = args[0] === "issue" || args[1] === "graphql" ? state.toUpperCase() : state;
+if (jqAt >= 0 && args[jqAt + 1].endsWith(".state")) console.log(shown);
+else if (args[1] === "graphql") console.log(JSON.stringify({ data: { repository: { issue: { state: shown } } } }));
+else console.log(JSON.stringify({ number: Number(n), state: shown, labels: [] }));
+`;
+
+const roots: string[] = [];
+afterEach(() => {
+  for (const root of roots.splice(0)) fs.rmSync(root, { recursive: true, force: true });
+});
+
+function write(root: string, rel: string, body: string): void {
+  const file = path.join(root, rel);
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, body);
+}
+
+const exists = (root: string, rel: string) => fs.existsSync(path.join(root, rel));
+const logRel = (fid: string, file: string) => `${PLANS}/logs/${fid}/${file}`;
+
+function git(cwd: string, ...args: string[]): string {
+  const result = spawnSync("git", args, { cwd, encoding: "utf8" });
+  expect(result.status, result.stderr).toBe(0);
+  return result.stdout.trim();
+}
+
+function consumer() {
+  const base = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-prune-")));
+  roots.push(base);
+  const root = path.join(base, "repo");
+  fs.mkdirSync(root);
+  git(root, "init", "-q", "-b", "dev");
+  git(root, "config", "user.name", "t");
+  git(root, "config", "user.email", "t@example.com");
+  git(root, "config", "commit.gpgsign", "false");
+  git(root, "remote", "add", "origin", "https://github.com/o/r.git");
+  write(root, "package.json", JSON.stringify({ bkit: { tracker: { default: "github" } } }));
+  write(root, ".gitignore", ".lock\n");
+  write(base, "bin/gh", FAKE_GH);
+  fs.chmodSync(path.join(base, "bin/gh"), 0o755);
+  return { base, root, ghLog: path.join(base, "gh.log") };
+}
+
+type Consumer = ReturnType<typeof consumer>;
+
+function commitAll(root: string): void {
+  git(root, "add", "-A");
+  git(root, "commit", "-q", "-m", "fixture");
+}
+
+/** A feature's plan, design, run files and kept files. */
+function feature(root: string, fid: string): void {
+  write(root, `${PLANS}/${fid}-plan.md`, `# ${fid} plan\n`);
+  write(root, `${PLANS}/${fid}-design.md`, `# ${fid} design\n`);
+  for (const file of [...RUN_FILES, ...KEPT_FILES]) write(root, logRel(fid, file), `${file}\n`);
+}
+
+/** The environment of a CLI run: the fake tools of `c` come first on `PATH`. */
+const cliEnv = (c: Consumer, env: Record<string, string>) => ({
+  ...process.env,
+  PATH: `${path.join(c.base, "bin")}${path.delimiter}${process.env.PATH ?? ""}`,
+  FAKE_GH_LOG: c.ghLog,
+  ...env,
+});
+
+/** Runs the CLI; `wrapper` is a command that starts it, such as a capability drop. */
+function cli(
+  c: Consumer,
+  args: string[],
+  env: Record<string, string> = {},
+  wrapper: string[] = [],
+) {
+  const [command, ...rest] = [...wrapper, requireTsx(), CLI, ...args, "--json"];
+  const result = spawnSync(command!, rest, {
+    cwd: c.root,
+    encoding: "utf8",
+    env: cliEnv(c, env),
+  });
+  return {
+    code: result.status,
+    stdout: result.stdout,
+    stderr: result.stderr,
+    text: `${result.stdout}${result.stderr}`,
+  };
+}
+
+/** The run files of `fid` still on disk. */
+const runFilesLeft = (root: string, fid: string) =>
+  RUN_FILES.filter((file) => exists(root, logRel(fid, file)));
+
+function expectKept(root: string, fid: string): void {
+  for (const file of KEPT_FILES) expect(exists(root, logRel(fid, file)), file).toBe(true);
+  expect(exists(root, `${PLANS}/${fid}-plan.md`)).toBe(true);
+  expect(exists(root, `${PLANS}/${fid}-design.md`)).toBe(true);
+}
+
+/** Every value of the JSON report that names `fid`: the objects, keys and strings about it. */
+function reportAbout(stdout: string, fid: string): unknown[] {
+  const found: unknown[] = [];
+  const walk = (value: unknown): void => {
+    if (typeof value === "string") {
+      if (value.includes(fid)) found.push(value);
+      return;
+    }
+    if (value === null || typeof value !== "object") return;
+    for (const [key, child] of Object.entries(value)) {
+      if (key === fid) found.push(child);
+      if (child === fid) found.push(value);
+      walk(child);
+    }
+  };
+  walk(JSON.parse(stdout));
+  return found;
+}
+
+/** Every number in `value`, list lengths included: a file count may be either. */
+function numbersIn(value: unknown): number[] {
+  if (typeof value === "number") return [value];
+  if (value === null || typeof value !== "object") return [];
+  const own = Array.isArray(value) ? [value.length] : [];
+  return [...own, ...Object.values(value).flatMap(numbersIn)];
+}
+
+describe("bkit plans prune --fid", () => {
+  it("prune --fid deletes the run files of one feature in one commit", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    feature(c.root, "12-other");
+    commitAll(c.root);
+    write(c.root, "src/staged.txt", "staged by someone else\n");
+    git(c.root, "add", "src/staged.txt");
+    const before = git(c.root, "rev-parse", "HEAD");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expectKept(c.root, "11-done");
+    expect(runFilesLeft(c.root, "12-other")).toEqual(RUN_FILES);
+    expect(git(c.root, "rev-list", "--count", `${before}..HEAD`)).toBe("1");
+    expect(git(c.root, "show", "--name-status", "--format=", "HEAD").split("\n").sort()).toEqual(
+      RUN_FILES.map((file) => `D\t${logRel("11-done", file)}`).sort(),
+    );
+    expect(git(c.root, "log", "-1", "--format=%s")).toMatch(/^docs\(plans\): /);
+    expect(git(c.root, "log", "-1", "--format=%B")).toContain("[skip ci]");
+    expect(git(c.root, "status", "--porcelain")).toBe("A  src/staged.txt");
+
+    const again = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(again.code, again.text).toBe(0);
+    expect(git(c.root, "rev-list", "--count", `${before}..HEAD`)).toBe("1");
+  });
+
+  it("prune --dry-run lists files and sizes and changes nothing", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    const sizes = [1111, 2222, 3333, 5555];
+    for (const [i, file] of RUN_FILES.entries())
+      write(c.root, logRel("11-done", file), "x".repeat(Number(sizes[i])));
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done", "--dry-run"]);
+
+    expect(result.code, result.text).toBe(0);
+    const numbers = numbersIn(reportAbout(result.stdout, "11-done"));
+    expect(numbers, result.stdout).toContain(RUN_FILES.length);
+    expect(numbers, result.stdout).toContain(12221);
+    expect(runFilesLeft(c.root, "11-done")).toEqual(RUN_FILES);
+    expectKept(c.root, "11-done");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expect(git(c.root, "status", "--porcelain")).toBe("");
+  });
+
+  it("prune never deletes an untracked or changed file", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    write(c.root, logRel("11-done", "edited.log"), "committed\n");
+    write(c.root, logRel("11-done", "staged-edit.log"), "committed\n");
+    commitAll(c.root);
+    write(c.root, logRel("11-done", "edited.log"), "edited\n");
+    write(c.root, logRel("11-done", "staged-edit.log"), "staged edit\n");
+    write(c.root, logRel("11-done", "staged-new.log"), "staged new\n");
+    git(c.root, "add", logRel("11-done", "staged-edit.log"), logRel("11-done", "staged-new.log"));
+    write(c.root, logRel("11-done", "untracked.log"), "untracked\n");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    const read = (file: string) =>
+      fs.readFileSync(path.join(c.root, logRel("11-done", file)), "utf8");
+    expect(read("edited.log")).toBe("edited\n");
+    expect(read("staged-edit.log")).toBe("staged edit\n");
+    expect(read("staged-new.log")).toBe("staged new\n");
+    expect(read("untracked.log")).toBe("untracked\n");
+  });
+
+  it("prune never follows a symbolic link out of the log folder", () => {
+    const c = consumer();
+    const outside = path.join(c.base, "outside");
+    write(outside, "inner.log", "same bytes\n");
+    write(c.root, "src/keep.txt", "source\n");
+    write(c.root, "docs/notes/note.log", "note\n");
+    feature(c.root, "11-done");
+    write(c.root, logRel("11-done", "sub/inner.log"), "same bytes\n");
+    const folder = path.join(c.root, PLANS, "logs", "11-done");
+    fs.symlinkSync("../../../../../src", path.join(folder, "linked-dir"));
+    fs.symlinkSync("../../../../../src/keep.txt", path.join(folder, "linked-file.log"));
+    fs.symlinkSync(outside, path.join(folder, "outside-dir"));
+    // A log folder that is itself a link to a committed folder elsewhere.
+    fs.symlinkSync("../../../notes", path.join(c.root, PLANS, "logs", "12-linked"));
+    commitAll(c.root);
+    // A committed subfolder swapped for a link out of the repository.
+    fs.rmSync(path.join(folder, "sub"), { recursive: true });
+    fs.symlinkSync(outside, path.join(folder, "sub"));
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+    cli(c, ["plans", "prune", "--fid=12-linked"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expect(exists(outside, "inner.log")).toBe(true);
+    expect(exists(c.root, "src/keep.txt")).toBe(true);
+    expect(exists(c.root, "docs/notes/note.log")).toBe(true);
+  });
+
+  it("prune skips a feature with an open worktree or a held lock", () => {
+    const c = consumer();
+    feature(c.root, "11-alpha");
+    feature(c.root, "12-beta");
+    feature(c.root, "13-gamma");
+    commitAll(c.root);
+    write(
+      c.root,
+      logRel("11-alpha", ".lock"),
+      `${new Date().toISOString()} build 11-alpha deadbeef\n`,
+    );
+    git(c.root, "worktree", "add", "-q", "-b", "feat/12-beta", path.join(c.base, "wt"));
+
+    const locked = cli(c, ["plans", "prune", "--fid=11-alpha"]);
+    const open = cli(c, ["plans", "prune", "--fid=12-beta"]);
+    const free = cli(c, ["plans", "prune", "--fid=13-gamma"]);
+
+    expect(free.code, free.text).toBe(0);
+    expect(runFilesLeft(c.root, "13-gamma")).toEqual([]);
+    expect(runFilesLeft(c.root, "11-alpha")).toEqual(RUN_FILES);
+    expect(runFilesLeft(c.root, "12-beta")).toEqual(RUN_FILES);
+    expect(JSON.stringify(reportAbout(locked.stdout, "11-alpha")), locked.text).toMatch(/lock/i);
+    expect(JSON.stringify(reportAbout(open.stdout, "12-beta")), open.text).toMatch(/worktree/i);
+  });
+
+  it("fids find, skills recommend and plans unreviewed answer the same after a prune", () => {
+    const c = consumer();
+    const fid = "11-done";
+    const decision = logRel(fid, "build-decision-1-1.md");
+    feature(c.root, fid);
+    write(
+      c.root,
+      decision,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "",
+        "**Q1 — Plan review:** Review the plan summary before proceeding?",
+        "A) Accept — I have reviewed the plan",
+        "B) Stop — pause and adjust the plan",
+        "Recommended: A) Accept — step 2: owner decisions allow build to proceed",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+    write(
+      c.root,
+      logRel(fid, "status.jsonl"),
+      [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-15T00:00:00Z",
+          decisionLayout: "rows",
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: "2026-12-15T00:01:00Z",
+          file: decision,
+          provenance: 1,
+        },
+      ]
+        .map((row) => `${JSON.stringify(row)}\n`)
+        .join(""),
+    );
+    write(
+      c.root,
+      logRel(fid, "build-install-skills.md"),
+      "## Newly Installed\n- `.agents/skills/extra/` — `owner/repo@extra`\n",
+    );
+    write(c.root, ".agents/skills.md", "# Skills\n");
+    write(c.root, ".agents/skills/extra/SKILL.md", "# extra\n");
+    commitAll(c.root);
+    const answers = () =>
+      [
+        ["fids", "find", "--issue=11"],
+        ["skills", "recommend", "--fid=12-next", `--month=${MONTH}`],
+        ["plans", "unreviewed"],
+      ].map((args) => {
+        const result = cli(c, args);
+        expect(result.code, result.text).toBe(0);
+        return JSON.parse(result.stdout) as unknown;
+      });
+    const before = answers();
+    expect(before).toMatchObject([
+      { fid },
+      { recommendations: [{ skill: "extra", priorBuilds: [fid] }] },
+      { count: 1 },
+    ]);
+
+    const pruned = cli(c, ["plans", "prune", `--fid=${fid}`]);
+
+    expect(pruned.code, pruned.text).toBe(0);
+    expect(runFilesLeft(c.root, fid)).toEqual([]);
+    expect(answers()).toEqual(before);
+  });
+});
+
+describe("bkit plans prune --all", () => {
+  const row = (workflow: string) =>
+    `${JSON.stringify({ type: "workflow-done", workflow, at: "2026-12-15T00:00:00Z" })}\n`;
+
+  it("prune --all prunes closed issues only, and an issue-less feature only after a finished ship run", () => {
+    const c = consumer();
+    for (const fid of ["11-closed", "12-open", "14-named", "tidy-notes", "draft-notes"])
+      feature(c.root, fid);
+    write(c.root, logRel("tidy-notes", "status.jsonl"), row("ship"));
+    write(c.root, logRel("draft-notes", "status.jsonl"), row("build"));
+    for (const file of KEPT_FILES) write(c.root, logRel("13-bare", file), `${file}\n`);
+    commitAll(c.root);
+
+    const result = cli(c, ["plans", "prune", "--all", "--fid=14-named"], {
+      FAKE_GH_CLOSED: "11,13",
+    });
+
+    expect(result.code, result.text).toBe(0);
+    for (const fid of ["11-closed", "14-named", "tidy-notes"]) {
+      expect(runFilesLeft(c.root, fid), fid).toEqual([]);
+      expectKept(c.root, fid);
+    }
+    for (const fid of ["12-open", "draft-notes"]) {
+      expect(runFilesLeft(c.root, fid), fid).toEqual(RUN_FILES);
+      expect(reportAbout(result.stdout, fid), result.stdout).not.toEqual([]);
+    }
+    expect(git(c.root, "status", "--porcelain")).toBe("");
+    const calls = fs.readFileSync(c.ghLog, "utf8");
+    expect(calls).toMatch(/issues\/11\b|"11"|=11\b/);
+    expect(calls).not.toMatch(/issues\/13\b|"13"|=13\b/);
+  });
+
+  it("prune --all skips what it could not check and exits 80", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "15-unreadable");
+    commitAll(c.root);
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,15",
+      FAKE_GH_BROKEN: "15",
+    });
+
+    expect(result.code, result.text).toBe(80);
+    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
+    expect(runFilesLeft(c.root, "15-unreadable")).toEqual(RUN_FILES);
+    expect(reportAbout(result.stdout, "15-unreadable"), result.text).not.toEqual([]);
+  });
+});
+
+/** The `git status` lines of files that are deleted and not committed, staged or not. */
+function uncommittedDeletions(root: string): string[] {
+  const result = spawnSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" });
+  expect(result.status, result.stderr).toBe(0);
+  return result.stdout.split("\n").filter((line) => /^( D|D )/.test(line));
+}
+
+/** The folders that prunes hold, or left behind, in the checkout's Git folder. */
+const pruneFolders = (root: string) =>
+  fs.readdirSync(path.join(root, ".git")).filter((name) => name.startsWith("bkit-prune-"));
+
+/**
+ * The environment that makes the CLI run `body` before each `fs.renameSync(from, to)`.
+ * `held` matches a path inside a prune's folder in the Git folder.
+ */
+function onRename(c: Consumer, body: string): Record<string, string> {
+  const file = path.join(c.base, "on-rename.mjs");
+  fs.writeFileSync(
+    file,
+    [
+      'import fs from "node:fs";',
+      'import { syncBuiltinESMExports } from "node:module";',
+      "const rename = fs.renameSync;",
+      "const held = /[/][.]git[/]bkit-prune-/;",
+      "fs.renameSync = (from, to) => {",
+      body,
+      "  return rename(from, to);",
+      "};",
+      "syncBuiltinESMExports();",
+    ].join("\n"),
+  );
+  return { NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ""} --import=${pathToFileURL(file).href}` };
+}
+
+/** Writes `taken` just before the CLI first moves another file back out of its prune folder. */
+function fillOnMoveBack(c: Consumer, taken: string): Record<string, string> {
+  const file = JSON.stringify(path.join(c.root, taken));
+  return onRename(
+    c,
+    [
+      `  if (held.test(String(from)) && String(to) !== ${file} && !globalThis.filled) {`,
+      "    globalThis.filled = true;",
+      `    fs.writeFileSync(${file}, "written by another run\\n");`,
+      "  }",
+    ].join("\n"),
+  );
+}
+
+/**
+ * `body` is shell that moves the log folder of `fid` aside and puts a file where it was, so no
+ * file can go back there; `undo` puts the folder back.
+ */
+function blockLogFolder(c: Consumer, fid: string) {
+  const folder = path.join(c.root, PLANS, "logs", fid);
+  const aside = path.join(c.base, "aside");
+  return {
+    body: `mv '${folder}' '${aside}'; : > '${folder}'`,
+    undo: () => {
+      fs.rmSync(folder);
+      fs.renameSync(aside, folder);
+    },
+  };
+}
+
+/** Every run file of `fid` is on disk with the content it was committed with. */
+function expectRunFiles(root: string, fid: string): void {
+  expect(runFilesLeft(root, fid), fid).toEqual(RUN_FILES);
+  for (const file of RUN_FILES)
+    expect(fs.readFileSync(path.join(root, logRel(fid, file)), "utf8")).toBe(`${file}\n`);
+}
+
+/** Writes an executable shell script. */
+function script(file: string, body: string): string {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, `#!/bin/sh\n${body}\n`);
+  fs.chmodSync(file, 0o755);
+  return file;
+}
+
+const hook = (root: string, name: string, body: string) =>
+  script(path.join(root, ".git/hooks", name), body);
+
+/**
+ * Puts a `git` first on the CLI's `PATH` that runs `body` for the subcommands in `pattern`
+ * (a shell `case` pattern) and hands every other call to the real Git.
+ */
+function fakeGit(c: Consumer, pattern: string, body: string): void {
+  const found = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf8" });
+  expect(found.status, found.stderr).toBe(0);
+  script(
+    path.join(c.base, "bin/git"),
+    [
+      "sub=",
+      "skip=",
+      'for a in "$@"; do',
+      '  if [ -n "$skip" ]; then skip=; continue; fi',
+      '  case "$a" in -C|-c) skip=1 ;; -*) ;; *) sub=$a; break ;; esac',
+      "done",
+      'case "$sub" in',
+      `  ${pattern}) ${body} ;;`,
+      "esac",
+      `exec '${found.stdout.trim()}' "$@"`,
+    ].join("\n"),
+  );
+}
+
+/**
+ * The wrapper the CLI needs so the read-only mode of `dir` holds for it. Root ignores the mode
+ * while it holds these two capabilities, so the CLI then starts without them.
+ */
+function enforcingModes(dir: string): string[] {
+  if (spawnSync("sh", ["-c", 'test -w "$1"', "sh", dir]).status !== 0) return [];
+  const drop = "-dac_override,-dac_read_search";
+  return ["setpriv", `--inh-caps=${drop}`, `--bounding-set=${drop}`];
+}
+
+/** Every line a run printed,with the strings of its JSON report unescaped. */
+function printedLines(result: { stdout: string; stderr: string }): string[] {
+  const strings = (value: unknown): string[] => {
+    if (typeof value === "string") return [value];
+    if (value === null || typeof value !== "object") return [];
+    return Object.values(value).flatMap(strings);
+  };
+  const out = result.stdout.trim();
+  const report = out.startsWith("{") ? strings(JSON.parse(out)) : [out];
+  return [...report, result.stderr].flatMap((text) => text.split("\n"));
+}
+
+/** The Git commands a run printed for bringing files back, each to the end of its line. */
+function restoreCommands(result: { stdout: string; stderr: string }): string[] {
+  return printedLines(result).flatMap((line) => {
+    const start = line.search(/\bgit (?:-C |--|ls-files |checkout|restore )/);
+    if (start < 0) return [];
+    const command = line
+      .slice(start)
+      .split("`")[0]!
+      .trim()
+      .replace(/(?<=\S)\.$/, "");
+    return /\b(checkout|checkout-index|restore)\b/.test(command) ? [command] : [];
+  });
+}
+
+/** Runs the printed commands in a shell, with the real Git. */
+function runPrinted(root: string, commands: string[]): void {
+  for (const command of commands) spawnSync("sh", ["-c", command], { cwd: root });
+}
+
+describe("bkit plans prune that cannot finish", () => {
+  it("prune deletes nothing or restores everything while the index lock is held", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    write(c.root, ".git/index.lock", "");
+
+    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" });
+
+    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expectRunFiles(c.root, "11-closed");
+    expectRunFiles(c.root, "12-closed");
+  });
+
+  it("a failing commit restores the files even when the index lock is left behind", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    fakeGit(c, "commit", `: > '${c.root}/.git/index.lock'; exit 1`);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expectRunFiles(c.root, "11-done");
+  });
+
+  it("prune prints the command that brings the files back when it cannot restore them", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    write(c.root, logRel("11-done", "edited.log"), "committed\n");
+    commitAll(c.root);
+    write(c.root, logRel("11-done", "edited.log"), "edited\n");
+    write(c.root, logRel("11-done", "status.jsonl"), "edited\n");
+    const block = blockLogFolder(c, "11-done");
+    fakeGit(c, "commit", `${block.body}; echo "refused by the fake" >&2; exit 1`);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+    block.undo();
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(runFilesLeft(c.root, "11-done"), result.text).toEqual([]);
+    const commands = restoreCommands(result);
+    expect(commands, result.text).not.toEqual([]);
+    // `HEAD` moves before anyone gets to run the command.
+    write(c.root, "src/later.txt", "later\n");
+    git(c.root, "add", "src/later.txt");
+    git(c.root, "commit", "-q", "-m", "later");
+    runPrinted(c.root, commands);
+    expectRunFiles(c.root, "11-done");
+    expect(uncommittedDeletions(c.root)).toEqual([]);
+    for (const file of ["edited.log", "status.jsonl"])
+      expect(fs.readFileSync(path.join(c.root, logRel("11-done", file)), "utf8"), file).toBe(
+        "edited\n",
+      );
+  });
+
+  it("a folder that cannot be removed leaves no uncommitted deletion", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    const nested = logRel("11-done", "nested/inner/test.log");
+    write(c.root, nested, "nested\n");
+    commitAll(c.root);
+    // `inner` stays writable, so its file can be deleted, but the read-only `nested` holds it.
+    const parent = path.join(c.root, logRel("11-done", "nested"));
+    fs.chmodSync(parent, 0o555);
+    const wrapper = enforcingModes(parent);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
+    } finally {
+      fs.chmodSync(parent, 0o755);
+    }
+
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expect(exists(c.root, nested)).toBe(false);
+    expect(git(c.root, "show", "--name-status", "--format=", "HEAD")).toContain(`D\t${nested}`);
+  });
+
+  it("prune reports a commit that landed although git ended with an error", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    // The hook's parent is the `git commit` of the prune; the commit is already written.
+    hook(c.root, "post-commit", 'kill -KILL "$PPID"');
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(result.text).not.toContain("could not restore");
+    const head = git(c.root, "rev-parse", "HEAD");
+    expect(head).not.toBe(before);
+    expect(JSON.parse(result.stdout)).toMatchObject({ commit: head });
+    expect(runFilesLeft(c.root, "11-done")).toEqual([]);
+    expect(uncommittedDeletions(c.root)).toEqual([]);
+  });
+
+  it("a failed prune commit does not overwrite a file written after the deletion", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const taken = logRel("11-done", "build-diff.patch");
+    hook(c.root, "pre-commit", `echo 'written by another run' > '${c.root}/${taken}'\nexit 1`);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+    expect(result.text).toContain(taken);
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expect(runFilesLeft(c.root, "11-done")).toEqual(RUN_FILES);
+  });
+
+  it("prune leaves every file in place while the index lock is held", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    write(c.root, ".git/index.lock", "");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(runFilesLeft(c.root, "11-done"), result.text).toEqual(RUN_FILES);
+    fs.rmSync(path.join(c.root, ".git/index.lock"), { force: true });
+    expectRunFiles(c.root, "11-done");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expect(git(c.root, "status", "--porcelain")).toBe("");
+  });
+});
+
+/** Waits until `ready` holds, at most `ms`. */
+async function until(ready: () => boolean, ms: number, what: string): Promise<void> {
+  const deadline = Date.now() + ms;
+  while (!ready()) {
+    if (Date.now() > deadline) throw new Error(`timed out waiting for ${what}`);
+    await new Promise((resolve) => setTimeout(resolve, 20));
+  }
+}
+
+/**
+ * Starts the CLI, sends SIGINT to its process group once `marker` exists, and returns what it
+ * printed. It runs as one Node process with the `tsx` loader, because the `tsx` command would
+ * put its own signal relay between the test and the CLI. The group is the CLI's own, so the
+ * signal reaches the CLI, Git and the hook as a terminal's Ctrl-C does.
+ */
+async function interrupt(
+  c: Consumer,
+  args: string[],
+  marker: string,
+  then: () => boolean = () => true,
+): Promise<string> {
+  requireTsx();
+  const loader = pathToFileURL(path.resolve("node_modules/tsx/dist/loader.mjs")).href;
+  const child = spawn(process.execPath, ["--import", loader, CLI, ...args, "--json"], {
+    cwd: c.root,
+    env: cliEnv(c, {}),
+    detached: true,
+  });
+  let output = "";
+  child.stdout.on("data", (chunk) => (output += String(chunk)));
+  child.stderr.on("data", (chunk) => (output += String(chunk)));
+  let closed = false;
+  child.on("close", () => (closed = true));
+  try {
+    await until(() => fs.existsSync(marker) || closed, 30_000, "the pre-commit hook");
+    expect(fs.existsSync(marker), output).toBe(true);
+    // No timer between the checks: the signal has to follow what `then` waits for at once.
+    const deadline = Date.now() + 30_000;
+    while (!then()) if (Date.now() > deadline) throw new Error("timed out before the signal");
+    process.kill(-child.pid!, "SIGINT");
+    await until(() => closed, 30_000, "the CLI to end");
+  } finally {
+    if (!closed) process.kill(-child.pid!, "SIGKILL");
+  }
+  return output;
+}
+
+/** The run files are committed as deleted or all back, and `output` says which. */
+function expectCommittedOrRestored(root: string, fid: string, before: string, output: string) {
+  const committed = git(root, "rev-parse", "HEAD") !== before;
+  expect(runFilesLeft(root, fid)).toEqual(committed ? [] : RUN_FILES);
+  expect(git(root, "status", "--porcelain")).toBe("");
+  expect(output).toMatch(committed ? /commit/i : /restor/i);
+}
+
+describe("bkit plans prune while the run goes on", () => {
+  it("prune --all deletes no file before the last issue state is read", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const seen = path.join(c.base, "seen.log");
+    const onRead = script(
+      path.join(c.base, "on-read.sh"),
+      `echo "read $1" >> '${seen}'\ngit -C '${c.root}' status --porcelain >> '${seen}'`,
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,12",
+      FAKE_GH_ON_READ: onRead,
+    });
+
+    expect(result.code, result.text).toBe(0);
+    const recorded = fs.readFileSync(seen, "utf8").split("\n");
+    expect(recorded.filter((line) => line.startsWith("read ")).length).toBeGreaterThanOrEqual(2);
+    expect(recorded.filter((line) => /^( D|D )/.test(line))).toEqual([]);
+    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
+    expect(runFilesLeft(c.root, "12-closed")).toEqual([]);
+  });
+
+  it(
+    "a stop during the commit hook leaves no uncommitted deletion",
+    async () => {
+      const c = consumer();
+      feature(c.root, "11-done");
+      commitAll(c.root);
+      const before = git(c.root, "rev-parse", "HEAD");
+      const marker = path.join(c.base, "hook-started");
+      hook(c.root, "pre-commit", `: > '${marker}'\nsleep 5`);
+
+      const output = await interrupt(c, ["plans", "prune", "--fid=11-done"], marker);
+
+      expect(uncommittedDeletions(c.root), output).toEqual([]);
+      expectCommittedOrRestored(c.root, "11-done", before, output);
+    },
+    localLimit(90_000),
+  );
+
+  it("prune --all skips a feature whose lock is taken while the issues are read", () => {
+    const c = consumer();
+    feature(c.root, "11-alpha");
+    feature(c.root, "12-beta");
+    commitAll(c.root);
+    const lock = path.join(c.root, logRel("11-alpha", ".lock"));
+    const onRead = script(
+      path.join(c.base, "on-read.sh"),
+      `if [ "$1" = 11 ]; then echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) build 11-alpha deadbeef" > '${lock}'; fi`,
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,12",
+      FAKE_GH_ON_READ: onRead,
+    });
+
+    expect(fs.existsSync(lock), result.text).toBe(true);
+    expectRunFiles(c.root, "11-alpha");
+    expect(result.code, result.text).toBe(0);
+    expect(runFilesLeft(c.root, "12-beta")).toEqual([]);
+    const { skipped } = JSON.parse(result.stdout) as { skipped: unknown[] };
+    expect(skipped).toContainEqual(
+      expect.objectContaining({ fid: "11-alpha", reason: expect.stringMatching(/lock/i) }),
+    );
+  });
+
+  it("the prune commit holds deletions only", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const taken = logRel("11-closed", "build-diff.patch");
+    const onRead = script(
+      path.join(c.base, "on-read.sh"),
+      `if [ "$1" = 12 ]; then echo 'written by another run' > '${c.root}/${taken}'; fi`,
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], {
+      FAKE_GH_CLOSED: "11,12",
+      FAKE_GH_ON_READ: onRead,
+    });
+
+    expect(result.code, result.text).toBe(0);
+    expect(git(c.root, "rev-parse", "HEAD")).not.toBe(before);
+    const changes = git(c.root, "log", "--name-status", "--format=", `${before}..HEAD`)
+      .split("\n")
+      .filter((line) => line !== "");
+    expect(changes.filter((line) => !line.startsWith("D\t"))).toEqual([]);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+  });
+});
+
+describe("bkit plans prune after a stopped run", () => {
+  it("prune --fid names leftover uncommitted deletions and does not commit them", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const unstaged = logRel("11-done", "build-diff.patch");
+    const staged = logRel("11-done", "build-brief-1-1.md");
+    fs.unlinkSync(path.join(c.root, unstaged));
+    git(c.root, "rm", "-q", staged);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.stdout).toContain(unstaged);
+    expect(result.stdout).toContain(staged);
+    const committed = git(c.root, "log", "--name-status", "--format=", "-1");
+    expect(committed).not.toContain(unstaged);
+    expect(committed).not.toContain(staged);
+    expect(uncommittedDeletions(c.root).sort()).toEqual([` D ${unstaged}`, `D  ${staged}`]);
+    runPrinted(c.root, restoreCommands(result));
+    expect(exists(c.root, unstaged), result.text).toBe(true);
+    expect(exists(c.root, staged), result.text).toBe(true);
+  });
+
+  it("prune --all names leftover uncommitted deletions of a feature with nothing else to delete", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    for (const file of RUN_FILES) fs.unlinkSync(path.join(c.root, logRel("11-closed", file)));
+    const left = uncommittedDeletions(c.root);
+
+    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11" });
+
+    for (const file of RUN_FILES)
+      expect(result.stdout, result.text).toContain(logRel("11-closed", file));
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    expect(uncommittedDeletions(c.root)).toEqual(left);
+    expect(runFilesLeft(c.root, "11-closed")).toEqual([]);
+  });
+
+  it("prune names leftover uncommitted deletions", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const left = logRel("11-done", "build-diff.patch");
+    fs.unlinkSync(path.join(c.root, left));
+
+    for (const args of [["--fid=11-done", "--dry-run"], ["--all"], ["--fid=11-done"]]) {
+      const run = args.join(" ");
+      const result = cli(c, ["plans", "prune", ...args], { FAKE_GH_CLOSED: "11" });
+      expect(result.stdout, run).toContain(left);
+      expect(restoreCommands(result), `${run}\n${result.text}`).not.toEqual([]);
+      expect(exists(c.root, left), run).toBe(false);
+    }
+
+    const last = cli(c, ["plans", "prune", "--fid=11-done"]);
+    runPrinted(c.root, restoreCommands(last));
+    expect(fs.readFileSync(path.join(c.root, left), "utf8")).toBe("build-diff.patch\n");
+    expect(uncommittedDeletions(c.root)).toEqual([]);
+  });
+});
+
+describe("bkit plans prune that hits a second failure", () => {
+  it("prune deletes nothing when the temporary folder cannot be made", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    // The prune makes its folder in the Git folder.
+    const gitDir = path.join(c.root, ".git");
+    fs.chmodSync(gitDir, 0o555);
+    const wrapper = enforcingModes(gitDir);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      result = cli(c, ["plans", "prune", "--fid=11-done"], {}, wrapper);
+    } finally {
+      fs.chmodSync(gitDir, 0o755);
+    }
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(result.text).toContain("mkdtemp");
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+    expectRunFiles(c.root, "11-done");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+  });
+
+  it("prune --all names the files of both failures when the commit fails after a later deletion", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const block = blockLogFolder(c, "11-closed");
+    // The log folder of 11-closed is blocked as the move in 12-closed that fails starts.
+    const env = onRename(
+      c,
+      [
+        '  if (String(from).endsWith("12-closed/build-run-1/test.log") && held.test(String(to)))',
+        `    process.getBuiltinModule("node:child_process").execSync(${JSON.stringify(block.body)});`,
+      ].join("\n"),
+    );
+    const locked = path.join(c.root, logRel("12-closed", "build-run-1"));
+    fs.chmodSync(locked, 0o555);
+    const wrapper = enforcingModes(locked);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      const args = ["plans", "prune", "--all"];
+      result = cli(c, args, { ...env, FAKE_GH_CLOSED: "11,12" }, wrapper);
+    } finally {
+      fs.chmodSync(locked, 0o755);
+    }
+    block.undo();
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    runPrinted(c.root, restoreCommands(result));
+    expectRunFiles(c.root, "11-closed");
+    expectRunFiles(c.root, "12-closed");
+  });
+
+  it("prune names a path that is filled while the files are restored", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const taken = logRel("11-done", "build-diff.patch");
+    fakeGit(c, "commit", "exit 1");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], fillOnMoveBack(c, taken));
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+    expect(result.text).toContain(taken);
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+  });
+
+  it("prune names a path left alone after a failed deletion", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const taken = logRel("11-done", "build-diff.patch");
+    const env = fillOnMoveBack(c, taken);
+    const locked = path.join(c.root, logRel("11-done", "build-run-1"));
+    fs.chmodSync(locked, 0o555);
+    const wrapper = enforcingModes(locked);
+
+    let result: ReturnType<typeof cli>;
+    try {
+      result = cli(c, ["plans", "prune", "--fid=11-done"], env, wrapper);
+    } finally {
+      fs.chmodSync(locked, 0o755);
+    }
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+    expect(result.text).toContain(taken);
+    expect(uncommittedDeletions(c.root), result.text).toEqual([]);
+  });
+
+  it("prune --all restores each feature from its own listing when HEAD moves between two", () => {
+    const c = consumer();
+    feature(c.root, "11-closed");
+    feature(c.root, "12-closed");
+    commitAll(c.root);
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf8" }).stdout.trim();
+    const newer = logRel("12-closed", "build-diff.patch");
+    const first = path.join(c.root, logRel("11-closed", "build-diff.patch"));
+    // Another run commits once the first feature is deleted, before the second is listed.
+    fakeGit(
+      c,
+      "status|commit",
+      [
+        'if [ "$sub" = commit ]; then exit 1; fi',
+        `case "$*" in *logs/12-closed) if [ ! -e '${first}' ]; then`,
+        `  echo newer > '${c.root}/${newer}'`,
+        `  '${real}' -C '${c.root}' commit -q -m other -- '${newer}'`,
+        "fi ;; esac",
+      ].join("\n"),
+    );
+
+    const result = cli(c, ["plans", "prune", "--all"], { FAKE_GH_CLOSED: "11,12" });
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(git(c.root, "log", "-1", "--format=%s"), result.text).toBe("other");
+    expect(fs.readFileSync(path.join(c.root, newer), "utf8"), result.text).toBe("newer\n");
+    expectRunFiles(c.root, "11-closed");
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+  });
+
+  it("the printed command leaves the index alone when no deletion is staged", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    fs.unlinkSync(path.join(c.root, logRel("11-done", "build-diff.patch")));
+    write(c.root, "src/staged.txt", "staged by someone else\n");
+    git(c.root, "add", "src/staged.txt");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done", "--dry-run"]);
+    runPrinted(c.root, restoreCommands(result));
+
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("A  src/staged.txt");
+  });
+});
+
+/** The paths of `files` that are missing under `root` or hold other bytes than given. */
+function incomplete(root: string, files: Map<string, string>): string[] {
+  return [...files]
+    .filter(([f, body]) => !exists(root, f) || fs.readFileSync(path.join(root, f), "utf8") !== body)
+    .map(([f]) => f);
+}
+
+const holdsFiles = (dir: string) => fs.existsSync(dir) && fs.readdirSync(dir).length > 0;
+
+describe("bkit plans prune that moves files aside", () => {
+  it(
+    "a stop while the files are put back leaves every file complete",
+    async () => {
+      const c = consumer();
+      feature(c.root, "11-done");
+      const big = new Map<string, string>();
+      for (let i = 0; i < 400; i++)
+        big.set(logRel("11-done", `big/${i}.log`), randomBytes(45_000).toString("base64"));
+      for (const [file, body] of big) write(c.root, file, body);
+      commitAll(c.root);
+      const before = git(c.root, "rev-parse", "HEAD");
+      const marker = path.join(c.base, "hook-started");
+      // The sleep lets the test start to watch before any file comes back.
+      hook(c.root, "pre-commit", `: > '${marker}'\nsleep 1\nexit 1`);
+      const folder = path.join(c.root, logRel("11-done", "big"));
+
+      const args = ["plans", "prune", "--fid=11-done"];
+      const output = await interrupt(c, args, marker, () => holdsFiles(folder));
+
+      expect(incomplete(c.root, big), output).toEqual([]);
+      expectRunFiles(c.root, "11-done");
+      expect(git(c.root, "status", "--porcelain"), output).toBe("");
+      expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+    },
+    localLimit(90_000),
+  );
+
+  it("a failed prune brings back a file with a tab in its name", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    const tabbed = logRel("11-done", "with\ttab.log");
+    write(c.root, tabbed, "tabbed\n");
+    commitAll(c.root);
+    hook(c.root, "pre-commit", "exit 1");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, tabbed), "utf8"), result.text).toBe("tabbed\n");
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+    expect(printedLines(result).join("\n")).not.toMatch(/left alone|something else|tab\.log/i);
+  });
+
+  it("a failed prune leaves the status clean under core.autocrlf", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    git(c.root, "config", "core.autocrlf", "true");
+    hook(c.root, "pre-commit", "exit 1");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+    expectRunFiles(c.root, "11-done");
+  });
+
+  it("prune changes nothing and says so when the first file cannot be moved", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    // As when the Git folder is on another disk than the checkout.
+    const env = onRename(
+      c,
+      '  if (held.test(String(to))) throw Object.assign(new Error("EXDEV: cross-device link not permitted, rename"), { code: "EXDEV" });',
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(result.text).toMatch(/nothing\b[^.\n]*\bchanged/i);
+    expectRunFiles(c.root, "11-done");
+    expect(git(c.root, "status", "--porcelain"), result.text).toBe("");
+    expect(git(c.root, "rev-parse", "HEAD")).toBe(before);
+  });
+
+  it("a file that cannot go back stays in the prune folder and is named with it", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const taken = logRel("11-done", "build-diff.patch");
+    hook(c.root, "pre-commit", `echo 'written by another run' > '${c.root}/${taken}'\nexit 1`);
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).not.toBe(0);
+    expect(fs.readFileSync(path.join(c.root, taken), "utf8")).toBe("written by another run\n");
+    const [folder, ...others] = pruneFolders(c.root);
+    expect(folder, result.text).toBeDefined();
+    expect(others).toEqual([]);
+    expect(result.text).toContain(taken);
+    expect(result.text).toContain(folder);
+    const held = path.join(c.root, ".git", folder!);
+    const bodies = fs
+      .readdirSync(held, { recursive: true, encoding: "utf8" })
+      .map((name) => path.join(held, name))
+      .filter((file) => fs.statSync(file).isFile())
+      .map((file) => fs.readFileSync(file, "utf8"));
+    expect(bodies).toContain("build-diff.patch\n");
+    expect(restoreCommands(result), result.text).not.toEqual([]);
+  });
+
+  it("prune names the folder of an earlier killed run and leaves it", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const left = `.git/bkit-prune-killed/${logRel("11-done", "build-diff.patch")}`;
+    write(c.root, left, "held by a killed run\n");
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"]);
+
+    expect(result.code, result.text).toBe(0);
+    expect(printedLines(result).join("\n")).toContain("bkit-prune-killed");
+    expect(fs.readFileSync(path.join(c.root, left), "utf8")).toBe("held by a killed run\n");
+    // The folder of this run is gone once its commit has landed.
+    expect(pruneFolders(c.root)).toEqual(["bkit-prune-killed"]);
+  });
+});
+
+/**
+ * The commit of `11-done` landed with all its run files, and `target`, which got `added` during
+ * the run, stays with that text in the one prune folder; the output names the file and the folder.
+ */
+function expectChangedFileKept(
+  c: Consumer,
+  before: string,
+  result: ReturnType<typeof cli>,
+  target: string,
+  added: string,
+): void {
+  expect(git(c.root, "rev-list", "--count", `${before}..HEAD`), result.text).toBe("1");
+  expect(git(c.root, "show", "--name-status", "--format=", "HEAD").split("\n").sort()).toEqual(
+    RUN_FILES.map((file) => `D\t${logRel("11-done", file)}`).sort(),
+  );
+  const [folder, ...others] = pruneFolders(c.root);
+  expect(folder, result.text).toBeDefined();
+  expect(others).toEqual([]);
+  expect(fs.readFileSync(path.join(c.root, ".git", folder!, target), "utf8")).toBe(
+    `build-diff.patch\n${added}`,
+  );
+  const printed = printedLines(result).join("\n");
+  expect(printed).toContain(target);
+  expect(printed).toContain(folder);
+}
+
+describe("bkit plans prune of a file that changes during the run", () => {
+  it("prune keeps and names a file that gets new text between the listing and the move", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const target = logRel("11-done", "build-diff.patch");
+    // The listing is over by the first move, and the file has not moved yet.
+    const env = onRename(
+      c,
+      [
+        `  if (held.test(String(to)) && String(from) === ${JSON.stringify(path.join(c.root, target))})`,
+        '    fs.appendFileSync(from, "added before the move\\n");',
+      ].join("\n"),
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);
+
+    expect(result.code, result.text).toBe(0);
+    expectChangedFileKept(c, before, result, target, "added before the move\n");
+  });
+
+  it("prune keeps and names a file written through an open handle after the move", () => {
+    const c = consumer();
+    feature(c.root, "11-done");
+    commitAll(c.root);
+    const before = git(c.root, "rev-parse", "HEAD");
+    const target = logRel("11-done", "build-diff.patch");
+    // The handle is opened before the file moves, and written as the commit starts.
+    const env = onRename(
+      c,
+      [
+        `  if (held.test(String(to)) && String(from) === ${JSON.stringify(path.join(c.root, target))}) {`,
+        '    const handle = fs.openSync(from, "a");',
+        '    const children = process.getBuiltinModule("node:child_process");',
+        "    const spawnSync = children.spawnSync;",
+        "    children.spawnSync = (command, args, options) => {",
+        '      if (command === "git" && args.includes("commit"))',
+        '        fs.writeSync(handle, "added after the move\\n");',
+        "      return spawnSync(command, args, options);",
+        "    };",
+        "    syncBuiltinESMExports();",
+        "  }",
+      ].join("\n"),
+    );
+
+    const result = cli(c, ["plans", "prune", "--fid=11-done"], env);
+
+    expect(result.code, result.text).toBe(0);
+    expectChangedFileKept(c, before, result, target, "added after the move\n");
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index 5c4a51d14..278c578d2 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, describe, expect, it } from "vitest";
+import { afterEach, describe, expect, it, vi } from "vitest";
 
 import { actionHash } from "../../ledgers/status";
 import { EXIT, runCommand } from "../lib";
@@ -15,7 +15,7 @@ import {
   pendingPlanReviews,
   plansCommand,
 } from "./plans";
-import { stampMarker } from "./tracker";
+import { issueClosed, stampMarker, trackerTarget } from "./tracker";
 
 const dirs: string[] = [];
 afterEach(() => {
@@ -1987,3 +1987,122 @@ describe("plan review answers and the question they were given to", () => {
     expect(pendingPlanReviews(repo).map((p) => p.fid)).toEqual(["1155-waiting"]);
   });
 });
+
+describe("bkit plans prune keep list", () => {
+  it("the keep list holds the plan, design, step log, decision files and installed skills only", async () => {
+    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-keep-")));
+    dirs.push(root);
+    const git = (...args: string[]) => {
+      const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
+      expect(result.status, result.stderr).toBe(0);
+    };
+    const month = "docs/plans/202612";
+    const logs = `${month}/logs/11-done`;
+    const kept = [
+      `${month}/11-done-plan.md`,
+      `${month}/11-done-design.md`,
+      `${logs}/status.jsonl`,
+      `${logs}/build-decision-1-1.md`,
+      `${logs}/ship-decision-2-3.md`,
+      `${logs}/build-install-skills.md`,
+      `${logs}/build-run-1/status.jsonl`,
+      `${logs}/build-run-1/plan-decision-1-1.md`,
+      `${logs}/build-run-1/build-install-skills.md`,
+    ];
+    const deleted = [
+      `${logs}/build-plan-tests-1-log.md`,
+      `${logs}/build-diff.patch`,
+      `${logs}/build-brief-1-1.md`,
+      `${logs}/build-decision-notes.md`,
+      `${logs}/build-install-skills-log.md`,
+      `${logs}/status.jsonl.bak`,
+      `${logs}/old-status.jsonl`,
+      `${logs}/build-run-1/test.log`,
+    ];
+    git("init", "-q", "-b", "dev");
+    git("config", "user.name", "t");
+    git("config", "user.email", "t@example.com");
+    git("config", "commit.gpgsign", "false");
+    for (const rel of [...kept, ...deleted]) {
+      fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
+      fs.writeFileSync(path.join(root, rel), `${rel}\n`);
+    }
+    git("add", "-A");
+    git("commit", "-q", "-m", "fixture");
+    const out: string[] = [];
+    const err: string[] = [];
+
+    const code = await runCommand(["plans", "prune", "--fid=11-done", "--json"], [plansCommand], {
+      classicVerbs: new Set(),
+      cwd: root,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    });
+
+    expect(code, err.join("")).toBe(0);
+    const left = [...kept, ...deleted].filter((rel) => fs.existsSync(path.join(root, rel)));
+    expect(left).toEqual(kept);
+  });
+});
+
+/** Linear answers every query with the one issue in `state`. */
+const linearIssue = (state: { name: string; type: string }) =>
+  vi.fn(async () => Response.json({ data: { issue: { identifier: "ENG-12", state } } }));
+
+/** The Jira MCP handshake, then every tool call answers with an issue holding `fields`. */
+const jiraIssue = (fields: object) =>
+  vi.fn(async (_url: string | URL, init: RequestInit = {}) => {
+    const request = JSON.parse(String(init.body)) as { id?: number; method: string };
+    if (request.id === undefined) return new Response(null, { status: 202 });
+    const result =
+      request.method === "initialize"
+        ? {}
+        : { content: [{ type: "text", text: JSON.stringify({ fields }) }] };
+    return Response.json(
+      { jsonrpc: "2.0", id: request.id, result },
+      { headers: { "mcp-session-id": "sess-1" } },
+    );
+  });
+
+describe("issueClosed", () => {
+  afterEach(() => {
+    vi.unstubAllGlobals();
+    vi.unstubAllEnvs();
+  });
+
+  function target(tracker: object, issue: string) {
+    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-closed-"));
+    dirs.push(cwd);
+    fs.writeFileSync(path.join(cwd, "package.json"), JSON.stringify({ bkit: { tracker } }));
+    return trackerTarget(cwd, { issue });
+  }
+
+  it("issueClosed tells an open issue from a closed one on Linear and Jira", async () => {
+    vi.stubEnv("BKIT_LINEAR_API_KEY", "linear-test-key");
+    vi.stubEnv("BKIT_JIRA_API_KEY", "jira-test-key");
+    const linear = target({ default: "linear", linear: { team: "ENG" } }, "ENG-12");
+    const jira = target(
+      { default: "jira", jira: { site: "https://acme.atlassian.net", project: "PROJ" } },
+      "PROJ-12",
+    );
+
+    // The state's name never decides: each name here says the opposite of its category.
+    for (const [name, type, closed] of [
+      ["Done", "unstarted", false],
+      ["Done", "started", false],
+      ["Open", "completed", true],
+      ["Open", "canceled", true],
+    ] as const) {
+      vi.stubGlobal("fetch", linearIssue({ name, type }));
+      expect(await issueClosed(linear), `linear ${type}`).toBe(closed);
+    }
+
+    for (const [name, key, closed] of [
+      ["Done", "new", false],
+      ["Done", "indeterminate", false],
+      ["Open", "done", true],
+    ] as const) {
+      vi.stubGlobal("fetch", jiraIssue({ status: { name, statusCategory: { key } } }));
+      expect(await issueClosed(jira), `jira ${key}`).toBe(closed);
+    }
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index e0e283a77..07c119fc1 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -14,17 +14,25 @@ import * as path from "node:path";
 import {
   CommandError,
   EXIT,
+  git,
+  parseWorktreeHolding,
+  repoRoot,
   runGit,
+  sessionCheckout,
   type CommandSpec,
   type FlagSpec,
   type RunContext,
 } from "../lib.js";
+import { fidShipped } from "../../checks/before/repo.js";
+import { withCleanup } from "../ci/ci.js";
 import {
   extractSensitiveChanges,
   isBreakingChangesConfirmed,
   normalizeSensitiveLines,
 } from "./plan-blocks.js";
 import { FID_PATTERNS } from "./fids.js";
+import { gitRaw, nulList } from "./ledgers.js";
+import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
 import {
   approvedPlanReviewSensitiveChanges,
   checkoutOf,
@@ -36,7 +44,14 @@ import {
 } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
-import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
+import {
+  COMMENT_FILE_OUTPUT,
+  GENERATED_MARKER,
+  commentFileOf,
+  issueClosed,
+  stampMarker,
+  trackerTarget,
+} from "./tracker.js";
 
 /** Exit code: no workstream parsed — the workflow's Failure Path. */
 export const EXIT_NONE = 3;
@@ -679,6 +694,378 @@ function read(ctx: RunContext): { workstreams: Workstream[]; plans: Plan[] } {
   return { workstreams, plans: parsePlans(md) };
 }
 
+/** Log files a prune keeps, by name, at any depth. Plans and designs sit outside the log folders. */
+const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
+
+export interface PrunedFiles {
+  /** The commit the files were listed from. */
+  base: string;
+  /** Paths from the checkout root. */
+  files: string[];
+  bytes: number;
+}
+
+/** The start of the name of a folder that holds moved files, inside the Git folder. */
+const HELD_PREFIX = "bkit-prune-";
+
+/** Files moved out of a checkout into the folder `dir`, at the same paths below it. */
+export interface Held {
+  dir: string;
+  files: string[];
+  /** The stamp of each moved file from before `git status`. */
+  read: Map<string, string>;
+}
+
+/** The size and modification time of `file`, or undefined when they cannot be read. */
+function stampOf(file: string): string | undefined {
+  try {
+    const { size, mtimeNs } = fs.lstatSync(file, { bigint: true });
+    return `${size} ${mtimeNs}`;
+  } catch {
+    return undefined;
+  }
+}
+
+function gitDirOf(checkout: string): string {
+  const dir = git(checkout, ["rev-parse", "--absolute-git-dir"]);
+  if (dir === null) throw new CommandError(EXIT.NO, "git rev-parse --absolute-git-dir failed");
+  return dir;
+}
+
+/** Make it before the first move, so that a run which cannot have one moves nothing. */
+const makeHeld = (checkout: string): Held => ({
+  dir: fs.mkdtempSync(path.join(gitDirOf(checkout), HELD_PREFIX)),
+  files: [],
+  read: new Map(),
+});
+
+/** Removes the folder `dir`. One that stays is logged, so it changes no outcome. */
+function dropHeld(dir: string, log: (message: string) => void): void {
+  try {
+    fs.rmSync(dir, { recursive: true, force: true });
+  } catch (err) {
+    log(`could not delete ${dir}: ${errorText(err)}`);
+  }
+}
+
+/**
+ * Removes the folder of `held` once its files count as deleted. It stays, and the log names
+ * it, while a path of `taken` or a file that changed since its stamp was read needs it.
+ */
+function settleHeld(
+  held: Held,
+  log: (message: string) => void,
+  taken: string[] = [],
+  dropLog = log,
+): void {
+  const changed = held.files.filter(
+    (file) => stampOf(path.join(held.dir, file)) !== held.read.get(file),
+  );
+  if (taken.length > 0)
+    log(
+      `left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`,
+    );
+  if (changed.length > 0)
+    log(
+      `changed during the prune: ${changed.join(", ")}\nTheir newest content stays in ${held.dir}`,
+    );
+  if (taken.length === 0 && changed.length === 0) dropHeld(held.dir, dropLog);
+}
+
+const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));
+
+/** The error `err` followed by what happened to the moved files. */
+const withOutcome = (err: unknown, outcome: string) =>
+  new CommandError(EXIT.NO, `${errorText(err)}\n${outcome}`);
+
+/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
+function isFree(checkout: string, file: string): boolean {
+  let at = checkout;
+  for (const part of file.split("/")) {
+    at = path.join(at, part);
+    try {
+      const stat = fs.lstatSync(at, { throwIfNoEntry: false });
+      if (stat === undefined) return true;
+      if (!stat.isDirectory()) return false;
+    } catch {
+      return false; // A path that cannot be inspected is not written to.
+    }
+  }
+  return false;
+}
+
+/** The log folders, `docs/plans/{YYYYMM}/logs/{FID}`, that hold `files`. */
+const logFoldersOf = (files: string[]) => [
+  ...new Set(files.map((f) => f.split("/").slice(0, 5).join("/"))),
+];
+
+const shellQuote = (value: string) => `'${value.replaceAll("'", `'\\''`)}'`;
+
+/**
+ * One shell line that brings back the deleted tracked files of `folders`, staged or not.
+ * It writes only files that are missing, so it never overwrites one.
+ */
+function recoveryCommand(checkout: string, folders: string[]): string {
+  const run = `git -C ${shellQuote(checkout)}`;
+  const on = folders.map(shellQuote).join(" ");
+  // `git reset` given no path resets the whole index, so the list always holds one that
+  // matches nothing.
+  const none = shellQuote(`${folders[0]}/.no-such-file`);
+  return [
+    `${run} diff --cached -z --name-only --no-renames --diff-filter=D -- ${on} | { cat; printf '%s\\0' ${none}; } | ${run} --literal-pathspecs reset -q HEAD --pathspec-from-file=- --pathspec-file-nul`,
+    `${run} ls-files -z --deleted -- ${on} | ${run} checkout-index -z --stdin`,
+  ].join("; ");
+}
+
+/**
+ * Moves the files of `held` back, each only to a path that is free, and removes its folder
+ * when all are back. A file that cannot go back stays in the folder. Returns what happened,
+ * naming every such file with the command that brings it back.
+ */
+function putBack(checkout: string, held: Held, log: (message: string) => void): string {
+  const stuck = held.files.filter((file) => {
+    // `renameSync` replaces a file, so the path is checked right before each move.
+    if (!isFree(checkout, file)) return true;
+    try {
+      fs.mkdirSync(path.join(checkout, path.dirname(file)), { recursive: true });
+      fs.renameSync(path.join(held.dir, file), path.join(checkout, file));
+      return false;
+    } catch (err) {
+      log(`could not move back ${file}: ${errorText(err)}`);
+      return true;
+    }
+  });
+  if (stuck.length === 0) {
+    dropHeld(held.dir, log);
+    return held.files.length === 0 ? "Nothing was changed." : "The moved files are restored.";
+  }
+  const others = stuck.length < held.files.length ? "The other moved files are restored.\n" : "";
+  const command = recoveryCommand(checkout, logFoldersOf(stuck));
+  return `${others}could not restore ${stuck.length} files, which stay in ${held.dir}:\n${stuck.join("\n")}\nBring them back with:\n${command}`;
+}
+
+/** Removes `dir` when it is empty. Returns whether it did, or why it could not. */
+function removeIfEmpty(dir: string): boolean | string {
+  try {
+    if (!fs.existsSync(dir) || fs.readdirSync(dir).length > 0) return false;
+    fs.rmdirSync(dir);
+    return true;
+  } catch (err) {
+    return err instanceof Error ? err.message : String(err);
+  }
+}
+
+/**
+ * Removes the folders that deleting `file` left empty, up to and including `top`. Git
+ * tracks no folders, so one that cannot be removed is logged and changes no commit.
+ */
+function removeEmptied(
+  checkout: string,
+  file: string,
+  top: string,
+  log: (message: string) => void,
+): void {
+  for (let dir = path.posix.dirname(file); dir.startsWith(top); dir = path.posix.dirname(dir)) {
+    const done = removeIfEmpty(path.join(checkout, dir));
+    if (typeof done === "string") log(`kept the folder ${dir}: ${done}`);
+    if (done !== true) return;
+  }
+}
+
+/**
+ * Deletes the run files of one feature's log folder in `checkout`: each regular file
+ * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
+ * through no symbolic link, so Git can bring every one back. A failed deletion leaves
+ * no file moved. It commits nothing and checks no lock or worktree: the caller owns both.
+ * With `held`, the files are moved there and recorded, and the caller deletes that folder
+ * or moves them back, after a failure too.
+ */
+export function pruneFeature(
+  checkout: string,
+  fid: string,
+  month: string,
+  opts: { dryRun?: boolean; held?: Held; log?: (message: string) => void } = {},
+): PrunedFiles {
+  const folder = `docs/plans/${month}/logs/${fid}`;
+  const list = (args: string[]) => {
+    const res = gitRaw(checkout, ["--literal-pathspecs", ...args, "--", folder]);
+    if (res.status !== 0) throw new CommandError(EXIT.NO, `git ${args[0]} failed: ${res.stderr}`);
+    return nulList(res.stdout);
+  };
+  // `H` only: an assume-unchanged or skip-worktree file can hide an edit from `status`.
+  const plain = new Set(
+    list(["ls-files", "-v", "-z"])
+      .filter((e) => e.startsWith("H "))
+      .map((e) => e.slice(2)),
+  );
+  const root = fs.realpathSync(checkout);
+  // Read before `status`, so that a write after its answer changes the stamp.
+  const read = new Map([...plain].map((file) => [file, stampOf(path.join(root, file))]));
+  const changed = new Set(
+    list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) =>
+      e.slice(3),
+    ),
+  );
+  const base = git(checkout, ["rev-parse", "HEAD"]);
+  if (base === null) throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+  const found: PrunedFiles = { base, files: [], bytes: 0 };
+  for (const entry of list(["ls-tree", "-r", "-l", "-z", base])) {
+    const tab = entry.indexOf("\t");
+    const [mode, , , size] = entry.slice(0, tab).split(/ +/);
+    const file = entry.slice(tab + 1);
+    if (!mode!.startsWith("100") || KEPT_LOG_FILE.test(path.posix.basename(file))) continue;
+    if (changed.has(file) || !plain.has(file)) continue;
+    const abs = path.join(root, file);
+    if (fs.realpathSync(path.dirname(abs)) !== path.dirname(abs)) continue;
+    if (!fs.lstatSync(abs).isFile()) continue;
+    found.files.push(file);
+    found.bytes += Number(size);
+  }
+  if (opts.dryRun === true) return found;
+  const log = opts.log ?? (() => {});
+  const held = opts.held ?? makeHeld(checkout);
+  try {
+    for (const file of found.files) {
+      const to = path.join(held.dir, file);
+      fs.mkdirSync(path.dirname(to), { recursive: true });
+      fs.renameSync(path.join(root, file), to);
+      held.files.push(file);
+      const stamp = read.get(file);
+      if (stamp !== undefined) held.read.set(file, stamp);
+    }
+  } catch (err) {
+    if (opts.held !== undefined) throw err;
+    throw withOutcome(err, putBack(checkout, held, log));
+  }
+  for (const file of found.files) removeEmptied(root, file, folder, log);
+  if (opts.held === undefined) settleHeld(held, log);
+  return found;
+}
+
+/**
+ * Commits the deletion of the files of `held` and nothing else, then deletes its folder. A
+ * path where a file stands again is left out of the commit. The folder stays for such a path
+ * and for a file that changed. When no commit since `base` holds the deletions, the files
+ * are moved back and it throws.
+ */
+function commitDeletions(
+  checkout: string,
+  base: string,
+  held: Held,
+  subject: string,
+  log: (message: string) => void,
+): string | null {
+  const gone: string[] = [];
+  const taken: string[] = [];
+  for (const file of held.files) (isFree(checkout, file) ? gone : taken).push(file);
+  let commit: string | null = null;
+  if (gone.length > 0) {
+    const args = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
+    const res = gitRaw(
+      checkout,
+      [...args, "--pathspec-from-file=-", "--pathspec-file-nul"],
+      {},
+      gone.map((p) => `${p}\0`).join(""),
+    );
+    commit =
+      res.status === 0 ? git(checkout, ["rev-parse", "HEAD"]) : landedCommit(checkout, base, gone);
+    if (res.status !== 0 && commit === null)
+      throw new CommandError(
+        EXIT.NO,
+        `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${putBack(checkout, held, log)}`,
+      );
+  }
+  settleHeld(held, log, taken, (m) => log(`the prune succeeded, but ${m}`));
+  return commit;
+}
+
+/** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
+function landedCommit(checkout: string, since: string, files: string[]): string | null {
+  const folders = logFoldersOf(files);
+  const held = gitRaw(checkout, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...folders]);
+  if (held.status !== 0) return null;
+  const inHead = new Set(nulList(held.stdout));
+  if (files.some((f) => inHead.has(f))) return null;
+  const log = ["log", "-1", "--format=%H", "--no-renames", "--diff-filter=D", `${since}..HEAD`];
+  return git(checkout, [...log, "--", ...folders]) || null;
+}
+
+/** Tracked files of the log folders that are deleted and not committed, staged or not. */
+function uncommittedDeletions(checkout: string, month?: string, fid?: string): string[] {
+  const res = gitRaw(checkout, [
+    "status",
+    "--porcelain",
+    "-z",
+    "--no-renames",
+    "--untracked-files=no",
+    "--",
+    "docs/plans",
+  ]);
+  if (res.status !== 0) throw new CommandError(EXIT.NO, `git status failed: ${res.stderr}`);
+  return nulList(res.stdout)
+    .filter((e) => e[0] !== "A" && (e[0] === "D" || e[1] === "D"))
+    .map((e) => e.slice(3))
+    .filter((file) => {
+      const at = /^docs\/plans\/(\d{6})\/logs\/([^/]+)\//.exec(file);
+      return at !== null && (month ?? at[1]) === at[1] && (fid ?? at[2]) === at[2];
+    });
+}
+
+/** Throws while another Git process holds the index, because no commit could follow. */
+function requireFreeIndex(checkout: string): void {
+  const at = git(checkout, ["rev-parse", "--git-path", "index.lock"]);
+  if (at !== null && !fs.existsSync(path.resolve(checkout, at))) return;
+  throw new CommandError(
+    EXIT.NO,
+    `Git's index lock ${at ?? "could not be located"} is held, so nothing was deleted. Run again when it is gone.`,
+  );
+}
+
+/** Why `fid` is in use, or null: a held workflow lock, or a checkout on its branch. */
+function inUse(root: string, fid: string): string | null {
+  if (workflowLockLive(root, fid) || workflowLockFresh(root, fid)) return "a workflow lock is held";
+  const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+  const list = runGit(root, ["worktree", "list", "--porcelain"]);
+  if (common === null || !list.ok) return "its worktrees could not be listed";
+  const holder = parseWorktreeHolding(list.stdout, `feat/${fid}`, common, { includeMain: true });
+  return holder === null ? null : `open worktree at ${holder}`;
+}
+
+interface LogFolder {
+  fid: string;
+  month: string;
+}
+
+/** Every feature log folder of `checkout`, in one month bucket when `month` is given. */
+function logFolders(checkout: string, month: string | undefined): LogFolder[] {
+  const dirs = (dir: string) =>
+    fs.existsSync(dir)
+      ? fs
+          .readdirSync(dir, { withFileTypes: true })
+          .filter((e) => e.isDirectory())
+          .map((e) => e.name)
+          .sort()
+      : [];
+  const plans = path.join(checkout, "docs", "plans");
+  return dirs(plans)
+    .filter((m) => /^\d{6}$/.test(m) && (month === undefined || m === month))
+    .flatMap((m) =>
+      dirs(path.join(plans, m, "logs"))
+        .filter((fid) => FID_PATTERNS.none.test(fid))
+        .map((fid) => ({ fid, month: m })),
+    );
+}
+
+/** Why the feature does not count as finished, or null. Throws when its issue cannot be read. */
+async function unfinished(checkout: string, { fid, month }: LogFolder): Promise<string | null> {
+  const target = trackerTarget(checkout, { fid });
+  if (target.tracker === "none" || target.issue === null) {
+    const monthDir = path.join(checkout, "docs", "plans", month);
+    return fidShipped(monthDir, fid) ? null : "no issue and no finished ship run";
+  }
+  return (await issueClosed(target)) ? null : "its issue is not closed";
+}
+
 export const plansCommand: CommandSpec = {
   noun: "plans",
   summary:
@@ -853,5 +1240,133 @@ export const plansCommand: CommandSpec = {
         return EXIT.OK;
       },
     },
+    prune: {
+      summary:
+        "Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped.",
+      use: "by-hand",
+      flags: [
+        {
+          name: "all",
+          type: "boolean",
+          help: "prune every feature whose issue is closed, or, with no issue, that has shipped",
+        },
+        {
+          name: "fid",
+          type: "string",
+          help: "the feature to prune, without asking the tracker; with --all it counts as finished",
+        },
+        { name: "month", type: "string", help: "YYYYMM bucket of the log folders" },
+        { name: "dry-run", type: "boolean", help: "list files and sizes and change nothing" },
+      ],
+      output: {
+        dryRun: "whether nothing was changed",
+        features: "[{fid, month, files, bytes}] pruned, or to prune with --dry-run",
+        skipped: "[{fid, month, reason}] left untouched",
+        commit: "sha of the commit holding the deletions, or null",
+        leftover:
+          "{files, restore} naming tracked log files that are deleted and uncommitted, with the command that brings them back, or null",
+      },
+      exitCodes: {
+        [EXIT_SPLIT_BUCKET]: "the feature has logs in more than one month bucket: pass --month",
+      },
+      run: async (ctx) => {
+        const all = ctx.flags.all === true;
+        const fid = ctx.flags.fid === undefined ? undefined : String(ctx.flags.fid);
+        const given = ctx.flags.month === undefined ? undefined : String(ctx.flags.month);
+        if (!all && fid === undefined) throw new CommandError(EXIT.USAGE, "pass --all or --fid");
+        if (fid !== undefined && !FID_PATTERNS.none.test(fid))
+          throw new CommandError(EXIT.USAGE, `--fid must be a slug: ${FID_PATTERNS.none.source}`);
+        if (given !== undefined && !/^\d{6}$/.test(given))
+          throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
+        const checkout = sessionCheckout(ctx.cwd);
+        const root = repoRoot(ctx.cwd);
+        const folders = all
+          ? logFolders(checkout, given)
+          : [{ fid: fid!, month: resolveMonth(checkout, fid!, given) }];
+        const dryRun = ctx.flags.dryRun === true;
+        const features: { fid: string; month: string; files: number; bytes: number }[] = [];
+        const skipped: { fid: string; month: string; reason: string }[] = [];
+        const ready: (LogFolder & { files: number })[] = [];
+        let unread = false;
+        let commit: string | null = null;
+        // Every issue is read before the first file is deleted.
+        for (const folder of folders) {
+          const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
+          if (all && found.files.length === 0) continue;
+          let reason = inUse(root, folder.fid);
+          if (reason === null && folder.fid !== fid) {
+            try {
+              reason = await unfinished(checkout, folder);
+            } catch (err) {
+              unread = true;
+              reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
+            }
+          }
+          if (reason === null) ready.push({ ...folder, files: found.files.length });
+          else skipped.push({ ...folder, reason });
+        }
+        const names = uncommittedDeletions(checkout, given, all ? undefined : fid);
+        const leftover =
+          names.length === 0
+            ? null
+            : { files: names, restore: recoveryCommand(checkout, logFoldersOf(names)) };
+        // Logged as well as reported, so that a run that fails below still names them.
+        if (leftover !== null)
+          ctx.log(
+            `deleted earlier and not committed:\n${names.join("\n")}\nBring them back with:\n${leftover.restore}`,
+          );
+        const gitDir = gitDirOf(checkout);
+        for (const name of fs.readdirSync(gitDir).filter((n) => n.startsWith(HELD_PREFIX)))
+          ctx.log(`left in place, from an earlier prune: ${path.join(gitDir, name)}`);
+        if (!dryRun && ready.some((f) => f.files > 0)) requireFreeIndex(checkout);
+        const remove = (held?: Held) => {
+          for (const { fid: id, month } of ready) {
+            const reason = inUse(root, id);
+            if (reason !== null) {
+              skipped.push({ fid: id, month, reason });
+              continue;
+            }
+            const { files, bytes } = pruneFeature(checkout, id, month, {
+              dryRun,
+              held,
+              log: ctx.log,
+            });
+            if (all && files.length === 0) continue;
+            features.push({ fid: id, month, files: files.length, bytes });
+          }
+        };
+        const report = () => ctx.emit({ dryRun, features, skipped, commit, leftover });
+        if (dryRun) {
+          remove();
+          report();
+        } else {
+          // Read before the first move: a commit that landed is one after this.
+          const base = git(checkout, ["rev-parse", "HEAD"]);
+          if (base === null) throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+          const held = makeHeld(checkout);
+          // SIGINT and SIGTERM wait for this: every moved file is committed or moved back.
+          let failure: unknown;
+          await withCleanup(
+            () => {
+              try {
+                remove(held);
+              } catch (err) {
+                failure = err;
+              }
+            },
+            () => {
+              if (failure !== undefined)
+                throw withOutcome(failure, putBack(checkout, held, ctx.log));
+              const pruned = features.filter((f) => f.files > 0);
+              const what = pruned.length === 1 ? pruned[0]!.fid : `${pruned.length} features`;
+              const subject = `docs(plans): prune run files of ${what}`;
+              commit = commitDeletions(checkout, base, held, subject, ctx.log);
+              report();
+            },
+          );
+        }
+        return unread ? EXIT.USE_MCP : EXIT.OK;
+      },
+    },
   },
 };
diff --git a/.bkit/core/engine/commands/workflow/prs.test.ts b/.bkit/core/engine/commands/workflow/prs.test.ts
index 03a243c6d..fd7342e6a 100644
--- a/.bkit/core/engine/commands/workflow/prs.test.ts
+++ b/.bkit/core/engine/commands/workflow/prs.test.ts
@@ -3,7 +3,7 @@ import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
 
-import { afterEach, beforeEach, describe, expect, it } from "vitest";
+import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
 
 import { runCommand } from "../lib";
 import { EXIT_BASE_MAIN, EXIT_BASE_NOT_DEV, prBody, prMarker, prsCommand } from "./prs";
@@ -953,6 +953,167 @@ describe("bkit prs merge ship retry", () => {
   });
 });
 
+describe("bkit prs merge ship retry next route", () => {
+  const pinned = "a".repeat(40);
+  const moved = "b".repeat(40);
+  beforeEach(() => {
+    vi.stubEnv("BKIT_RUNTIME", "LOCAL");
+  });
+  afterEach(() => {
+    vi.unstubAllEnvs();
+  });
+
+  const open = (extra: Record<string, unknown> = {}) =>
+    pr({ headRefOid: pinned, mergeable: "MERGEABLE", ...extra });
+  /** The PR reads as `open`, then as `after` once the merge ran; `refused` fails the merge. */
+  function attempt(after: Record<string, unknown>, refused = true) {
+    for (const file of ["view-exit", "merge-exit", "view-after.json"]) {
+      fs.rmSync(path.join(fake, file), { force: true });
+    }
+    gh.view(open());
+    gh.viewAfterMerge(open(after));
+    if (refused) gh.exit("merge", 1);
+  }
+  const revalidating = { headRefOid: moved };
+  const integrating = { mergeable: "CONFLICTING" };
+
+  const row = (type: string, extra: Record<string, unknown> = {}) => ({
+    type,
+    workflow: "ship",
+    at: "2026-10-02T00:10:00Z",
+    ...extra,
+  });
+  const mergeRow = row("step-done", {
+    step: "ship-merge-pr",
+    status: "DONE",
+    parentSha: "p",
+    artifacts: [],
+  });
+  const refusalRow = row("ship-gate-refusal", { exitCode: 10 });
+  const grantRow = row("allowance-granted", { point: "ship.merge" });
+  /** A ship status log: an earlier run's arrivals, then this run with its frozen limit and rows. */
+  function mergeLog(max: number, rows: object[] = [], ask = true) {
+    const all = [
+      row("workflow-started", { at: "2026-10-01T00:00:00Z" }),
+      { ...mergeRow, at: "2026-10-01T00:10:00Z" },
+      { ...refusalRow, at: "2026-10-01T00:20:00Z" },
+      row("workflow-started", {
+        at: "2026-10-02T00:00:00Z",
+        limits: { "ship.merge": { ask, max } },
+      }),
+      ...rows,
+    ];
+    return statusLog(all);
+  }
+  const shipMerge = (file: string, ...extra: string[]) =>
+    run(repo(), [
+      "prs",
+      "merge",
+      "--number=7",
+      `--match-head=${pinned}`,
+      "--subject=feat(12-x): ship",
+      "--expect-merged",
+      "--ship-retry",
+      `--file=${file}`,
+      ...extra,
+    ]);
+
+  it("prs merge --ship-retry --file emits next and limitNext for merged, revalidate, integrate, ask, and failure", async () => {
+    const merged = { next: "merged", nextStep: null, limitNext: null };
+    attempt({ state: "MERGED", mergeCommit: { oid: "s" } }, false);
+    let r = await shipMerge(mergeLog(3));
+    expect(r.code, r.err).toBe(0);
+    expect(r.json).toMatchObject(merged);
+    // A used-up limit never turns a landed merge into a question, whatever the exit code.
+    attempt({ state: "MERGED", baseRefName: "main", mergeCommit: { oid: "s" } }, false);
+    r = await shipMerge(mergeLog(0, [refusalRow]));
+    expect(r.code).toBe(EXIT_BASE_NOT_DEV);
+    expect(r.json).toMatchObject(merged);
+
+    const within = { nextStep: null, limitNext: null, mergeRounds: 1, mergeMax: 3, mergeAsk: true };
+    for (const [code, after, next] of [
+      [9, revalidating, "step-9"],
+      [10, integrating, "step-3"],
+    ] as const) {
+      attempt(after);
+      r = await shipMerge(mergeLog(3));
+      expect(r.code, r.err).toBe(code);
+      expect(r.json).toMatchObject({ next, ...within });
+
+      for (const ask of [true, false]) {
+        attempt(after);
+        r = await shipMerge(mergeLog(1, [refusalRow], ask));
+        expect(r.code, r.err).toBe(code);
+        expect(r.json).toMatchObject({
+          next: "ask",
+          limitNext: next,
+          nextStep: null,
+          mergeRounds: 2,
+          mergeMax: 1,
+          mergeAsk: ask,
+        });
+      }
+    }
+
+    attempt({});
+    r = await shipMerge(mergeLog(3));
+    expect(r.code, r.err).toBe(7);
+    expect(r.json).toMatchObject({ route: "stop", next: "failure", nextStep: null });
+  });
+
+  it("prs merge --ship-retry counts the pending attempt and allowance-granted rows against ship.merge", async () => {
+    for (const [after, next] of [
+      [revalidating, "step-9"],
+      [integrating, "step-3"],
+    ] as const) {
+      attempt(after);
+      let r = await shipMerge(mergeLog(2, [mergeRow]));
+      expect(r.json).toMatchObject({ next, mergeRounds: 2, mergeMax: 2 });
+
+      attempt(after);
+      r = await shipMerge(mergeLog(2, [mergeRow, refusalRow]));
+      expect(r.json).toMatchObject({ next: "ask", limitNext: next, mergeRounds: 3, mergeMax: 2 });
+
+      attempt(after);
+      r = await shipMerge(mergeLog(2, [mergeRow, refusalRow, grantRow]));
+      expect(r.json).toMatchObject({ next, limitNext: null, mergeRounds: 3, mergeMax: 4 });
+    }
+  });
+
+  it("prs merge --ship-retry prints reconcileRequired and gate-refusal on revalidate, and next null on exit 80", async () => {
+    const reconcile = { reconcileRequired: true, revalidateReason: "gate-refusal" };
+    attempt(revalidating);
+    let r = await shipMerge(mergeLog(3));
+    expect(r.json).toMatchObject({ next: "step-9", ...reconcile });
+    attempt(revalidating);
+    r = await shipMerge(mergeLog(1, [refusalRow]));
+    expect(r.json).toMatchObject({ next: "ask", limitNext: "step-9", ...reconcile });
+
+    const unavailable = async (result: ReturnType<typeof run>) => {
+      const got = await result;
+      expect(got.code, got.err).toBe(80);
+      expect(got.json).toMatchObject({ next: null });
+    };
+    attempt({});
+    gh.exit("view", 4);
+    await unavailable(shipMerge(mergeLog(3)));
+    // Without --subject the title lookup returns before any merge is tried.
+    await unavailable(
+      run(repo(), [
+        "prs",
+        "merge",
+        "--number=7",
+        `--match-head=${pinned}`,
+        "--ship-retry",
+        `--file=${mergeLog(3)}`,
+      ]),
+    );
+    attempt({});
+    gh.exit("merge", 4);
+    await unavailable(shipMerge(mergeLog(3)));
+  });
+});
+
 describe("bkit prs merge", () => {
   const merge = (...extra: string[]) => run(repo(), ["prs", "merge", "--number=7", ...extra]);
   const mergeCall = () => gh.calls().find((c) => c.startsWith("pr merge")) ?? "";
diff --git a/.bkit/core/engine/commands/workflow/prs.ts b/.bkit/core/engine/commands/workflow/prs.ts
index a5afd6586..50cab6ddf 100644
--- a/.bkit/core/engine/commands/workflow/prs.ts
+++ b/.bkit/core/engine/commands/workflow/prs.ts
@@ -43,6 +43,7 @@ import {
   type RunContext,
 } from "../lib.js";
 import { fidProblem } from "./fids.js";
+import { shipMergeRoute } from "./counters.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { writeBodyFile } from "./tracker.js";
@@ -754,6 +755,38 @@ export function mergePr(cwd: string, o: MergeInput, log: (m: string) => void): M
   return classify(after.pr);
 }
 
+/**
+ * What ship does after `merge --ship-retry`. A retried refusal counts this attempt, whose
+ * `ship-merge-pr` row is not written yet.
+ */
+function mergeRoute(o: {
+  cwd: string;
+  file: string;
+  result: MergeResult;
+  log: (m: string) => void;
+}): Record<string, unknown> {
+  const fixed = (next: "merged" | "failure" | null) => ({ next, nextStep: null, limitNext: null });
+  const { code, out } = o.result;
+  if (out.state === "MERGED") return fixed("merged");
+  if (code === EXIT.USE_MCP) return fixed(null);
+  if (out.route !== "revalidate" && out.route !== "integrate") return fixed("failure");
+  const within = out.route === "revalidate" ? "step-9" : "step-3";
+  return {
+    ...shipMergeRoute({
+      cwd: o.cwd,
+      file: o.file,
+      within,
+      limitNext: within,
+      extraAttempts: 1,
+      log: o.log,
+    }),
+    nextStep: null,
+    ...(out.route === "revalidate"
+      ? { reconcileRequired: true, revalidateReason: "gate-refusal" }
+      : {}),
+  };
+}
+
 // ---------------------------------------------------------------------------
 // update-branch
 // ---------------------------------------------------------------------------
@@ -1278,7 +1311,7 @@ export const prsCommand: CommandSpec = {
     },
     merge: {
       summary:
-        "Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back.",
+        "Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back; with --ship-retry --file it prints next, nextStep and limitNext.",
       use: "workflow",
       flags: [
         {
@@ -1319,6 +1352,11 @@ export const prsCommand: CommandSpec = {
           type: "boolean",
           help: "exit 7 when the PR did not reach MERGED (default: report it, exit 0)",
         },
+        {
+          name: "file",
+          type: "string",
+          help: "with --ship-retry: status.jsonl, to print the next ship route against ship.merge",
+        },
       ],
       output: {
         merged: "the PR is MERGED",
@@ -1330,6 +1368,15 @@ export const prsCommand: CommandSpec = {
         failures: "0 when merged, else 1",
         route: "--ship-retry: merged | revalidate | integrate | stop",
         reason: "--ship-retry: the reread decision or refusal",
+        next: "--ship-retry --file: merged | step-9 | step-3 | ask | failure; null on exit 80; absent when the merge count cannot be read",
+        nextStep: "--ship-retry --file: null",
+        limitNext: "next = ask: the route a further allowance takes (step-9 | step-3)",
+        reconcileRequired: "--ship-retry --file, route revalidate: true",
+        revalidateReason: "--ship-retry --file, route revalidate: gate-refusal",
+        mergeRounds:
+          "revalidate / integrate: arrivals counted against ship.merge, this one included",
+        mergeMax: "revalidate / integrate: the ship.merge limit, allowances included",
+        mergeAsk: "revalidate / integrate: the ship.merge ask setting, false when headless",
       },
       exitCodes: {
         [EXIT_GH_FAILED]: "gh could not read the PR",
@@ -1350,6 +1397,7 @@ export const prsCommand: CommandSpec = {
         if (parsed !== undefined && !parsed.ok)
           throw new CommandError(EXIT.USAGE, "merge facts JSON is unreadable");
         const facts = parsed?.ok ? parsed.value : undefined;
+        const file = ctx.flags.shipRetry === true ? str(ctx.flags.file) : undefined;
         let subject = str(ctx.flags.subject);
         if (subject === undefined) {
           const candidate =
@@ -1364,6 +1412,7 @@ export const prsCommand: CommandSpec = {
               : probePr(ctx.cwd, { number, state: "open", repo: str(ctx.flags.ownerRepo) });
           if (pr.kind === "unavailable") {
             ctx.log(`${pr.message} — merge through merge_pull_request`);
+            if (file !== undefined) ctx.emit({ next: null });
             return EXIT.USE_MCP;
           }
           if (pr.kind === "failed" || !pr.pr) {
@@ -1387,7 +1436,12 @@ export const prsCommand: CommandSpec = {
           },
           ctx.log,
         );
-        ctx.emit(r.out);
+        ctx.emit({
+          ...r.out,
+          ...(file === undefined
+            ? {}
+            : mergeRoute({ cwd: ctx.cwd, file, result: r, log: ctx.log })),
+        });
         if (r.code !== EXIT.OK) return r.code;
         return ctx.flags.expectMerged === true && !r.out.merged ? EXIT_NOT_MERGED : EXIT.OK;
       },
diff --git a/.bkit/core/engine/commands/workflow/runs.test.ts b/.bkit/core/engine/commands/workflow/runs.test.ts
index ca0fc5704..7b2dcc6fd 100644
--- a/.bkit/core/engine/commands/workflow/runs.test.ts
+++ b/.bkit/core/engine/commands/workflow/runs.test.ts
@@ -1976,6 +1976,253 @@ describe("bkit runs gate", () => {
     });
   });
 
+  /** A ship status log: one run, `refusals` earlier refused arrivals, and its frozen limit. */
+  function mergeLog(refusals = 0, limit?: { ask: boolean; max: number }): string {
+    const file = path.join(tmp(), "status.jsonl");
+    const rows = [
+      {
+        type: "workflow-started",
+        workflow: "ship",
+        at: "2026-10-01T00:00:00Z",
+        // An undefined limit is dropped from the row: the run froze none.
+        limits: { "ship.merge": limit },
+      },
+      ...Array.from({ length: refusals }, (_, i) => ({
+        type: "ship-gate-refusal",
+        workflow: "ship",
+        at: `2026-10-01T00:0${i + 1}:00Z`,
+        exitCode: 10,
+      })),
+    ];
+    fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
+    return file;
+  }
+  /** `freshBaseFixture().run` passes its own `--fid`, so it takes `logged` alone. */
+  const logged = (file: string) => [`--file=${file}`, `--record=${file}`];
+  const recording = (file: string) => [...logged(file), "--fid=7-x"];
+
+  /** Red CI whose only failed step `bkit:generate` fixes. */
+  function regenerableRed(): string {
+    fixtureRun("stale-register", { status: "completed", conclusion: "failure" }, [
+      {
+        name: "bkit-tests-static",
+        status: "completed",
+        conclusion: "failure",
+        steps: [{ name: "Check Capability Register", conclusion: "failure" }],
+      },
+      capstone("completed", "failure"),
+    ]);
+    return "stale-register";
+  }
+
+  /** A PR head one source commit past the validated head, for exit 17. */
+  function codePastValidated() {
+    const f = freshBaseFixture();
+    fs.writeFileSync(path.join(f.cwd, "late.ts"), "export const late = true;\n");
+    gitIn(f.cwd, "add", "late.ts");
+    gitIn(f.cwd, "commit", "-qm", "feat: late code");
+    f.configurePr("example/example", gitIn(f.cwd, "rev-parse", "HEAD"));
+    return f;
+  }
+
+  it("runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes", async () => {
+    env({ BKIT_RUNTIME: "LOCAL" });
+    fixtureGh();
+    const routed = {
+      mergeRounds: 1,
+      mergeMax: 3,
+      mergeAsk: false,
+      limitNext: null,
+      nextStep: null,
+    };
+    const terminal = { next: "failure", nextStep: null, limitNext: null };
+
+    let r = await gate(tmp(), "--head=green-capstone", ...recording(mergeLog()));
+    expect(r.code).toBe(0);
+    expect(r.json).toMatchObject({ next: "merge", nextStep: null, limitNext: null });
+    r = await gate(tmp(), "--head=green-capstone", `--file=${mergeLog()}`);
+    expect(r.json).toMatchObject({ next: "merge" });
+
+    for (const [code, args] of [
+      [10, ["--head=conflicting-no-run"]],
+      [11, ["--head=in-progress"]],
+      [14, ["--head=superseded-green-target", "--branch=feat/superseded"]],
+    ] as const) {
+      r = await gate(tmp(), ...args, ...recording(mergeLog()));
+      expect(r.code, String(code)).toBe(code);
+      expect(r.json, String(code)).toMatchObject({
+        next: "step-9",
+        revalidateReason: "gate-refusal",
+        ...routed,
+      });
+    }
+
+    for (const [code, head, nextStep] of [
+      [13, "no-capstone", null],
+      [15, "cancelled", null],
+      [12, "failed", "/bkit-debug 7-x"],
+    ] as const) {
+      r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog()));
+      expect(r.code, String(code)).toBe(code);
+      expect(r.json, String(code)).toMatchObject({ ...terminal, nextStep });
+    }
+
+    const skipping = tmp();
+    fs.writeFileSync(
+      path.join(skipping, "package.json"),
+      JSON.stringify({ bkit: { testing: { ciRequired: ["test"] } } }),
+    );
+    r = await gate(skipping, "--head=skipped-lane", ...recording(mergeLog()));
+    expect(r.code).toBe(16);
+    expect(r.json).toMatchObject(terminal);
+
+    env({ BKIT_FAKE_GH_API_ERROR: "1" });
+    r = await gate(tmp(), "--head=green-capstone", ...recording(mergeLog()));
+    expect(r.code).toBe(20);
+    expect(r.json).toMatchObject(terminal);
+    env({ BKIT_FAKE_GH_API_ERROR: undefined });
+
+    const head = regenerableRed();
+    r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog()));
+    expect(r.code).toBe(12);
+    expect(r.json).toMatchObject({ next: "regenerate", ...routed });
+    // The arrival that reaches the limit is still within it; the next one is not.
+    r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog(2)));
+    expect(r.json).toMatchObject({ next: "regenerate", mergeRounds: 3, mergeMax: 3 });
+    r = await gate(tmp(), `--head=${head}`, ...recording(mergeLog(3)));
+    expect(r.code).toBe(12);
+    expect(r.json).toMatchObject({
+      next: "ask",
+      limitNext: "sub-step-1",
+      nextStep: "/bkit-debug 7-x",
+      mergeRounds: 4,
+      mergeMax: 3,
+    });
+
+    for (const extra of [[], [`--record=${mergeLog()}`, "--capstone-only"]]) {
+      r = await gate(tmp(), "--head=conflicting-no-run", ...extra);
+      expect(r.code).toBe(10);
+      expect(r.json).not.toHaveProperty("next");
+      expect(r.json).not.toHaveProperty("mergeRounds");
+    }
+
+    const stale = freshBaseFixture();
+    stale.advance();
+    r = await stale.run("--fresh-base", ...logged(mergeLog()));
+    expect(r.code, r.err).toBe(19);
+    expect(r.json).toMatchObject({ next: "step-3", ...routed });
+
+    const late = codePastValidated();
+    r = await late.run(...logged(mergeLog()));
+    expect(r.code, r.err).toBe(17);
+    expect(r.json).toMatchObject({ next: "step-3", reconcileRequired: true, ...routed });
+
+    prThenFixtureGh(openPr({ title: "feat(7-x): thing [skip ci]" }));
+    r = await gate(tmp(), "--pr=7", ...recording(mergeLog()));
+    expect(r.code).toBe(18);
+    expect(r.json).toMatchObject(terminal);
+  });
+
+  const slow = { timeout: localLimit(30_000) };
+  it(
+    "runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless",
+    slow,
+    async () => {
+      for (const [runtime, ask, mergeAsk] of [
+        ["LOCAL", true, true],
+        ["LOCAL", false, false],
+        ["GITHUB_ACTION", true, false],
+      ] as const) {
+        env({ BKIT_RUNTIME: runtime });
+        const label = `${runtime} ask=${String(ask)}`;
+        const used = () => recording(mergeLog(1, { ask, max: 1 }));
+        const asked = { next: "ask", mergeRounds: 2, mergeMax: 1, mergeAsk };
+        fixtureGh();
+        for (const [code, args] of [
+          [10, ["--head=conflicting-no-run"]],
+          [11, ["--head=in-progress"]],
+          [14, ["--head=superseded-green-target", "--branch=feat/superseded"]],
+        ] as const) {
+          const r = await gate(tmp(), ...args, ...used());
+          expect(r.code, label).toBe(code);
+          expect(r.json, `${label} ${code}`).toMatchObject({
+            ...asked,
+            limitNext: "step-9",
+            revalidateReason: "gate-refusal",
+            nextStep: null,
+          });
+        }
+        const red = await gate(tmp(), `--head=${regenerableRed()}`, ...used());
+        expect(red.code, label).toBe(12);
+        expect(red.json, label).toMatchObject({
+          ...asked,
+          limitNext: "sub-step-1",
+          nextStep: "/bkit-debug 7-x",
+        });
+
+        const stale = freshBaseFixture();
+        stale.advance();
+        const file = () => logged(mergeLog(1, { ask, max: 1 }));
+        const behind = await stale.run("--fresh-base", ...file());
+        expect(behind.code, label).toBe(19);
+        expect(behind.json, label).toMatchObject({ ...asked, limitNext: "step-3", nextStep: null });
+
+        const late = await codePastValidated().run(...file());
+        expect(late.code, label).toBe(17);
+        expect(late.json, label).toMatchObject({
+          ...asked,
+          limitNext: "step-3",
+          reconcileRequired: true,
+          nextStep: null,
+        });
+      }
+    },
+  );
+
+  it("exit 80 prints next null from runs gate and runs revalidate, and an unreadable PR head prints failure with no refusal row", async () => {
+    env({ BKIT_RUNTIME: "LOCAL" });
+    const file = mergeLog();
+    const before = fs.readFileSync(file, "utf-8");
+    prThenFixtureGh(null);
+    let r = await gate(tmp(), "--pr=7", ...recording(file));
+    expect(r.code).toBe(20);
+    expect(r.json).toMatchObject({ next: "failure", nextStep: null, limitNext: null });
+    expect(fs.readFileSync(file, "utf-8")).toBe(before);
+
+    const revalidate = () =>
+      cli(tmp(), [
+        "revalidate",
+        "--pr=7",
+        "--branch=feat/7-x",
+        "--month=202610",
+        "--fid=7-x",
+        "--repo=example/example",
+        "--entry-head=a",
+        "--code-head=a",
+        `--file=${file}`,
+      ]);
+    fakeGhBin({ "pr-view": "EXIT:4" });
+    r = await revalidate();
+    expect(r.code).toBe(80);
+    expect(r.json).toMatchObject({ next: null });
+    fakeGhBin({
+      "pr-view": JSON.stringify(openPr({ headRefOid: "moved-head" })),
+      "repo-view": "example/example",
+      "run-list": "EXIT:4",
+    });
+    r = await revalidate();
+    expect(r.code).toBe(80);
+    expect(r.json).toMatchObject({ next: null });
+
+    env({ PATH: tmp() });
+    for (const args of [["--head=green-capstone"], ["--pr=7"]]) {
+      r = await gate(tmp(), ...args, ...recording(file));
+      expect(r.code, args[0]).toBe(80);
+      expect(r.json, args[0]).toMatchObject({ next: null });
+    }
+    expect(fs.readFileSync(file, "utf-8")).toBe(before);
+  });
+
   describe("--validated carry-forward (17)", { timeout: localLimit(20_000) }, () => {
     /** Tags double as fixture SHAs: green-capstone / failed are the validated commit. */
     const carryTemplate = repoTemplates((repo) => {
@@ -3603,6 +3850,50 @@ describe("bkit runs revalidate", () => {
     expect(fs.readFileSync(file, "utf-8")).toBe("");
   });
 
+  it("runs revalidate exit 21 emits next and limitNext against ship.merge limit", async () => {
+    const limit = { ask: true, max: 1 };
+    for (const [runtime, refusals, frozen, expected] of [
+      ["LOCAL", 0, undefined, { next: "step-3", limitNext: null, mergeRounds: 1, mergeMax: 3 }],
+      ["LOCAL", 0, limit, { next: "step-3", limitNext: null, mergeRounds: 1, mergeAsk: true }],
+      ["LOCAL", 1, limit, { next: "ask", limitNext: "step-3", mergeRounds: 2, mergeAsk: true }],
+      [
+        "GITHUB_ACTION",
+        1,
+        limit,
+        { next: "ask", limitNext: "step-3", mergeRounds: 2, mergeAsk: false },
+      ],
+    ] as const) {
+      env({ BKIT_RUNTIME: runtime });
+      const { cwd, code, file } = shipRepo();
+      const rows = [
+        {
+          type: "workflow-started",
+          workflow: "ship",
+          at: "2026-10-01T00:00:00Z",
+          // An undefined limit is dropped from the row: the run froze none.
+          limits: { "ship.merge": frozen },
+        },
+        ...Array.from({ length: refusals }, () => ({
+          type: "ship-gate-refusal",
+          workflow: "ship",
+          at: "2026-10-01T00:01:00Z",
+          exitCode: 21,
+        })),
+      ];
+      fs.writeFileSync(file, rows.map((row) => JSON.stringify(row)).join("\n") + "\n");
+      prThenFixtureGh(openPr({ headRefOid: "moved-head" }));
+      const r = await revalidate(
+        cwd,
+        `--entry-head=${code}`,
+        `--code-head=${code}`,
+        `--file=${file}`,
+        "--require-reconciled",
+      );
+      expect(r.code, r.err).toBe(21);
+      expect(r.json).toMatchObject({ reconcileRequired: true, nextStep: null, ...expected });
+    }
+  });
+
   it("exits 1 when the PR head cannot be read, 80 when gh needs auth", async () => {
     const { cwd, code, file } = shipRepo();
     prThenFixtureGh(null);
diff --git a/.bkit/core/engine/commands/workflow/runs.ts b/.bkit/core/engine/commands/workflow/runs.ts
index 055fdda9e..954187062 100644
--- a/.bkit/core/engine/commands/workflow/runs.ts
+++ b/.bkit/core/engine/commands/workflow/runs.ts
@@ -67,6 +67,7 @@ import { FID_PATTERNS, fromBranch, fromMarker, issueIdOf, readIssueTracker } fro
 import type { IssueTracker } from "../../install/manifest.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { fetchRemoteRef, pushBranch } from "./branches.js";
+import { shipMergeRoute } from "./counters.js";
 import {
   activeRecord,
   appendRecordCommit,
@@ -2382,8 +2383,55 @@ function logResolvedPrRepo(
   }
 }
 
+/** What ship does after a gate result; the `ship.merge` limit bounds the retried refusals. */
+function gateRoute(o: {
+  cwd: string;
+  file: string;
+  code: number;
+  regenerable: boolean;
+  fid: string | undefined;
+  log: (m: string) => void;
+}): Record<string, unknown> {
+  const fixed = (next: "merge" | "failure" | null, nextStep: string | null = null) => ({
+    next,
+    nextStep,
+    limitNext: null,
+  });
+  const debug = o.fid === undefined ? null : `/bkit-debug ${o.fid}`;
+  const bounded = (
+    within: "step-3" | "step-9" | "regenerate",
+    limitNext: "step-3" | "step-9" | "sub-step-1",
+  ) => shipMergeRoute({ cwd: o.cwd, file: o.file, within, limitNext, log: o.log });
+  switch (o.code) {
+    case EXIT.OK:
+      return fixed("merge");
+    case EXIT.USE_MCP:
+      return fixed(null);
+    case GATE.NO_RUN:
+    case GATE.IN_PROGRESS:
+    case GATE.SUPERSEDED:
+      return {
+        ...bounded("step-9", "step-9"),
+        nextStep: null,
+        revalidateReason: "gate-refusal",
+      };
+    case GATE.FAILED: {
+      if (!o.regenerable) return fixed("failure", debug);
+      const route = bounded("regenerate", "sub-step-1");
+      return { ...route, nextStep: route.next === "ask" ? debug : null };
+    }
+    case GATE.NOT_BOOKKEEPING:
+      return { ...bounded("step-3", "step-3"), nextStep: null, reconcileRequired: true };
+    case GATE.STALE_BASE:
+      return { ...bounded("step-3", "step-3"), nextStep: null };
+    default:
+      return fixed("failure");
+  }
+}
+
 async function runGate(ctx: RunContext): Promise<number> {
   const f = ctx.flags;
+  const routed = (f.record !== undefined || f.file !== undefined) && f.capstoneOnly !== true;
   const month = str(f.month);
   const fid = str(f.fid);
   if (month !== undefined && !/^[0-9]{6}$/.test(month))
@@ -2527,6 +2575,7 @@ async function runGate(ctx: RunContext): Promise<number> {
         : probePr(ctx.cwd, { number: prNumber, state: "open", repo: str(f.repo) });
     if (pr.kind === "unavailable") {
       ctx.log(pr.message);
+      if (routed) ctx.emit({ next: null });
       return EXIT.USE_MCP;
     }
     const info = pr.kind === "ok" ? pr.pr : undefined;
@@ -2542,6 +2591,7 @@ async function runGate(ctx: RunContext): Promise<number> {
         head: null,
         mergeHead: null,
         reason: "PR unreadable",
+        ...(routed ? { next: "failure", nextStep: null, limitNext: null } : {}),
       });
       return GATE.API_ERROR;
     }
@@ -2803,6 +2853,16 @@ async function runGate(ctx: RunContext): Promise<number> {
           verifyingRunUrl: verifyingRun?.html_url ?? null,
         }
       : {}),
+    ...(routed
+      ? gateRoute({
+          cwd: ctx.cwd,
+          file: recordFile ?? String(f.file),
+          code: r.code,
+          regenerable: r.regenerable,
+          fid: str(f.fid),
+          log: ctx.log,
+        })
+      : {}),
   });
   return r.code;
 }
@@ -2828,6 +2888,7 @@ async function runRevalidate(ctx: RunContext): Promise<number> {
   const pr = probePr(ctx.cwd, { number: String(f.pr), state: "open", repo: repoFlag });
   if (pr.kind === "unavailable") {
     ctx.log(pr.message);
+    ctx.emit({ next: null });
     return EXIT.USE_MCP;
   }
   logResolvedPrRepo(str(f.repo), String(f.pr), pr.kind === "ok" ? pr.pr : undefined, ctx.log);
@@ -2868,6 +2929,14 @@ async function runRevalidate(ctx: RunContext): Promise<number> {
       probe: null,
       dispatched: false,
       wait: null,
+      nextStep: null,
+      ...shipMergeRoute({
+        cwd: ctx.cwd,
+        file: status,
+        within: "step-3",
+        limitNext: "step-3",
+        log: ctx.log,
+      }),
     });
     return 21;
   }
@@ -2886,6 +2955,7 @@ async function runRevalidate(ctx: RunContext): Promise<number> {
     dispatched: false,
     wait: null,
   };
+  const mcpRoute = (code: number) => (code === EXIT.USE_MCP ? { next: null } : {});
   if (validated !== entry || reason === "gate-refusal") {
     out.revalidated = true;
     // Probe first: a run may already exist at this head; dispatch only on none.
@@ -2895,7 +2965,7 @@ async function runRevalidate(ctx: RunContext): Promise<number> {
       d,
     );
     if (probe.code !== EXIT.OK) {
-      ctx.emit({ ...out, probe: probe.out });
+      ctx.emit({ ...out, probe: probe.out, ...mcpRoute(probe.code) });
       return probe.code;
     }
     if (probe.out.dispatched === true) {
@@ -2926,7 +2996,7 @@ async function runRevalidate(ctx: RunContext): Promise<number> {
       wait: wait.out,
     });
     if (wait.code !== EXIT.OK) {
-      ctx.emit(out);
+      ctx.emit({ ...out, ...mcpRoute(wait.code) });
       return wait.code;
     }
   }
@@ -3373,7 +3443,7 @@ export const runsCommand: CommandSpec = {
     },
     gate: {
       summary:
-        "Ship merge gate: the capstone job present and green at the head (exit 0), or why not.",
+        "Ship merge gate: the capstone job present and green at the head (exit 0), or why not; with --record or --file it prints next, nextStep and limitNext.",
       use: "workflow",
       flags: [
         {
@@ -3475,6 +3545,14 @@ export const runsCommand: CommandSpec = {
         skippedLanes: "lanes that concluded skipped (reported, refuse only when required)",
         nonBookkeepingPaths: "paths past --validated outside the allow-list (code 17)",
         reason: "why — the refusal or pass line",
+        next: "with --record or --file and no --capstone-only: merge | step-3 | step-9 | regenerate | ask | failure; null on exit 80; absent when the merge count cannot be read",
+        nextStep: "/bkit-debug {--fid} for red CI that ship cannot regenerate, else null",
+        limitNext: "next = ask: the route a further allowance takes (step-3 | step-9 | sub-step-1)",
+        reconcileRequired: "true on exit 17",
+        revalidateReason: "gate-refusal on exit 10, 11 and 14",
+        mergeRounds: "arrivals counted against ship.merge (bounded refusals)",
+        mergeMax: "the ship.merge limit, allowances included (bounded refusals)",
+        mergeAsk: "the ship.merge ask setting, false when headless (bounded refusals)",
       },
       exitCodes: {
         [GATE.NO_RUN]: "no run of the CI workflow at the head",
@@ -3497,7 +3575,7 @@ export const runsCommand: CommandSpec = {
     },
     revalidate: {
       summary:
-        "Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete.",
+        "Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete; on exit 21 it prints next, nextStep and limitNext.",
       use: "workflow",
       flags: [
         {
@@ -3548,6 +3626,12 @@ export const runsCommand: CommandSpec = {
         probe: "the presence probe's wait result, or null",
         dispatched: "the probe found no run and dispatched one",
         wait: "the completion wait's result, or null",
+        next: "exit 21: step-3 | ask (absent when the merge count cannot be read); null on exit 80",
+        nextStep: "exit 21: null",
+        limitNext: "exit 21 with next = ask: step-3, else null",
+        mergeRounds: "exit 21: arrivals counted against ship.merge",
+        mergeMax: "exit 21: the ship.merge limit, allowances included",
+        mergeAsk: "exit 21: the ship.merge ask setting, false when headless",
       },
       exitCodes: {
         [EXIT_TRIGGER_FAILED]: "no run and gh workflow run failed",
diff --git a/.bkit/core/engine/commands/workflow/tracker.ts b/.bkit/core/engine/commands/workflow/tracker.ts
index 9409f4550..32b9b79cc 100644
--- a/.bkit/core/engine/commands/workflow/tracker.ts
+++ b/.bkit/core/engine/commands/workflow/tracker.ts
@@ -900,6 +900,37 @@ function isTerminal(tracker: "github" | "linear" | "jira", state: string, catego
   return category === "done";
 }
 
+/**
+ * Whether the issue is finished, from its state alone. Throws `TrackerError` when the
+ * state cannot be read, so a caller never takes a failed read for an answer.
+ */
+export async function issueClosed(t: TrackerTarget): Promise<boolean> {
+  if (t.issue === null || t.tracker === "none") throw new TrackerError("not-found", "no issue");
+  let state = "";
+  let category = "";
+  if (t.tracker === "github") {
+    const path = `repos/${t.ownerRepo}/issues/${t.issue}`;
+    state = gh(t, ["api", path, "--jq", ".state"]).trim();
+  } else if (t.tracker === "linear") {
+    const data = await linearGql("query($id: String!) { issue(id: $id) { state { type } } }", {
+      id: t.issue,
+    });
+    category = str(asRecord(asRecord(data.issue).state).type);
+  } else {
+    const raw = await JiraSession.open().call(JIRA_TOOLS.getIssue, {
+      cloudId: jiraSite(t),
+      issueIdOrKey: t.issue,
+      view: "evidence",
+    });
+    const status = asRecord(asRecord(asRecord(raw).fields).status);
+    category = str(asRecord(status.statusCategory).key);
+  }
+  if (state === "" && category === "") {
+    throw new TrackerError("not-found", `${t.tracker}: ${t.issue} has no readable state`);
+  }
+  return isTerminal(t.tracker, state, category);
+}
+
 // ADF nodes whose children are inline text; every other node's children are blocks, one per line.
 const ADF_INLINE = new Set(["paragraph", "heading", "codeBlock", "mediaSingle"]);
 
diff --git a/.bkit/core/engine/install/cloud-env.integration.test.ts b/.bkit/core/engine/install/cloud-env.integration.test.ts
index a724e085f..5c289cb2e 100644
--- a/.bkit/core/engine/install/cloud-env.integration.test.ts
+++ b/.bkit/core/engine/install/cloud-env.integration.test.ts
@@ -15,9 +15,12 @@ import { afterEach, beforeEach, describe, expect, it } from "vitest";
 import {
   BKIT_SHIPPED_NETWORK_DOMAINS,
   renderCloudContextFetchProvision,
+  writeAntigravityCloudDoc,
+  writeClaudeCloudDoc,
   writeCodexCloudDoc,
 } from "./cloud-env";
 import { BKIT_EGRESS_SOURCES } from "../shared/egress";
+import { getTemplatesRoot } from "../shared/package-roots";
 import { requireTsx } from "../../../../vitest.tsx-bin";
 import { localLimit } from "../../../../vitest.timeout-budget";
 
@@ -227,6 +230,40 @@ describe("cloud install script pieces, run by bash", () => {
     expect(read(".bkit/.unavailable")).toBe("fails-first: exit 1\nfails-last: no docker CLI\n");
   });
 
+  it.each([
+    ["Claude", writeClaudeCloudDoc, ".claude/bkit-cloud.md"],
+    ["Codex", writeCodexCloudDoc, ".codex/bkit-cloud.md"],
+    ["Antigravity", writeAntigravityCloudDoc, ".agents/plugins/bkit/bkit-cloud.md"],
+  ])(
+    "%s: the graphify template's recipe installs for a root and a non-root user",
+    (_h, write, rel) => {
+      const template = path.join(getTemplatesRoot(), "context", "bkit-graphify.md");
+      writeFile(".agents/context.md", `<!-- bkit:end -->\n${fs.readFileSync(template, "utf-8")}`);
+      write(tmpDir, { DEFAULT_BRANCH: "main", PROJECT_NAME: "p", REPO_SLUG: "o/p" });
+      const region = renderCloudContextFetchProvision(tmpDir);
+      expect(region).toContain("bkit_provision 'graphify' bkit_provision_1");
+      expect(read(rel)).toContain(region);
+
+      writeFile("bin/id", '#!/bin/sh\necho "$TEST_UID"\n', 0o755);
+      writeFile("bin/uv", '#!/bin/sh\necho "uv dir=$UV_TOOL_DIR $1 $2"\n', 0o755);
+      writeFile("bin/chmod", '#!/bin/sh\necho "chmod $*"\n', 0o755);
+      const run = (uid: string) =>
+        bash(`set -euo pipefail\n${region}`, {
+          PATH: `${path.join(tmpDir, "bin")}:/usr/bin:/bin`,
+          HOME: tmpDir,
+          REPO_ROOT: tmpDir,
+          TEST_UID: uid,
+        });
+      const user = run("1000");
+      expect(user.status, user.stderr).toBe(0);
+      expect(user.stderr).toBe("uv dir= tool install\n");
+      expect(run("0").stderr).toBe(
+        "uv dir=/opt/uv-tools tool install\nchmod -R a+rX /opt/uv-tools\n",
+      );
+      expect(fs.existsSync(path.join(tmpDir, ".bkit/.unavailable"))).toBe(false);
+    },
+  );
+
   it("writes no failure file without REPO_ROOT, and clears it when every block succeeds", () => {
     writeFile(".agents/context.md", "<!-- bkit:end -->\n" + block("bad", "exit 1"));
     const closing = 'echo "done${BKIT_UNAVAILABLE:+ — UNAVAILABLE: $BKIT_UNAVAILABLE}"';
diff --git a/.bkit/core/engine/install/cloud-env.test.ts b/.bkit/core/engine/install/cloud-env.test.ts
index 845c26f1d..12cd6dd0a 100644
--- a/.bkit/core/engine/install/cloud-env.test.ts
+++ b/.bkit/core/engine/install/cloud-env.test.ts
@@ -1526,10 +1526,14 @@ describe("toolchain install folder", () => {
     const log = path.join(tmpDir, "tar.log");
     const home = path.join(tmpDir, "home");
     fs.mkdirSync(home, { recursive: true });
-    for (const tool of ["curl", "sha256sum", "chmod", "install", "rm", "tar"]) {
-      write(`stubs/${tool}`, `#!/bin/bash\n${tool === "tar" ? 'echo "$*" >> "$LOG"' : "exit 0"}\n`);
+    const stub = (tool: string, body: string): void => {
+      write(`stubs/${tool}`, `#!/bin/bash\n${body}\n`);
       fs.chmodSync(path.join(bin, tool), 0o755);
-    }
+    };
+    for (const tool of ["curl", "chmod", "install", "rm"]) stub(tool, "exit 0");
+    stub("tar", 'echo "$*" >> "$LOG"');
+    // The script pipes into sha256sum: a stub that exits unread can kill the writer with SIGPIPE.
+    stub("sha256sum", "cat > /dev/null");
     const script = extractCloudToolchainScript().replaceAll("/usr/local", system);
     const run = spawnSync("bash", ["-c", `set -euo pipefail\n${script}\necho "PATH=$PATH"`], {
       cwd: tmpDir,
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index cc0a8e323..c5923cd0c 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -1037,6 +1037,7 @@ const SHIPPED_AWAKE_HASHES: readonly string[] = [
   "a686bf75700f2ff54de2cedd3b7afc943774da40a68c243b9911bc435742f434",
   "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
   "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
+  "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
 ];
 
 // The machine-lock script runs a command holding its own tests lock under
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 6202c2b75..df2c56bc7 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -54,7 +54,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`; `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry` apply them and print `next`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -614,13 +614,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
    Route:
-   - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+   - **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+     - **If** `next` = step-3 → Step 3.
+     - **If** `next` = ask → **Merge Question**.
+     - **Else** (no `next`) → **Failure Path**.
    - **If** exit 0 → continue with the next instruction.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
@@ -648,62 +645,39 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```bash
    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
    ```
-   Route:
-   - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
-   - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+   Hold each of these fields that is printed and not null: `nextStep` as `NEXT_STEP`, `limitNext` as `LIMIT_NEXT`, `reconcileRequired` as `RECONCILE_REQUIRED`, `revalidateReason` as `REVALIDATE_REASON`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`.
+   Route on the printed `next`:
+   - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+   - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+     "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
      ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
-     - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-   - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+     Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+     - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
        ```bash
-       "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+       BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
        ```
-       Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
-       - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 
-         ```bash
-         BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
-         ```
+       Route:
+       - **If** exit 81 → end turn, re-run this block.
+       - **If** exit 0 → continue with the next instruction.
+       - **Else** → **Failure Path**.
 
-         Route:
-         - **If** exit 81 → end turn, re-run this block.
-         - **If** exit 0 → continue with the next instruction.
-         - **Else** → **Failure Path**.
+       Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 
-         Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
-
-       - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
-     - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-   - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+     - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+   - **If** `next` = ask (a used-up limit) → **Merge Question**.
+   - **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+   - **Else** (no `next` printed, outside exit 80) → **Failure Path**.
 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired:
    ```bash
-   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
@@ -711,9 +685,9 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
        ```bash
-       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
        ```
-     - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+     - Hold the same fields as the gh-backed result → sub-step 3.
    - **Else** → **Failure Path**.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
@@ -721,28 +695,16 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `attempt` as `MERGE_ATTEMPT`.
 4. Route:
-   - **If** `state` = MERGED → Step 11.
-   - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
-     - **If** exit 0 → Step 9.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+   - **If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+   - **If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+   - **If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+   - **If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+   - **Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 
 ### 🔒 Gate 10 — Merge Gate + Merge PR
 
 - [ ] Merge gate asserted (`runs gate`)
-- [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+- [ ] The printed `next` followed (`runs gate`, `prs merge`)
 - [ ] Used-up merge step sent to the **Merge Question**
 - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 - [ ] PR merge attempted (`prs merge`)
@@ -752,7 +714,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Merge Question
 
-Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held: `step-3` is Step 3, `step-9` is Step 9, and `sub-step-1` is Step 10 sub-step 1, which routes the red CI run again). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
    - **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 35f345cde..a8270cbce 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -80,7 +80,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`; `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry` apply them and print `next`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -695,13 +695,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
    Route:
-   - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+   - **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+     - **If** `next` = step-3 → Step 3.
+     - **If** `next` = ask → **Merge Question**.
+     - **Else** (no `next`) → **Failure Path**.
    - **If** exit 0 → continue with the next instruction.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
@@ -729,56 +726,33 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```bash
    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
    ```
-   Route:
-   - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
-   - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+   Hold each of these fields that is printed and not null: `nextStep` as `NEXT_STEP`, `limitNext` as `LIMIT_NEXT`, `reconcileRequired` as `RECONCILE_REQUIRED`, `revalidateReason` as `REVALIDATE_REASON`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`.
+   Route on the printed `next`:
+   - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+   - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+     "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
      ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
-     - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-   - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+     Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+     - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
        ```bash
-       "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+       BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
        ```
-       Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
-       - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 
-         ```bash
-         BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
-         ```
+       Route:
+       - **If** exit 81 → end turn, re-run this block.
+       - **If** exit 0 → continue with the next instruction.
+       - **Else** → **Failure Path**.
 
-         Route:
-         - **If** exit 81 → end turn, re-run this block.
-         - **If** exit 0 → continue with the next instruction.
-         - **Else** → **Failure Path**.
+       Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 
-         Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
-
-       - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
-     - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-   - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+     - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+   - **If** `next` = ask (a used-up limit) → **Merge Question**.
+   - **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+   - **Else** (no `next` printed, outside exit 80) → **Failure Path**.
 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired<!-- bkit:tracker true start --> or `ISSUE_ID` is empty<!-- bkit:tracker true end -->:
    <!-- bkit:tracker true start -->
    **Skip if** `ISSUE_ID` empty. Re-read the issue:
@@ -788,10 +762,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
    <!-- bkit:tracker true end -->
    ```bash
-   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
@@ -799,9 +773,9 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
        ```bash
-       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
        ```
-     - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+     - Hold the same fields as the gh-backed result → sub-step 3.
    - **Else** → **Failure Path**.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
@@ -809,28 +783,16 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `attempt` as `MERGE_ATTEMPT`.
 4. Route:
-   - **If** `state` = MERGED → Step 11.
-   - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
-     - **If** exit 0 → Step 9.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+   - **If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+   - **If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+   - **If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+   - **If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+   - **Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 
 ### 🔒 Gate 10 — Merge Gate + Merge PR
 
 - [ ] Merge gate asserted (`runs gate`)
-- [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+- [ ] The printed `next` followed (`runs gate`, `prs merge`)
 - [ ] Used-up merge step sent to the **Merge Question**
 - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 - [ ] PR merge attempted (`prs merge`)
@@ -840,7 +802,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Merge Question
 
-Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held: `step-3` is Step 3, `step-9` is Step 9, and `sub-step-1` is Step 10 sub-step 1, which routes the red CI run again). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
    - **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 4f7c48fe1..b6f2bf0df 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -1,3 +1,62 @@
+{"schema":3,"ts":1798579879808,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":1}
+{"schema":3,"ts":1798579887356,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":2,"lastConfirmed":1798579887356}
+{"schema":3,"ts":1798580183995,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":3,"lastConfirmed":1798580183995}
+{"schema":3,"ts":1798580456509,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":4,"lastConfirmed":1798580456509}
+{"schema":3,"ts":1798580663763,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":5,"lastConfirmed":1798580663763}
+{"schema":3,"ts":1798582579081,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":6,"lastConfirmed":1798582579081}
+{"schema":3,"ts":1798582761170,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":7,"lastConfirmed":1798582761170}
+{"schema":3,"ts":1798583064114,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":8,"lastConfirmed":1798583064114}
+{"schema":3,"ts":1798583440545,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":9,"lastConfirmed":1798583440545}
+{"schema":3,"ts":1798583913664,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":10,"lastConfirmed":1798583913664}
+{"schema":3,"ts":1798584310012,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":11,"lastConfirmed":1798584310012}
+{"schema":3,"ts":1798586694275,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":12,"lastConfirmed":1798586694275}
+{"schema":3,"ts":1798586937591,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":13,"lastConfirmed":1798586937591}
+{"schema":3,"ts":1798588314928,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":14,"lastConfirmed":1798588314928}
+{"schema":3,"ts":1798588632266,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":15,"lastConfirmed":1798588632266}
+{"schema":3,"ts":1798589331066,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":16,"lastConfirmed":1798589331066}
+{"schema":3,"ts":1798589555054,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":17,"lastConfirmed":1798589555054}
+{"schema":3,"ts":1798590206066,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":18,"lastConfirmed":1798590206066}
+{"schema":3,"ts":1798590518353,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":19,"lastConfirmed":1798590518353}
+{"schema":3,"ts":1798590703759,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":20,"lastConfirmed":1798590703759}
+{"schema":3,"ts":1798590895498,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":21,"lastConfirmed":1798590895498}
+{"schema":3,"ts":1798591581647,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":22,"lastConfirmed":1798591581647}
+{"schema":3,"ts":1798591931179,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":23,"lastConfirmed":1798591931179}
+{"schema":3,"ts":1798592585357,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":24,"lastConfirmed":1798592585357}
+{"schema":3,"ts":1798592817606,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":25,"lastConfirmed":1798592817606}
+{"schema":3,"ts":1798593078299,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":26,"lastConfirmed":1798593078299}
+{"schema":3,"ts":1798593588981,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":27,"lastConfirmed":1798593588981}
+{"schema":3,"ts":1798594138057,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":28,"lastConfirmed":1798594138057}
+{"schema":3,"ts":1798595536720,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":29,"lastConfirmed":1798595536720}
+{"schema":3,"ts":1798595688186,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1383#issuecomment-8200515769"],"recurrenceCount":30,"lastConfirmed":1798595688186}
+{"schema":3,"ts":1798580782502,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":1}
+{"schema":3,"ts":1798580786112,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":2,"lastConfirmed":1798580786112}
+{"schema":3,"ts":1798581525696,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":3,"lastConfirmed":1798581525696}
+{"schema":3,"ts":1798581561870,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"64e1990e1ce8a7a907b936c8769088cb534fae6c"},"recurrenceCount":1}
+{"schema":3,"ts":1798583991500,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":4,"lastConfirmed":1798583991500}
+{"schema":3,"ts":1798584157895,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":5,"lastConfirmed":1798584157895}
+{"schema":3,"ts":1798586819887,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"64e1990e1ce8a7a907b936c8769088cb534fae6c"},"recurrenceCount":2,"lastConfirmed":1798586819887}
+{"schema":3,"ts":1798587753755,"kind":"friction","key":"steps-finish/build-plan-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tests"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-tests with exit 11: `.bkit/core/engine/install/modules/core.integration.test.ts` \"replaces a shipped 6.4.0 bkit-test-awake.mjs beside the machine-lock copy, the same write in dry run, once\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"3d658a60e1da66a89812d5e0899e1f45a95a805f"},"recurrenceCount":1}
+{"schema":3,"ts":1798587772957,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":6,"lastConfirmed":1798587772957}
+{"schema":3,"ts":1798590588318,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":7,"lastConfirmed":1798590588318}
+{"schema":3,"ts":1798592792535,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":8,"lastConfirmed":1798592792535}
+{"schema":3,"ts":1798594266431,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":9,"lastConfirmed":1798594266431}
+{"schema":3,"ts":1798596582181,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"64e1990e1ce8a7a907b936c8769088cb534fae6c"},"recurrenceCount":3,"lastConfirmed":1798596582181}
+{"schema":3,"ts":1798601214204,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":10,"lastConfirmed":1798601214204}
+{"schema":3,"ts":1798601786351,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":11,"lastConfirmed":1798601786351}
+{"schema":3,"ts":1798603794896,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":12,"lastConfirmed":1798603794896}
+{"schema":3,"ts":1798604120683,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":13,"lastConfirmed":1798604120683}
+{"schema":3,"ts":1798605699961,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":14,"lastConfirmed":1798605699961}
+{"schema":3,"ts":1798606511583,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":15,"lastConfirmed":1798606511583}
+{"schema":3,"ts":1798607719895,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":16,"lastConfirmed":1798607719895}
+{"schema":3,"ts":1798607910046,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":17,"lastConfirmed":1798607910046}
+{"schema":3,"ts":1798608628390,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":18,"lastConfirmed":1798608628390}
+{"schema":3,"ts":1798609463733,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":19,"lastConfirmed":1798609463733}
+{"schema":3,"ts":1798609578754,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":20,"lastConfirmed":1798609578754}
+{"schema":3,"ts":1798609686074,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":21,"lastConfirmed":1798609686074}
+{"schema":3,"ts":1798610943572,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":22,"lastConfirmed":1798610943572}
+{"schema":3,"ts":1798611488440,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":23,"lastConfirmed":1798611488440}
+{"schema":3,"ts":1798612337831,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":24,"lastConfirmed":1798612337831}
+{"schema":3,"ts":1798612368883,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8200895026"],"recurrenceCount":25,"lastConfirmed":1798612368883}
 {"schema":3,"ts":1798558132628,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"c00515c3d2092448fd7e07842ac2cbf4040a621b"},"recurrenceCount":1}
 {"schema":3,"ts":1798584186978,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":1}
 {"schema":3,"ts":1798596608351,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":4,"lastConfirmed":1798596608351}
@@ -6,3 +65,4 @@
 {"schema":3,"ts":1798597761732,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":7,"lastConfirmed":1798597761732}
 {"schema":3,"ts":1798598168928,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":8,"lastConfirmed":1798598168928}
 {"schema":3,"ts":1798598184067,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/688#issuecomment-7857548383"],"recurrenceCount":9,"lastConfirmed":1798598184067}
+{"schema":3,"ts":1798630405926,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; finish refused the step and committed nothing.","source":"orchestrator","status":"OPEN","run":{"parentSha":"d300aafda8236e54a44ee174a97236170ea4a4c4"},"recurrenceCount":2,"lastConfirmed":1798630405926}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index a9a1db5a0..38a4b4ed7 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -6158,7 +6158,7 @@ Body over 32,767 characters → post as consecutive comments split at line break
 - carriers: workflow `bkit-debug`, `bkit-ship`
 
 ```text
-**Limits:** {{caps}} `ask` and `maxAttempts`, read via `bkit counters route --point=`.
+**Limits:** {{caps}} `ask` and `maxAttempts`
 ```
 
 ```retired
@@ -12022,28 +12022,29 @@ Branch pushed
 Validated head resolved
 CI re-validated (`runs revalidate`)
 [merge-bodies] Assert the gate at the PR's current head with CI checked at `VALIDATED_HEAD`. This gate is the ONLY merge precondition. It writes the pre-merge snapshot first, refuses titles with a skip token (18), and records refusals in `{STATUS}`:
-[polls-loops] **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-[polls-loops] **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-[polls-loops] **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
-**If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-**If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-**If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-**If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-**If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-**If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-**If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+[polls-loops] **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+**If** `next` = step-3 → Step 3.
+**If** `next` = ask → **Merge Question**.
+**If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+**If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+**If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+**If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
+**If** `next` = ask (a used-up limit) → **Merge Question**.
+**If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+**If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+**If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+**If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+**If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+The printed `next` followed (`runs gate`, `prs merge`)
 Used-up merge step sent to the **Merge Question**
 **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
 Then `Recommended: A) Stop — step {n}: {reason}`, then `Default if unanswered: the run waits for you`.
 Asked only in a session with `ship.merge.ask` = true; with false, the recommended Stop recorded (`decisions record`)
-**If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-**If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
 **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
 [integration-merge] Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired<!-- bkit:tracker true start --> or `ISSUE_ID` is empty<!-- bkit:tracker true end -->:
 Merge gate asserted (`runs gate`)
-Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
 A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 PR merge attempted (`prs merge`)
 The merge options:
@@ -12071,23 +12072,19 @@ Reconciled feature-code state compared with recorded sweep coverage
 Read the latest successful `ship-feature-coverage` row for `step=ship-update-docs` from `{STATUS}`. **If** its recorded feature-code state matches `FEATURE_CODE_STATE` and the docs artifact exists → reuse it and skip sub-steps 1-3. **If** the state changed, differs or is missing → run the docs agent again. Always refresh the summary in sub-step 4.
 **If** `RECONCILE_REQUIRED` = true → clear it → Step 3 before validation. A previous `DONE` row alone never proves coverage of imported feature code.
 **If** exit 80 **or** `runtimeGithubCli` = false → read the PR, Actions and `dev`-vs-`VALIDATED_HEAD` comparison via MCP. The engine must establish `base.ref` = `dev`; a mismatch takes **Failure Path**. Write `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", pr, ci: { workflowRuns, jobs }, base: { ref: "dev", sha, comparedHead, status } }` to `{OUTBOX}/ship-gate-facts.json` with full Actions payloads, every jobs page, fresh `base.sha`, run `id` / `path` (or `workflow_id`) / `head_sha` / `head_branch` matching `VALIDATED_HEAD` and `headRefName`, and job `run_id` / `head_sha`. Reread the PR and base, record the fallback transition, and fail on missing or mismatched evidence before re-running:
-**If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-**If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+**If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
 **If** exit 80 **or** `runtimeGithubCli` = false:
 Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
 **If** the gate refuses → take sub-step 1's route.
 Only exit 0 authorizes `merge_pull_request` (`sha` = `GATE_HEAD`, skip-token-free subject, empty body).
 Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
 Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
-Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
-**If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-**If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
+Hold the same fields as the gh-backed result → sub-step 3.
 **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
 Close the run. The block keeps the summary in the outbox, lands `docs({FID}): ship DONE bkit [skip ci]` on `dev` (or opens a `ship-close/{FID}` PR), releases the lock, and returns to `REPO_ROOT`. Guarded cleanup removes only clean, landed worktrees and local or remote branches at their inspected tip, preserves dirty or unlanded work, and reports retained paths and refs without blocking close or lock release:
 Guarded cleanup and retained paths/refs reported, back in the repo root
 **If** `state` = MERGED → record the resume marker → Step 11:
-**If** `state` = MERGED → Step 11.
-**Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+**Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 **If** the answer is `Try again` → grant one more full merge allowance, clear `LIMIT_NEXT` and `NEXT_STEP`, and go to the step `LIMIT_NEXT` named:
 **If** `NEXT_STEP` is held → end the final message with `Next step: {NEXT_STEP}`.
 `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
diff --git a/.bkit/issues.jsonl b/.bkit/issues.jsonl
index 6f997c213..2e214dc97 100644
--- a/.bkit/issues.jsonl
+++ b/.bkit/issues.jsonl
@@ -282,3 +282,4 @@
 {"schema":3,"ts":1798587406293,"firstTs":1798587406293,"updates":1,"kind":"feature","key":"1320-set-node-floor","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1320-set-node-floor reached BUILT after build close.","description":"Build closed for 1320-set-node-floor","status":"BUILT"}
 {"schema":3,"ts":1798605360937,"firstTs":1798605360937,"updates":1,"kind":"feature","key":"1395-git-calls-without","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1395-git-calls-without reached BUILT after build close.","description":"Build closed for 1395-git-calls-without","status":"BUILT"}
 {"schema":3,"ts":1798597147718,"firstTs":1798597147718,"updates":1,"kind":"feature","key":"1272-use-evidence-summaries","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1272-use-evidence-summaries reached BUILT after build close.","description":"Build closed for 1272-use-evidence-summaries","status":"BUILT"}
+{"schema":3,"ts":1798623518410,"firstTs":1798623518410,"updates":1,"kind":"feature","key":"1383-plans-prune","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"category":"agentic","summary":"Feature 1383-plans-prune reached BUILT after build close.","description":"Build closed for 1383-plans-prune","status":"BUILT"}
diff --git a/.bkit/jsonl.md b/.bkit/jsonl.md
index da8db585b..391f6585d 100644
--- a/.bkit/jsonl.md
+++ b/.bkit/jsonl.md
@@ -200,6 +200,7 @@ An append that names its invocation fills `by` from it. `by.model` is then the m
 - Keep each item as the source wrote it. A trailing qualifier (`ISSUE-142 §A2`) is meaning, not noise.
 - No separate identity field exists: `key` is the identity, and `references` holds pointers only.
 - Omit the field when there is nothing to point at.
+- **If** a linked file under `docs/plans/*/logs/` is gone because it was pruned → run `git log -1 --diff-filter=D --format=%H -- {path}`, then `git show {sha}^:{path}` with the sha it printed.
 - Pointers between ledgers never need rewriting: a correction is a same-`key` append. When a correction affects rows in other ledgers that point at it, the ledger updater (`@bkit-utility-update-decisions`, `-knowledge`, `-deferrals`, `-failures`) reports those rows under `Cross-Ledger Impact`. Each row's own ledger writer appends any change.
 
 ## Friction Is a Drained Queue — the non-append-only rows
diff --git a/.bkit/stats.jsonl b/.bkit/stats.jsonl
index 9a6fef763..5adfad04f 100644
--- a/.bkit/stats.jsonl
+++ b/.bkit/stats.jsonl
@@ -1154,6 +1154,10 @@
 {"schema":3,"ts":1798529430870,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for build.","run":{"parentSha":"f3e65fc568f4e88eca90b23153cbd320c98cfeca"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
 {"schema":3,"ts":1798529486132,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close recorded counter BUILD_ATTEMPT=2.","run":{"parentSha":"f3e65fc568f4e88eca90b23153cbd320c98cfeca"},"counter":{"name":"BUILD_ATTEMPT","value":2,"source":"shell-bus"}}
 {"schema":3,"ts":1798529486133,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close ended held at f3e65fc568f4e88eca90b23153cbd320c98cfeca.","run":{"parentSha":"f3e65fc568f4e88eca90b23153cbd320c98cfeca"},"time":{"start":1798414091000,"end":1798529430000,"totalMinutes":1922.3,"split":{"agentWork":371.5,"tests":632.8,"lockWait":32.5,"ownerWait":57.3,"idle":828.2},"activeSpans":[[1798414091000,1798414514000],[1798415228000,1798415902790],[1798416529784,1798418352557],[1798419554387,1798421799846],[1798422111929,1798423177320],[1798423495271,1798425137503],[1798426347900,1798426363111],[1798427041729,1798427538885],[1798428008533,1798429888293],[1798430493394,1798433721912],[1798434184985,1798434590223],[1798435301798,1798435481499],[1798435855613,1798436591144],[1798437718754,1798437823268],[1798438389384,1798438897313],[1798439260481,1798439308876],[1798439640569,1798440232689],[1798440724448,1798443529000],[1798446253000,1798446278103],[1798447931507,1798450008694],[1798450309412,1798450356428],[1798452147242,1798455005731],[1798455620469,1798456332923],[1798456687118,1798456731941],[1798457059004,1798459977069],[1798461494239,1798464418049],[1798465009796,1798466657789],[1798467402432,1798467473717],[1798467784109,1798467894249],[1798468477123,1798470998010],[1798494417279,1798495421772],[1798495838493,1798497480852],[1798501331752,1798502512206],[1798505393939,1798515272489],[1798515753851,1798529430000]]},"ending":"held","publish":false,"lines":{"total":{"added":6783,"deleted":1031,"changed":7814,"files":123},"code":{"added":2039,"deleted":553,"files":34},"tests":{"added":4472,"deleted":213,"files":21},"docs":{"added":272,"deleted":265,"files":68},"merges":5},"steps":{"total":{"n":109,"totalMinutes":1296.7,"split":{"agentWork":295.7,"tests":566.8,"lockWait":32.4,"ownerWait":11.9,"idle":389.9}},"byStep":{"build-start-workflow":{"n":2,"totalMinutes":0.4,"split":{"agentWork":0.4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-worktree-setup":{"n":2,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-branch-sync":{"n":1,"totalMinutes":0.6,"split":{"agentWork":0.6,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-convert":{"n":1,"totalMinutes":5.3,"split":{"agentWork":5.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-decision":{"n":6,"totalMinutes":15.7,"split":{"agentWork":3.8,"tests":0,"lockWait":0,"ownerWait":11.9,"idle":0}},"build-plan-current":{"n":1,"totalMinutes":0.3,"split":{"agentWork":0.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-install-skills":{"n":1,"totalMinutes":1.4,"split":{"agentWork":1.4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-group-start":{"n":10,"totalMinutes":7.3,"split":{"agentWork":7.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tests":{"n":10,"totalMinutes":55.5,"split":{"agentWork":44.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":11.4}},"build-tests-red":{"n":10,"totalMinutes":17,"split":{"agentWork":7.7,"tests":9.3,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tasks":{"n":10,"totalMinutes":217.8,"split":{"agentWork":42.3,"tests":94.9,"lockWait":0,"ownerWait":0,"idle":80.6}},"build-plan-verify":{"n":14,"totalMinutes":74.6,"split":{"agentWork":50.2,"tests":12.4,"lockWait":0,"ownerWait":0,"idle":12}},"build-plan-verify-holistic":{"n":7,"totalMinutes":39.2,"split":{"agentWork":33.6,"tests":0,"lockWait":0,"ownerWait":0,"idle":5.6}},"build-holistic-gate":{"n":7,"totalMinutes":277.7,"split":{"agentWork":6.8,"tests":187.9,"lockWait":9,"ownerWait":0,"idle":74}},"build-plan-gaps-remediate-holistic":{"n":2,"totalMinutes":161.8,"split":{"agentWork":24.4,"tests":49.1,"lockWait":23.4,"ownerWait":0,"idle":64.9}},"build-challenge":{"n":3,"totalMinutes":37.4,"split":{"agentWork":13.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":24.3}},"build-plan-gaps-remediate":{"n":6,"totalMinutes":138.6,"split":{"agentWork":24.5,"tests":43,"lockWait":0,"ownerWait":0,"idle":71.1}},"build-group-gate":{"n":9,"totalMinutes":184.9,"split":{"agentWork":15,"tests":134.1,"lockWait":0,"ownerWait":0,"idle":35.8}},"build-takeover":{"n":2,"totalMinutes":16.7,"split":{"agentWork":6.5,"tests":0,"lockWait":0,"ownerWait":0,"idle":10.2}},"build-run-tests":{"n":2,"totalMinutes":30.5,"split":{"agentWork":3.5,"tests":27,"lockWait":0,"ownerWait":0,"idle":0}},"build-test-proof":{"n":1,"totalMinutes":9.5,"split":{"agentWork":3.7,"tests":5.8,"lockWait":0,"ownerWait":0,"idle":0}},"build-summary":{"n":1,"totalMinutes":4.3,"split":{"agentWork":1,"tests":3.3,"lockWait":0,"ownerWait":0,"idle":0}},"build-close-workflow":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}}}},"ledgers":{"deferrals":{"repo":1039,"added":27},"failures":{"repo":417,"added":0},"friction":{"added":6}},"plan":{"source":"converted","total":{"tasks":32,"kb":91},"groups":[{"tasks":[{"tests":1,"testFiles":1},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1}]},{"tasks":[{"tests":2,"testFiles":2},{"tests":2,"testFiles":2},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1},{"tests":2,"testFiles":2}]},{"tasks":[{"tests":1,"testFiles":1},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1},{"tests":1,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1},{"tests":1,"testFiles":1},{"tests":2,"testFiles":2},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1}]},{"tasks":[{"tests":2,"testFiles":2},{"tests":2,"testFiles":2},{"tests":1,"testFiles":1},{"tests":1,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1}]},{"tasks":[{"tests":9,"testFiles":3},{"tests":5,"testFiles":3},{"tests":10,"testFiles":3},{"tests":1,"testFiles":1}]}]},"build":{"verify":[{"group":1,"attempt":1,"verdict":"PASS","failures":0},{"group":2,"attempt":1,"verdict":"CONCERNS","failures":2},{"group":2,"attempt":2,"verdict":"PASS","failures":0},{"group":2,"attempt":3,"verdict":"PASS","failures":0},{"group":3,"attempt":1,"verdict":"CONCERNS","failures":3},{"group":3,"attempt":2,"verdict":"CONCERNS","failures":1},{"group":4,"attempt":1,"verdict":"PASS","failures":0},{"group":5,"attempt":1,"verdict":"PASS","failures":0},{"group":6,"attempt":1,"verdict":"PASS","failures":0},{"group":7,"attempt":1,"verdict":"PASS","failures":0},{"group":7,"attempt":2,"verdict":"PASS","failures":0},{"group":8,"attempt":1,"verdict":"CONCERNS","failures":1},{"group":9,"attempt":1,"verdict":"PASS","failures":0},{"group":10,"attempt":1,"verdict":"PASS","failures":0}],"gapsRemediate":[{"group":2,"attempt":1,"verdict":"PASS"},{"group":2,"attempt":2,"verdict":"PASS"},{"group":3,"attempt":1,"verdict":"FAIL"},{"group":4,"attempt":1,"verdict":"PASS"},{"group":7,"attempt":1,"verdict":"PASS"},{"group":8,"attempt":1,"verdict":"FAIL"}],"holistic":{"verdict":"PASS","failures":0},"challenge":{"verdict":"CONCERNS","findings":{"total":47,"CRITICAL":1,"HIGH":14,"MEDIUM":9,"LOW":23},"gate":{"size":"large","linesChanged":5815,"filesChanged":72,"skipped":false}},"redTests":10,"planReviewed":true,"testProof":{"unprovenInput":1,"replayAttempted":1,"replayRed":1,"replayRejectedFloor":0,"replaySkippedByReason":{},"verdictReplayProven":1,"verdictHistoryEquivalent":0,"verdictOwnerRequired":0,"reviewerErrors":0,"hashDriftRefusals":0,"managerVerifiedClosures":0,"ownerWaivers":0}},"testsLock":{"slots":2,"heldMinutes":601.3,"waitMinutes":32.5,"giveUps":33},"context":{"host":"claude-code","byAgent":{"orchestrator":{"peak":366547,"runs":1},"bkit-utility-update-decisions":{"peak":68014,"runs":1},"bkit-build-plan-verify":{"peak":338717,"runs":5},"bkit-ship-conflict-resolve":{"peak":275119,"runs":1},"bkit-build-test-proof":{"peak":101985,"runs":1},"bkit-build-challenge-2":{"peak":346118,"runs":1},"bkit-build-challenge-1":{"peak":327181,"runs":1},"bkit-build-plan-tasks":{"peak":216586,"runs":1},"bkit-build-plan-tests":{"peak":216984,"runs":1},"bkit-build-plan-gaps-remediate":{"peak":365400,"runs":2}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"bkit-utility-update-decisions","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-ship-conflict-resolve","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-test-proof","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-gaps-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-gaps-remediate","source":"read"},{"role":"main","host":"antigravity","model":"gemini-4-neon","effort":"medium","agent":null,"source":"read"}],"unsticks":{"episodes":3,"rows":5,"list":[{"episode":"2026-12-29T03:23:43Z","commits":3,"effortBefore":"medium","effortAfter":"medium","modelBefore":"claude-sonnet-5-6","modelAfter":"claude-sonnet-5-6"},{"episode":"2026-12-29T06:42:50Z","commits":1,"effortBefore":"medium","effortAfter":"medium","modelBefore":"claude-sonnet-5-6","modelAfter":"claude-sonnet-5-6"},{"episode":"2026-12-29T06:50:29Z","commits":1,"effortBefore":"medium","effortAfter":"medium","modelBefore":"claude-opus-5-6","modelAfter":"claude-opus-5-6"}]}}
+{"schema":3,"ts":1798612396510,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule no-mirror-edit recorded verdict pass for build.","run":{"parentSha":"fd87b6c74d7fdba3acba749ee73e63f9269d08cd"},"rule":{"id":"no-mirror-edit","verdict":"pass"}}
+{"schema":3,"ts":1798612396511,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for build.","run":{"parentSha":"fd87b6c74d7fdba3acba749ee73e63f9269d08cd"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
+{"schema":3,"ts":1798612397321,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close recorded counter BUILD_ATTEMPT=1.","run":{"parentSha":"fd87b6c74d7fdba3acba749ee73e63f9269d08cd"},"counter":{"name":"BUILD_ATTEMPT","value":1,"source":"shell-bus"}}
+{"schema":3,"ts":1798612397322,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close ended done at fd87b6c74d7fdba3acba749ee73e63f9269d08cd.","run":{"parentSha":"fd87b6c74d7fdba3acba749ee73e63f9269d08cd"},"time":{"start":1798580776000,"end":1798612396000,"totalMinutes":527,"split":{"agentWork":291,"tests":118.8,"lockWait":0,"ownerWait":93.8,"idle":23.4},"activeSpans":[[1798580776000,1798581561000],[1798583921000,1798586819000],[1798586891000,1798589857104],[1798590191849,1798596582000],[1798599780000,1798601906946],[1798602973968,1798612396000]]},"ending":"done","publish":true,"lines":{"total":{"added":439,"deleted":43,"changed":482,"files":17},"code":{"added":73,"deleted":9,"files":6},"tests":{"added":363,"deleted":33,"files":9},"docs":{"added":3,"deleted":1,"files":2},"merges":1},"steps":{"total":{"n":48,"totalMinutes":475.6,"split":{"agentWork":277.7,"tests":118.7,"lockWait":0,"ownerWait":55.8,"idle":23.4}},"byStep":{"build-start-workflow":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-worktree-setup":{"n":1,"totalMinutes":0,"split":{"agentWork":0,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-branch-sync":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-convert":{"n":1,"totalMinutes":12.3,"split":{"agentWork":12.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-decision":{"n":2,"totalMinutes":54.8,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":54.6,"idle":0}},"build-plan-current":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-install-skills":{"n":1,"totalMinutes":0.8,"split":{"agentWork":0.8,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-group-start":{"n":3,"totalMinutes":16.8,"split":{"agentWork":15.1,"tests":0.5,"lockWait":0,"ownerWait":1.2,"idle":0}},"build-plan-tests":{"n":6,"totalMinutes":104.6,"split":{"agentWork":71.4,"tests":27.6,"lockWait":0,"ownerWait":0,"idle":5.6}},"build-tests-red":{"n":6,"totalMinutes":3.2,"split":{"agentWork":0.5,"tests":2.7,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tasks":{"n":4,"totalMinutes":89.4,"split":{"agentWork":55.5,"tests":33.9,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-verify":{"n":5,"totalMinutes":45.5,"split":{"agentWork":42.6,"tests":2.9,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-gaps-remediate":{"n":1,"totalMinutes":16.6,"split":{"agentWork":6.8,"tests":9.8,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-verify-holistic":{"n":4,"totalMinutes":49.8,"split":{"agentWork":32,"tests":0,"lockWait":0,"ownerWait":0,"idle":17.8}},"build-holistic-gate":{"n":4,"totalMinutes":29.1,"split":{"agentWork":1.9,"tests":27.2,"lockWait":0,"ownerWait":0,"idle":0}},"build-challenge":{"n":2,"totalMinutes":35.3,"split":{"agentWork":35.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-gaps-remediate-holistic":{"n":1,"totalMinutes":1.9,"split":{"agentWork":1.9,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-run-tests":{"n":1,"totalMinutes":14.1,"split":{"agentWork":0.3,"tests":13.8,"lockWait":0,"ownerWait":0,"idle":0}},"build-summary":{"n":2,"totalMinutes":0.7,"split":{"agentWork":0.4,"tests":0.3,"lockWait":0,"ownerWait":0,"idle":0}},"build-close-workflow":{"n":1,"totalMinutes":0.3,"split":{"agentWork":0.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}}}},"ledgers":{"deferrals":{"repo":1047,"added":8},"failures":{"repo":479,"added":6},"friction":{"added":3}},"plan":{"source":"converted","total":{"tasks":8,"kb":47},"groups":[{"tasks":[{"tests":0,"testFiles":0},{"tests":0,"testFiles":0},{"tests":0,"testFiles":0},{"tests":0,"testFiles":0},{"tests":2,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1},{"tests":0,"testFiles":0}]},{"tasks":[{"tests":1,"testFiles":1}]}]},"build":{"verify":[{"group":1,"attempt":1,"verdict":"PASS","failures":0},{"group":2,"attempt":1,"verdict":"FAIL","failures":2},{"group":2,"attempt":2,"verdict":"FAIL","failures":1},{"group":2,"attempt":3,"verdict":"PASS","failures":0},{"group":3,"attempt":1,"verdict":"PASS","failures":0}],"gapsRemediate":[{"group":2,"attempt":1,"verdict":"CONCERNS"}],"holistic":{"verdict":"PASS","failures":0},"challenge":{"verdict":"CONCERNS","findings":{"total":9,"CRITICAL":0,"HIGH":0,"MEDIUM":1,"LOW":8},"gate":{"size":"large","linesChanged":2475,"filesChanged":48,"skipped":false}},"redTests":6,"planReviewed":true},"testsLock":{"slots":1,"heldMinutes":112.2,"waitMinutes":0,"giveUps":0},"context":{"host":"claude-code","byAgent":{"orchestrator":{"peak":303918,"runs":1},"bkit-build-challenge-1":{"peak":259171,"runs":2},"bkit-build-plan-convert":{"peak":299102,"runs":1},"bkit-build-plan-tests":{"peak":145389,"runs":6},"bkit-build-plan-gaps-remediate":{"peak":169669,"runs":2},"bkit-build-plan-verify":{"peak":176504,"runs":10},"bkit-build-plan-tasks":{"peak":275650,"runs":6},"bkit-build-install-skills":{"peak":49575,"runs":1},"bkit-build-challenge-2":{"peak":212327,"runs":2}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-gaps-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-gaps-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-install-skills","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"}],"unsticks":{"episodes":1,"rows":1,"list":[{"episode":"bats-snapshot-test-as-root","commits":1,"effortBefore":"not recorded","effortAfter":"not recorded","modelBefore":"not recorded","modelAfter":"not recorded"}]}}
 {"schema":3,"ts":1798584081832,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule no-mirror-edit recorded verdict pass for build.","run":{"parentSha":"605990dfc2f81d1f6e6774cdf461392a7059d1cc"},"rule":{"id":"no-mirror-edit","verdict":"pass"}}
 {"schema":3,"ts":1798584081833,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for build.","run":{"parentSha":"605990dfc2f81d1f6e6774cdf461392a7059d1cc"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
 {"schema":3,"ts":1798584083869,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close recorded counter BUILD_ATTEMPT=1.","run":{"parentSha":"605990dfc2f81d1f6e6774cdf461392a7059d1cc"},"counter":{"name":"BUILD_ATTEMPT","value":1,"source":"shell-bus"}}
@@ -1182,3 +1186,7 @@
 {"schema":3,"ts":1798598381038,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for plan.","run":{"parentSha":"9dfe7107b554077d01bead29d68bfe9a16779cde"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
 {"schema":3,"ts":1798598381346,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"summary":"Workflow plan close recorded counter PLAN_ATTEMPT=1.","run":{"parentSha":"9dfe7107b554077d01bead29d68bfe9a16779cde"},"counter":{"name":"PLAN_ATTEMPT","value":1,"source":"shell-bus"}}
 {"schema":3,"ts":1798598381347,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"summary":"Workflow plan close ended done at 9dfe7107b554077d01bead29d68bfe9a16779cde.","run":{"parentSha":"9dfe7107b554077d01bead29d68bfe9a16779cde"},"time":{"start":1798596628000,"end":1798598381000,"totalMinutes":29.2,"split":{"agentWork":29.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0},"activeSpans":[[1798596628000,1798598381000]]},"ending":"done","lines":{"total":{"added":0,"deleted":0,"changed":0,"files":0},"code":{"added":0,"deleted":0,"files":0},"tests":{"added":0,"deleted":0,"files":0},"docs":{"added":0,"deleted":0,"files":0},"merges":0},"steps":{"total":{"n":8,"totalMinutes":10.5,"split":{"agentWork":10.5,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"byStep":{"plan-start-workflow":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"plan-worktree-setup":{"n":1,"totalMinutes":0,"split":{"agentWork":0,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"plan-generate":{"n":1,"totalMinutes":0.8,"split":{"agentWork":0.8,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"plan-fetch-context":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"plan-review":{"n":1,"totalMinutes":8.4,"split":{"agentWork":8.4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"plan-apply-review":{"n":1,"totalMinutes":0.5,"split":{"agentWork":0.5,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"plan-summary":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"plan-close-workflow":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}}}},"ledgers":{"deferrals":{"repo":1043,"added":4},"failures":{"repo":424,"added":0},"friction":{"added":0}},"plan":{"source":"file","total":{"tasks":5,"kb":72},"groups":[{"tasks":[{"tests":1,"testFiles":1},{"tests":9,"testFiles":3},{"tests":2,"testFiles":2},{"tests":3,"testFiles":1},{"tests":4,"testFiles":2}]}]},"testsLock":{"slots":null,"heldMinutes":0,"waitMinutes":0,"giveUps":0},"context":{"host":"claude-code","byAgent":{"orchestrator":{"peak":218278,"runs":1},"bkit-plan-scope-check":{"peak":268041,"runs":1},"bkit-plan-review-1":{"peak":290787,"runs":1},"bkit-plan-generate":{"peak":297004,"runs":1},"bkit-plan-review-2":{"peak":281303,"runs":1},"bkit-plan-update":{"peak":243979,"runs":1}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"bkit-plan-scope-check","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-plan-review-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-plan-generate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-plan-review-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-plan-update","source":"read"}]}
+{"schema":3,"ts":1798623518680,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule no-mirror-edit recorded verdict pass for build.","run":{"parentSha":"6e985674bea016f26004ebdc917347b61034beb6"},"rule":{"id":"no-mirror-edit","verdict":"pass"}}
+{"schema":3,"ts":1798623518681,"kind":"compliance","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Compliance rule skip-ci-not-head recorded verdict pass for build.","run":{"parentSha":"6e985674bea016f26004ebdc917347b61034beb6"},"rule":{"id":"skip-ci-not-head","verdict":"pass"}}
+{"schema":3,"ts":1798623524923,"kind":"counter","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close recorded counter BUILD_ATTEMPT=1.","run":{"parentSha":"6e985674bea016f26004ebdc917347b61034beb6"},"counter":{"name":"BUILD_ATTEMPT","value":1,"source":"shell-bus"}}
+{"schema":3,"ts":1798623524924,"kind":"outcome","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"summary":"Workflow build close ended held at 6e985674bea016f26004ebdc917347b61034beb6.","run":{"parentSha":"6e985674bea016f26004ebdc917347b61034beb6"},"time":{"start":1798579874000,"end":1798623518000,"totalMinutes":727.4,"split":{"agentWork":373,"tests":281.4,"lockWait":66.5,"ownerWait":1.1,"idle":5.4},"activeSpans":[[1798579874000,1798592762367],[1798593085223,1798604387000],[1798604450000,1798623518000]]},"ending":"held","publish":false,"lines":{"total":{"added":2482,"deleted":47,"changed":2529,"files":18},"code":{"added":1032,"deleted":12,"files":8},"tests":{"added":1435,"deleted":35,"files":3},"docs":{"added":15,"deleted":0,"files":7},"merges":4},"steps":{"total":{"n":62,"totalMinutes":509.5,"split":{"agentWork":190.2,"tests":280.9,"lockWait":33,"ownerWait":0,"idle":5.4}},"byStep":{"build-start-workflow":{"n":3,"totalMinutes":0.5,"split":{"agentWork":0.5,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-worktree-setup":{"n":3,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-branch-sync":{"n":1,"totalMinutes":0.1,"split":{"agentWork":0.1,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-convert":{"n":1,"totalMinutes":4.9,"split":{"agentWork":4.9,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-decision":{"n":4,"totalMinutes":10.5,"split":{"agentWork":10.5,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-current":{"n":1,"totalMinutes":0.2,"split":{"agentWork":0.2,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-install-skills":{"n":1,"totalMinutes":4,"split":{"agentWork":4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-group-start":{"n":6,"totalMinutes":2.7,"split":{"agentWork":2.7,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tests":{"n":4,"totalMinutes":16.3,"split":{"agentWork":16.3,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-tests-red":{"n":4,"totalMinutes":1.6,"split":{"agentWork":0.4,"tests":1.2,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-tasks":{"n":5,"totalMinutes":89.4,"split":{"agentWork":41.9,"tests":47.5,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-verify":{"n":7,"totalMinutes":25.6,"split":{"agentWork":22.7,"tests":2,"lockWait":0,"ownerWait":0,"idle":0.9}},"build-plan-verify-holistic":{"n":4,"totalMinutes":18.9,"split":{"agentWork":14.5,"tests":0,"lockWait":0,"ownerWait":0,"idle":4.4}},"build-holistic-gate":{"n":4,"totalMinutes":37.4,"split":{"agentWork":2.8,"tests":34.5,"lockWait":0,"ownerWait":0,"idle":0.1}},"build-challenge":{"n":3,"totalMinutes":23.4,"split":{"agentWork":23.4,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-plan-gaps-remediate":{"n":2,"totalMinutes":34.6,"split":{"agentWork":13.7,"tests":20.9,"lockWait":0,"ownerWait":0,"idle":0}},"build-group-gate":{"n":1,"totalMinutes":10.9,"split":{"agentWork":0.3,"tests":10.6,"lockWait":0,"ownerWait":0,"idle":0}},"build-run-tests":{"n":3,"totalMinutes":209.9,"split":{"agentWork":19.1,"tests":157.8,"lockWait":33,"ownerWait":0,"idle":0}},"build-failure-diagnose":{"n":1,"totalMinutes":3.7,"split":{"agentWork":3.7,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}},"build-failure-remediate":{"n":1,"totalMinutes":10.5,"split":{"agentWork":6,"tests":4.5,"lockWait":0,"ownerWait":0,"idle":0}},"build-test-proof":{"n":1,"totalMinutes":3.6,"split":{"agentWork":2.1,"tests":1.5,"lockWait":0,"ownerWait":0,"idle":0}},"build-summary":{"n":1,"totalMinutes":0.7,"split":{"agentWork":0.3,"tests":0.4,"lockWait":0,"ownerWait":0,"idle":0}},"build-close-workflow":{"n":1,"totalMinutes":0,"split":{"agentWork":0,"tests":0,"lockWait":0,"ownerWait":0,"idle":0}}}},"ledgers":{"deferrals":{"repo":1091,"added":40},"failures":{"repo":492,"added":11},"friction":{"added":2}},"plan":{"source":"converted","total":{"tasks":13,"kb":42},"groups":[{"tasks":[{"tests":7,"testFiles":2},{"tests":3,"testFiles":2},{"tests":0,"testFiles":0}]},{"tasks":[{"tests":5,"testFiles":1},{"tests":3,"testFiles":1},{"tests":3,"testFiles":1},{"tests":2,"testFiles":1},{"tests":1,"testFiles":1}]},{"tasks":[{"tests":0,"testFiles":0},{"tests":0,"testFiles":0}]},{"tasks":[{"tests":7,"testFiles":1}]},{"tasks":[{"tests":1,"testFiles":1}]},{"tasks":[{"tests":2,"testFiles":1}]}]},"build":{"verify":[{"group":1,"attempt":1,"verdict":"PASS","failures":0},{"group":2,"attempt":1,"verdict":"CONCERNS","failures":4},{"group":2,"attempt":2,"verdict":"CONCERNS","failures":1},{"group":2,"attempt":3,"verdict":"PASS","failures":0},{"group":3,"attempt":1,"verdict":"PASS","failures":0},{"group":4,"attempt":1,"verdict":"PASS","failures":0},{"group":6,"attempt":1,"verdict":"PASS","failures":0}],"gapsRemediate":[{"group":2,"attempt":1,"verdict":"PASS"},{"group":2,"attempt":2,"verdict":"PASS"}],"holistic":{"verdict":"FAIL","failures":1},"challenge":{"verdict":"CONCERNS","findings":{"total":38,"CRITICAL":0,"HIGH":0,"MEDIUM":10,"LOW":28},"gate":{"size":"large","linesChanged":2535,"filesChanged":22,"skipped":false}},"redTests":4,"planReviewed":true,"testProof":{"unprovenInput":3,"replayAttempted":2,"replayRed":2,"replayRejectedFloor":0,"replaySkippedByReason":{"no-safe-base":1},"verdictReplayProven":2,"verdictHistoryEquivalent":0,"verdictOwnerRequired":1,"reviewerErrors":0,"hashDriftRefusals":0,"managerVerifiedClosures":0,"ownerWaivers":1}},"testsLock":{"slots":2,"heldMinutes":289,"waitMinutes":66.5,"giveUps":2},"context":{"host":"claude-code","byAgent":{"orchestrator":{"peak":367065,"runs":2},"bkit-build-plan-gaps-remediate":{"peak":96195,"runs":2},"bkit-build-plan-verify":{"peak":152559,"runs":14},"bkit-build-test-proof":{"peak":78643,"runs":2},"general-purpose":{"peak":242669,"runs":6},"bkit-debug-failure-remediate":{"peak":86558,"runs":3},"bkit-build-install-skills":{"peak":68133,"runs":1},"bkit-ship-deferred-sweep":{"peak":232526,"runs":6},"bkit-build-plan-tasks":{"peak":199853,"runs":7},"bkit-build-plan-tests":{"peak":177249,"runs":4},"bkit-build-plan-convert":{"peak":155712,"runs":1},"issue-1334":{"peak":365860,"runs":2},"issue-1374":{"peak":279027,"runs":2},"issue-1383":{"peak":296743,"runs":2},"issue-1435":{"peak":249504,"runs":1},"review-1376-e":{"peak":165610,"runs":1},"review-849-c":{"peak":135421,"runs":1},"bkit-build-challenge-1":{"peak":272994,"runs":6},"bkit-build-challenge-2":{"peak":178703,"runs":6},"bkit-debug-failure-diagnose":{"peak":156326,"runs":1},"check-plan-1296":{"peak":327228,"runs":1},"check-plan-1401":{"peak":349471,"runs":1},"check-plan-793":{"peak":237450,"runs":1},"issue-1272":{"peak":366126,"runs":1},"issue-1318":{"peak":246816,"runs":1},"issue-1320":{"peak":225410,"runs":1},"issue-1367-c":{"peak":366977,"runs":1},"issue-1395":{"peak":362687,"runs":1},"review-1015-b":{"peak":159983,"runs":1},"review-1015-c":{"peak":163098,"runs":1},"review-1015-d":{"peak":108752,"runs":1},"review-1015-e":{"peak":103695,"runs":1},"review-1015":{"peak":221881,"runs":1},"review-1272":{"peak":156103,"runs":1},"review-1282":{"peak":222493,"runs":1},"review-1316":{"peak":260789,"runs":1},"review-1320-b":{"peak":143249,"runs":1},"review-1321-c":{"peak":157042,"runs":1},"review-1321":{"peak":165781,"runs":1},"review-1334":{"peak":185239,"runs":1},"review-1367-c":{"peak":146519,"runs":1},"review-1374":{"peak":171710,"runs":1},"review-1376":{"peak":250191,"runs":1},"review-1376-b":{"peak":253369,"runs":1},"review-1376-c":{"peak":180368,"runs":1},"review-1376-d":{"peak":194558,"runs":1},"review-1383-b":{"peak":167921,"runs":1},"review-1383-c":{"peak":175247,"runs":1},"review-1383":{"peak":179134,"runs":1},"review-1383-d":{"peak":104761,"runs":1},"review-1395":{"peak":178009,"runs":1},"review-1399":{"peak":165419,"runs":1},"review-1399-b":{"peak":160418,"runs":1},"review-1399-c":{"peak":138926,"runs":1},"review-793":{"peak":231984,"runs":1},"review-849-b":{"peak":189073,"runs":1},"review-849":{"peak":136015,"runs":1}}},"models":[{"role":"main","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-gaps-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-test-proof","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-debug-failure-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-install-skills","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"high","agent":"bkit-build-plan-convert","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"general-purpose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1334","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1374","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1383","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1435","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1376-e","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-849-c","source":"read"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"main","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":null,"source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-debug-failure-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-debug-failure-diagnose","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-test-proof","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-gaps-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-debug-failure-remediate","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tasks","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-sonnet-5-6","effort":"medium","agent":"bkit-build-plan-tests","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"check-plan-1296","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"check-plan-1401","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"check-plan-793","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-ship-deferred-sweep","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-2","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"high","agent":"bkit-build-plan-verify","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"xhigh","agent":"bkit-build-challenge-1","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1272","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1318","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1320","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1334","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1367-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1374","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1383","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"issue-1395","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1015-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1015-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1015-d","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1015-e","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1015","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1272","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1282","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1316","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1320-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1321-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1321","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1334","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1367-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1374","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1376","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1376-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1376-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1376-d","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1383-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1383-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1383","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1383-d","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1395","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1399","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1399-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-1399-c","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-793","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-849-b","source":"read"},{"role":"subagent","host":"claude-code","model":"claude-opus-5-6","effort":"medium","agent":"review-849","source":"read"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"subagent","host":"claude-code","model":null,"effort":null,"agent":null,"source":"configured"},{"role":"main","host":"claude-code","model":null,"effort":null,"agent":null,"source":"read"}],"unsticks":{"episodes":3,"rows":3,"list":[{"episode":"2026-12-29T22:30:00Z","commits":1,"effortBefore":"unchanged","effortAfter":"unchanged","modelBefore":"unchanged","modelAfter":"unchanged"},{"episode":"2026-12-30T00:37:48Z","commits":1,"effortBefore":"unchanged","effortAfter":"unchanged","modelBefore":"unchanged","modelAfter":"unchanged"},{"episode":"2026-12-30T01:43:09Z","commits":1,"effortBefore":"unchanged","effortAfter":"unchanged","modelBefore":"unchanged","modelAfter":"unchanged"}]}}
diff --git a/.bkit/templates.md b/.bkit/templates.md
index a3525fe42..50273309c 100644
--- a/.bkit/templates.md
+++ b/.bkit/templates.md
@@ -131,6 +131,7 @@ For selected CI, `context fetch --ci-selection-file` supplies the four `BKIT_CI_
 | `bkit-cloudrun.md` | Google Cloud Run | `runtime` | container errors + memory-limit kills; service account only when the gcloud login cannot mint a token | `GCP_CLIENT_EMAIL`, `GCP_PRIVATE_KEY` (headless) / `GCP_PROJECT_ID`, `GCP_SERVICE`, `GCP_FILTER` | `googleapis.com`, `google.com` | `gcloud` (yes) |
 | `bkit-expo.md` | Expo EAS Build + EAS Workflows (Maestro) | `runtime`, `e2e` | `runtime`: newest 50 builds' status + errored-build log lines (capped per build); `e2e`: recent and FAILURE run lists, failed jobs' per-flow exceptions, JUnit (capped), screenshots, Maestro commands, hierarchy dumps, XCUITest + JS console | `EXPO_TOKEN` / `EXPO_APP_DIR`, `EAS_PLATFORM`, `EAS_PROFILE`, `EAS_N`, `EAS_LOG_N` (`runtime`); `EAS_WF_FILE`, `EAS_WF_N`, `EAS_WF_FAIL_N`, `EAS_JUNIT_N` (`e2e`) | `expo.dev`, `googleapis.com` (`runtime`), `eascdn.net` (`e2e`) | `eas` (yes) |
 | `bkit-serena.md` | Serena MCP server | — | nothing: provision only, installs `serena` in cloud; requires Node and npm for TypeScript | — | — | `uv` (yes) |
+| `bkit-graphify.md` | graphify capability register | — | nothing: provision only, installs the pinned `graphify` in cloud | — | — | `uv` (yes) |
 
 The MCP names these files list are `sentry` / `Sentry`, `vercel` / `Vercel`, `supabase` / `Supabase`, `inngest` and `serena`. Every tool on a listed server runs without a prompt, writes included, on Claude, Cursor CLI and OpenCode (pair each listed server with `default_tools_approval_mode = "approve"` in `.codex/config.toml` on Codex and UI Permission Grants on Antigravity), so list only servers you trust with that.
 
@@ -149,6 +150,7 @@ Placeholders: each one sits on a commented assignment line or an env default in
 | `dev`, `bkit-ci.yml` | `bkit-github.md` `context=diff` (`BASELINE_BRANCH`, `BASELINE_WORKFLOW`) | trunk branch, CI workflow file |
 | `apps/mobile` | `bkit-expo.md`, both blocks (`EXPO_APP_DIR`) | the EAS-linked app folder |
 | `serena-agent==1.7.0` | `bkit-serena.md` | the Serena version you run locally |
+| the `GRAPHIFY_SPEC` value | `bkit-graphify.md` | the `GRAPHIFY_SPEC` value in your `scripts/graphify/bkit-graphify.sh` |
 
 Adopt:
 
@@ -160,7 +162,7 @@ Adopt:
 - **If** credentials are missing, or the block hits an API / auth error → it self-skips with `exit 0` and `[context-fetch:<name>] skipped — …` on stderr. `/bkit-debug` narrates that as not checked, never as clean.
 - `TRUNCATED` on stdout means the page cap or a failed later page stopped the read. Raise the block's `*_MAX_PAGES` knob.
 - The `# Customise:` note in the runtime and EAS blocks suggests a positive control: run the block once over a window that holds a known event. Nothing back means the reader is broken, not that the source is clean.
-- `bkit check` advisories point at these files: `context-fetch-missing`, `context-fetch-context-missing`, `context-fetch-source-not-enabled`, `context-fetch-provision-missing`, `context-fetch-unbounded`.
+- `bkit check` advisories point at these files: `context-fetch-missing`, `context-fetch-context-missing`, `context-fetch-source-not-enabled`, `context-fetch-provision-missing`, `context-fetch-provision-root-only`, `context-fetch-unbounded`.
 - For another backend, author a block in the same shape. The rules are in the managed block of `.agents/context.md`.
 
 ## Gate tool scripts — `package.json`
@@ -819,6 +821,8 @@ export GRAPHIFY_OUT=docs/graphify-out
 graphify-out/
 ```
 
+- For cloud sessions, copy the provision block from `.bkit/templates/context/bkit-graphify.md` into `.agents/context.md` (§ Context-fetch blocks).
+  - **If** `GRAPHIFY_SPEC` in the script changes → change it in the block in the same change. Renovate bumps only the script.
 - Copy `scripts/graphify/bkit-graph-pre-push.sh`. The `.husky/pre-push` template runs it above the gates, so a stale register blocks in ~30s, not after the full gate. It is skipped while the script is absent, and on a min push.
   - **If** your hook lacks the `Capability register` block → paste it from the template, above the gates.
   - It checks wherever CI's `Check Capability Register` would fail: a push to dev, and a push of a branch that has an open PR into dev (`gh pr list --head <branch> --base dev --state open`). It runs `check-at` on the pushed commit in a throwaway checkout, and blocks the push on a mismatch. Uncommitted edits, a concurrent session's included, cannot change the answer.
diff --git a/.bkit/templates/context/bkit-graphify.md b/.bkit/templates/context/bkit-graphify.md
new file mode 100644
index 000000000..5b64ce2f3
--- /dev/null
+++ b/.bkit/templates/context/bkit-graphify.md
@@ -0,0 +1,36 @@
+<!-- Example. Copy into the repo and own it. -->
+<!-- bkit install does not write this file and does not overwrite a copy. -->
+
+# graphify — capability register in cloud sessions
+
+Use this template after adopting the graphify scripts in `.bkit/templates.md` § graphify. The provision block installs the `graphify` CLI in Claude, Codex, Antigravity and Cursor cloud sessions, so the pre-push check of `docs/capabilities.md` runs there too. This template provides no fetch block.
+
+- Secret: none.
+- CLI: `uv`, which is pre-installed on the Claude cloud image. When `uv` is absent on another cloud image, the block prints `graphify unavailable: uv not installed` to stderr and exits 1, so setup records the gap in `.bkit/.unavailable`.
+- User: the setup script runs as root on Claude cloud and as the session user on Codex cloud. The block installs into system paths only as root, because any other user gets `Permission denied` there.
+- Pin: set `GRAPHIFY_SPEC` in the block to the value in your `scripts/graphify/bkit-graphify.sh`, because the pre-push check refuses any other release. The block cannot read the script, because the Claude setup script runs before the repo is cloned.
+- Domains: none to declare, because PyPI comes with the cloud allowlist's default package-manager list.
+
+Copy the block below into `.agents/context.md`, below `<!-- bkit:end -->`.
+
+<!-- context-fetch:provision graphify -->
+
+```bash
+# Install graphify in cloud when it is absent or another release. The block does nothing when the
+# pinned release is present. Keep GRAPHIFY_SPEC equal to the one in scripts/graphify/bkit-graphify.sh.
+# A setup script that runs as root would put uv's default paths in /root (mode 0700), which the
+# session user cannot read, so root pins the tool venv and its bin dir to world-readable paths.
+# Any other user is the session user, so uv's defaults under $HOME work.
+GRAPHIFY_SPEC='graphifyy[sql]==0.9.127'
+[ "$(graphify --version 2>/dev/null | awk '{print $2}')" = "${GRAPHIFY_SPEC##*==}" ] || {
+  command -v uv >/dev/null 2>&1 || { echo "graphify unavailable: uv not installed" >&2; exit 1; }
+  if [ "$(id -u)" -eq 0 ]; then
+    UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin \
+      uv tool install --force "$GRAPHIFY_SPEC" && chmod -R a+rX /opt/uv-tools
+  else
+    uv tool install --force "$GRAPHIFY_SPEC"
+  fi
+}
+```
+
+<!-- context-fetch:end -->
diff --git a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
index a6746a22c..7dbd5ae13 100644
--- a/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
+++ b/.bkit/templates/scripts/ci/bkit-test-awake.test.mjs
@@ -2256,6 +2256,136 @@ test(
   },
 );
 
+test(
+  "a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    // `python3` gives a real pseudo-terminal on Linux and macOS alike.
+    if (rawSpawnSync("python3", ["-c", "import pty"]).status !== 0) {
+      t.skip(`no pseudo-terminal: python3 with pty is missing on ${process.platform}`);
+      return;
+    }
+    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+      encoding: "utf8",
+    }).stdout.trim();
+    assert.ok(realPs, "the fixture needs a ps to slow down");
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-tty-"));
+    const file = (name) => join(dir, name);
+    const pidOf = (name) =>
+      existsSync(file(`pid-${name}`)) ? Number(readFileSync(file(`pid-${name}`), "utf8")) : 0;
+    let terminal;
+    let closed;
+    t.after(async () => {
+      for (const name of ["wrapper", "shell", "job", "fg", "parent", "leader"]) {
+        const pid = pidOf(name);
+        if (!pid) continue;
+        try {
+          process.kill(pid, "SIGKILL");
+        } catch (error) {
+          if (error.code !== "ESRCH") throw error;
+        }
+      }
+      if (terminal) {
+        terminal.kill("SIGKILL");
+        await closed;
+      }
+      // A slowed `ps` that the wrapper had started ends by itself.
+      await delay(500);
+      rmSync(dir, { recursive: true, force: true });
+    });
+    // Plays an interactive shell: it puts the program it starts in the terminal's foreground
+    // group, takes the terminal back as soon as that program has died, and stays, so the terminal
+    // is not hung up. Ctrl-C is typed once a byte arrives on stdin.
+    writeFileSync(
+      file("terminal.py"),
+      `
+import os, pty, select, signal, subprocess, sys, time
+
+def receipt(name, pid):
+    with open("pid-" + name, "w") as out:
+        out.write(str(pid))
+
+def foreground():
+    os.setpgrp()
+    os.tcsetpgrp(0, os.getpgrp())
+    signal.signal(signal.SIGINT, signal.SIG_DFL)
+    signal.signal(signal.SIGTTOU, signal.SIG_DFL)
+
+# Like \`git push\` while its hook runs: it keeps the default INT action and waits for its child.
+PARENT = """
+import signal, subprocess, sys
+signal.signal(signal.SIGINT, signal.SIG_DFL)
+sys.exit(subprocess.Popen(sys.argv[1:]).wait())
+"""
+
+pid, terminal = pty.fork()
+if pid == 0:
+    signal.signal(signal.SIGINT, signal.SIG_IGN)
+    signal.signal(signal.SIGTTOU, signal.SIG_IGN)
+    parent = subprocess.Popen([sys.executable, "-c", PARENT] + sys.argv[1:], preexec_fn=foreground)
+    receipt("parent", parent.pid)
+    parent.wait()
+    os.tcsetpgrp(0, os.getpgrp())
+    time.sleep(30)
+    os._exit(0)
+receipt("leader", pid)
+watched = [0, terminal]
+while True:
+    ready = select.select(watched, [], [], 0.02)[0]
+    if 0 in ready:
+        if os.read(0, 1):
+            os.write(terminal, bytes([3]))
+        else:
+            watched.remove(0)
+    if terminal in ready:
+        try:
+            output = os.read(terminal, 4096)
+        except OSError:
+            output = b""
+        if not output:
+            watched.remove(terminal)
+    if os.waitpid(pid, os.WNOHANG)[0]:
+        sys.exit(0)
+`,
+    );
+    // A slow \`ps\`, so that the terminal is always back before the wrapper can ask who has it.
+    const bin = file("bin");
+    mkdirSync(bin);
+    writeFileSync(file("bin/ps"), `#!/bin/sh\nsleep 0.2\nexec ${quote(realPs)} "$@"\n`, {
+      mode: 0o755,
+    });
+    const chain = [
+      "echo $PPID > pid-wrapper; echo $$ > pid-shell",
+      "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'",
+    ].join("\n");
+    terminal = spawn("python3", [file("terminal.py"), process.execPath, script, "--shell", chain], {
+      cwd: dir,
+      env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
+      stdio: ["pipe", "ignore", "pipe"],
+    });
+    let errors = "";
+    terminal.stderr.on("data", (chunk) => (errors = (errors + chunk).slice(-4096)));
+    closed = once(terminal, "close");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
+    const wrapperPid = pidOf("wrapper");
+    assert.equal(isRunning(wrapperPid), true, errors);
+    // Time for the wrapper to reach its wait before the Ctrl-C.
+    await delay(1500);
+
+    const pressed = Date.now();
+    terminal.stdin.write("c");
+    while (isRunning(wrapperPid) && Date.now() < pressed + 8000) await delay(20);
+
+    assert.equal(
+      isRunning(wrapperPid),
+      false,
+      `the wrapper still waits for \`sleep 25\` 8 seconds after the Ctrl-C\n${errors}`,
+    );
+  },
+);
+
 test("--hold-s and --grace-s need whole numbers", () => {
   for (const args of [
     ["--hold-s", "abc", "--", "true"],
@@ -2334,7 +2464,7 @@ test(
     child.kill("SIGTERM");
     const [code] = await closed;
     assert.equal(code, 143);
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
@@ -2354,7 +2484,7 @@ test(
     assert.equal(result.status, 0, result.stderr);
     const { pid, command, owner } = JSON.parse(result.stdout);
     assert.match(command, new RegExp("caffeinate -is -w " + owner));
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
diff --git a/.bkit/version b/.bkit/version
index a7e7a44f9..01667dd02 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -16,7 +16,7 @@
     ".claude/commands/bkit-debug.md": "b3b0993ff98c167a40765274e152fd7f6d1f6b3f7cfb6ad94e3fae564db1ef5d",
     ".claude/commands/bkit-design.md": "b23669ba4fd40b8b5b0f9d920795bef8c723b8e1d552eef9a979d9f1980a67af",
     ".claude/commands/bkit-plan.md": "9ecb3863174e11ef142cfcd13c6d20a7131cdf865242919dcd69890b246f34f6",
-    ".claude/commands/bkit-ship.md": "d43918d63b84654e7f1316629d1b9e2412b6b2ec5d922e8b1c0a5b20ad7507f2",
+    ".claude/commands/bkit-ship.md": "dbc41fa472ef8d7f003ec76c325a3431fe757e5df49265cd972a5dbb7e96e098",
     ".claude/agents/bkit-build-challenge-1.md": "5b7aa8148cf730c258bfd964aa6490a287999f7c4a567c60fdbfd745fffc8efe",
     ".claude/agents/bkit-build-challenge-2.md": "3e536c3ccd239d6a7b445eb222f863a6c341240001c9f9532e43d5f066d15bef",
     ".claude/agents/bkit-build-install-skills.md": "c1b42440efb961be87b118c4ecc8a15e86140bac52e343bd3cbdc49d2c32ef74",
@@ -48,7 +48,7 @@
     ".cursor/commands/bkit-debug.md": "c92186f72e9d5dc8b2855bf34ad6ff992321cf027e2fe4c978d318d6de373c8b",
     ".cursor/commands/bkit-design.md": "2d665fadb1be6f2175b606e2467b7ee37bfd9a5323bff54db325f66be9177962",
     ".cursor/commands/bkit-plan.md": "8543432fda7c4e431e6b50b3897b339e9da3b853ed61286387c723d38a1ebe10",
-    ".cursor/commands/bkit-ship.md": "3296b7bfccd7be54342f625d77c8c482c1310d68d4f04aa186bf0cdd32df99dd",
+    ".cursor/commands/bkit-ship.md": "c8a228efdd3aa7b2328b49cf3d1ac68d8f720c6470df3e520af70850f301e894",
     ".cursor/agents/bkit-build-challenge-1.md": "00717b14771683ab32d44cbba11772d78fcbd5ca3a3d916be97a9c4686339fa5",
     ".cursor/agents/bkit-build-challenge-2.md": "af16d94a7c04396b73513affb7942234b68b578c9a67d68083ad6078fc7f04e3",
     ".cursor/agents/bkit-build-install-skills.md": "593b29a9b385763ccc35869ae75b881777455218bd131e74009d6a87649b6c00",
@@ -106,7 +106,7 @@
     ".opencode/commands/bkit-debug.md": "5214114aa566ad20b10294a485fc37c86c7b82bcb7fe873db4ce0645daf642f3",
     ".opencode/commands/bkit-design.md": "ea07dae7c2ad748e292d1c85ee25d5a7cc0572ed8b22b615ac833ef8743859f8",
     ".opencode/commands/bkit-plan.md": "7f2b81f1ec8b0696d1f24f4ab8ad1281dabaccd953588a18ad960d04c96393bd",
-    ".opencode/commands/bkit-ship.md": "6fa18c37f3e3c35c358fab62ee1d65ec601edb75079c7fd701481ab4d78b36b3",
+    ".opencode/commands/bkit-ship.md": "804d1ec9deedac4477a501f3bf75832e155e8887c4fb6ea831f317e05b8a5494",
     ".claude/agents/bkit-design-spike.md": "3eaf7eafc2c8637f957ef55a9a796606c24c730358a2a1c25a46cbb223f064e7",
     ".cursor/agents/bkit-design-spike.md": "a7375f1f687c593f5f2777ebaddadfb8e6e8ef9682751895e2130bb0c506e556",
     ".opencode/agents/bkit-design-spike.md": "3512f25c2b75d904e3eb9ea7ec12862ad9e85f2d2ee1d5bd10572b152408cbf6",
@@ -190,7 +190,7 @@
     "docs/templates/bkit-audit-cost.md": "0ba886a170c893f606bbd7ef6f74c5af8939c145080c6890f57819c2cc8d4e44",
     "docs/templates/bkit-audit-coverage.md": "266d931603d013c2c2941ede59ba8c181345c803c97e58f3bdd0fdea29728e2c",
     "docs/templates/bkit-audit-deferrals.md": "c495bff5be3b34fb5211488b936b5f72770f50f093872f9eabe89d1202569bdf",
-    "docs/templates/bkit-audit-dependencies.md": "b506511e5648fe574fc453a4dc6340e972be1b2299fd7da5ab9406dc8ccad256",
+    "docs/templates/bkit-audit-dependencies.md": "e13d28d04fde2556ef97fb8110adeddbdb1b9b579c171b7a829b7ae269f0fef4",
     "docs/templates/bkit-audit-failures.md": "ea5b60199750191eae57712dc5c02140bf1bd34271eb5af171c58a965bb3cf9b",
     "docs/templates/bkit-audit-flakes.md": "52148467e9d976be27bbf0f8714d83b25c421511f1f3ea1b4b3df6be8984ff9f",
     "docs/templates/bkit-audit-gates.md": "fa12ef09721c36ead41f38999e46cbde102d2ddc1f5f3caa0a2beb7221b505a0",
@@ -202,16 +202,16 @@
     ".cursor/agents/bkit-utility-update-roadmap.md": "154717bb29bc95849cafc00af1feeedc2a55c976c9b0a90f8f696fe0f8d7dff8",
     "docs/templates/bkit-audit-agents.md": "63f5fcb5d97cc0dac3d100c19a71f8bb36f18831066496c93b00fbe4bc1ec1f2",
     "docs/templates/bkit-audit-prompts.md": "2f316714845436e66f539071eeee011eafbb0869039371a5f7821cd5a8a25d40",
-    ".bkit/templates.md": "d1e1c866d9b9dece5485cd4bef63a809dc59b6deaed0daffa1b6552f297a6e39",
+    ".bkit/templates.md": "5b99e6457270a4718bf23457cb0d719248a11745d48cd86b9352e348d06cf1f9",
     "docs/templates/bkit-audit-adoption.md": "3f734d5ce5d7d763b59c0647bcb4d4c9153f9dc607b4983249b59a26311c448c",
     ".bkit/cloud.md": "32a7a94613eeb15c09d4f71e00aa20c52837b23dfc57a04fea0536760377ff97",
     ".bkit/comparison.md": "1a108d1dde2ecaea73e9d83728dadc4d6b49270f26898c984cfdc291d4c8bca6",
     ".bkit/install.md": "4bd4bdbc9b99a18903e41cb77ba82af693983029c9ed9251a0b840db74b54ce4",
-    ".bkit/jsonl.md": "bfccfe62e663f606bb99e8be76216396d29346edb54101c40791f5ef5a8de0f5",
+    ".bkit/jsonl.md": "c742186218b43bc02595d98a90b3eb7cbbe853270e63ea2cb1654d0a2e259c61",
     ".bkit/providers.md": "92ea560de59326645977248f8cf0bb8486a2351140f6f49ed32f466433349292",
     ".bkit/prompts.md": "89aac58ab10524df8b557b4c9692106b9fac8ef24b51ade6a33ed5bf9d8849be",
     ".bkit/trackers.md": "7caca9841c61a74532fdbf82fab7eb68b57a65d5b687ccd29665813b05a37f8d",
-    ".bkit/workflows.md": "57217d6605e846a462b4766e860a4877fec77e893a1fb82cbc479cdf7e4b0e0b",
+    ".bkit/workflows.md": "0d22c085b06955e16d16083906a200536300a9c7b9a6eb530d06fea671549a17",
     ".bkit/README.md": "c7643294cdd10e6e5ccbab039fd2b9055a6912847f180e9b24a6711b1f2fd171",
     ".cursor/rules/bkit-rules.mdc": "4d65dded7acc2a34ee7bcbe866ed02f316a5d14f1326656d92d8f1f2a9aad549",
     ".claude/hooks/bkit-gateguard.cjs": "03bc2bc6bcf1485aca95b65b0cccaefe2809581802fa1a51b975b1ebc834299b",
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "05c354e48ff5ff2f5fcfe0cce48dc83ea7ebf91d84b1b8b6a07be643c1a22fc5",
     ".opencode/plugin/bkit-rules.js": "de3eb7ec8e19995411330a920131bd40c8649c5e923785b3f31cb47acd41c408",
     ".bkit/router.md": "5bc7f3886768c8708a3f531f145232d647130dbf64a9952978b9d4da65c4e2e3",
-    ".bkit/cli.md": "78957f6645d9c1073bbcb4c4154062ec712071c8b3827f1c9b9757ad9bdbb853",
+    ".bkit/cli.md": "d962e4cbd97ebc956e4b5baaeeb5b59f3a9c6da2657a546569ed3d0c03b24b0e",
     ".claude/agents/bkit-build-plan-tests.md": "e3381dce9b724790b62883edb7dc7fe4a8da494cf14659ce2c32e3a4e1bbc45f",
     ".cursor/agents/bkit-build-plan-tests.md": "b4f53d112a23a1f439233290a9316903423c5acdca5feafb04bca7a311e50fda",
     ".opencode/agents/bkit-build-plan-tests.md": "0775f316849dad4dead50d84ebaae87592ab2165c4a549d73a11adb54556ab1a",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ea822db0f..97be0f901 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -129,7 +129,7 @@ Rendering can be re-run: the source carries every wired variant, so a tracker sw
 - **Ship Step 6 fold runs after the two subagents and stages nothing itself:** the same fence runs `bkit roadmap feature --root="$WT" --step=ship-update-docs` (`$WT` = `{WORKTREE_PATH}`), which appends the `SHIPPED` row and folds. Both paths ride the PR in Step 8's `--scope=pr` commit (§ `/bkit-ship` — Docs and bookkeeping ride the PR). `DOCS_VERDICT` requires the command to report the row appended with `status` = `SHIPPED`. A `BUILT` row from the build close must not turn it green.
 - **Phase closes are mechanical-tier only:** a ship close writes its own feature's ledger row and re-renders the `roadmap-status` board. It runs no analysis, because analysis is a review a human invokes, never a cost paid on every ship.
 - **Ship re-validate probes before dispatching:** the head move already fires `pull_request` at that SHA. `bkit-ci.yml` keys `pull_request` concurrency by PR number and `workflow_dispatch` by ref. These are separate groups, so a duplicate is never cancelled and burns a full run. `bkit runs wait --head=<VALIDATED_HEAD> --until=present --dispatch-if-absent` probes for a run at that SHA (6 polls) and dispatches only when there is no run. The probe is never a pass condition. It uses `--head`, not `--pr`: a PR target reads the PR head's `statusCheckRollup`, and the PR head (ship's `[skip ci]` bookkeeping commit) never gets a run. Run targets are anchored to the head, because the newest run on the branch can be a COMPLETED run from a superseded head.
-- **Ship retries reuse only matching feature coverage:** gate codes 10 / 11 / 14 return to CI validation; gate code 17 and revalidation code 21 return to reconciliation and refreshed feature coverage. Fresh-base code 19 returns to reconciliation and integration. Merge refusals use `route=revalidate` when the head moved and `route=integrate` for a conflict with dev. Each gate refusal or attempted merge consumes one arrival in `ship.merge.maxAttempts`. `branches sync --feature-state` recomputes coverage before each sweep/docs reuse decision. Imported feature merges and semantic conflict resolutions invalidate coverage; bookkeeping and proven automatic dev-only merges retain it.
+- **Ship retries reuse only matching feature coverage:** gate codes 10 / 11 / 14 return to CI validation; gate code 17 and revalidation code 21 return to reconciliation and refreshed feature coverage. Fresh-base code 19 returns to reconciliation and integration. Merge refusals use `route=revalidate` when the head moved and `route=integrate` for a conflict with dev. Each gate refusal or attempted merge consumes one arrival in `ship.merge.maxAttempts`. At Steps 9 and 10, `runs gate`, `runs revalidate` (exit 21) and `prs merge --ship-retry` apply that limit and print `next`, which ship follows. `branches sync --feature-state` recomputes coverage before each sweep/docs reuse decision. Imported feature merges and semantic conflict resolutions invalidate coverage; bookkeeping and proven automatic dev-only merges retain it.
 - **Build close-workflow push does not trigger CI:** there is no PR yet. `bkit prs open` on the pushed HEAD is the single CI trigger.
 - **Design / plan close on HARD STOP:** a human must review before the next phase.
 - **No archive step in ship:** artifacts sit at the canonical `docs/plans/{YYYYMM}/` from the start of design, so there is nothing to move at close.
@@ -614,6 +614,11 @@ Every transformation step writes one versioned file in `docs/plans/{YYYYMM}/logs
 
 **Naming:** `logs/{FID}/{workflow}-v{N}-{action}.md`, with an incrementing `N` and `action` naming the producer. The directory conveys the FID, so do not prefix the filename with it.
 
+**After an issue is finished:** `bkit plans prune` deletes the run files in `logs/{FID}/` and commits the deletions.
+
+- These stay: `{FID}-plan.md`, `{FID}-design.md`, `status.jsonl`, each `{workflow}-decision-{RUN}-{N}.md` and `build-install-skills.md`.
+- An untracked or changed file stays too, so Git can bring back every deleted file.
+
 **Step output classification** (each step picks exactly one):
 
 <!-- prettier-ignore -->
@@ -834,7 +839,7 @@ Verdict-bearing agents with a meaningful "addressable" middle state use the 3-wa
 | Ship presence probe | 6 x 10s | Step 9 run-at-head probe before any dispatch (`SHIP_PROBE_ATTEMPTS` x `SHIP_PROBE_INTERVAL_S`) |
 | Newest-bkit lookup | 5s / 86400s / 3600s | Registry query limit / answer reuse / failure reuse for the outdated-bkit check (`BKIT_LATEST_LOOKUP_TIMEOUT_S` / `BKIT_LATEST_CACHE_S` / `BKIT_LATEST_RETRY_S`) |
 
-Ask point limits live in `CONFIG_DEFAULTS.asks` (`.bkit/core/engine/shared/settings.ts`), overridden per repo in `package.json`, and are read by ask point in routing blocks (`bkit counters route --point=`) — never a literal. Fixed repair retries (the subagent header re-ask, the plan check fix, the convert retry, `LAND_ATTEMPTS`, the `gh` → MCP switch, the tracker retry, the CI wait) keep no setting. Waits live in `TIMEOUTS` (`.bkit/core/engine/shared/timeouts.ts`).
+Ask point limits live in `CONFIG_DEFAULTS.asks` (`.bkit/core/engine/shared/settings.ts`), overridden per repo in `package.json`, and are read by ask point in routing blocks (`bkit counters route --point=`) or by the engine verb that prints the route (`ship.merge`) — never a literal. Fixed repair retries (the subagent header re-ask, the plan check fix, the convert retry, `LAND_ATTEMPTS`, the `gh` → MCP switch, the tracker retry, the CI wait) keep no setting. Waits live in `TIMEOUTS` (`.bkit/core/engine/shared/timeouts.ts`).
 
 ### Failure Path
 
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 6fe6d97de..9289175d4 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -63,7 +63,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`; `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry` apply them and print `next`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -650,13 +650,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
    Route:
-   - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+   - **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+     - **If** `next` = step-3 → Step 3.
+     - **If** `next` = ask → **Merge Question**.
+     - **Else** (no `next`) → **Failure Path**.
    - **If** exit 0 → continue with the next instruction.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
@@ -684,56 +681,33 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```bash
    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
    ```
-   Route:
-   - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
-   - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+   Hold each of these fields that is printed and not null: `nextStep` as `NEXT_STEP`, `limitNext` as `LIMIT_NEXT`, `reconcileRequired` as `RECONCILE_REQUIRED`, `revalidateReason` as `REVALIDATE_REASON`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`.
+   Route on the printed `next`:
+   - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+   - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+     "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
      ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
-     - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-   - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+     Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+     - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
        ```bash
-       "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+       BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
        ```
-       Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
-       - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 
-         ```bash
-         BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
-         ```
+       Route:
+       - **If** exit 81 → end turn, re-run this block.
+       - **If** exit 0 → continue with the next instruction.
+       - **Else** → **Failure Path**.
 
-         Route:
-         - **If** exit 81 → end turn, re-run this block.
-         - **If** exit 0 → continue with the next instruction.
-         - **Else** → **Failure Path**.
+       Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 
-         Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
-
-       - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
-     - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-   - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+     - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+   - **If** `next` = ask (a used-up limit) → **Merge Question**.
+   - **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+   - **Else** (no `next` printed, outside exit 80) → **Failure Path**.
 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
    **Skip if** `ISSUE_ID` empty. Re-read the issue:
    ```bash
@@ -741,10 +715,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
    ```bash
-   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
@@ -752,9 +726,9 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
        ```bash
-       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
        ```
-     - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+     - Hold the same fields as the gh-backed result → sub-step 3.
    - **Else** → **Failure Path**.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
@@ -762,28 +736,16 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `attempt` as `MERGE_ATTEMPT`.
 4. Route:
-   - **If** `state` = MERGED → Step 11.
-   - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
-     - **If** exit 0 → Step 9.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+   - **If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+   - **If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+   - **If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+   - **If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+   - **Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 
 ### 🔒 Gate 10 — Merge Gate + Merge PR
 
 - [ ] Merge gate asserted (`runs gate`)
-- [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+- [ ] The printed `next` followed (`runs gate`, `prs merge`)
 - [ ] Used-up merge step sent to the **Merge Question**
 - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 - [ ] PR merge attempted (`prs merge`)
@@ -793,7 +755,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Merge Question
 
-Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held: `step-3` is Step 3, `step-9` is Step 9, and `sub-step-1` is Step 10 sub-step 1, which routes the red CI run again). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
    - **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index eef9fa14d..5d8757f8b 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -62,7 +62,7 @@ Ship Feature — Autonomous merge and archive
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`; `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry` apply them and print `next`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -649,13 +649,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
    Route:
-   - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+   - **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+     - **If** `next` = step-3 → Step 3.
+     - **If** `next` = ask → **Merge Question**.
+     - **Else** (no `next`) → **Failure Path**.
    - **If** exit 0 → continue with the next instruction.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
@@ -683,56 +680,33 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```bash
    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
    ```
-   Route:
-   - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
-   - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+   Hold each of these fields that is printed and not null: `nextStep` as `NEXT_STEP`, `limitNext` as `LIMIT_NEXT`, `reconcileRequired` as `RECONCILE_REQUIRED`, `revalidateReason` as `REVALIDATE_REASON`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`.
+   Route on the printed `next`:
+   - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+   - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+     "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
      ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
-     - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-   - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+     Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+     - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
        ```bash
-       "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+       BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
        ```
-       Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
-       - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 
-         ```bash
-         BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
-         ```
+       Route:
+       - **If** exit 81 → end turn, re-run this block.
+       - **If** exit 0 → continue with the next instruction.
+       - **Else** → **Failure Path**.
 
-         Route:
-         - **If** exit 81 → end turn, re-run this block.
-         - **If** exit 0 → continue with the next instruction.
-         - **Else** → **Failure Path**.
+       Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 
-         Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
-
-       - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
-     - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-   - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+     - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+   - **If** `next` = ask (a used-up limit) → **Merge Question**.
+   - **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+   - **Else** (no `next` printed, outside exit 80) → **Failure Path**.
 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
    **Skip if** `ISSUE_ID` empty. Re-read the issue:
    ```bash
@@ -740,10 +714,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
    ```bash
-   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
@@ -751,9 +725,9 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
        ```bash
-       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
        ```
-     - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+     - Hold the same fields as the gh-backed result → sub-step 3.
    - **Else** → **Failure Path**.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
@@ -761,28 +735,16 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `attempt` as `MERGE_ATTEMPT`.
 4. Route:
-   - **If** `state` = MERGED → Step 11.
-   - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
-     - **If** exit 0 → Step 9.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+   - **If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+   - **If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+   - **If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+   - **If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+   - **Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 
 ### 🔒 Gate 10 — Merge Gate + Merge PR
 
 - [ ] Merge gate asserted (`runs gate`)
-- [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+- [ ] The printed `next` followed (`runs gate`, `prs merge`)
 - [ ] Used-up merge step sent to the **Merge Question**
 - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 - [ ] PR merge attempted (`prs merge`)
@@ -792,7 +754,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Merge Question
 
-Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held: `step-3` is Step 3, `step-9` is Step 9, and `sub-step-1` is Step 10 sub-step 1, which routes the red CI run again). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
    - **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 7edf17077..27e27bd24 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -66,7 +66,7 @@ $ARGUMENTS
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`; `bkit runs gate`, `runs revalidate` and `prs merge --ship-retry` apply them and print `next`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -653,13 +653,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
    Hold `reconcileRequired` as `RECONCILE_REQUIRED`.
    Route:
-   - **If** exit 21 → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
+   - **If** exit 21 → set `RECONCILE_REQUIRED` = true, hold `limitNext` as `LIMIT_NEXT`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`, then route the recorded failed arrival on the printed `next`:
+     - **If** `next` = step-3 → Step 3.
+     - **If** `next` = ask → **Merge Question**.
+     - **Else** (no `next`) → **Failure Path**.
    - **If** exit 0 → continue with the next instruction.
    - **If** exit 81 → end turn, re-run this block.
    - **Else** → **Failure Path**.
@@ -687,56 +684,33 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```bash
    "{BKIT}" runs gate --pr="{PR_NUMBER}" --validated="{VALIDATED_HEAD}" --month="{YYYYMM}" --fid="{FID}" --repo="{OWNER_REPO}" --branch="{SHIP_BRANCH}" --fresh-base --facts-file="{OUTBOX}/ship-gate-facts.json" --file="{STATUS}" --snapshot="{OUTBOX}/pre-merge-snapshot.jsonl" --record="{STATUS}"
    ```
-   Route:
-   - **If** exit 0 → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
-   - **If** exit 19 (stale base) → the gate already recorded one failed arrival; route to integration:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 17 (non-bookkeeping change past `VALIDATED_HEAD`) → set `RECONCILE_REQUIRED` = true → route the recorded failed arrival to reconciliation:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run) → route on the failed arrivals at Step 10, without asking:
+   Hold each of these fields that is printed and not null: `nextStep` as `NEXT_STEP`, `limitNext` as `LIMIT_NEXT`, `reconcileRequired` as `RECONCILE_REQUIRED`, `revalidateReason` as `REVALIDATE_REASON`, `mergeRounds` as `MERGE_ROUNDS`, `mergeMax` as `MERGE_MAX` and `mergeAsk` as `MERGE_ASK`.
+   Route on the printed `next`:
+   - **If** `next` = merge (exit 0) → hold `mergeHead` as `GATE_HEAD` → sub-step 2.
+   - **If** `next` = step-3 (exit 19 stale base, or 17 non-bookkeeping change past `VALIDATED_HEAD`) → Step 3.
+   - **If** exit 11 (in progress — poll), 14 (stale green) **or** 10 (no run), printed as `next` = step-9 → Step 9.
+   - **If** `next` = regenerate (exit 12, every failed step is in `bkit.testing.ciGenerated`) → regenerate. The block commits only the paths `bkit:generate` changed:
      ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
+     "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
      ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → set `{REVALIDATE_REASON}` = `gate-refusal` → Step 9.
-     - **If** exit 1 → set `{REVALIDATE_REASON}` = `gate-refusal`, `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
-   - **If** exit 12 **and** `regenerable` = true → every failed step is regenerable (`bkit.testing.ciGenerated`). Route failed Step 10 arrivals without asking:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → regenerate. The block commits only the paths `bkit:generate` changed:
+     Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
+     - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
+
        ```bash
-       "{BKIT}" branches regenerate --fid="{FID}" --attempt="{MERGE_ROUNDS}" --file="{STATUS}"
+       BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
        ```
-       Hold `outcome` as `REGEN_OUTCOME` and `head` as `CODE_HEAD`.
-       - **If** exit 0 **and** `REGEN_OUTCOME` = committed → push the fix, and NEVER force:
 
-         ```bash
-         BKIT_PR_CONFLICT_CHECK=false "{BKIT}" branches push --mode=plain >/dev/null
-         ```
+       Route:
+       - **If** exit 81 → end turn, re-run this block.
+       - **If** exit 0 → continue with the next instruction.
+       - **Else** → **Failure Path**.
 
-         Route:
-         - **If** exit 81 → end turn, re-run this block.
-         - **If** exit 0 → continue with the next instruction.
-         - **Else** → **Failure Path**.
+       Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
 
-         Clear `REVALIDATE_REASON` → Step 9 (re-validate at the regenerated head, then re-run the gate).
-
-       - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
-     - **If** exit 1 → hold `/bkit-debug {FID}` as `NEXT_STEP`, `LIMIT_NEXT` = sub-step 1, which routes the red run again within the new allowance → **Merge Question**.
-   - **Else** (13, 15, 16, 18 or 20) → **Failure Path**.
+     - **Else** (`unchanged`, `undeclared`, or command error) → **Failure Path**. **If** `REGEN_OUTCOME` = `unchanged` **or** `undeclared` → hold `/bkit-debug {FID}` as `NEXT_STEP` first.
+   - **If** `next` = ask (a used-up limit) → **Merge Question**.
+   - **If** `next` = failure (exit 12 not regenerable, 13, 15, 16, 18 or 20) → **Failure Path**.
+   - **Else** (no `next` printed, outside exit 80) → **Failure Path**.
 2. Merge with an empty body and `--match-head`, so GitHub refuses if the head moved. Re-read tracker labels (never reuse Step 1's `{LABELS}`) so ` bkit [auto route]` rides the squash subject on `bkit:auto`. `{LABEL_FLAGS}` = `--label='<name>'` (`'`→`'\''`) per re-read `LABELS` entry, empty when no tracker is wired or `ISSUE_ID` is empty:
    **Skip if** `ISSUE_ID` empty. Re-read the issue:
    ```bash
@@ -744,10 +718,10 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `state` as `STATE`, `labels` as `LABELS`. **If** exit 80 → read them via the tracker MCP (**Tracker**).
    ```bash
-   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
+   "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" {LABEL_FLAGS} --expect-merged
    ```
    Route:
-   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `route` as `MERGE_ROUTE`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, and hold `state` → sub-step 3. Missing output fields → **Failure Path**.
+   - **If** exit 0, 5, 7, 8, 9 **or** 10 → hold `next` as `MERGE_NEXT`, `reason` as `MERGE_REASON`, `verdict` as `MERGE_VERDICT`, `failures` as `MERGE_FAILURES`, `state`, and the fields sub-step 1 lists → sub-step 3. Missing output fields → **Failure Path**.
    - **If** exit 80 **or** `runtimeGithubCli` = false:
      - Read fresh PR facts via `pull_request_read` (`get`), refresh gate facts with fresh CI and base evidence, and run that engine gate again before mutation.
      - **If** the gate refuses → take sub-step 1's route.
@@ -755,9 +729,9 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
      - Reread post-attempt PR state via `pull_request_read`, and never copy the mutation response or `before` into `after`.
      - Write complete `PrInfo` `{ ownerRepo, prNumber, headRefName, baseRefName: "dev", matchHead, before, after }` (`matchHead` = `GATE_HEAD`) to `{OUTBOX}/ship-merge-facts.json`, record the fallback transition, fail on missing or mismatched evidence, and classify without mutating again:
        ```bash
-       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
+       "{BKIT}" prs merge --number="{PR_NUMBER}" --match-head="{GATE_HEAD}" --ship-retry --file="{STATUS}" --owner-repo="{OWNER_REPO}" --facts-file="{OUTBOX}/ship-merge-facts.json" {LABEL_FLAGS} --expect-merged
        ```
-     - Hold the same route, reason, verdict, failures and state as the gh-backed result → sub-step 3.
+     - Hold the same fields as the gh-backed result → sub-step 3.
    - **Else** → **Failure Path**.
 3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
@@ -765,28 +739,16 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
    ```
    Hold `attempt` as `MERGE_ATTEMPT`.
 4. Route:
-   - **If** `state` = MERGED → Step 11.
-   - **If** `MERGE_ROUTE` = revalidate (exit 9) → Step 9 through the durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-9 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     Set `RECONCILE_REQUIRED` = true and `REVALIDATE_REASON` = gate-refusal so imported work passes reconciliation, sweep and docs gates before CI.
-     - **If** exit 0 → Step 9.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
-   - **If** `MERGE_ROUTE` = integrate (exit 10) → Step 3 through the same durable counter:
-     ```bash
-     "{BKIT}" counters route --name=MERGE_ATTEMPT --of=ship-merge-pr:count --rows=ship-gate-refusal:count --file="{STATUS}" --workflow=ship --point=ship.merge --continue=step-3 --exceeded=failure-path
-     ```
-     Hold `value` as `MERGE_ROUNDS`, `max` as `MERGE_MAX` and `ask` as `MERGE_ASK`.
-     - **If** exit 0 → Step 3.
-     - **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
-   - **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
+   - **If** `MERGE_NEXT` = merged (`state` = MERGED) → Step 11.
+   - **If** `MERGE_NEXT` = step-9 (revalidate, exit 9) → Step 9.
+   - **If** `MERGE_NEXT` = step-3 (integrate, exit 10) → Step 3.
+   - **If** `MERGE_NEXT` = ask (a used-up limit) → **Merge Question**.
+   - **Else** (`failure`, a terminal stop) → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 
 ### 🔒 Gate 10 — Merge Gate + Merge PR
 
 - [ ] Merge gate asserted (`runs gate`)
-- [ ] Failed arrivals counted against `ship.merge.maxAttempts` (`counters route`)
+- [ ] The printed `next` followed (`runs gate`, `prs merge`)
 - [ ] Used-up merge step sent to the **Merge Question**
 - [ ] A red CI run regenerated only when every failed step is a generated file (`branches regenerate`)
 - [ ] PR merge attempted (`prs merge`)
@@ -796,7 +758,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Merge Question
 
-Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
+Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held: `step-3` is Step 3, `step-9` is Step 9, and `sub-step-1` is Step 10 sub-step 1, which routes the red CI run again). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
    - **If** `MERGE_ASK` = false **and** a live session resumes on an automatic `Stop` → step 2 asks the stopped question; a headless resume stops again with step 3's `--no-comment` handover command.
diff --git a/DETAILS.md b/DETAILS.md
index 50ce0eba0..2675ebfb2 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,22 +349,26 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3016 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3053 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|678| n_bkit_core_engine_ledgers
+  subgraph gnscripts["scripts"]
+    nscripts_ci["ci<br/>53 symbols · 7 files"]
+    nscripts_gate["gate<br/>89 symbols · 3 files"]
+    nscripts_harvest["harvest<br/>178 symbols · 4 files"]
+  end
+  n_bkit_core_engine_commands -->|679| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|607| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|259| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|106| n_bkit_core_engine_checks
+  n_bkit_core_engine_commands -->|109| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|102| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|78| n_bkit_core_engine_render
   n_bkit_core_engine_install -->|78| n_bkit_core_engine_render
@@ -383,20 +387,24 @@ flowchart LR
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
   n_bkit_core_engine_tools -->|11| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|10| n_bkit_core_engine_cli
+  nscripts_gate -->|8| nscripts_ci
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install
   n_bkit_core_engine_render -->|7| n_bkit_core_engine_install
   n_bkit_core_engine_checks -->|6| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|6| n_bkit_core_engine_shared
-  style gn_bkit_core_engine fill:#59636e0a,stroke:#59636e,stroke-width:2px
+  style gn_bkit_core_engine fill:#1a7f370a,stroke:#1a7f37,stroke-width:2px
+  style gnscripts fill:#0a7b830a,stroke:#0a7b83,stroke-width:2px
   style n_bkit_core_engine_checks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
-  style n_bkit_core_engine_cli stroke:#8250df,stroke-width:2px,fill:#8250df14
-  style n_bkit_core_engine_commands stroke:#0969da,stroke-width:2px,fill:#0969da14
-  style n_bkit_core_engine_install stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style n_bkit_core_engine_cli stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_install stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_ledgers stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
-  style n_bkit_core_engine_render stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style n_bkit_core_engine_render stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared stroke:#cf222e,stroke-width:4px,stroke-dasharray:8 4,fill:#cf222e26
-  style n_bkit_core_engine_tools stroke:#0969da,stroke-width:2px,fill:#0969da14
-  style nscripts_harvest stroke:#8250df,stroke-width:2px,fill:#8250df14
+  style n_bkit_core_engine_tools stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style nscripts_ci stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style nscripts_gate stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style nscripts_harvest stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
   linkStyle 0 stroke:#59636e,stroke-width:6px
   linkStyle 1 stroke:#59636e,stroke-width:6px
   linkStyle 2 stroke:#59636e,stroke-width:6px
@@ -425,6 +433,7 @@ flowchart LR
   linkStyle 25 stroke:#59636e80,stroke-width:2px
   linkStyle 26 stroke:#59636e80,stroke-width:2px
   linkStyle 27 stroke:#59636e80,stroke-width:2px
+  linkStyle 28 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graph:packages:end -->
diff --git a/dist/checks/before/context-fetch.js b/dist/checks/before/context-fetch.js
index 81720dd7a..b0fa516af 100644
--- a/dist/checks/before/context-fetch.js
+++ b/dist/checks/before/context-fetch.js
@@ -544,6 +544,45 @@ export function detectContextFetchProvisionMissing(cwd) {
         action: `For each flagged block, add a sibling \`<!-- context-fetch:provision <name> -->\` block below \`<!-- bkit:end -->\` — SAME name as the fetch block — whose bash body installs the CLI, self-guarded and install-only: \`command -v ${firstCli} >/dev/null 2>&1 || <install ${firstCli}>\` (e.g. \`pnpm add -g ${firstCli}\` for an npm-published CLI). If \`.bkit/templates/context/\` ships a ready-made \`context-fetch:provision ${firstName}\` recipe, copy that. Then re-run \`bkit install\` so the recipe bakes into \`.claude/bkit-cloud.md\`'s setup script; \`.claude/hooks/bkit-cloud-bootstrap.sh\` runs the same recipe on gh-runner / resumed sessions. A block that fetches via an MCP tool or only universal tools (curl/jq/date) needs no provision.`,
     };
 }
+/** A uv tool directory set to a system path, which only root can write. */
+const SYSTEM_UV_DIR_RE = /\bUV_TOOL_(?:BIN_)?DIR=["']?\/(?:opt|usr)\b/;
+/** The recipe looks at which user runs it. */
+const CHECKS_USER_RE = /\bid -u\b|\bEUID\b/;
+/**
+ * Advisory: a `context-fetch:provision` recipe below `<!-- bkit:end -->` points uv at system
+ * directories without checking the user. The Claude cloud setup script runs as root, but the
+ * Codex one runs as the session user, where the install stops with `Permission denied` and the
+ * tool is missing for the whole session. The consumer owns the recipe, so the check names it
+ * and nothing rewrites it. Dismissable via `<!-- context-fetch:none intentional -->`.
+ */
+export function detectContextFetchProvisionRootOnly(cwd) {
+    const filePath = path.join(cwd, ".agents", "context.md");
+    if (!fs.existsSync(filePath))
+        return null;
+    const content = fs.readFileSync(filePath, "utf-8");
+    const endIdx = content.search(/^<!-- bkit:end -->$/m);
+    if (endIdx === -1)
+        return null;
+    const consumer = content.slice(endIdx);
+    if (contextFetchDismissesAll(consumer))
+        return null;
+    const names = parseContextFetchBlocks(consumer)
+        .filter((b) => {
+        if (b.kind !== "provision")
+            return false;
+        const code = stripShellComments(b.body.join("\n"));
+        return SYSTEM_UV_DIR_RE.test(code) && !CHECKS_USER_RE.test(code);
+    })
+        .map((b) => b.name);
+    if (names.length === 0)
+        return null;
+    return {
+        id: "context-fetch-provision-root-only",
+        severity: "advisory",
+        detect: `\`.agents/context.md\` has \`context-fetch:provision\` recipes that install with uv into system directories for every user: ${names.join(", ")}. Only root can write there. Codex cloud runs the setup script as a non-root user, so the install fails with \`Permission denied\` and the tool is missing in the session.`,
+        action: `In each named recipe, keep the system directories for root only: \`if [ "$(id -u)" -eq 0 ]; then UV_TOOL_DIR=/opt/uv-tools UV_TOOL_BIN_DIR=/usr/local/bin uv tool install <spec> && chmod -R a+rX /opt/uv-tools; else uv tool install <spec>; fi\`. Keep your own version pin and any other change you made; bkit does not rewrite these recipes. \`.bkit/templates/context/bkit-graphify.md\` and \`bkit-serena.md\` hold complete examples. Then run \`bkit install\` and paste the new setup script from \`bkit-cloud.md\` into each Claude, Codex or Antigravity cloud environment. Cursor runs the recipes itself and needs no paste.`,
+    };
+}
 /**
  * Advisory: the consumer section enables a `context-fetch` block whose bash body bounds no
  * output — no row / line cap, page cap or window filter. `/bkit-debug` runs every enabled
diff --git a/dist/checks/before/index.js b/dist/checks/before/index.js
index 8506f7c86..3cb152919 100644
--- a/dist/checks/before/index.js
+++ b/dist/checks/before/index.js
@@ -19,7 +19,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { detectBkitNotOnPath, detectMalformedPackageJson, detectNoPackageJson, detectNotGitRepo, detectInvalidAskSettings, detectInvalidAutoCompactWindow, detectInvalidEscalateSettings, detectBuildPublish, detectInvalidTaskCaps, detectTaskCapFormStale, detectUnmarkedPlans, } from "./repo.js";
 import { MARKERED_TEXT_DRIFT_PATHS, detectGitignoreBlockDuplicates, detectPlaywrightReporterHostile, detectOpencodeSubstringFetchGrants, detectCursorHooksUnknownEvent, detectTier2JsonDrift, detectTier2TextDrift, JSON_DRIFT_PATHS, } from "./files.js";
 import { detectBkitVersionMajorDowngrade, detectBkitVersionPinStale } from "./version.js";
-import { detectContextFetchContextMissing, detectContextFetchMissing, detectContextFetchProvisionMissing, detectContextFetchSourceNotEnabled, detectContextFetchUnbounded, } from "./context-fetch.js";
+import { detectContextFetchContextMissing, detectContextFetchMissing, detectContextFetchProvisionMissing, detectContextFetchProvisionRootOnly, detectContextFetchSourceNotEnabled, detectContextFetchUnbounded, } from "./context-fetch.js";
 import { detectExtraMcpServers, detectMissingMcpServers } from "./mcp.js";
 // ---------------------------------------------------------------------------
 // Internal helper
@@ -130,6 +130,9 @@ export function runPreflight(modules, cwd = process.cwd(), installingVersion, is
     const contextFetchProvision = detectContextFetchProvisionMissing(cwd);
     if (contextFetchProvision)
         advisories.push(contextFetchProvision);
+    const contextFetchRootOnly = detectContextFetchProvisionRootOnly(cwd);
+    if (contextFetchRootOnly)
+        advisories.push(contextFetchRootOnly);
     const contextFetchUnbounded = detectContextFetchUnbounded(cwd);
     if (contextFetchUnbounded)
         advisories.push(contextFetchUnbounded);
diff --git a/dist/checks/before/repo.js b/dist/checks/before/repo.js
index 65f20cef2..0a8cec2bf 100644
--- a/dist/checks/before/repo.js
+++ b/dist/checks/before/repo.js
@@ -278,7 +278,7 @@ export function detectInvalidEscalateSettings(cwd) {
 }
 const PLAN_FILE = /^(.+)-plan\.md$/;
 /** The FID's `docs/plans/{month}/logs/{FID}/status.jsonl` holds a ship `workflow-done` row. */
-function fidShipped(monthDir, fid) {
+export function fidShipped(monthDir, fid) {
     const file = path.join(monthDir, "logs", fid, "status.jsonl");
     if (!fs.existsSync(file))
         return false;
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index e3de7f24e..11b47e666 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -850,6 +850,51 @@ export function limitOf(o) {
         },
     };
 }
+/**
+ * The active ship run's merge arrivals (`ship-merge-pr` DONE rows plus `ship-gate-refusal`
+ * rows, plus `extraAttempts` for arrivals not yet recorded) against its `ship.merge` limit.
+ */
+export function routeShipMergeAttempt(o) {
+    const file = path.resolve(o.cwd, o.file);
+    const value = activeDoneSteps(readRuns(file), "ship", { step: "ship-merge-pr" }).length +
+        typedRowCount(file, "ship", "ship-gate-refusal") +
+        (o.extraAttempts ?? 0);
+    const limit = limitOf({
+        cwd: o.cwd,
+        point: "ship.merge",
+        run: { file, workflow: "ship" },
+        group: undefined,
+        allRuns: false,
+    });
+    return { value, max: limit.max, ask: limit.ask, exceeded: value > limit.max };
+}
+function readShipMergeAttempt(o) {
+    try {
+        return { ok: true, attempt: routeShipMergeAttempt(o) };
+    }
+    catch (error) {
+        return { ok: false, error };
+    }
+}
+/**
+ * The printed route of a merge arrival the `ship.merge` limit bounds: `within` while the
+ * limit holds, else `ask` with `limitNext`. No fields when the count cannot be read.
+ */
+export function shipMergeRoute(o) {
+    const read = readShipMergeAttempt(o);
+    if (!read.ok) {
+        o.log(`cannot count merge attempts in ${o.file}: ${String(read.error)}`);
+        return {};
+    }
+    const { value, max, ask, exceeded } = read.attempt;
+    return {
+        next: exceeded ? "ask" : o.within,
+        limitNext: exceeded ? o.limitNext : null,
+        mergeRounds: value,
+        mergeMax: max,
+        mergeAsk: ask,
+    };
+}
 /** The ask-only plan point's ask and where it came from: the run's frozen setting, else package.json. */
 function planAskOf(ctx) {
     const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 3acdb9924..a50d25f61 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -9,13 +9,17 @@
 // write itself stays an MCP call in the workflow; this prepares its body.
 import * as fs from "node:fs";
 import * as path from "node:path";
-import { CommandError, EXIT, runGit, } from "../lib.js";
+import { CommandError, EXIT, git, parseWorktreeHolding, repoRoot, runGit, sessionCheckout, } from "../lib.js";
+import { fidShipped } from "../../checks/before/repo.js";
+import { withCleanup } from "../ci/ci.js";
 import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitiveLines, } from "./plan-blocks.js";
 import { FID_PATTERNS } from "./fids.js";
+import { gitRaw, nulList } from "./ledgers.js";
+import { EXIT_SPLIT_BUCKET, resolveMonth, workflowLockFresh, workflowLockLive } from "./locks.js";
 import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, readContainedText, } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
-import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
+import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, issueClosed, stampMarker, trackerTarget, } from "./tracker.js";
 /** Exit code: no workstream parsed — the workflow's Failure Path. */
 export const EXIT_NONE = 3;
 const HEADING = /^(#{1,6})\s+(.*?)\s*$/;
@@ -575,6 +579,317 @@ function read(ctx) {
     }
     return { workstreams, plans: parsePlans(md) };
 }
+/** Log files a prune keeps, by name, at any depth. Plans and designs sit outside the log folders. */
+const KEPT_LOG_FILE = /^(?:status\.jsonl|build-install-skills\.md|[a-z]+-decision-\d+-\d+\.md)$/;
+/** The start of the name of a folder that holds moved files, inside the Git folder. */
+const HELD_PREFIX = "bkit-prune-";
+/** The size and modification time of `file`, or undefined when they cannot be read. */
+function stampOf(file) {
+    try {
+        const { size, mtimeNs } = fs.lstatSync(file, { bigint: true });
+        return `${size} ${mtimeNs}`;
+    }
+    catch {
+        return undefined;
+    }
+}
+function gitDirOf(checkout) {
+    const dir = git(checkout, ["rev-parse", "--absolute-git-dir"]);
+    if (dir === null)
+        throw new CommandError(EXIT.NO, "git rev-parse --absolute-git-dir failed");
+    return dir;
+}
+/** Make it before the first move, so that a run which cannot have one moves nothing. */
+const makeHeld = (checkout) => ({
+    dir: fs.mkdtempSync(path.join(gitDirOf(checkout), HELD_PREFIX)),
+    files: [],
+    read: new Map(),
+});
+/** Removes the folder `dir`. One that stays is logged, so it changes no outcome. */
+function dropHeld(dir, log) {
+    try {
+        fs.rmSync(dir, { recursive: true, force: true });
+    }
+    catch (err) {
+        log(`could not delete ${dir}: ${errorText(err)}`);
+    }
+}
+/**
+ * Removes the folder of `held` once its files count as deleted. It stays, and the log names
+ * it, while a path of `taken` or a file that changed since its stamp was read needs it.
+ */
+function settleHeld(held, log, taken = [], dropLog = log) {
+    const changed = held.files.filter((file) => stampOf(path.join(held.dir, file)) !== held.read.get(file));
+    if (taken.length > 0)
+        log(`left out of the commit, because something else is there now: ${taken.join(", ")}\nTheir earlier content stays in ${held.dir}`);
+    if (changed.length > 0)
+        log(`changed during the prune: ${changed.join(", ")}\nTheir newest content stays in ${held.dir}`);
+    if (taken.length === 0 && changed.length === 0)
+        dropHeld(held.dir, dropLog);
+}
+const errorText = (err) => (err instanceof Error ? err.message : String(err));
+/** The error `err` followed by what happened to the moved files. */
+const withOutcome = (err, outcome) => new CommandError(EXIT.NO, `${errorText(err)}\n${outcome}`);
+/** Whether nothing is at `file` and no file or symbolic link stands where its folders go. */
+function isFree(checkout, file) {
+    let at = checkout;
+    for (const part of file.split("/")) {
+        at = path.join(at, part);
+        try {
+            const stat = fs.lstatSync(at, { throwIfNoEntry: false });
+            if (stat === undefined)
+                return true;
+            if (!stat.isDirectory())
+                return false;
+        }
+        catch {
+            return false; // A path that cannot be inspected is not written to.
+        }
+    }
+    return false;
+}
+/** The log folders, `docs/plans/{YYYYMM}/logs/{FID}`, that hold `files`. */
+const logFoldersOf = (files) => [
+    ...new Set(files.map((f) => f.split("/").slice(0, 5).join("/"))),
+];
+const shellQuote = (value) => `'${value.replaceAll("'", `'\\''`)}'`;
+/**
+ * One shell line that brings back the deleted tracked files of `folders`, staged or not.
+ * It writes only files that are missing, so it never overwrites one.
+ */
+function recoveryCommand(checkout, folders) {
+    const run = `git -C ${shellQuote(checkout)}`;
+    const on = folders.map(shellQuote).join(" ");
+    // `git reset` given no path resets the whole index, so the list always holds one that
+    // matches nothing.
+    const none = shellQuote(`${folders[0]}/.no-such-file`);
+    return [
+        `${run} diff --cached -z --name-only --no-renames --diff-filter=D -- ${on} | { cat; printf '%s\\0' ${none}; } | ${run} --literal-pathspecs reset -q HEAD --pathspec-from-file=- --pathspec-file-nul`,
+        `${run} ls-files -z --deleted -- ${on} | ${run} checkout-index -z --stdin`,
+    ].join("; ");
+}
+/**
+ * Moves the files of `held` back, each only to a path that is free, and removes its folder
+ * when all are back. A file that cannot go back stays in the folder. Returns what happened,
+ * naming every such file with the command that brings it back.
+ */
+function putBack(checkout, held, log) {
+    const stuck = held.files.filter((file) => {
+        // `renameSync` replaces a file, so the path is checked right before each move.
+        if (!isFree(checkout, file))
+            return true;
+        try {
+            fs.mkdirSync(path.join(checkout, path.dirname(file)), { recursive: true });
+            fs.renameSync(path.join(held.dir, file), path.join(checkout, file));
+            return false;
+        }
+        catch (err) {
+            log(`could not move back ${file}: ${errorText(err)}`);
+            return true;
+        }
+    });
+    if (stuck.length === 0) {
+        dropHeld(held.dir, log);
+        return held.files.length === 0 ? "Nothing was changed." : "The moved files are restored.";
+    }
+    const others = stuck.length < held.files.length ? "The other moved files are restored.\n" : "";
+    const command = recoveryCommand(checkout, logFoldersOf(stuck));
+    return `${others}could not restore ${stuck.length} files, which stay in ${held.dir}:\n${stuck.join("\n")}\nBring them back with:\n${command}`;
+}
+/** Removes `dir` when it is empty. Returns whether it did, or why it could not. */
+function removeIfEmpty(dir) {
+    try {
+        if (!fs.existsSync(dir) || fs.readdirSync(dir).length > 0)
+            return false;
+        fs.rmdirSync(dir);
+        return true;
+    }
+    catch (err) {
+        return err instanceof Error ? err.message : String(err);
+    }
+}
+/**
+ * Removes the folders that deleting `file` left empty, up to and including `top`. Git
+ * tracks no folders, so one that cannot be removed is logged and changes no commit.
+ */
+function removeEmptied(checkout, file, top, log) {
+    for (let dir = path.posix.dirname(file); dir.startsWith(top); dir = path.posix.dirname(dir)) {
+        const done = removeIfEmpty(path.join(checkout, dir));
+        if (typeof done === "string")
+            log(`kept the folder ${dir}: ${done}`);
+        if (done !== true)
+            return;
+    }
+}
+/**
+ * Deletes the run files of one feature's log folder in `checkout`: each regular file
+ * that is in `HEAD`, has no staged or unstaged change, is not kept and is reached
+ * through no symbolic link, so Git can bring every one back. A failed deletion leaves
+ * no file moved. It commits nothing and checks no lock or worktree: the caller owns both.
+ * With `held`, the files are moved there and recorded, and the caller deletes that folder
+ * or moves them back, after a failure too.
+ */
+export function pruneFeature(checkout, fid, month, opts = {}) {
+    const folder = `docs/plans/${month}/logs/${fid}`;
+    const list = (args) => {
+        const res = gitRaw(checkout, ["--literal-pathspecs", ...args, "--", folder]);
+        if (res.status !== 0)
+            throw new CommandError(EXIT.NO, `git ${args[0]} failed: ${res.stderr}`);
+        return nulList(res.stdout);
+    };
+    // `H` only: an assume-unchanged or skip-worktree file can hide an edit from `status`.
+    const plain = new Set(list(["ls-files", "-v", "-z"])
+        .filter((e) => e.startsWith("H "))
+        .map((e) => e.slice(2)));
+    const root = fs.realpathSync(checkout);
+    // Read before `status`, so that a write after its answer changes the stamp.
+    const read = new Map([...plain].map((file) => [file, stampOf(path.join(root, file))]));
+    const changed = new Set(list(["status", "--porcelain", "-z", "--no-renames", "--untracked-files=no"]).map((e) => e.slice(3)));
+    const base = git(checkout, ["rev-parse", "HEAD"]);
+    if (base === null)
+        throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+    const found = { base, files: [], bytes: 0 };
+    for (const entry of list(["ls-tree", "-r", "-l", "-z", base])) {
+        const tab = entry.indexOf("\t");
+        const [mode, , , size] = entry.slice(0, tab).split(/ +/);
+        const file = entry.slice(tab + 1);
+        if (!mode.startsWith("100") || KEPT_LOG_FILE.test(path.posix.basename(file)))
+            continue;
+        if (changed.has(file) || !plain.has(file))
+            continue;
+        const abs = path.join(root, file);
+        if (fs.realpathSync(path.dirname(abs)) !== path.dirname(abs))
+            continue;
+        if (!fs.lstatSync(abs).isFile())
+            continue;
+        found.files.push(file);
+        found.bytes += Number(size);
+    }
+    if (opts.dryRun === true)
+        return found;
+    const log = opts.log ?? (() => { });
+    const held = opts.held ?? makeHeld(checkout);
+    try {
+        for (const file of found.files) {
+            const to = path.join(held.dir, file);
+            fs.mkdirSync(path.dirname(to), { recursive: true });
+            fs.renameSync(path.join(root, file), to);
+            held.files.push(file);
+            const stamp = read.get(file);
+            if (stamp !== undefined)
+                held.read.set(file, stamp);
+        }
+    }
+    catch (err) {
+        if (opts.held !== undefined)
+            throw err;
+        throw withOutcome(err, putBack(checkout, held, log));
+    }
+    for (const file of found.files)
+        removeEmptied(root, file, folder, log);
+    if (opts.held === undefined)
+        settleHeld(held, log);
+    return found;
+}
+/**
+ * Commits the deletion of the files of `held` and nothing else, then deletes its folder. A
+ * path where a file stands again is left out of the commit. The folder stays for such a path
+ * and for a file that changed. When no commit since `base` holds the deletions, the files
+ * are moved back and it throws.
+ */
+function commitDeletions(checkout, base, held, subject, log) {
+    const gone = [];
+    const taken = [];
+    for (const file of held.files)
+        (isFree(checkout, file) ? gone : taken).push(file);
+    let commit = null;
+    if (gone.length > 0) {
+        const args = ["--literal-pathspecs", "commit", "-m", `${subject} bkit [skip ci]`];
+        const res = gitRaw(checkout, [...args, "--pathspec-from-file=-", "--pathspec-file-nul"], {}, gone.map((p) => `${p}\0`).join(""));
+        commit =
+            res.status === 0 ? git(checkout, ["rev-parse", "HEAD"]) : landedCommit(checkout, base, gone);
+        if (res.status !== 0 && commit === null)
+            throw new CommandError(EXIT.NO, `git commit failed, nothing was pruned: ${res.stderr || "git ended without a message"}\n${putBack(checkout, held, log)}`);
+    }
+    settleHeld(held, log, taken, (m) => log(`the prune succeeded, but ${m}`));
+    return commit;
+}
+/** The commit since `since` that deleted `files`, when `HEAD` holds none of them; else null. */
+function landedCommit(checkout, since, files) {
+    const folders = logFoldersOf(files);
+    const held = gitRaw(checkout, ["ls-tree", "-r", "-z", "--name-only", "HEAD", "--", ...folders]);
+    if (held.status !== 0)
+        return null;
+    const inHead = new Set(nulList(held.stdout));
+    if (files.some((f) => inHead.has(f)))
+        return null;
+    const log = ["log", "-1", "--format=%H", "--no-renames", "--diff-filter=D", `${since}..HEAD`];
+    return git(checkout, [...log, "--", ...folders]) || null;
+}
+/** Tracked files of the log folders that are deleted and not committed, staged or not. */
+function uncommittedDeletions(checkout, month, fid) {
+    const res = gitRaw(checkout, [
+        "status",
+        "--porcelain",
+        "-z",
+        "--no-renames",
+        "--untracked-files=no",
+        "--",
+        "docs/plans",
+    ]);
+    if (res.status !== 0)
+        throw new CommandError(EXIT.NO, `git status failed: ${res.stderr}`);
+    return nulList(res.stdout)
+        .filter((e) => e[0] !== "A" && (e[0] === "D" || e[1] === "D"))
+        .map((e) => e.slice(3))
+        .filter((file) => {
+        const at = /^docs\/plans\/(\d{6})\/logs\/([^/]+)\//.exec(file);
+        return at !== null && (month ?? at[1]) === at[1] && (fid ?? at[2]) === at[2];
+    });
+}
+/** Throws while another Git process holds the index, because no commit could follow. */
+function requireFreeIndex(checkout) {
+    const at = git(checkout, ["rev-parse", "--git-path", "index.lock"]);
+    if (at !== null && !fs.existsSync(path.resolve(checkout, at)))
+        return;
+    throw new CommandError(EXIT.NO, `Git's index lock ${at ?? "could not be located"} is held, so nothing was deleted. Run again when it is gone.`);
+}
+/** Why `fid` is in use, or null: a held workflow lock, or a checkout on its branch. */
+function inUse(root, fid) {
+    if (workflowLockLive(root, fid) || workflowLockFresh(root, fid))
+        return "a workflow lock is held";
+    const common = git(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"]);
+    const list = runGit(root, ["worktree", "list", "--porcelain"]);
+    if (common === null || !list.ok)
+        return "its worktrees could not be listed";
+    const holder = parseWorktreeHolding(list.stdout, `feat/${fid}`, common, { includeMain: true });
+    return holder === null ? null : `open worktree at ${holder}`;
+}
+/** Every feature log folder of `checkout`, in one month bucket when `month` is given. */
+function logFolders(checkout, month) {
+    const dirs = (dir) => fs.existsSync(dir)
+        ? fs
+            .readdirSync(dir, { withFileTypes: true })
+            .filter((e) => e.isDirectory())
+            .map((e) => e.name)
+            .sort()
+        : [];
+    const plans = path.join(checkout, "docs", "plans");
+    return dirs(plans)
+        .filter((m) => /^\d{6}$/.test(m) && (month === undefined || m === month))
+        .flatMap((m) => dirs(path.join(plans, m, "logs"))
+        .filter((fid) => FID_PATTERNS.none.test(fid))
+        .map((fid) => ({ fid, month: m })));
+}
+/** Why the feature does not count as finished, or null. Throws when its issue cannot be read. */
+async function unfinished(checkout, { fid, month }) {
+    const target = trackerTarget(checkout, { fid });
+    if (target.tracker === "none" || target.issue === null) {
+        const monthDir = path.join(checkout, "docs", "plans", month);
+        return fidShipped(monthDir, fid) ? null : "no issue and no finished ship run";
+    }
+    return (await issueClosed(target)) ? null : "its issue is not closed";
+}
 export const plansCommand = {
     noun: "plans",
     summary: "Parse the organised design's suggested plans and workstreams and build the advisory comment.",
@@ -732,5 +1047,135 @@ export const plansCommand = {
                 return EXIT.OK;
             },
         },
+        prune: {
+            summary: "Delete a finished feature's run files and commit the deletions; plans, designs, step logs, decision and installed-skills files stay, and a feature in use is skipped.",
+            use: "by-hand",
+            flags: [
+                {
+                    name: "all",
+                    type: "boolean",
+                    help: "prune every feature whose issue is closed, or, with no issue, that has shipped",
+                },
+                {
+                    name: "fid",
+                    type: "string",
+                    help: "the feature to prune, without asking the tracker; with --all it counts as finished",
+                },
+                { name: "month", type: "string", help: "YYYYMM bucket of the log folders" },
+                { name: "dry-run", type: "boolean", help: "list files and sizes and change nothing" },
+            ],
+            output: {
+                dryRun: "whether nothing was changed",
+                features: "[{fid, month, files, bytes}] pruned, or to prune with --dry-run",
+                skipped: "[{fid, month, reason}] left untouched",
+                commit: "sha of the commit holding the deletions, or null",
+                leftover: "{files, restore} naming tracked log files that are deleted and uncommitted, with the command that brings them back, or null",
+            },
+            exitCodes: {
+                [EXIT_SPLIT_BUCKET]: "the feature has logs in more than one month bucket: pass --month",
+            },
+            run: async (ctx) => {
+                const all = ctx.flags.all === true;
+                const fid = ctx.flags.fid === undefined ? undefined : String(ctx.flags.fid);
+                const given = ctx.flags.month === undefined ? undefined : String(ctx.flags.month);
+                if (!all && fid === undefined)
+                    throw new CommandError(EXIT.USAGE, "pass --all or --fid");
+                if (fid !== undefined && !FID_PATTERNS.none.test(fid))
+                    throw new CommandError(EXIT.USAGE, `--fid must be a slug: ${FID_PATTERNS.none.source}`);
+                if (given !== undefined && !/^\d{6}$/.test(given))
+                    throw new CommandError(EXIT.USAGE, "--month must be YYYYMM");
+                const checkout = sessionCheckout(ctx.cwd);
+                const root = repoRoot(ctx.cwd);
+                const folders = all
+                    ? logFolders(checkout, given)
+                    : [{ fid: fid, month: resolveMonth(checkout, fid, given) }];
+                const dryRun = ctx.flags.dryRun === true;
+                const features = [];
+                const skipped = [];
+                const ready = [];
+                let unread = false;
+                let commit = null;
+                // Every issue is read before the first file is deleted.
+                for (const folder of folders) {
+                    const found = pruneFeature(checkout, folder.fid, folder.month, { dryRun: true });
+                    if (all && found.files.length === 0)
+                        continue;
+                    let reason = inUse(root, folder.fid);
+                    if (reason === null && folder.fid !== fid) {
+                        try {
+                            reason = await unfinished(checkout, folder);
+                        }
+                        catch (err) {
+                            unread = true;
+                            reason = `its issue could not be read: ${err instanceof Error ? err.message : String(err)}`;
+                        }
+                    }
+                    if (reason === null)
+                        ready.push({ ...folder, files: found.files.length });
+                    else
+                        skipped.push({ ...folder, reason });
+                }
+                const names = uncommittedDeletions(checkout, given, all ? undefined : fid);
+                const leftover = names.length === 0
+                    ? null
+                    : { files: names, restore: recoveryCommand(checkout, logFoldersOf(names)) };
+                // Logged as well as reported, so that a run that fails below still names them.
+                if (leftover !== null)
+                    ctx.log(`deleted earlier and not committed:\n${names.join("\n")}\nBring them back with:\n${leftover.restore}`);
+                const gitDir = gitDirOf(checkout);
+                for (const name of fs.readdirSync(gitDir).filter((n) => n.startsWith(HELD_PREFIX)))
+                    ctx.log(`left in place, from an earlier prune: ${path.join(gitDir, name)}`);
+                if (!dryRun && ready.some((f) => f.files > 0))
+                    requireFreeIndex(checkout);
+                const remove = (held) => {
+                    for (const { fid: id, month } of ready) {
+                        const reason = inUse(root, id);
+                        if (reason !== null) {
+                            skipped.push({ fid: id, month, reason });
+                            continue;
+                        }
+                        const { files, bytes } = pruneFeature(checkout, id, month, {
+                            dryRun,
+                            held,
+                            log: ctx.log,
+                        });
+                        if (all && files.length === 0)
+                            continue;
+                        features.push({ fid: id, month, files: files.length, bytes });
+                    }
+                };
+                const report = () => ctx.emit({ dryRun, features, skipped, commit, leftover });
+                if (dryRun) {
+                    remove();
+                    report();
+                }
+                else {
+                    // Read before the first move: a commit that landed is one after this.
+                    const base = git(checkout, ["rev-parse", "HEAD"]);
+                    if (base === null)
+                        throw new CommandError(EXIT.NO, "git rev-parse HEAD failed");
+                    const held = makeHeld(checkout);
+                    // SIGINT and SIGTERM wait for this: every moved file is committed or moved back.
+                    let failure;
+                    await withCleanup(() => {
+                        try {
+                            remove(held);
+                        }
+                        catch (err) {
+                            failure = err;
+                        }
+                    }, () => {
+                        if (failure !== undefined)
+                            throw withOutcome(failure, putBack(checkout, held, ctx.log));
+                        const pruned = features.filter((f) => f.files > 0);
+                        const what = pruned.length === 1 ? pruned[0].fid : `${pruned.length} features`;
+                        const subject = `docs(plans): prune run files of ${what}`;
+                        commit = commitDeletions(checkout, base, held, subject, ctx.log);
+                        report();
+                    });
+                }
+                return unread ? EXIT.USE_MCP : EXIT.OK;
+            },
+        },
     },
 };
diff --git a/dist/commands/workflow/prs.js b/dist/commands/workflow/prs.js
index 1132bd606..2f250c848 100644
--- a/dist/commands/workflow/prs.js
+++ b/dist/commands/workflow/prs.js
@@ -12,6 +12,7 @@ import { readBkitConfig } from "../../shared/settings.js";
 import { actionHash, actionKey, alreadyDone, appendLine, recordAction, runNumber, statusTimestamp, } from "../../ledgers/status.js";
 import { bodySkipToken, CommandError, DEV, EXIT, ghUnavailable, git, isSharedBranch, MAIN, parseJson, repoRoot, runGh, runGit, SKIP_CI_TOKEN, } from "../lib.js";
 import { fidProblem } from "./fids.js";
+import { shipMergeRoute } from "./counters.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { resolveOwnerRepo } from "./repo.js";
 import { writeBodyFile } from "./tracker.js";
@@ -585,6 +586,35 @@ export function mergePr(cwd, o, log) {
     }
     return classify(after.pr);
 }
+/**
+ * What ship does after `merge --ship-retry`. A retried refusal counts this attempt, whose
+ * `ship-merge-pr` row is not written yet.
+ */
+function mergeRoute(o) {
+    const fixed = (next) => ({ next, nextStep: null, limitNext: null });
+    const { code, out } = o.result;
+    if (out.state === "MERGED")
+        return fixed("merged");
+    if (code === EXIT.USE_MCP)
+        return fixed(null);
+    if (out.route !== "revalidate" && out.route !== "integrate")
+        return fixed("failure");
+    const within = out.route === "revalidate" ? "step-9" : "step-3";
+    return {
+        ...shipMergeRoute({
+            cwd: o.cwd,
+            file: o.file,
+            within,
+            limitNext: within,
+            extraAttempts: 1,
+            log: o.log,
+        }),
+        nextStep: null,
+        ...(out.route === "revalidate"
+            ? { reconcileRequired: true, revalidateReason: "gate-refusal" }
+            : {}),
+    };
+}
 /** Whether dev demands status checks (ruleset or branch protection): CI must then pass at the PR head. */
 export function devRequiresChecks(gh, repo) {
     const rules = gh(["api", `repos/${repo}/rules/branches/dev`]);
@@ -1022,7 +1052,7 @@ export const prsCommand = {
             },
         },
         merge: {
-            summary: "Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back.",
+            summary: "Squash-merge a PR with an empty body (skipped when already MERGED) and read its state back; with --ship-retry --file it prints next, nextStep and limitNext.",
             use: "workflow",
             flags: [
                 {
@@ -1063,6 +1093,11 @@ export const prsCommand = {
                     type: "boolean",
                     help: "exit 7 when the PR did not reach MERGED (default: report it, exit 0)",
                 },
+                {
+                    name: "file",
+                    type: "string",
+                    help: "with --ship-retry: status.jsonl, to print the next ship route against ship.merge",
+                },
             ],
             output: {
                 merged: "the PR is MERGED",
@@ -1074,6 +1109,14 @@ export const prsCommand = {
                 failures: "0 when merged, else 1",
                 route: "--ship-retry: merged | revalidate | integrate | stop",
                 reason: "--ship-retry: the reread decision or refusal",
+                next: "--ship-retry --file: merged | step-9 | step-3 | ask | failure; null on exit 80; absent when the merge count cannot be read",
+                nextStep: "--ship-retry --file: null",
+                limitNext: "next = ask: the route a further allowance takes (step-9 | step-3)",
+                reconcileRequired: "--ship-retry --file, route revalidate: true",
+                revalidateReason: "--ship-retry --file, route revalidate: gate-refusal",
+                mergeRounds: "revalidate / integrate: arrivals counted against ship.merge, this one included",
+                mergeMax: "revalidate / integrate: the ship.merge limit, allowances included",
+                mergeAsk: "revalidate / integrate: the ship.merge ask setting, false when headless",
             },
             exitCodes: {
                 [EXIT_GH_FAILED]: "gh could not read the PR",
@@ -1093,6 +1136,7 @@ export const prsCommand = {
                 if (parsed !== undefined && !parsed.ok)
                     throw new CommandError(EXIT.USAGE, "merge facts JSON is unreadable");
                 const facts = parsed?.ok ? parsed.value : undefined;
+                const file = ctx.flags.shipRetry === true ? str(ctx.flags.file) : undefined;
                 let subject = str(ctx.flags.subject);
                 if (subject === undefined) {
                     const candidate = typeof facts === "object" && facts !== null && "before" in facts
@@ -1105,6 +1149,8 @@ export const prsCommand = {
                         : probePr(ctx.cwd, { number, state: "open", repo: str(ctx.flags.ownerRepo) });
                     if (pr.kind === "unavailable") {
                         ctx.log(`${pr.message} — merge through merge_pull_request`);
+                        if (file !== undefined)
+                            ctx.emit({ next: null });
                         return EXIT.USE_MCP;
                     }
                     if (pr.kind === "failed" || !pr.pr) {
@@ -1124,7 +1170,12 @@ export const prsCommand = {
                     repo: str(ctx.flags.ownerRepo),
                     facts,
                 }, ctx.log);
-                ctx.emit(r.out);
+                ctx.emit({
+                    ...r.out,
+                    ...(file === undefined
+                        ? {}
+                        : mergeRoute({ cwd: ctx.cwd, file, result: r, log: ctx.log })),
+                });
                 if (r.code !== EXIT.OK)
                     return r.code;
                 return ctx.flags.expectMerged === true && !r.out.merged ? EXIT_NOT_MERGED : EXIT.OK;
diff --git a/dist/commands/workflow/runs.js b/dist/commands/workflow/runs.js
index 8f6267a93..ca7260939 100644
--- a/dist/commands/workflow/runs.js
+++ b/dist/commands/workflow/runs.js
@@ -29,6 +29,7 @@ import { TIMEOUTS } from "../../shared/timeouts.js";
 import { FID_PATTERNS, fromBranch, fromMarker, issueIdOf, readIssueTracker } from "./fids.js";
 import { AUTO_LABEL, AUTO_ROUTE_SUFFIX } from "./issues.js";
 import { fetchRemoteRef, pushBranch } from "./branches.js";
+import { shipMergeRoute } from "./counters.js";
 import { activeRecord, appendRecordCommit, checkMonthFid, checkOnlyBookkeeping, commitOwnSet, markRecordPushed, readRecord, retriggerCommit, } from "./ledgers.js";
 import { closeTransportRow, crossCheckFile, devRequiresChecks, prRepoSlug, probePr, validPrFacts, } from "./prs.js";
 import { originOwnerRepo, resolveOwnerRepo, splitSlug } from "./repo.js";
@@ -1784,8 +1785,45 @@ function logResolvedPrRepo(repoFlag, prNumber, pr, log) {
         log(`PR ${prNumber} resolved in ${repoFlag}`);
     }
 }
+/** What ship does after a gate result; the `ship.merge` limit bounds the retried refusals. */
+function gateRoute(o) {
+    const fixed = (next, nextStep = null) => ({
+        next,
+        nextStep,
+        limitNext: null,
+    });
+    const debug = o.fid === undefined ? null : `/bkit-debug ${o.fid}`;
+    const bounded = (within, limitNext) => shipMergeRoute({ cwd: o.cwd, file: o.file, within, limitNext, log: o.log });
+    switch (o.code) {
+        case EXIT.OK:
+            return fixed("merge");
+        case EXIT.USE_MCP:
+            return fixed(null);
+        case GATE.NO_RUN:
+        case GATE.IN_PROGRESS:
+        case GATE.SUPERSEDED:
+            return {
+                ...bounded("step-9", "step-9"),
+                nextStep: null,
+                revalidateReason: "gate-refusal",
+            };
+        case GATE.FAILED: {
+            if (!o.regenerable)
+                return fixed("failure", debug);
+            const route = bounded("regenerate", "sub-step-1");
+            return { ...route, nextStep: route.next === "ask" ? debug : null };
+        }
+        case GATE.NOT_BOOKKEEPING:
+            return { ...bounded("step-3", "step-3"), nextStep: null, reconcileRequired: true };
+        case GATE.STALE_BASE:
+            return { ...bounded("step-3", "step-3"), nextStep: null };
+        default:
+            return fixed("failure");
+    }
+}
 async function runGate(ctx) {
     const f = ctx.flags;
+    const routed = (f.record !== undefined || f.file !== undefined) && f.capstoneOnly !== true;
     const month = str(f.month);
     const fid = str(f.fid);
     if (month !== undefined && !/^[0-9]{6}$/.test(month))
@@ -1915,6 +1953,8 @@ async function runGate(ctx) {
                 : probePr(ctx.cwd, { number: prNumber, state: "open", repo: str(f.repo) });
         if (pr.kind === "unavailable") {
             ctx.log(pr.message);
+            if (routed)
+                ctx.emit({ next: null });
             return EXIT.USE_MCP;
         }
         const info = pr.kind === "ok" ? pr.pr : undefined;
@@ -1928,6 +1968,7 @@ async function runGate(ctx) {
                 head: null,
                 mergeHead: null,
                 reason: "PR unreadable",
+                ...(routed ? { next: "failure", nextStep: null, limitNext: null } : {}),
             });
             return GATE.API_ERROR;
         }
@@ -2169,6 +2210,16 @@ async function runGate(ctx) {
                 verifyingRunUrl: verifyingRun?.html_url ?? null,
             }
             : {}),
+        ...(routed
+            ? gateRoute({
+                cwd: ctx.cwd,
+                file: recordFile ?? String(f.file),
+                code: r.code,
+                regenerable: r.regenerable,
+                fid: str(f.fid),
+                log: ctx.log,
+            })
+            : {}),
     });
     return r.code;
 }
@@ -2193,6 +2244,7 @@ async function runRevalidate(ctx) {
     const pr = probePr(ctx.cwd, { number: String(f.pr), state: "open", repo: repoFlag });
     if (pr.kind === "unavailable") {
         ctx.log(pr.message);
+        ctx.emit({ next: null });
         return EXIT.USE_MCP;
     }
     logResolvedPrRepo(str(f.repo), String(f.pr), pr.kind === "ok" ? pr.pr : undefined, ctx.log);
@@ -2232,6 +2284,14 @@ async function runRevalidate(ctx) {
             probe: null,
             dispatched: false,
             wait: null,
+            nextStep: null,
+            ...shipMergeRoute({
+                cwd: ctx.cwd,
+                file: status,
+                within: "step-3",
+                limitNext: "step-3",
+                log: ctx.log,
+            }),
         });
         return 21;
     }
@@ -2249,12 +2309,13 @@ async function runRevalidate(ctx) {
         dispatched: false,
         wait: null,
     };
+    const mcpRoute = (code) => (code === EXIT.USE_MCP ? { next: null } : {});
     if (validated !== entry || reason === "gate-refusal") {
         out.revalidated = true;
         // Probe first: a run may already exist at this head; dispatch only on none.
         const probe = await waitFor(ctx.cwd, { head: validated, branch, until: "present", dispatchIfAbsent: true }, d);
         if (probe.code !== EXIT.OK) {
-            ctx.emit({ ...out, probe: probe.out });
+            ctx.emit({ ...out, probe: probe.out, ...mcpRoute(probe.code) });
             return probe.code;
         }
         if (probe.out.dispatched === true) {
@@ -2286,7 +2347,7 @@ async function runRevalidate(ctx) {
             wait: wait.out,
         });
         if (wait.code !== EXIT.OK) {
-            ctx.emit(out);
+            ctx.emit({ ...out, ...mcpRoute(wait.code) });
             return wait.code;
         }
     }
@@ -2695,7 +2756,7 @@ export const runsCommand = {
             run: runDispatch,
         },
         gate: {
-            summary: "Ship merge gate: the capstone job present and green at the head (exit 0), or why not.",
+            summary: "Ship merge gate: the capstone job present and green at the head (exit 0), or why not; with --record or --file it prints next, nextStep and limitNext.",
             use: "workflow",
             flags: [
                 {
@@ -2795,6 +2856,14 @@ export const runsCommand = {
                 skippedLanes: "lanes that concluded skipped (reported, refuse only when required)",
                 nonBookkeepingPaths: "paths past --validated outside the allow-list (code 17)",
                 reason: "why — the refusal or pass line",
+                next: "with --record or --file and no --capstone-only: merge | step-3 | step-9 | regenerate | ask | failure; null on exit 80; absent when the merge count cannot be read",
+                nextStep: "/bkit-debug {--fid} for red CI that ship cannot regenerate, else null",
+                limitNext: "next = ask: the route a further allowance takes (step-3 | step-9 | sub-step-1)",
+                reconcileRequired: "true on exit 17",
+                revalidateReason: "gate-refusal on exit 10, 11 and 14",
+                mergeRounds: "arrivals counted against ship.merge (bounded refusals)",
+                mergeMax: "the ship.merge limit, allowances included (bounded refusals)",
+                mergeAsk: "the ship.merge ask setting, false when headless (bounded refusals)",
             },
             exitCodes: {
                 [GATE.NO_RUN]: "no run of the CI workflow at the head",
@@ -2812,7 +2881,7 @@ export const runsCommand = {
             run: runGate,
         },
         revalidate: {
-            summary: "Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete.",
+            summary: "Ship: pick the head CI must pass at, probe for a run there, dispatch only when none, wait for it to complete; on exit 21 it prints next, nextStep and limitNext.",
             use: "workflow",
             flags: [
                 {
@@ -2862,6 +2931,12 @@ export const runsCommand = {
                 probe: "the presence probe's wait result, or null",
                 dispatched: "the probe found no run and dispatched one",
                 wait: "the completion wait's result, or null",
+                next: "exit 21: step-3 | ask (absent when the merge count cannot be read); null on exit 80",
+                nextStep: "exit 21: null",
+                limitNext: "exit 21 with next = ask: step-3, else null",
+                mergeRounds: "exit 21: arrivals counted against ship.merge",
+                mergeMax: "exit 21: the ship.merge limit, allowances included",
+                mergeAsk: "exit 21: the ship.merge ask setting, false when headless",
             },
             exitCodes: {
                 [EXIT_TRIGGER_FAILED]: "no run and gh workflow run failed",
diff --git a/dist/commands/workflow/tracker.js b/dist/commands/workflow/tracker.js
index 4173a43bb..1631d7c61 100644
--- a/dist/commands/workflow/tracker.js
+++ b/dist/commands/workflow/tracker.js
@@ -735,6 +735,39 @@ function isTerminal(tracker, state, category) {
         return category === "completed" || category === "canceled";
     return category === "done";
 }
+/**
+ * Whether the issue is finished, from its state alone. Throws `TrackerError` when the
+ * state cannot be read, so a caller never takes a failed read for an answer.
+ */
+export async function issueClosed(t) {
+    if (t.issue === null || t.tracker === "none")
+        throw new TrackerError("not-found", "no issue");
+    let state = "";
+    let category = "";
+    if (t.tracker === "github") {
+        const path = `repos/${t.ownerRepo}/issues/${t.issue}`;
+        state = gh(t, ["api", path, "--jq", ".state"]).trim();
+    }
+    else if (t.tracker === "linear") {
+        const data = await linearGql("query($id: String!) { issue(id: $id) { state { type } } }", {
+            id: t.issue,
+        });
+        category = str(asRecord(asRecord(data.issue).state).type);
+    }
+    else {
+        const raw = await JiraSession.open().call(JIRA_TOOLS.getIssue, {
+            cloudId: jiraSite(t),
+            issueIdOrKey: t.issue,
+            view: "evidence",
+        });
+        const status = asRecord(asRecord(asRecord(raw).fields).status);
+        category = str(asRecord(status.statusCategory).key);
+    }
+    if (state === "" && category === "") {
+        throw new TrackerError("not-found", `${t.tracker}: ${t.issue} has no readable state`);
+    }
+    return isTerminal(t.tracker, state, category);
+}
 // ADF nodes whose children are inline text; every other node's children are blocks, one per line.
 const ADF_INLINE = new Set(["paragraph", "heading", "codeBlock", "mediaSingle"]);
 /** An Atlassian Document Format node as text: headings as `#` lines, blocks one per line. */
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index 3bfda2260..036c40501 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -862,6 +862,7 @@ const SHIPPED_AWAKE_HASHES = [
     "a686bf75700f2ff54de2cedd3b7afc943774da40a68c243b9911bc435742f434",
     "0842c2e2789a1c77935655130de5b8cf253bfe0655407834f23a6abaaf1b0bb1",
     "0dce1b50638cd609183a871ed8d0d9e3d20c545073f0a32f18526d6f38b5b748",
+    "4e3f08ea380afcd93d46f194aa637b015cd47254cfc302b30fd18118bf88a202",
 ];
 // The machine-lock script runs a command holding its own tests lock under
 // scripts/ci/bkit-test-awake.mjs --hold-s: write the template there when the file is missing,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 539d4bea3..77125f852 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -125,22 +125,26 @@ config:
 flowchart LR
   %% Generated by bkit-graphify-rollup.py — do not edit
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
-    n_bkit_core_engine_checks["checks<br/>376 symbols · 19 files"]
+    n_bkit_core_engine_checks["checks<br/>377 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3016 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>3053 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>550 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>332 symbols · 15 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
-  nscripts_harvest["scripts/harvest<br/>178 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|678| n_bkit_core_engine_ledgers
+  subgraph gnscripts["scripts"]
+    nscripts_ci["ci<br/>53 symbols · 7 files"]
+    nscripts_gate["gate<br/>89 symbols · 3 files"]
+    nscripts_harvest["harvest<br/>178 symbols · 4 files"]
+  end
+  n_bkit_core_engine_commands -->|679| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|607| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|259| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|171| n_bkit_core_engine_shared
-  n_bkit_core_engine_commands -->|106| n_bkit_core_engine_checks
+  n_bkit_core_engine_commands -->|109| n_bkit_core_engine_checks
   n_bkit_core_engine_checks -->|102| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|78| n_bkit_core_engine_render
   n_bkit_core_engine_install -->|78| n_bkit_core_engine_render
@@ -159,20 +163,24 @@ flowchart LR
   n_bkit_core_engine_checks -->|13| n_bkit_core_engine_ledgers
   n_bkit_core_engine_tools -->|11| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|10| n_bkit_core_engine_cli
+  nscripts_gate -->|8| nscripts_ci
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install
   n_bkit_core_engine_render -->|7| n_bkit_core_engine_install
   n_bkit_core_engine_checks -->|6| n_bkit_core_engine_render
   n_bkit_core_engine_cli -->|6| n_bkit_core_engine_shared
-  style gn_bkit_core_engine fill:#59636e0a,stroke:#59636e,stroke-width:2px
+  style gn_bkit_core_engine fill:#1a7f370a,stroke:#1a7f37,stroke-width:2px
+  style gnscripts fill:#0a7b830a,stroke:#0a7b83,stroke-width:2px
   style n_bkit_core_engine_checks stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
-  style n_bkit_core_engine_cli stroke:#8250df,stroke-width:2px,fill:#8250df14
-  style n_bkit_core_engine_commands stroke:#0969da,stroke-width:2px,fill:#0969da14
-  style n_bkit_core_engine_install stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style n_bkit_core_engine_cli stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_commands stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style n_bkit_core_engine_install stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_ledgers stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
-  style n_bkit_core_engine_render stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style n_bkit_core_engine_render stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_shared stroke:#cf222e,stroke-width:4px,stroke-dasharray:8 4,fill:#cf222e26
-  style n_bkit_core_engine_tools stroke:#0969da,stroke-width:2px,fill:#0969da14
-  style nscripts_harvest stroke:#8250df,stroke-width:2px,fill:#8250df14
+  style n_bkit_core_engine_tools stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style nscripts_ci stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style nscripts_gate stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
+  style nscripts_harvest stroke:#0a7b83,stroke-width:2px,fill:#0a7b8314
   linkStyle 0 stroke:#59636e,stroke-width:6px
   linkStyle 1 stroke:#59636e,stroke-width:6px
   linkStyle 2 stroke:#59636e,stroke-width:6px
@@ -201,6 +209,7 @@ flowchart LR
   linkStyle 25 stroke:#59636e80,stroke-width:2px
   linkStyle 26 stroke:#59636e80,stroke-width:2px
   linkStyle 27 stroke:#59636e80,stroke-width:2px
+  linkStyle 28 stroke:#59636e80,stroke-width:2px
 ```
 
 ## Architecture — modules
@@ -255,7 +264,7 @@ flowchart LR
         n_bkit_core_engine_checks_after_tools["tools<br/>22 symbols · 1 files"]
       end
       subgraph gn_bkit_core_engine_checks_before[".bkit/core/engine/checks/before"]
-        n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>20 symbols · 1 files"]
+        n_bkit_core_engine_checks_before_context_fetch["context-fetch<br/>21 symbols · 1 files"]
         n_bkit_core_engine_checks_before_env["env<br/>8 symbols · 1 files"]
         n_bkit_core_engine_checks_before_files["files<br/>19 symbols · 1 files"]
         n_bkit_core_engine_checks_before_repo["repo<br/>19 symbols · 1 files"]
@@ -285,7 +294,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>147 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_counters["counters<br/>66 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_counters["counters<br/>69 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>63 symbols · 1 files"]
@@ -298,14 +307,14 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>124 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>69 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>56 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_prs["prs<br/>65 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>86 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>75 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_runs["runs<br/>118 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runtime["runtime<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_scrub_secrets["scrub-secrets<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_status["status<br/>45 symbols · 1 files"]
@@ -322,7 +331,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_changed["tests-changed<br/>22 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>22 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_tracker["tracker<br/>91 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_tracker["tracker<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_workflows["workflows<br/>139 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>97 symbols · 1 files"]
       end
@@ -364,6 +373,8 @@ flowchart LR
       n_bkit_core_engine_tools_instructions_sources["instructions-sources<br/>52 symbols · 1 files"]
     end
   end
+  nscripts_ci["scripts/ci<br/>41 symbols · 6 files"]
+  nscripts_gate["scripts/gate<br/>89 symbols · 3 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|134| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|111| n_bkit_core_engine_commands_lib
@@ -377,12 +388,12 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|46| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|45| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_counters -->|43| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|43| n_bkit_core_engine_commands_workflow_test_identity
-  n_bkit_core_engine_commands_workflow_counters -->|42| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_steps -->|42| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|42| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_counters -->|40| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_counters -->|41| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_ci_ci -->|38| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_challenge -->|35| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_context -->|35| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -398,6 +409,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|30| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_decisions -->|29| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_plans -->|29| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_steps -->|29| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_tests -->|29| n_bkit_core_engine_commands_workflow_junit
   n_bkit_core_engine_commands_workflow_open_decision -->|26| n_bkit_core_engine_commands_workflow_plan_blocks
@@ -492,6 +504,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_package_roots
   n_bkit_core_engine_install_modules_index -->|13| n_bkit_core_engine_install_modules_core
   n_bkit_core_engine_render_hosts -->|13| n_bkit_core_engine_render_models
+  n_bkit_core_engine_checks_before_index -->|12| n_bkit_core_engine_checks_before_context_fetch
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|12| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
@@ -505,6 +518,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_compaction_advice -->|11| n_bkit_core_engine_shared_chats
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_plans -->|11| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_plans -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_run_facts -->|11| n_bkit_core_engine_commands_workflow_review_findings
   n_bkit_core_engine_commands_workflow_steps -->|11| n_bkit_core_engine_commands_workflow_tasks
@@ -518,12 +532,11 @@ flowchart LR
   n_bkit_core_engine_render_models -->|11| n_bkit_core_engine_render_hosts
   n_bkit_core_engine_shared_settings -->|11| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_commands_install_upgrade -->|10| n_bkit_core_engine_install_manifest
-  n_bkit_core_engine_checks_before_index -->|10| n_bkit_core_engine_checks_before_context_fetch
   n_bkit_core_engine_commands_workflow_branches -->|10| n_bkit_core_engine_shared_branches
   n_bkit_core_engine_commands_workflow_decisions -->|10| n_bkit_core_engine_commands_workflow_counters
   n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_status -->|10| n_bkit_core_engine_shared_settings
@@ -582,6 +595,7 @@ flowchart LR
   n_bkit_core_engine_install_modules_cursor -->|8| n_bkit_core_engine_install_cloud_env
   n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_install_project_docs
   n_bkit_core_engine_install_template_copies -->|8| n_bkit_core_engine_shared_package_roots
+  nscripts_gate -->|8| nscripts_ci
   n_bkit_core_engine_cli -->|7| n_bkit_core_engine_install_manifest
   n_bkit_core_engine_checks_after_github -->|7| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_checks_after_index -->|7| n_bkit_core_engine_checks_tips_index
@@ -611,6 +625,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_decisions -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_disk -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_open_decision -->|7| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_plans -->|7| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_review_findings -->|7| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|7| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_status -->|7| n_bkit_core_engine_commands_workflow_step_table
@@ -656,7 +671,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_guard -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
-  n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_review -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_run_facts -->|6| n_bkit_core_engine_ledgers_status
@@ -804,6 +818,8 @@ flowchart LR
   style n_bkit_core_engine_shared_settings stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_tools_instructions stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
   style n_bkit_core_engine_tools_instructions_sources stroke:#1a7f37,stroke-width:2px,fill:#1a7f3714
+  style nscripts_ci stroke:#59636e,stroke-width:2px,fill:#59636e14
+  style nscripts_gate stroke:#59636e,stroke-width:2px,fill:#59636e14
   style nscripts_harvest stroke:#59636e,stroke-width:2px,fill:#59636e14
   linkStyle 0 stroke:#59636e,stroke-width:6px
   linkStyle 1 stroke:#59636e,stroke-width:6px
@@ -916,7 +932,7 @@ flowchart LR
   linkStyle 108 stroke:#59636e,stroke-width:6px
   linkStyle 109 stroke:#59636e,stroke-width:6px
   linkStyle 110 stroke:#59636e,stroke-width:6px
-  linkStyle 111 stroke:#59636eb3,stroke-width:3px
+  linkStyle 111 stroke:#59636e,stroke-width:6px
   linkStyle 112 stroke:#59636eb3,stroke-width:3px
   linkStyle 113 stroke:#59636eb3,stroke-width:3px
   linkStyle 114 stroke:#59636eb3,stroke-width:3px
@@ -1022,9 +1038,9 @@ flowchart LR
   linkStyle 214 stroke:#59636eb3,stroke-width:3px
   linkStyle 215 stroke:#59636eb3,stroke-width:3px
   linkStyle 216 stroke:#59636eb3,stroke-width:3px
-  linkStyle 217 stroke:#59636e80,stroke-width:2px
-  linkStyle 218 stroke:#59636e80,stroke-width:2px
-  linkStyle 219 stroke:#59636e80,stroke-width:2px
+  linkStyle 217 stroke:#59636eb3,stroke-width:3px
+  linkStyle 218 stroke:#59636eb3,stroke-width:3px
+  linkStyle 219 stroke:#59636eb3,stroke-width:3px
   linkStyle 220 stroke:#59636e80,stroke-width:2px
   linkStyle 221 stroke:#59636e80,stroke-width:2px
   linkStyle 222 stroke:#59636e80,stroke-width:2px
@@ -1118,6 +1134,9 @@ flowchart LR
   linkStyle 310 stroke:#59636e80,stroke-width:2px
   linkStyle 311 stroke:#59636e80,stroke-width:2px
   linkStyle 312 stroke:#59636e80,stroke-width:2px
+  linkStyle 313 stroke:#59636e80,stroke-width:2px
+  linkStyle 314 stroke:#59636e80,stroke-width:2px
+  linkStyle 315 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 3b20b4522..888bb7094 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1313,5 +1313,12 @@
 {"schema":3,"ts":1798611042580,"firstTs":1798611042580,"updates":1,"kind":"decision","key":"1147-launcher-gaps-fixed-before-dev-push","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1147#issuecomment-8210076767","https://github.com/cbartens/bkit/issues/1435"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"The remaining launcher gaps from the reviews of #1395 are fixed before `dev` is pushed.","description":"#1435 fixes them in a small local build: `launch.ts`, its two test files, the matching sentences in `docs/security.md` and `.bkit/core/.bkit/providers.md`, and the rebuilt copies. #1395 lands on local `dev` first. No branch that contains that landing goes to GitHub before #1435 has landed.","rationale":"The owner answered \"Q54 A\" in the manager's chat of managed run #1147 on 2026-12-30. The repo is public, so the ledger rows that describe the gaps go out together with the fix.","alternatives":"Push `dev` first and fix the gaps later.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798611307771,"firstTs":1798611307771,"updates":1,"kind":"decision","key":"1147-dev-push-may-carry-other-chats-code","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1147#issuecomment-8211883240","https://github.com/cbartens/bkit/issues/1206"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"In managed run #1147, a push of `dev` may carry the code of #1436 and #1437 and the landings of #1003, #1013 and #981.","description":"Covered: `c33ca5ce0` (#1436), `0b8016ca4` (#1437), and each landing of #1003, #1013 and #981 by the manager run under #1206 once its issue is closed as completed. Any other foreign code is a new question. The push still waits until #1435 has landed, and the full checks run before it.","rationale":"The owner answered \"Q56 A\" in the manager's chat of managed run #1147 on 2026-12-30.","alternatives":"Cover only #1436 and #1437 and ask again for each later landing, or do not push yet.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798611717088,"firstTs":1798611717088,"updates":1,"kind":"decision","key":"1003-plan-review-and-sensitive-files-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1003#issuecomment-8212061034","https://github.com/cbartens/bkit/issues/1003#issuecomment-8212060660","1003-ship-merge-gate-keeps-existing-routes"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"The build of #1003 may run without a stop for the plan review and may make the protected edits listed in its spec corrections of 30 December 2026.","description":"It holds only while the build's own plan has the same five tasks with those corrections and changes no other protected file. Anything beyond that is a new question for the owner.","rationale":"The owner answered \"q1 A\" in the manager's chat of managed run #1206 on 2026-12-30.","alternatives":"Approve the edits but review the converted plan first, or hold the build.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798613938692,"firstTs":1798599200576,"updates":2,"kind":"decision","key":"1399-ctrl-c-leftovers-get-five-seconds-then-one-term","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1399#issuecomment-8207577156","https://github.com/cbartens/bkit/issues/1399"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"After a Ctrl-C at a terminal, the test wrapper treats leftover processes as it did before #1399. The rule with 5 seconds and one `SIGTERM` is not used.","description":"The rule was built as the last fix round. Its review found a MEDIUM fault: the wrapper could wait for a background job for as long as the job lives. So the way back that the owner approved with the rule was taken, and the rest of the build lands without it.","rationale":"The owner answered \"Q35 A\" in the manager's chat of managed run #1147 on 2026-12-30. That answer includes the way back when a review finds anything above LOW.","alternatives":"Repair the rule in another round.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798614494863,"firstTs":1798614494863,"updates":1,"kind":"decision","key":"1003-tests-pinned-to-removed-merge-text-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1003#issuecomment-8212433656","1003-plan-review-and-sensitive-files-approved"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"The build of #1003 may change owner-wait-rows.test.ts, and any other test file with a check tied to the text that ship Steps 9 and 10 lose.","description":"Only test files, and only checks tied to the removed text. Each check is replaced by an equal one on the printed route, never removed or loosened. The landing report names every such file. It extends the decision `1003-plan-review-and-sensitive-files-approved`.","rationale":"The owner answered \"Q3 A\" in the manager's chat of managed run #1206 on 2026-12-30.","alternatives":"Approve owner-wait-rows.test.ts only, or leave it alone, which makes the test fail.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798614494868,"firstTs":1798614494868,"updates":1,"kind":"decision","key":"1013-plan-signed-and-sensitive-files-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-8212220621","docs/plans/202612/1013-tests-workflows-engine-plan.md","1005-keep-debug-step3-and-auto-exits-in-1005"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"The owner signed the plan of #1013 as corrected on 30 December 2026: all three confirmation boxes, the protected edits it lists, and the plan review in advance.","description":"It holds while the plan keeps its four tasks and changes no other protected file. #1013 closes with the debug routing left to #1005. The build starts once #1003 has landed, if the managed run is still below US$100.","rationale":"The owner answered \"Q2 A\" in the manager's chat of managed run #1206 on 2026-12-30.","alternatives":"Sign with a change, or hold the build.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798623920216,"firstTs":1798623920216,"updates":1,"kind":"decision","key":"1383-plans-prune-accepted-task-12-c2-1-bkit-core-engine-commands-workflow-plans-ts-131","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"ship","step":"ship-confirm-decisions"},"references":["1383-plans-prune","docs/plans/202612/logs/1383-plans-prune/build-decision-1-2.md"],"summary":"1383-plans-prune: Task 12 C2-1 [.bkit/core/engine/commands/workflow/plans.ts:1311] accepted (run 1 decision 2, confirmed at ship)","rationale":"accepted by owner: The owner answered \"Q68 A\" in the manager's chat of managed run #1147 on 2026-12-30: bkit plans prune stays as it is when the terminal closes while it runs, and the planned test is left out. Reason accepted: \"Git keeps every file, and the next prune names the missing files and the command that restores them.\" https://github.com/cbartens/bkit/issues/1383#issuecomment-8216458524","status":"ACTIVE","decided":{"by":"owner"}}
+{"schema":3,"ts":1798615105664,"firstTs":1798615105664,"updates":1,"kind":"decision","key":"1400-gate-script-edits-approved-as-listed","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1400","https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547","https://github.com/cbartens/bkit/issues/1382"],"status":"ACTIVE","type":"workflow","category":"testing","summary":"The build of #1400 may change bkit's check scripts exactly as its question comment lists them.","description":"Three edits are approved: (1) every start check compares real paths with `fs.realpathSync(process.argv[1])`, in the listed shipped scripts, bkit's own copies and `scripts/harvest/bkit-harvest.mjs`; (2) both copies of `bkit-gate-changed.mjs` leave a test file out of `named` when a passing `related` run has reported it; (3) both copies of `slop-scan.config.json` ignore `docs/plans/**/spike/**`. Any other change to a gate is a new question.","rationale":"The owner answered \"Q57 A\" in the manager's chat of managed run #1147 on 2026-12-30.","alternatives":"Change only the start check, so tests still run twice and spike code can still block a push.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798615105669,"firstTs":1798615105669,"updates":1,"kind":"decision","key":"1004-start-command-replaces-serena-check-and-audit-files-approved","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1004","https://github.com/cbartens/bkit/issues/1004#issuecomment-8213241638","docs/plans/202612/1004-workflows-one-start-plan.md"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"`bkit workflows start` runs the language-server check itself, and the command `bkit worktrees serena-check` goes.","description":"The owner accepted the plan revision of 2026-12-30. The plan's sensitive-file list also covers `.bkit/core/engine/checks/status-holes.ts` (new ship step name `ship-verify-pr`) and the tests in `.bkit/core/engine/audits/workflows/` that the plan names.","rationale":"The owner answered \"Q58 A\" in the manager's chat of managed run #1147 on 2026-12-30.","alternatives":"Keep `bkit worktrees serena-check` as a second call in each workflow.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798615105670,"firstTs":1798615105670,"updates":1,"kind":"decision","key":"936-published-mode-stops-on-a-newer-local-design","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/936","https://github.com/cbartens/bkit/issues/936#issuecomment-8213243366"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"In published mode, a run stops and names the file when local `dev` holds a newer version of the feature's own design than `origin/dev`.","description":"This is the one exception to published mode staying as it is. Other changed files on local `dev` do not stop the run.","rationale":"The owner answered \"Q59 A\" in the manager's chat of managed run #1147 on 2026-12-30.","alternatives":"Warn and carry on with the old design, or start from local `dev`, whose other unpushed commits would then be in the pull request.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798615105671,"firstTs":1798615105671,"updates":1,"kind":"decision","key":"894-resumed-run-shows-real-percent-and-no-step-1-2-lines","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/894","https://github.com/cbartens/bkit/issues/894#issuecomment-8213244780","docs/plans/202611/894-show-progress-line-plan.md"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"After a resume, the progress line shows the real percent straight away, and Steps 1 and 2 of a resumed run print no other progress line.","description":"The owner accepted the plan revision of 2026-12-29. The first line of Step 1 still shows 0%, because nothing is known yet.","rationale":"The owner answered \"Q60 A\" in the manager's chat of managed run #1147 on 2026-12-30.","alternatives":"Show only the real percent after a resume, so the bar jumps back while Steps 1 and 2 run again.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798615458992,"firstTs":1798611307771,"updates":2,"kind":"decision","key":"1147-dev-push-may-carry-other-chats-code","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1147#issuecomment-8213499302","https://github.com/cbartens/bkit/issues/1147#issuecomment-8211883240","https://github.com/cbartens/bkit/issues/1206","https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"In managed run #1147, a push of `dev` may carry the code of #1436 and #1437, the commit `2df038d32` for #1365, and the landings of #1003, #1013 and #981.","description":"Covered: `c33ca5ce0` (#1436), `0b8016ca4` (#1437), `2df038d32` (#1365), and each landing of #1003, #1013 and #981 by the manager run under #1206 once its issue is closed as completed. Any other foreign code is a new question. The push still waits until #1435 has landed, and the full checks run before it.","rationale":"The owner answered \"Q56 A\" and \"Q62 A\" in the manager's chat of managed run #1147 on 2026-12-30.","alternatives":"Cover every later code commit of the owner's other chats too, or do not push yet.","decided":{"by":"owner"}}
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index a26e2d24e..f89dff3f7 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1047,6 +1047,43 @@
 {"schema":3,"ts":1798530205034,"firstTs":1798435452755,"updates":2,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1410-9e6566a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-close-workflow","subagent":"bkit-ship-deferred-sweep","modelSource":"unavailable"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1410: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed. Done when: `approvedPlanReviewSensitiveChanges` fails closed (returning `null`) whenever the `status.jsonl` beside the decision file contains any malformed line rather than dropping corrupt lines via `sanitizeStatusText`, so a truncated revocation or rejection row cannot leave a stale owner `Accept` authorizing sensitive-file edits. Closed as done: task 13 of `1155-ask-owner-change` made it return `null` on any malformed line, covered by the test `approvedPlanReviewSensitiveChanges returns null when status.jsonl contains a malformed or torn line`.","source":".bkit/core/engine/commands/workflow/open-decision.ts:1410","status":"CLOSED"}
 {"schema":3,"ts":1798532364990,"firstTs":1787725177641,"updates":4,"kind":"deferral","key":"conditional-lens-vocabulary-alignment-across-workflow-and-audit","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"manual"},"references":["442","402","405","#817"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"needs-decision","summary":"One vocabulary for conditional-lens outcomes across workflows and audit","description":"The workflow side was to record skipped conditional lenses as step-skipped rows and the audit side its coverage in its own words, so the two sets needed one vocabulary. No engine code, workflow, prompt or bkit doc writes step-skipped rows, so only the audit words exist.","remediation":"Nothing to align. The owner closed issue #817 on 2026-12-29.","source":"plan review merge - tightness lens scope-expansion candidate","status":"CLOSED"}
 {"schema":3,"ts":1798533510242,"firstTs":1797301794011,"updates":4,"kind":"deferral","key":"1188-guardrails-hard-deny-owner-answer-in-managed-run","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1188","#1153","#260",".bkit/core/hooks/guardrails-tiers.js","1143-decisions-apply-by-owner-hard-deny-only-in-managed-run","docs/plans/202612/logs/1188-engine-enforce-manager/plan-v2-reviewed.md § Out of Scope","docs/plans/202612/1153-may-answer-each-plan.md § Out of Scope","#1073 — `/bkit-manage` with PR landing","https://github.com/cbartens/bkit/issues/1073","1358-owner-answer-allow-prompt-removal-files-approved"],"type":"issue","category":"security","severity":"LOW","reason":"scope-declared","summary":"Hard-denying bkit status row --type=owner-answer --field=by=owner in managed-run guardrails hooks is out of #1153 zero-runtime-code policy scope and belongs in #260 WS-7.","description":"A managed run's guard refuses no recorded owner answer. bkit records the owner's answers from the manager chat with no prompt and no refusal, so a hard deny would undo that.","remediation":"Nothing to build. The owner closed this on 2026-12-29 (chat: \"approve both\", to \"5 yes\" on #1073).","status":"CLOSED"}
+{"schema":3,"ts":1798583917037,"firstTs":1798583917037,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1079-2273dd84","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A run starts on a feature while `prune --all` reads its issue, and its run files are deleted under it","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1079: A run starts on a feature while `prune --all` reads its issue, and its run files are deleted under it. Done when: the lock and worktree check runs again for each feature right before its files are deleted, and a feature now in use is listed under `skipped` with its reason.","source":".bkit/core/engine/commands/workflow/plans.ts:1079","status":"OPEN"}
+{"schema":3,"ts":1798583917043,"firstTs":1798583917043,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1094-7a35a799","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"One feature whose files cannot be deleted ends `prune --all`: later features are never pruned, and the commit already made is not reported","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1094: One feature whose files cannot be deleted ends `prune --all`: later features are never pruned, and the commit already made is not reported. Done when: a feature that cannot be listed or deleted is left whole and named under `skipped` with the reason. The other features are still pruned. The report with the commit sha is always printed, and the exit code is not 0.","source":".bkit/core/engine/commands/workflow/plans.ts:1094","status":"OPEN"}
+{"schema":3,"ts":1798583917045,"firstTs":1798583917045,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-795-26e0bd6c","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An emptied folder that cannot be removed ends prune after the deletion, with no commit and no restore","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:795: An emptied folder that cannot be removed ends prune after the deletion, with no commit and no restore. Done when: a folder that cannot be removed does not stop the commit of the deletions, or every deleted file is back","source":".bkit/core/engine/commands/workflow/plans.ts:795","status":"OPEN"}
+{"schema":3,"ts":1798583917046,"firstTs":1798583917046,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1079-da3da9cc","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A workflow lock taken while the tracker is asked does not protect the feature from the prune","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1079: A workflow lock taken while the tracker is asked does not protect the feature from the prune. Done when: the lock and worktree check runs again right before a feature's files are deleted, and a feature found in use is listed in `skipped` with its reason","source":".bkit/core/engine/commands/workflow/plans.ts:1079","status":"OPEN"}
+{"schema":3,"ts":1798590234837,"firstTs":1798583917037,"updates":2,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1079-2273dd84","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune","2b1475d20"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A run starts on a feature while `prune --all` reads its issue, and its run files are deleted under it","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1079: A run starts on a feature while `prune --all` reads its issue, and its run files are deleted under it. Done when: the lock and worktree check runs again for each feature right before its files are deleted, and a feature now in use is listed under `skipped` with its reason. Fixed in 2b1475d20: The lock and worktree check runs again for each feature right before its files are deleted, and a feature in use is listed under skipped. Test: prune --all skips a feature whose lock is taken while the issues are read.","source":".bkit/core/engine/commands/workflow/plans.ts:1079","status":"CLOSED"}
+{"schema":3,"ts":1798590234840,"firstTs":1798583917045,"updates":2,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-795-26e0bd6c","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune","2b1475d20"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"An emptied folder that cannot be removed ends prune after the deletion, with no commit and no restore","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:795: An emptied folder that cannot be removed ends prune after the deletion, with no commit and no restore. Done when: a folder that cannot be removed does not stop the commit of the deletions, or every deleted file is back Fixed in 2b1475d20: A folder that cannot be removed is logged and the deletions are still committed. Test: a folder that cannot be removed leaves no uncommitted deletion.","source":".bkit/core/engine/commands/workflow/plans.ts:795","status":"CLOSED"}
+{"schema":3,"ts":1798590234841,"firstTs":1798583917046,"updates":2,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1079-da3da9cc","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune","2b1475d20"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A workflow lock taken while the tracker is asked does not protect the feature from the prune","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1079: A workflow lock taken while the tracker is asked does not protect the feature from the prune. Done when: the lock and worktree check runs again right before a feature's files are deleted, and a feature found in use is listed in `skipped` with its reason Fixed in 2b1475d20: The lock and worktree check runs again for each feature right before its files are deleted, and a feature in use is listed under skipped. Test: prune --all skips a feature whose lock is taken while the issues are read.","source":".bkit/core/engine/commands/workflow/plans.ts:1079","status":"CLOSED"}
+{"schema":3,"ts":1798594141020,"firstTs":1798594141020,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-930-ffbee0b7","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Another agent's commit takes in the moved files while `prune --all` still works, and the prune then puts them back as untracked files that no later prune deletes","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:930: Another agent's commit takes in the moved files while `prune --all` still works, and the prune then puts them back as untracked files that no later prune deletes. Done when: a moved file that `HEAD` no longer holds counts as deleted. It is not passed to `git commit` and not moved back, and the output names the commit that took it in. The other moved files are still committed.","source":".bkit/core/engine/commands/workflow/plans.ts:930","status":"OPEN"}
+{"schema":3,"ts":1798594141023,"firstTs":1798594141023,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1278-68a65da5","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A prune that starts while another one is committing calls that run's files \"deleted earlier and not committed\", and its printed command brings them back under the first run","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1278: A prune that starts while another one is committing calls that run's files \"deleted earlier and not committed\", and its printed command brings them back under the first run. Done when: a prune that meets the folder of a prune still running says that another prune is running, and prints no restore command for that run's files. The folder of a killed prune is still named and left in place, as the test `prune names the folder of an earlier killed run and leaves it` requires.","source":".bkit/core/engine/commands/workflow/plans.ts:1278","status":"OPEN"}
+{"schema":3,"ts":1798594141024,"firstTs":1798594141024,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1256-44e5a59f","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"One log file that cannot be read ends `prune --all`, also with `--dry-run`, before any feature is pruned or listed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1256: One log file that cannot be read ends `prune --all`, also with `--dry-run`, before any feature is pruned or listed. Done when: a feature whose files cannot be listed is named under `skipped` with the reason, the other features are still pruned or listed, the report is printed, and the exit code is not 0. A file that cannot be moved still puts every file back, as plan TASK 11 directs.","source":".bkit/core/engine/commands/workflow/plans.ts:1256","status":"OPEN"}
+{"schema":3,"ts":1798594141025,"firstTs":1798594141025,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1297-f87d9fb7","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A file written to a pruned path before the commit is left out of it, but the JSON report still counts it as pruned","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1297: A file written to a pruned path before the commit is left out of it, but the JSON report still counts it as pruned. Done when: `files` and `bytes` of each feature count only the files that the commit deleted, and the report names each path that was left out.","source":".bkit/core/engine/commands/workflow/plans.ts:1297","status":"OPEN"}
+{"schema":3,"ts":1798594141026,"firstTs":1798594141026,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1247-39bc8d54","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A mistyped `--fid` answers `files: 0` with exit 0, as if the feature were already pruned","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1247: A mistyped `--fid` answers `files: 0` with exit 0, as if the feature were already pruned. Done when: a `--fid` without a log folder is named under `skipped` with that reason, or the open deferral row stays as the record.","source":".bkit/core/engine/commands/workflow/plans.ts:1247","status":"OPEN"}
+{"schema":3,"ts":1798594141027,"firstTs":1798594141027,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-936-e38e43b4","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Text that another process adds to a run file after prune listed it is deleted for good, although Git never held it","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:936: Text that another process adds to a run file after prune listed it is deleted for good, although Git never held it. Done when: a file whose size or modification time differs from what it was before the listing is not deleted: one that changed before the commit goes back to its path and is left out of the commit, and one that changed during the commit stays in the prune folder and is named with it","source":".bkit/core/engine/commands/workflow/plans.ts:936","status":"OPEN"}
+{"schema":3,"ts":1798594141028,"firstTs":1798594141028,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-ci-ci-ts-103-7db8f4f5","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A closed terminal or dropped SSH session during the commit hook ends prune with the files deleted, uncommitted and nothing printed","description":"LOW build challenge finding at .bkit/core/engine/commands/ci/ci.ts:103: A closed terminal or dropped SSH session during the commit hook ends prune with the files deleted, uncommitted and nothing printed. Done when: SIGHUP during the stretch ends like SIGINT and SIGTERM, with the files committed or back in place","source":".bkit/core/engine/commands/ci/ci.ts:103","status":"OPEN"}
+{"schema":3,"ts":1798594411714,"firstTs":1798594141028,"updates":2,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-ci-ci-ts-103-7db8f4f5","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge","host":"claude-code"},"references":["1383-plans-prune","https://github.com/cbartens/bkit/issues/1383#issuecomment-8204996886",".bkit/core/engine/commands/workflow/plans.ts",".bkit/core/engine/commands/workflow/tests-base.ts"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`withCleanup` does not listen for SIGHUP, so a closed terminal or dropped SSH session skips the clean-up in `plans prune`, `ci slop` and `tests-base`","description":"LOW build challenge finding at .bkit/core/engine/commands/ci/ci.ts:103: A closed terminal or dropped SSH session during the commit hook ends prune with the files deleted, uncommitted and nothing printed. Done when: SIGHUP during the stretch ends like SIGINT and SIGTERM, with the files committed or back in place. The cause is the shared helper: `CLEANUP_SIGNALS` in `.bkit/core/engine/commands/ci/ci.ts` lists SIGINT and SIGTERM only, so its other callers (the slop check and the base test runs) have the same gap. In `plans prune` no content is lost: the next prune names the missing files and the command that brings them back.","source":".bkit/core/engine/commands/ci/ci.ts:103","status":"OPEN","remediation":"Add `SIGHUP` to `CLEANUP_SIGNALS` in `.bkit/core/engine/commands/ci/ci.ts`, with a test."}
+{"schema":3,"ts":1798595056546,"firstTs":1798595056546,"updates":1,"kind":"deferral","key":"1383-plans-prune-file-written-during-move-back-is-overwritten","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge","host":"claude-code"},"references":["1383-plans-prune","https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A file that another process writes between the free check and the move back is overwritten by a failed `plans prune`","description":"`putBack` checks that a path is free and then calls `fs.renameSync`, which replaces an existing file. A file written between the two calls is lost. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.","remediation":"Move back with a call that fails when the path exists, for example `fs.linkSync` followed by removing the held copy.","source":".bkit/core/engine/commands/workflow/plans.ts","status":"OPEN"}
+{"schema":3,"ts":1798595056549,"firstTs":1798594141025,"updates":2,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1297-f87d9fb7","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge","host":"claude-code"},"references":["1383-plans-prune","https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A file written to a pruned path before the commit is left out of it, but the JSON report still counts it as pruned","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1297: A file written to a pruned path before the commit is left out of it, but the JSON report still counts it as pruned. Done when: `files` and `bytes` of each feature count only the files that the commit deleted, and the report names each path that was left out. Confirmed by the third landing review of #1383 and left as LOW by the manager of run #1147.","source":".bkit/core/engine/commands/workflow/plans.ts:1297","status":"OPEN"}
+{"schema":3,"ts":1798595056550,"firstTs":1798595056550,"updates":1,"kind":"deferral","key":"1383-plans-prune-printed-command-does-nothing-for-taken-path","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge","host":"claude-code"},"references":["1383-plans-prune","https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The command that a failed `plans prune` prints does nothing for a path that is still taken, and the text does not say so","description":"The recovery command writes only missing files. When another file still stands at a path, the command leaves it alone, and the message does not say to move that file away first. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.","remediation":"Add to the message that the file at the path must be moved away first.","source":".bkit/core/engine/commands/workflow/plans.ts","status":"OPEN"}
+{"schema":3,"ts":1798595056551,"firstTs":1798595056551,"updates":1,"kind":"deferral","key":"1383-plans-prune-left-in-place-line-has-no-advice","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge","host":"claude-code"},"references":["1383-plans-prune","https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`plans prune` says \"left in place, from an earlier prune\" without saying when the folder may go, also about a second prune that still runs","description":"The line names every other `bkit-prune-…` folder in the Git folder. It does not say when it is safe to delete, and it also names the folder of a prune that is still running. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.","remediation":"Say in the line when the folder may be deleted, and tell a running prune from a killed one.","source":".bkit/core/engine/commands/workflow/plans.ts","status":"OPEN"}
+{"schema":3,"ts":1798595056552,"firstTs":1798595056552,"updates":1,"kind":"deferral","key":"1383-plans-prune-linked-worktree-on-other-disk-has-no-plain-reason","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge","host":"claude-code"},"references":["1383-plans-prune","https://github.com/cbartens/bkit/issues/1383#issuecomment-8206428731"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`plans prune` in a linked worktree on another disk ends with `EXDEV` and no plain reason","description":"The Git folder of a linked worktree lies in the main checkout. When the worktree is on another disk, the first move fails. The run changes nothing and says so, but gives only the system's error text as the reason. Found by the third landing review of #1383 and left as LOW by the manager of run #1147.","remediation":"Name the cause in plain words: the worktree and its Git folder are on different disks.","source":".bkit/core/engine/commands/workflow/plans.ts","status":"OPEN"}
+{"schema":3,"ts":1798595692321,"firstTs":1798594141027,"updates":2,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-936-e38e43b4","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge","host":"claude-code"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Text that another process adds to a run file after prune listed it is deleted for good, although Git never held it","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:936: Text that another process adds to a run file after prune listed it is deleted for good, although Git never held it. Done when: a file whose size or modification time differs from what it was before the listing is not deleted: one that changed before the commit goes back to its path and is left out of the commit, and one that changed during the commit stays in the prune folder and is named with it. Closed: fixed in db3f2e145 as the manager directed. A file that changed during the prune stays in the prune folder and is named with it; it is not moved back. Tests in plans.integration.test.ts: \"prune keeps and names a file that gets new text between the listing and the move\" and \"prune keeps and names a file written through an open handle after the move\". A write after the last check is still lost, as docs/testing.md says","source":".bkit/core/engine/commands/workflow/plans.ts:936","status":"CLOSED"}
+{"schema":3,"ts":1798589814211,"firstTs":1798589814211,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-hung-ps-holds-a-finished-shell-chain","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A ps that hangs after a --shell chain has ended holds bkit-test-awake for 1 s, or for as long as the ps script's child runs.","description":"readTable starts ps for the process record and keeps the event loop alive until ps closes. Measured on Linux: 1.04 s when ps is an exec'd sleep, 8.04 s when it is a shell script with a sleeping child. The exit code stays correct.","remediation":"Unref the record's ps and its stdout pipe once the chain has closed and no cancellation is running.","status":"OPEN"}
+{"schema":3,"ts":1798603060792,"firstTs":1798603060792,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-ctrl-c-rare-leftovers","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Three rare cases after a cancellation in bkit-test-awake can leave a background job running or make the wrapper wait for one.","description":"The landing review of 2d5085280..1775f0d1a found three LOW points. (1) A --shell chain that catches the Ctrl-C and ends with another code, while the wrapper is held up, can leave its background job running (12 of 12 runs when held up, 0 of 12 otherwise; 723f2aa7f left it in both cases). (2) recordTree can miss a process whose parent ends before the next record, within about a second; 723f2aa7f leaves such a job too. (3) A SIGINT sent only to the wrapper can wait in cancelShell for a background job whose shell has ended; SIGTERM works, and 2d5085280 does the same.","remediation":"Do not change the wrapper for these points alone: the owner approved one last round for this file (issue 1399, Q35 A). When the wrapper is next reworked, cover the three cases with tests first.","status":"OPEN"}
+{"schema":3,"ts":1798605903995,"firstTs":1798605903995,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-240-b46502ce","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With one wrapped chain inside another, a leftover process gets two `SIGTERM` about 10 ms apart after a Ctrl-C, so a program that takes the second one as \"stop now\" cuts its cleanup short","description":"LOW build challenge finding at .bkit/templates/scripts/ci/bkit-test-awake.mjs:240: With one wrapped chain inside another, a leftover process gets two `SIGTERM` about 10 ms apart after a Ctrl-C, so a program that takes the second one as \"stop now\" cuts its cleanup short. Done when: after a Ctrl-C at a terminal, a leftover process below two nested `--shell` wrappers gets at most one `SIGTERM`. The recorded owner decision \"Q35 A\" adds no further rule to this file, so the return to `723f2aa7f` in TASK 1 closes this too: that wrapper sends no signal after a Ctrl-C at a terminal","source":".bkit/templates/scripts/ci/bkit-test-awake.mjs:240","status":"OPEN"}
+{"schema":3,"ts":1798605903997,"firstTs":1798605903997,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a container whose `root` may not drop powers, every command that starts Vitest ends with exit 127 before the first test, so no code push gets through","description":"LOW build challenge finding at scripts/ci/bkit-test-powers.mjs:42: In a container whose `root` may not drop powers, every command that starts Vitest ends with exit 127 before the first test, so no code push gets through. Done when: as `root` on Linux, a `setpriv` that is refused no longer stops the tests: the command starts unchanged, and one line on stderr says that the permission tests may fail","source":"scripts/ci/bkit-test-powers.mjs:42","status":"OPEN"}
+{"schema":3,"ts":1798605903998,"firstTs":1798605903998,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-45-6f9cf500","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A command whose name starts with `-` is read by `setpriv` as its own option, so as `root` on Linux it can change the user the tests run as, or stop the run","description":"LOW build challenge finding at scripts/ci/bkit-test-powers.mjs:45: A command whose name starts with `-` is read by `setpriv` as its own option, so as `root` on Linux it can change the user the tests run as, or stop the run. Done when: `startCommand` puts `--` directly before the command in the `setpriv` start, so `setpriv` reads no part of the command as its own option; `setpriv` here accepts it (`setpriv --inh-caps=… --bounding-set=… -- echo separator-ok` exits 0). The exact-arguments assertion in `starts the tests without the file-permission powers when it runs as root on Linux` (plan TASK 5) gains the same `--`, and the start under `Sensitive-file changes` in the plan is updated with the owner's approval of the new text","source":"scripts/ci/bkit-test-powers.mjs:45","status":"OPEN"}
+{"schema":3,"ts":1798607662393,"firstTs":1798589814211,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-hung-ps-holds-a-finished-shell-chain","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed: the process record that could hold a finished --shell chain no longer exists.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The fault was in readTable, which only the changed wrapper had.","status":"CLOSED"}
+{"schema":3,"ts":1798607662395,"firstTs":1798605903995,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-240-b46502ce","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed: the second SIGTERM after a Ctrl-C through two nested wrappers no longer exists.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. That wrapper sends no signal after a Ctrl-C at a terminal.","source":".bkit/templates/scripts/ci/bkit-test-awake.mjs:240","status":"CLOSED"}
+{"schema":3,"ts":1798607662396,"firstTs":1798603060792,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-ctrl-c-rare-leftovers","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"After a cancellation, bkit-test-awake leaves a --shell chain's background (&) job running, or waits for it.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The three rare cases of the landing review are cases of this older behaviour. Measured with that wrapper on Linux: (1) after a Ctrl-C at a terminal, the wrapper ends within 0.04 s and the job of 'sleep 25 & sleep 60' keeps running, directly in the chain and in a nested script (13 of 13 runs). (2) A SIGINT sent only to the wrapper makes it wait for that job, because a shell starts an & job with SIGINT ignored (1 run: still waiting after 8 s, and ended once the job was stopped).","remediation":"Do not change the wrapper for this alone: the owner approved one last round for this file, and it was taken out again (issue 1399, Q35 A). When the wrapper is next reworked, cover both cases with tests first, and the case where the program that started the wrapper dies at once on the Ctrl-C.","status":"OPEN"}
+{"schema":3,"ts":1798607662397,"firstTs":1798605903997,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","scripts/ci/bkit-test-powers.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Two LOW points in bkit-test-powers.mjs, as root on Linux: a refused setpriv stops every Vitest start, and a command that starts with - is read as setpriv's own option.","description":"LOW build challenge findings of round 1. (1) scripts/ci/bkit-test-powers.mjs:42: in a container whose root may not drop powers, every command that starts Vitest ends with exit 127 before the first test. (2) scripts/ci/bkit-test-powers.mjs:45: startCommand puts no -- before the command, so setpriv reads a command whose name starts with - as its own option. No command in this repository starts with one.","remediation":"(1) When setpriv is refused, start the command unchanged and say on stderr that the permission tests may fail. (2) Put -- directly before the command, and update the exact-arguments assertion in bkit-test-powers.test.mjs. Both change a sensitive file, so the owner approves them first.","source":"scripts/ci/bkit-test-powers.mjs:42","status":"OPEN"}
+{"schema":3,"ts":1798607662398,"firstTs":1798605903998,"updates":2,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-45-6f9cf500","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","scripts/ci/bkit-test-powers.mjs","1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed as merged: the missing -- before the command is in the row 1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-42-42ff413e.","description":"Not fixed. The other row holds both LOW points in scripts/ci/bkit-test-powers.mjs.","source":"scripts/ci/bkit-test-powers.mjs:45","status":"CLOSED"}
+{"schema":3,"ts":1798607909701,"firstTs":1798605903995,"updates":3,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-bkit-templates-scripts-ci-bkit-test-awake-mjs-240-b46502ce","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Closed: the second SIGTERM after a Ctrl-C through two nested wrappers no longer exists.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. That wrapper sends no SIGTERM after a Ctrl-C at a terminal.","source":".bkit/templates/scripts/ci/bkit-test-awake.mjs:240","status":"CLOSED"}
+{"schema":3,"ts":1798609484200,"firstTs":1798603060792,"updates":3,"kind":"deferral","key":"1399-cloud-code-push-ctrl-c-rare-leftovers","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"After a cancellation, bkit-test-awake either leaves a --shell chain's background (&) job running or waits for it, depending on how fast the foreground command ends.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The three rare cases of the landing review are cases of this older behaviour. Measured with that wrapper on Linux: (1) after a Ctrl-C at a terminal, the wrapper ends within 0.04 s and the job of 'sleep 25 & sleep 60' keeps running, directly in the chain and in a nested script (13 of 13 runs). That holds only when the foreground command ends almost at once: when it needs 200 ms to end, the wrapper waits for the job, behind a parent that stays (4 of 4 runs, still waiting after 8 s) and behind one that dies at once (2 of 2 runs). (2) A SIGINT sent only to the wrapper makes it wait for that job, because a shell starts an & job with SIGINT ignored (1 run: still waiting after 8 s, and ended once the job was stopped).","remediation":"Do not change the wrapper for this alone: the owner approved one last round for this file, and it was taken out again (issue 1399, Q35 A). When the wrapper is next reworked, cover both cases with tests first, and the case where the program that started the wrapper dies at once on the Ctrl-C.","status":"OPEN"}
+{"schema":3,"ts":1798610517155,"firstTs":1798603060792,"updates":4,"kind":"deferral","key":"1399-cloud-code-push-ctrl-c-rare-leftovers","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"After a cancellation, bkit-test-awake either leaves a --shell chain's background (&) job running or waits for it, depending on how fast the foreground command ends.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The three rare cases of the landing review are cases of this older behaviour. Measured with that wrapper on Linux: (1) after a Ctrl-C at a terminal, the wrapper ends within 0.04 s and the job of 'sleep 25 & sleep 60' keeps running, directly in the chain and in a nested script (13 of 13 runs). That holds only when the foreground command ends almost at once: when it needs 200 ms to end, the wrapper waits for the job, behind a parent that stays (4 of 4 runs, still waiting after 8 s) and behind one that dies at once (2 of 2 runs). (2) A SIGINT sent only to the wrapper makes it wait for that job, because a shell starts an & job with SIGINT ignored (1 run: still waiting after 8 s, and ended once the job was stopped). Why LOW (manager of run #1147, 30 December 2026): the wrapper is back at the state that ships today, no wrapped chain in package.json starts a background job, and this build no longer promises anything about it. Measured effect: the wrapper waits as long as the job lives when the foreground command needs 200 ms to end.","remediation":"Do not change the wrapper for this alone: the owner approved one last round for this file, and it was taken out again (issue 1399, Q35 A). When the wrapper is next reworked, cover both cases with tests first, and the case where the program that started the wrapper dies at once on the Ctrl-C.","status":"OPEN"}
+{"schema":3,"ts":1798611491394,"firstTs":1798611491394,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-bkit-core-engine-audits-templates-machine-lock-integration-test-ts-2541-60ea30f8","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"On a machine whose `ps` refuses `-p`, the eight checks that a stopped command is really gone pass while that command still runs","description":"LOW build challenge finding at .bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2541: On a machine whose `ps` refuses `-p`, the eight checks that a stopped command is really gone pass while that command still runs. Done when: `pidAlive` returns `false` only when the process is gone (`ESRCH` from `process.kill(pid, 0)`) or `ps` reports state `Z`. When `ps` fails for a process that is still there, it returns `true`. A finished process that is not cleared yet still counts as stopped, and the eight assertions stay as they are","source":".bkit/core/engine/audits/templates/machine-lock.integration.test.ts:2541","status":"OPEN"}
+{"schema":3,"ts":1798611491397,"firstTs":1798611491397,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-41-9b25fa6f","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`root` in a container that mounts another user's checkout can no longer write there once Vitest starts through the new script, so tests that use the checkout's `tmp/` folder fail with a permission error","description":"LOW build challenge finding at scripts/ci/bkit-test-powers.mjs:41: `root` in a container that mounts another user's checkout can no longer write there once Vitest starts through the new script, so tests that use the checkout's `tmp/` folder fail with a permission error. Done when: as `root` on Linux in a checkout that belongs to another user, the command starts unchanged, as it did before this build, and one line on stderr says that the permission tests may fail","source":"scripts/ci/bkit-test-powers.mjs:41","status":"OPEN"}
+{"schema":3,"ts":1798611491398,"firstTs":1798611491398,"updates":1,"kind":"deferral","key":"1399-cloud-code-push-challenge-low-scripts-ci-bkit-test-powers-mjs-49-77206e02","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Called by absolute path through a linked folder, the start script runs nothing and exits 0, so a test run that never started reads as passed","description":"LOW build challenge finding at scripts/ci/bkit-test-powers.mjs:49: Called by absolute path through a linked folder, the start script runs nothing and exits 0, so a test run that never started reads as passed. Done when: the start check at the end of `scripts/ci/bkit-test-powers.mjs` compares real paths on both sides, so the script starts its command and returns that command's exit code by absolute path through a linked folder, as it does by its real path; importing the script still starts nothing. The file is under `Sensitive-file changes` in the plan, so the owner approves the edit first","source":"scripts/ci/bkit-test-powers.mjs:49","status":"OPEN"}
 {"schema":3,"ts":1798554618915,"firstTs":1798554618915,"updates":1,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1805-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1805: In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: the repeated install keeps the repo's own `node_modules` layout, or the owner has accepted this limit. No agent can settle it, because the approved plan names `CI=true` as the mechanism. The owner decides between keeping `CI=true` and passing `--config.confirmModulesPurge=false` on the repeated call, which by pnpm's code (`pnpm.cjs:212887`, `:19018`, `:175136`) skips only the question and also keeps `CI` away from the project's install scripts; that flag still needs a real run.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1805","status":"OPEN"}
 {"schema":3,"ts":1798557515778,"firstTs":1798557515778,"updates":1,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1855-20a616e1","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1855: In a repo with `enableGlobalVirtualStore: true`, setup passes but leaves a `node_modules` that every later `pnpm install` without `CI` wants to delete again, so an agent's own install stops with the same error. Done when: the repeated install keeps the repo's own `node_modules` layout, or the owner has accepted this limit. No agent can settle it, because the approved plan names `CI=true` as the mechanism. The owner decides between keeping `CI=true` and passing `--config.confirmModulesPurge=false` on the repeated call, which by pnpm's code (`dist/pnpm.cjs:212887`, `:19018`, `:175136`) skips only the question; that flag still needs a real run.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1855","status":"OPEN"}
 {"schema":3,"ts":1798557515779,"firstTs":1798557515779,"updates":1,"kind":"deferral","key":"1367-worktree-setup-fails-challenge-low-bkit-core-engine-commands-workflow-worktrees-ts-1773-bc74a759","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1367-worktree-setup-fails"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"With `NPM_CONFIG_WORKSPACE_DIR` set to the main checkout, or `modulesDir` naming a linked folder, the check looks at the wrong folders and the repeated install empties the ones outside the worktree","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/worktrees.ts:1773: With `NPM_CONFIG_WORKSPACE_DIR` set to the main checkout, or `modulesDir` naming a linked folder, the check looks at the wrong folders and the repeated install empties the ones outside the worktree. Done when: `rebuildLeaves` takes the workspace folder from `NPM_CONFIG_WORKSPACE_DIR` in the environment that the install gets, when it is set, and `purgedFolders` uses the folder name from pnpm's `modulesDir` setting, so `install` does not repeat when either one leads outside `wt`.","source":".bkit/core/engine/commands/workflow/worktrees.ts:1773","status":"OPEN"}
@@ -1099,3 +1136,6 @@
 {"schema":3,"ts":1798597404851,"firstTs":1798597404851,"updates":1,"kind":"deferral","key":"1401-wake-manager-on-worker-stall","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["#1401","#1401 § Out of Scope","docs/plans/202612/logs/1401-helpers-stall-recover/plan-v1-draft.md § Out of Scope","#1355"],"type":"issue","category":"agentic","severity":"MEDIUM","reason":"scope-declared","summary":"Waking the manager when a worker stalls is out of scope of #1401.","description":"#1401 changes how helpers inside a workflow are timed and restarted. The manager's own watch over workers is unchanged.","remediation":"Build the wake-up under #1355.","status":"OPEN"}
 {"schema":3,"ts":1798598328338,"firstTs":1798598328338,"updates":1,"kind":"deferral","key":"1401-ship-provider-stop-bullet","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1401","docs/plans/202612/logs/1401-helpers-stall-recover/plan-v2-reviewed.md § Out of Scope",".bkit/core/workflows/bkit-ship.md"],"type":"issue","category":"agentic","severity":"LOW","reason":"scope-declared","summary":"The ship workflow does not get the Provider stop bullet that #1401 adds to build, debug, design and plan.","description":"The issue names only build, debug, design and plan. After #1401, a helper that the model provider stops during ship still has no written route.","remediation":"Add the same Provider stop bullet to bkit-ship.md and to the carriers of the clause workflow-provider-stop.","status":"OPEN"}
 {"schema":3,"ts":1798598328343,"firstTs":1798598328343,"updates":1,"kind":"deferral","key":"1401-turn-limit-hosts-without-maxturns","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["#1401","docs/plans/202612/logs/1401-helpers-stall-recover/plan-v2-reviewed.md § Out of Scope",".bkit/core/.bkit/providers.md"],"type":"feature","category":"agentic","severity":"LOW","reason":"own-cycle","summary":"Helpers have no turn limit on the hosts that ignore maxTurns.","description":"Only Claude reads maxTurns. After #1401 the helper timer follows activity, so on the other hosts a helper that edits in circles is stopped by neither the timer nor a turn limit. It is plan-sized: each host needs its own design for how to count turns and stop a helper.","remediation":"Design a turn limit per host, native features first, and plan it on its own.","status":"OPEN"}
+{"schema":3,"ts":1798605059077,"firstTs":1798605059077,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-772-ae3abd20","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A prune in a linked worktree keeps the text that another process added, but removing that worktree deletes it for good, with no message","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:772: A prune in a linked worktree keeps the text that another process added, but removing that worktree deletes it for good, with no message. Done when: a prune folder that stays because a file changed lies in the Git folder that all worktrees share, the log names that place, and the next prune from any checkout names it. The moves themselves stay as plan TASK 11 directs. `dist/` is rebuilt.","source":".bkit/core/engine/commands/workflow/plans.ts:772","status":"OPEN"}
+{"schema":3,"ts":1798605059079,"firstTs":1798605059079,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-963-e5a5a6ac","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"In a project whose commit hook uses a Git path pattern, the hook misreads the prune's commit and refuses it, so no prune ever lands there","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:963: In a project whose commit hook uses a Git path pattern, the hook misreads the prune's commit and refuses it, so no prune ever lands there. Done when: the project's hooks see the same environment for path patterns in the prune's commit as in a plain `git commit`, and a log file with `[`, `*` or a leading `:` in its name still matches only itself. `dist/` is rebuilt.","source":".bkit/core/engine/commands/workflow/plans.ts:963","status":"OPEN"}
+{"schema":3,"ts":1798605059085,"firstTs":1798605059085,"updates":1,"kind":"deferral","key":"1383-plans-prune-challenge-low-bkit-core-engine-commands-workflow-plans-ts-1316-13c57054","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1383-plans-prune"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"A tracked file name that holds line breaks prints its own \"Bring them back with:\" line and command in the output of `plans prune`, above the real one","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/plans.ts:1316: A tracked file name that holds line breaks prints its own \"Bring them back with:\" line and command in the output of `plans prune`, above the real one. Done when: every path in the log lines and error texts of `plans prune` stands on one line with its control characters escaped or replaced, and the JSON report still holds the exact path","source":".bkit/core/engine/commands/workflow/plans.ts:1316","status":"OPEN"}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 3bb598954..89340ece3 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -517,6 +517,28 @@
 {"schema":3,"ts":1798550906991,"firstTs":1798550906991,"updates":1,"kind":"failure","key":"debug-pass-with-no-tests-run","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md","https://github.com/cbartens/bkit/issues/980",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-debug.md"],"category":"agentic","severity":"HIGH","status":"TRIAGED","summary":"A debug run reads exit 0 as PASS even when the gate ran no tests, so a failure can be reported as fixed","description":".bkit/core/engine/commands/workflow/tests.ts:3182 turns exit 0 into PASS with no count of tests that ran, and .bkit/core/workflows/bkit-debug.md:487 and :507 then route PASS to Step 10. .bkit/templates/.husky/pre-push:12 still recommends a changed-packages filter for the gate scripts, which can select nothing. #980 covers a debug run ending as PASS without a fix, but does not mention zero tests, so it is a partial home.","remediation":"Report how many tests ran in bkit tests run, and do not route a debug run to PASS on zero."}
 {"schema":3,"ts":1798550906993,"firstTs":1798550906993,"updates":1,"kind":"failure","key":"no-worktree-run-refuses-to-start-on-dev","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/worktrees.ts"],"category":"agentic","severity":"MEDIUM","status":"TRIAGED","summary":"A design, plan or build run without worktrees refuses to start on dev and does not switch to the feature branch","description":".bkit/core/engine/commands/workflow/worktrees.ts:2553-2559 still refuses to work in place on dev for design, plan and build, with no switch to the feature branch. Only ship switches (:2531). Affects cloud sessions that run without worktrees and start on dev.","remediation":"Switch to the feature branch first in worktrees setup, as it already does for ship."}
 {"schema":3,"ts":1798550906994,"firstTs":1798550906994,"updates":1,"kind":"failure","key":"ship-handover-posted-with-pending-text","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"audit","step":"audit:friction"},"references":["docs/audits/202612/friction.md",".bkit/core/engine/commands/workflow/workflows.ts",".bkit/core/workflows/bkit-ship.md"],"category":"agentic","severity":"LOW","status":"TRIAGED","summary":"Ship can post a failure handover that still holds PENDING placeholders","description":".bkit/core/engine/commands/workflow/workflows.ts:1464-1466 accepts a handover that exists and is not empty, and .bkit/core/workflows/bkit-ship.md:133-142 has no check for leftover PENDING text before posting it.","remediation":"Refuse a handover with PENDING text in bkit workflows fail."}
+{"schema":3,"ts":1798589246182,"firstTs":1798589246182,"updates":1,"kind":"failure","key":"plans-prune-crlf-file-named-left-alone","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts"],"category":"correctness","severity":"LOW","status":"TRIAGED","summary":"A failed prune can name a correctly restored CRLF file as left alone","description":"Reported by build plan-verify group 2 attempt 2, not reproduced again. A file committed with CRLF line ends before `* text=auto` was added: notAsIn compares `git hash-object` output, which converts the line ends first. The file itself is restored correctly.","remediation":"Compare without the line-end filters."}
+{"schema":3,"ts":1798589246184,"firstTs":1798589246184,"updates":1,"kind":"failure","key":"plans-prune-no-command-for-path-below-file-that-replaced-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts"],"category":"correctness","severity":"LOW","status":"TRIAGED","summary":"A failed prune prints no recovery command for a path below a file that replaced a log subfolder","description":"Reported by build plan-verify group 2 attempt 2. The path is named as left alone, but no command is printed, and the command could not write there while the file stands.","remediation":"Print the command with a note to move the file first."}
+{"schema":3,"ts":1798590690410,"firstTs":1798590690410,"updates":1,"kind":"failure","key":"plans-prune-text-report-escapes-restore-command","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts"],"category":"correctness","severity":"LOW","summary":"The recovery command in the text report of plans prune fails when the checkout path holds an apostrophe","description":"Reproduced with dist/cli.js on a throwaway repository whose folder is named o'repo. The text report on stdout doubles each backslash in leftover.restore, so the quoted apostrophe breaks and Git answers `cannot change to`. Nothing is changed. The copy on stderr works. In a checkout path without an apostrophe the stdout copy works too.","remediation":"Print the command unescaped in the text report, or quote apostrophes without a backslash.","status":"OPEN"}
+{"schema":3,"ts":1798592828270,"firstTs":1798589246182,"updates":2,"kind":"failure","key":"plans-prune-crlf-file-named-left-alone","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts","bf5163f84"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"A failed prune can name a correctly restored CRLF file as left alone","description":"Reported by build plan-verify group 2 attempt 2, not reproduced again. A file committed with CRLF line ends before `* text=auto` was added: notAsIn compares `git hash-object` output, which converts the line ends first. The file itself is restored correctly.","remediation":"Closed: prune moves files with rename and moves them back, so no file content is compared any more. Test: a failed prune leaves the status clean under core.autocrlf."}
+{"schema":3,"ts":1798592828273,"firstTs":1798589246184,"updates":2,"kind":"failure","key":"plans-prune-no-command-for-path-below-file-that-replaced-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts","bf5163f84"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"A failed prune prints no recovery command for a path below a file that replaced a log subfolder","description":"Reported by build plan-verify group 2 attempt 2. The path is named as left alone, but no command is printed, and the command could not write there while the file stands.","remediation":"Closed: a file that cannot go back is always named with the prune folder that holds it and the recovery command. Test: prune prints the command that brings the files back when it cannot restore them."}
+{"schema":3,"ts":1798596020362,"firstTs":1798596020362,"updates":1,"kind":"failure","key":"plans-prune-commit-takes-in-file-written-after-free-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify","subagent":"bkit-build-plan-verify","model":"claude-opus-5-6","host":"claude-code"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts"],"category":"correctness","severity":"MEDIUM","status":"OPEN","summary":"`plans prune` commits a file that another process writes to a pruned path between the free check and Git's own read of the path","description":"Reproduced with dist/cli.js on throwaway repositories: one write 0 to 9 ms after the move was committed as a modification in 13 of 40 prunes, with exit 0 and no message, and the report counts the file as pruned. commitDeletions checks isFree and then starts git commit, which reads the paths again. No text is lost: the old content is in the parent commit and the new content in the prune's commit. Plan TASK 7 asks for a commit that holds deletions only, and its test covers only a write before the check.","remediation":"Accept and document the limit, or compare the landed commit with the listed deletions and name each path that is not one."}
+{"schema":3,"ts":1798584004560,"firstTs":1798584004560,"updates":1,"kind":"failure","key":"script-tests-limits-and-gate-changed-run-by-no-full-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-worktree-setup"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","scripts/ci/bkit-test-limits.test.mjs","scripts/gate/bkit-gate-changed.test.mjs","package.json"],"category":"testing","severity":"LOW","summary":"No full check runs bkit-test-limits.test.mjs or bkit-gate-changed.test.mjs","description":"The two node:test files scripts/ci/bkit-test-limits.test.mjs and scripts/gate/bkit-gate-changed.test.mjs match no Vitest include pattern, and no package.json script names them, so bkit:gate and bkit:gate:min pass without running them. Only a run that names the file, or a changed-files gate that selects it, runs them.","remediation":"Name both files in a package.json script that the full gate runs, as bkit:test:awake does for scripts/ci/bkit-test-awake.test.mjs.","status":"OPEN"}
+{"schema":3,"ts":1798585995550,"firstTs":1798585995550,"updates":1,"kind":"failure","key":"guardrails-test-name-filter-held-as-env-file-read","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/core/hooks/guardrails-tiers.js"],"category":"tooling","severity":"LOW","status":"OPEN","summary":"The guard holds a test run once as a secret-file read when its -t name filter contains .bkit/.env.","description":"pnpm bkit:test:file <file> -t \"… no .bkit/.env, BKIT_GH_TOKEN exported …\" is held once with 'this command reads … an env, secrets or private-key file'; the string is a test name, and the identical repeat runs.","remediation":"Do not read a test-runner name filter argument as a file path."}
+{"schema":3,"ts":1798589574574,"firstTs":1798589574574,"updates":1,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"category":"correctness","severity":"LOW","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"Measured with --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60': the wrapper exits 130 after 23.5 s, and kill -TERM exits after 0.1 s. The wrapper sends a TERM only to the shell's own & jobs.","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Either read SigIgn from /proc/<pid>/status on Linux and TERM the recorded processes that ignore INT, or TERM the recorded processes left in the wrapper's group after a grace period.","status":"OPEN"}
+{"schema":3,"ts":1798591005612,"firstTs":1798589574574,"updates":2,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"category":"correctness","severity":"LOW","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"Measured with --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60': the wrapper exits 130 after 23.5 s, and kill -TERM exits after 0.1 s. The wrapper sends a TERM only to the shell's own & jobs.","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Fixed in cancelShell: after a Ctrl-C at a terminal, each tracked process whose parent has ended gets one SIGTERM.","status":"CLOSED"}
+{"schema":3,"ts":1798595138515,"firstTs":1798589574574,"updates":3,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","docs/testing.md"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"Measured with --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60': the wrapper exited 130 after 23.5 s, and kill -TERM exited after 0.1 s. One case still waits by design: a nested script that runs 'sleep 25 &' and then 'exec sleep 60' has become a program, so its job is waited for (measured 22.55 s).","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Fixed in cancelShell: after a Ctrl-C at a terminal, each tracked process whose parent has ended gets one SIGTERM. Exception, where the wrapper only waits: the process is in the terminal's group, its parent was a program and not a shell, and the wrapper had not sent that parent a SIGTERM."}
+{"schema":3,"ts":1798595857599,"firstTs":1798595857599,"updates":1,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running' (4.7 s), inside the node case of test-file-script.integration.test.ts during a changed-files gate. The same gate passed on a rerun with no code change. The cause is not known."}
+{"schema":3,"ts":1798595968325,"firstTs":1798595857599,"updates":2,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running' (4.7 s), inside the node case of test-file-script.integration.test.ts during a changed-files gate. The same gate passed on a rerun with no code change. The cause is not known. Not reproduced in 48 further runs of the test, 36 of them on a machine with 16 to 40 busy processes.","rootCause":"Likely, not proven: when the wrapper's first ps at the Ctrl-C fails or passes its 1 s limit and the shell ends within 50 ms, cancelShell returns and signals nothing. A stand-in ps that fails at that moment leaves the job running every time, with the wrapper of 723f2aa7f as well.","remediation":"When the first process list fails but the record holds processes, keep asking ps instead of returning once the shell has ended."}
+{"schema":3,"ts":1798600559508,"firstTs":1798589574574,"updates":4,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","docs/testing.md"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, bkit-test-awake waits for a background job that a nested script started with SIGINT ignored.","description":"With --shell 'sh nested.sh', where nested.sh runs 'sleep 25 &' and then 'sleep 60' or 'exec sleep 60', the wrapper stops the job with one SIGTERM 5 seconds after the Ctrl-C and exits 130. A leftover process has those 5 seconds to end by itself; a process that ignores SIGTERM is still waited for.","rootCause":"A non-interactive sh starts an & job with SIGINT ignored, and ps gives no portable way to read which processes ignore it.","remediation":"Fixed in cancelShell: after a Ctrl-C at a terminal, each tracked process whose parent has ended, never the chain's own shell, gets one SIGTERM once 5 seconds have passed."}
+{"schema":3,"ts":1798600559511,"firstTs":1798595857599,"updates":3,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/templates/scripts/ci/bkit-test-awake.mjs",".bkit/core/engine/audits/repo/test-file-script.integration.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"The terminal test of the chain's own background job timed out once waiting for no process to be left running.","description":"On Linux as root, 'a Ctrl-C at a terminal stops the chain's own background job and leaves nothing running' failed once with 'timed out waiting for no process left running'. The manager's review found the cause, and it was reproduced on this machine.","rootCause":"The chain can close before the wrapper has handled its own SIGINT, so no cancel starts and the background job stays.","remediation":"Fixed in runAwake: when a --shell chain closes with exit code 130 or by SIGINT, the wrapper waits 50 ms before it awaits the cancel, so that its own SIGINT is handled first."}
+{"schema":3,"ts":1798607662680,"firstTs":1798589574574,"updates":5,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","1399-cloud-code-push-ctrl-c-rare-leftovers"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, this build's changed bkit-test-awake waited for a background job that a nested script started.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. With 723f2aa7f the wrapper does not wait: it ends within 0.04 s and the job keeps running. That older behaviour is the open deferral 1399-cloud-code-push-ctrl-c-rare-leftovers.","rootCause":"The process record of the changed wrapper tracked the job, and the job ignores SIGINT.","remediation":"No fix remains in the code. The changed wrapper that waited is gone, and so is the later rule that stopped the job."}
+{"schema":3,"ts":1798607662682,"firstTs":1798595857599,"updates":4,"kind":"failure","key":"1399-cloud-code-push-terminal-test-own-background-job-left-running-once","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-awake.test.mjs",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"A terminal test of this build timed out once waiting for no process to be left running.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. The test tested the changed wrapper and is gone too.","rootCause":"The chain could close before the wrapper had handled its own SIGINT, so no cancel started and the background job stayed.","remediation":"No fix remains in the code: the test and the change that it tested are gone."}
+{"schema":3,"ts":1798607662683,"firstTs":1798607662683,"updates":1,"kind":"failure","key":"machine-lock-tests-lock-free-while-its-run-still-ends-after-ctrl-c","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399",".bkit/templates/scripts/ci/bkit-machine-lock.sh","scripts/ci/bkit-machine-lock.sh"],"category":"correctness","severity":"LOW","status":"OPEN","summary":"After a Ctrl-C at a terminal, the tests lock of bkit-machine-lock.sh may be free while the run it protected is still ending.","description":"Reported by a Build Challenge reviewer on 30 December 2026 and not checked by the build that wrote this row: \"On a Ctrl-C at a terminal, the small process that holds the tests lock in bkit-machine-lock.sh seems to end at once. The lock was free while the run it protected was still ending. I saw this with this build's wrapper.\" That wrapper waited up to 5 s after a Ctrl-C and has since been taken out again. The wrapper of 723f2aa7f ends sooner, and whether the lock is free too early with it is not known.","remediation":"Reproduce it first, with a run that needs a few seconds to end after a Ctrl-C at a terminal."}
+{"schema":3,"ts":1798609484456,"firstTs":1798589574574,"updates":6,"kind":"failure","key":"1399-cloud-code-push-ctrl-c-waits-for-a-nested-script-background-job","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs","1399-cloud-code-push-ctrl-c-rare-leftovers"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"After a Ctrl-C at a terminal, this build's changed bkit-test-awake waited for a background job that a nested script started.","description":"The build took its change to the wrapper out again on 30 December 2026 (owner's \"Q35 A\"), so bkit-test-awake.mjs is the text of 723f2aa7f. With 723f2aa7f the wrapper ends within 0.04 s and leaves the job running when the foreground command ends at once, as sleep does; when that command needs 200 ms to end, it still waits for the job. That older behaviour is the open deferral 1399-cloud-code-push-ctrl-c-rare-leftovers.","rootCause":"The process record of the changed wrapper tracked the job, and the job ignores SIGINT.","remediation":"No fix remains in the code: the later rule that stopped the job is gone too. The case that remains is tracked in the open deferral."}
+{"schema":3,"ts":1798609991097,"firstTs":1798609991097,"updates":1,"kind":"failure","key":"graphify-refresh-bats-snapshot-test-fails-as-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","tests/shell/bkit-graphify-refresh.bats","package.json","scripts/ci/bkit-test-file.mjs","scripts/gate/bkit-gate-changed.mjs"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"As root on Linux, the shell test 'refresh --worktree cleans up its scratch index and prints its error when snapshotting fails' fails, so bkit:test:bats and every full pre-push check end red.","description":"The test makes a file unreadable with chmod 000 and expects a refusal, which root does not get. It is the only failure of the 61 shell tests on Claude on the web. Started through scripts/ci/bkit-test-powers.mjs, all 61 pass.","rootCause":"The start script that takes root's two file-permission powers away is used for the Vitest starts only, not for bats.","remediation":"Start bats through scripts/ci/bkit-test-powers.mjs too: in the package.json script bkit:test:bats, in runCli of bkit-test-file.mjs and in run of bkit-gate-changed.mjs."}
+{"schema":3,"ts":1798610517418,"firstTs":1798609991097,"updates":2,"kind":"failure","key":"graphify-refresh-bats-snapshot-test-fails-as-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","tests/shell/bkit-graphify-refresh.bats","package.json","scripts/ci/bkit-test-file.mjs","scripts/gate/bkit-gate-changed.mjs"],"category":"testing","severity":"MEDIUM","status":"CLOSED","summary":"As root on Linux, the shell test 'refresh --worktree cleans up its scratch index and prints its error when snapshotting fails' fails, so bkit:test:bats and every full pre-push check end red.","description":"The test makes a file unreadable with chmod 000 and expects a refusal, which root does not get. It is the only failure of the 61 shell tests on Claude on the web. Started through scripts/ci/bkit-test-powers.mjs, all 61 pass.","rootCause":"The start script that takes root's two file-permission powers away is used for the Vitest starts only, not for bats.","remediation":"Fixed in 974b53544: the test now makes the snapshot fail with a nested repository without a commit, which git add refuses for root too. bats still starts without scripts/ci/bkit-test-powers.mjs. Checked as root on Claude on the web without setpriv: all 9 tests of the file pass, and the test fails when the script no longer removes its scratch index."}
+{"schema":3,"ts":1798612576959,"firstTs":1798612576959,"updates":1,"kind":"failure","key":"pre-push-revert-head-skips-suites-for-untested-commits-below","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-close-workflow"},"references":["1399-cloud-code-push","https://github.com/cbartens/bkit/issues/1399","https://github.com/cbartens/bkit/issues/1399#issuecomment-8212470272",".husky/pre-push","docs/deployments.md","4c5de07990e24cb39f2ba25e4fe8a90a45eb2d73"],"category":"testing","severity":"MEDIUM","status":"OPEN","summary":"A push whose newest commit is a git revert skips the test suites, also when the commits below it carry code that no full push gate has tested.","description":"Seen on 30 December 2026 with the push 6b54d02ba..4c5de0799 on feat/1399-cloud-code-push: the hook printed 'revert branch/commit detected — skipping the test suite', ran bkit:gate:static only and ended with exit 0 after 82 s. The branch carried code since dev that had passed no full push gate.","rootCause":".husky/pre-push:201 sets IS_REVERT=1 from the subject of the newest commit alone (it starts with 'Revert \"'), and :521 then picks bkit:gate:static for the whole push. The bypass is documented (docs/deployments.md, Revert-branch bypass) for rollbacks; nothing checks what the commits below the revert carry.","remediation":"Not part of issue 1399, and .husky/pre-push is a protected file, so the owner decides. Option: skip the suites only when every commit of the push is a revert or was covered by a full push gate, with a test in husky-pre-push.integration.test.ts that pushes a code commit below a revert."}
 {"schema":3,"ts":1798581018543,"firstTs":1798581018543,"updates":1,"kind":"failure","key":"gate-changed-lint-only-test-fails-when-tests-lock-busy","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["scripts/gate/bkit-gate-changed.test.mjs","vitest.test-lock.ts"],"status":"OPEN","severity":"LOW","summary":"The lint-only JUnit XML test in scripts/gate/bkit-gate-changed.test.mjs fails when another run holds the machine-wide tests lock past the wait limit, because the lock error is counted as a second lint failure"}
 {"schema":3,"ts":1798593745062,"firstTs":1798593745062,"updates":1,"kind":"failure","key":"tests-base-overlapping-gates-second-wrote-times-out-under-load","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-holistic-gate"},"references":[".bkit/core/engine/commands/workflow/tests-base.integration.test.ts","1395"],"status":"OPEN","severity":"LOW","summary":"The test 'isolates two overlapping executed gates sharing requested output paths' waits a fixed 10 seconds for the second gate to write its file, and times out on a heavily loaded machine; the same commit passed in the second Vitest run of that gate and in a rerun"}
 {"schema":3,"ts":1798580125898,"firstTs":1798108181668,"updates":3,"kind":"failure","key":"worktree-pnpm-store-flips-between-hosts-purge-no-tty","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-execute"},"references":["1143-guard-refuse-instead",".codex/config.toml:16-20",".bkit/core/engine/commands/workflow/worktrees.ts:1538-1550",".bkit/core/engine/shared/package-manager.ts:23-28","docs/plans/202612/logs/1143-guard-refuse-instead/manager-diagnose-2.md"],"category":"tooling","severity":"MEDIUM","status":"CLOSED","summary":"When pnpm stops with ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY, bkit worktrees setup removes the worktree's own real node_modules and repeats its install once, so a worktree whose node_modules came from another store finishes setup","description":"pnpm 10.34.9 picks its default store by creating _tmp_* in the pnpm home dir (~/Library/pnpm); .codex/config.toml grants only ~/Library/pnpm/store, so the probe fails and pnpm falls back to the topmost writable dir, the main checkout (.pnpm-store/v10). On a cross-host resume the storeDir in node_modules/.modules.yaml no longer matches, checkCompatibility throws UnexpectedStoreError, and purgeModulesDirsOfImporters throws ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY because the engine's spawnSync install has no TTY and CI is unset. npm_config_confirm_modules_purge is ignored: confirm-modules-purge is not a declared pnpm config key. Worktrees 1287-opencode-subagents-override and 1192-feature-fix-loops are also registered in the in-repo store.","remediation":"install() in .bkit/core/engine/commands/workflow/worktrees.ts removes only the worktree's own node_modules, when it is a real folder, and repeats once with the same environment on that error only; a link or a missing folder ends setup with exit 5; the install in the main checkout does not repeat"}
@@ -571,7 +593,17 @@
 {"schema":3,"ts":1798600795375,"firstTs":1798600795375,"updates":1,"kind":"failure","key":"cloud-md-auto-dispatch-section-stale","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1418",".bkit/core/.bkit/cloud.md",".bkit/core/workflows/bkit-auto.md",".bkit/templates/.github/workflows/bkit-cloud.yml"],"status":"OPEN","severity":"LOW","category":"documentation","summary":"cloud.md describes how /bkit-auto dispatches in a way the workflow and bkit-cloud.yml no longer do","description":"The section that lists the steps of /bkit-auto says that bkit_gate is a job of bkit-cloud.yml, that debug is dispatched with DEBUG_MODE=pr, and that a skip posts one line and exits 0. In bkit-cloud.yml, bkit_gate is a shell function inside a step. bkit-auto.md dispatches /bkit-debug {FID} {REF}, plus the CI run link when it is held, and sends a failed step to the Failure Path. workflows.md and the opt-in gate table in cloud.md repeat the bkit_gate job wording.","remediation":"Correct the section in .bkit/core/.bkit/cloud.md from bkit-auto.md and bkit-cloud.yml, or cut its step list and point to bkit-auto.md, and fix the bkit_gate job wording in both docs."}
 {"schema":3,"ts":1798601606275,"firstTs":1798601606275,"updates":1,"kind":"failure","key":"build-plan-current-skip-names-one-reason","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["#1418",".bkit/core/workflows/bkit-build.md",".bkit/core/engine/commands/workflow/branches.ts"],"status":"OPEN","severity":"LOW","category":"documentation","summary":"Build Step 5 always reports 'skipped (no plan anchor)', also when the check was skipped for another reason","description":"bkit branches anchor-read exits 12 and names why: no plan file, no anchor, a base commit that is not in the clone, or no commits landed since the plan. bkit-build.md Step 5 sub-step 2 posts 'Status=skipped (no plan anchor)' for all of them, so the issue comment can give the wrong reason.","remediation":"In bkit-build.md Step 5, pass the skip reason that anchor-read prints into --comment-field."}
 {"schema":3,"ts":1798604491087,"firstTs":1798604491087,"updates":1,"kind":"failure","key":"fast-forward-merge-overwrites-ignored-files-and-autostash-edits","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8209307323",".bkit/core/engine/commands/workflow/branches.ts"],"category":"git","severity":"HIGH","status":"OPEN","summary":"bkit's fast-forward merges can overwrite an ignored local file or leave an uncommitted edit in conflict markers","description":"`branches.ts` runs `git merge --ff-only` without `--no-overwrite-ignore` and `--no-autostash` in four places. Reproduced with Git 2.56.0 on the command of #849: a file that `.gitignore` lists is overwritten when the update adds a tracked file at the same path, and with `merge.autoStash=true` an uncommitted edit ends up as conflict markers or in the stash. The merge still exits 0.","rootCause":"By default, Git treats ignored files as expendable in a merge, and `merge.autoStash` moves local edits away and back.","remediation":"Pass `--no-overwrite-ignore --no-autostash` to each fast-forward merge. #849 does this for the sync of local `dev`. The two merges on a feature checkout stay open."}
+{"schema":3,"ts":1798611630374,"firstTs":1798611630374,"updates":1,"kind":"failure","key":"changed-file-gate-skips-guards-that-walk-all-test-files","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-failure-remediate","subagent":"bkit-debug-failure-remediate","model":"claude-sonnet-5-6"},"references":["1383","scripts/gate/bkit-gate-changed.mjs",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The changed-file gate does not run guards that walk all test files","description":"A bare `90_000` test limit passed three holistic gates of the build for #1383 and failed only at the full unit run, because `vitest-timeout-budget.test.ts` neither imports nor names the changed test file.","rootCause":"`bkit-gate-changed.mjs` selects tests that import or name a changed path.","remediation":"When a `*.test.ts` file changed, also run the guards that walk all test files."}
 {"schema":3,"ts":1798605936619,"firstTs":1798537233556,"updates":2,"kind":"failure","key":"git-calls-without-output-limit-pass-cut-lists","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"ship","step":"ship-deferred-sweep","subagent":"bkit-ship-deferred-sweep","model":"claude-opus-5-6"},"references":["https://github.com/cbartens/bkit/issues/1395","1395-git-calls-without","99f566389",".bkit/core/engine/commands/launch.ts",".bkit/core/engine/commands/comply.ts",".bkit/core/engine/commands/workflow/test-identity.ts","scripts/gate/bkit-gate-changed.mjs",".bkit/templates/scripts/ci/bkit-gate-changed.mjs","docs/plans/202612/logs/1395-git-calls-without/build-decision-1-1.md"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"Six git calls set no maxBuffer and can treat output cut at 1 MiB as complete","description":"Fixed: every call in the issue's table sets a 64 MiB limit, and none takes a cut list as complete. isTrackedByGit (launch.ts:48-59) answers with a cause when git fails inside a repo, so loadBkitEnv ignores .bkit/.env and prints the cause. blobText (test-identity.ts:104-110) returns null on res.error. trackedFiles and hasDeletedCeilingPath (scripts/gate/bkit-gate-changed.mjs:187-196 and 76-86) throw, and testsNaming (the same file:691-701, and the template:473-482) returns null, which fails the named stage. diffPaths (comply.ts:73-88) returns a list over 1 MiB in full; past 64 MiB it still logs the error and returns an empty list, which the owner accepted in build-decision-1-1.md because that check only reports.","rootCause":"Node stops reading at 1 MiB and sets error, while git can still exit 0; the callers check only the status or fall back to an empty answer.","remediation":"Pass maxBuffer (OUTPUT_LIMIT in engine code, 64 * 1024 * 1024 in the gate scripts) and treat res.error as a failure whatever the exit status is."}
 {"schema":3,"ts":1798607700855,"firstTs":1798607700855,"updates":1,"kind":"failure","key":"opencode-openrouter-driver-sends-no-cache-markers","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/shared/egress.ts",".opencode/opencode.json","https://openrouter.ai/docs/guides/best-practices/prompt-caching"],"category":"config","severity":"HIGH","status":"OPEN","summary":"bkit's OpenRouter setup for OpenCode never caches Claude prompts, so every request pays full input price","description":"Two-message test on OpenCode 2.6.7 with anthropic/claude-sonnet-5.6, same prompt and key, 2026-12-30. With `@ai-sdk/openai-compatible` (the shipped `npmPackage`) both messages show cache read 0 and write 0, and the second message costs $0.0543. With `@openrouter/ai-sdk-provider` the first writes 27,127 tokens, the second reads them back and costs $0.0028.","rootCause":"`OPENCODE_PROVIDER_DEFAULTS.openrouter.npmPackage` is the generic OpenAI-compatible driver, which sends no `cache_control`. OpenRouter requires it for Claude models.","remediation":"Use `@openrouter/ai-sdk-provider` for `openrouter`, and check that installed configs receive it on upgrade. Re-run the two-message test."}
 {"schema":3,"ts":1798608738287,"firstTs":1798607700855,"updates":2,"kind":"failure","key":"opencode-openrouter-driver-sends-no-cache-markers","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/shared/egress.ts",".opencode/opencode.json","https://openrouter.ai/docs/guides/best-practices/prompt-caching"],"category":"config","severity":"HIGH","status":"CLOSED","summary":"bkit's OpenRouter setup for OpenCode never caches Claude prompts, so every request pays full input price","description":"Two-message test on OpenCode 2.6.7 with anthropic/claude-sonnet-5.6, same prompt and key, 2026-12-30. With `@ai-sdk/openai-compatible` (the shipped `npmPackage`) both messages show cache read 0 and write 0, and the second message costs $0.0543. With `@openrouter/ai-sdk-provider` the first writes 27,127 tokens, the second reads them back and costs $0.0028.","rootCause":"`OPENCODE_PROVIDER_DEFAULTS.openrouter.npmPackage` is the generic OpenAI-compatible driver, which sends no `cache_control`. OpenRouter requires it for Claude models.","remediation":"Fixed: `openrouter` uses `@openrouter/ai-sdk-provider`, and `bkit upgrade` replaces the old driver in an installed config (`upgrade.integration.test.ts`). Two-message test from a packed install, 2026-12-30: the first message writes 18,946 tokens, the second reads them back and costs $0.0020."}
 {"schema":3,"ts":1798608738295,"firstTs":1798608738295,"updates":1,"kind":"failure","key":".bkit/core/engine/install/cloud-env.test.ts toolchain install folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/install/cloud-env.test.ts"],"category":"testing","severity":"LOW","status":"OPEN","summary":"The `toolchain install folder` tests fail now and then because their fake `sha256sum` never reads its input","description":"Two of three runs on a loaded Mac on 2026-12-30 failed one case each, and a different case each time. The message names `apt-get: command not found`, which also prints on passing runs and is not the cause.","rootCause":"The stubs in `runToolchain` exit 0 without reading stdin. In `echo … | sha256sum -c -`, `echo` can then hit a closed pipe, and `set -o pipefail` fails the script. The same pipeline alone failed 16 of 400 tries.","remediation":"Let the `sha256sum` stub read its input before it exits."}
+{"schema":3,"ts":1798620115502,"firstTs":1798620115502,"updates":1,"kind":"failure","key":".bkit/core/engine/commands/workflow/runs.ts pollOnce gh exit 4","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/runs.ts","#1003"],"category":"engine","severity":"LOW","status":"OPEN","summary":"A CI wait whose `gh run list` exits 4 (not logged in) polls to the end of its budget and then tries to dispatch, instead of exiting 80","description":"A by-hand `bkit runs revalidate` with a fake `gh` whose `run list` exits 4 probed 6 times over 50 s, tried `gh workflow run`, and exited 5.","rootCause":"`pollOnce` treats only `res.missing` as an unavailable `gh`, while `ghUnavailable` also counts exit 4 and HTTP 403."}
+{"schema":3,"ts":1798630029286,"firstTs":1798630029286,"updates":1,"kind":"failure","key":".bkit/core/engine/cli.test.ts --opencode openai anthropic rejected","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/cli.test.ts",".bkit/core/engine/shared/egress.ts","#1437","#1003"],"category":"test","severity":"MEDIUM","status":"OPEN","summary":"`cli.test.ts` still expects `--opencode=openai` and `--opencode=anthropic` to be rejected, so both cases fail","description":"`pnpm bkit:test:file .bkit/core/engine/cli.test.ts` fails 2 of 153 cases on feat/1003-ship-merge-gate, whose changes touch neither the test nor the parser.","rootCause":"`OPENCODE_PROVIDERS` lists `anthropic` and `openai` since the direct-vendor change (commit 0b8016ca4), and the rejected list in the test was not updated."}
+{"schema":3,"ts":1798630029291,"firstTs":1798630029291,"updates":1,"kind":"failure","key":".bkit/core/engine/commands/workflow/runs.test.ts gh not on PATH after a timed-out test","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/commands/workflow/runs.test.ts","#1003"],"category":"test","severity":"LOW","status":"OPEN","summary":"`CLI: gh not on PATH exits 80; budget exhausted exits 1` fails in a full-file run after an earlier case times out, and passed when run alone","description":"It failed in two runs that included the timed-out case `exit 80 prints next null from runs gate and runs revalidate`."}
+{"schema":3,"ts":1798623922916,"firstTs":1798596020362,"updates":2,"kind":"failure","key":"plans-prune-commit-takes-in-file-written-after-free-check","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1383-plans-prune",".bkit/core/engine/commands/workflow/plans.ts","docs/testing.md","https://github.com/cbartens/bkit/issues/1383#issuecomment-8207247155"],"category":"correctness","severity":"LOW","status":"CLOSED","summary":"`plans prune` commits a file that another process writes to a pruned path between the free check and Git's own read of the path","description":"The owner accepted this limit (decision 1383-prune-commit-may-include-a-file-written-at-that-moment). No text is lost: the old content is in the parent commit and the new content in the prune's commit.","remediation":"Accepted and documented in docs/testing.md."}
+{"schema":3,"ts":1798613930936,"firstTs":1798547908432,"updates":3,"kind":"failure","key":"advance-glob-linear-test-hits-guard-deadline-on-slow-machine","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts","https://github.com/cbartens/bkit/issues/1399"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"'advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny' failed once in a pre-push run on Codex Cloud and stopped the push","description":"One of 11,120 unit tests failed. classifyShell answered tier refuse-once with id analysis-deadline, where the test expects tier deny with id live-file-write. The test took 2,097 ms. Recurrence 2026-12-29: failed 1 of 12 runs on Linux, Node v24.22.2, under `--execArgv=--stress-incremental-marking`; the next six runs passed.","rootCause":"The guard stops its analysis at a time limit and then holds the command once. The test runs a 56 KB command against the real clock, so a slow machine reaches that limit first.","remediation":"Fixed by #1399: the test runs against the controlled CPU clock, so the machine's speed no longer decides it."}
+{"schema":3,"ts":1798613930940,"firstTs":1798552362184,"updates":3,"kind":"failure","key":"permission-based-vitest-cases-fail-under-uid-0","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1318",".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/commands/workflow/worktrees.test.ts",".bkit/core/engine/commands/workflow/ledgers.test.ts","https://github.com/cbartens/bkit/issues/1399"],"category":"testing","severity":"LOW","summary":"15 Vitest cases that rely on unreadable or read-only paths fail when run as root","description":"In a container running as uid 0, 15 cases in 8 files under .bkit/core/engine/commands fail: they make a path unreadable or read-only with chmod and expect an error, which root bypasses. Files: lib, decisions, ledgers, run-facts, steps, tests-jump, workflows-close and worktrees test files.","status":"CLOSED","remediation":"Fixed by #1399: scripts/ci/bkit-test-powers.mjs starts Vitest without the file-permission powers of root. The full suite passed as root on Claude's cloud machine on 2026-12-30."}
+{"schema":3,"ts":1798613930941,"firstTs":1798555696645,"updates":2,"kind":"failure","key":"husky-pre-push-no-direnv-tests-link-claude-rm-stand-in","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1318","https://github.com/cbartens/bkit/issues/1399",".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"Two husky-pre-push tests without direnv fail with exit 127 in a Claude Code session, because they link Claude Code's rm stand-in into a folder where it finds no real rm","description":"'direnv not on PATH → gates run, no warning' and 'no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it' fail on every run in a Claude Code cloud session. Both pass in CI on the same base commit.","rootCause":"pathWithoutDirenv links the first match of every tool on PATH into one folder. Claude Code puts a stand-in for rm first on PATH. Started from that folder, it finds no other rm, prints 'rm: command not found' and exits 127.","remediation":"Fixed by #1399: pathWithoutDirenv keeps each PATH folder as it is and links only a folder that holds direnv. Passed on Claude's cloud machine on 2026-12-30."}
+{"schema":3,"ts":1798613930942,"firstTs":1798555696650,"updates":2,"kind":"failure","key":"machine-lock-pid-alive-reads-unreaped-zombie-as-running","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1318","https://github.com/cbartens/bkit/issues/1399","6bd066ff2",".bkit/core/engine/audits/templates/machine-lock.integration.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"Two machine-lock hold-limit tests fail in a Claude Code cloud session, because pidAlive reads a stopped but unreaped grandchild as running","description":"'grandchildren of the command are stopped with it, and the wrapper's own caller is not signalled' and 'a grandchild whose parent exited is stopped with the command at the hold limit' fail on every run there. The stop works: the grandchild is in state Z when the wrapper returns. Both pass in CI on the same base commit.","rootCause":"process.kill(pid, 0) succeeds for a zombie. The first process of the machine reaps an orphan only about 2 s after it dies (20 of 20 measured at 1,969 to 2,001 ms).","remediation":"Fixed by #1399: pidAlive counts an ended but unreaped process as stopped. Passed on Claude's cloud machine on 2026-12-30."}
+{"schema":3,"ts":1798632533351,"firstTs":1798630029286,"updates":2,"kind":"failure","key":".bkit/core/engine/cli.test.ts --opencode openai anthropic rejected","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":[".bkit/core/engine/cli.test.ts",".bkit/core/engine/shared/egress.ts","#1437","#1003","ac73f968d"],"category":"test","severity":"MEDIUM","status":"CLOSED","summary":"`cli.test.ts` still expects `--opencode=openai` and `--opencode=anthropic` to be rejected, so both cases fail","description":"`pnpm bkit:test:file .bkit/core/engine/cli.test.ts` failed 2 of 153 cases on feat/1003-ship-merge-gate, whose changes touch neither the test nor the parser.","rootCause":"`OPENCODE_PROVIDERS` lists `anthropic` and `openai` since the direct-vendor change (commit 0b8016ca4), and the rejected list in the test was not updated.","remediation":"Fixed on `dev` by ac73f968d. With `dev` merged into the branch, the same test file passes all 154 cases."}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index a05cd462a..9c94fe81c 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -183,5 +183,18 @@
 {"schema":3,"ts":1798543908094,"firstTs":1798543908094,"updates":1,"kind":"knowledge","key":"codex-exec-cloud-stream-drops-while-task-runs-on","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365"],"status":"ACTIVE","summary":"codex exec --cloud can exit 1 with 'Cloud stream ended' after about five minutes while the cloud task goes on, so exit 1 does not mean that the task failed","rootCause":"The command line loses its connection to the cloud session; the session is not stopped.","remediation":"Run codex exec resume --cloud {thread} until it stops answering 'remote thread already has an active turn', and ask for the finished output. Do not start the work again."}
 {"schema":3,"ts":1798544252073,"firstTs":1798544252073,"updates":1,"kind":"knowledge","key":"cursor-cloud-agent-puts-its-own-node-and-gh-ahead-of-the-image","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1365",".cursor/Dockerfile",".cursor/environment.json",".bkit/cloud.md"],"status":"ACTIVE","summary":"On a Cursor Cloud Agent, plain node is Cursor's own copy in /exec-daemon and not the version the Dockerfile installs in /usr/local/bin, and the Dockerfile's ENV PATH does not reach the agent","rootCause":"Cursor puts /exec-daemon ahead of /usr/local/bin in PATH. Agent shells search /home/ubuntu/.local/bin before it, because ~/.profile adds that folder. Hook commands start directly from Cursor's daemon and search /exec-daemon first. Cursor also replaces /usr/local/bin/gh with a link to its own gh.","remediation":"Link a tool that must win in agent shells into /home/ubuntu/.local/bin, as the last RUN of .cursor/Dockerfile does for node, npm and npx. Hook commands still run on Cursor's Node, so keep hook scripts working on that version. No environment variable names a Cursor cloud session, so the install command in .cursor/environment.json writes .bkit/.runtime-cursor for bkit runtime detect."}
 {"schema":3,"ts":1798546671605,"firstTs":1798546671605,"updates":1,"kind":"knowledge","key":"codex-cloud-runs-no-command-hooks","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["https://github.com/cbartens/bkit/issues/1397",".bkit/core/.bkit/cloud.md",".bkit/core/.bkit/providers.md"],"status":"ACTIVE","summary":"A Codex Cloud session runs no command hooks, from the repo's .codex/hooks.json or from ~/.codex/hooks.json, so bkit's agent guards do not run there","description":"Tried live with the home file written in a running session, and with the file already in a published environment before a new session. In both, git config --get core.hooksPath was not refused and a marker hook wrote nothing. The hooks were not marked as trusted, and --dangerously-bypass-hook-trust is refused with --cloud.","remediation":"Review every change from a Codex Cloud session as unguarded. The Git pre-push hook does run there."}
+{"schema":3,"ts":1798585523688,"firstTs":1798585523688,"updates":1,"kind":"knowledge","key":"git-restore-needs-the-index-lock-use-a-temporary-index","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"subagent","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/plans.ts"],"status":"ACTIVE","summary":"git restore and git checkout of paths stop on a held index.lock even when they only write the working tree; read-tree plus checkout-index under a temporary GIT_INDEX_FILE still restores","rootCause":"Path checkout locks the real index before it writes any file.","remediation":"Set GIT_INDEX_FILE to a new temporary file, run git read-tree {commit}, then git checkout-index -z --stdin without -f, which also never overwrites an existing file."}
+{"schema":3,"ts":1798588222763,"firstTs":1798588222763,"updates":1,"kind":"knowledge","key":"tsx-cli-test-of-unusable-tmpdir-needs-its-own-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"subagent","subagent":"bkit-build-plan-gaps-remediate","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/workflow/plans.integration.test.ts"],"status":"ACTIVE","summary":"A test that runs the source CLI with an unusable TMPDIR passes without reaching the code under test, because tsx dies first","rootCause":"tsx creates TMPDIR/tsx-{uid} at start and fails when it cannot.","remediation":"Make TMPDIR read-only with TMPDIR/tsx-{uid} already in it (run through setpriv as root), and assert the error names the failing call, such as mkdtemp."}
+{"schema":3,"ts":1798585995217,"firstTs":1798585995217,"updates":1,"kind":"knowledge","key":"third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","slop-scan.config.json","tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs"],"summary":"A byte-copy fixture of a shipped script is a third copy of its functions, which fails the slop delta on the script, its installed copy and the fixture.","rootCause":"structure.duplicate-function-signatures reports signatures that three files share; the template and the installed copy are two, and the fixture is the third.","remediation":"Plan the slop-scan.config.json ignores entry for the fixture as an approved sensitive-file change together with the fixture; a rule override on the fixture alone leaves the other two copies reported.","status":"ACTIVE"}
+{"schema":3,"ts":1798585995219,"firstTs":1798585995219,"updates":1,"kind":"knowledge","key":"ctrl-c-process-record-needs-own-group-and-tolerates-exited-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"summary":"A process-tree record taken around a Ctrl-C must run ps in its own process group and must keep a root that exited after ps listed it.","rootCause":"A terminal Ctrl-C signals the whole foreground group, which includes a ps in flight, and a slow ps result can arrive after the recorded command has exited.","remediation":"Spawn the record's ps detached, and add the root from the listing without requiring the command to still run when the result is applied.","status":"ACTIVE"}
+{"schema":3,"ts":1798585995220,"firstTs":1798585995220,"updates":1,"kind":"knowledge","key":"one-folder-of-path-links-breaks-the-claude-web-rm-stand-in","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push",".bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts"],"summary":"A test that rebuilds PATH as one folder of links fails on Claude on the web, where a stand-in rm comes first on PATH.","rootCause":"The stand-in runs the next rm on PATH, which a single folder holding only the first rm does not have.","remediation":"Keep each PATH folder in its place and replace only the folder that holds the tool being hidden.","status":"ACTIVE"}
+{"schema":3,"ts":1798589574854,"firstTs":1798589574854,"updates":1,"kind":"knowledge","key":"node-spawn-of-a-bare-name-stops-at-a-looping-path-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push","scripts/ci/bkit-test-powers.mjs"],"summary":"Node's spawn of a bare command name fails with ELOOP when a PATH folder earlier than the command is a link to itself.","remediation":"Resolve the path with existsSync over PATH and spawn that path.","status":"ACTIVE"}
+{"schema":3,"ts":1798589574856,"firstTs":1798589574856,"updates":1,"kind":"knowledge","key":"pty-session-leader-exit-hangs-up-and-hides-leftover-processes","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["1399-cloud-code-push"],"summary":"When the command under test is the pseudo-terminal's session leader, its exit sends SIGHUP to the group, so a process it left running looks stopped.","remediation":"Run the command under a parent that stays alive and handles SIGINT, then look for leftover processes.","status":"ACTIVE"}
+{"schema":3,"ts":1798604123876,"firstTs":1798585995217,"updates":2,"kind":"knowledge","key":"third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic"},"references":["1399-cloud-code-push","tests/fixtures/machine-lock/bkit-test-awake-6.4.0.mjs.txt"],"summary":"A byte-copy fixture of a shipped script is a third copy of its functions, which fails the slop delta on the script, its installed copy and the fixture.","rootCause":"structure.duplicate-function-signatures reports signatures that three files share; the template and the installed copy are two, and the fixture is the third.","remediation":"Name the fixture with an extra .txt extension (.mjs.txt), so that the slop scan does not read it as code, and have the test copy it to its real name. No slop-scan.config.json entry is needed.","status":"ACTIVE"}
+{"schema":3,"ts":1798607662958,"firstTs":1798585995219,"updates":2,"kind":"knowledge","key":"ctrl-c-process-record-needs-own-group-and-tolerates-exited-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"summary":"A process-tree record taken around a Ctrl-C must run ps in its own process group and must keep a root that exited after ps listed it.","description":"bkit-test-awake.mjs keeps no such record for a --shell chain: the build of issue 1399 added one and took it out again. This applies when one is written again.","rootCause":"A terminal Ctrl-C signals the whole foreground group, which includes a ps in flight, and a slow ps result can arrive after the recorded command has exited.","remediation":"Spawn the record's ps detached, and add the root from the listing without requiring the command to still run when the result is applied.","status":"ACTIVE"}
+{"schema":3,"ts":1798607662960,"firstTs":1798607662960,"updates":1,"kind":"knowledge","key":"ctrl-c-check-for-the-terminal-group-comes-too-late-when-the-parent-dies","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push",".bkit/templates/scripts/ci/bkit-test-awake.mjs"],"summary":"A program cannot reliably tell a Ctrl-C at a terminal from a sent SIGINT by asking, after the signal, which group has the terminal.","rootCause":"When the program that the user started dies at once on the Ctrl-C, as git push or flock does, the user's shell takes the terminal back within a few milliseconds, before ps answers.","remediation":"Read who has the terminal before the signal arrives, or do not let the behaviour depend on it. Test with a parent that has the default SIGINT action, not only with sh or pnpm run.","status":"ACTIVE"}
+{"schema":3,"ts":1798607662961,"firstTs":1798585995217,"updates":3,"kind":"knowledge","key":"third-copy-fixture-of-a-shipped-script-trips-duplicate-signature-slop","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1399-cloud-code-push"],"summary":"A byte-copy fixture of a shipped script is a third copy of its functions, which fails the slop delta on the script, its installed copy and the fixture.","rootCause":"structure.duplicate-function-signatures reports signatures that three files share; the template and the installed copy are two, and the fixture is the third.","remediation":"Name the fixture with an extra .txt extension (.mjs.txt), so that the slop scan does not read it as code, and have the test copy it to its real name. No slop-scan.config.json entry is needed.","status":"ACTIVE"}
 {"schema":3,"ts":1798581017905,"firstTs":1798581017905,"updates":1,"kind":"knowledge","key":"vitest-child-deadline-sigkills-sync-stand-ins","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["vitest.child-deadline.ts",".bkit/core/engine/commands/workflow/test-identity.test.ts","1395"],"status":"ACTIVE","summary":"Under Vitest a synchronous child call is killed with SIGKILL, so a stand-in that traps TERM to exit 0 after maxBuffer never does","rootCause":"vitest.child-deadline.ts adds timeout and killSignal SIGKILL to any spawnSync, execSync or execFileSync call that sets no timeout; Node uses that killSignal when maxBuffer is passed, giving status null instead of 0.","remediation":"For an ENOBUFS-with-status-0 case, have the stand-in exit 0 at once and let a background child write the output after a short sleep. Plain node --test files are not wrapped."}
 {"schema":3,"ts":1798553665564,"firstTs":1798553665564,"updates":1,"kind":"knowledge","key":"permission-tests-fail-when-the-test-run-is-root","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":[".bkit/core/engine/commands/lib.test.ts",".bkit/core/engine/audits/hooks/guardrails-tiers.test.ts"],"summary":"Tests that lock a file with chmod fail in a root container unless the test run drops root's file-permission override","description":"On a Linux cloud machine whose session runs as uid 0, 20 unit tests and one bats case that expect a permission error fail whatever the change is.","rootCause":"Root holds CAP_DAC_OVERRIDE and CAP_DAC_READ_SEARCH, so file modes do not stop it.","remediation":"Prefix vitest and `bkit tests` commands with `setpriv --inh-caps=-dac_override,-dac_read_search --bounding-set=-dac_override,-dac_read_search`. Never prefix a git command, because the guard does not look behind it.","status":"ACTIVE"}
+{"schema":3,"ts":1798611628759,"firstTs":1798611628759,"updates":1,"kind":"knowledge","key":"folder-walking-guards-are-skipped-by-the-changed-file-gate","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-failure-remediate","subagent":"bkit-debug-failure-remediate","model":"claude-sonnet-5-6"},"references":["1383","scripts/gate/bkit-gate-changed.mjs",".bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts"],"summary":"The changed-file gate passes a new or edited test file that breaks a guard which walks all test files","description":"`vitest-timeout-budget.test.ts` reads every test file from disk, so it neither imports nor names the changed file and `bkit tests changed` does not select it. A bare test limit shows only at a full unit run.","rootCause":"`bkit-gate-changed.mjs` selects tests that import or name a changed path.","remediation":"After adding or editing a test file, also run `pnpm exec vitest run .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts`. Write a test's own limit as `localLimit(ms)` and run prettier, which splits the `it()` call over more lines.","status":"ACTIVE"}
+{"schema":3,"ts":1798624347767,"firstTs":1798624347767,"updates":1,"kind":"knowledge","key":"bkit-tests-ignores-lock-wait-env-use-lock-wait-s","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".bkit/core/engine/commands/workflow/tests.ts","scripts/ci/bkit-machine-lock.sh"],"status":"ACTIVE","summary":"`bkit tests run` and `bkit tests changed` ignore LOCAL_STACK_LOCK_WAIT_S from the shell, so only --lock-wait-s sets how long they wait for a test place","rootCause":"Both commands set LOCAL_STACK_LOCK_WAIT_S themselves, from --lock-wait-s or else from BKIT_LOCK_WAIT_S (1200 seconds in .claude/settings.json). With a long queue a run gives up after 20 minutes with exit 81 and goes to the back of the queue.","remediation":"Pass --lock-wait-s=7200 when several runs share the computer. For scripts that call bkit-machine-lock.sh directly, LOCAL_STACK_LOCK_WAIT_S in front of the command works."}
diff --git a/docs/observability.md b/docs/observability.md
index 567138269..b911f28d8 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -267,6 +267,8 @@ Run-completeness check (`checks/status-holes.ts`, `bkit completeness check`). Ad
 | 20 | API error / rate limit / auth, or missing/mismatched fresh-base evidence | refuse |
 | 80 | `gh` not on PATH | do it via the MCP fallback |
 
+With `--record` or `--file` and no `--capstone-only`, stdout also names what ship does next: `next` (`merge`, `step-3`, `step-9`, `regenerate`, `ask` or `failure`; `null` on exit 80), with `nextStep`, `limitNext`, `mergeRounds`, `mergeMax` and `mergeAsk`. `runs revalidate` prints the route on exit 21 and `prs merge --ship-retry --file` on every outcome. An unreadable `status.jsonl` leaves `next` out and logs `[bkit-runs] cannot count merge attempts in …` (`[bkit-prs]` from the merge).
+
 The refusal itself is signalled by the process exit code; every refusal ends with the `required head:` block. Canonical grep patterns:
 
 Ship's `runs revalidate --require-reconciled` returns 21 when newly observed feature code needs reconciliation. It emits `reconcileRequired: true` with no validated head and records one `ship-gate-refusal` row before any CI probe or dispatch. The bounded retry returns to Step 3, including inherited-dev checks and sweep/docs coverage. Bookkeeping-only descendants retain the covered head.
diff --git a/docs/roadmap.md b/docs/roadmap.md
index 4363c51f3..a1e98d512 100644
--- a/docs/roadmap.md
+++ b/docs/roadmap.md
@@ -23,10 +23,7 @@ Apply [#1080 — How to organise work in the tracker](https://github.com/cbarten
 
 ## bkit
 
-_(refreshed 2026-12-30T04:36:00Z)_
-_(refreshed 2026-12-30T02:19:07Z)_
-_(refreshed 2026-12-30T02:11:41Z)_
-_(refreshed 2026-12-29T23:36:46Z)_
+_(refreshed 2026-12-30T09:38:38Z)_
 
 ### Design
 
@@ -148,6 +145,7 @@ _(refreshed 2026-12-29T23:36:46Z)_
 | 1360-manager-approve-edits | Feature 1360-manager-approve-edits reached BUILT after build close. | 1798470965147 |
 | 1367-worktree-setup-fails | Feature 1367-worktree-setup-fails reached BUILT after build close. | 1798596701580 |
 | 1370-managed-run-history | Feature 1370-managed-run-history reached BUILT after build close. | 1798458260092 |
+| 1383-plans-prune | Feature 1383-plans-prune reached BUILT after build close. | 1798623518410 |
 | 1395-git-calls-without | Feature 1395-git-calls-without reached BUILT after build close. | 1798605360937 |
 | 650-workflows-prompt-alone | 650-workflows-prompt-alone | 1792720143991 |
 | 688-stats-run-tokens | Feature 688-stats-run-tokens reached BUILT after build close. | 1797721086060 |
diff --git a/docs/templates/bkit-audit-dependencies.md b/docs/templates/bkit-audit-dependencies.md
index f4a687869..30131d81a 100644
--- a/docs/templates/bkit-audit-dependencies.md
+++ b/docs/templates/bkit-audit-dependencies.md
@@ -486,7 +486,7 @@ Doctrine: `docs/deployments.md` § Dependency updaters, § Renovate — fencing
 
 ### Unseen
 
-- Off-manifest CLI surfaces, root copy + `.bkit/templates/` twin each: `.github/workflows/bkit-ci.yml` (Vale `VALE_VERSION`, actionlint script, `setup-uv` `version:`, apt `zsh`), `bkit-cloud.yml` (Vale, `@opencode/cli`, `codex-version` for `@openai/codex`), `bkit-trivy.yml` (`docker://` Trivy + digest), `bkit-renovate.yml` (`renovate-version`), `scripts/graphify/bkit-graphify.sh` (`GRAPHIFY_SPEC`), `.cursor/Dockerfile` (`FROM` digest, `ARG NODE_VERSION` / `GH_VERSION` / `VALE_VERSION` + `*_SHA256`, `ARG PNPM_VERSION` via Corepack, apt lines, commented supabase example). bats = devDependency. Cloud setup source `.bkit/shared/.claude/bkit-cloud.md` (Node, Vale, gh, jq + sha256), rendered to gitignored `.claude/bkit-cloud.md` (read the render for derived pins).
+- Off-manifest CLI surfaces, root copy + `.bkit/templates/` twin each: `.github/workflows/bkit-ci.yml` (Vale `VALE_VERSION`, actionlint script, `setup-uv` `version:`, apt `zsh`), `bkit-cloud.yml` (Vale, `@opencode/cli`, `codex-version` for `@openai/codex`), `bkit-trivy.yml` (`docker://` Trivy + digest), `bkit-renovate.yml` (`renovate-version`), `scripts/graphify/bkit-graphify.sh` (`GRAPHIFY_SPEC`; `.bkit/templates/context/bkit-graphify.md` and `.agents/context.md` hold the same pin, and `context-templates.test.ts` fails when they differ), `.cursor/Dockerfile` (`FROM` digest, `ARG NODE_VERSION` / `GH_VERSION` / `VALE_VERSION` + `*_SHA256`, `ARG PNPM_VERSION` via Corepack, apt lines, commented supabase example). bats = devDependency. Cloud setup source `.bkit/shared/.claude/bkit-cloud.md` (Node, Vale, gh, jq + sha256), rendered to gitignored `.claude/bkit-cloud.md` (read the render for derived pins).
 - apt lines: `git grep -nE 'apt-get install' HEAD -- .cursor .github .bkit/templates .bkit/shared`.
 - Latest releases: `gh api repos/<owner>/<repo>/releases/latest --jq '.tag_name + " " + .published_at'`; npm `npm view <pkg> version time --json`; PyPI `curl -s https://pypi.org/pypi/<pkg>/json`; Node `https://nodejs.org/dist/index.json`.
 - Vendor advisories: `gh api repos/<owner>/<repo>/security-advisories` for `pnpm/pnpm`, `vitejs/vite`, `vitest-dev/vitest`, `nodejs/node`, `cli/cli`, `moxystudio/node-cross-spawn` (the shipped runtime dependency). `nodejs/node` returns `[]`: Node publishes on nodejs.org, so mark it `Not Checked` or read nodejs.org/en/blog/vulnerability. Global lookup per id: `gh api advisories/<GHSA>` and `curl -s https://api.osv.dev/v1/vulns/<GHSA>` (404 = not carried). Known-hit check: any GHSA that resolves in both.
diff --git a/docs/testing.md b/docs/testing.md
index 030d4db95..5365b3f18 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -688,6 +688,8 @@ Interrupted-review fixtures in `commands/workflow/steps.test.ts` exercise missin
 
 Direct test commands and package scripts use `scripts/ci/bkit-test-awake.mjs` as described in `.bkit/templates.md` § Local test sleep prevention. Wrap every test entry point and the complete gate chain. CI calls those same scripts. A raw runner command outside these entry points needs the wrapper too.
 
+As `root` on Linux, bkit's own Vitest commands start without the `dac_override` and `dac_read_search` file-permission powers, through `scripts/ci/bkit-test-powers.mjs`, so tests that expect a permission refusal get one. Start Vitest through that script in any new command that runs it. `bats` and `node --test` start without it, so a test there needs a failure that `root` meets too.
+
 When a shell cancellation's initial process lookup is unavailable, the wrapper retries once after 50 ms if its own shell remains live. Persistent lookup failure retains the shell-only fallback and reports bounded lookup status, signal, error code and stderr details. The cancellation fixture keeps the last 4096 characters of wrapper stderr and reports the wrapper's exit state and worker markers in failed wait assertions and failed cleanup diagnostics, so JUnit failure records retain the evidence.
 
 Keep the existing test timeouts. Keep the Mac's lid open; the assertion does not guarantee protection against lid closure or an explicit sleep request. The display may sleep normally.
@@ -844,7 +846,7 @@ Each of the five phase workflows' Step 2 (Worktree Setup) emits the durable `run
 `bkit runs dispatch` is the shared CI-Dispatch Gate poll at all 4 call sites (build close-workflow; debug PR-mode close-workflow; debug LOCAL-mode create-pr; debug in place on `dev`, by pushed `--sha`, no PR). `commands/workflow/runs.test.ts` covers its verdicts (`dispatched` / `self-healed` / `no-ci` / `unresolved` and every sub-reason), the one-re-trigger cap, the blocked-sleep hand-off and the re-entry that resumes from the turn loop's `runs handoff` rows, the refusal without a run's `--invocation`, a failed re-trigger push resumed with the same commit, and the `--file` / `--step` verdict row plus the close-transport row; it also covers `bkit runs revalidate` (ship Step 9's presence-only duplicate-dispatch probe outside the gate — `--head --dispatch-if-absent`, not the PR rollup: the PR head is ship's `[skip ci]` bookkeeping commit) and `bkit runs context` (auto Step 1). `.bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts` asserts the workflow side — one dispatch block per site taking the re-read labels, the held PR, the run's invocation, the status file and step; nothing pushed after it; ship's Step 9 going through `runs revalidate` and its bounded gate-refusal re-entry. For debug Step 11 on `dev` it asserts `branches push --mode=dev` holding no `locks release`, exactly one `runs dispatch --sha` with no `--pr`, `runs wait --until=completed` then `runs gate --capstone-only` at the pushed `sha` (never a local `git rev-parse HEAD`), one `locks release` after the wait, the close recorded against the pushed sha, and a red run, a refused push or a replay conflict routed to the Failure Path:
 
 - **Probe:** one dispatch site; bounded `VALIDATED_HEAD` presence probe before it; `ship-revalidate-dispatch` row; head-anchored completion poll.
-- **Gate-refusal re-entry:** `REVALIDATE_REASON=gate-refusal` second trigger; lands at Step 9, after the sweep and bookkeeping commit; bounded by `ship.merge.maxAttempts` (`bkit counters route --point=ship.merge`, gate refusals plus failed merges).
+- **Gate-refusal re-entry:** `REVALIDATE_REASON=gate-refusal` second trigger; lands at Step 9, after the sweep and bookkeeping commit; bounded by `ship.merge.maxAttempts` (gate refusals plus failed merges), which the engine applies before it prints `next`.
 
 Validated-head carry-forward = Tier 1: `commands/workflow/runs.test.ts` (`--validated`, code 17), `commands/workflow/ledgers.test.ts` (`only-bookkeeping`, `--scope=pr`, `bkit.testing.ciSkipPaths`), `commands/ci/ci.test.ts` (`bookkeeping-push`); the hook's matching exception runs in `audits/templates/husky-pre-push.integration.test.ts` against the built CLI.
 
@@ -883,10 +885,10 @@ Replay a stored verdict: each `completeness` row carries `sourceSha` (the sha256
 <!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
-| `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub + `PATH` shim) | `bkit runs gate`: every exit code (0/2/10/11/12/13/14/15/16/17/19/20/80); `--fresh-base` ancestry before overrides and bookkeeping carry-forward; repository/PR/head/base-scoped MCP facts; `--validated` carry-forward; `--capstone-only` (red run with green capstone passes, capstone still running polls); full mode refuses a green run whose capstone concluded `cancelled` / `skipped` / `timed_out` / `neutral` / `action_required` / `stale` / `startup_failure` (12); override honoured-vs-ignored; config resolution; code 16 opt-in via `bkit.testing.ciRequired`; code 12's `failedSteps` (`{job}/{step}` outside the capstone, `{job}/` for a failed, timed-out or cancelled job with no failed step) and `regenerable` (true only when every failed step is on the floor or `bkit.testing.ciGenerated`, a step name matched in its own job only); `--event` filter. `gate --squash-of --wait`: a run still going at the squash commit is waited for, then judged and recorded; a wait that runs out exits 11 with no `ship-merge-ci` row; an unreadable squash commit exits 20 before any wait; `--wait` without `--squash-of` exits 2. Also `runs mirror`, `runs wait`, `runs dispatch`, `runs declared` |
+| `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub + `PATH` shim) | `bkit runs gate`: every exit code (0/2/10/11/12/13/14/15/16/17/19/20/80); `--fresh-base` ancestry before overrides and bookkeeping carry-forward; repository/PR/head/base-scoped MCP facts; `--validated` carry-forward; `--capstone-only` (red run with green capstone passes, capstone still running polls); full mode refuses a green run whose capstone concluded `cancelled` / `skipped` / `timed_out` / `neutral` / `action_required` / `stale` / `startup_failure` (12); override honoured-vs-ignored; config resolution; code 16 opt-in via `bkit.testing.ciRequired`; code 12's `failedSteps` (`{job}/{step}` outside the capstone, `{job}/` for a failed, timed-out or cancelled job with no failed step) and `regenerable` (true only when every failed step is on the floor or `bkit.testing.ciGenerated`, a step name matched in its own job only); `--event` filter; the printed `next`, `nextStep` and `limitNext` with `--file` / `--record`, per exit code and at a used-up `ship.merge` limit, and `runs revalidate` exit 21's route. `gate --squash-of --wait`: a run still going at the squash commit is waited for, then judged and recorded; a wait that runs out exits 11 with no `ship-merge-ci` row; an unreadable squash commit exits 20 before any wait; `--wait` without `--squash-of` exits 2. Also `runs mirror`, `runs wait`, `runs dispatch`, `runs declared` |
 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Unit (markdown-invariant) | No `git add -A`; staging only through `bkit ledgers`; every status write targets `{STATUS}`; the merge pinned to the gate's head (`runs gate --pr` before `prs merge --match-head`); canonical 12 step keys; Step 2 runs `status path` after the `cd` into the worktree; pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced; no fence checks out or pushes `dev` by hand, `branches sync-dev` brings it level; Failure Path = one `workflows fail` + one `workflows handover --flush`; issue-less runs and the main guard — a ship of `dev` / `main` prints the engine refusal, releases the lock and stops, the naming warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty, the Step 10 label re-read and Step 12 label calls skip when `ISSUE_ID` is empty, and the MCP merge asserts base `dev`; Step 2's exit-80 (MCP) arm reads check-run conclusions (`get_check_runs` or `actions_list`, never `get_status`), stops on a cancelled, action-required or stale check, sends a failed, timed-out, startup-failure or error check to `/bkit-debug`, and continues only when every check passed. Step 7 recommendations precede pruning and refresh the summary. |
 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` | Unit with real Git repositories | Local/remote feature reconciliation, inherited `dev` guards, unrelated staged/unstaged work preservation, and a pinned public merge target checked against the actual pending merge. |
-| `.bkit/core/engine/commands/workflow/prs.test.ts` | Unit (`gh` process stub) | Merged-on-entry coverage and `--ship-retry` classification: moved head revalidates, a new conflict reintegrates, and other merge refusals remain terminal. Scoped MCP facts follow the same routes. `prs checks` counts a cancelled, action-required or stale check as `cancelled`, apart from `failed`, and never green. |
+| `.bkit/core/engine/commands/workflow/prs.test.ts` | Unit (`gh` process stub) | Merged-on-entry coverage and `--ship-retry` classification: moved head revalidates, a new conflict reintegrates, and other merge refusals remain terminal. With `--file`, the printed `next` counts the pending attempt against `ship.merge`. Scoped MCP facts follow the same routes. `prs checks` counts a cancelled, action-required or stale check as `cancelled`, apart from `failed`, and never green. |
 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | Integration with real remote refs and worktrees | Landed-work proof for squash merges, independent index and working-tree content, modes, types and deletions; expected-tip deletion of the local ref, lease-guarded deletion of the remote ref at its proved tip (kept and reported when origin refuses), and preservation when evidence is missing or a ref moves. A plan-closed branch with a leftover push: `branches rebase` keeps `dev`'s copy of the feature's plan logs and `setup` then starts the build; a code conflict beside them still stops the start and the reason names the rule. |
 | `.bkit/core/engine/checks/status-holes.test.ts` | Unit | Expected steps and commands derived from each of the five workflow mds (no parallel table); step / evidence / unexercised / unexpected classification; no orphan rows in any workflow, build's pause and sub-rows named by the contract; a fix agent's gate label `{key}-fix` left out of the step universe when a step names `{key}`, and kept when none does; verdict metadata; advisory exit 0 on holey fixture; sweep summary line counting holey runs |
 
@@ -982,7 +984,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/conventions.test.ts` | Unit | `bkit <noun> <verb>` conventions over `commands/registry.ts`: kebab nouns / verbs / flags, camelCase output keys, own exit codes in 3-79, every exit code a source can return (its `EXIT_*` constants and exit-code maps) listed in some verb's `--help` table, every exported command present in `COMMANDS`, every source in `commands/{workflow,ci,setup}/` tested and writing only via `ctx.log` / `ctx.emit`, every `shared/*.ts` tested; checker negative controls (including a help check that fails). |
 | `commands/lib.test.ts` | Unit (boundary: real temp git repo + linked worktree) | Flag parsing and usage errors (a literal `{UPPER}` placeholder in any flag or positional value refused, exit 2), the `invocation-context/` folder is `0700` whether created or found, dispatch and classic-verb collision (`bkit status`), help rendering, exit-code mapping, UTC month, skip-CI tokens, repo root from a worktree, `status.jsonl` location per workflow kind, the active run a call is journaled under (`--fid` never matches another feature's run, and finds its own run from an earlier month); the tests-lock status file (`readLockStatus`, `classifyLockOutcome`): a give-up or refusal is read from the file and the exit code alone, a reworded script sentence changes nothing, and an absent, empty or other-lock file reads as a gate result. |
 | `commands/workflow/status.test.ts` | Unit | `bkit status path / route / meta / resume` (debug's resume prints Step 3's test round as `counters derive` and `status route` read it, exit 4 past Step 3 with none): location per workflow kind, active-run verdict / failures, the step's last `parentSha` and `source` per group, `repeatTests` from repeated failing tests on the fix step's test step (omitting removed strategy fields, legacy `strategy` rows readable), run-level mode over step mode, `--require` failures, `route --expect=field=value` (exit 4 when it differs or is missing), meta append + validation; the fold skips a row it does not model, a line that is not JSON exits 3; `route --workflow=build` publish: the `publish=true\|false` token over `publish.local`, `local` read on LOCAL, `false` coerced to `true` on any other runtime, an unknown token value falling through to config, and `publishSource` (`token` / `local` / `remote` / `coerced`); `route --step` prints no `cleanBase` field; The engine-only row types `decision-counts` and `decision-answer` are refused by `status row`; `status resume` `gateRerun` true (with `rerunFrom` the `From` header, `holistic` included) only for the active run's `OPEN` `Gate: FAIL` pause whose loop question is its only undecided question (the pause may be laid out in two files), false when another question is undecided, the pause is closed or no run is active; a verify, holistic, tests or fix-step pause written before `decisions counts` ran resumes exactly as a run with no file does (Step 8, 10 or 12, or Step 8 after `build-plan-gaps-remediate` and Step 7 after `build-plan-gaps-remediate-holistic`), with `counters derive --step=build-decision --position=next` still on the same decision number. `status resume` routes a red-holistic gate rerun and a recorded `continue` / `holistic` decision to Step 7 while a takeover task is unticked, restarts full verification when its commit is missing (`verificationRecovery`), and ignores a saved `Source changed: false`. |
-| `commands/workflow/counters.test.ts` | Unit | `bkit counters derive / run / route / max`: the three positions, `current` refusing 0, active-run scoping, group isolation (empty `--group` rejected), `--all-runs`, de-dupe, metacharacter step names, run numbering incl. resume + interleave (a resumed build after an interleaved debug run keeps its run and budget), fail-closed value / max (max 0: value 0 continues, value 1 routes to `exceeded`), `--point` (limit and `ask`, `max --point`), `route --of=<step>:<pos>` deriving the value (group scoped, `current` with no own row → exit 4), `route --of=<step>,<step>:count` summing several steps (off `:count`, repeated or empty entry → exit 2), `--of` plus `--rows` summed; holistic fix rounds counted within the run with no reset after a clean check (`build.holistic`, falling back to the current `package.json` setting when the run's frozen limits lack it); `--since-clean` refused on `route` and `grant` as an unknown flag (exit 2). |
+| `commands/workflow/counters.test.ts` | Unit | `bkit counters derive / run / route / max`: the three positions, `current` refusing 0, active-run scoping, group isolation (empty `--group` rejected), `--all-runs`, de-dupe, metacharacter step names, run numbering incl. resume + interleave (a resumed build after an interleaved debug run keeps its run and budget), fail-closed value / max (max 0: value 0 continues, value 1 routes to `exceeded`), `--point` (limit and `ask`, `max --point`), `route --of=<step>:<pos>` deriving the value (group scoped, `current` with no own row → exit 4), `route --of=<step>,<step>:count` summing several steps (off `:count`, repeated or empty entry → exit 2), `--of` plus `--rows` summed; holistic fix rounds counted within the run with no reset after a clean check (`build.holistic`, falling back to the current `package.json` setting when the run's frozen limits lack it); `--since-clean` refused on `route` and `grant` as an unknown flag (exit 2); `routeShipMergeAttempt` counts the `ship.merge` arrivals as `route` does (frozen limit, grants, pending attempts, headless `ask`). |
 | `commands/workflow/steps.test.ts` | Unit (boundary: real temp git repo + failing pre-commit hook) | `bkit steps done / verdict / gate`: `parentSha` captured before the commit, `--attempt=next`, `--attempt=0` written, `--commit=none`, extra fields, artifact / verdict / failures validation (`--strategy` rejected), a complexity `verdict` from the agent's own set, a PR URL in `artifacts`, `timeout_s` kept, commit failure exit (8: row rolled back and the index restored byte-for-byte — a pre-staged status.jsonl, a partly staged file, a caller-staged path a bracketed new path glob-matches, a status.jsonl the hook removed; 82: another writer's row appended during the commit stays), header parse + PENDING / missing / invalid exits, allowed values from the prompt's `Verdict:` line, gate pass + each failing check, gate failing a row missing its `attempt` / `scope` (a `build-holistic-gate` row without `scope` refused; fix and diagnose rows need no `strategy`), `ROW_FIELDS` held to every workflow `steps done` / `steps finish` call. `bkit steps finish`: header read, each declared count rule checked against the report body (a wrong count or missing verdict is refused and handed back to its writer), attempt derived and `<attempt>` filled, row + commit + comment; PENDING (5) / missing declared field (6) re-ask with nothing written; a row missing a gate field refused before writing; worst verdict + summed failures across agents, a `true \| false` field true when any agent sets it; `--count-field`; `<done>` + fallback; `--docs-only` (9). `bkit steps stub` (`--strip-header`, missing source 4). Gate `--placeholder` without a status file, `--fid` shape, `--attempt-of`, `--ref` reading the file as committed on a ref (3 when the ref lacks it). `steps finish` locks a recorded red test only while a `TEST FIRST` line in the run's plan (beside its status file, `runPlanPath`) still names it; a name the plan dropped locks nothing. `steps finish --step=build-decision --field=route=continue` refuses (exit 1, no row) a decision file `decisions skip` would refuse. A build code step's `steps finish` runs the repo's `bkit:generate` before the commit: declared (a stale-output hook lets the commit through), undeclared and empty (nothing runs, the hook still exits 8), not a code step, failing, killed, past its time limit or leaving `package.json` malformed or deleted (finish exits 1 with `generate: failed` and a friction row, and writes no step row or commit, whatever the verdict), a generated `bkit.workflows` key (exit 13 outside bkit's own repo; in it an added key rides the commit and the row, an edited or removed one and the step's own edit exit 13; a working key the agent's own `bkit:generate` run or a refused finish left rides when `bkit:generate` reproduces it from HEAD's values, else exit 13 with `package.json` as the step wrote it, also after a failed generate; outside it `package.json` is never rewritten), a failed generate's friction row is its own row, not folded into the step's exit-11 row, an unrelated hook refusal (still 8), `--commit=none` (nothing runs). `steps finish --step=build-decision` refuses `route=continue` when a code file was committed after the verify step's commit despite `Source changed: false`, while an uncommitted edit does not count. `--attempt-of=build-decision:next` takes the number `counters derive` gives: past every superseded pause and every number a `build-decision` row of the active run already used, so a third pause never reuses a settled pause's number. |
 | `commands/workflow/runtime.test.ts` | Unit (fake `gh` on `PATH`) | `bkit runtime detect / row / assert` — see § Runtime detection. |
 | `commands/workflow/repo.test.ts` | Unit (boundary: real temp git repo) | `bkit repo info`: owner / repo from `gh`, else the origin remote; neither → exit 3; detached HEAD → exit 4 unless `--allow-detached`; `behindDev` / `divergedAgo`, null (never a false 0) when `origin/dev` is unknown; `--fetch` failure logged, not fatal; `repoRoot` / `bkit` / `outboxRoot` name the main checkout from a worktree too; `sessionDir` is a new empty `sessions/<utc-time>-<random>/` folder per call, with name-stamped folders older than 7 days pruned; `bkitVersion` / `bkitLatest` / `bkitOutdated` / `bkitAdvisory` from a seeded cache: advisory printed when the pin is older, quiet when current or ahead, null (never an error) on a remembered registry failure or an unpinned repo; `buildPublishRemote` / `buildPublishLocal` printed, with the defaults when `package.json` omits them. |
@@ -1021,6 +1023,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/ledgers/compact.test.ts` | Unit | Keyed-ledger compaction: superseded rows dropped, winner kept in place (equal `ts` → later line); fold unchanged apart from `firstTs` / `updates`; winners stamped `firstTs` / `updates` right after `ts`, stale values corrected; idempotent; malformed, non-object, blank, keyless and other-kind lines kept byte-for-byte; CRLF and missing final newline kept; union-resurrected rows dropped again with the count kept; parallel same-key updates both counted; same-`ts` copies counted once; old-shape rows folded by identity; `compactLedgers` writes via temp file, dry run counts only, an already-compact or missing ledger untouched. |
 | `.bkit/core/engine/ledgers/clamp-log.test.ts` | Unit | Clamp record log path (checkout `tmp/`, attempt suffix, non-git fallback) and reading (never drained, malformed line reported, missing log empty). |
 | `commands/workflow/plans.test.ts` | Unit | `bkit plans parse / comment`: `WS-N` and `P-N` blocks with `Covers` and `Requires`, one implicit plan per workstream when no `## Suggested Plans`, none → exit 3, comment body lists each plan with its covered workstreams. |
+| `commands/workflow/plans.integration.test.ts` | Integration | `bkit plans prune` through the CLI on throwaway checkouts: one commit of its own deletions, `--dry-run`, untracked and changed files and symbolic links left alone, in-use features skipped, `--all` by issue state or finished ship run, exit 80 on an unreadable issue, a held index lock, a failed or signalled run that commits or restores the files, leftover deletions named, and `fids find`, `skills recommend` and `plans unreviewed` unchanged. A file that changes during the prune stays in the prune folder, and text written after the last check is still lost. A file that another process writes at the very moment of the commit can be in that commit with its new text and still be counted as pruned. |
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts`, `decision-order.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktrees.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); decision-step check (`isDecisionStep` true for whole numbers from 1 to `LAST_DECISION_STEP` only, false for a fraction, `NaN` and a value that is not a number); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
@@ -1032,7 +1035,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/templates/scripts/ci/bkit-check-capstone.test.mjs` | Standalone `node` (also `scripts/ci/`) | The capstone verdict, one environment per case: a lane that failed / skipped / was cancelled, a lane that ran under `run_level=none`, a lane that succeeded with 0 tests or a non-numeric count (`0`, `00`, `abc`, `-3`), a plan that is not JSON / not an object / has no `run_level`, a failed scope job, no `LANES`; exemptions (`EMPTY_COUNT=warn`, `run_level=none` with every lane skipped); exit code and `::error::` lines through the command line. |
 | `.bkit/core/engine/audits/templates/ci-scripts.test.ts` | Unit | Runs each copy-and-own `.test.mjs` (`bkit-check-capstone`, `bkit-check-dependency-audit`, `bkit-check-accepted-divergences`, `lanes/bkit-resolve-push-base`) as a child process; dependency-audit gate unit cases; both workflows' capstone steps call `bkit-check-capstone.mjs` with every lane in `needs` wired in, behind an ungated `actions/checkout`; the template step run in a temp dir reds with no script, passes with it, reds on a 0-test lane. |
 | `.bkit/core/engine/audits/templates/templates-content.test.ts` | Unit | Template `bkit-ci.yml` content guards (no private-repo auth, `[verbose ci]` knob, promotion-lag step, injection-safe PR title), parsed capstone `if: ${{ !cancelled() }}` and concurrency group / default-branch queueing; multi-host Serena snippets (`bkit-serena.{mcp.json,codex.toml,opencode.json,cursor.json}`, the Antigravity plugin config and `bkit-serena-mcp.sh` executed under restricted `PATH` from a repo subfolder against a stub `serena` binary, handing it the repo-root `bkit-serena.context.yml`; the context file's banned-tool list); `.codex` and `.agents/plugins` exclusions across `.serena/project.yml`, `.graphifyignore`, `.vale.ini` and `.github/renovate.json5`; five-host macOS GUI list in `bkit-launchd.env.example`. No whole-file snapshot. |
-| `.bkit/core/engine/audits/templates/context-templates.test.ts` | Unit | `.bkit/templates/context/*.md` fetch and provision block structure, credential-less self-skip, source-side output bounds, `# Customise:` footer and CI workflow scoping; `bkit-serena.md` provision block exiting 1 with `serena unavailable: uv not installed` when `serena` and `uv` are absent; `bkit-tavily.md` skip fallback naming Claude, Codex, Antigravity, Cursor and OpenCode web tools; live `.agents/context.md` consumer `serena` and `tavily` block parity. |
+| `.bkit/core/engine/audits/templates/context-templates.test.ts` | Unit | `.bkit/templates/context/*.md` fetch and provision block structure, credential-less self-skip, source-side output bounds, `# Customise:` footer and CI workflow scoping; `bkit-serena.md` provision block exiting 1 with `serena unavailable: uv not installed` when `serena` and `uv` are absent; `bkit-graphify.md` provision block run as root and non-root with the release absent, wrong and already matching, and its pin equal to `GRAPHIFY_SPEC` in `bkit-graphify.sh`; `bkit-tavily.md` skip fallback naming Claude, Codex, Antigravity, Cursor and OpenCode web tools; live `.agents/context.md` consumer `serena`, `graphify` and `tavily` block parity. |
 | `.bkit/core/engine/audits/templates/template-path-refs.test.ts` | Unit | No workflow, prompt or `.bkit/instructions.md` clause text names a template path. The forbidden names come from `.bkit/templates/` itself (its CI workflow files, `scripts/` folders) plus `.husky/`, `.vale*`, `lintstagedrc.example.json`, `prettierignore.example`, `slop-scan.config.json` and `.envrc`, so a new template is covered without editing the test. |
 | `.bkit/core/engine/audits/templates/template-shape.test.ts` | Unit | Every doc template opens with `<!-- bkit:start -->`, the managed marker, then its `<!-- Note: … -->`; the plan template holds no agent instruction (no `CRITICAL`, `**Agent:**`, `**Rules:**` or standing `NEVER` / `ALWAYS` / `MUST` / `ONLY` outside that note) and keeps its headings in order plus the lines `ledgers.ts` and `tests.ts` parse; no audit template keeps a rule `bkit-audit-generate` now carries, and each keeps `Step 1 — Previous Run` with its `Done when`; only `bkit-build-plan-tasks` says not to stop for permission at gates; no plan prompt defers a rule to the template; each audit template's Findings table carries Title and Key columns. |
 | `.bkit/core/engine/commands/workflow/audit-report.test.ts` | Unit | `parseAuditReport` reads IDs, severities, titles and keys from an audit report's Findings table; a row with an unknown key or an empty severity is refused, naming its ID; an `Evidence` cell with a backslash is read, a lone short `None` row means no finding, and a `Location` that is not `path:line` is refused, naming its ID. |
diff --git a/package.json b/package.json
index e61eed5d3..df989f1b3 100644
--- a/package.json
+++ b/package.json
@@ -55,7 +55,7 @@
   "license": "MIT",
   "scripts": {
     "bkit:gate:format": "node scripts/ci/bkit-test-awake.mjs pnpm lint-staged",
-    "bkit:gate:min": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta && vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/templates/template-no-userpath.test.ts\"",
+    "bkit:gate:min": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta && node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/templates/template-no-userpath.test.ts\"",
     "bkit:gate:static": "node scripts/ci/bkit-test-awake.mjs --shell \"pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta\"",
     "bkit:gate:static-unit": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'",
     "bkit:gate:static-unit-integration": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'",
@@ -64,7 +64,7 @@
     "bkit:deps:audit": "pnpm audit",
     "bkit:test:file": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs",
     "bkit:gate:changed": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs",
-    "bkit:generate": "pnpm cli:sync && pnpm exec prettier --write --ignore-unknown .bkit/core .bkit/shared .bkit/templates .bkit/instructions.md && pnpm build || exit $?; rc=0; pnpm instructions:sync || rc=1; pnpm bkit upgrade || rc=1; ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u || rc=1; if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh --worktree || rc=1; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi; exit $rc",
+    "bkit:generate": "pnpm cli:sync && pnpm exec prettier --write --ignore-unknown .bkit/core .bkit/shared .bkit/templates .bkit/instructions.md && pnpm build || exit $?; rc=0; pnpm instructions:sync || rc=1; pnpm bkit upgrade || rc=1; ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} node scripts/ci/bkit-test-powers.mjs vitest run .bkit/core/engine/render -u || rc=1; if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh --worktree || rc=1; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi; exit $rc",
     "bkit:lint:file": "oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern",
     "bkit": "node dist/cli.js",
     "typecheck": "tsc --noEmit && pnpm bkit:typecheck:tests",
@@ -79,11 +79,11 @@
     "bkit:slop:delta": "bkit ci slop",
     "bkit:text:ceiling": "node scripts/gate/bkit-text-ceiling.mjs",
     "bkit:lint:workflows": "bash -c 'if command -v actionlint >/dev/null 2>&1; then actionlint; else echo \"[bkit] actionlint missing — skipping workflow lint (install actionlint to enable)\"; fi'",
-    "test": "node scripts/ci/bkit-test-awake.mjs vitest run",
+    "test": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run",
     "harvest": "tsx scripts/harvest/bkit-harvest.mjs",
     "test:harvest": "node scripts/ci/bkit-test-awake.mjs tsx scripts/harvest/bkit-harvest.test.mjs",
-    "test:integration": "node scripts/ci/bkit-test-awake.mjs vitest run integration.test",
-    "test:coverage:unit": "node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'",
+    "test:integration": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run integration.test",
+    "test:coverage:unit": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-powers.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'",
     "bkit:test:bats": "node scripts/ci/bkit-test-awake.mjs --shell 'pnpm exec bats ${BKIT_TEST_REPORT_DIR:+--report-formatter junit --output \"$BKIT_TEST_REPORT_DIR\"} tests/shell/*.bats'",
     "build": "tsc && chmod +x dist/cli.js",
     "bkit:check:dist": "node scripts/gate/bkit-check-dist.mjs",
@@ -102,7 +102,7 @@
     "instructions:sync": "tsx .bkit/core/engine/tools/instructions.ts --write",
     "cli:sync": "tsx .bkit/core/engine/tools/cli-doc.ts --write",
     "prepare": "husky",
-    "bkit:test:awake": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs"
+    "bkit:test:awake": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-powers.test.mjs"
   },
   "devDependencies": {
     "@types/node": "24.19.5",
diff --git a/scripts/ci/bkit-test-awake.test.mjs b/scripts/ci/bkit-test-awake.test.mjs
index a6746a22c..7dbd5ae13 100644
--- a/scripts/ci/bkit-test-awake.test.mjs
+++ b/scripts/ci/bkit-test-awake.test.mjs
@@ -2256,6 +2256,136 @@ test(
   },
 );
 
+test(
+  "a Ctrl-C ends the wrapper when the program that started it dies at once and the shell takes the terminal back",
+  { skip: process.platform === "win32", timeout: 12000 },
+  async (t) => {
+    // `python3` gives a real pseudo-terminal on Linux and macOS alike.
+    if (rawSpawnSync("python3", ["-c", "import pty"]).status !== 0) {
+      t.skip(`no pseudo-terminal: python3 with pty is missing on ${process.platform}`);
+      return;
+    }
+    const realPs = rawSpawnSync("/bin/sh", ["-c", "command -v ps"], {
+      encoding: "utf8",
+    }).stdout.trim();
+    assert.ok(realPs, "the fixture needs a ps to slow down");
+    const base = resolve("tmp");
+    mkdirSync(base, { recursive: true });
+    const dir = mkdtempSync(join(base, "awake-tty-"));
+    const file = (name) => join(dir, name);
+    const pidOf = (name) =>
+      existsSync(file(`pid-${name}`)) ? Number(readFileSync(file(`pid-${name}`), "utf8")) : 0;
+    let terminal;
+    let closed;
+    t.after(async () => {
+      for (const name of ["wrapper", "shell", "job", "fg", "parent", "leader"]) {
+        const pid = pidOf(name);
+        if (!pid) continue;
+        try {
+          process.kill(pid, "SIGKILL");
+        } catch (error) {
+          if (error.code !== "ESRCH") throw error;
+        }
+      }
+      if (terminal) {
+        terminal.kill("SIGKILL");
+        await closed;
+      }
+      // A slowed `ps` that the wrapper had started ends by itself.
+      await delay(500);
+      rmSync(dir, { recursive: true, force: true });
+    });
+    // Plays an interactive shell: it puts the program it starts in the terminal's foreground
+    // group, takes the terminal back as soon as that program has died, and stays, so the terminal
+    // is not hung up. Ctrl-C is typed once a byte arrives on stdin.
+    writeFileSync(
+      file("terminal.py"),
+      `
+import os, pty, select, signal, subprocess, sys, time
+
+def receipt(name, pid):
+    with open("pid-" + name, "w") as out:
+        out.write(str(pid))
+
+def foreground():
+    os.setpgrp()
+    os.tcsetpgrp(0, os.getpgrp())
+    signal.signal(signal.SIGINT, signal.SIG_DFL)
+    signal.signal(signal.SIGTTOU, signal.SIG_DFL)
+
+# Like \`git push\` while its hook runs: it keeps the default INT action and waits for its child.
+PARENT = """
+import signal, subprocess, sys
+signal.signal(signal.SIGINT, signal.SIG_DFL)
+sys.exit(subprocess.Popen(sys.argv[1:]).wait())
+"""
+
+pid, terminal = pty.fork()
+if pid == 0:
+    signal.signal(signal.SIGINT, signal.SIG_IGN)
+    signal.signal(signal.SIGTTOU, signal.SIG_IGN)
+    parent = subprocess.Popen([sys.executable, "-c", PARENT] + sys.argv[1:], preexec_fn=foreground)
+    receipt("parent", parent.pid)
+    parent.wait()
+    os.tcsetpgrp(0, os.getpgrp())
+    time.sleep(30)
+    os._exit(0)
+receipt("leader", pid)
+watched = [0, terminal]
+while True:
+    ready = select.select(watched, [], [], 0.02)[0]
+    if 0 in ready:
+        if os.read(0, 1):
+            os.write(terminal, bytes([3]))
+        else:
+            watched.remove(0)
+    if terminal in ready:
+        try:
+            output = os.read(terminal, 4096)
+        except OSError:
+            output = b""
+        if not output:
+            watched.remove(terminal)
+    if os.waitpid(pid, os.WNOHANG)[0]:
+        sys.exit(0)
+`,
+    );
+    // A slow \`ps\`, so that the terminal is always back before the wrapper can ask who has it.
+    const bin = file("bin");
+    mkdirSync(bin);
+    writeFileSync(file("bin/ps"), `#!/bin/sh\nsleep 0.2\nexec ${quote(realPs)} "$@"\n`, {
+      mode: 0o755,
+    });
+    const chain = [
+      "echo $PPID > pid-wrapper; echo $$ > pid-shell",
+      "sleep 25 & echo $! > pid-job; sh -c 'echo $$ > pid-fg; exec sleep 60'",
+    ].join("\n");
+    terminal = spawn("python3", [file("terminal.py"), process.execPath, script, "--shell", chain], {
+      cwd: dir,
+      env: { ...process.env, PATH: `${bin}:${process.env.PATH}` },
+      stdio: ["pipe", "ignore", "pipe"],
+    });
+    let errors = "";
+    terminal.stderr.on("data", (chunk) => (errors = (errors + chunk).slice(-4096)));
+    closed = once(terminal, "close");
+    await until(() => pidOf("job") > 0 && pidOf("fg") > 0, "both sleeps");
+    const wrapperPid = pidOf("wrapper");
+    assert.equal(isRunning(wrapperPid), true, errors);
+    // Time for the wrapper to reach its wait before the Ctrl-C.
+    await delay(1500);
+
+    const pressed = Date.now();
+    terminal.stdin.write("c");
+    while (isRunning(wrapperPid) && Date.now() < pressed + 8000) await delay(20);
+
+    assert.equal(
+      isRunning(wrapperPid),
+      false,
+      `the wrapper still waits for \`sleep 25\` 8 seconds after the Ctrl-C\n${errors}`,
+    );
+  },
+);
+
 test("--hold-s and --grace-s need whole numbers", () => {
   for (const args of [
     ["--hold-s", "abc", "--", "true"],
@@ -2334,7 +2464,7 @@ test(
     child.kill("SIGTERM");
     const [code] = await closed;
     assert.equal(code, 143);
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
@@ -2354,7 +2484,7 @@ test(
     assert.equal(result.status, 0, result.stderr);
     const { pid, command, owner } = JSON.parse(result.stdout);
     assert.match(command, new RegExp("caffeinate -is -w " + owner));
-    assert.throws(() => process.kill(pid, 0), { code: "ESRCH" });
+    assert.equal(isRunning(pid), false);
   },
 );
 
diff --git a/scripts/ci/bkit-test-file.mjs b/scripts/ci/bkit-test-file.mjs
index b5711c94a..8a0736566 100644
--- a/scripts/ci/bkit-test-file.mjs
+++ b/scripts/ci/bkit-test-file.mjs
@@ -15,6 +15,7 @@ import path from "node:path";
 import { fileURLToPath } from "node:url";
 
 import { batsTestTimeoutSeconds, nodeTestLimitArgs } from "./bkit-test-limits.mjs";
+import { startCommand } from "./bkit-test-powers.mjs";
 
 const ROOT = path.resolve(import.meta.dirname, "..", "..");
 const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);
@@ -96,10 +97,11 @@ function runCli() {
     process.exit(2);
   }
   const spec = runnerCommand(kinds[0], files, { report: process.env.BKIT_TEST_REPORT || "" });
-  const res = spawnSync(spec.cmd, spec.args, { stdio: "inherit", env: spec.env });
+  const { cmd, args } = kinds[0] === "vitest" ? startCommand(spec.cmd, spec.args) : spec;
+  const res = spawnSync(cmd, args, { stdio: "inherit", env: spec.env });
   spec.finish?.();
   if (res.error) {
-    console.error(`bkit:test:file: ${spec.cmd} could not run — ${res.error.message}`);
+    console.error(`bkit:test:file: ${cmd} could not run — ${res.error.message}`);
     process.exit(127);
   }
   process.exit(res.status ?? 1);
diff --git a/scripts/ci/bkit-test-powers.mjs b/scripts/ci/bkit-test-powers.mjs
new file mode 100644
index 000000000..034dcf990
--- /dev/null
+++ b/scripts/ci/bkit-test-powers.mjs
@@ -0,0 +1,58 @@
+#!/usr/bin/env node
+// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
+/**
+ * bkit-test-powers.mjs — starts bkit's own tests without `root`'s two file-permission powers, so
+ * that a test which makes a file unreadable or a folder read-only sees the refusal it expects.
+ *   node scripts/ci/bkit-test-powers.mjs <command> [args...]
+ * On Linux, as `root`, with `setpriv` on PATH, the command starts under `setpriv`; everywhere else
+ * it starts unchanged. Exit: the command's exit code; 2 = no command named.
+ */
+
+import fs from "node:fs";
+import path from "node:path";
+import { fileURLToPath } from "node:url";
+
+const DROPPED = "-dac_override,-dac_read_search";
+
+/** Whether `file` is an executable file. */
+function executable(file) {
+  // `existsSync` is false for a folder that refuses the lookup, where `statSync` throws.
+  if (!fs.existsSync(file)) return false;
+  const stat = fs.statSync(file, { throwIfNoEntry: false });
+  return Boolean(stat?.isFile() && stat.mode & 0o111);
+}
+
+const onPath = (name) =>
+  (process.env.PATH ?? "")
+    .split(path.delimiter)
+    .map((dir) => path.resolve(dir || ".", name))
+    .find(executable);
+
+/** This process's system; `setpriv` is the path of the one on PATH, looked up only where used. */
+function thisSystem() {
+  const { platform } = process;
+  const uid = process.getuid?.();
+  const setpriv = platform === "linux" && uid === 0 ? onPath("setpriv") : undefined;
+  return { platform, uid, hasSetpriv: Boolean(setpriv), setpriv };
+}
+
+/** The `{ cmd, args }` that starts `cmd` with `args` on `system`. */
+export function startCommand(cmd, args, system = thisSystem()) {
+  if (system.platform !== "linux" || system.uid !== 0 || !system.hasSetpriv) return { cmd, args };
+  return {
+    // Spawning a bare name stops at a PATH folder that loops, so a found path is used as it is.
+    cmd: system.setpriv ?? "setpriv",
+    args: [`--inh-caps=${DROPPED}`, `--bounding-set=${DROPPED}`, cmd, ...args],
+  };
+}
+
+if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
+  const [command, ...commandArgs] = process.argv.slice(2);
+  if (!command) {
+    console.error("bkit-test-powers: name a command to run");
+    process.exit(2);
+  }
+  const { runAwake } = await import("./bkit-test-awake.mjs");
+  const { cmd, args } = startCommand(command, commandArgs);
+  process.exitCode = await runAwake(cmd, args);
+}
diff --git a/scripts/ci/bkit-test-powers.test.mjs b/scripts/ci/bkit-test-powers.test.mjs
new file mode 100644
index 000000000..2cace7e48
--- /dev/null
+++ b/scripts/ci/bkit-test-powers.test.mjs
@@ -0,0 +1,71 @@
+// bkit's own checkout only; never shipped (not in dist, .bkit/core, .bkit/shared or .bkit/templates).
+// Each test imports the script itself, so a missing script fails the named test.
+
+import assert from "node:assert/strict";
+import { spawnSync } from "node:child_process";
+import { chmodSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { test } from "node:test";
+import { fileURLToPath } from "node:url";
+
+const args = ["run", "a file.test.ts"];
+
+test("starts the tests without the file-permission powers when it runs as root on Linux", async () => {
+  const { startCommand } = await import("./bkit-test-powers.mjs");
+
+  assert.deepEqual(startCommand("vitest", args, { platform: "linux", uid: 0, hasSetpriv: true }), {
+    cmd: "setpriv",
+    args: [
+      "--inh-caps=-dac_override,-dac_read_search",
+      "--bounding-set=-dac_override,-dac_read_search",
+      "vitest",
+      ...args,
+    ],
+  });
+});
+
+test("leaves the command unchanged for any other user or system", async () => {
+  const { startCommand } = await import("./bkit-test-powers.mjs");
+
+  for (const system of [
+    { platform: "linux", uid: 1000, hasSetpriv: true },
+    { platform: "linux", uid: 0, hasSetpriv: false },
+    { platform: "darwin", uid: 0, hasSetpriv: true },
+    { platform: "win32", uid: undefined, hasSetpriv: false },
+  ]) {
+    assert.deepEqual(
+      startCommand("vitest", args, system),
+      { cmd: "vitest", args },
+      JSON.stringify(system),
+    );
+  }
+});
+
+test("starts the command when a PATH folder may not be entered", async () => {
+  await import("./bkit-test-powers.mjs");
+  const script = fileURLToPath(new URL("./bkit-test-powers.mjs", import.meta.url));
+  const dir = mkdtempSync(join(tmpdir(), "powers-path-"));
+  // Looking into `locked` throws for any user but `root`; a link to itself throws for `root` too.
+  const locked = join(dir, "locked");
+  const loop = join(dir, "loop");
+  mkdirSync(locked);
+  chmodSync(locked, 0o000);
+  symlinkSync(loop, loop);
+  try {
+    const result = spawnSync(
+      process.execPath,
+      [script, process.execPath, "-e", "process.stdout.write('started')"],
+      {
+        encoding: "utf8",
+        timeout: 8000,
+        env: { ...process.env, PATH: `${locked}:${loop}:${process.env.PATH}` },
+      },
+    );
+    assert.equal(result.status, 0, result.stderr);
+    assert.equal(result.stdout, "started");
+  } finally {
+    chmodSync(locked, 0o700);
+    rmSync(dir, { recursive: true, force: true });
+  }
+});
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 3eb6aec13..a2cdadb1d 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -30,6 +30,7 @@ import path from "node:path";
 import { fileURLToPath } from "node:url";
 
 import { kindOf, runnerCommand } from "../ci/bkit-test-file.mjs";
+import { startCommand } from "../ci/bkit-test-powers.mjs";
 
 const ROOT = path.resolve(import.meta.dirname, "..", "..");
 const bin = (name) => path.join(ROOT, "node_modules", ".bin", name);
@@ -330,7 +331,8 @@ export function namedCeilingTarget(plan, reportError = console.error) {
 
 function run(stage, cmd, args, env = process.env) {
   console.log(`\n[bkit:gate:changed] ${stage}: ${[path.basename(cmd), ...args].join(" ")}`);
-  const res = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env });
+  const start = cmd === bin("vitest") ? startCommand(cmd, args) : { cmd, args };
+  const res = spawnSync(start.cmd, start.args, { cwd: ROOT, stdio: "inherit", env });
   if (res.error) {
     console.error(`[bkit:gate:changed] ${stage}: ${cmd} could not run — ${res.error.message}`);
     return 1;
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index f7183294d..586a7f999 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -60,6 +60,7 @@ function mechanicalGateFixture(t, { graphify = true } = {}) {
     "scripts/gate/bkit-gate-changed.mjs",
     "scripts/ci/bkit-test-file.mjs",
     "scripts/ci/bkit-test-limits.mjs",
+    "scripts/ci/bkit-test-powers.mjs",
     "vitest.timeout-budget.ts",
     "scripts/prettier/bkit-insert-ignore.mjs",
   ]) {
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 118449b8d..186384a13 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "manager-approves-edits-carrying-out-owner-decision (by owner, https://github.com/cbartens/bkit/issues/1360#issuecomment-8106575762): the tests and verify prompts accept the same approvals as the other build prompts"
   },
   "workflows": {
-    "ceiling": 59147,
+    "ceiling": 58900,
     "reason": "1192: merge dev + raised fix-loop tier wording (Q224 A, Q229 A, Q232 A)"
   }
 }
diff --git a/tests/shell/bkit-graphify-refresh.bats b/tests/shell/bkit-graphify-refresh.bats
index e610c34ce..786e34d33 100644
--- a/tests/shell/bkit-graphify-refresh.bats
+++ b/tests/shell/bkit-graphify-refresh.bats
@@ -165,11 +165,10 @@ STANDIN
 @test "refresh --worktree cleans up its scratch index and prints its error when snapshotting fails" {
   local snap_tmp="$WORK/snap-tmp"
   mkdir -p "$snap_tmp"
-  echo unreadable > unreadable.txt
-  chmod 000 unreadable.txt
+  # Git refuses to add a repository without a commit, for root too.
+  git init -q nested
   local rc=0
   TMPDIR="$snap_tmp" bash "$GRAPHIFY" refresh --worktree >"$WORK/stdout.txt" 2>"$WORK/stderr.txt" || rc=$?
-  chmod 644 unreadable.txt
   [ "$rc" -ne 0 ]
   grep -q 'could not snapshot the working tree' "$WORK/stderr.txt"
   local remaining
