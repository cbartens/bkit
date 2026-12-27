diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 1b579e0dc..1f5dd52a6 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -286,7 +286,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
      - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -1281,7 +1281,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → continue.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 86a11f65c..28afb4fdd 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -66,7 +66,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -326,7 +326,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
    ```
-7. Run **Confirm Assumed Items** → Step 3.
+7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
@@ -340,57 +340,29 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
 
 ---
 
-## 🤖 Confirm Assumed Items
+## 🤖 List and Defer Assumed Items
 
-1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
    ```
-   Hold `items` as `ASSUMED_ITEMS`, `count` as `ASSUMED_COUNT` and `runtimeHeadless` as `RUNTIME_HEADLESS`.
-   Route — first match wins:
-   - **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-   - **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-   - **Else** → step 2.
-2. Ask the owner in this session. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. NEVER hand the questions to subagents. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
-   - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-     A) Confirm — the accept is recorded as yours, as a decision row
-     B) Reject — the item is written as a needs-decision deferral
-   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-   - End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-
-   Then record the wait → end turn → wait for answers:
-
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
-   ```
-
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
-   ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
-   - **If** the answer is `Confirm`:
-     ```bash
-     "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
-     ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-4. Write a `needs-decision` deferral for every item still not confirmed:
+   **If** `decisions pending` exits non-zero → **Failure Path**.
+   Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+   **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+3. Write a `needs-decision` deferral for every listed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
    **If** `decisions pending` exits non-zero → **Failure Path**.
-   **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+   Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
    Return to Step 2.
 
-### 🔒 Gate — Confirm Assumed Items
+### 🔒 Gate — List and Defer Assumed Items
 
 - [ ] Assumed items listed (`decisions pending`)
-- [ ] Asked in the session, never headless
-- [ ] Confirmations and rejections written (`decisions apply --by=owner`)
-- [ ] Each unconfirmed item deferred (`decisions pending --defer`)
+- [ ] Every item reported, nobody asked
+- [ ] Each item deferred (`decisions pending --defer`)
 
 ---
 
@@ -792,7 +764,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
    ```
-2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. Show:
+2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
    - The merge options:
      ```text
diff --git a/.agents/rules.md b/.agents/rules.md
index fee2d6c00..95f89f24f 100644
--- a/.agents/rules.md
+++ b/.agents/rules.md
@@ -164,7 +164,7 @@
 
 #### Agent Management
 
-- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed, never an acceptance. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 - **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, route Group 2 stops in `.bkit/workflows.md` § Managed-run ask-point authority to the manager under `Decide or ask`, and escalate Group 4 stops to the owner.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 3fe6f3f66..c557a7a26 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -287,7 +287,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
      - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -1282,7 +1282,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → continue.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index a39d01c2a..6932a6bcb 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -67,7 +67,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -328,7 +328,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
    ```
-7. Run **Confirm Assumed Items** → Step 3.
+7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
@@ -342,57 +342,29 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
 
 ---
 
-## 🤖 Confirm Assumed Items
+## 🤖 List and Defer Assumed Items
 
-1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
    ```
-   Hold `items` as `ASSUMED_ITEMS`, `count` as `ASSUMED_COUNT` and `runtimeHeadless` as `RUNTIME_HEADLESS`.
-   Route — first match wins:
-   - **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-   - **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-   - **Else** → step 2.
-2. Ask the owner in this session. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. NEVER hand the questions to subagents. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
-   - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-     A) Confirm — the accept is recorded as yours, as a decision row
-     B) Reject — the item is written as a needs-decision deferral
-   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-   - End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-
-   Then record the wait → end turn → wait for answers:
-
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
-   ```
-
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
-   ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
-   - **If** the answer is `Confirm`:
-     ```bash
-     "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
-     ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-4. Write a `needs-decision` deferral for every item still not confirmed:
+   **If** `decisions pending` exits non-zero → **Failure Path**.
+   Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+   **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+3. Write a `needs-decision` deferral for every listed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
    **If** `decisions pending` exits non-zero → **Failure Path**.
-   **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+   Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
    Return to Step 2.
 
-### 🔒 Gate — Confirm Assumed Items
+### 🔒 Gate — List and Defer Assumed Items
 
 - [ ] Assumed items listed (`decisions pending`)
-- [ ] Asked in the session, never headless
-- [ ] Confirmations and rejections written (`decisions apply --by=owner`)
-- [ ] Each unconfirmed item deferred (`decisions pending --defer`)
+- [ ] Every item reported, nobody asked
+- [ ] Each item deferred (`decisions pending --defer`)
 
 ---
 
@@ -794,7 +766,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
    ```
-2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. Show:
+2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
    - The merge options:
      ```text
diff --git a/.bkit/README.md b/.bkit/README.md
index 708e5d106..19dc80c71 100644
--- a/.bkit/README.md
+++ b/.bkit/README.md
@@ -38,7 +38,7 @@ Here is a typical cycle for `ISSUE-123` "Add feature X":
 
 Throughout the run, the workflow holds `.lock`, writes `status.jsonl` (the source of truth for resuming) and owns the tracker MCP calls. Subagents are leaves: they have no tracker access, and their `tools:` allowlist scopes their writes.
 
-Every point where a run can ask you has two settings under `bkit.workflows` in `package.json`: `ask` (stop and ask, or carry on with the recommendation) and a hard limit (`maxAttempts`, or `maxTurns` for the design grill). The defaults are `ask: true` for the design grill, `ask: false` at the other seven points, 2 attempts and 6 grill turns. A limit used up always ends in the Failure Path, and a question never resets a count. With `ask: false`, or in a headless GitHub Actions run, the run takes each recommendation and records any `Accept` as assumed. `/bkit-ship` then asks you to confirm the assumed items, and writes the ones you don't confirm as `needs-decision` deferrals. See `.bkit/workflows.md` § Ask points.
+Every point where a run can ask you has an `ask` setting under `bkit.workflows` in `package.json` (stop and ask, or carry on with the recommendation); every point except the plan review also has a hard limit (`maxAttempts`, or `maxTurns` for the design grill). The defaults are `ask: true` for the design grill, `ask: false` at the other seven points, 2 attempts and 6 grill turns. A limit used up always ends in the Failure Path, and a question never resets a count. With `ask: false`, or in a headless GitHub Actions run, the run takes each recommendation and records any `Accept` as assumed. `/bkit-ship` and local landing then report every assumed item without asking, and ship writes each one as a `needs-decision` deferral. See `.bkit/workflows.md` § Ask points.
 
 Plans are sized by `bkit.workflows.plan.tasks` in `package.json`. Each group holds up to `bkit.workflows.plan.tasks.maxPerGroup` tasks (default 5) and up to `bkit.workflows.plan.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25). Each task holds up to `bkit.workflows.plan.tasks.maxTestsPerTask` tests (default 10), across up to `bkit.workflows.plan.tasks.maxTestFilesPerTask` test files (default 3). Install and upgrade write the defaults when they are missing, and never touch a value already set. A value that is not a whole number of 1 or more falls back to its default, and `bkit check` says so. See `.bkit/workflows.md` § Test-first.
 
diff --git a/.bkit/authoring.md b/.bkit/authoring.md
index 416ddeeb5..57fed0528 100644
--- a/.bkit/authoring.md
+++ b/.bkit/authoring.md
@@ -641,7 +641,7 @@ This section applies to `.bkit/core/workflows/*.md`. § Prompts and Workflows ap
 - **Gate items:** End each step with `### 🔒 Gate {n} — {step name}` and `- [ ]` items that each remind, in general words, of one thing the step did, never restating a detail.
   - Why: The details are still in the orchestrator's context, and `bkit steps finish` and `bkit steps gate` already checked the mechanical ones. A restated detail makes the orchestrator check it a second time and goes stale when the step changes (`.bkit/workflows.md` § Gates).
   - A step with no number, such as **Loop Question**, ends with `### 🔒 Gate — {step name}`.
-  - Example (`bkit-ship.md` § Gate — Confirm Assumed Items): each item names what the step did, with the command that did it. Which items count as assumed, and how to ask, stay in the step.
+  - Example (`bkit-ship.md` § Gate — List and Defer Assumed Items): each item names what the step did, with the command that did it. Which items count as assumed, and how to report and defer them, stay in the step.
     ```markdown
     - [ ] Assumed items listed (`decisions pending`)
     - [ ] Asked in the session, never headless
diff --git a/.bkit/core/.agents/rules.md b/.bkit/core/.agents/rules.md
index 4e38f33ee..a5b34b556 100644
--- a/.bkit/core/.agents/rules.md
+++ b/.bkit/core/.agents/rules.md
@@ -164,7 +164,7 @@
 
 #### Agent Management
 
-- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+- **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed, never an acceptance. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 - **Auto-apply:** Do not request human confirmation between procedure steps, except at a workflow's named decision points. **If** a rule asks a person or says **STOP** → follow the route the step names. **If** the step names none → for a choice, take the option `Decision order` picks and say so in the step's output; for an action, do not take it, record it as a block in the step's output and continue. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, route Group 2 stops in `.bkit/workflows.md` § Managed-run ask-point authority to the manager under `Decide or ask`, and escalate Group 4 stops to the owner.
 - **Workflows / commands:** Invoke subagents and skills with the host's native delegation and skill tools (Claude `Agent` / `Skill`, Codex `spawn_agent`, Cursor `Task`, OpenCode `subagent` / `skill`, Antigravity `invoke_subagent` / `swarm` and plugin `SKILL.md`), never by a prose request the host may or may not act on. The orchestrator provides context; the subagent executes and writes directly.
 - **Subagent work:** Leave each subagent step to its subagent: never run its steps inline or write its artifact yourself.
diff --git a/.bkit/core/.bkit/README.md b/.bkit/core/.bkit/README.md
index 9492f3f6d..d15709714 100644
--- a/.bkit/core/.bkit/README.md
+++ b/.bkit/core/.bkit/README.md
@@ -38,7 +38,7 @@ Here is a typical cycle for `ISSUE-123` "Add feature X":
 
 Throughout the run, the workflow holds `.lock`, writes `status.jsonl` (the source of truth for resuming) and owns the tracker MCP calls. Subagents are leaves: they have no tracker access, and their `tools:` allowlist scopes their writes.
 
-Every point where a run can ask you has two settings under `bkit.workflows` in `package.json`: `ask` (stop and ask, or carry on with the recommendation) and a hard limit (`maxAttempts`, or `maxTurns` for the design grill). The defaults are `ask: true` for the design grill, `ask: false` at the other seven points, 2 attempts and 6 grill turns. A limit used up always ends in the Failure Path, and a question never resets a count. With `ask: false`, or in a headless GitHub Actions run, the run takes each recommendation and records any `Accept` as assumed. `/bkit-ship` then asks you to confirm the assumed items, and writes the ones you don't confirm as `needs-decision` deferrals. See `.bkit/workflows.md` § Ask points.
+Every point where a run can ask you has an `ask` setting under `bkit.workflows` in `package.json` (stop and ask, or carry on with the recommendation); every point except the plan review also has a hard limit (`maxAttempts`, or `maxTurns` for the design grill). The defaults are `ask: true` for the design grill, `ask: false` at the other seven points, 2 attempts and 6 grill turns. A limit used up always ends in the Failure Path, and a question never resets a count. With `ask: false`, or in a headless GitHub Actions run, the run takes each recommendation and records any `Accept` as assumed. `/bkit-ship` and local landing then report every assumed item without asking, and ship writes each one as a `needs-decision` deferral. See `.bkit/workflows.md` § Ask points.
 
 Plans are sized by `bkit.workflows.plan.tasks` in `package.json`. Each group holds up to `bkit.workflows.plan.tasks.maxPerGroup` tasks (default 5) and up to `bkit.workflows.plan.tasks.maxTestsPerGroup` `TEST FIRST` tests (default 25). Each task holds up to `bkit.workflows.plan.tasks.maxTestsPerTask` tests (default 10), across up to `bkit.workflows.plan.tasks.maxTestFilesPerTask` test files (default 3). Install and upgrade write the defaults when they are missing, and never touch a value already set. A value that is not a whole number of 1 or more falls back to its default, and `bkit check` says so. See `.bkit/workflows.md` § Test-first.
 
diff --git a/.bkit/core/.bkit/authoring.md b/.bkit/core/.bkit/authoring.md
index b272ea202..1f424561c 100644
--- a/.bkit/core/.bkit/authoring.md
+++ b/.bkit/core/.bkit/authoring.md
@@ -641,7 +641,7 @@ This section applies to `.bkit/core/workflows/*.md`. § Prompts and Workflows ap
 - **Gate items:** End each step with `### 🔒 Gate {n} — {step name}` and `- [ ]` items that each remind, in general words, of one thing the step did, never restating a detail.
   - Why: The details are still in the orchestrator's context, and `bkit steps finish` and `bkit steps gate` already checked the mechanical ones. A restated detail makes the orchestrator check it a second time and goes stale when the step changes (`.bkit/workflows.md` § Gates).
   - A step with no number, such as **Loop Question**, ends with `### 🔒 Gate — {step name}`.
-  - Example (`bkit-ship.md` § Gate — Confirm Assumed Items): each item names what the step did, with the command that did it. Which items count as assumed, and how to ask, stay in the step.
+  - Example (`bkit-ship.md` § Gate — List and Defer Assumed Items): each item names what the step did, with the command that did it. Which items count as assumed, and how to report and defer them, stay in the step.
     ```markdown
     - [ ] Assumed items listed (`decisions pending`)
     - [ ] Asked in the session, never headless
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index fb152fb97..c09560491 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -310,7 +310,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
@@ -1018,10 +1018,10 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
+- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
+- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` reports it and writes a `needs-decision` deferral without asking (§ `/bkit-ship`, List and Defer Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
@@ -1039,7 +1039,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett

<!-- prettier-ignore -->
 | Point | Default | Counts | Asks |
 | --- | --- | --- | --- |
 | `design.grill` | `{ "ask": true, "maxTurns": 6 }` | Interview turns, the draft acceptance turn included | Each turn's questions (§ `/bkit-design`, Grill) |
-| `build.plan` | `{ "ask": true, "maxAttempts": 1 }` | One plan-review pause per build | Unreviewed plan summary (`From: plan`, `Question: PLAN_REVIEW`) at Step 4 before code is written; headless records `Accept (assumed)` and continues |
+| `build.plan` | `{ "ask": true }` | One plan-review pause per build; ask only, no limit | Unreviewed plan summary (`From: plan`, `Question: PLAN_REVIEW`) at Step 4 before code is written; headless records `Accept (assumed)` and continues |
 | `build.verify` | `{ "ask": false, "maxAttempts": 2 }` | Verify rounds per group | Every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.holistic` | `{ "ask": false, "maxAttempts": 2 }` | Holistic fix rounds across the run, never reset after a clean check | Loop question before a further fix round once the limit is used up; every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.challenge` | `{ "ask": false, "maxAttempts": 2 }` | Challenge rounds | Every finding item |
@@ -1136,9 +1136,8 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `rule:owner-only-questions` | `.agents/rules.md` § Manager Rules | Ask the owner each listed owner-only question, and hold only the affected work | `4` | `owner` | Lists the questions that no manager answer can settle. |
 | `rule:owners-answers` | `.agents/rules.md` § Manager Rules | Record an answer as the owner's only when the owner gave it in a chat | `4` | `owner` | Only the owner's own words count as an owner answer. |
 | `rule:project-rules-confirm` | `.agents/rules.md` § Project Rules | Any repository-specific rule below the managed block that asks for human confirmation | `4` | `owner` | Project-local confirmation rules fail closed to owner-only authority. |
-| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Unreviewed plan summary pause (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`) | `4` | `owner` | Plan acceptance and scope review before build execution always require the owner. |
+| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Plan review pause, only when the saved `ask` is true and the run is not headless (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`); with `ask` false or headless the build continues with the plan recorded as unreviewed | `4` | `owner` | The manager relays an enabled question to the owner and only the owner answers it; a disabled or headless run asks nobody and keeps the plan unreviewed. |
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
-| `workflow:ship.confirm-assumed` | `.bkit/core/workflows/bkit-ship.md` § Confirm Assumed Items | Confirm assumed accepts before shipping (`owner-pause` `reason=assumed`) | `4` | `owner` | Confirming an assumed accept always belongs to the owner and defers to the owner's confirm list. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
 | `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits | `4` | `owner` | Unapproved sensitive-file changes during build always require explicit owner approval. |
@@ -1153,6 +1152,8 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
+Local landing follows ship's list-and-defer route: it lists every open assumed accept and defers it, without asking a question.
+
 ### `/bkit-debug` — 11 steps
 
 **Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
@@ -1244,7 +1245,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
 | 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| Confirm Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
+| List and Defer Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. The orchestrator reports each item and asks nothing (`ship.merge.ask` does not apply). Then `pending --defer` writes one `needs-decision` deferral per item, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
 | 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
@@ -1955,7 +1956,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **Compaction window, `package.json` `bkit.providers.autoCompactWindow`:** whole number from 100,000 to 1,000,000 tokens (default `400000`). Drives the `autoCompactWindow` frontmatter key on rendered Claude `bkit-*` subagent files and the `compaction-window` setup tip. Any other value falls back to `400000`, and `bkit check` reports advisory `bkit-auto-compact-window-invalid`.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
-- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship asks again for any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
+- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship reports and defers any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
 - **TEST EXCEPTION:** the only way out. A `**TEST EXCEPTION:**` field inside the task's block in the plan the build reads, tests named as in `TEST FIRST`, committed alone — by the human, or by the build orchestrator ONLY after explicit human approval in a Decision Pause. `tests green` blames the field's lines: honoured only when all are committed and their last commit does not touch the run's `status.jsonl`. Every workflow step commit writes it, so a line riding a step commit is refused. Subagents never commit; one breaking that rule with a commit of the plan alone would pass this check. The tests step writes no test the field names and the red skips them, so a re-run reaches the audit. Honoured → the named tests leave the `unproven` list for the report's cleared list. A named test whose file exists must still pass, so its `not-green` never clears. A named test whose file was never written clears its pass check too, and the cleared list names it as an unwritten test. Refused → report says why; the tests stay `unproven`. A task whose only test field is a `TEST EXCEPTION` (no `TEST FIRST`) gets the same blame check: honoured → its test-first check clears; refused → one `exception-refused` gap, `Fixable: false`, so verify fails and the build reaches the Decision Pause. A plain `TEST FIRST: n/a — {reason}` is not blamed. An issue's `TEST EXCEPTION` = a request: the repo can be public, so an issue author is not necessarily the owner; convert and plan-generate copy it word for word and never write their own, the copy rides their step commit and is refused, and the owner's Decision Pause Accept rewrites it with the owner's reason and date in a plan-alone commit.
 - **Already landed:** a planned test that passes before the group's code exists, with a `PASSES — TASK N: {file} {name}: {reason}` line in the tests step's log, is recorded `passed-accepted` with that reason; `tests green` lists it under `Already landed` and raises no gap, and execute logs its task `DONE — already landed` when `DONE WHEN` already holds. A pass with no such line is `vacuous` (or `updated`, for an existing test the tests step changed): for `vacuous` the tests step is re-asked once, then the test stays `unproven` until Step 15.
 - **Not enforced, never silent:** no `bkit:test:file` → `tests red` exits 3 and records the blobs with `enforced` false, `tests green` exits 0 with `Enforced: false` and the reason; verify notes it. No plan file, or a plan with no task markers → exit 1, `Enforced: false`, reason `this plan has no task markers; run /bkit-build again to convert it`: an old-format plan is never passed unaudited; `bkit check` lists such plans of unshipped FIDs as advisory `plan-task-markers-missing`.
diff --git a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
index c462c7e48..fd94fa977 100644
--- a/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
+++ b/.bkit/core/engine/audits/workflows/ask-point-authority.test.ts
@@ -40,7 +40,7 @@ const EXPECTED_HEADERS = [
 const VALID_GROUPS = new Set(["1", "2", "3", "4"]);
 
 /** Canonical Group 4 completeness invariants enforced on shipped authority tables. */
-const EXPECTED_GROUP4_COUNT = 29;
+const EXPECTED_GROUP4_COUNT = 28;
 const ASK_POINT_EXPECTED_GROUP: Readonly<Record<string, string>> = Object.fromEntries(
   ASK_POINTS.map((point) => [point, point === "build.plan" ? "4" : "2"]),
 );
@@ -60,7 +60,6 @@ const REQUIRED_GROUP4_POINTS = [
   "rule:project-rules-confirm",
   "ask:build.plan",
   "workflow:failure.escalate",
-  "workflow:ship.confirm-assumed",
   "workflow:build.test-exception",
   "workflow:build.hard-blocker-accept",
   "workflow:build.sensitive-file",
@@ -1216,7 +1215,7 @@ describe("managed-run ask-point authority", () => {
     // Required Group 4 workflow waits and stops.
     expect(byPoint.get("ask:build.plan")?.group).toBe("4");
     expect(byPoint.get("workflow:failure.escalate")?.group).toBe("4");
-    expect(byPoint.get("workflow:ship.confirm-assumed")?.group).toBe("4");
+    expect(byPoint.has("workflow:ship.confirm-assumed")).toBe(false);
     expect(byPoint.get("workflow:build.test-exception")?.group).toBe("4");
     expect(byPoint.get("workflow:build.hard-blocker-accept")?.group).toBe("4");
     expect(byPoint.get("workflow:post-summary.open-questions")?.group).toBe("4");
@@ -1323,6 +1322,44 @@ describe("managed-run ask-point authority", () => {
     }
   });
 
+  it("plan review is owner-only only when saved ask is enabled", () => {
+    const core = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
+    const rendered = parseAuthorityTable(readRepo(RENDERED_WORKFLOWS_DOC), RENDERED_WORKFLOWS_DOC);
+    for (const { rows } of [core, rendered]) {
+      const row = rows.find((r) => r.point === "ask:build.plan");
+      expect(row, "missing ask:build.plan row").toBeDefined();
+      expect(row!.group).toBe("4");
+      expect(stripBackticks(row!.attribution)).toBe("owner");
+      const prose = `${row!.trigger} ${row!.why}`;
+      // The owner hold applies only while the saved ask is on and the run is attended.
+      expect(prose).toMatch(/saved `?ask`?[^.|]*(true|enabled)|`?ask`? (is )?(true|enabled)/i);
+      expect(prose).toMatch(/headless/i);
+      expect(prose).toMatch(/disabled|false|off|unreviewed/i);
+      // The manager relays the question; only the owner answers it.
+      expect(prose).toMatch(/manager relays/i);
+      expect(prose).toMatch(/only the owner answers/i);
+      expect(prose).not.toMatch(/always require the owner/i);
+    }
+    expect(rendered.rows.find((r) => r.point === "ask:build.plan")?.cells).toEqual(
+      core.rows.find((r) => r.point === "ask:build.plan")?.cells,
+    );
+  });
+
+  it("ship and local landing report assumptions without another question", () => {
+    const core = readRepo(CORE_WORKFLOWS_DOC);
+    const { rows } = parseAuthorityTable(core, CORE_WORKFLOWS_DOC);
+    expect(rows.map((r) => r.point)).not.toContain("workflow:ship.confirm-assumed");
+    expect(rows.filter((r) => r.group === "4")).toHaveLength(EXPECTED_GROUP4_COUNT);
+    expect(core).not.toMatch(/Confirm assumed accepts before shipping/);
+    expect(core).not.toMatch(/`reason=assumed`/);
+    // Local landing follows ship's list-and-defer route, in one sentence.
+    expect(core).toMatch(/local landing[^\n.]*(lists?|reports?)[^\n.]*defer/i);
+    expect(core).toMatch(/local landing[^\n]*(without|never)[^\n]*(ask|question)/i);
+    const ship = readRepo(".bkit/core/workflows/bkit-ship.md");
+    expect(ship).not.toMatch(/reason=assumed/);
+    expect(ship).not.toMatch(/Confirm Assumed Items/);
+  });
+
   it("rendered .bkit/workflows.md mirror matches .bkit/core/.bkit/workflows.md authority table", () => {
     const coreParsed = parseAuthorityTable(readRepo(CORE_WORKFLOWS_DOC), CORE_WORKFLOWS_DOC);
     const renderedParsed = parseAuthorityTable(
diff --git a/.bkit/core/engine/audits/workflows/question-option-format.test.ts b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
index 6d37eafd9..79c20e06d 100644
--- a/.bkit/core/engine/audits/workflows/question-option-format.test.ts
+++ b/.bkit/core/engine/audits/workflows/question-option-format.test.ts
@@ -813,21 +813,22 @@ describe("question option format: the debug questions in the shared shape", () =
 });
 
 describe("question option format: the ship questions in the shared shape", () => {
-  const assumed = () => section(workflow("bkit-ship"), /Confirm Assumed Items/);
+  const assumed = () => section(workflow("bkit-ship"), /Assumed Items/);
   const merge = () => section(workflow("bkit-ship"), /Merge Question/);
 
-  it("bkit-ship: the assumed-item question gives each option its effect", () => {
+  it("ship reports and defers assumed items without confirm reject or reply instructions", () => {
     const text = assumed();
-    expect(text).toMatch(/A\) Confirm — \S/);
-    expect(text).toMatch(/B\) Reject — \S/);
-  });
-
-  it("bkit-ship: only the owner can accept an assumed item", () => {
-    expect(assumed()).toMatch(/^\s+- \*\*Owner only:\*\* /m);
-  });
-
-  it("bkit-ship: the owner confirms assumed items in their own section", () => {
-    expect(workflow("bkit-ship").split("\n")).toContain("## 🤖 Confirm Assumed Items");
+    expect(text, "bkit-ship.md has no assumed-items section").not.toBe("");
+    expect(text).toContain("decisions pending");
+    expect(text).toMatch(/decisions pending [^\n]*--defer/);
+    expect(text).toMatch(/non-zero[\s\S]*Failure Path/);
+    expect(text).not.toMatch(/A\) Confirm/);
+    expect(text).not.toMatch(/B\) Reject/);
+    expect(text).not.toMatch(/Reply with a letter/);
+    expect(text).not.toMatch(/\*\*Owner only:\*\*/);
+    expect(text).not.toMatch(/owner-pause|owner-answer|end turn|wait for answers/);
+    expect(text).not.toMatch(/decisions apply --by=owner|--confirm|--reject/);
+    expect(text).not.toMatch(/Confirm it\?|Ask the owner/);
   });
 
   it("bkit-ship: the merge question gives each option its effect", () => {
@@ -1010,10 +1011,6 @@ describe("question option format: tool-first presentation, fallback and overflow
       { label: "bkit-plan Step 1 ambiguous issue", text: section(workflow("bkit-plan"), /Step 1/) },
       { label: "bkit-plan Step 8 one-by-one", text: section(workflow("bkit-plan"), /Step 8/) },
       { label: "bkit-ship Step 1 ambiguous issue", text: section(workflow("bkit-ship"), /Step 1/) },
-      {
-        label: "bkit-ship Confirm Assumed Items",
-        text: numberedStep(section(workflow("bkit-ship"), /Confirm Assumed Items/), 2),
-      },
       {
         label: "bkit-ship Merge Question",
         text: numberedStep(section(workflow("bkit-ship"), /Merge Question/), 2),
@@ -1066,10 +1063,6 @@ describe("question option format: tool-first presentation, fallback and overflow
         numberedStep(section(workflow("bkit-build"), /Decision Pause/), 4),
       ],
       ["bkit-design Step 3 Grill", section(workflow("bkit-design"), /Step 3 — Grill/)],
-      [
-        "bkit-ship Confirm Assumed Items",
-        numberedStep(section(workflow("bkit-ship"), /Confirm Assumed Items/), 2),
-      ],
     ] as const) {
       expect(text, `${label}: drops round splitting`).toMatch(ROUND_SPLIT);
       expect(text, `${label}: drops oversized intact plain-text rule`).toMatch(OVERSIZED_INTACT);
diff --git a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
index ef3c39743..d0b99f6c3 100644
--- a/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts
@@ -654,6 +654,116 @@ process.exit(1);
     expect(md).not.toContain("## Ship Completed with Assumed Items");
   });
 
+  const PLAN_REVIEW_MD = [
+    "Question: PLAN_REVIEW",
+    "From: plan",
+    "",
+    "**Q1 — Plan review:** Accept the plan and build from it?",
+    "A) Accept — build from this plan",
+    "B) Stop — pause so you can edit the plan first",
+    "Recommended: A) Accept — step 5: the plan is ready to build",
+    "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+    "",
+  ].join("\n");
+
+  /** The ship step that lists and defers assumed items: its text and every bash line in order. */
+  function assumedItemsStep(): { text: string; lines: string[] } {
+    const content = fs.readFileSync(wfFile("bkit-ship.md"), "utf-8");
+    const start = content.search(/^## .*Assumed Items/m);
+    expect(start, "bkit-ship.md has no assumed-items step").toBeGreaterThan(-1);
+    const end = content.indexOf("\n---", start);
+    const text = content.slice(start, end === -1 ? undefined : end);
+    const lines = [...text.matchAll(/```bash\n([\s\S]*?)```/g)].flatMap((m) =>
+      m[1]!
+        .split("\n")
+        .map((l) => l.trim())
+        .filter((l) => l !== "" && !l.startsWith("#") && !l.includes(" runtime assert ")),
+    );
+    return { text, lines };
+  }
+
+  /** Build pauses with one assumed accept, then a ship run in a session (a person can be asked). */
+  function buildThenSessionShip(decisionMd: string, point: string) {
+    startRun("build");
+    write(`${LOG_REL}/build-decision-1-1.md`, decisionMd);
+    runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'), {
+      PAUSE_POINT: point,
+    });
+    // Rows carry second-precision times and ship rolls up only rows older than its own start.
+    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1100);
+    env = { ...env, BKIT_RUNTIME: "LOCAL" };
+    startRun("ship");
+  }
+
+  const jsonlRows = (file: string): Record<string, unknown>[] => {
+    if (!fs.existsSync(file)) return [];
+    return fs
+      .readFileSync(file, "utf-8")
+      .split("\n")
+      .filter(Boolean)
+      .map((l) => JSON.parse(l) as Record<string, unknown>);
+  };
+  const statusRowsOf = () => jsonlRows(path.join(repo, STATUS_REL));
+  const deferralRowsOf = () => jsonlRows(path.join(repo, "docs", "deferrals.jsonl"));
+  const needsDecision = () => deferralRowsOf().filter((r) => r.reason === "needs-decision");
+  const assumedPauses = () =>
+    statusRowsOf().filter((r) => r.type === "owner-pause" && r.reason === "assumed");
+
+  it("session ship lists and defers an unreviewed plan without owner pause", () => {
+    buildThenSessionShip(PLAN_REVIEW_MD, "build.plan");
+    const step = assumedItemsStep();
+    expect(step.text).not.toMatch(/owner-pause|owner-answer|decisions apply --by=owner/);
+    for (const line of step.lines) runLine(line);
+
+    expect(assumedPauses()).toEqual([]);
+    expect(statusRowsOf().filter((r) => r.type === "owner-answer")).toEqual([]);
+    const deferred = needsDecision();
+    expect(deferred).toHaveLength(1);
+    expect(JSON.stringify(deferred[0]!.references)).toContain("build-decision-1-1.md");
+    expect(String(deferred[0]!.summary)).toContain("Plan review");
+    // The plan is still listed by the shipped listing command afterwards.
+    const listing = lineStarting(wfFile("bkit-ship.md"), '"{BKIT}" decisions pending --fid=');
+    expect(listing).not.toContain("--defer");
+  });
+
+  it("non-plan assumed items defer without owner acceptance and replay with stable keys", () => {
+    buildThenSessionShip(DECISION_MD, "build.challenge");
+    const step = assumedItemsStep();
+    expect(step.text).not.toMatch(/owner-pause|decisions apply --by=owner|--confirm|--reject/);
+    for (const line of step.lines) runLine(line);
+    const first = needsDecision();
+    expect(first).toHaveLength(1);
+    expect(String(first[0]!.key)).toMatch(/^412-export-csv-assumed-/);
+    expect(JSON.stringify(first[0])).not.toMatch(/TEST EXCEPTION/i);
+
+    // Listing again reuses the key and writes no second row.
+    for (const line of step.lines) runLine(line);
+    expect(needsDecision().map((r) => r.key)).toEqual(first.map((r) => r.key));
+    expect(assumedPauses()).toEqual([]);
+    expect(statusRowsOf().filter((r) => r.by === "owner")).toEqual([]);
+  });
+
+  it("empty pending items skip writes and deferral errors retain the failure route", () => {
+    env = { ...env, BKIT_RUNTIME: "LOCAL" };
+    startRun("ship");
+    const step = assumedItemsStep();
+    for (const line of step.lines) runLine(line);
+    expect(deferralRowsOf()).toEqual([]);
+    expect(assumedPauses()).toEqual([]);
+
+    // A deferral the ledger cannot take stops the step instead of reading as success.
+    expect(step.text).toMatch(/non-zero[\s\S]*Failure Path/);
+    fs.mkdirSync(path.join(repo, "docs", "deferrals.jsonl"), { recursive: true });
+    write(`${LOG_REL}/build-decision-1-1.md`, DECISION_MD);
+    runLine(`"{BKIT}" decisions counts --decision=${LOG_REL}/build-decision-1-1.md`);
+    runLine(lineStarting(wfFile("bkit-build.md"), '"{BKIT}" decisions apply --by=headless'));
+    const defer = step.lines.find((l) => l.endsWith("--defer"));
+    expect(defer, "no --defer line in the assumed-items step").toBeDefined();
+    const failed = sh(fillLine(defer!));
+    expect(failed.status, `${failed.stdout}\n${failed.stderr}`).not.toBe(0);
+  });
+
   it("CLI decision provenance survives persistence and resume", () => {
     const rel = (name: string) => `${LOG_REL}/${name}`;
     const statusRows = () =>
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 46d81d934..437a292fa 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -4663,13 +4663,26 @@ describe("Plan review workflow wiring", () => {
     expect(WORKFLOW_STEPS.build.some((s) => s.step === "build-plan-current")).toBe(true);
   });
 
-  it("bkit-ship Confirm Assumed Items covers unreviewed plans alongside other assumed items", () => {
-    const confirm = section(workflow("ship"), /Confirm Assumed Items/);
-    expect(confirm).toContain("decisions pending");
-    expect(confirm).toContain("decisions apply --by=owner");
-    expect(confirm).toMatch(/decisions pending[^\n]*--defer/);
-    expect(confirm).toMatch(/merges either way/i);
-    expect(confirm).toMatch(/unreviewed plans?|plan reviews?/i);
+  it("ship lists and defers assumed items before unchanged merge safeguards", () => {
+    const ship = workflow("ship");
+    const step = section(ship, /Assumed Items/);
+    expect(step, "bkit-ship.md has no assumed-items step").not.toBe("");
+    expect(step).toContain("decisions pending");
+    expect(step).toMatch(/decisions pending[^\n]*--defer/);
+    expect(step).toMatch(/unreviewed plans?|plan reviews?/i);
+    // Checked defer: a non-zero exit stops at the Failure Path.
+    expect(step).toMatch(/`decisions pending` exits non-zero[^\n]*\*\*Failure Path\*\*/);
+    // No owner apply and no merges-either-way wording.
+    expect(step).not.toContain("decisions apply --by=owner");
+    expect(step).not.toMatch(/merges either way/i);
+    expect(step).not.toMatch(/owner-pause|owner-answer/);
+    expect(ship).not.toContain("reason=assumed");
+    // The merge safeguards stay: CI check, base check and the merge question are still there.
+    expect(ship).toMatch(/Merge Question/);
+    expect(ship).toMatch(/Base Check/);
+    expect(ship).toContain("MERGE_ATTEMPT");
+    // The listing sits before the merge steps.
+    expect(ship.indexOf(step)).toBeLessThan(ship.search(/^## .*Merge Question/m));
   });
 });
 
diff --git a/.bkit/core/engine/checks/before/repo.ts b/.bkit/core/engine/checks/before/repo.ts
index b7be9b36d..a0f8a9371 100644
--- a/.bkit/core/engine/checks/before/repo.ts
+++ b/.bkit/core/engine/checks/before/repo.ts
@@ -19,6 +19,7 @@ import {
   invalidBuildPublish,
   invalidEscalateSettings,
   invalidTaskCaps,
+  isPlanAskPoint,
   limitKey,
   readBkitConfig,
   type TaskCaps,
@@ -251,7 +252,10 @@ export function detectInvalidAskSettings(cwd: string): PreflightFinding | null {
   const defaults = bad.map((k) => {
     const point = ASK_POINTS.find((p) => k === p || k.startsWith(`${p}.`))!;
     const d = CONFIG_DEFAULTS.asks[point];
-    return `\`bkit.workflows.${point}\` (default \`{ "ask": ${d.ask}, "${limitKey(point)}": ${d.max} }\`)`;
+    const fields = isPlanAskPoint(point)
+      ? `"ask": ${d.ask}`
+      : `"ask": ${d.ask}, "${limitKey(point)}": ${CONFIG_DEFAULTS.asks[point].max}`;
+    return `\`bkit.workflows.${point}\` (default \`{ ${fields} }\`)`;
   });
   return {
     id: "bkit-ask-settings-invalid",
diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 0292e3deb..dce3e7b9f 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -452,7 +452,6 @@ describe("bkit counters route --point", () => {
 
   const DEFAULT_MAX: Record<string, number> = {
     "design.grill": 6,
-    "build.plan": 1,
     "build.verify": 2,
     "build.holistic": 2,
     "build.challenge": 2,
@@ -465,8 +464,12 @@ describe("bkit counters route --point", () => {
 
   it("route and max return ask false by default for non-grill points and true for design.grill", async () => {
     const cwd = pkgDir({});
-    expect(Object.keys(DEFAULT_MAX)).toEqual([...ASK_POINTS]);
-    for (const point of ASK_POINTS) {
+    expect(Object.keys(DEFAULT_MAX)).toEqual(ASK_POINTS.filter((p) => p !== "build.plan"));
+    expect((await run(["counters", "max", "--point=build.plan"], cwd)).json).toEqual({
+      ask: true,
+      limitsFrom: "package.json",
+    });
+    for (const point of Object.keys(DEFAULT_MAX)) {
       const max = DEFAULT_MAX[point]!;
       const ask = DEFAULT_ASK.has(point);
       expect((await route(String(max), point, cwd)).json).toEqual({
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 4571349b1..8eb0d589f 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -27,11 +27,15 @@ import {
 } from "../../ledgers/status.js";
 import {
   ASK_POINTS,
+  isPlanAskPoint,
   ESCALATE_WORKFLOWS,
   readBkitConfig,
   readEscalateSetting,
   type AskPoint,
   type AskSetting,
+  type LoopAskPoint,
+  type PlanAskPoint,
+  type PlanAskSetting,
   type EscalatePoint,
   type EscalateSetting,
   type EscalateWorkflow,
@@ -111,10 +115,23 @@ export function nextDecisionNumber(statusPath: string, tree: string, count: numb
 }
 
 /** `bkit.workflows.<point>` for the checkout `cwd` sits in. */
-export function askSetting(cwd: string, point: AskPoint): AskSetting {
+export function askSetting(cwd: string, point: PlanAskPoint): PlanAskSetting;
+export function askSetting(cwd: string, point: LoopAskPoint): AskSetting;
+export function askSetting(cwd: string, point: AskPoint): PlanAskSetting | AskSetting;
+export function askSetting(cwd: string, point: AskPoint): PlanAskSetting | AskSetting {
   return readBkitConfig(checkoutRoot(cwd)).asks[point];
 }
 
+/** A point that counts a loop; the ask-only plan point has no numeric limit, so it is a usage error. */
+function loopPoint(point: AskPoint): LoopAskPoint {
+  if (isPlanAskPoint(point))
+    throw new CommandError(
+      EXIT.USAGE,
+      `${point} only asks and has no numeric limit; read it with counters max`,
+    );
+  return point;
+}
+
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
 
@@ -138,12 +155,12 @@ function escalateWorkflow(name: string): EscalateWorkflow {
   return name as EscalateWorkflow;
 }
 
-function grantPoint(name: string): AskPoint | EscalatePoint {
+function grantPoint(name: string): LoopAskPoint | EscalatePoint {
   if (isEscalatePoint(name)) return name;
-  if ((ASK_POINTS as readonly string[]).includes(name)) return name as AskPoint;
+  if ((ASK_POINTS as readonly string[]).includes(name)) return loopPoint(name as AskPoint);
   throw new CommandError(
     EXIT.USAGE,
-    `unknown point ${name}; known: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(", ")}`,
+    `unknown point ${name}; known: ${[...ASK_POINTS.filter((p) => !isPlanAskPoint(p)), ...ESCALATE_POINTS].join(", ")}`,
   );
 }
 
@@ -623,6 +640,7 @@ export function savedPointLimit(
   group?: number,
   allRuns = false,
 ): number | undefined {
+  if (isPlanAskPoint(point)) return undefined;
   const setting = frozenAskSetting(file, workflow, point);
   return setting === undefined
     ? undefined
@@ -880,7 +898,7 @@ function pointLimit(
   const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
   return limitOf({
     cwd: ctx.cwd,
-    point: askPoint(String(ctx.flags.point)),
+    point: loopPoint(askPoint(String(ctx.flags.point))),
     run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
     group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
     allRuns: ctx.flags.allRuns === true,
@@ -889,7 +907,7 @@ function pointLimit(
 
 function limitOf(o: {
   cwd: string;
-  point: AskPoint;
+  point: LoopAskPoint;
   run: { file: string; workflow: string } | undefined;
   group: number | undefined;
   allRuns: boolean;
@@ -909,6 +927,19 @@ function limitOf(o: {
   };
 }
 
+/** The ask-only plan point's ask and where it came from: the run's frozen setting, else package.json. */
+function planAskOf(ctx: RunContext): { ask: boolean; limitsFrom: "run" | "package.json" } {
+  const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
+  const frozen = inRun
+    ? frozenAskSetting(statusFile(ctx), String(ctx.flags.workflow), "build.plan")
+    : undefined;
+  const setting = frozen ?? askSetting(ctx.cwd, "build.plan");
+  return {
+    ask: setting.ask && !headlessRun(ctx.cwd),
+    limitsFrom: frozen ? "run" : "package.json",
+  };
+}
+
 /**
  * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
  * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
@@ -918,7 +949,7 @@ export function grantLoopAllowance(o: {
   cwd: string;
   file: string;
   workflow: string;
-  point: AskPoint | EscalatePoint;
+  point: LoopAskPoint | EscalatePoint;
   value: number;
   group?: number;
   allRuns?: boolean;
@@ -1105,7 +1136,7 @@ export const countersCommand: CommandSpec = {
         {
           name: "point",
           type: "string",
-          help: `ask point whose limit is the max: ${ASK_POINTS.join(" | ")}; with --file and --workflow, as the active run's workflow-started row froze it, else live from package.json`,
+          help: `ask point whose limit is the max: ${ASK_POINTS.filter((p) => !isPlanAskPoint(p)).join(" | ")}; with --file and --workflow, as the active run's workflow-started row froze it, else live from package.json`,
         },
         { name: "continue", type: "string", help: "step to go to when value <= max" },
         { name: "exceeded", type: "string", help: "step to go to when value > max" },
@@ -1158,7 +1189,7 @@ export const countersCommand: CommandSpec = {
           name: "point",
           type: "string",
           required: true,
-          help: `the loop's ask point or escalate point: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(" | ")}`,
+          help: `the loop's ask point or escalate point: ${[...ASK_POINTS.filter((p) => !isPlanAskPoint(p)), ...ESCALATE_POINTS].join(" | ")}`,
         },
       ],
       output: {
@@ -1321,7 +1352,7 @@ export const countersCommand: CommandSpec = {
         GROUP_FLAG,
       ],
       output: {
-        value: "the point's limit (with --point)",
+        value: "the point's limit (with --point; absent for build.plan, which only asks)",
         ask: "the point's ask setting, false when headless (with --point)",
         limitsFrom:
           "run (the active run's workflow-started row froze the limit) | package.json (with --point)",
@@ -1329,7 +1360,7 @@ export const countersCommand: CommandSpec = {
           "with --point, --file and --workflow: allowance-granted rows for the point; value = allowance x (1 + grants)",
         allowance:
           "with --point, --file and --workflow: one full allowance, the point's maxAttempts",
-        points: "every point's {ask, max} as set (without --point)",
+        points: "every point's {ask, max} as set; build.plan has {ask} only (without --point)",
       },
       run: (ctx) => {
         const name = str(ctx.flags.point);
@@ -1337,6 +1368,10 @@ export const countersCommand: CommandSpec = {
           ctx.emit({ points: readBkitConfig(checkoutRoot(ctx.cwd)).asks });
           return EXIT.OK;
         }
+        if (isPlanAskPoint(askPoint(name))) {
+          ctx.emit({ ...planAskOf(ctx) });
+          return EXIT.OK;
+        }
         const limit = pointLimit(ctx)!;
         ctx.emit({ value: limit.max, ask: limit.ask, ...limit.out });
         return EXIT.OK;
diff --git a/.bkit/core/engine/commands/workflow/status.ts b/.bkit/core/engine/commands/workflow/status.ts
index 8ffa673ac..dce1600da 100644
--- a/.bkit/core/engine/commands/workflow/status.ts
+++ b/.bkit/core/engine/commands/workflow/status.ts
@@ -8,7 +8,15 @@ import { BKIT_DEBUG_GATES } from "../../install/manifest.js";
 import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledgers/journal.js";
 import { resolveGitSha } from "../../ledgers/telemetry.js";
 import { getPromptsRoot } from "../../shared/package-roots.js";
-import { readBkitConfig, type AskPoint, type AskSetting } from "../../shared/settings.js";
+import {
+  isPlanAskPoint,
+  readBkitConfig,
+  type AskPoint,
+  type AskSetting,
+  type LoopAskPoint,
+  type PlanAskPoint,
+  type PlanAskSetting,
+} from "../../shared/settings.js";
 import {
   activeCheckRows,
   checkoutRoot,
@@ -221,11 +229,26 @@ export function activeRunStart(
 }
 
 /** The point's limit as the active run froze it in its `workflow-started` row's `limits`. */
+export function frozenAskSetting(
+  file: string,
+  workflow: string,
+  point: PlanAskPoint,
+): PlanAskSetting | undefined;
+export function frozenAskSetting(
+  file: string,
+  workflow: string,
+  point: LoopAskPoint,
+): AskSetting | undefined;
+export function frozenAskSetting(
+  file: string,
+  workflow: string,
+  point: AskPoint,
+): PlanAskSetting | AskSetting | undefined;
 export function frozenAskSetting(
   file: string,
   workflow: string,
   point: AskPoint,
-): AskSetting | undefined {
+): PlanAskSetting | AskSetting | undefined {
   const limits = activeRunStart(file, workflow)?.limits;
   const frozen =
     limits !== null && typeof limits === "object"
@@ -233,6 +256,7 @@ export function frozenAskSetting(
       : undefined;
   if (frozen === null || typeof frozen !== "object") return undefined;
   const { ask, max } = frozen as Record<string, unknown>;
+  if (isPlanAskPoint(point)) return typeof ask === "boolean" ? { ask } : undefined;
   return typeof ask === "boolean" && Number.isInteger(max) && (max as number) >= 0
     ? { ask, max: max as number }
     : undefined;
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index feee2ea8f..7c3b3ca95 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -2764,7 +2764,7 @@ describe("buildSummary", () => {
 
   it("marks a build row that needs confirmation", () => {
     const section = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
-    expect(section).toContain("Needs your confirmation: ship asks.");
+    expect(section).toContain("Not confirmed: ship reports it and defers it.");
     const fix = buildRow(2, {
       answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
       assumed: false,
@@ -2996,6 +2996,35 @@ describe("buildSummary", () => {
     expect(section).not.toContain("Gap: ");
   });
 
+  it("unreviewed and legacy assumed summaries retain concerns without promising ship questions", () => {
+    const promise = /ship asks|asks to confirm|ship will ask/i;
+    // A row-based assumed accept with an unreviewed plan.
+    const rowBased = buildSummary(input({ planReviewed: false, rows: [buildRow(1)] }));
+    expect(rowBased.markdown).not.toMatch(promise);
+    expect(rowBased.verdict).toBe("CONCERNS");
+    expect(rowBased.reasons.join("\n")).toContain("Built from a plan you haven't reviewed");
+    expect(sectionOf(rowBased.markdown)).toContain("the caller already caps it");
+    expect(sectionOf(rowBased.markdown)).toContain(
+      "Plan review: Built from a plan you haven't reviewed",
+    );
+
+    // A legacy decision file with an assumed accept and no row covering it.
+    const legacy = buildSummary(
+      input({
+        planReviewed: false,
+        rows: [decisionStep],
+        decisionFiles: [DEC],
+        read: reader({ [DEC]: legacyFile }),
+      }),
+    );
+    expect(legacy.markdown).not.toMatch(promise);
+    expect(legacy.verdict).toBe("CONCERNS");
+    expect(legacy.reasons.join("\n")).toContain("Built from a plan you haven't reviewed");
+    expect(legacy.reasons.join("\n")).toContain("1 item(s) accepted without the owner (assumed)");
+    expect(sectionOf(legacy.markdown)).toContain("Other gap");
+    expect(sectionOf(legacy.markdown)).toContain(DEC);
+  });
+
   it("lists a union-merged duplicate row once", () => {
     const md = buildSummary(input({ rows: [buildRow(1), buildRow(1)] })).markdown;
     const lines = sectionOf(md)
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 3fcf4d3e9..47a905d50 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -489,16 +489,16 @@ function stateAtBuild(
   planReview: PlanReviewState,
 ): string {
   const file = str(row.file) ?? str(row.artifact) ?? "";
-  if (file === "" || read(file) === null) return "Needs your confirmation: ship asks.";
+  if (file === "" || read(file) === null) return "Not confirmed: ship reports it and defers it.";
   const item = decisionItems(read, file).find((i) => i.n === row.q);
-  if (item === undefined) return "Needs your confirmation: ship asks.";
+  if (item === undefined) return "Not confirmed: ship reports it and defers it.";
   if (isOwnerAccepted(item)) return "Confirmed by you.";
   if (row.point === "build.plan" && row.q === 1 && planReview.ownerConfirmed)
     return "Confirmed by you in a later plan review.";
   if (item.rejected) return "Rejected by you.";
   if (!item.assumed && item.by === "owner" && item.decision !== null)
     return `Answered by you (${item.decision}); not confirmed.`;
-  return "Needs your confirmation: ship asks.";
+  return "Not confirmed: ship reports it and defers it.";
 }
 
 /** One line of `## Decisions Taken Without You` for a choice row. */
@@ -536,7 +536,7 @@ function choiceLine(
       ? stateAtShip(row, read, planReview)
       : workflow === "build"
         ? stateAtBuild(row, read, planReview)
-        : "Needs your confirmation: ship asks.";
+        : "Not confirmed: ship reports it and defers it.";
   return `${base} ${state}${tail}`;
 }
 
@@ -810,16 +810,14 @@ export function buildSummary(input: SummaryInput): Summary {
         decision: i.decision ?? "",
       }));
   });
-  // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship asks to confirm.
+  // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship reports it and defers it.
   const assumedItems = acceptItems.filter((a) => a.assumed);
   const assumed = assumedItems.map((a) => a.line);
   const accepted = acceptItems.filter((a) => !a.assumed).map((a) => a.line);
   if (accepted.length > 0)
     concerns.push(`${accepted.length} item(s) accepted at the Decision Pause`);
   if (assumed.length > 0)
-    concerns.push(
-      `${assumed.length} item(s) accepted without the owner (assumed; ship asks to confirm)`,
-    );
+    concerns.push(`${assumed.length} item(s) accepted without the owner (assumed)`);
   // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
   const suppressedPlan =
     workflow === "ship" || workflow === "build"
@@ -937,7 +935,7 @@ export function buildSummary(input: SummaryInput): Summary {
       .filter((a) => !covered.has(`${a.rel}\0${a.n}`))
       .map(
         (a) =>
-          `- build Q${a.n} ${a.title}: taken as ${a.decision}. Needs your confirmation: ship asks. (\`${a.rel}\`)`,
+          `- build Q${a.n} ${a.title}: taken as ${a.decision}. Not confirmed: ship reports it and defers it. (\`${a.rel}\`)`,
       ),
     ...unconfirmedItems
       .filter((u) => !covered.has(`${u.rel}\0${u.item.n}`))
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index a56de2bb8..78780467e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -7,6 +7,7 @@ import { afterEach, describe, expect, it } from "vitest";
 
 import { requireTsx } from "../../../../../vitest.tsx-bin";
 import { runCommand } from "../lib";
+import { detectInvalidAskSettings } from "../../checks/before/repo";
 import { COMMANDS } from "../registry";
 
 const CLI = path.resolve(__dirname, "../../cli.ts");
@@ -1247,3 +1248,258 @@ describe("workflows start", () => {
     expect(brief.json).toMatchObject({ group: 1, tasks: [1, 2] });
   });
 });
+
+describe("plan ask settings real-CLI integration", () => {
+  const fid = "1335-plan-ask";
+  const month = "202612";
+  const logDir = `docs/plans/${month}/logs/${fid}`;
+  const statusPath = `${logDir}/status.jsonl`;
+  const attended = { BKIT_RUNTIME: "LOCAL" };
+
+  const cli = (
+    cwd: string,
+    home: string,
+    args: string[],
+    env: Record<string, string> = attended,
+  ) => {
+    const res = spawnSync(requireTsx(), [CLI, ...args, "--json"], {
+      cwd,
+      env: { ...cliEnv(home), ...env },
+      encoding: "utf-8",
+    });
+    const out = (res.stdout ?? "").trim();
+    return {
+      code: res.status ?? -1,
+      stdout: res.stdout ?? "",
+      stderr: res.stderr ?? "",
+      json: out.startsWith("{") ? (JSON.parse(out) as Record<string, any>) : null,
+    };
+  };
+
+  const setPackage = (
+    cwd: string,
+    build: Record<string, unknown>,
+    ship?: Record<string, unknown>,
+  ) =>
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        name: "plan-ask-fixture",
+        private: true,
+        bkit: {
+          tracker: { default: "none" },
+          workflows: { build, ...(ship === undefined ? {} : { ship }) },
+        },
+      }),
+    );
+
+  const startedRow = (workflow: string, limits: Record<string, unknown>, day = "01") => ({
+    type: "workflow-started",
+    workflow,
+    at: `2026-12-${day}T00:00:00Z`,
+    limits,
+  });
+
+  const maxOf = (cwd: string, home: string, extra: string[] = [], env?: Record<string, string>) =>
+    cli(
+      cwd,
+      home,
+      [
+        "counters",
+        "max",
+        "--point=build.plan",
+        `--file=${statusPath}`,
+        "--workflow=build",
+        ...extra,
+      ],
+      env,
+    );
+
+  it("plan max preserves legacy and ask-only frozen booleans", () => {
+    const { cwd, home } = gitRepo("bkit-plan-ask-frozen-");
+    // The saved boolean wins in each shape even though the package says the opposite.
+    for (const [limits, packageAsk, expected] of [
+      [{ "build.plan": { ask: false, max: 1 } }, true, false],
+      [{ "build.plan": { ask: true, max: 1 } }, false, true],
+      [{ "build.plan": { ask: false } }, true, false],
+      [{ "build.plan": { ask: true } }, false, true],
+    ] as const) {
+      setPackage(cwd, { plan: { ask: packageAsk, maxAttempts: 7 } });
+      write(cwd, statusPath, jsonl([startedRow("build", limits)]));
+      const res = maxOf(cwd, home);
+      expect(res.code, res.stderr).toBe(0);
+      expect(res.json).toMatchObject({ ask: expected, limitsFrom: "run" });
+      for (const key of ["value", "max", "allowance", "grants"])
+        expect(res.json, key).not.toHaveProperty(key);
+    }
+  });
+
+  it("all-points max emits ask-only plan alongside numeric loop allowances", () => {
+    const { cwd, home } = gitRepo("bkit-plan-ask-all-");
+    setPackage(
+      cwd,
+      { plan: { ask: true, maxAttempts: 9 }, verify: { ask: false, maxAttempts: 3 } },
+      { merge: { ask: false, maxAttempts: 4 } },
+    );
+    const all = cli(cwd, home, ["counters", "max"]);
+    expect(all.code, all.stderr).toBe(0);
+    const points = all.json?.points as Record<string, Record<string, unknown>>;
+    expect(points["build.plan"]).toEqual({ ask: true });
+    expect(points["build.verify"]).toEqual({ ask: false, max: 3 });
+    expect(points["design.grill"]).toEqual({ ask: true, max: 6 });
+    expect(points["ship.merge"]).toEqual({ ask: false, max: 4 });
+
+    // ship.merge as the ship run froze it: allowance, grants and ask come from the status file.
+    write(
+      cwd,
+      statusPath,
+      jsonl([
+        startedRow("ship", { "ship.merge": { ask: true, max: 3 } }),
+        {
+          type: "allowance-granted",
+          workflow: "ship",
+          point: "ship.merge",
+          at: "2026-12-01T00:10:00Z",
+        },
+      ]),
+    );
+    const merge = cli(cwd, home, [
+      "counters",
+      "max",
+      "--point=ship.merge",
+      `--file=${statusPath}`,
+      "--workflow=ship",
+    ]);
+    expect(merge.code, merge.stderr).toBe(0);
+    expect(merge.json).toMatchObject({
+      value: 6,
+      ask: true,
+      limitsFrom: "run",
+      grants: 1,
+      allowance: 3,
+    });
+  });
+
+  it("numeric route and grant reject ask-only plan without allowance writes", () => {
+    const { cwd, home } = gitRepo("bkit-plan-ask-reject-");
+    setPackage(cwd, { plan: { ask: true } });
+    write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: true } })]));
+    const before = fs.readFileSync(path.join(cwd, statusPath));
+    const common = ["--name=PLAN_ATTEMPT", "--value=1", "--point=build.plan"];
+    const inRun = [`--file=${statusPath}`, "--workflow=build"];
+    for (const args of [
+      ["counters", "route", ...common, ...inRun, "--continue=next", "--exceeded=stop"],
+      ["counters", "route", ...common, "--continue=next", "--exceeded=stop"],
+      ["counters", "grant", ...common, ...inRun],
+    ]) {
+      const res = cli(cwd, home, args);
+      expect(res.code, args.join(" ")).toBe(2);
+      expect(res.stdout).not.toMatch(/"(exceeded|granted|next)"/);
+      expect(fs.readFileSync(path.join(cwd, statusPath)).equals(before)).toBe(true);
+    }
+    expect(read(cwd, statusPath)).not.toContain("allowance-granted");
+  });
+
+  it("malformed plan ask advisory prints ask-only default and ignores retired limit", () => {
+    const { cwd } = gitRepo("bkit-plan-ask-advisory-");
+    setPackage(cwd, { plan: { ask: "yes", maxAttempts: "many" } });
+    const finding = detectInvalidAskSettings(cwd);
+    expect(finding?.id).toBe("bkit-ask-settings-invalid");
+    expect(finding?.detect).toContain("bkit.workflows.build.plan.ask");
+    expect(finding?.detect).not.toContain("maxAttempts");
+    expect(finding?.action).toContain('`bkit.workflows.build.plan` (default `{ "ask": true }`)');
+    expect(`${finding?.detect} ${finding?.action}`).not.toMatch(/maxAttempts|undefined/);
+  });
+
+  it("valid plan ask with invalid retired limit emits no finding", () => {
+    const { cwd } = gitRepo("bkit-plan-ask-retired-");
+    setPackage(cwd, { plan: { ask: false, maxAttempts: "many" } });
+    expect(detectInvalidAskSettings(cwd)).toBeNull();
+    setPackage(cwd, { plan: { ask: true, maxAttempts: 0 } });
+    expect(detectInvalidAskSettings(cwd)).toBeNull();
+  });
+
+  it("plan counters read new old-run and old-package ask values", () => {
+    const { cwd, home } = gitRepo("bkit-plan-ask-read-");
+    // Old package key, no run: the ask is read and no retry allowance is printed.
+    for (const ask of [true, false]) {
+      setPackage(cwd, { plan: { ask, maxAttempts: 5 } });
+      const res = cli(cwd, home, ["counters", "max", "--point=build.plan"]);
+      expect(res.code, res.stderr).toBe(0);
+      expect(res.json).toMatchObject({ ask, limitsFrom: "package.json" });
+      expect(res.json).not.toHaveProperty("value");
+      expect(res.json).not.toHaveProperty("allowance");
+    }
+    // A run started now keeps its ask after the package changes.
+    setPackage(cwd, { plan: { ask: false } });
+    write(cwd, statusPath, "");
+    const start = cli(cwd, home, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${fid}`,
+      `--month=${month}`,
+    ]);
+    expect(start.code, start.stderr).toBe(0);
+    fs.rmSync(String((start.json?.lock as { path?: string } | undefined)?.path), { force: true });
+    setPackage(cwd, { plan: { ask: true } });
+    const frozen = maxOf(cwd, home);
+    expect(frozen.json).toMatchObject({ ask: false, limitsFrom: "run" });
+    expect(frozen.json).not.toHaveProperty("value");
+    // A legacy row that saved max 1 still gives its ask.
+    write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: false, max: 1 } })]));
+    const legacy = maxOf(cwd, home);
+    expect(legacy.json).toMatchObject({ ask: false, limitsFrom: "run" });
+    expect(legacy.json).not.toHaveProperty("value");
+  });
+
+  it("new and resumed plan runs freeze ask independently of package edits and headless override", () => {
+    const { cwd, home } = gitRepo("bkit-plan-ask-resume-");
+    const start = () => {
+      const res = cli(cwd, home, [
+        "workflows",
+        "start",
+        "--workflow=build",
+        `--fid=${fid}`,
+        `--month=${month}`,
+      ]);
+      fs.rmSync(String((res.json?.lock as { path?: string } | undefined)?.path), { force: true });
+      return res;
+    };
+    const rows = () =>
+      read(cwd, statusPath)
+        .split("\n")
+        .filter((l) => l !== "")
+        .map((l) => JSON.parse(l) as Record<string, any>);
+
+    // New run: the row holds ask only, even with a retired limit in the package.
+    setPackage(cwd, { plan: { ask: false, maxAttempts: 5 } });
+    write(cwd, statusPath, "");
+    const first = start();
+    expect(first.code, first.stderr).toBe(0);
+    expect(first.json).toMatchObject({ resumed: false });
+    const begun = rows().find((r) => r.type === "workflow-started");
+    expect(begun?.limits?.["build.plan"]).toEqual({ ask: false });
+
+    // Resume after the package flips: no new row, the saved ask stays.
+    setPackage(cwd, { plan: { ask: true } });
+    const bytes = read(cwd, statusPath);
+    const second = start();
+    expect(second.json).toMatchObject({ resumed: true });
+    expect(read(cwd, statusPath)).toBe(bytes);
+    expect(maxOf(cwd, home).json).toMatchObject({ ask: false, limitsFrom: "run" });
+
+    // A resumed legacy row keeps its saved ask against the package too.
+    write(cwd, statusPath, jsonl([startedRow("build", { "build.plan": { ask: true, max: 1 } })]));
+    setPackage(cwd, { plan: { ask: false } });
+    const legacyBytes = read(cwd, statusPath);
+    expect(start().json).toMatchObject({ resumed: true });
+    expect(read(cwd, statusPath)).toBe(legacyBytes);
+    expect(maxOf(cwd, home).json).toMatchObject({ ask: true });
+
+    // Headless never asks, whatever the run saved.
+    const headless = maxOf(cwd, home, [], { BKIT_RUNTIME: "GITHUB_ACTION" });
+    expect(headless.json).toMatchObject({ ask: false });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 0577b0dbf..6ccb8e79b 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -317,7 +317,7 @@ describe("bkit workflows start", () => {
           "build.holistic": { ask: false, max: 2 },
           "build.challenge": { ask: false, max: 2 },
           "build.tests": { ask: false, max: 2 },
-          "build.plan": { ask: true, max: 1 },
+          "build.plan": { ask: true },
         },
       },
     ]);
@@ -329,7 +329,7 @@ describe("bkit workflows start", () => {
       "build.holistic": { ask: false, max: 2 },
       "build.challenge": { ask: false, max: 2 },
       "build.tests": { ask: false, max: 2 },
-      "build.plan": { ask: true, max: 1 },
+      "build.plan": { ask: true },
     });
     expect((await run(repo(), wf("start", "debug"))).json.row.limits).toEqual({
       "debug.fix": { ask: false, max: 2 },
@@ -7130,9 +7130,7 @@ describe("bkit workflows summary", () => {
     write(buildTree, decisionRel, orchestrator);
     const b = await summarize(buildTree);
     expect(b.code).toBe(0);
-    expect(b.json.reasons).toContain(
-      "1 item(s) accepted without the owner (assumed; ship asks to confirm)",
-    );
+    expect(b.json.reasons).toContain("1 item(s) accepted without the owner (assumed)");
     expect(b.json.reasons).not.toContain("1 item(s) accepted at the Decision Pause");
   });
 
diff --git a/.bkit/core/engine/install/modules/core.integration.test.ts b/.bkit/core/engine/install/modules/core.integration.test.ts
index 932b87497..9a5c203d8 100644
--- a/.bkit/core/engine/install/modules/core.integration.test.ts
+++ b/.bkit/core/engine/install/modules/core.integration.test.ts
@@ -1284,7 +1284,7 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
         },
         design: { grill: { ask: true, maxTurns: 6 } },
         build: {
-          plan: { ask: true, maxAttempts: 1 },
+          plan: { ask: true },
           verify: { ask: false, maxAttempts: 2 },
           challenge: { ask: false, maxAttempts: 2 },
           tests: { ask: false, maxAttempts: 2 },
@@ -1488,7 +1488,7 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
     run();
     expect(JSON.parse(read()).bkit.workflows.build).toEqual({
       comments: expect.any(String),
-      plan: { ask: true, maxAttempts: 1 },
+      plan: { ask: true },
       verify: { ask: false, maxAttempts: 2 },
       challenge: { ask: false, maxAttempts: 2 },
       tests: { ask: false, maxAttempts: 2 },
@@ -1498,6 +1498,20 @@ describe("seedBkitDefaults (via seedCorePackageJsonScripts)", () => {
     });
   });
 
+  it("fresh install seeds plan ask without maxAttempts", () => {
+    seed({});
+    run();
+    const plan = JSON.parse(read()).bkit.workflows.build.plan;
+    expect(plan).toEqual({ ask: true });
+    expect(plan).not.toHaveProperty("maxAttempts");
+    expect(read()).not.toMatch(/"plan":\s*\{[^}]*maxAttempts/);
+
+    // An older consumer keeps its own ask and its old key is left alone, not re-seeded.
+    seed({ bkit: { workflows: { build: { plan: { ask: false, maxAttempts: 3 } } } } });
+    run();
+    expect(JSON.parse(read()).bkit.workflows.build.plan).toEqual({ ask: false, maxAttempts: 3 });
+  });
+
   it("seeds ask false on the seven non-grill points and keeps design.grill ask true", () => {
     seed({});
     run();
diff --git a/.bkit/core/engine/install/modules/core.ts b/.bkit/core/engine/install/modules/core.ts
index 3cd2427f2..151c5effd 100644
--- a/.bkit/core/engine/install/modules/core.ts
+++ b/.bkit/core/engine/install/modules/core.ts
@@ -44,6 +44,7 @@ import {
   SEEDED_ESCALATE_DEFAULTS,
   type EscalateWorkflow,
   ciWorkflowPath,
+  isPlanAskPoint,
   limitKey,
 } from "../../shared/settings.js";
 import { CI_SCRIPT_UNITS } from "../../checks/after/ci-yml.js";
@@ -614,8 +615,12 @@ function askBlocks(workflow: EscalateWorkflow): Record<string, Record<string, un
   for (const point of ASK_POINTS) {
     const [owner, name] = point.split(".") as [string, string];
     if (owner !== workflow) continue;
-    const d = CONFIG_DEFAULTS.asks[point];
-    out[name] = { ask: d.ask, [limitKey(point)]: d.max };
+    out[name] = isPlanAskPoint(point)
+      ? { ask: CONFIG_DEFAULTS.asks[point].ask }
+      : {
+          ask: CONFIG_DEFAULTS.asks[point].ask,
+          [limitKey(point)]: CONFIG_DEFAULTS.asks[point].max,
+        };
   }
   return out;
 }
@@ -684,7 +689,7 @@ export const SEEDED_BKIT_DEFAULTS: Readonly<Record<string, unknown>> = {
       ...escalateBlock("plan"),
     },
     build: {
-      comments: `plan: confirm a plan nobody reviewed. verify: check each task group against the plan. holistic: check the whole feature. challenge: bug and security review. tests: full test run. For these, ask: true = ask you, false = take the recommendation; maxAttempts: rounds before the run asks or stops. publish.local: true = local builds push and open a PR, false = hold until /bkit-ship; publish.remote: cloud builds always publish, must stay true. ${ESCALATE_COMMENT}`,
+      comments: `plan: ask: true = ask you once whether to review the plan, false = go ahead and record it unreviewed; it has no round limit. verify: check each task group against the plan. holistic: check the whole feature. challenge: bug and security review. tests: full test run. For these, ask: true = ask you, false = take the recommendation; maxAttempts: rounds before the run asks or stops. publish.local: true = local builds push and open a PR, false = hold until /bkit-ship; publish.remote: cloud builds always publish, must stay true. ${ESCALATE_COMMENT}`,
       ...askBlocks("build"),
       publish: { remote: true, local: true },
       ...escalateBlock("build"),
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 13ad39e6d..24d90a914 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -274,7 +274,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
      - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -1229,7 +1229,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → continue.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index f1be1d470..a6587cf3e 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -54,7 +54,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -288,7 +288,7 @@ _No tracker connected, skip step._
    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
    ```
-7. Run **Confirm Assumed Items** → Step 3.
+7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
@@ -302,57 +302,29 @@ _No tracker connected, skip step._
 
 ---
 
-## 🤖 Confirm Assumed Items
+## 🤖 List and Defer Assumed Items
 
-1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
    ```
-   Hold `items` as `ASSUMED_ITEMS`, `count` as `ASSUMED_COUNT` and `runtimeHeadless` as `RUNTIME_HEADLESS`.
-   Route — first match wins:
-   - **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-   - **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-   - **Else** → step 2.
-2. Ask the owner in this session. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. NEVER hand the questions to subagents. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
-   - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-     A) Confirm — the accept is recorded as yours, as a decision row
-     B) Reject — the item is written as a needs-decision deferral
-   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-   - End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-
-   Then record the wait → end turn → wait for answers:
-
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
-   ```
-
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
-   ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
-   - **If** the answer is `Confirm`:
-     ```bash
-     "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
-     ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-4. Write a `needs-decision` deferral for every item still not confirmed:
+   **If** `decisions pending` exits non-zero → **Failure Path**.
+   Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+   **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+3. Write a `needs-decision` deferral for every listed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
    **If** `decisions pending` exits non-zero → **Failure Path**.
-   **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+   Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
    Return to Step 2.
 
-### 🔒 Gate — Confirm Assumed Items
+### 🔒 Gate — List and Defer Assumed Items
 
 - [ ] Assumed items listed (`decisions pending`)
-- [ ] Asked in the session, never headless
-- [ ] Confirmations and rejections written (`decisions apply --by=owner`)
-- [ ] Each unconfirmed item deferred (`decisions pending --defer`)
+- [ ] Every item reported, nobody asked
+- [ ] Each item deferred (`decisions pending --defer`)
 
 ---
 
@@ -749,7 +721,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
    ```
-2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. Show:
+2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
    - The merge options:
      ```text
diff --git a/.bkit/core/engine/shared/settings.test.ts b/.bkit/core/engine/shared/settings.test.ts
index 42066730e..81df8eb92 100644
--- a/.bkit/core/engine/shared/settings.test.ts
+++ b/.bkit/core/engine/shared/settings.test.ts
@@ -322,8 +322,8 @@ describe("readBkitConfig", () => {
     expect(Object.keys(asks)).toEqual([...ASK_POINTS]);
     expect(CONFIG_DEFAULTS.asks["design.grill"]).toEqual({ ask: true, max: 6 });
     expect(asks["design.grill"]).toEqual({ ask: true, max: 6 });
-    expect(CONFIG_DEFAULTS.asks["build.plan"]).toEqual({ ask: true, max: 1 });
-    expect(asks["build.plan"]).toEqual({ ask: true, max: 1 });
+    expect(CONFIG_DEFAULTS.asks["build.plan"]).toEqual({ ask: true });
+    expect(asks["build.plan"]).toEqual({ ask: true });
     for (const p of ASK_POINTS.slice(2)) {
       expect(CONFIG_DEFAULTS.asks[p]).toEqual({ ask: false, max: 2 });
       expect(asks[p]).toEqual({ ask: false, max: 2 });
@@ -339,12 +339,34 @@ describe("readBkitConfig", () => {
   it("includes build.plan in ASK_POINTS with ask true by default", () => {
     const askPoints: readonly string[] = ASK_POINTS;
     expect(askPoints).toContain("build.plan");
-    const defaultAsks: Readonly<Partial<Record<string, { ask: boolean; max: number }>>> =
+    const defaultAsks: Readonly<Partial<Record<string, { ask: boolean; max?: number }>>> =
       CONFIG_DEFAULTS.asks;
-    const readAsks: Readonly<Partial<Record<string, { ask: boolean; max: number }>>> =
+    const readAsks: Readonly<Partial<Record<string, { ask: boolean; max?: number }>>> =
       readBkitConfig(root()).asks;
-    expect(defaultAsks["build.plan"]).toEqual({ ask: true, max: 1 });
-    expect(readAsks["build.plan"]).toEqual({ ask: true, max: 1 });
+    expect(defaultAsks["build.plan"]).toEqual({ ask: true });
+    expect(readAsks["build.plan"]).toEqual({ ask: true });
+  });
+
+  it("plan settings contain ask only and ignore retired maxAttempts", () => {
+    expect(CONFIG_DEFAULTS.asks["build.plan"]).toEqual({ ask: true });
+    expect(readBkitConfig(root()).asks["build.plan"]).toEqual({ ask: true });
+    const retired = (plan: unknown) =>
+      readBkitConfig(root(JSON.stringify({ bkit: { workflows: { build: { plan } } } }))).asks[
+        "build.plan"
+      ];
+    expect(retired({ ask: false, maxAttempts: 5 })).toEqual({ ask: false });
+    expect(retired({ maxAttempts: 4 })).toEqual({ ask: true });
+    expect(retired({ maxAttempts: "many" })).toEqual({ ask: true });
+    expect(invalidAskSettings({ build: { plan: { ask: true, maxAttempts: 3 } } })).toEqual([]);
+  });
+
+  it("plan validation ignores a malformed retired limit while rejecting malformed ask", () => {
+    expect(invalidAskSettings({ build: { plan: { ask: true, maxAttempts: "x" } } })).toEqual([]);
+    expect(invalidAskSettings({ build: { plan: { ask: true, maxAttempts: 0 } } })).toEqual([]);
+    expect(invalidAskSettings({ build: { plan: { ask: "yes", maxAttempts: "x" } } })).toEqual([
+      "build.plan.ask",
+    ]);
+    expect(invalidAskSettings({ build: { plan: 3 } })).toEqual(["build.plan"]);
   });
 
   it("preserves explicit ask true on a non-grill point over the false default", () => {
@@ -353,7 +375,7 @@ describe("readBkitConfig", () => {
     ).asks;
     expect(asks).toEqual({
       ...Object.fromEntries(ASK_POINTS.map((p) => [p, { ask: false, max: 2 }])),
-      "build.plan": { ask: true, max: 1 },
+      "build.plan": { ask: true },
       "build.verify": { ask: true, max: 2 },
       "design.grill": { ask: true, max: 6 },
     });
diff --git a/.bkit/core/engine/shared/settings.ts b/.bkit/core/engine/shared/settings.ts
index 8ae4774a8..50885e012 100644
--- a/.bkit/core/engine/shared/settings.ts
+++ b/.bkit/core/engine/shared/settings.ts
@@ -128,16 +128,31 @@ export const SEEDED_ESCALATE_DEFAULTS: Readonly<Record<EscalateWorkflow, Escalat
   ship: { ask: true, maxEscalate: 2 },
 };
 
-/** One `bkit.workflows.<workflow>.<point>` block. */
-export interface AskSetting {
-  /** Stop and ask the owner; false = carry on with the recommendation. Headless never asks. */
+/** The point that only asks: plan review has no loop and so no limit. */
+export type PlanAskPoint = "build.plan";
+/** Every ask point that counts a loop and so holds a limit. */
+export type LoopAskPoint = Exclude<AskPoint, PlanAskPoint>;
+
+/** Whether `point` is the ask-only plan-review point. */
+export const isPlanAskPoint = (point: AskPoint): point is PlanAskPoint => point === "build.plan";
+
+/** The `bkit.workflows.build.plan` block: ask only. */
+export interface PlanAskSetting {
+  /** Stop and ask the owner; false = carry on with the plan recorded as unreviewed. Headless never asks. */
   ask: boolean;
+}
+
+/** One `bkit.workflows.<workflow>.<point>` block of a loop point. */
+export interface AskSetting extends PlanAskSetting {
   /** The hard limit: `maxTurns` for the grill, `maxAttempts` elsewhere. */
   max: number;
 }
 
-/** The limit key a point's block holds. */
-export const limitKey = (point: AskPoint): "maxTurns" | "maxAttempts" =>
+/** Every ask point's setting: plan carries ask only, every loop point ask and a limit. */
+export type AskSettings = Record<LoopAskPoint, AskSetting> & Record<PlanAskPoint, PlanAskSetting>;
+
+/** The limit key a loop point's block holds. */
+export const limitKey = (point: LoopAskPoint): "maxTurns" | "maxAttempts" =>
   point === "design.grill" ? "maxTurns" : "maxAttempts";
 
 export interface BkitConfig {
@@ -188,7 +203,7 @@ export interface BkitConfig {
   /** The post-CI cloud-agent variant; `none` is both the default and the explicit opt-out. */
   cloudAgents: CloudAgents;
   /** Per ask point: whether to ask, and its hard limit; each invalid key takes its default. */
-  asks: Record<AskPoint, AskSetting>;
+  asks: AskSettings;
   /** Plan caps; each key that is not an integer >= 1 takes its default. */
   tasks: TaskCaps;
   /** Build ending; `remote` is always `true`, `local` defaults `true`. */
@@ -251,7 +266,7 @@ export const CONFIG_DEFAULTS: Readonly<BkitConfig> = {
   // `.bkit/workflows.md` § Ask points.
   asks: {
     "design.grill": { ask: true, max: 6 },
-    "build.plan": { ask: true, max: 1 },
+    "build.plan": { ask: true },
     "build.verify": { ask: false, max: 2 },
     "build.holistic": { ask: false, max: 2 },
     "build.challenge": { ask: false, max: 2 },
@@ -381,6 +396,7 @@ export function invalidAskSettings(workflows: unknown): string[] {
     }
     const block = raw as Record<string, unknown>;
     if (block.ask !== undefined && typeof block.ask !== "boolean") bad.push(`${point}.ask`);
+    if (isPlanAskPoint(point)) continue;
     const key = limitKey(point);
     if (block[key] !== undefined && !validCap(block[key])) bad.push(`${point}.${key}`);
   }
@@ -445,15 +461,17 @@ export function readEscalateSetting(
 }
 
 /** Every ask point read from `bkit.workflows`; a missing or invalid key takes its default. */
-function askSettings(workflows: Record<string, unknown>): Record<AskPoint, AskSetting> {
-  const out = {} as Record<AskPoint, AskSetting>;
+function askSettings(workflows: Record<string, unknown>): AskSettings {
+  const out = { ...CONFIG_DEFAULTS.asks };
   for (const point of ASK_POINTS) {
     const block = record(askBlock(workflows, point));
+    const ask = typeof block.ask === "boolean" ? block.ask : CONFIG_DEFAULTS.asks[point].ask;
+    if (isPlanAskPoint(point)) {
+      out[point] = { ask };
+      continue;
+    }
     const limit = block[limitKey(point)];
-    out[point] = {
-      ask: typeof block.ask === "boolean" ? block.ask : CONFIG_DEFAULTS.asks[point].ask,
-      max: validCap(limit) ? limit : CONFIG_DEFAULTS.asks[point].max,
-    };
+    out[point] = { ask, max: validCap(limit) ? limit : CONFIG_DEFAULTS.asks[point].max };
   }
   return out;
 }
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 8a1764466..4cd1bcd6e 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -302,7 +302,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
      - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -1322,7 +1322,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → continue.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 8209a7949..bc769b9c5 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -80,7 +80,7 @@ description: "Ship Feature — Autonomous merge and archive"
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -369,7 +369,7 @@ description: "Ship Feature — Autonomous merge and archive"
    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
    ```
-7. Run **Confirm Assumed Items** → Step 3.
+7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
@@ -383,57 +383,29 @@ description: "Ship Feature — Autonomous merge and archive"
 
 ---
 
-## 🤖 Confirm Assumed Items
+## 🤖 List and Defer Assumed Items
 
-1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
    ```
-   Hold `items` as `ASSUMED_ITEMS`, `count` as `ASSUMED_COUNT` and `runtimeHeadless` as `RUNTIME_HEADLESS`.
-   Route — first match wins:
-   - **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-   - **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-   - **Else** → step 2.
-2. Ask the owner in this session. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. NEVER hand the questions to subagents. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
-   - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-     A) Confirm — the accept is recorded as yours, as a decision row
-     B) Reject — the item is written as a needs-decision deferral
-   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-   - End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-
-   Then record the wait → end turn → wait for answers:
-
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
-   ```
-
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
-   ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
-   - **If** the answer is `Confirm`:
-     ```bash
-     "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
-     ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-4. Write a `needs-decision` deferral for every item still not confirmed:
+   **If** `decisions pending` exits non-zero → **Failure Path**.
+   Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+   **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+3. Write a `needs-decision` deferral for every listed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
    **If** `decisions pending` exits non-zero → **Failure Path**.
-   **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+   Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
    Return to Step 2.
 
-### 🔒 Gate — Confirm Assumed Items
+### 🔒 Gate — List and Defer Assumed Items
 
 - [ ] Assumed items listed (`decisions pending`)
-- [ ] Asked in the session, never headless
-- [ ] Confirmations and rejections written (`decisions apply --by=owner`)
-- [ ] Each unconfirmed item deferred (`decisions pending --defer`)
+- [ ] Every item reported, nobody asked
+- [ ] Each item deferred (`decisions pending --defer`)
 
 ---
 
@@ -837,7 +809,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
    ```
-2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. Show:
+2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
    - The merge options:
      ```text
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 96d5bac03..e0db44be2 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1480,7 +1480,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:679`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:651`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1723,7 +1723,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:679`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:651`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -2147,10 +2147,11 @@ Clause section lines:
   - `.bkit/workflows.md` § Managed-run ask-point authority
 
 ```text
-**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
+**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed, never an acceptance. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 ```
 
 ```retired
+**Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row. An `Accept` taken this way stays assumed until the human confirms it. In an active managed run (`<git-common>/bkit-outbox/manage/*/active`), for a session bound to a registered child FID, the manager answers Group 2 points in `.bkit/workflows.md` § Managed-run ask-point authority by `Decision order`. Record `by: manager` with the deciding `step` and any deciding `goal` as an assumption instead of `by: owner`, and use `via: manager` on directed status rows when relaying the owner's words. Group 4 points stay owner-only. A manager that runs workflows is an orchestrator.
 **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Else** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
 **Decide or ask:** At a workflow's decision point, rank the options by `Decision order` and name the deciding step in the recommendation. **If** the point asks the human (`ask: true`) and the human can be asked → ask, with that recommendation. **If** a rule reserves the choice to the human (confirming an assumed accept, a test exception) or step 7 leaves it open → ask, or leave it open when the human cannot be asked. **Otherwise** → take the option `Decision order` picks and record it as a `decision-answer` row (`bkit decisions apply --by=headless` or `bkit decisions record`), never as a `docs/decisions.jsonl` row; an `Accept` taken this way stays assumed until the human confirms it. A manager that runs workflows is an orchestrator.
 ```
@@ -7882,7 +7883,7 @@ State what the owner must decide and what each option does, in plain English, be
 ### workflow-plain-text-questions
 
 - workflow: repeatable
-- carriers: workflow `bkit-build`, `bkit-design`, `bkit-ship`
+- carriers: workflow `bkit-build`, `bkit-design`
 
 ```text
 Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text.
@@ -11181,7 +11182,7 @@ Give the field one sub-bullet per test, in `TEST FIRST` form, each ending `— {
 **If** the task has no `TEST FIRST` → the field holds `{human's reason} (owner, {YYYY-MM-DD})` alone.
 The field replaces the task's existing `TEST EXCEPTION` field; NEVER add a second one.
 **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-**Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+**Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
 **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
 **Fix now**:
 Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -11359,7 +11360,7 @@ Exhausted test loop sent to the Decision Pause
 Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
 Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` entries when `Breaking Changes confirmed` is ticked and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
 Finish, then re-run Step 12:
-**If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+**If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
 **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
 **If** `UNSETTLED_HIGH` is not empty **and** no open `Question: UNSETTLED` pause or one after the latest `build-challenge` row exists → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `UNSETTLED` → **Decision Pause**.
 **Else** → sub-step 2.
@@ -11785,26 +11786,17 @@ Read the PR's head SHA:
 **If** any check is cancelled, action required or stale → **Failure Path**.
 **Else** → next sub-step, only when every check passed (success, neutral or skipped).
 Finish (bookkeeping to `$BOOK_ROOT`, no branch commit):
-Run **Confirm Assumed Items** → Step 3.
+Run **List and Defer Assumed Items** → Step 3.
 Mechanical checks passed (`steps gate`, `steps finish`)
 PR found or opened
 Entry head read, PR CI checked
-List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
 **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-**If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-**Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-Then record the wait → end turn → wait for answers:
-Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-**If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-**Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-Write a `needs-decision` deferral for every item still not confirmed:
-**If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+Write a `needs-decision` deferral for every listed item:
 Assumed items listed (`decisions pending`)
-Asked in the session, never headless
-Confirmations and rejections written (`decisions apply --by=owner`)
-Each unconfirmed item deferred (`decisions pending --defer`)
+Every item reported, nobody asked
+Each item deferred (`decisions pending --defer`)
 **If** `BASE_PATH` = A → Step 5 (skip integration — dev has not moved; no `bkit:generate`, because CI fails on a stale generated file and Step 10 regenerates when that is the only failure).
 **If** `BASE_PATH` = B → Step 4 (integration required; its merge runs `bkit:generate`).
 Ancestor verdict determined
@@ -11900,7 +11892,6 @@ Hold the same route, reason, verdict, failures and state as the gh-backed result
 Close the run. The block keeps the summary in the outbox, lands `docs({FID}): ship DONE bkit [skip ci]` on `dev` (or opens a `ship-close/{FID}` PR), releases the lock, and returns to `REPO_ROOT`. Guarded cleanup removes only clean, landed worktrees and local or remote branches at their inspected tip, preserves dirty or unlanded work, and reports retained paths and refs without blocking close or lock release:
 Guarded cleanup and retained paths/refs reported, back in the repo root
 **If** `state` = MERGED → record the resume marker → Step 11:
-**If** the answer is `Confirm`:
 **If** `state` = MERGED → Step 11.
 **Else** → terminal stop → **Failure Path**, naming `MERGE_REASON`. Each merge attempt has one `ship-merge-pr` row and each refused gate has one `ship-gate-refusal` row; add no extra refusal row.
 **If** the answer is `Try again` → grant one more full merge allowance, clear `LIMIT_NEXT` and `NEXT_STEP`, and go to the step `LIMIT_NEXT` named:
diff --git a/.bkit/version b/.bkit/version
index 6021fe9b3..cde6a60f2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "8a58cdd2723e4453510ea39181b92c979ad6198cc547fe62726800007e2f0c42",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "ae2f3894a6778452ef6116110296763ec6ab0b3e9f1afbe005a50604fd141e98",
+    ".claude/commands/bkit-build.md": "05ad06ac111b3c6d71a25df931c0d21e235c9b91aaf6cd9d5cf905ac522e8aa5",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "ebaa1c9fbb0a5fa46bcbbe6f93f9b935d66ed7870f12e5026da342f3f6d430e1",
-    ".claude/commands/bkit-ship.md": "7b5a3232530e0b44b7e9f8687563afe65e8b961d119b17d74e82f43b2a0aa75a",
+    ".claude/commands/bkit-ship.md": "6422a5e1700e6ed51f8c6552756209d45027d4173c7f9c22eb548bc896564ed6",
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
     ".claude/agents/bkit-build-install-skills.md": "1b4bc90708421508e3cc36958534bf6b26cd59a7d6cae55625fbd4ad063e0d39",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "7f87f4a34a256805bfe4a2ac7f6ac7ad2dcb8cc63862a9da96d5227094c284f6",
+    ".cursor/commands/bkit-build.md": "5c38d2fc13f203930331d5811c9dcc576d916925dc5c6902eabd64d4260df8b9",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "20c7258359df157d06f88f7c62563dce0cce507663905cf68a35c8b0709cba60",
-    ".cursor/commands/bkit-ship.md": "63bcb57263d9af61f2b78dbfcd8a311accee5d47a8a106eb888488b15110cff2",
+    ".cursor/commands/bkit-ship.md": "4309fb33aaf6841342629cb53b8af49eb5e5ab255a16f7098dd2ac0db89525c9",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -102,18 +102,18 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "b4eb094e297d3eaa4af9e925b9b3fb72282214dd1e4bc632aeceb85ac91c34d9",
+    ".opencode/commands/bkit-build.md": "f22b1b253ff506aabfb79567bd825577963b52cb89576e487b0b0b2beb3d5974",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "6bb77bab59df0b8a30a41d37a484e191f94aa1a583604a7999879984a78e337c",
-    ".opencode/commands/bkit-ship.md": "b1790e441c7e3e25b8dd9cef8b1a3eddc204392f1cd21c1ae81200fc2d95f9a9",
+    ".opencode/commands/bkit-ship.md": "a21368434c6d391b45d309f892e064720fb74f34778f7f57c7fa3125e47c8a20",
     ".claude/agents/bkit-design-spike.md": "149078f424311299903a93a1125b5075b58becac89725c8007ccaaf51cc9f40b",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
     ".claude/agents/bkit-build-plan-current.md": "27868169653646463ddbdc01ffc84beadd7dd18e1790bf5d339712d0f7eff66b",
     ".cursor/agents/bkit-build-plan-current.md": "dd31f4da6a44a19d1bca95c927405124e449b9566ec973a180c918c89b3dc2b2",
     ".opencode/agents/bkit-build-plan-current.md": "9c7fa39a2bd9082dc0441e8e1838ea053d4f138ef0dee1a8d286710de92a796b",
-    "package.json": "bbdccdd25ea7baa189ae5c8480ff0dfedb8c28d6c3085c7652ff467e7377dae2",
+    "package.json": "03e637e83b9f6cb057bf8fc8082a64ade7d12fa4ac833c152d1eda0f7ca12430",
     ".codex/agents/bkit-build-challenge-1.toml": "020cd773372cd7efbe93b0c995e1f407967f062b5e7bd181168cb0bbc748e1df",
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
     ".codex/agents/bkit-build-install-skills.toml": "7aad07d8ec7cc38c5079e15f28d8cbc50035f5363340770235429fcb3f1b0a35",
@@ -211,8 +211,8 @@
     ".bkit/providers.md": "6252ed907caa8627b746251438e291d0721d8cc94d862e10d38d05b7ec3b1145",
     ".bkit/prompts.md": "0fe0a373641e265ac5ce676f7832b3863a8b19675c236a6a5e1199227ffcc4f0",
     ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "a5c5988048351b00480cc720f7de8171d277508cbe412f86179c37369beaaa04",
-    ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
+    ".bkit/workflows.md": "112c53f9cf9050c8f1a41c95cf420492a5d4cd90d9221d9e966947e3c394649f",
+    ".bkit/README.md": "2d3b3020fa2d34a0cdbb52894df972b92ac9b39c15d499990bd703baa5694af6",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
     ".claude/hooks/bkit-guardrails.cjs": "55d098e1be8fdc339fd3d604ab906153a284d38d362de8b94d94ff172ef1046b",
@@ -247,7 +247,7 @@
     ".cursor/agents/bkit-build-plan-convert.md": "6ffcdaf8d4076fcd894ab71881f4678d95b56567baaa95c1bb065066d05e09e2",
     ".opencode/agents/bkit-build-plan-convert.md": "e6f6bba050544fe04b33ce433ab5d2ad36a64eb6a789b3812c42ec1bac864b9f",
     ".codex/agents/bkit-build-plan-convert.toml": "7f8fd55bcb6eed24ac484ba22ae544f2a163ba1e07f1b06a8900b0bf3e204f22",
-    ".bkit/authoring.md": "dfab1602c0ea35248d329cb80fbae28afe07ad51b8ba4041135a88308833fff3",
+    ".bkit/authoring.md": "6119d1a9038c212c2f61e254693dfba4d3b27b50239bcdb1fa147ae125ebaafc",
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index 7968e4feb..8de2c0cda 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -310,7 +310,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 | `close-transport` | `{type, shape, sha, scanResult, at}` | Close Workflow's own audit-trail entry. `shape` = which close shape ran — `local` (design / plan squash built off `origin/dev` + direct `dev` push), `pr` (design / plan PR squash-merge after the `dev` push was refused), `push` (build / debug direct push to the feature branch); `sha` = the commit landed on `dev`; `scanResult` = `bkit prs scan-body`'s post-close outcome on the landed commit body (subject excluded), transport-agnostic. Not folded. Emitted by `bkit prs transport-row --kind=close`. |
 | `challenge-gate` | `{type, workflow, at, range, linesChanged, filesChanged, size, limit, agents, skipped}` | One build Step 11 size measurement (`bkit challenge gate`), written on every pass: `size` `small` (under `limit` = 300 lines and 10 files, `docs/plans/**` excluded) runs `@bkit-build-challenge-2` alone and sets `skipped`; `large` runs both. Not folded; the summary and the `outcome` row's `build.challenge.gate` read the latest. |
 | `session` | `{type, workflow, at, platform, session?}` | The host and chat running the run: `bkit workflows start` (resume too) writes it when the host or the chat differs from the run's last `session` row, so a resume in another host adds a row. `platform` = `claude-code` / `codex` / `opencode` / `cursor` / `antigravity` / `unknown`, decided in this order: the one host chat-id variable a session-start hook record confirms (each host's hook writes its host name for its session id into the per-user `bkit-rules-advisory-<uid>` temp dir, which the engine reads through the hooks' own checks, so a dir that is a link, another user's or writable by others, and a record that is a link or a FIFO, count as no record); else the nearest host program among the parent processes, reading only that host's own variable (`CLAUDE_CODE_SESSION_ID`, `CODEX_THREAD_ID`, `OPENCODE_SESSION_ID`, `CURSOR_CONVERSATION_ID`, `ANTIGRAVITY_CONVERSATION_ID`); else the one host whose variable is set; else `unknown`. `session` = `fp:` + 12 hex of sha256(`<platform>:<chat id>`), absent when the host sets no chat id. The close reads subagent context and records `outcome.models` (host, model and effort of the main chat and each subagent prompt) from every chat named; the harvest matches chats to runs by it. Step minutes skip it. |
-| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `assumed` / `merge` (ship Confirm Assumed Items, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
+| `owner-pause` | `{type, workflow, at, reason}` | The workflow ends its turn to wait for the owner: `reason` `decision` (build Decision Pause), `grill` / `draft` (design), `loop` (debug fix or soak question), `merge` (ship, used-up merge limit), `escalate` (managed run at `maxEscalate` cap). Written by `bkit status row` before the turn ends. Step minutes skip it. |
 | `owner-answer` | `{type, workflow, at}` | The owner's reply to an `owner-pause`, written before anything else. The harvest times each stop from pause to answer (run `owner`). Step minutes skip it. |
 | `decision-counts` | `{type, workflow, at, file, sourceChanged?, gate?, loop?, baseCheck?, provenance?}` | The engine's counts for one decision file: `Source changed`, `Gate`, the base check and the loop question `Q1` with its progress numbers. `provenance` (`1`) marks a pause registered under the strict deciding-step rule; a row without it is a historical pause read as written. Written only by `bkit decisions counts`; `bkit status row` refuses the type. Not folded; the decision readers take the row appended last for a file. |
 | `decision-answer` | `{type, workflow, at, file?, q?, answer?, by?, assumed?, rejected?, deferred?, fixTask?, reasonFile?, runtime?, point?, question?, chose?, reason?, why?, artifact?, step?, goal?, evidence?}` | Two shapes. An answer to question `q` of a decision file carries `file`, `q`, `answer` and `by` (`owner`, `headless`, `rerun` or `ship`). `bkit decisions apply` writes it, adding `assumed` and `runtime` for a headless answer, `fixTask` for a `Fix now`, and `rejected` with `reasonFile` for an owner's rejection; `bkit decisions pending --defer` writes `by` `ship` with `deferred` = `needs-decision`. A choice taken without the owner (`ask` false, headless, or settled by `Decision order`) also carries `point`, `question`, `chose`, `reason` and `why`, the one record of that choice, which `## Decisions Taken Without You` lists (§ Ask points). A `bkit decisions apply --by=headless` row has these on top of its answer fields: it names its decision file in `file` and has no `artifact`. A `bkit decisions record` row (design grill answers via `--from-grill`, debug Loop Question choices, or settled open questions for `design.questions` / `plan.questions`) carries `point`, `why`, `runtime`, `question`, `chose`, `reason`, `assumed` and `artifact` when given, and none of `file`, `q`, `answer` or `by`. For a settle point (`design.questions` or `plan.questions`), `why` is `settled`, `assumed` is `false`, and `evidence` is required in one of five checked forms: a repo `{path}:{line}` that exists, an ACTIVE `docs/decisions.jsonl` key on disk, an `http(s)://` URL, `ladder:{rung}` (`usability\|maintainability\|speed\|cost`), or `goal:{name}` naming a `## Project Goals` entry in `.agents/rules.md`. `bkit status row` refuses the type. Not folded; the row appended last for a question wins, and `bkit decisions answers` prints the result. The decision-file fold, the summary (re-run and `Try again` checks, the choice list) and ship's roll-up of earlier runs' choice rows read it. Step minutes skip it. |
@@ -1018,10 +1018,10 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
   - **If** `ask` is false or the run is headless → `bkit decisions apply --by=headless` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
-- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
+- **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship reports and defers. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
-- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` asks the owner to confirm it (§ `/bkit-ship`, Confirm Assumed Items).
+- **Accept (assumed):** taken without the owner — a `decision-answer` row with `assumed: true` (`by` `headless`, with the runtime and reason). Settled for this build (verify, `acceptedLocations()`, gaps-remediate treat it as accepted), but it is not an acceptance: no `docs/decisions.jsonl` row, no `TEST EXCEPTION`. The build summary lists each one under `## Decisions Taken Without You` and keeps the verdict at CONCERNS; `/bkit-ship` reports it and writes a `needs-decision` deferral without asking (§ `/bkit-ship`, List and Defer Assumed Items).
 - **Fix now:** a new task block with `DONE WHEN` + `TEST FIRST` and one `Derived Test Matrix` row per test in it, numbered above the plan's highest task. From verify: inside the paused group when it stays within `bkit.workflows.plan.tasks.maxPerGroup` tasks and `bkit.workflows.plan.tasks.maxTestsPerGroup` tests, else a new group straight after it, every later group renumbered and the gapped task ticked `[x]` ending ` — gaps carried by TASK {N}` (enforced deterministically by `decisions route` too, along with any accepted tasks in that group when the gate is not red). From holistic, tests or challenge: a new last group. The pause writes no test or fix code: Step 7 writes each test with `@bkit-build-plan-tests`, records its red with `tests red`, and only then writes the fix with `@bkit-build-plan-tasks`. Then `tests plan-check --no-packing` (non-zero → Failure Path) → Step 7, whose brief picks the group holding the open task → Step 8 → onward. Fix now on a challenge task rewrites that task in place to the owner's direction (its `DONE WHEN`, `TEST FIRST` and `Derived Test Matrix` rows, keeping its number, title, group and meta line), and a challenge-originated fix reaches the challenge reviewers again through Steps 10-11. Each `Fix now` item then gets its task recorded with `decisions apply --fix-task`, passed alone when the answer is already recorded, so the row keeps who answered; an item whose row already has a `fixTask` reuses that task. Step 5 records it right after the task block, before `tests plan-check`, so a run stopped between the two finds it on resume. Taken without asking → a `Fix now` row with `by` `headless`.
 - **Try again** (loop questions only): when `decisions counts` prints `gateRerun` = true for a verify or holistic pause, `decisions route` sends the run to that gate first (Step 8 sub-step 7 or Step 10 sub-step 4, or Step 7 while a takeover task is unticked). Session and resume retries keep `--since-pass-of` and the base fallback. A nonempty selection runs the gate and refreshes its evidence. A zero-file selection records PASS with `0 changed files` in the scope and attaches no artifact or clamp record to the step. A gate that remains red takes the fix round. Otherwise, run one more fix round on the same problems, leaving the items undecided. `From: verify` → Step 9, `From: holistic` → Step 10's fix round, `From: tests` → Step 13. The round counts against the same limit. A verify or holistic pause at its used-up limit asks the loop question too (`--loop=verify`, `--loop=holistic`); with `ask` false or headless the recommendation is taken.
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
@@ -1039,7 +1039,7 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 | Point | Default | Counts | Asks |
 | --- | --- | --- | --- |
 | `design.grill` | `{ "ask": true, "maxTurns": 6 }` | Interview turns, the draft acceptance turn included | Each turn's questions (§ `/bkit-design`, Grill) |
-| `build.plan` | `{ "ask": true, "maxAttempts": 1 }` | One plan-review pause per build | Unreviewed plan summary (`From: plan`, `Question: PLAN_REVIEW`) at Step 4 before code is written; headless records `Accept (assumed)` and continues |
+| `build.plan` | `{ "ask": true }` | One plan-review pause per build; ask only, no limit | Unreviewed plan summary (`From: plan`, `Question: PLAN_REVIEW`) at Step 4 before code is written; headless records `Accept (assumed)` and continues |
 | `build.verify` | `{ "ask": false, "maxAttempts": 2 }` | Verify rounds per group | Every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.holistic` | `{ "ask": false, "maxAttempts": 2 }` | Holistic fix rounds across the run, never reset after a clean check | Loop question before a further fix round once the limit is used up; every gap item: unfixable, unchanged by a fix round, or left after the last round |
 | `build.challenge` | `{ "ask": false, "maxAttempts": 2 }` | Challenge rounds | Every finding item |
@@ -1136,9 +1136,8 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `rule:owner-only-questions` | `.agents/rules.md` § Manager Rules | Ask the owner each listed owner-only question, and hold only the affected work | `4` | `owner` | Lists the questions that no manager answer can settle. |
 | `rule:owners-answers` | `.agents/rules.md` § Manager Rules | Record an answer as the owner's only when the owner gave it in a chat | `4` | `owner` | Only the owner's own words count as an owner answer. |
 | `rule:project-rules-confirm` | `.agents/rules.md` § Project Rules | Any repository-specific rule below the managed block that asks for human confirmation | `4` | `owner` | Project-local confirmation rules fail closed to owner-only authority. |
-| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Unreviewed plan summary pause (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`) | `4` | `owner` | Plan acceptance and scope review before build execution always require the owner. |
+| `ask:build.plan` | `.bkit/core/workflows/bkit-build.md` § Step 4 and Decision Pause | Plan review pause, only when the saved `ask` is true and the run is not headless (`From: plan`, `PAUSE_QUESTION` = `PLAN_REVIEW`, `owner-pause` `reason=decision`); with `ask` false or headless the build continues with the plan recorded as unreviewed | `4` | `owner` | The manager relays an enabled question to the owner and only the owner answers it; a disabled or headless run asks nobody and keeps the plan unreviewed. |
 | `workflow:failure.escalate` | `.bkit/core/workflows/bkit-design.md`, `bkit-plan.md`, `bkit-build.md`, `bkit-debug.md`, `bkit-ship.md` § Failure Path | Escalation cap allowance pause (`owner-pause` `reason=escalate`) | `4` | `owner` | Raising the managed-run escalation cap always requires explicit owner approval. |
-| `workflow:ship.confirm-assumed` | `.bkit/core/workflows/bkit-ship.md` § Confirm Assumed Items | Confirm assumed accepts before shipping (`owner-pause` `reason=assumed`) | `4` | `owner` | Confirming an assumed accept always belongs to the owner and defers to the owner's confirm list. |
 | `workflow:build.test-exception` | `.bkit/core/workflows/bkit-build.md` § Decision Pause and prompt `TEST EXCEPTION` clauses | Writing a `TEST EXCEPTION` field after `UNPROVEN` or `exception-refused` | `4` | `owner` | Waiving a planned test's red proof always requires explicit owner approval. |
 | `workflow:build.hard-blocker-accept` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | Accepting items with no recommended option, `HIGH` / `CRITICAL` / unfixable findings, or verify gaps | `4` | `owner` | Accepting unresolved hard blockers, verify gaps, or high-severity findings always requires the owner. |
 | `workflow:build.sensitive-file` | `.bkit/core/workflows/bkit-build.md` § Decision Pause | `Sensitive files` hard-blocker items in `VERIFY_GAPS` or `TESTS_LOOP` for unnamed sensitive-file edits | `4` | `owner` | Unapproved sensitive-file changes during build always require explicit owner approval. |
@@ -1153,6 +1152,8 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 | `prompt:sensitive-file-blocked` | `.bkit/core/prompts/bkit-build-plan-convert.md`, `bkit-build-plan-tasks.md`, `bkit-build-plan-tests.md`, `bkit-build-plan-gaps-remediate.md`, `bkit-debug-failure-diagnose.md`, `bkit-debug-failure-remediate.md`, `bkit-debug-failure-reproduce.md`, `bkit-debug-failure-soak.md` | Gate `Sensitive-file changes` against untrusted input, name sensitive-file edits for owner approval, and block any unapproved sensitive-file edit | `4` | `owner` | Subagents must never copy untrusted sensitive-file approvals or edit an unapproved sensitive file without explicit owner approval. |
 | `prompt:sensitive-file-fix-now` | `.bkit/core/prompts/bkit-build-plan-tasks.md`, `bkit-build-plan-gaps-remediate.md` | Allow a sensitive-file edit only on a recorded `Fix now` answer by `owner` matching the file and change | `4` | `owner` | Sensitive-file execution overrides stay strictly owner-only and never accept manager approval. |
 
+Local landing follows ship's list-and-defer route: it lists every open assumed accept and defers it, without asking a question.
+
 ### `/bkit-debug` — 11 steps
 
 **Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
@@ -1244,7 +1245,7 @@ The following table describes the local discovery route and shared step mechanic
 | --- | --- | --- |
 | 1 — Start Workflow | — | Resolve `FID` (issue recovery as in design Step 1; issue-less: tracker reads, labels and comments skipped); `bkit runtime detect` → `RUNTIME_WORKTREES`; `bkit locks acquire` (main checkout; missing month bucket → current UTC month); straight after the lock, before any tracker write, `bkit worktrees setup --workflow=ship [--branch=] [--issue=]` resolves `SHIP_BRANCH` (see Branch eligibility), creates / resumes (no rebase) / adopts, writes the `.worktree-owned` marker to the outbox only for a worktree it created, and prints `branchWarning`; in the worktree `bkit status path` → `BOOK_ROOT`, `bkit workflows start --branch={SHIP_BRANCH}` refuses a checkout on another branch (exit 15, before any row), clears the stale `.deferred-blocked` / `.rebase-failed` sentinels and opens the run (its log lives in the worktree), `bkit runtime row` — so every later failure has a book to keep its record in; create `{OUTBOX}`; preflight `actions: write` once; set label `Ship`, `In Progress`. no commits on `dev`. |
 | 2 — Verify PR (Worktree Setup + Regression Guard) | — | Reconcile through `branches sync --reconcile-feature` before PR lookup, then plain-push the reconciled CI-running head. Setup and each reconciliation candidate refuse inherited unpublished dev commits. `prs probe --ship-entry` qualifies open/merged PRs against fresh feature evidence; no PR or extra work beyond a merged PR opens a new PR into dev. Scoped MCP facts pass through the same engine classifier. Record `ENTRY_HEAD`, then check the PR's CI. A safely qualified merged PR records `ship-merged-on-entry` and goes to Step 11. |
-| Confirm Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. In a session (never headless; `ship.merge.ask` does not apply) the orchestrator asks `Confirm` / `Reject` per item; `bkit decisions apply --by=owner` writes the answer (confirm → the real acceptance, a `docs/decisions.jsonl` row). Then `pending --defer` writes one `needs-decision` deferral per item still unconfirmed, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
+| List and Defer Assumed Items | — | `bkit decisions pending` lists the build's unreviewed plans and other assumed `Accept` items nobody confirmed. The orchestrator reports each item and asks nothing (`ship.merge.ask` does not apply). Then `pending --defer` writes one `needs-decision` deferral per item, and ship carries on and merges; `bkit workflows summary` lists them in `## Decisions Taken Without You`. |
 | 3 — Base Check | — | Reconcile and plain-push again on every integration retry before selecting `basePath`: A → Step 5; B → Step 4. `branches sync --feature-state` computes merge-aware coverage, excluding proven automatic dev-only merges and bookkeeping. New local or imported feature work invalidates prior sweep/docs coverage. A pending feature merge passes the engine's actual target to Step 4 and returns here after resolution. |
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
@@ -1955,7 +1956,7 @@ Every plan task block carries a `**TEST FIRST:**` field — one sub-bullet per t
 - **Compaction window, `package.json` `bkit.providers.autoCompactWindow`:** whole number from 100,000 to 1,000,000 tokens (default `400000`). Drives the `autoCompactWindow` frontmatter key on rendered Claude `bkit-*` subagent files and the `compaction-window` setup tip. Any other value falls back to `400000`, and `bkit check` reports advisory `bkit-auto-compact-window-invalid`.
 - **One block reader:** `tests green`, `tests plan-check`, `challenge merge` and the run facts read a plan with `parsePlanBlocks` (`plan-blocks.ts`). A task group is `<!-- bkit:group N start -->`, `### TASK GROUP N: {title}` (`### GROUP N: {title}` is read too) … `<!-- bkit:group N end -->`; a task is `<!-- bkit:task N start -->`, `- [ ] **TASK N:** {title}` … `<!-- bkit:task N end -->` inside a group, its number unique across the plan, its fields uppercase `**LABEL:**` lines. Group numbers start at 1 and ascend through the file (the build runs groups in file order); task numbers start at 1 and ascend within a group, so a Decision Pause task numbered above the plan's highest can join its paused group. `DEPENDS ON`, `DONE WHEN`, `TEST FIRST` and `TEST EXCEPTION` are written once per task; a second one, or a bold `**TASK N:**` line inside another task's block, is refused. `DEPENDS ON: none (...)` names no task; `tests plan-check` refuses a task depending on itself, on a missing task or on a task in a later group, and flags adjacent non-empty unticked authored groups whose combined tasks and `TEST FIRST` tests fit within the group caps (`packing`), unless `--no-packing` is passed or either group is an engine-appended takeover or challenge group. The readers beside it — `reuseInventory`, `derivedTestMatrix` (its `Task` column) and `supersessionInventory` — read the plan's `Reuse Inventory`, `Derived Test Matrix` and `Supersession Inventory` tables; a `CREATE` with no new row, a matrix row naming no task / an undefined task / two tasks or a test-bearing task no row names, and a `DELETE` with no `Supersession Inventory` row are each plan-check problems. CRLF reads like LF. A code fence never closed → `the code fence at line N is never closed; nothing after it is read`. Task-like text outside every block (a bold `task N` in any letter case, a bold field label; inline code and fenced blocks are prose) is a plan-level problem: `tests plan-check` refuses it, and `tests green` reports it as a `test-first-unread` gap (`task` null, `Fixable: false`) while auditing every task it could read.
 - **`fails on {what goes wrong}`, not an assertion:** a literal assertion can be one current code never passes (a value the path always prints) → the tests step writes a test no code could satisfy. A described failure leaves the tests step free to write a passable check; plan review-2 flags checks current code rules out.
-- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship asks again for any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
+- **Unproven tests are asked once, at the end:** a planned test with no proven red (the tests step left it `vacuous`, `missing`, `no-report` or `lint`, or no red row names it) is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and Step 15 asks the owner once about all of them (§ Decision Pause, `UNPROVEN`). Ship reports and defers any accepted headless. An `Accept` writes a `TEST EXCEPTION`, committed on the branch the build runs on — `feat/{FID}` in mint mode, never a separate `dev` commit.
 - **TEST EXCEPTION:** the only way out. A `**TEST EXCEPTION:**` field inside the task's block in the plan the build reads, tests named as in `TEST FIRST`, committed alone — by the human, or by the build orchestrator ONLY after explicit human approval in a Decision Pause. `tests green` blames the field's lines: honoured only when all are committed and their last commit does not touch the run's `status.jsonl`. Every workflow step commit writes it, so a line riding a step commit is refused. Subagents never commit; one breaking that rule with a commit of the plan alone would pass this check. The tests step writes no test the field names and the red skips them, so a re-run reaches the audit. Honoured → the named tests leave the `unproven` list for the report's cleared list. A named test whose file exists must still pass, so its `not-green` never clears. A named test whose file was never written clears its pass check too, and the cleared list names it as an unwritten test. Refused → report says why; the tests stay `unproven`. A task whose only test field is a `TEST EXCEPTION` (no `TEST FIRST`) gets the same blame check: honoured → its test-first check clears; refused → one `exception-refused` gap, `Fixable: false`, so verify fails and the build reaches the Decision Pause. A plain `TEST FIRST: n/a — {reason}` is not blamed. An issue's `TEST EXCEPTION` = a request: the repo can be public, so an issue author is not necessarily the owner; convert and plan-generate copy it word for word and never write their own, the copy rides their step commit and is refused, and the owner's Decision Pause Accept rewrites it with the owner's reason and date in a plan-alone commit.
 - **Already landed:** a planned test that passes before the group's code exists, with a `PASSES — TASK N: {file} {name}: {reason}` line in the tests step's log, is recorded `passed-accepted` with that reason; `tests green` lists it under `Already landed` and raises no gap, and execute logs its task `DONE — already landed` when `DONE WHEN` already holds. A pass with no such line is `vacuous` (or `updated`, for an existing test the tests step changed): for `vacuous` the tests step is re-asked once, then the test stays `unproven` until Step 15.
 - **Not enforced, never silent:** no `bkit:test:file` → `tests red` exits 3 and records the blobs with `enforced` false, `tests green` exits 0 with `Enforced: false` and the reason; verify notes it. No plan file, or a plan with no task markers → exit 1, `Enforced: false`, reason `this plan has no task markers; run /bkit-build again to convert it`: an old-format plan is never passed unaudited; `bkit check` lists such plans of unshipped FIDs as advisory `plan-task-markers-missing`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 61759ed04..f3ad7cd3b 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -283,7 +283,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
      - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -1278,7 +1278,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → continue.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index ae5992da3..6e9fceda0 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -63,7 +63,7 @@ description: "Ship Feature — Autonomous merge and archive"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -324,7 +324,7 @@ description: "Ship Feature — Autonomous merge and archive"
    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
    ```
-7. Run **Confirm Assumed Items** → Step 3.
+7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
@@ -338,57 +338,29 @@ description: "Ship Feature — Autonomous merge and archive"
 
 ---
 
-## 🤖 Confirm Assumed Items
+## 🤖 List and Defer Assumed Items
 
-1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
    ```
-   Hold `items` as `ASSUMED_ITEMS`, `count` as `ASSUMED_COUNT` and `runtimeHeadless` as `RUNTIME_HEADLESS`.
-   Route — first match wins:
-   - **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-   - **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-   - **Else** → step 2.
-2. Ask the owner in this session. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. NEVER hand the questions to subagents. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
-   - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-     A) Confirm — the accept is recorded as yours, as a decision row
-     B) Reject — the item is written as a needs-decision deferral
-   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-   - End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-
-   Then record the wait → end turn → wait for answers:
-
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
-   ```
-
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
-   ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
-   - **If** the answer is `Confirm`:
-     ```bash
-     "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
-     ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-4. Write a `needs-decision` deferral for every item still not confirmed:
+   **If** `decisions pending` exits non-zero → **Failure Path**.
+   Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+   **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+3. Write a `needs-decision` deferral for every listed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
    **If** `decisions pending` exits non-zero → **Failure Path**.
-   **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+   Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
    Return to Step 2.
 
-### 🔒 Gate — Confirm Assumed Items
+### 🔒 Gate — List and Defer Assumed Items
 
 - [ ] Assumed items listed (`decisions pending`)
-- [ ] Asked in the session, never headless
-- [ ] Confirmations and rejections written (`decisions apply --by=owner`)
-- [ ] Each unconfirmed item deferred (`decisions pending --defer`)
+- [ ] Every item reported, nobody asked
+- [ ] Each item deferred (`decisions pending --defer`)
 
 ---
 
@@ -790,7 +762,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
    ```
-2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. Show:
+2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
    - The merge options:
      ```text
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index ae31536ea..84d40db58 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -282,7 +282,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
      - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -1277,7 +1277,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → continue.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index e2829cbd0..ae22c9fca 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -62,7 +62,7 @@ Ship Feature — Autonomous merge and archive
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -323,7 +323,7 @@ Ship Feature — Autonomous merge and archive
    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
    ```
-7. Run **Confirm Assumed Items** → Step 3.
+7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
@@ -337,57 +337,29 @@ Ship Feature — Autonomous merge and archive
 
 ---
 
-## 🤖 Confirm Assumed Items
+## 🤖 List and Defer Assumed Items
 
-1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
    ```
-   Hold `items` as `ASSUMED_ITEMS`, `count` as `ASSUMED_COUNT` and `runtimeHeadless` as `RUNTIME_HEADLESS`.
-   Route — first match wins:
-   - **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-   - **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-   - **Else** → step 2.
-2. Ask the owner in this session. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. NEVER hand the questions to subagents. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
-   - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-     A) Confirm — the accept is recorded as yours, as a decision row
-     B) Reject — the item is written as a needs-decision deferral
-   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-   - End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-
-   Then record the wait → end turn → wait for answers:
-
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
-   ```
-
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
-   ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
-   - **If** the answer is `Confirm`:
-     ```bash
-     "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
-     ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-4. Write a `needs-decision` deferral for every item still not confirmed:
+   **If** `decisions pending` exits non-zero → **Failure Path**.
+   Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+   **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+3. Write a `needs-decision` deferral for every listed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
    **If** `decisions pending` exits non-zero → **Failure Path**.
-   **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+   Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
    Return to Step 2.
 
-### 🔒 Gate — Confirm Assumed Items
+### 🔒 Gate — List and Defer Assumed Items
 
 - [ ] Assumed items listed (`decisions pending`)
-- [ ] Asked in the session, never headless
-- [ ] Confirmations and rejections written (`decisions apply --by=owner`)
-- [ ] Each unconfirmed item deferred (`decisions pending --defer`)
+- [ ] Every item reported, nobody asked
+- [ ] Each item deferred (`decisions pending --defer`)
 
 ---
 
@@ -789,7 +761,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
    ```
-2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. Show:
+2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
    - The merge options:
      ```text
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 59602c892..81d93c13d 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -286,7 +286,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else if** `From:` is not `plan`:
        - Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
        - **If** the item is a challenge task → also tick it `[x]` in the plan and end its title with ` — accepted by owner`.
-   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship asks the owner to confirm it later.
+   - **Accept (assumed)** (written by `decisions apply`) → write no `docs/decisions.jsonl` row or `TEST EXCEPTION`. Ship reports and defers it later.
      - **If** the item is a challenge task → tick it `[x]` and end its title with ` — accepted (assumed)`.
    - **Fix now**:
      - Write no test or fix code at this pause: Step 7 writes the new task's `TEST FIRST` tests with `@bkit-build-plan-tests`, records them failing with `tests red`, then writes the fix with `@bkit-build-plan-tasks`. NEVER undo code to force a red.
@@ -1281,7 +1281,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    - **Else** → continue.
      Hold `unproven` as `UNPROVEN_TESTS`.
      Route:
-   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship asks the owner to confirm them.
+   - **If** `UNPROVEN_TESTS` is not empty **and** no decision file holds the line `Question: UNPROVEN` → `PAUSE_STEP` = 15, `PAUSE_POINT` = `build.verify`, `PAUSE_QUESTION` = `UNPROVEN` → **Decision Pause**. Headless, it takes `Accept (assumed)` for each test, and ship reports and defers them.
    - **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
      ```bash
      "{BKIT}" review open --step=build-challenge --file="{STATUS}" --plan="docs/plans/{YYYYMM}/{FID}-plan.md"
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index e3fc62c16..843baaa95 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -66,7 +66,7 @@ $ARGUMENTS
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are asked once, at **Confirm Assumed Items**, whatever `ship.merge.ask` says.
+- **Limits:** `bkit.workflows.ship.merge` holds `ask` and `maxAttempts`, read via `bkit counters route --point=`. One count covers every failed arrival at the merge step — a merge-gate refusal (`ship-gate-refusal` rows, the regenerate round's red CI run included) or a failed merge (`ship-merge-pr` rows). Merge attempts used up with `ask` = true and not headless → the **Merge Question**, where `Try again` gives the merge step one more full allowance (`bkit counters grant`) and it asks again once that allowance is used up too; `ask` = false, or headless → **Merge Question** halts. Within the limit, ship never asks. Assumed items from build are reported and deferred, never asked, at **List and Defer Assumed Items**, whatever `ship.merge.ask` says.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -327,7 +327,7 @@ $ARGUMENTS
    "{BKIT}" steps done --workflow=ship --step=ship-worktree-setup --file="{STATUS}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-input-{RUN}.md" --commit=none >/dev/null || exit 1
    "{BKIT}" steps finish --workflow=ship --step=ship-regression-guard --file="{STATUS}" --verdict=PASS --commit=none --number=2 --post --title="Verify PR (Worktree Setup + Regression Guard)" --tree="{BRANCH}"
    ```
-7. Run **Confirm Assumed Items** → Step 3.
+7. Run **List and Defer Assumed Items** → Step 3.
 
 ### 🔒 Gate 2 — Verify PR
 
@@ -341,57 +341,29 @@ $ARGUMENTS
 
 ---
 
-## 🤖 Confirm Assumed Items
+## 🤖 List and Defer Assumed Items
 
-1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed, and read the runtime:
+1. List the build's unreviewed plans and other assumed Accepts nobody has confirmed:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}"
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=ship
    ```
-   Hold `items` as `ASSUMED_ITEMS`, `count` as `ASSUMED_COUNT` and `runtimeHeadless` as `RUNTIME_HEADLESS`.
-   Route — first match wins:
-   - **If** `ASSUMED_COUNT` = 0 → return to Step 2.
-   - **If** `RUNTIME_HEADLESS` = true → step 4, since there is no one to ask.
-   - **Else** → step 2.
-2. Ask the owner in this session. Use the available host question tool when permitted, splitting rounds across calls by whole questions, asking an oversized question intact in plain text, or falling back to plain text. NEVER hand the questions to subagents. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
-   - For each entry of `ASSUMED_ITEMS`, in order, numbered from 1: `**Q{n} — {title}:** accepted without you during build ({reason}). Confirm it?`, then the option lines, each on its own line:
-     A) Confirm — the accept is recorded as yours, as a decision row
-     B) Reject — the item is written as a needs-decision deferral
-   - **Owner only:** `Recommended: none — only you can accept it`, then `Default if unanswered: written as a needs-decision deferral`.
-   - End with `Reply with a letter per question. Ship merges either way; anything you do not confirm is written as a needs-decision deferral.`
-
-   Then record the wait → end turn → wait for answers:
-
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=assumed >/dev/null || exit 1
-   ```
-
-3. Record each reply before anything else, then write each answer. `{FILE}` and `{Q}` = the entry's `file` and `q`. "yes" answers no question here:
-   ```bash
-   "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-answer >/dev/null || exit 1
-   ```
-   A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels. Write each `Confirm` or `Reject` reply's words with the file tool to `{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md` (`{ENTRY}` = its position in the list). Route per entry:
-   - **If** the answer is `Confirm`:
-     ```bash
-     "{BKIT}" decisions apply --by=owner --file="{WORKTREE_PATH}/{FILE}" --q={Q} --confirm --reason-file="{WORKTREE_PATH}/docs/plans/{YYYYMM}/logs/{FID}/ship-owner-reason-{RUN}-{ENTRY}.md" --root="{WORKTREE_PATH}"
-     ```
-     **If** `decisions apply` exits non-zero → **Failure Path**.
-   - **If** the answer is `Reject` → the same command and exit check with `--reject` in place of `--confirm`.
-   - **Else** → ask again once the other entries are written → record the wait (step 2) → end turn.
-4. Write a `needs-decision` deferral for every item still not confirmed:
+   **If** `decisions pending` exits non-zero → **Failure Path**.
+   Hold `items` as `ASSUMED_ITEMS` and `count` as `ASSUMED_COUNT`.
+   **If** `ASSUMED_COUNT` = 0 → return to Step 2.
+2. Report every entry of `ASSUMED_ITEMS` in the session, in order, in plain English: its title and the reason it was accepted without you. Ask nothing and wait for nothing: an unreviewed plan and every other assumed item is reported and ship carries on.
+3. Write a `needs-decision` deferral for every listed item:
    ```bash
    "{BKIT}" decisions pending --fid="{FID}" --month="{YYYYMM}" --root="{WORKTREE_PATH}" --defer
    ```
    **If** `decisions pending` exits non-zero → **Failure Path**.
-   **If** `count` > 0 → narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
+   Narrate `Ship continues with {count} assumed item(s) not confirmed; each is a needs-decision deferral.`
    Return to Step 2.
 
-### 🔒 Gate — Confirm Assumed Items
+### 🔒 Gate — List and Defer Assumed Items
 
 - [ ] Assumed items listed (`decisions pending`)
-- [ ] Asked in the session, never headless
-- [ ] Confirmations and rejections written (`decisions apply --by=owner`)
-- [ ] Each unconfirmed item deferred (`decisions pending --defer`)
+- [ ] Every item reported, nobody asked
+- [ ] Each item deferred (`decisions pending --defer`)
 
 ---
 
@@ -793,7 +765,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
    ```
-2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. Show:
+2. Ask the owner in this session. Use the available host question tool when permitted, or ask intact in plain text. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. Show:
    - `ship merge: attempt {MERGE_ROUNDS} of {MERGE_MAX}`, then `**Q1 — Merge:** The merge attempts are used up ({the last refusal or failure in one line}). Stop here instead of trying one more set of attempts?`
    - The merge options:
      ```text
diff --git a/DETAILS.md b/DETAILS.md
index 41d1aeb6b..3cebbd11a 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -361,7 +361,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|168| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
diff --git a/dist/checks/before/repo.js b/dist/checks/before/repo.js
index f998b8ccb..b7b8bd5d9 100644
--- a/dist/checks/before/repo.js
+++ b/dist/checks/before/repo.js
@@ -5,7 +5,7 @@ import * as path from "node:path";
 import { spawnSync } from "node:child_process";
 import { parsePlanBlocks } from "../../commands/workflow/plan-blocks.js";
 import { parseJson, readJsonFile } from "../../shared/json.js";
-import { ASK_POINTS, AUTO_COMPACT_WINDOW_MAX, AUTO_COMPACT_WINDOW_MIN, CONFIG_DEFAULTS, ESCALATE_WORKFLOWS, SEEDED_ESCALATE_DEFAULTS, invalidAskSettings, invalidAutoCompactWindow, invalidBuildPublish, invalidEscalateSettings, invalidTaskCaps, limitKey, readBkitConfig, } from "../../shared/settings.js";
+import { ASK_POINTS, AUTO_COMPACT_WINDOW_MAX, AUTO_COMPACT_WINDOW_MIN, CONFIG_DEFAULTS, ESCALATE_WORKFLOWS, SEEDED_ESCALATE_DEFAULTS, invalidAskSettings, invalidAutoCompactWindow, invalidBuildPublish, invalidEscalateSettings, invalidTaskCaps, isPlanAskPoint, limitKey, readBkitConfig, } from "../../shared/settings.js";
 import { isCloudOrCi } from "./env.js";
 // ---------------------------------------------------------------------------
 // Blocker detectors
@@ -220,7 +220,10 @@ export function detectInvalidAskSettings(cwd) {
     const defaults = bad.map((k) => {
         const point = ASK_POINTS.find((p) => k === p || k.startsWith(`${p}.`));
         const d = CONFIG_DEFAULTS.asks[point];
-        return `\`bkit.workflows.${point}\` (default \`{ "ask": ${d.ask}, "${limitKey(point)}": ${d.max} }\`)`;
+        const fields = isPlanAskPoint(point)
+            ? `"ask": ${d.ask}`
+            : `"ask": ${d.ask}, "${limitKey(point)}": ${CONFIG_DEFAULTS.asks[point].max}`;
+        return `\`bkit.workflows.${point}\` (default \`{ ${fields} }\`)`;
     });
     return {
         id: "bkit-ask-settings-invalid",
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 4f4fa4eb5..897f0c1eb 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -11,7 +11,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { activeDoneSteps, activeDoneStepsSinceClean, activeRunStatusRows, allRunsDoneSteps, appendLine, cleanRound, CORRECTION_CANDIDATE_ROW, managerUnstickEpisodes, runNumber, statusTimestamp, } from "../../ledgers/status.js";
-import { ASK_POINTS, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
+import { ASK_POINTS, isPlanAskPoint, ESCALATE_WORKFLOWS, readBkitConfig, readEscalateSetting, } from "../../shared/settings.js";
 import { oneLine } from "../../shared/text.js";
 import { LOOPS } from "./loops.js";
 import { checkoutOf, decisionHeader, parseDecisionItems, SOURCE_PATHS, supersededDecisionNumber, } from "./open-decision.js";
@@ -41,10 +41,15 @@ export function nextDecisionNumber(statusPath, tree, count) {
     const superseded = supersededDecisionNumber(path.dirname(statusPath), tree, "build", runNumber(runs, "build"));
     return Math.max(count, used, superseded) + 1;
 }
-/** `bkit.workflows.<point>` for the checkout `cwd` sits in. */
 export function askSetting(cwd, point) {
     return readBkitConfig(checkoutRoot(cwd)).asks[point];
 }
+/** A point that counts a loop; the ask-only plan point has no numeric limit, so it is a usage error. */
+function loopPoint(point) {
+    if (isPlanAskPoint(point))
+        throw new CommandError(EXIT.USAGE, `${point} only asks and has no numeric limit; read it with counters max`);
+    return point;
+}
 /** Exit code: `--position=current` found no row — the step's own row is missing. */
 export const EXIT_NO_OWN_ROW = 4;
 /** Exit code: `bkit.workflows.<workflow>.escalate` is missing or invalid in package.json. */
@@ -61,8 +66,8 @@ function grantPoint(name) {
     if (isEscalatePoint(name))
         return name;
     if (ASK_POINTS.includes(name))
-        return name;
-    throw new CommandError(EXIT.USAGE, `unknown point ${name}; known: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(", ")}`);
+        return loopPoint(name);
+    throw new CommandError(EXIT.USAGE, `unknown point ${name}; known: ${[...ASK_POINTS.filter((p) => !isPlanAskPoint(p)), ...ESCALATE_POINTS].join(", ")}`);
 }
 const nonNegativeInt = (v, flag) => {
     const s = String(v ?? "");
@@ -431,6 +436,8 @@ export function continuedByOwner(file, workflow, point, pauseFile) {
 }
 /** A loop's frozen allowance, including the owner's saved grants; absent for legacy runs. */
 export function savedPointLimit(file, workflow, point, group, allRuns = false) {
+    if (isPlanAskPoint(point))
+        return undefined;
     const setting = frozenAskSetting(file, workflow, point);
     return setting === undefined
         ? undefined
@@ -643,7 +650,7 @@ function pointLimit(ctx) {
     const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
     return limitOf({
         cwd: ctx.cwd,
-        point: askPoint(String(ctx.flags.point)),
+        point: loopPoint(askPoint(String(ctx.flags.point))),
         run: inRun ? { file: statusFile(ctx), workflow: String(ctx.flags.workflow) } : undefined,
         group: inRun ? positiveInt(ctx.flags.group, "group") : undefined,
         allRuns: ctx.flags.allRuns === true,
@@ -664,6 +671,18 @@ function limitOf(o) {
         },
     };
 }
+/** The ask-only plan point's ask and where it came from: the run's frozen setting, else package.json. */
+function planAskOf(ctx) {
+    const inRun = ctx.flags.file !== undefined && ctx.flags.workflow !== undefined;
+    const frozen = inRun
+        ? frozenAskSetting(statusFile(ctx), String(ctx.flags.workflow), "build.plan")
+        : undefined;
+    const setting = frozen ?? askSetting(ctx.cwd, "build.plan");
+    return {
+        ask: setting.ask && !headlessRun(ctx.cwd),
+        limitsFrom: frozen ? "run" : "package.json",
+    };
+}
 /**
  * One more full allowance for a loop whose limit is used up, after the owner chose to go on:
  * appends the `allowance-granted` row and reports it. A value below the limit, or `ask` off,
@@ -837,7 +856,7 @@ export const countersCommand = {
                 {
                     name: "point",
                     type: "string",
-                    help: `ask point whose limit is the max: ${ASK_POINTS.join(" | ")}; with --file and --workflow, as the active run's workflow-started row froze it, else live from package.json`,
+                    help: `ask point whose limit is the max: ${ASK_POINTS.filter((p) => !isPlanAskPoint(p)).join(" | ")}; with --file and --workflow, as the active run's workflow-started row froze it, else live from package.json`,
                 },
                 { name: "continue", type: "string", help: "step to go to when value <= max" },
                 { name: "exceeded", type: "string", help: "step to go to when value > max" },
@@ -887,7 +906,7 @@ export const countersCommand = {
                     name: "point",
                     type: "string",
                     required: true,
-                    help: `the loop's ask point or escalate point: ${[...ASK_POINTS, ...ESCALATE_POINTS].join(" | ")}`,
+                    help: `the loop's ask point or escalate point: ${[...ASK_POINTS.filter((p) => !isPlanAskPoint(p)), ...ESCALATE_POINTS].join(" | ")}`,
                 },
             ],
             output: {
@@ -1035,12 +1054,12 @@ export const countersCommand = {
                 GROUP_FLAG,
             ],
             output: {
-                value: "the point's limit (with --point)",
+                value: "the point's limit (with --point; absent for build.plan, which only asks)",
                 ask: "the point's ask setting, false when headless (with --point)",
                 limitsFrom: "run (the active run's workflow-started row froze the limit) | package.json (with --point)",
                 grants: "with --point, --file and --workflow: allowance-granted rows for the point; value = allowance x (1 + grants)",
                 allowance: "with --point, --file and --workflow: one full allowance, the point's maxAttempts",
-                points: "every point's {ask, max} as set (without --point)",
+                points: "every point's {ask, max} as set; build.plan has {ask} only (without --point)",
             },
             run: (ctx) => {
                 const name = str(ctx.flags.point);
@@ -1048,6 +1067,10 @@ export const countersCommand = {
                     ctx.emit({ points: readBkitConfig(checkoutRoot(ctx.cwd)).asks });
                     return EXIT.OK;
                 }
+                if (isPlanAskPoint(askPoint(name))) {
+                    ctx.emit({ ...planAskOf(ctx) });
+                    return EXIT.OK;
+                }
                 const limit = pointLimit(ctx);
                 ctx.emit({ value: limit.max, ask: limit.ask, ...limit.out });
                 return EXIT.OK;
diff --git a/dist/commands/workflow/status.js b/dist/commands/workflow/status.js
index e7588cd16..898f4ecd4 100644
--- a/dist/commands/workflow/status.js
+++ b/dist/commands/workflow/status.js
@@ -6,7 +6,7 @@ import { BKIT_DEBUG_GATES } from "../../install/manifest.js";
 import { appendFrictionRow, journalEnabled, pauseFrictionRow } from "../../ledgers/journal.js";
 import { resolveGitSha } from "../../ledgers/telemetry.js";
 import { getPromptsRoot } from "../../shared/package-roots.js";
-import { readBkitConfig } from "../../shared/settings.js";
+import { isPlanAskPoint, readBkitConfig, } from "../../shared/settings.js";
 import { activeCheckRows, checkoutRoot, deriveFindingStatuses, evaluateStaleRejectedChecks, reviewVerdict, snapshotFindings, } from "./review-findings.js";
 import { activeDoneSteps, validateCiSelection, ciSelectionIdentity, appendLine, DIRECTED_ROW_TYPES, directedRowProblems, ENGINE_ROW_TYPES, fold, lastRun, parseStatusLines, repeatTests, runNumber, runOrStepField, statusTimestamp, tsCompare, } from "../../ledgers/status.js";
 import { CommandError, EXIT, git, parseJson, resolveActiveRun, statusLocation, worktreeFingerprint, writeInvocation, } from "../lib.js";
@@ -147,7 +147,6 @@ export function activeRunStart(file, workflow) {
         .sort((a, b) => tsCompare(a.at, b.at))
         .at(-1);
 }
-/** The point's limit as the active run froze it in its `workflow-started` row's `limits`. */
 export function frozenAskSetting(file, workflow, point) {
     const limits = activeRunStart(file, workflow)?.limits;
     const frozen = limits !== null && typeof limits === "object"
@@ -156,6 +155,8 @@ export function frozenAskSetting(file, workflow, point) {
     if (frozen === null || typeof frozen !== "object")
         return undefined;
     const { ask, max } = frozen;
+    if (isPlanAskPoint(point))
+        return typeof ask === "boolean" ? { ask } : undefined;
     return typeof ask === "boolean" && Number.isInteger(max) && max >= 0
         ? { ask, max: max }
         : undefined;
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 74081c3d8..f014dbe26 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -352,10 +352,10 @@ function decidedBy(row) {
 function stateAtBuild(row, read, planReview) {
     const file = str(row.file) ?? str(row.artifact) ?? "";
     if (file === "" || read(file) === null)
-        return "Needs your confirmation: ship asks.";
+        return "Not confirmed: ship reports it and defers it.";
     const item = decisionItems(read, file).find((i) => i.n === row.q);
     if (item === undefined)
-        return "Needs your confirmation: ship asks.";
+        return "Not confirmed: ship reports it and defers it.";
     if (isOwnerAccepted(item))
         return "Confirmed by you.";
     if (row.point === "build.plan" && row.q === 1 && planReview.ownerConfirmed)
@@ -364,7 +364,7 @@ function stateAtBuild(row, read, planReview) {
         return "Rejected by you.";
     if (!item.assumed && item.by === "owner" && item.decision !== null)
         return `Answered by you (${item.decision}); not confirmed.`;
-    return "Needs your confirmation: ship asks.";
+    return "Not confirmed: ship reports it and defers it.";
 }
 /** One line of `## Decisions Taken Without You` for a choice row. */
 function choiceLine(row, workflow, read, planReview) {
@@ -391,7 +391,7 @@ function choiceLine(row, workflow, read, planReview) {
         ? stateAtShip(row, read, planReview)
         : workflow === "build"
             ? stateAtBuild(row, read, planReview)
-            : "Needs your confirmation: ship asks.";
+            : "Not confirmed: ship reports it and defers it.";
     return `${base} ${state}${tail}`;
 }
 export function buildSummary(input) {
@@ -638,14 +638,14 @@ export function buildSummary(input) {
             decision: i.decision ?? "",
         }));
     });
-    // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship asks to confirm.
+    // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship reports it and defers it.
     const assumedItems = acceptItems.filter((a) => a.assumed);
     const assumed = assumedItems.map((a) => a.line);
     const accepted = acceptItems.filter((a) => !a.assumed).map((a) => a.line);
     if (accepted.length > 0)
         concerns.push(`${accepted.length} item(s) accepted at the Decision Pause`);
     if (assumed.length > 0)
-        concerns.push(`${assumed.length} item(s) accepted without the owner (assumed; ship asks to confirm)`);
+        concerns.push(`${assumed.length} item(s) accepted without the owner (assumed)`);
     // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
     const suppressedPlan = workflow === "ship" || workflow === "build"
         ? suppressedPlanReviewFiles(read, "", input.decisionFiles)
@@ -735,7 +735,7 @@ export function buildSummary(input) {
     const legacy = [
         ...assumedItems
             .filter((a) => !covered.has(`${a.rel}\0${a.n}`))
-            .map((a) => `- build Q${a.n} ${a.title}: taken as ${a.decision}. Needs your confirmation: ship asks. (\`${a.rel}\`)`),
+            .map((a) => `- build Q${a.n} ${a.title}: taken as ${a.decision}. Not confirmed: ship reports it and defers it. (\`${a.rel}\`)`),
         ...unconfirmedItems
             .filter((u) => !covered.has(`${u.rel}\0${u.item.n}`))
             .map((u) => `- build Q${u.item.n} ${u.item.title}: ${u.item.decision ?? "assumed"}. ${u.item.rejected ? "Rejected by you at ship" : "Not confirmed at ship"}; each is a needs-decision deferral. (\`${u.rel}\`)`),
diff --git a/dist/install/modules/core.js b/dist/install/modules/core.js
index cea532501..403b5c4a8 100644
--- a/dist/install/modules/core.js
+++ b/dist/install/modules/core.js
@@ -17,7 +17,7 @@ import { parseJson, readJsonFile } from "../../shared/json.js";
 import { compareSemver } from "../../shared/bkit-latest.js";
 import { readInstallingVersion } from "../../shared/package-json.js";
 import { detectDepUpdater } from "../../shared/dep-updater.js";
-import { ASK_POINTS, AUTO_COMPACT_WINDOW_MAX, AUTO_COMPACT_WINDOW_MIN, CONFIG_DEFAULTS, SEEDED_ESCALATE_DEFAULTS, ciWorkflowPath, limitKey, } from "../../shared/settings.js";
+import { ASK_POINTS, AUTO_COMPACT_WINDOW_MAX, AUTO_COMPACT_WINDOW_MIN, CONFIG_DEFAULTS, SEEDED_ESCALATE_DEFAULTS, ciWorkflowPath, isPlanAskPoint, limitKey, } from "../../shared/settings.js";
 import { CI_SCRIPT_UNITS } from "../../checks/after/ci-yml.js";
 import { getCoreRoot, getSharedRoot, getBkitDocsRoot, getTemplatesRoot, TEMPLATE_COPIES_DIR, } from "../../shared/package-roots.js";
 import { getInstallManifest, BKIT_GATE_SCRIPTS, BKIT_OPTIONAL_GATES, BKIT_PUSH_GATES, BKIT_GATE_CHANGED_SCRIPT, BKIT_LINT_FILE_SCRIPT, BKIT_TEST_FILE_SCRIPT, } from "../manifest.js";
@@ -498,8 +498,12 @@ function askBlocks(workflow) {
         const [owner, name] = point.split(".");
         if (owner !== workflow)
             continue;
-        const d = CONFIG_DEFAULTS.asks[point];
-        out[name] = { ask: d.ask, [limitKey(point)]: d.max };
+        out[name] = isPlanAskPoint(point)
+            ? { ask: CONFIG_DEFAULTS.asks[point].ask }
+            : {
+                ask: CONFIG_DEFAULTS.asks[point].ask,
+                [limitKey(point)]: CONFIG_DEFAULTS.asks[point].max,
+            };
     }
     return out;
 }
@@ -563,7 +567,7 @@ export const SEEDED_BKIT_DEFAULTS = {
             ...escalateBlock("plan"),
         },
         build: {
-            comments: `plan: confirm a plan nobody reviewed. verify: check each task group against the plan. holistic: check the whole feature. challenge: bug and security review. tests: full test run. For these, ask: true = ask you, false = take the recommendation; maxAttempts: rounds before the run asks or stops. publish.local: true = local builds push and open a PR, false = hold until /bkit-ship; publish.remote: cloud builds always publish, must stay true. ${ESCALATE_COMMENT}`,
+            comments: `plan: ask: true = ask you once whether to review the plan, false = go ahead and record it unreviewed; it has no round limit. verify: check each task group against the plan. holistic: check the whole feature. challenge: bug and security review. tests: full test run. For these, ask: true = ask you, false = take the recommendation; maxAttempts: rounds before the run asks or stops. publish.local: true = local builds push and open a PR, false = hold until /bkit-ship; publish.remote: cloud builds always publish, must stay true. ${ESCALATE_COMMENT}`,
             ...askBlocks("build"),
             publish: { remote: true, local: true },
             ...escalateBlock("build"),
diff --git a/dist/shared/settings.js b/dist/shared/settings.js
index 448388d29..8bb6b92d0 100644
--- a/dist/shared/settings.js
+++ b/dist/shared/settings.js
@@ -38,7 +38,9 @@ export const SEEDED_ESCALATE_DEFAULTS = {
     debug: { ask: true, maxEscalate: 2 },
     ship: { ask: true, maxEscalate: 2 },
 };
-/** The limit key a point's block holds. */
+/** Whether `point` is the ask-only plan-review point. */
+export const isPlanAskPoint = (point) => point === "build.plan";
+/** The limit key a loop point's block holds. */
 export const limitKey = (point) => point === "design.grill" ? "maxTurns" : "maxAttempts";
 /** Minimum accepted `bkit.providers.autoCompactWindow` token count. */
 export const AUTO_COMPACT_WINDOW_MIN = 100_000;
@@ -82,7 +84,7 @@ export const CONFIG_DEFAULTS = {
     // `.bkit/workflows.md` § Ask points.
     asks: {
         "design.grill": { ask: true, max: 6 },
-        "build.plan": { ask: true, max: 1 },
+        "build.plan": { ask: true },
         "build.verify": { ask: false, max: 2 },
         "build.holistic": { ask: false, max: 2 },
         "build.challenge": { ask: false, max: 2 },
@@ -201,6 +203,8 @@ export function invalidAskSettings(workflows) {
         const block = raw;
         if (block.ask !== undefined && typeof block.ask !== "boolean")
             bad.push(`${point}.ask`);
+        if (isPlanAskPoint(point))
+            continue;
         const key = limitKey(point);
         if (block[key] !== undefined && !validCap(block[key]))
             bad.push(`${point}.${key}`);
@@ -265,14 +269,16 @@ export function readEscalateSetting(root, workflow) {
 }
 /** Every ask point read from `bkit.workflows`; a missing or invalid key takes its default. */
 function askSettings(workflows) {
-    const out = {};
+    const out = { ...CONFIG_DEFAULTS.asks };
     for (const point of ASK_POINTS) {
         const block = record(askBlock(workflows, point));
+        const ask = typeof block.ask === "boolean" ? block.ask : CONFIG_DEFAULTS.asks[point].ask;
+        if (isPlanAskPoint(point)) {
+            out[point] = { ask };
+            continue;
+        }
         const limit = block[limitKey(point)];
-        out[point] = {
-            ask: typeof block.ask === "boolean" ? block.ask : CONFIG_DEFAULTS.asks[point].ask,
-            max: validCap(limit) ? limit : CONFIG_DEFAULTS.asks[point].max,
-        };
+        out[point] = { ask, max: validCap(limit) ? limit : CONFIG_DEFAULTS.asks[point].max };
     }
     return out;
 }
diff --git a/docs/capabilities.md b/docs/capabilities.md
index a91802531..a27605eb0 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -139,7 +139,7 @@ flowchart LR
   n_bkit_core_engine_commands -->|535| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|263| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|212| n_bkit_core_engine_shared
-  n_bkit_core_engine_checks -->|165| n_bkit_core_engine_shared
+  n_bkit_core_engine_checks -->|168| n_bkit_core_engine_shared
   n_bkit_core_engine_checks -->|105| n_bkit_core_engine_install
   n_bkit_core_engine_commands -->|100| n_bkit_core_engine_checks
   n_bkit_core_engine_install -->|66| n_bkit_core_engine_render
diff --git a/docs/data-schema.md b/docs/data-schema.md
index 8ef52f33c..5f653059f 100644
--- a/docs/data-schema.md
+++ b/docs/data-schema.md
@@ -41,7 +41,7 @@ flowchart LR
 | Status event `session` | String | No | The `session` event stores a fingerprint of the host and chat ID. Status logs live under `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`. |
 | Ledger `decided` | Optional `{by: owner\|agent, step, goal?}` | No | Decision rows only. The engine derives `by` from the verified `--invocation` writer (`owner` for an orchestrator step, `agent` for a subagent), and `ledgers append` refuses a decision row without `--invocation` and a supplied `by`. A row without `decided` stays valid and reads as a strong pointer of unknown origin. |
 | Status `decision-answer` `step`, `goal`, `evidence`, `why` | Optional number, optional strings | No | The `Decision order` step that picked the answer, the goal when step 6 decided, the checked `evidence` for a settle point (`design.questions` or `plan.questions`: repo `{path}:{line}`, active `docs/decisions.jsonl` key, `http(s)://` URL, `ladder:{rung}` or `goal:{name}`), and `why` (`settled` for settled open questions). Rows written earlier omit them. |
-| Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner or headless answers for `Question: PLAN_REVIEW` pauses. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
+| Status `decision-answer` `point: "build.plan"` | Optional string (`build.plan`) on `From: plan` pause rows | No | Records owner or headless answers for `Question: PLAN_REVIEW` pauses. The frozen `limits["build.plan"]` holds `ask` only; older rows that also saved `max` still give their `ask`. Only a folded row with `by: "owner"` and `assumed: false` counts a plan as reviewed (hand-ticked `[x]` plan checkboxes do not). |
 | Telemetry `outcome` `build.planReviewed` | Optional boolean | No | Recorded on build `outcome` rows in `.bkit/stats.jsonl` at close; `true` only when `hasOwnerPlanReview` sees an owner-confirmed `build.plan` row. Omitted on legacy rows. |
 | Status `decision-counts` `provenance` | Optional number | No | `1` marks a pause registered under the strict deciding-step rule. A row without it is a historical pause, read as written and never rewritten. |
 | Status `decision-ledger-append` `invocation`, `step`, `ledger`, `key`, `ts` | Strings and a number | One per invocation, key and `ts` | Engine-only link from a run to one appended decision revision; it holds no path or row body. It sits in the run's `status.jsonl`, so the summary reads it after the private invocation and operation receipts are gone. Ledger rows with no link are legacy: they stay readable and are not attributed to a run. |
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index f1b3196c6..ef3abd8b9 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1157,3 +1157,5 @@
 {"schema":3,"ts":1798118673380,"firstTs":1798118673380,"updates":1,"kind":"decision","key":"1073-host-limits-in-run-report-no-agent-friction-rows","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-apply-review","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1073","260-host-failures-write-friction","1073-oos-manage-engine-hooks-guards","1347","docs/plans/202612/1073-prepare-install-across-plan.md","docs/plans/202612/logs/1073-prepare-install-across/plan-review-1.md"],"summary":"/bkit-manage records a host limit in its run report on the parent issue and, through the live runs, in .bkit/providers.md § Smooth managed runs; it writes no .bkit/friction.jsonl row itself","description":"Decision 260-host-failures-write-friction (owner, 2026-12-04) says the manage engine's detectors (WORKER-UNBOUND, ARCHIVE-REFUSED, WORKER-GONE, WAKE-UNANSWERED) write the friction row and rejects a workflow instruction telling the agent to write one. The owner's 2026-12-23 scope revision of #1073 moved WS-9, which holds those detectors, out of #1073, and #1073's Out of Scope excludes monitoring infrastructure (deferral 1073-oos-manage-engine-hooks-guards, #1347). The workflow therefore names the missing capability and the next action in its report and never asks the agent to write a friction row; the detectors stay with #1347.","rationale":"Decision order step 2: 260-host-failures-write-friction stands, including its rejected alternative; the plan builds none of its engine and adds no agent-written row in its place.","alternatives":"Tell the manager to write friction rows by hand (the alternative the owner rejected); build the detectors in #1073 (excluded by the owner's scope revision).","status":"ACTIVE","decided":{"by":"agent","step":2}}
 {"schema":3,"ts":1798120716855,"firstTs":1798116336847,"updates":2,"kind":"decision","key":"1073-bkit-manage-non-step-workflow-on-existing-commands","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow"},"references":["1073","https://github.com/cbartens/bkit/issues/1073#issuecomment-8029419514","https://github.com/cbartens/bkit/issues/260#issuecomment-8025545253","1352","docs/plans/202612/1073-prepare-install-across-plan.md"],"summary":"/bkit-manage is a non-step workflow source like /bkit-auto: it calls only existing bkit verbs, takes no workflow lock, writes no status.jsonl, and points to .agents/rules.md § Manager Rules and .bkit/workflows.md § Managed-run ask-point authority instead of restating them","description":"`.bkit/core/workflows/bkit-manage.md` is adapted from the 24 December 2026 per-host manager prompts on #260 (shared text once, host text in host blocks) plus #260 rule 5 for landing and batch push. It resolves `{BKIT}` through `bkit repo info` in its first section, keeps the `active` marker, the run journal and the worker rules the prompt uses today, and lands code only through `/bkit-ship`. A local run checks at kickoff that local landing exists, briefs every worker with `publish=false`, pushes `dev` in batches and never switches to remote by itself. The router, `.bkit/workflows.md`, `.bkit/prompts.md` § Orchestrators and `.bkit/providers.md` register it.","alternatives":"A numbered step pipeline with a per-FID lock and status rows (needs new CLI workflow enums); restating the Manager Rules in the workflow header (two homes for one rule); keeping the hand-run squash landing until #924 ships (a landing routine of the manager's own, which the issue's success criteria exclude).","status":"ACTIVE","rationale":"answered by owner: everything lands through bkit-ship in either local or remote mode","decided":{"by":"owner"}}
 {"schema":3,"ts":1798120975120,"firstTs":1798118673380,"updates":2,"kind":"decision","key":"1073-host-limits-in-run-report-no-agent-friction-rows","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-close-workflow","subagent":"bkit-plan-update","modelSource":"unavailable"},"references":["1073","260-host-failures-write-friction","1073-oos-manage-engine-hooks-guards","1073-oos-owner-live-host-runs","1347","docs/plans/202612/1073-prepare-install-across-plan.md","docs/plans/202612/logs/1073-prepare-install-across/plan-review-1.md","docs/plans/202612/logs/1073-prepare-install-across/plan-answers-1.md"],"summary":"/bkit-manage records a host limit in its run report on the parent issue; it writes no .bkit/friction.jsonl row itself","description":"Decision 260-host-failures-write-friction (owner, 2026-12-04) says the manage engine's detectors (WORKER-UNBOUND, ARCHIVE-REFUSED, WORKER-GONE, WAKE-UNANSWERED) write the friction row and rejects a workflow instruction telling the agent to write one. The owner's 2026-12-23 scope revision of #1073 moved WS-9, which holds those detectors, out of #1073, and #1073's Out of Scope excludes monitoring infrastructure (deferral 1073-oos-manage-engine-hooks-guards, #1347). The workflow therefore names the missing capability and the next action in its report and never asks the agent to write a friction row; the detectors stay with #1347. The per-host status in .bkit/providers.md § Smooth managed runs is set by the owner's own live runs, which are outside #1073 (deferral 1073-oos-owner-live-host-runs).","rationale":"Decision order step 2: 260-host-failures-write-friction stands, including its rejected alternative; the plan builds none of its engine and adds no agent-written row in its place. The owner's answer to Q2 and Q5 removed the plan's live runs, so the plan no longer writes host limits into .bkit/providers.md.","alternatives":"Tell the manager to write friction rows by hand (the alternative the owner rejected); build the detectors in #1073 (excluded by the owner's scope revision).","status":"ACTIVE","decided":{"by":"agent","step":2}}
+{"schema":3,"ts":1798159608183,"firstTs":1793578579179,"updates":2,"kind":"decision","key":"801-unproven-tests-asked-once-at-end","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["#801",".bkit/core/engine/commands/workflow/tests.ts",".bkit/core/workflows/bkit-build.md","https://github.com/cbartens/bkit/issues/1335","https://github.com/cbartens/bkit/issues/1335#issuecomment-8033360010","docs/plans/202612/1335-plan-review-ignores-plan.md § Owner answers"],"status":"ACTIVE","summary":"A planned test with no proven red is no gap and stops nothing mid-run: `tests green` lists it as `unproven`, and build Step 15 asks the owner once about all of them (Accept writes a `TEST EXCEPTION`); headless records Accept (assumed), which ship reports and defers without asking","rationale":"Batch at end, answered by owner on #801: asking once keeps the run moving and loses nothing, because the exception is still the owner's. Ship revision answered by owner in the manager chat on 24 Dec 2026, relayed by the manager: \"Q116 - A, everything lands through bkit-ship in either local or remote mode\" (https://github.com/cbartens/bkit/issues/1335#issuecomment-8033360010). Task 3 of the #1335 plan removes ship confirmation of assumed accepts; ship lists each open item and writes a needs-decision deferral without asking.","alternatives":"keep `no-red` as a mid-run hard blocker; let gaps-remediate re-invoke the tests step; keep ship asking the owner to confirm an assumed Accept","decided":{"by":"owner","step":2}}
+{"schema":3,"ts":1798159608187,"firstTs":1794352820294,"updates":3,"kind":"decision","key":"914-changed-tests-asked-once-at-step-15","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"references":["914","https://github.com/cbartens/bkit/issues/914","docs/plans/202611/914-build-planned-test-plan.md § Open Questions & Assumptions Q2, Q3",".bkit/core/workflows/bkit-build.md","https://github.com/cbartens/bkit/issues/1335","https://github.com/cbartens/bkit/issues/1335#issuecomment-8033360010","docs/plans/202612/1335-plan-review-ignores-plan.md § Owner answers"],"status":"ACTIVE","summary":"`tests green` lists each planned test a code step changed as `changed`, and build asks the owner about them once at a `Question: CHANGED_TESTS` Decision Pause before the `UNPROVEN` one, recording an owner Accept in docs/decisions.jsonl and a headless Accept as assumed, which ship reports and defers without asking.","rationale":"It mirrors the UNPROVEN ask-once pause, keeps a headless run going with an assumed accept, and records an owner Accept in the decisions ledger rather than as a TEST EXCEPTION, which is the wrong record for a changed test. Ship revision answered by owner in the manager chat on 24 Dec 2026, relayed by the manager: \"Q116 - A, everything lands through bkit-ship in either local or remote mode\" (https://github.com/cbartens/bkit/issues/1335#issuecomment-8033360010). Task 3 of the #1335 plan removes ship confirmation of assumed accepts; ship lists each open item and writes a needs-decision deferral without asking.","alternatives":"fold the items into the UNPROVEN pause; raise a gap at the group's verify; options Accept / Fix now / Stop; keep ship asking the owner to confirm an assumed Accept","decided":{"by":"owner","step":2}}
diff --git a/docs/observability.md b/docs/observability.md
index e7505165c..58113d4e2 100644
--- a/docs/observability.md
+++ b/docs/observability.md
@@ -39,7 +39,7 @@ flowchart LR

<!-- prettier-ignore -->
 | Signal | Producer | Where to read it |
 | --- | --- | --- |
 | Command result and exit code | CLI dispatcher | Standard output carries the result. Standard error carries diagnostics. |
-| Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. |
+| Workflow steps, engine calls, corrections and CI handoff | Workflow commands | The feature's `status.jsonl` and close summary. Ship and local landing report every unconfirmed assumed accept there and in a `needs-decision` deferral; neither waits for an answer. |
 | Compaction recommendation (`compaction-advice`) | `bkit steps finish` | The feature's `status.jsonl`, step progress line and tracker comment; unreadable and fail-open diagnostics on stderr (`[bkit-steps]`). |
 | Compaction close counts & mid-step flag | `bkit workflows close` and `bkit stats` | `outcome.context` (`windowCrossedAdvised`, `windowCrossedUnadvised`, `sizeUnreadable`) in `.bkit/stats.jsonl`, `### Compaction recommendations` and the `> 1/5` mid-step hook decision flag in `bkit stats`, and undelivered-advice warnings on stderr (`[bkit-workflows]`). |
 | Compliance, counters, outcomes and completeness | Grader and workflow close | `.bkit/stats.jsonl` and the project stats report. |
diff --git a/docs/testing.md b/docs/testing.md
index b07b226bf..326343f5a 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -804,7 +804,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Unit (markdown-invariant) | Every owner question lists lettered options with effects, a Recommended line and a Default line; Debug's Loop Question is checked on the lines `bkit decisions counts --loop=fix\|soak` prints. |
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
-| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager. |
+| `.bkit/core/engine/audits/workflows/ask-point-authority.test.ts` | Unit (markdown-invariant) | Managed-run ask-point authority parity: validates the canonical four-group table in `.bkit/core/.bkit/workflows.md` (unique `Point` keys, valid Group `1-4` values, consumer-clean prose) and its rendered `.bkit/workflows.md` mirror, maps every `ASK_POINTS` entry, workflow wait or pause, and ask-bearing `.agents/rules.md` bullet (or content-guarded non-ask allowlist entry) to a classified row, verifies active managed-run scoping on Group 2 and Group 3 rules and `owner\|manager` on paired build and debug prompt clauses, and asserts Group 4 rules and prompt clauses never delegate authority to the manager. The plan review is owner-only only while the saved `ask` is true and the run is not headless, and ship and local landing report assumed accepts without a confirmation row. |
 | `.bkit/core/engine/audits/workflows/sensitive-files.test.ts` | Unit (markdown-invariant) | The `Sensitive files` rule in build and debug: build prompts (`plan-tasks`, `plan-gaps-remediate`, `plan-tests`) log an unnamed sensitive-file change `BLOCKED` against the plan's `Sensitive-file changes` list (with `Fix now` bound to `owner`, `fixTask`, file, rule, and approved change) and `plan-convert` resets unconfirmed lists to `None`; the build Decision Pause titles task-owned gaps with `Task {N}`, asks with `Recommended: none`, keeps blocked unticked tasks in place on `Fix now`, and routes Step 14 `TESTS_LOOP` sensitive-file blocks using the latest remediation/diagnosis logs; debug asks `**Q1 — Sensitive file:**` between Steps 6 and 7 (after the soak switch, and on resume only after exit-4/`CI_GENERATION` checks) and before Step 8 soak `steps finish`, routing headless on `RUNTIME_HEADLESS`, re-asking unknown replies, scoping approval to file and change, starting soak with none, and stopping with a handover, never the Failure Path; `reproduce` carries the rule |
 
 ### Deterministic bookkeeping test coverage
@@ -1040,7 +1040,7 @@ Live provider probes are opt-in and use disposable issues or tickets under an ex

<!-- prettier-ignore -->
 | File | Tier | Scope |
 | --- | --- | --- |
 | `commands/workflow/roadmap.test.ts` | Unit (real fixture ledgers) | Ledger projection under `tracker: none`; deterministic / idempotent regenerate; status projection incl. `ABANDONED` hidden; fail-open exit 0 (malformed line skips only its row; absent ledger bootstraps; unwritable board left as-is); consumer text byte-unchanged; duplicate-line collapse; `## Shipped` capped at 10; marker repair; no tracker block rendered. |
-| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Integration | Ship Step 6 `roadmap feature --strict` line run verbatim: the `SHIPPED` row lands in the worktree ledger; an unwritable ledger or a crashed command stops the step. Deferred landing of a held build: the no-PR push and `prs open` against `dev`, then the CI gate and the head-pinned merge. Choices taken without the owner, headless through `dist/cli.js` (`BKIT_RUNTIME=GITHUB_ACTION`): the build apply, debug record and design `--from-grill` lines end in summaries listing every choice, the comment body and the final message carry the same section, ship rolls up a design grill assumption and a build assumed accept, an agent decision row is appended with `--invocation`, gets `decided.by` `agent` with its step and goal in `docs/decisions.jsonl`, and is listed in its own run summary, the built `ledgers query --ledger=decisions --key=csv-over-json` returns that row with `decided` by `agent`, step 6 and goal `Fewer tokens`, and a pre-change status file still summarises. |
+| `.bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts` | Integration | Ship Step 6 `roadmap feature --strict` line run verbatim: the `SHIPPED` row lands in the worktree ledger; an unwritable ledger or a crashed command stops the step. Deferred landing of a held build: the no-PR push and `prs open` against `dev`, then the CI gate and the head-pinned merge. Choices taken without the owner, headless through `dist/cli.js` (`BKIT_RUNTIME=GITHUB_ACTION`): the build apply, debug record and design `--from-grill` lines end in summaries listing every choice, the comment body and the final message carry the same section, ship rolls up a design grill assumption and a build assumed accept, an agent decision row is appended with `--invocation`, gets `decided.by` `agent` with its step and goal in `docs/decisions.jsonl`, and is listed in its own run summary, the built `ledgers query --ledger=decisions --key=csv-over-json` returns that row with `decided` by `agent`, step 6 and goal `Fewer tokens`, and a pre-change status file still summarises. Session ship lists every pending assumed item, asks nothing, and writes one keyed `needs-decision` deferral each (repeat runs add no duplicates, an empty list writes nothing, a failed deferral stops at the Failure Path). |
 
 ### Compliance grader test coverage
 
diff --git a/package.json b/package.json
index b1e5cd581..6eaf25748 100644
--- a/package.json
+++ b/package.json
@@ -199,7 +199,7 @@
         }
       },
       "build": {
-        "comments": "plan: confirm a plan nobody reviewed. verify: check each task group against the plan. holistic: check the whole feature. challenge: bug and security review. tests: full test run. For these, ask: true = ask you, false = take the recommendation; maxAttempts: rounds before the run asks or stops. publish.local: true = local builds push and open a PR, false = hold until /bkit-ship; publish.remote: cloud builds always publish, must stay true. escalate: manager session unsticking a run; maxEscalate: times per run, 0 = never; ask: at that limit, true = ask you, false = fail the run.",
+        "comments": "plan: ask: true = ask you once whether to review the plan, false = go ahead and record it unreviewed; it has no round limit. verify: check each task group against the plan. holistic: check the whole feature. challenge: bug and security review. tests: full test run. For these, ask: true = ask you, false = take the recommendation; maxAttempts: rounds before the run asks or stops. publish.local: true = local builds push and open a PR, false = hold until /bkit-ship; publish.remote: cloud builds always publish, must stay true. escalate: manager session unsticking a run; maxEscalate: times per run, 0 = never; ask: at that limit, true = ask you, false = fail the run.",
         "plan": {
           "ask": true,
           "maxAttempts": 1
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index c9bb47a23..d661ecb4f 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -1,6 +1,6 @@
 {
   "rules": {
-    "ceiling": 5751,
+    "ceiling": 5745,
     "reason": "add Manager Rules and move the worker rules (1304)"
   },
   "prompts": {
@@ -8,7 +8,7 @@
     "reason": "#1238 plan and design reviews on shared findings engine"
   },
   "workflows": {
-    "ceiling": 58512,
+    "ceiling": 58207,
     "reason": "#1238 task 21 quotes the design spike evidence file (+5 words)"
   }
 }
