diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index e67c1799c..7a9c71e00 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -226,7 +226,7 @@ An unconfigured host keeps its wait mechanism.
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
@@ -402,7 +402,7 @@ An unconfigured host keeps its wait mechanism.
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
@@ -845,7 +845,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left, so the owner decides the open gaps.
+    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
 12. **Else** → **Failure Path**.
 
@@ -948,7 +948,7 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
-This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop counted across the run against `build.holistic.maxAttempts` without resetting, while unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
    ```bash
@@ -1310,7 +1310,7 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
 
-This block appends the roadmap row in the worktree only, closes and commits the run with `ending: held` and `publish: false`, posts its telemetry, report and artifact links, and releases the lock. It pushes nothing:
+This block closes the run in the worktree only and releases the lock. It pushes nothing:
 
 ```bash
 "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=build --fid={FID} >/dev/null || exit 1
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 8ff92ad53..e24b71bb9 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -121,16 +121,29 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 ## 🤖 Loop Question
 
-1. **If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
-2. Read the loop's progress:
+1. Read the loop's progress:
+
    ```bash
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
-   **If** exit non-zero → **Failure Path**.
+
+   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+   ```bash
+   set -- --point=debug.soak --question="Q1 — Soak"
+   if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+   if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   ```
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
    - The question — first match wins:
      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -166,7 +179,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-   Then push the record to the remote, never to a branch that has an open PR:
+   Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
    ```
@@ -180,6 +193,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 ### 🔒 Gate — Loop Question
 
 - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
 - [ ] Stop wrote a handover and released the lock
@@ -335,7 +349,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → the validated selection explicitly chooses local discovery or proves no red run; clear the held CI identity.
    - **If** exit 80 → use the existing mapped metadata/jobs read fallback, retaining the printed request identity, exact repository, attempt, workflow and commit. Write its normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`; rerun the same `runs locate` command with `--evidence-file="{OUTBOX}/ci-evidence.json"`. Record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word (it names the ambiguous references, the branch conflict such as `Supply branch={x} in its checkout`, or the unavailable evidence and its reference):
+   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word:
      - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
      - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
      - `Recommended: none — only you know which run you meant`.
@@ -352,7 +366,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --ci-selection-file="{CI_SELECTION_FILE}" >/dev/null || exit 1
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro. A changed generation restarts at Step 3 regardless of older fix or context rows.
+   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
 5. Record the runtime and the run's modes, then finish:
    ```bash
    "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
@@ -429,7 +443,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
@@ -460,7 +474,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
      ```bash
      "{BKIT}" context fetch --idx={IDX} --script="docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh" --fid={FID} --month={YYYYMM} --file="{STATUS}" --ci-selection-file="{CI_SELECTION_FILE}"
      ```
-   Narrate each block's outcome (`outcome`) separately, and always note the blocks with fetch issues.
+   Narrate each block's `outcome` separately, naming the blocks with fetch issues.
    With selected CI, adapt legacy blocks only in this temporary script to honor all selection pins and emit the identity receipt plus complete nonempty logs. A mapped fallback writes normalized metadata/job/log evidence through the same `context fetch` validator. Require `outcome: checked` for the selected CI block collected in this generation; unchecked, skipped, missing, partial or mismatched CI evidence → **Failure Path** before diagnosis. Older context artifacts cannot satisfy this check.
 3. Confirm the current Step 3 artifact. When `TEST_SOURCE` = ci, narrate the selected identity and that no local gate executed; do not label it local output. Otherwise confirm the local-test artifact. Do not re-run the tests here:
    - **If** `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md` is non-empty → narrate `[bkit-debug] local test output CHECKED — captured by Step 3`.
diff --git a/.agents/plugins/bkit/skills/bkit-design/SKILL.md b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
index 3834a193b..e3c27af79 100644
--- a/.agents/plugins/bkit/skills/bkit-design/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-design/SKILL.md
@@ -211,7 +211,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 
 ## 🤖 Step 3 — Grill
 
-1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`) with `counters max`.
+1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`):
    ```bash
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=design
    "{BKIT}" counters max --point=design.grill --file="{STATUS}" --workflow=design
@@ -240,7 +240,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
      - State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
    - Look up facts in the repo, docs and tools, and never ask the owner for them. Pending lookups hold back only the questions that depend on them.
    - Decide nothing on the owner's behalf.
-   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the whole round counts as the single turn of `GRILL_TURNS` it replaces.
+   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the round still counts as one turn of `GRILL_TURNS`.
    - Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=grill >/dev/null || exit 1
@@ -278,6 +278,9 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
+     ```bash
+     "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.grill --from-grill=docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md >/dev/null || exit 1
+     ```
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
@@ -296,6 +299,7 @@ description: "Design Feature — Autonomous design phase (Antigravity)"
 - [ ] Interview held
 - [ ] Grill decisions appended
 - [ ] Draft acceptance scenario recorded
+- [ ] Assumed answers recorded (`decisions record`)
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index c8f17dc58..bae882438 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -175,7 +175,7 @@ description: "Ship Feature — Autonomous merge and archive (Antigravity)"
    cd "{WORKTREE_PATH}" && "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
    ```
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
+   Open the run and record the runtime:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
@@ -489,7 +489,7 @@ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failur
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
    ```
-   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. The invocation, its operations and receipts live in the book-root status file (`{STATUS}` under `$BOOK_ROOT`), so a resumed ship run reuses them:
+   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
    ```bash
    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
    ```
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index ba2e02c90..b052650c8 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -227,7 +227,7 @@ An unconfigured host keeps its wait mechanism.
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
@@ -403,7 +403,7 @@ An unconfigured host keeps its wait mechanism.
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
@@ -846,7 +846,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left, so the owner decides the open gaps.
+    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
 12. **Else** → **Failure Path**.
 
@@ -949,7 +949,7 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
-This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop counted across the run against `build.holistic.maxAttempts` without resetting, while unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
    ```bash
@@ -1311,7 +1311,7 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
 
-This block appends the roadmap row in the worktree only, closes and commits the run with `ending: held` and `publish: false`, posts its telemetry, report and artifact links, and releases the lock. It pushes nothing:
+This block closes the run in the worktree only and releases the lock. It pushes nothing:
 
 ```bash
 "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=build --fid={FID} >/dev/null || exit 1
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index a76bb4226..32e68f454 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -122,16 +122,29 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 ## 🤖 Loop Question
 
-1. **If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
-2. Read the loop's progress:
+1. Read the loop's progress:
+
    ```bash
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
-   **If** exit non-zero → **Failure Path**.
+
+   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+   ```bash
+   set -- --point=debug.soak --question="Q1 — Soak"
+   if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+   if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   ```
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
    - The question — first match wins:
      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -167,7 +180,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-   Then push the record to the remote, never to a branch that has an open PR:
+   Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
    ```
@@ -181,6 +194,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 ### 🔒 Gate — Loop Question
 
 - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
 - [ ] Stop wrote a handover and released the lock
@@ -336,7 +350,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → the validated selection explicitly chooses local discovery or proves no red run; clear the held CI identity.
    - **If** exit 80 → use the existing mapped metadata/jobs read fallback, retaining the printed request identity, exact repository, attempt, workflow and commit. Write its normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`; rerun the same `runs locate` command with `--evidence-file="{OUTBOX}/ci-evidence.json"`. Record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word (it names the ambiguous references, the branch conflict such as `Supply branch={x} in its checkout`, or the unavailable evidence and its reference):
+   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word:
      - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
      - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
      - `Recommended: none — only you know which run you meant`.
@@ -353,7 +367,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --ci-selection-file="{CI_SELECTION_FILE}" >/dev/null || exit 1
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro. A changed generation restarts at Step 3 regardless of older fix or context rows.
+   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
 5. Record the runtime and the run's modes, then finish:
    ```bash
    "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
@@ -430,7 +444,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
@@ -461,7 +475,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
      ```bash
      "{BKIT}" context fetch --idx={IDX} --script="docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh" --fid={FID} --month={YYYYMM} --file="{STATUS}" --ci-selection-file="{CI_SELECTION_FILE}"
      ```
-   Narrate each block's outcome (`outcome`) separately, and always note the blocks with fetch issues.
+   Narrate each block's `outcome` separately, naming the blocks with fetch issues.
    With selected CI, adapt legacy blocks only in this temporary script to honor all selection pins and emit the identity receipt plus complete nonempty logs. A mapped fallback writes normalized metadata/job/log evidence through the same `context fetch` validator. Require `outcome: checked` for the selected CI block collected in this generation; unchecked, skipped, missing, partial or mismatched CI evidence → **Failure Path** before diagnosis. Older context artifacts cannot satisfy this check.
 3. Confirm the current Step 3 artifact. When `TEST_SOURCE` = ci, narrate the selected identity and that no local gate executed; do not label it local output. Otherwise confirm the local-test artifact. Do not re-run the tests here:
    - **If** `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md` is non-empty → narrate `[bkit-debug] local test output CHECKED — captured by Step 3`.
diff --git a/.agents/skills/bkit-design/SKILL.md b/.agents/skills/bkit-design/SKILL.md
index 6a41a78fd..e09d42b71 100644
--- a/.agents/skills/bkit-design/SKILL.md
+++ b/.agents/skills/bkit-design/SKILL.md
@@ -212,7 +212,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 
 ## 🤖 Step 3 — Grill
 
-1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`) with `counters max`.
+1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`):
    ```bash
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=design
    "{BKIT}" counters max --point=design.grill --file="{STATUS}" --workflow=design
@@ -241,7 +241,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
      - State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
    - Look up facts in the repo, docs and tools, and never ask the owner for them. Pending lookups hold back only the questions that depend on them.
    - Decide nothing on the owner's behalf.
-   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the whole round counts as the single turn of `GRILL_TURNS` it replaces.
+   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the round still counts as one turn of `GRILL_TURNS`.
    - Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=grill >/dev/null || exit 1
@@ -279,6 +279,9 @@ description: "Design Feature — Autonomous design phase (Codex)"
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
+     ```bash
+     "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.grill --from-grill=docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md >/dev/null || exit 1
+     ```
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
@@ -297,6 +300,7 @@ description: "Design Feature — Autonomous design phase (Codex)"
 - [ ] Interview held
 - [ ] Grill decisions appended
 - [ ] Draft acceptance scenario recorded
+- [ ] Assumed answers recorded (`decisions record`)
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index d7fcbf4a2..1acb80040 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -177,7 +177,7 @@ description: "Ship Feature — Autonomous merge and archive (Codex)"
    "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
    ```
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
+   Open the run and record the runtime:
    ```bash
    "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
@@ -491,7 +491,7 @@ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failur
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
    ```
-   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. The invocation, its operations and receipts live in the book-root status file (`{STATUS}` under `$BOOK_ROOT`), so a resumed ship run reuses them:
+   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
    ```bash
    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
    ```
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index 36b629078..c04928191 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -12,6 +12,8 @@ import * as fs from "node:fs";
 import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
+import { ASK_POINTS } from "../../shared/settings";
+
 const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const WORKFLOWS_DIR = path.join(REPO_ROOT, ".bkit/core/workflows");
 const REASONS = new Set(["decision", "grill", "draft", "loop", "foreign-path", "assumed", "merge"]);
@@ -90,3 +92,174 @@ describe("a wait before the run's status file exists", () => {
     }
   });
 });
+
+describe("every ask point records the choice it takes without asking", () => {
+  const lines = (name: string) => workflows.find((w) => w.name === name)!.content.split("\n");
+  const indent = (l: string) => l.length - l.trimStart().length;
+  /** The lines of the section that opens on `heading`, up to the next `## ` heading. */
+  const section = (name: string, heading: RegExp) => {
+    const all = lines(name);
+    const start = all.findIndex((l) => /^## /.test(l) && heading.test(l));
+    expect(start, `no section ${heading} in ${name}`).toBeGreaterThanOrEqual(0);
+    const rest = all.slice(start + 1);
+    const end = rest.findIndex((l) => /^## /.test(l));
+    return end < 0 ? rest : rest.slice(0, end);
+  };
+  const loopQuestion = () => section("bkit-debug.md", /Loop Question/);
+  const LOOP_RECORD = /"\{BKIT\}" decisions record .*--chose="B\) Try again"/;
+  const FIX_POINT_LINE =
+    /^\s*if \[ "\{LOOP_POINT\}" = "fix" \]; then set -- --point=debug\.fix --question="Q1 — Fix"; fi$/;
+  const SOAK_POINT_LINE = /^\s*set -- --point=debug\.soak --question="Q1 — Soak"$/;
+  const ARTIFACT_LINE =
+    /^\s*if \[ -n "\{LOOP_ARTIFACT\}" \]; then set -- "\$@" --artifact="\{LOOP_ARTIFACT\}"; fi$/;
+
+  /**
+   * How each point leaves its record: the workflow's line that writes it, or `null` for
+   * `ship.merge`, which goes only to the Failure Path.
+   */
+  const RECORD_LINE: Record<(typeof ASK_POINTS)[number], { file: string; line: RegExp } | null> = {
+    "design.grill": { file: "bkit-design.md", line: /decisions record .*--from-grill=/ },
+    "build.verify": {
+      file: "bkit-build.md",
+      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+    },
+    "build.holistic": {
+      file: "bkit-build.md",
+      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+    },
+    "build.challenge": {
+      file: "bkit-build.md",
+      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+    },
+    "build.tests": {
+      file: "bkit-build.md",
+      line: /decisions apply --by=headless .*--point=\{PAUSE_POINT\}/,
+    },
+    "debug.fix": { file: "bkit-debug.md", line: FIX_POINT_LINE },
+    "debug.soak": { file: "bkit-debug.md", line: SOAK_POINT_LINE },
+    "ship.merge": null,
+  };
+
+  it("bkit-build.md passes its ask point to decisions apply --by=headless", () => {
+    const apply = lines("bkit-build.md").filter((l) =>
+      /"\{BKIT\}" decisions apply --by=headless --file=/.test(l),
+    );
+    expect(apply.length).toBeGreaterThan(0);
+    for (const l of apply) expect(l).toContain("--point={PAUSE_POINT}");
+  });
+
+  const RECORD_CMD = '"{BKIT}" decisions record';
+  const recordLines = (body: string[]) => body.filter((l) => l.includes(RECORD_CMD));
+
+  it("bkit-debug.md records an ask-off Loop Question choice before it narrates", () => {
+    const body = loopQuestion();
+    const records = recordLines(body);
+    expect(records, "exactly one decisions record per choice").toHaveLength(1);
+    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
+    expect(body[recordAt]).toMatch(LOOP_RECORD);
+    expect(body[recordAt]).toContain('--reason="{LOOP_TREND_LINE}"');
+    expect(body[recordAt]).toContain('"$@"');
+    expect(body[recordAt]).not.toMatch(/--artifact=\{LOOP_ARTIFACT\}/);
+    const fixAt = body.findIndex((l) => FIX_POINT_LINE.test(l));
+    const soakAt = body.findIndex((l) => SOAK_POINT_LINE.test(l));
+    const artifactAt = body.findIndex((l) => ARTIFACT_LINE.test(l));
+    expect(soakAt, "no soak set -- line").toBeGreaterThanOrEqual(0);
+    expect(fixAt, "no fix set -- line").toBeGreaterThan(soakAt);
+    expect(artifactAt, "no quoted optional --artifact line").toBeGreaterThan(fixAt);
+    expect(recordAt).toBeGreaterThan(artifactAt);
+    const narrateAt = body.findIndex((l) => l.includes("taken without asking"));
+    expect(narrateAt).toBeGreaterThanOrEqual(0);
+    expect(recordAt).toBeLessThan(narrateAt);
+    const askAt = body.findIndex((l) => /^3\. Ask the owner/.test(l));
+    expect(askAt).toBeGreaterThanOrEqual(0);
+    expect(recordAt).toBeLessThan(askAt);
+  });
+
+  it("bkit-debug.md records on the would-have-asked branch and never on a routine continue", () => {
+    const body = loopQuestion();
+    const routineAt = body.findIndex((l) => /`LOOP_LIMIT` is not held/.test(l));
+    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
+    expect(routineAt).toBeGreaterThanOrEqual(0);
+    expect(recordAt, "no record line in the Loop Question").toBeGreaterThanOrEqual(0);
+    expect(body[routineAt]).not.toContain("decisions record");
+    expect(body[routineAt]).toContain("`LOOP_ROUTINE` = true");
+    expect(recordAt).toBeGreaterThan(routineAt);
+    const guardAt = body.findIndex((l) =>
+      /`LOOP_ASK` = false \*\*and\*\* `LOOP_ROUTINE` is not held → record the choice/.test(l),
+    );
+    expect(guardAt, "no not-routine guard arm above the record").toBeGreaterThanOrEqual(0);
+    expect(guardAt).toBeLessThan(recordAt);
+    expect(body.slice(guardAt + 1, recordAt).some((l) => /^\s*```bash/.test(l))).toBe(true);
+    const askAt = body.findIndex((l) => /^3\. Ask the owner/.test(l));
+    expect(recordAt).toBeLessThan(askAt);
+  });
+
+  it("bkit-debug.md records the choice when the progress read fails", () => {
+    const body = loopQuestion();
+    const failed = body.filter((l) => /exit non-zero/.test(l));
+    const askOff = failed.filter((l) => /`LOOP_ASK` = false/.test(l));
+    expect(askOff, "no exit non-zero, LOOP_ASK = false arm").toHaveLength(1);
+    expect(askOff[0]).not.toContain("Failure Path");
+    expect(askOff[0]).toContain("`LOOP_TREND_LINE` = `progress could not be read`");
+    expect(askOff[0]).toMatch(/→ step 2\.?$/);
+    const askOn = failed.filter((l) => /`LOOP_ASK` = true/.test(l));
+    expect(askOn).toHaveLength(1);
+    expect(askOn[0]).toContain("Failure Path");
+    expect(
+      recordLines(body),
+      "one record per choice, no second record on the failed read",
+    ).toHaveLength(1);
+    const readAt = body.findIndex((l) => l === askOff[0]);
+    const recordAt = body.findIndex((l) => l.includes(RECORD_CMD));
+    expect(readAt).toBeLessThan(recordAt);
+  });
+
+  it("bkit-design.md records its assumed grill answers only when nobody was asked", () => {
+    const all = lines("bkit-design.md");
+    const bulletAt = all.findIndex((l) => /^\s*- \*\*If\*\* nobody was asked →/.test(l));
+    expect(bulletAt).toBeGreaterThanOrEqual(0);
+    const after = all.slice(bulletAt + 1).findIndex((l) => l.includes("--from-grill"));
+    expect(after, "no `--from-grill` line after the bullet").toBeGreaterThanOrEqual(0);
+    const recordAt = bulletAt + 1 + after;
+    expect(all[recordAt]).toContain("decisions record");
+    const bulletIndent = indent(all[bulletAt]!);
+    for (const l of all.slice(bulletAt + 1, recordAt + 1).filter((x) => x.trim() !== ""))
+      expect(indent(l), `not nested under the bullet: ${l}`).toBeGreaterThan(bulletIndent);
+  });
+
+  /** Each point of `points` without an entry in `classified`, as a violation line. */
+  const unclassified = (points: readonly string[], classified: Record<string, unknown>) =>
+    points.filter((p) => !(p in classified)).map((p) => `${p} has no record classification`);
+
+  it("classifies every ASK_POINTS entry", () => {
+    expect(unclassified(ASK_POINTS, RECORD_LINE)).toEqual([]);
+  });
+
+  it("RED-PROOF: a synthetic point list with an unclassified point fires", () => {
+    expect(unclassified([...ASK_POINTS, "build.synthetic"], RECORD_LINE)).toEqual([
+      "build.synthetic has no record classification",
+    ]);
+  });
+
+  it("ship.merge goes only to the Failure Path", () => {
+    const ship = lines("bkit-ship.md");
+    const asks = ship.map((l, i) => ({ l, i })).filter(({ l }) => /`MERGE_ASK` = true/.test(l));
+    expect(asks.length).toBeGreaterThan(0);
+    for (const { i } of asks)
+      expect(ship[i + 1], `bkit-ship.md:${i + 2}`).toContain("**Failure Path**");
+    expect(ship.filter((l) => l.includes("taken without asking"))).toEqual([]);
+  });
+
+  it("finds the record line of every classified point (not vacuous)", () => {
+    expect(Object.keys(RECORD_LINE).sort()).toEqual([...ASK_POINTS].sort());
+    const recorded = ASK_POINTS.filter((p) => RECORD_LINE[p] !== null);
+    expect(recorded.length).toBeGreaterThan(0);
+    for (const point of recorded) {
+      const { file, line } = RECORD_LINE[point]!;
+      expect(
+        lines(file).some((l) => line.test(l)),
+        `${point}: no record line matching ${line} in ${file}`,
+      ).toBe(true);
+    }
+  });
+});
diff --git a/.bkit/core/engine/checks/status-holes.test.ts b/.bkit/core/engine/checks/status-holes.test.ts
index 2937d3af8..6d0564d2f 100644
--- a/.bkit/core/engine/checks/status-holes.test.ts
+++ b/.bkit/core/engine/checks/status-holes.test.ts
@@ -149,6 +149,16 @@ describe("source derivation", () => {
     expect([...SHIP_STEP_ORDER]).toEqual(tableKeys("ship"));
   });
 
+  it("puts the design grill record call on a branch arm", () => {
+    const design = deriveContract(flowMd("design"), "design");
+    const records = design.steps
+      .flatMap((s) => s.calls)
+      .filter((c) => c.noun === "decisions")
+      .filter((c) => c.verb === "record");
+    expect(records.length).toBeGreaterThan(0);
+    for (const call of records) expect(call.branch).toBe(true);
+  });
+
   it("reports table drift without failing", () => {
     const md = ["## 🧠 Step 1 — Start Workflow", '"{BKIT}" steps done --step=ship-invented'].join(
       "\n",
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index bc985e446..bcce4c94e 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -3,6 +3,7 @@ import * as path from "node:path";
 import { describe, expect, it } from "vitest";
 
 import { FENCE_CLOSE, FENCE_INSTRUCTION_LINES, FENCE_OPEN } from "./context";
+import { decisionItems } from "./open-decision";
 import { buildSummary, NEXT_STEP, refOf, type SummaryInput } from "./summary";
 
 /** A `read` that serves these files and nothing else. */
@@ -2640,3 +2641,354 @@ describe("buildSummary", () => {
     });
   });
 });
+
+describe("buildSummary", () => {
+  const LOG = "docs/plans/202611/logs/412-export-csv";
+  const DEC = `${LOG}/build-decision-1-1.md`;
+  const GRILL = `${LOG}/design-grill-1.md`;
+  const SECTION = "## Decisions Taken Without You";
+  const donePlan = [
+    "<!-- bkit:group 1 start -->",
+    "### GROUP 1: Do",
+    "<!-- bkit:task 1 start -->",
+    "- [x] **TASK 1:** Do.",
+    "  - **DONE WHEN:** d.",
+    "  - **TEST FIRST:**",
+    "    - `a.test.ts` `t1`",
+    "<!-- bkit:task 1 end -->",
+    "<!-- bkit:group 1 end -->",
+  ].join("\n");
+  const input = (over: Partial<SummaryInput>): SummaryInput => ({
+    workflow: "build",
+    fid: "412-export-csv",
+    ref: "#412",
+    rows: [],
+    plans: [{ path: "docs/plans/p-plan.md", text: donePlan }],
+    deferrals: [],
+    deferralsAdded: 0,
+    decisionFiles: [],
+    read: () => null,
+    ...over,
+  });
+  const sectionOf = (markdown: string) =>
+    markdown.split(`${SECTION}\n`)[1]?.split("\n## ")[0]?.trim() ?? "";
+
+  /** What `decisions record --from-grill` writes for one assumed grill answer. */
+  const grillRow = (over: Record<string, unknown> = {}) => ({
+    type: "decision-answer",
+    workflow: "design",
+    at: "2026-11-30T01:00:00Z",
+    point: "design.grill",
+    question: "Q2 Storage",
+    chose: "keep one JSONL file per export",
+    reason: "recommended answer; nobody was asked",
+    why: "headless",
+    runtime: "GITHUB_ACTION",
+    artifact: GRILL,
+    assumed: true,
+    ...over,
+  });
+  /** What `decisions apply --by=headless --point=...` writes for one settled item. */
+  const buildRow = (q: number, over: Record<string, unknown> = {}) => ({
+    type: "decision-answer",
+    workflow: "build",
+    at: "2026-11-30T02:00:00Z",
+    file: DEC,
+    q,
+    answer: "Accept (assumed) — the caller already caps it (headless, GITHUB_ACTION, 2026-11-30)",
+    by: "headless",
+    assumed: true,
+    runtime: "GITHUB_ACTION",
+    point: "build.challenge",
+    why: "headless",
+    question: "Task 3 [src/a.ts:10]",
+    chose: "A) Accept",
+    reason: "the caller already caps it",
+    ...over,
+  });
+  const debugRow = () => ({
+    type: "decision-answer",
+    workflow: "debug",
+    at: "2026-11-30T03:00:00Z",
+    point: "debug.fix",
+    question: "Loop Question",
+    chose: "another fix attempt",
+    reason: "progress is stuck",
+    why: "ask:false",
+    runtime: "LOCAL",
+    artifact: `${LOG}/debug-loop-1.md`,
+  });
+
+  it("puts Decisions Taken Without You right after the Verdict block in every workflow", () => {
+    for (const workflow of ["plan", "design", "build", "debug", "ship"] as const) {
+      const md = buildSummary(input({ workflow })).markdown;
+      const headings = [...md.matchAll(/^## .*/gm)].map((m) => m[0]);
+      expect(headings.slice(0, 3), workflow).toEqual(["## Verdict", SECTION, "## Steps"]);
+    }
+  });
+
+  it("reads None when the run took no choice without the owner", () => {
+    for (const workflow of ["plan", "design", "build", "debug", "ship"] as const) {
+      const md = buildSummary(input({ workflow })).markdown;
+      expect(sectionOf(md), workflow).toBe("None");
+    }
+  });
+
+  it("renders a build row with its point, choice, reason, why, runtime and file", () => {
+    const md = buildSummary(input({ rows: [buildRow(1)] })).markdown;
+    const section = sectionOf(md);
+    expect(section).toContain("build.challenge");
+    expect(section).toContain("Task 3 [src/a.ts:10]");
+    expect(section).toContain("taken as A) Accept");
+    expect(section).toContain("the caller already caps it");
+    expect(section).toContain("(headless, GITHUB_ACTION)");
+    expect(section).toContain(`(\`${DEC}\`)`);
+  });
+
+  it("marks a build row that needs confirmation", () => {
+    const section = sectionOf(buildSummary(input({ rows: [buildRow(1)] })).markdown);
+    expect(section).toContain("Needs your confirmation: ship asks.");
+    const fix = buildRow(2, {
+      answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "a secret reaches the log",
+    });
+    expect(sectionOf(buildSummary(input({ rows: [fix] })).markdown)).not.toContain(
+      "Needs your confirmation",
+    );
+  });
+
+  it("renders a grill row as the design assumes", () => {
+    const md = buildSummary(input({ workflow: "design", rows: [grillRow()] })).markdown;
+    expect(sectionOf(md)).toBe(
+      `- design.grill Q2 Storage: the design assumes keep one JSONL file per export (headless, GITHUB_ACTION). Needs your confirmation at the plan's Acceptance Scenario box. (\`${GRILL}\`)`,
+    );
+    expect(md).not.toContain(" — recommended answer; nobody was asked");
+  });
+
+  it("lists automatic Fix now and Try again rows and keeps the verdict PASS", () => {
+    const fix = buildRow(2, {
+      answer: "Fix now — recommended; applied without asking (GITHUB_ACTION)",
+      assumed: false,
+      chose: "B) Fix now",
+      reason: "a secret reaches the log",
+    });
+    const again = buildRow(1, {
+      point: "build.verify",
+      answer: "Try again — recommended; applied without asking (GITHUB_ACTION)",
+      assumed: false,
+      question: "Verify",
+      chose: "B) Try again",
+      reason: "the gate failed outside the change",
+    });
+    const s = buildSummary(input({ rows: [fix, again] }));
+    expect(sectionOf(s.markdown)).toContain("taken as B) Fix now");
+    expect(sectionOf(s.markdown)).toContain("taken as B) Try again");
+    expect(s.verdict).toBe("PASS");
+  });
+
+  it("makes a design CONCERNS for assumed grill answers", () => {
+    const s = buildSummary(input({ workflow: "design", rows: [grillRow()] }));
+    expect(s.verdict).toBe("CONCERNS");
+    expect(s.reasons.join("\n")).toContain("grill answer(s) assumed without the owner");
+    expect(s.nextStep).toContain("/bkit-plan");
+  });
+
+  const legacyFile = [
+    "Status: ASSUMED",
+    "**Q1 — Gap:** accept it?",
+    "Options: A) Accept / B) Fix now",
+    "Recommended: A) Accept — minor",
+    "Decision: A) Accept — fine by me",
+    "",
+    "**Q2 — Other gap:** accept it?",
+    "Options: A) Accept / B) Fix now",
+    "Recommended: A) Accept — minor",
+    "Decision: A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
+    "",
+  ].join("\n");
+  const decisionStep = { type: "step-done", step: "build-decision", attempt: 1, artifacts: [DEC] };
+
+  it("lists build's assumed accepts once, not under Risks and Action Items", () => {
+    const row = buildRow(2, { question: "Other gap", reason: "minor" });
+    const md = buildSummary(
+      input({
+        rows: [decisionStep, row],
+        decisionFiles: [DEC],
+        read: reader({ [DEC]: legacyFile }),
+      }),
+    ).markdown;
+    const lines = sectionOf(md)
+      .split("\n")
+      .filter((l) => l.includes("Other gap"));
+    expect(lines).toHaveLength(1);
+    expect(md).not.toContain("Assumed, not confirmed:");
+    expect(md.split("## Risks and Action Items")[1]).not.toContain("Other gap");
+  });
+
+  it("lists legacy assumed accepts when no row covers them", () => {
+    const md = buildSummary(
+      input({
+        rows: [decisionStep],
+        decisionFiles: [DEC],
+        read: reader({ [DEC]: legacyFile }),
+      }),
+    ).markdown;
+    const section = sectionOf(md);
+    expect(section).not.toBe("None");
+    expect(section).toContain("Other gap");
+    expect(section).toContain(DEC);
+    expect(section).not.toContain("Gap: ");
+  });
+
+  it("lists a union-merged duplicate row once", () => {
+    const md = buildSummary(input({ rows: [buildRow(1), buildRow(1)] })).markdown;
+    const lines = sectionOf(md)
+      .split("\n")
+      .filter((l) => l.startsWith("- build.challenge"));
+    expect(lines).toHaveLength(1);
+  });
+
+  {
+    const shipInput = (over: Partial<SummaryInput>) => input({ workflow: "ship", ...over });
+    const items = [
+      "Question: CHALLENGE",
+      "From: challenge",
+      "",
+      "**Q1 — Task 3 [src/a.ts:10]:** MEDIUM: the retry has no cap. Accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — the caller already caps it",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+      "**Q2 — Task 4 [src/b.ts:2]:** MEDIUM: the log line names a user. Accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — the log line is internal",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+      "**Q3 — Task 5 [src/c.ts:7]:** MEDIUM: the cache never expires. Accept it?",
+      "A) Accept — the item is recorded as accepted",
+      "B) Fix now — a fix task is added to the plan",
+      "Recommended: A) Accept — the cache is small",
+      "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+      "",
+    ].join("\n");
+    const counts = {
+      type: "decision-counts",
+      workflow: "build",
+      at: "2026-11-30T01:59:00Z",
+      file: DEC,
+    };
+    const shipAnswer = (q: number, at: string, extra: Record<string, unknown>) => ({
+      type: "decision-answer",
+      workflow: "ship",
+      at,
+      file: DEC,
+      q,
+      by: "owner",
+      ...extra,
+    });
+    const status = (rows: object[]) => rows.map((r) => JSON.stringify(r)).join("\n") + "\n";
+    const buildRows = [
+      buildRow(1),
+      buildRow(2, { question: "Task 4 [src/b.ts:2]", reason: "the log line is internal" }),
+      buildRow(3, { question: "Task 5 [src/c.ts:7]", reason: "the cache is small" }),
+    ];
+    const atShip = [
+      shipAnswer(1, "2026-11-30T05:00:00Z", {
+        answer: "Accept — confirmed by the owner at ship (owner, 2026-11-30)",
+      }),
+      shipAnswer(2, "2026-11-30T05:01:00Z", {
+        answer: "Accept (assumed) — the log line is internal",
+        assumed: true,
+        rejected: true,
+      }),
+      shipAnswer(2, "2026-11-30T05:02:00Z", {
+        by: "ship",
+        answer: "Accept (assumed) — the log line is internal",
+        assumed: true,
+        rejected: true,
+        deferred: "needs-decision",
+      }),
+      shipAnswer(3, "2026-11-30T05:03:00Z", {
+        by: "ship",
+        answer: "Accept (assumed) — the cache is small",
+        assumed: true,
+        deferred: "needs-decision",
+      }),
+    ];
+    const files = (rows: object[]) =>
+      reader({ [DEC]: items, [`${LOG}/status.jsonl`]: status(rows) });
+
+    it("ship lists the feature's earlier design, build and debug rows", () => {
+      const s = buildSummary(
+        shipInput({
+          rows: [],
+          featureRows: [grillRow(), buildRow(1), debugRow()],
+        }),
+      );
+      const section = sectionOf(s.markdown);
+      expect(section).toContain("design.grill");
+      expect(section).toContain("build.challenge");
+      expect(section).toContain("debug.fix");
+      expect(section).not.toBe("None");
+    });
+
+    it("ship gives each rolled-up assumed accept its state at ship", () => {
+      const all = [counts, ...buildRows, ...atShip];
+      const read = files(all);
+      const folded = decisionItems(read, DEC);
+      expect(folded.map((i) => [i.n, i.assumed, i.rejected, i.deferred])).toEqual([
+        [1, false, false, false],
+        [2, true, true, true],
+        [3, true, false, true],
+      ]);
+      const section = sectionOf(
+        buildSummary(shipInput({ featureRows: buildRows, decisionFiles: [DEC], read })).markdown,
+      );
+      const line = (title: string) =>
+        section
+          .split("\n")
+          .filter((l) => l.includes(title))
+          .join("\n");
+      expect(line("Task 3 [src/a.ts:10]")).toContain("Confirmed by you at ship.");
+      expect(line("Task 4 [src/b.ts:2]")).toContain("Rejected by you at ship");
+      expect(line("Task 4 [src/b.ts:2]")).toContain("needs-decision deferral");
+      expect(line("Task 5 [src/c.ts:7]")).toContain("Not confirmed");
+      expect(line("Task 5 [src/c.ts:7]")).toContain("written as a needs-decision deferral.");
+    });
+
+    it("ship lists unconfirmed items in the section with no separate heading", () => {
+      const legacy = [
+        "Status: ASSUMED",
+        "**Q1 — Other gap:** accept it?",
+        "Options: A) Accept / B) Fix now",
+        "Recommended: A) Accept — minor",
+        "Decision: A) Accept (assumed) — minor (ask:false, LOCAL, 2026-10-28)",
+        "",
+      ].join("\n");
+      const s = buildSummary(shipInput({ decisionFiles: [DEC], read: reader({ [DEC]: legacy }) }));
+      expect(s.markdown).not.toContain("## Ship Completed with Assumed Items");
+      expect(sectionOf(s.markdown)).toContain("Other gap");
+      expect(sectionOf(s.markdown)).toContain(DEC);
+      expect(s.verdict).toBe("CONCERNS");
+    });
+
+    it("lists a rolled-up grill row and keeps a PASS ship at PASS", () => {
+      const s = buildSummary(shipInput({ featureRows: [grillRow()] }));
+      expect(sectionOf(s.markdown)).toContain("the design assumes");
+      expect(s.verdict).toBe("PASS");
+    });
+
+    it("ship renders state unknown for a rolled-up build row whose decision file is gone", () => {
+      const gone = `${LOG}/build-decision-9-9.md`;
+      const s = buildSummary(
+        shipInput({ featureRows: [buildRow(1, { file: gone })], read: () => null }),
+      );
+      const section = sectionOf(s.markdown);
+      expect(section).toContain(`state unknown (${gone} not found)`);
+    });
+  }
+});
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 754f60686..62390b68f 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -164,6 +164,8 @@ export interface SummaryInput {
   organised?: string;
   /** build: `false` = the run held (no push, no PR); absent or `true` = it publishes. */
   publish?: boolean;
+  /** ship: the choice rows (`decision-answer` with a `point`) of the feature's earlier design, build and debug runs. */
+  featureRows?: Row[];
   /** ship: the PR's size; absent when `gh` could not read it. */
   pr?: { number: number; additions: number; deletions: number; changedFiles: number };
 }
@@ -504,6 +506,59 @@ function exceptionEntries(lines: string[], fieldLines: number[]): string[] {
   return out;
 }
 
+/** The choice rows a workflow wrote for a choice it took without the owner, a repeated row once. */
+function choiceRowsOf(rows: Row[]): Row[] {
+  const seen = new Set<string>();
+  return rows.filter((r) => {
+    if (r.type !== "decision-answer" || typeof r.point !== "string") return false;
+    if (typeof r.question !== "string" || typeof r.chose !== "string") return false;
+    const key = JSON.stringify(r);
+    if (seen.has(key)) return false;
+    seen.add(key);
+    return true;
+  });
+}
+
+/** The state a rolled-up build row's item reached at ship, from the decision file's folded rows. */
+function stateAtShip(row: Row, read: (rel: string) => string | null): string {
+  const file = str(row.file) ?? str(row.artifact) ?? "";
+  if (read(file) === null) return `state unknown (${file} not found)`;
+  const item = decisionItems(read, file).find((i) => i.n === row.q);
+  if (item === undefined) return `state unknown (Q${String(row.q)} not found in ${file})`;
+  if (item.rejected)
+    return item.deferred
+      ? "Rejected by you at ship, written as a needs-decision deferral."
+      : "Rejected by you at ship.";
+  if (!item.assumed) return "Confirmed by you at ship.";
+  return item.deferred
+    ? "Not confirmed at ship, written as a needs-decision deferral."
+    : "Not confirmed at ship.";
+}
+
+/** One line of `## Decisions Taken Without You` for a choice row. */
+function choiceLine(
+  row: Row,
+  workflow: SummaryWorkflow,
+  read: (rel: string) => string | null,
+): string {
+  const point = String(row.point);
+  const artifact = str(row.artifact) ?? str(row.file);
+  const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
+  const who = `(${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
+  const question = String(row.question);
+  const numbered =
+    typeof row.q === "number" && !/^Q\d+\b/.test(question) ? `Q${row.q} — ${question}` : question;
+  const head = `- ${point} ${numbered}:`;
+  if (point === "design.grill")
+    return `${head} the design assumes ${String(row.chose)} ${who}.${
+      row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""
+    }${tail}`;
+  const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
+  const base = `${head} taken as ${String(row.chose)}${reason} ${who}.`;
+  if (row.assumed !== true || !point.startsWith("build.")) return `${base}${tail}`;
+  return `${base} ${workflow === "ship" ? stateAtShip(row, read) : "Needs your confirmation: ship asks."}${tail}`;
+}
+
 export function buildSummary(input: SummaryInput): Summary {
   const { workflow } = input;
   const groups = stepGroups(input.rows);
@@ -700,6 +755,7 @@ export function buildSummary(input: SummaryInput): Summary {
     } else concerns.push(`${g.label} CONCERNS`);
   }
 
+  const ownChoices = choiceRowsOf(input.rows);
   // The Decision Pause: accepted items in this run's decision files.
   const decided = groups
     .filter((g) => g.step === "build-decision")
@@ -707,10 +763,18 @@ export function buildSummary(input: SummaryInput): Summary {
   const acceptItems = decided.flatMap((rel) =>
     decisionItems(read, rel, "build")
       .filter((i) => /^Accept\b/.test(i.decision ?? ""))
-      .map((i) => ({ assumed: i.assumed, line: `${rel}: Decision: ${i.decision}` })),
+      .map((i) => ({
+        assumed: i.assumed,
+        line: `${rel}: Decision: ${i.decision}`,
+        rel,
+        n: i.n,
+        title: i.title,
+        decision: i.decision ?? "",
+      })),
   );
   // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship asks to confirm.
-  const assumed = acceptItems.filter((a) => a.assumed).map((a) => a.line);
+  const assumedItems = acceptItems.filter((a) => a.assumed);
+  const assumed = assumedItems.map((a) => a.line);
   const accepted = acceptItems.filter((a) => !a.assumed).map((a) => a.line);
   if (accepted.length > 0)
     concerns.push(`${accepted.length} item(s) accepted at the Decision Pause`);
@@ -719,16 +783,21 @@ export function buildSummary(input: SummaryInput): Summary {
       `${assumed.length} item(s) accepted without the owner (assumed; ship asks to confirm)`,
     );
   // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
-  const unconfirmed =
+  const unconfirmedItems =
     workflow === "ship"
       ? input.decisionFiles.flatMap((rel) =>
           decisionItems(read, rel)
             .filter((i) => i.assumed)
-            .map((i) => `\`${rel}\` Q${i.n} — ${i.title}${i.rejected ? " (rejected)" : ""}`),
+            .map((i) => ({ rel, item: i })),
         )
       : [];
-  if (unconfirmed.length > 0)
-    concerns.push(`shipped with ${unconfirmed.length} assumed item(s) the owner did not confirm`);
+  if (unconfirmedItems.length > 0)
+    concerns.push(
+      `shipped with ${unconfirmedItems.length} assumed item(s) the owner did not confirm`,
+    );
+  const grillAssumed = ownChoices.filter((r) => r.point === "design.grill" && r.assumed === true);
+  if (workflow === "design" && grillAssumed.length > 0)
+    concerns.push(`${grillAssumed.length} grill answer(s) assumed without the owner`);
   if (input.deferralsAdded > 0)
     concerns.push(`${input.deferralsAdded} deferral(s) from this run remain open`);
 
@@ -774,6 +843,34 @@ export function buildSummary(input: SummaryInput): Summary {
       ...(input.publish === false ? ["", "Docs: not synced (ship syncs on landing)"] : []),
     );
 
+  const choices = choiceRowsOf([
+    ...(workflow === "ship" ? (input.featureRows ?? []) : []),
+    ...ownChoices,
+  ]);
+  const covered = new Set(
+    choices
+      .filter((r) => typeof r.file === "string")
+      .map((r) => `${String(r.file)}\0${String(r.q)}`),
+  );
+  const legacy = [
+    ...assumedItems
+      .filter((a) => !covered.has(`${a.rel}\0${a.n}`))
+      .map(
+        (a) =>
+          `- build Q${a.n} ${a.title}: taken as ${a.decision}. Needs your confirmation: ship asks. (\`${a.rel}\`)`,
+      ),
+    ...unconfirmedItems
+      .filter((u) => !covered.has(`${u.rel}\0${u.item.n}`))
+      .map(
+        (u) =>
+          `- build Q${u.item.n} ${u.item.title}: ${u.item.decision ?? "assumed"}. ${
+            u.item.rejected ? "Rejected by you at ship" : "Not confirmed at ship"
+          }; each is a needs-decision deferral. (\`${u.rel}\`)`,
+      ),
+  ];
+  const taken = [...choices.map((r) => choiceLine(r, workflow, read)), ...legacy];
+  out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
+
   out.push(
     "",
     "## Steps",
@@ -915,15 +1012,6 @@ export function buildSummary(input: SummaryInput): Summary {
       `PR #${pr.number}: +${pr.additions} / -${pr.deletions} lines across ${pr.changedFiles} files.`,
     );
   }
-  if (unconfirmed.length > 0)
-    out.push(
-      "",
-      "## Ship Completed with Assumed Items",
-      "",
-      "Accepted without the owner and not confirmed; each is a `needs-decision` deferral.",
-      "",
-      ...unconfirmed.map((u) => `- ${u}`),
-    );
 
   // Documentation warnings: advisory only, never part of the verdict.
   const docWarnings = documentationWarnings(input.rows, read);
@@ -952,7 +1040,6 @@ export function buildSummary(input: SummaryInput): Summary {
     }
   }
   items.push(...accepted.map((a) => `- Accepted: ${a}`));
-  items.push(...assumed.map((a) => `- Assumed, not confirmed: ${a}`));
   for (const rel of workflow === "build" ? input.decisionFiles : []) {
     // A pause file the resume reads as never written asked nothing.
     if (unwrittenPause(read, rel)) continue;
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 8f456fab6..6bee71a41 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -5459,6 +5459,51 @@ describe("bkit workflows summary", () => {
     expect(md).toContain("## Open Questions\n\n- Which store? Recommended: A.\n");
   });
 
+  it("ship reads the auto-decision rows of earlier runs in the status file", async () => {
+    const cwd = tree([]);
+    const choice = (workflow: string, at: string, point: string, extra: object = {}) => ({
+      type: "decision-answer",
+      workflow,
+      at,
+      point,
+      question: `the ${point} question`,
+      chose: `the ${point} choice`,
+      reason: "the recommendation",
+      why: "ask:false",
+      runtime: "LOCAL",
+      assumed: false,
+      ...extra,
+    });
+    write(
+      cwd,
+      `${SREL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "design", at: "2020-01-01T00:00:00Z" },
+        choice("design", "2020-01-01T00:01:00Z", "design.grill", {
+          artifact: `${SREL}/design-grill-1.md`,
+          assumed: true,
+        }),
+        { type: "workflow-started", workflow: "build", at: "2020-01-02T00:00:00Z" },
+        choice("build", "2020-01-02T00:01:00Z", "build.verify", {
+          file: `${SREL}/build-decision-1-1.md`,
+          q: 1,
+          answer: "Fix now — recommended; applied without asking (LOCAL)",
+          by: "headless",
+        }),
+        { type: "workflow-started", workflow: "debug", at: "2020-01-03T00:00:00Z" },
+        choice("debug", "2020-01-03T00:01:00Z", "debug.fix"),
+        { type: "workflow-started", workflow: "ship", at: "2020-01-04T00:00:00Z" },
+      ]),
+    );
+    const r = await summarize(cwd, "ship");
+    expect(r.code).toBe(0);
+    const md = fs.readFileSync(path.join(cwd, SREL, "ship-summary.md"), "utf-8");
+    const section = md.split("## Decisions Taken Without You\n")[1]!.split("\n## ")[0]!;
+    expect(section).toContain("design.grill");
+    expect(section).toContain("build.verify");
+    expect(section).toContain("debug.fix");
+  });
+
   it("refuses a status file with no run of the workflow, and a missing one", async () => {
     const cwd = tree([]);
     expect((await summarize(cwd, "ship")).code).toBe(16);
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 70aaf3c6c..7f44f34ae 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -2260,6 +2260,19 @@ function summaryVerb(ctx: RunContext): number {
             .map((f) => rel(path.join(logDir, f)))
         : [],
     read,
+    featureRows:
+      workflow === "ship"
+        ? (events as Array<Record<string, unknown>>)
+            .filter(
+              (e) =>
+                e.type === "decision-answer" &&
+                typeof e.point === "string" &&
+                ["design", "build", "debug"].includes(String(e.workflow)) &&
+                typeof e.at === "string" &&
+                e.at < started.at,
+            )
+            .sort((a, b) => Date.parse(String(a.at)) - Date.parse(String(b.at)))
+        : undefined,
     workstreams: organised === undefined ? undefined : parseWorkstreams(organised),
     suggestedPlans: organised === undefined ? undefined : parsePlans(organised),
     organised,
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index c5da89ed1..6f3ea4ac5 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -215,7 +215,7 @@ An unconfigured host keeps its wait mechanism.
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
@@ -391,7 +391,7 @@ An unconfigured host keeps its wait mechanism.
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
@@ -799,7 +799,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left, so the owner decides the open gaps.
+    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
 12. **Else** → **Failure Path**.
 
@@ -902,7 +902,7 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
-This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop counted across the run against `build.holistic.maxAttempts` without resetting, while unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
    ```bash
@@ -1264,7 +1264,7 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
 
-This block appends the roadmap row in the worktree only, closes and commits the run with `ending: held` and `publish: false`, posts its telemetry, report and artifact links, and releases the lock. It pushes nothing:
+This block closes the run in the worktree only and releases the lock. It pushes nothing:
 
 ```bash
 "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=build --fid={FID} >/dev/null || exit 1
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index 3878c57ef..35de2d2a6 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -110,16 +110,29 @@ _No tracker connected, skip step._
 
 ## 🤖 Loop Question
 
-1. **If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
-2. Read the loop's progress:
+1. Read the loop's progress:
+
    ```bash
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
-   **If** exit non-zero → **Failure Path**.
+
+   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+   ```bash
+   set -- --point=debug.soak --question="Q1 — Soak"
+   if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+   if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   ```
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
    - The question — first match wins:
      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -155,7 +168,7 @@ _No tracker connected, skip step._
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-   Then push the record to the remote, never to a branch that has an open PR:
+   Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
    ```
@@ -169,6 +182,7 @@ _No tracker connected, skip step._
 ### 🔒 Gate — Loop Question
 
 - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
 - [ ] Stop wrote a handover and released the lock
@@ -298,7 +312,7 @@ _No tracker connected, skip step._
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → the validated selection explicitly chooses local discovery or proves no red run; clear the held CI identity.
    - **If** exit 80 → use the existing mapped metadata/jobs read fallback, retaining the printed request identity, exact repository, attempt, workflow and commit. Write its normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`; rerun the same `runs locate` command with `--evidence-file="{OUTBOX}/ci-evidence.json"`. Record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word (it names the ambiguous references, the branch conflict such as `Supply branch={x} in its checkout`, or the unavailable evidence and its reference):
+   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word:
      - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
      - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
      - `Recommended: none — only you know which run you meant`.
@@ -315,7 +329,7 @@ _No tracker connected, skip step._
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --ci-selection-file="{CI_SELECTION_FILE}" >/dev/null || exit 1
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro. A changed generation restarts at Step 3 regardless of older fix or context rows.
+   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
 5. Record the runtime and the run's modes, then finish:
    ```bash
    "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
@@ -392,7 +406,7 @@ _No tracker connected, skip step._
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
@@ -423,7 +437,7 @@ _No tracker connected, skip step._
      ```bash
      "{BKIT}" context fetch --idx={IDX} --script="docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh" --fid={FID} --month={YYYYMM} --file="{STATUS}" --ci-selection-file="{CI_SELECTION_FILE}"
      ```
-   Narrate each block's outcome (`outcome`) separately, and always note the blocks with fetch issues.
+   Narrate each block's `outcome` separately, naming the blocks with fetch issues.
    With selected CI, adapt legacy blocks only in this temporary script to honor all selection pins and emit the identity receipt plus complete nonempty logs. A mapped fallback writes normalized metadata/job/log evidence through the same `context fetch` validator. Require `outcome: checked` for the selected CI block collected in this generation; unchecked, skipped, missing, partial or mismatched CI evidence → **Failure Path** before diagnosis. Older context artifacts cannot satisfy this check.
 3. Confirm the current Step 3 artifact. When `TEST_SOURCE` = ci, narrate the selected identity and that no local gate executed; do not label it local output. Otherwise confirm the local-test artifact. Do not re-run the tests here:
    - **If** `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md` is non-empty → narrate `[bkit-debug] local test output CHECKED — captured by Step 3`.
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
index b9a7b0456..5194afdaa 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-design.none.txt
@@ -174,7 +174,7 @@ _No tracker connected, skip step._
 
 ## 🤖 Step 3 — Grill
 
-1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`) with `counters max`.
+1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`):
    ```bash
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=design
    "{BKIT}" counters max --point=design.grill --file="{STATUS}" --workflow=design
@@ -203,7 +203,7 @@ _No tracker connected, skip step._
      - State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
    - Look up facts in the repo, docs and tools, and never ask the owner for them. Pending lookups hold back only the questions that depend on them.
    - Decide nothing on the owner's behalf.
-   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the whole round counts as the single turn of `GRILL_TURNS` it replaces.
+   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the round still counts as one turn of `GRILL_TURNS`.
    - Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=grill >/dev/null || exit 1
@@ -241,6 +241,9 @@ _No tracker connected, skip step._
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
+     ```bash
+     "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.grill --from-grill=docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md >/dev/null || exit 1
+     ```
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
@@ -259,6 +262,7 @@ _No tracker connected, skip step._
 - [ ] Interview held
 - [ ] Grill decisions appended
 - [ ] Draft acceptance scenario recorded
+- [ ] Assumed answers recorded (`decisions record`)
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index 5487a6281..4560ef07b 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -150,7 +150,7 @@ _No tracker connected, skip step._
    "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
    ```
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
+   Open the run and record the runtime:
    ```bash
    "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
@@ -452,7 +452,7 @@ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failur
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
    ```
-   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. The invocation, its operations and receipts live in the book-root status file (`{STATUS}` under `$BOOK_ROOT`), so a resumed ship run reuses them:
+   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
    ```bash
    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
    ```
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 0a5ac3020..e93c8ad79 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -242,7 +242,7 @@ An unconfigured host keeps its wait mechanism.
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
@@ -418,7 +418,7 @@ An unconfigured host keeps its wait mechanism.
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
@@ -884,7 +884,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left, so the owner decides the open gaps.
+    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
 12. **Else** → **Failure Path**.
 
@@ -987,7 +987,7 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
-This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop counted across the run against `build.holistic.maxAttempts` without resetting, while unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
    ```bash
@@ -1349,7 +1349,7 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
 
-This block appends the roadmap row in the worktree only, closes and commits the run with `ending: held` and `publish: false`, posts its telemetry, report and artifact links, and releases the lock. It pushes nothing:
+This block closes the run in the worktree only and releases the lock. It pushes nothing:
 
 ```bash
 "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=build --fid={FID} >/dev/null || exit 1
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 55b13b056..ff922fa9a 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -137,16 +137,29 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Loop Question
 
-1. **If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
-2. Read the loop's progress:
+1. Read the loop's progress:
+
    ```bash
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
-   **If** exit non-zero → **Failure Path**.
+
+   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+   ```bash
+   set -- --point=debug.soak --question="Q1 — Soak"
+   if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+   if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   ```
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
    - The question — first match wins:
      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -182,7 +195,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-   Then push the record to the remote, never to a branch that has an open PR:
+   Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
    ```
@@ -196,6 +209,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 ### 🔒 Gate — Loop Question
 
 - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
 - [ ] Stop wrote a handover and released the lock
@@ -375,7 +389,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → the validated selection explicitly chooses local discovery or proves no red run; clear the held CI identity.
    - **If** exit 80 → use the existing mapped metadata/jobs read fallback, retaining the printed request identity, exact repository, attempt, workflow and commit. Write its normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`; rerun the same `runs locate` command with `--evidence-file="{OUTBOX}/ci-evidence.json"`. Record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word (it names the ambiguous references, the branch conflict such as `Supply branch={x} in its checkout`, or the unavailable evidence and its reference):
+   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word:
      - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
      - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
      - `Recommended: none — only you know which run you meant`.
@@ -392,7 +406,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --ci-selection-file="{CI_SELECTION_FILE}" >/dev/null || exit 1
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro. A changed generation restarts at Step 3 regardless of older fix or context rows.
+   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
 5. Record the runtime and the run's modes, then finish:
    ```bash
    "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
@@ -469,7 +483,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
@@ -500,7 +514,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      ```bash
      "{BKIT}" context fetch --idx={IDX} --script="docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh" --fid={FID} --month={YYYYMM} --file="{STATUS}" --ci-selection-file="{CI_SELECTION_FILE}"
      ```
-   Narrate each block's outcome (`outcome`) separately, and always note the blocks with fetch issues.
+   Narrate each block's `outcome` separately, naming the blocks with fetch issues.
    With selected CI, adapt legacy blocks only in this temporary script to honor all selection pins and emit the identity receipt plus complete nonempty logs. A mapped fallback writes normalized metadata/job/log evidence through the same `context fetch` validator. Require `outcome: checked` for the selected CI block collected in this generation; unchecked, skipped, missing, partial or mismatched CI evidence → **Failure Path** before diagnosis. Older context artifacts cannot satisfy this check.
 3. Confirm the current Step 3 artifact. When `TEST_SOURCE` = ci, narrate the selected identity and that no local gate executed; do not label it local output. Otherwise confirm the local-test artifact. Do not re-run the tests here:
    - **If** `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md` is non-empty → narrate `[bkit-debug] local test output CHECKED — captured by Step 3`.
diff --git a/.bkit/core/workflows/bkit-design.md b/.bkit/core/workflows/bkit-design.md
index f25d4209c..e0445dc48 100644
--- a/.bkit/core/workflows/bkit-design.md
+++ b/.bkit/core/workflows/bkit-design.md
@@ -251,7 +251,7 @@ description: "Design Feature — Autonomous design phase"
 
 ## 🤖 Step 3 — Grill
 
-1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`) with `counters max`.
+1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`):
    ```bash
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=design
    "{BKIT}" counters max --point=design.grill --file="{STATUS}" --workflow=design
@@ -280,7 +280,7 @@ description: "Design Feature — Autonomous design phase"
      - State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
    - Look up facts in the repo, docs and tools, and never ask the owner for them. Pending lookups hold back only the questions that depend on them.
    - Decide nothing on the owner's behalf.
-   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the whole round counts as the single turn of `GRILL_TURNS` it replaces.
+   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the round still counts as one turn of `GRILL_TURNS`.
    - Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=grill >/dev/null || exit 1
@@ -318,6 +318,9 @@ description: "Design Feature — Autonomous design phase"
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
+     ```bash
+     "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.grill --from-grill=docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md >/dev/null || exit 1
+     ```
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
@@ -336,6 +339,7 @@ description: "Design Feature — Autonomous design phase"
 - [ ] Interview held
 - [ ] Grill decisions appended
 - [ ] Draft acceptance scenario recorded
+- [ ] Assumed answers recorded (`decisions record`)
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 314d6e621..8838f26d6 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -210,7 +210,7 @@ description: "Ship Feature — Autonomous merge and archive"
    "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
    ```
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
+   Open the run and record the runtime:
    ```bash
    "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
@@ -532,7 +532,7 @@ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failur
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
    ```
-   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. The invocation, its operations and receipts live in the book-root status file (`{STATUS}` under `$BOOK_ROOT`), so a resumed ship run reuses them:
+   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
    ```bash
    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
    ```
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 0c95eba06..a6e369c94 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -3,3 +3,4 @@
 {"schema":3,"ts":1796251640865,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":1}
 {"schema":3,"ts":1796251703479,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":2,"lastConfirmed":1796251703479}
 {"schema":3,"ts":1796252161691,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":4,"lastConfirmed":1796252161691}
+{"schema":3,"ts":1796286129231,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":3,"lastConfirmed":1796286129231}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 8f3eae42b..fefc42ba6 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -10573,7 +10573,7 @@ No-progress holistic round routed
 Release the lock. NEVER run `workflows fail`:
 Verify or holistic pause routed `continue` only when `decisions skip` exited 0: the accepted tasks ticked (`tasks tick --decision`, made before the decision is recorded), then holistic to Step 11 and verify to Step 7, with no new verify round
 Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 Hard blockers asked in a session, or sent to the Failure Path when headless
 Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 Resolve the repo, the branch and how far the branch is behind `dev`:
@@ -10807,10 +10807,13 @@ With selected CI, adapt legacy blocks only in this temporary script to honor all
 Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Original failure: {CI_RUN_URL} (run {CI_RUN_ID}). Verification: {VERIFY_RUN_URL} (run {VERIFY_RUN_ID}).` after the successful pushed-head checks. Do not auto-invoke.
 **Scope:** Fix the feature's failures, and push the fixes to its branch.
 **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or once the feature's runs hold `debug.fix.maxAttempts` Remediate rows. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
-**If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
 Read the loop's progress:
-**If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
-`debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+**If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+**If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+**If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+**If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+**If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+`debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
 **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
 **If** `LOOP_POINT` = `soak` **and** `{LOOP_ATTEMPT}` = 1 → `**Q1 — Soak:** The fix attempts are used up. {LOOP_TREND_LINE} Stop here instead of starting soak (a slower, step-by-step investigation)?`.
 **Else** → `**Q1 — Soak:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -10826,6 +10829,7 @@ Record the wait → end turn → wait for the answer:
 **If** the answer is `Stop` → step 5.
 Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
 Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+Unasked non-routine choices recorded (`decisions record`)
 Used-up soak given its allowance on `Try again` (`counters grant`)
 Wait and reply recorded (`owner-pause`, `owner-answer`)
 Stop wrote a handover and released the lock
@@ -10854,7 +10858,7 @@ Hold `value` as `NORMAL_ATTEMPT`. Exit non-zero → **Failure Path**.
 **If** exit 0 **and** `{LOOP_ATTEMPT}` = 1 → Step 4.
 **If** exit 1 (it printed `soak-escalation`: the fix attempts are used up) → record the switch → `DEBUG_MODE` = SOAK → sub-step 5:
 **If** `TEST_VERDICT` = FAIL **and** `DEBUG_MODE` = SOAK → route on soak attempts across the feature's debug runs:
-**If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+**If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
 Current evidence round or local tests recorded (`tests run`)
 Current round artifact checked
 [debug-on-demand] Selected CI fail-then-pass proved at the pushed head, when selected
@@ -10983,6 +10987,7 @@ Append `design-grill-{RUN}.md` verbatim to `docs/plans/{YYYYMM}/logs/{FID}/desig
 Interview held
 Grill decisions appended
 Draft acceptance scenario recorded
+Assumed answers recorded (`decisions record`)
 Wait for all subagents to complete, then finish:
 [no-fake-subagents] Subagents invoked (`@bkit-design-brainstorm-ideate-1`, `@bkit-design-brainstorm-ideate-2`, `@bkit-design-brainstorm-ideate-3`, no inline work)
 Apply **Interrupted review** recovery, then finish — `verdict` = worst of the two (`FAIL > CONCERNS > PASS`):
diff --git a/.bkit/version b/.bkit/version
index b9d9109e8..6215f8f7d 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "6bf0e90fae894711f951811a122424eb8eaec00bcc0c0bfdafcc2750927b4daf",
     ".opencode/opencode.json": "f74743e1e44b58779f14d757b68a4a06f2a127302770ac79d0e0feff1ada7e64",
     ".claude/commands/bkit-auto.md": "f18c08ed463252cb0e48e58e35b50b424f4d8a3f4db6dc7f069e326b8ea813af",
-    ".claude/commands/bkit-build.md": "468905d4b918889f1e0bbcfda19022952d6ce223f8ca0ac51eb591b6f365eb2e",
-    ".claude/commands/bkit-debug.md": "eac76c654393ae0f9ced5780cb99bb938713aaf61e03c4b23e75edf1db15edf4",
-    ".claude/commands/bkit-design.md": "309989706b03f29dde90fd7ce99b2d3d15d9024accd3b65f05b842c1ce181b2c",
+    ".claude/commands/bkit-build.md": "ade556b29f162d0583e74861e2e442b9d0264ad09aa7737c9441fbc7fe7804f7",
+    ".claude/commands/bkit-debug.md": "2e7e08861d17d479158d380476ffa6d75e6ff0669c6158688bb4ace5d88f0035",
+    ".claude/commands/bkit-design.md": "7c5365e4eb6c9b06031d471c12394152d3270d6ff218a4ad447dee1fbe32981c",
     ".claude/commands/bkit-plan.md": "c1f0095deb19c41f0773509f9b1bf96ed1504aaefa9c0a1a611ef5ebe24084e8",
-    ".claude/commands/bkit-ship.md": "7b116b1866eb3889a18f3a9a1b913f1a36069887857bcbd9d6def05040eee81e",
+    ".claude/commands/bkit-ship.md": "5cc9d37b5cf9fd4e9426d5430c24d6c5c0b0c8b1b445caf58a11cfef6a42eced",
     ".claude/agents/bkit-build-challenge-1.md": "653b9f74d830440890d7ad8b482ad90e4fb73e39f8db1883f7b841152f53e94f",
     ".claude/agents/bkit-build-challenge-2.md": "6cd9b54810b1a6df703d9ade12a4941223affe911bbe2f99a2fbf86960963a27",
     ".claude/agents/bkit-build-install-skills.md": "3905d854b81e747583881186fed818a307ff5618d662e1c5d36f63d257fcaa98",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "ad5534deab3f5dd139c643650eff44e92a241f6dadadb6a59ce937d67eec12fa",
     ".claude/agents/bkit-utility-update-documentation.md": "311dbd843ada616bffe5201f1ee5f0cb033144fa0b73808a7589669c81cc285a",
     ".cursor/commands/bkit-auto.md": "9ee408fbb4d44896a6370186b3a60e9d1c30e77813b5a32797727160b1ad1157",
-    ".cursor/commands/bkit-build.md": "8705b4b2560ca61543609b9d52fe996acc452c1c285eab2941d54e780f960ccb",
-    ".cursor/commands/bkit-debug.md": "82360c2fed1b386f3c964581cb770685fed0f7cd6f9ed2425a1fa13f9f6cb56a",
-    ".cursor/commands/bkit-design.md": "8fe73437268ca5b8db68dc6aa4ae61296e25a45c573743d1666dfa868d7b1dd8",
+    ".cursor/commands/bkit-build.md": "cefca56e1a7739d3865df5ddc06fc425df5fff1ad75460145083fb6c3e3e964a",
+    ".cursor/commands/bkit-debug.md": "46ec13ffb79cac9803171515308a6d3d74509a10093f0f3443c923270a5d19a7",
+    ".cursor/commands/bkit-design.md": "f13109a8f49eee2fb50989677add0135750565e37fc29f6432e226cbdc647d8f",
     ".cursor/commands/bkit-plan.md": "26fb8bf2ec1dc17c1589a86c9235c55365a409263ddd387933e81e433d6f7150",
-    ".cursor/commands/bkit-ship.md": "aa68b8575b10351584e9a9e7b3ad753dca3276fe2a9ffff9bad5b742db440102",
+    ".cursor/commands/bkit-ship.md": "e418495df1b3f9cb9f3ad63ef9a250e88fd05b475f1abe3ad24d31a9f28f6ffd",
     ".cursor/agents/bkit-build-challenge-1.md": "09b36a11bb8aec7ffd856a34a99785acd6dff3fe295b9432b61c91442a90a7d1",
     ".cursor/agents/bkit-build-challenge-2.md": "e0bb64c727c47eeb93f949fab944bb963a2ad6693e2f4d65a754cd7f2b4d8236",
     ".cursor/agents/bkit-build-install-skills.md": "6adb8ef3614f21f36d9ea8d152182c42565358224c6b5f54858ba2a3ada8d01e",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "8861ee911b542e657505c38c08737783ed532b804d262bd410e002dc7121379d",
     ".opencode/agents/bkit-utility-update-documentation.md": "9d0fe4878d39572a7db563857d7479504a2099ffced47ee4e7b959b83bfdce80",
     ".opencode/commands/bkit-auto.md": "84e7dfc0a5ea241f6892b06a9aa3b2055b86446d3324a8a423081148cb544f0e",
-    ".opencode/commands/bkit-build.md": "752aa0900ecd795dc0b0ffacf16b7469c5261945c20f648a2953093e37545b6e",
-    ".opencode/commands/bkit-debug.md": "466a9e2649a783faa7a401e8e41e3e6bf70dcb4d1ab50a48a20805e89df4b554",
-    ".opencode/commands/bkit-design.md": "9d7174ff0bef8d7520c953e9c1c3a8fe481a902302259d552799e9b98c1a7491",
+    ".opencode/commands/bkit-build.md": "e64b00241eec78fc8639d062898b98715705ede9db7e212a103f4b2d436bad24",
+    ".opencode/commands/bkit-debug.md": "66330c64f38221077a8f9c1328697c9605f4e0381ceaaa770501c5d3f56bfce3",
+    ".opencode/commands/bkit-design.md": "bc58ffb7edae60ebebe3370dda9c0d6216b7c17150cbbd35adeb323b0cb81444",
     ".opencode/commands/bkit-plan.md": "62beeb67ef4351bcc690b65bc5fc48b6930bffc1aedefc522f1a92fb3eca1ad0",
-    ".opencode/commands/bkit-ship.md": "154c8abe9dde00ba2438332e53f7bd946695d52efaf0deb2d856672252798fe1",
+    ".opencode/commands/bkit-ship.md": "3a8d5a692b4d83f0be24c51fbb8147d0a40154efb4622c1f673e12ea18369f33",
     ".claude/agents/bkit-design-spike.md": "4b5c5368d64980f047bdab4373cf4c256fe1a983d0d22a515340f25fbd5f8819",
     ".cursor/agents/bkit-design-spike.md": "e423623309902d4d05e714570d540a0ecbd4909d858e72dc8d0a485597b47228",
     ".opencode/agents/bkit-design-spike.md": "b97c0c504fe8ff8aa72d1073e7a052dee874922f7f2d2bbfb3309adc3716d4a5",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 9e0581624..4336d649e 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -223,7 +223,7 @@ An unconfigured host keeps its wait mechanism.
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
@@ -399,7 +399,7 @@ An unconfigured host keeps its wait mechanism.
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
@@ -842,7 +842,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left, so the owner decides the open gaps.
+    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
 12. **Else** → **Failure Path**.
 
@@ -945,7 +945,7 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
-This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop counted across the run against `build.holistic.maxAttempts` without resetting, while unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
    ```bash
@@ -1307,7 +1307,7 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
 
-This block appends the roadmap row in the worktree only, closes and commits the run with `ending: held` and `publish: false`, posts its telemetry, report and artifact links, and releases the lock. It pushes nothing:
+This block closes the run in the worktree only and releases the lock. It pushes nothing:
 
 ```bash
 "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=build --fid={FID} >/dev/null || exit 1
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 97fb6d653..fb779ac7e 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -118,16 +118,29 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 ## 🤖 Loop Question
 
-1. **If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
-2. Read the loop's progress:
+1. Read the loop's progress:
+
    ```bash
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
-   **If** exit non-zero → **Failure Path**.
+
+   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+   ```bash
+   set -- --point=debug.soak --question="Q1 — Soak"
+   if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+   if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   ```
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
    - The question — first match wins:
      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -163,7 +176,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-   Then push the record to the remote, never to a branch that has an open PR:
+   Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
    ```
@@ -177,6 +190,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 ### 🔒 Gate — Loop Question
 
 - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
 - [ ] Stop wrote a handover and released the lock
@@ -332,7 +346,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → the validated selection explicitly chooses local discovery or proves no red run; clear the held CI identity.
    - **If** exit 80 → use the existing mapped metadata/jobs read fallback, retaining the printed request identity, exact repository, attempt, workflow and commit. Write its normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`; rerun the same `runs locate` command with `--evidence-file="{OUTBOX}/ci-evidence.json"`. Record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word (it names the ambiguous references, the branch conflict such as `Supply branch={x} in its checkout`, or the unavailable evidence and its reference):
+   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word:
      - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
      - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
      - `Recommended: none — only you know which run you meant`.
@@ -349,7 +363,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --ci-selection-file="{CI_SELECTION_FILE}" >/dev/null || exit 1
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro. A changed generation restarts at Step 3 regardless of older fix or context rows.
+   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
 5. Record the runtime and the run's modes, then finish:
    ```bash
    "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
@@ -426,7 +440,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
@@ -457,7 +471,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      ```bash
      "{BKIT}" context fetch --idx={IDX} --script="docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh" --fid={FID} --month={YYYYMM} --file="{STATUS}" --ci-selection-file="{CI_SELECTION_FILE}"
      ```
-   Narrate each block's outcome (`outcome`) separately, and always note the blocks with fetch issues.
+   Narrate each block's `outcome` separately, naming the blocks with fetch issues.
    With selected CI, adapt legacy blocks only in this temporary script to honor all selection pins and emit the identity receipt plus complete nonempty logs. A mapped fallback writes normalized metadata/job/log evidence through the same `context fetch` validator. Require `outcome: checked` for the selected CI block collected in this generation; unchecked, skipped, missing, partial or mismatched CI evidence → **Failure Path** before diagnosis. Older context artifacts cannot satisfy this check.
 3. Confirm the current Step 3 artifact. When `TEST_SOURCE` = ci, narrate the selected identity and that no local gate executed; do not label it local output. Otherwise confirm the local-test artifact. Do not re-run the tests here:
    - **If** `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md` is non-empty → narrate `[bkit-debug] local test output CHECKED — captured by Step 3`.
diff --git a/.claude/commands/bkit-design.md b/.claude/commands/bkit-design.md
index d12d969d9..7908ac8ac 100644
--- a/.claude/commands/bkit-design.md
+++ b/.claude/commands/bkit-design.md
@@ -208,7 +208,7 @@ description: "Design Feature — Autonomous design phase"
 
 ## 🤖 Step 3 — Grill
 
-1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`) with `counters max`.
+1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`):
    ```bash
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=design
    "{BKIT}" counters max --point=design.grill --file="{STATUS}" --workflow=design
@@ -237,7 +237,7 @@ description: "Design Feature — Autonomous design phase"
      - State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
    - Look up facts in the repo, docs and tools, and never ask the owner for them. Pending lookups hold back only the questions that depend on them.
    - Decide nothing on the owner's behalf.
-   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the whole round counts as the single turn of `GRILL_TURNS` it replaces.
+   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the round still counts as one turn of `GRILL_TURNS`.
    - Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=grill >/dev/null || exit 1
@@ -275,6 +275,9 @@ description: "Design Feature — Autonomous design phase"
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
+     ```bash
+     "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.grill --from-grill=docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md >/dev/null || exit 1
+     ```
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
@@ -293,6 +296,7 @@ description: "Design Feature — Autonomous design phase"
 - [ ] Interview held
 - [ ] Grill decisions appended
 - [ ] Draft acceptance scenario recorded
+- [ ] Assumed answers recorded (`decisions record`)
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index 57edecded..216c0b002 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -173,7 +173,7 @@ description: "Ship Feature — Autonomous merge and archive"
    "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
    ```
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
+   Open the run and record the runtime:
    ```bash
    "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
@@ -487,7 +487,7 @@ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failur
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
    ```
-   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. The invocation, its operations and receipts live in the book-root status file (`{STATUS}` under `$BOOK_ROOT`), so a resumed ship run reuses them:
+   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
    ```bash
    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
    ```
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 52947b7ee..6465c2f1c 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -222,7 +222,7 @@ An unconfigured host keeps its wait mechanism.
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
@@ -398,7 +398,7 @@ An unconfigured host keeps its wait mechanism.
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
@@ -841,7 +841,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left, so the owner decides the open gaps.
+    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
 12. **Else** → **Failure Path**.
 
@@ -944,7 +944,7 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
-This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop counted across the run against `build.holistic.maxAttempts` without resetting, while unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
    ```bash
@@ -1306,7 +1306,7 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
 
-This block appends the roadmap row in the worktree only, closes and commits the run with `ending: held` and `publish: false`, posts its telemetry, report and artifact links, and releases the lock. It pushes nothing:
+This block closes the run in the worktree only and releases the lock. It pushes nothing:
 
 ```bash
 "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=build --fid={FID} >/dev/null || exit 1
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index 9159d1c40..22fb2a550 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -117,16 +117,29 @@ Debug Feature — Autonomous diagnosis and remediation
 
 ## 🤖 Loop Question
 
-1. **If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
-2. Read the loop's progress:
+1. Read the loop's progress:
+
    ```bash
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
-   **If** exit non-zero → **Failure Path**.
+
+   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+   ```bash
+   set -- --point=debug.soak --question="Q1 — Soak"
+   if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+   if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   ```
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
    - The question — first match wins:
      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -162,7 +175,7 @@ Debug Feature — Autonomous diagnosis and remediation
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-   Then push the record to the remote, never to a branch that has an open PR:
+   Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
    ```
@@ -176,6 +189,7 @@ Debug Feature — Autonomous diagnosis and remediation
 ### 🔒 Gate — Loop Question
 
 - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
 - [ ] Stop wrote a handover and released the lock
@@ -331,7 +345,7 @@ Debug Feature — Autonomous diagnosis and remediation
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → the validated selection explicitly chooses local discovery or proves no red run; clear the held CI identity.
    - **If** exit 80 → use the existing mapped metadata/jobs read fallback, retaining the printed request identity, exact repository, attempt, workflow and commit. Write its normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`; rerun the same `runs locate` command with `--evidence-file="{OUTBOX}/ci-evidence.json"`. Record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word (it names the ambiguous references, the branch conflict such as `Supply branch={x} in its checkout`, or the unavailable evidence and its reference):
+   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word:
      - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
      - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
      - `Recommended: none — only you know which run you meant`.
@@ -348,7 +362,7 @@ Debug Feature — Autonomous diagnosis and remediation
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --ci-selection-file="{CI_SELECTION_FILE}" >/dev/null || exit 1
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro. A changed generation restarts at Step 3 regardless of older fix or context rows.
+   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
 5. Record the runtime and the run's modes, then finish:
    ```bash
    "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
@@ -425,7 +439,7 @@ Debug Feature — Autonomous diagnosis and remediation
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
@@ -456,7 +470,7 @@ Debug Feature — Autonomous diagnosis and remediation
      ```bash
      "{BKIT}" context fetch --idx={IDX} --script="docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh" --fid={FID} --month={YYYYMM} --file="{STATUS}" --ci-selection-file="{CI_SELECTION_FILE}"
      ```
-   Narrate each block's outcome (`outcome`) separately, and always note the blocks with fetch issues.
+   Narrate each block's `outcome` separately, naming the blocks with fetch issues.
    With selected CI, adapt legacy blocks only in this temporary script to honor all selection pins and emit the identity receipt plus complete nonempty logs. A mapped fallback writes normalized metadata/job/log evidence through the same `context fetch` validator. Require `outcome: checked` for the selected CI block collected in this generation; unchecked, skipped, missing, partial or mismatched CI evidence → **Failure Path** before diagnosis. Older context artifacts cannot satisfy this check.
 3. Confirm the current Step 3 artifact. When `TEST_SOURCE` = ci, narrate the selected identity and that no local gate executed; do not label it local output. Otherwise confirm the local-test artifact. Do not re-run the tests here:
    - **If** `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md` is non-empty → narrate `[bkit-debug] local test output CHECKED — captured by Step 3`.
diff --git a/.cursor/commands/bkit-design.md b/.cursor/commands/bkit-design.md
index 2b368c5dd..5fca6adc5 100644
--- a/.cursor/commands/bkit-design.md
+++ b/.cursor/commands/bkit-design.md
@@ -207,7 +207,7 @@ Design Feature — Autonomous design phase
 
 ## 🤖 Step 3 — Grill
 
-1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`) with `counters max`.
+1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`):
    ```bash
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=design
    "{BKIT}" counters max --point=design.grill --file="{STATUS}" --workflow=design
@@ -236,7 +236,7 @@ Design Feature — Autonomous design phase
      - State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
    - Look up facts in the repo, docs and tools, and never ask the owner for them. Pending lookups hold back only the questions that depend on them.
    - Decide nothing on the owner's behalf.
-   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the whole round counts as the single turn of `GRILL_TURNS` it replaces.
+   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the round still counts as one turn of `GRILL_TURNS`.
    - Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=grill >/dev/null || exit 1
@@ -274,6 +274,9 @@ Design Feature — Autonomous design phase
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
+     ```bash
+     "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.grill --from-grill=docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md >/dev/null || exit 1
+     ```
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
@@ -292,6 +295,7 @@ Design Feature — Autonomous design phase
 - [ ] Interview held
 - [ ] Grill decisions appended
 - [ ] Draft acceptance scenario recorded
+- [ ] Assumed answers recorded (`decisions record`)
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 9ddb2f89b..bac52c838 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -172,7 +172,7 @@ Ship Feature — Autonomous merge and archive
    "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
    ```
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
+   Open the run and record the runtime:
    ```bash
    "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
@@ -486,7 +486,7 @@ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failur
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
    ```
-   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. The invocation, its operations and receipts live in the book-root status file (`{STATUS}` under `$BOOK_ROOT`), so a resumed ship run reuses them:
+   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
    ```bash
    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
    ```
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index edb9b76a3..13a818678 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -226,7 +226,7 @@ An unconfigured host keeps its wait mechanism.
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item. **Else** → take each recommendation:
    ```bash
-   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md"
+   "{BKIT}" decisions apply --by=headless --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
    ```
    Route:
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
@@ -402,7 +402,7 @@ An unconfigured host keeps its wait mechanism.
 ### 🔒 Gate — Decision Pause
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
-- [ ] Questions asked in the session, or recommendations taken (`decisions apply --by=headless`)
+- [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=headless --point`)
 - [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
@@ -845,7 +845,7 @@ Run § Pending takeovers first.
     - **If** exit 0 **and** `VERIFY_ROUNDS` < `PAUSE_MAX` → Step 9. Fixable gaps and group-gate failures are always fixed, never asked.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS **and** `LIMIT_ASK` = true → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left to fix the group gate, so the owner decides whether to try another round.
     - **If** exit 0 **and** `VERIFY_VERDICT` = PASS → **Failure Path** — no round is left to fix the group gate.
-    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left, so the owner decides the open gaps.
+    - **If** exit 0 → `PAUSE_QUESTION` = `VERIFY_GAPS` → **Decision Pause** — no round is left.
     - **Else** → **Failure Path**.
 12. **Else** → **Failure Path**.
 
@@ -948,7 +948,7 @@ Run § Pending takeovers first.
 
 ## 🧠 Step 10 — Plan Verify Holistic
 
-This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop counted across the run against `build.holistic.maxAttempts` without resetting, while unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
+This step checks the whole feature against the plan after the last group, and again after any later groups. Fixable gaps and gate failures enter a fix loop limited by `build.holistic.maxAttempts`; unfixable or exhausted items go to **Decision Pause**. Report and fix-log names carry `{RUN}` to keep prior files.
 
 1. Derive the attempt the holistic report is named for:
    ```bash
@@ -1310,7 +1310,7 @@ This step checks the whole feature against the plan after the last group, and ag
 
 **Held close:** Run the blocks below, then sub-steps 11-12 and Gate 16. Sub-steps 1-10 are for a published run only.
 
-This block appends the roadmap row in the worktree only, closes and commits the run with `ending: held` and `publish: false`, posts its telemetry, report and artifact links, and releases the lock. It pushes nothing:
+This block closes the run in the worktree only and releases the lock. It pushes nothing:
 
 ```bash
 "{BKIT}" roadmap feature --root="{WORKTREE_PATH}" --workflow=build --fid={FID} >/dev/null || exit 1
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index d9becf99d..d9a1a8cf6 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -121,16 +121,29 @@ $ARGUMENTS
 
 ## 🤖 Loop Question
 
-1. **If** `LOOP_ASK` = false → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking` → return to the calling step.
-2. Read the loop's progress:
+1. Read the loop's progress:
+
    ```bash
    "{BKIT}" counters progress --file="{STATUS}" --workflow=debug --check=debug-run-tests --fix={LOOP_FIX}
    ```
-   **If** exit non-zero → **Failure Path**.
+
+   Clear `LOOP_ROUTINE`. Hold newest `debug-failure-diagnose-*.md` (`fix`) or `debug-failure-soak-*-log.md` (`soak`) as `LOOP_ARTIFACT`, empty when none.
+   - **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
+   - **If** exit non-zero **and** `LOOP_ASK` = false → `LOOP_TREND_LINE` = `progress could not be read` → step 2.
+
    Hold `trend` as `LOOP_TREND`, `counts` as `LOOP_COUNTS` and `trendLine` as `LOOP_TREND_LINE`.
-   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
+   **If** `LOOP_LIMIT` is not held **and** `LOOP_TREND` != `stuck` **and** `LOOP_TREND` != `worse` → `LOOP_ROUTINE` = true → step 2.
+
+2. **If** `LOOP_ASK` = false **and** `LOOP_ROUTINE` is not held → record the choice:
+   ```bash
+   set -- --point=debug.soak --question="Q1 — Soak"
+   if [ "{LOOP_POINT}" = "fix" ]; then set -- --point=debug.fix --question="Q1 — Fix"; fi
+   if [ -n "{LOOP_ARTIFACT}" ]; then set -- "$@" --artifact="{LOOP_ARTIFACT}"; fi
+   "{BKIT}" decisions record --file="{STATUS}" --workflow=debug --chose="B) Try again" --reason="{LOOP_TREND_LINE}" "$@" >/dev/null || exit 1
+   ```
+   **If** `LOOP_ASK` = false **or** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND_LINE})` → return to the calling step.
 3. Ask the owner in this session; plain text, not through a host question tool. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier. One message:
-   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then the newest diagnosis (`debug-failure-diagnose-*.md`) or soak log (`debug-failure-soak-*-log.md`) in one line each.
+   - `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}`, then `Failures per test round: {LOOP_COUNTS}`, then `LOOP_ARTIFACT` in one line.
    - The question — first match wins:
      - **If** `LOOP_LIMIT` = true → `**Q1 — Soak:** The soak attempts are used up. {LOOP_TREND_LINE} Stop here instead of trying one more set of attempts?`.
      - **If** `LOOP_POINT` = `fix` → `**Q1 — Fix:** {LOOP_TREND_LINE} Stop here instead of trying again?`.
@@ -166,7 +179,7 @@ $ARGUMENTS
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
 5. Create `docs/plans/{YYYYMM}/logs/{FID}/debug-handover.md` with the question, the answer, and the line `Stopped by the owner; run stays IN_PROGRESS. /bkit-debug {FID} resumes at Step 3.`
-   Then push the record to the remote, never to a branch that has an open PR:
+   Push the record, never to a branch with an open PR:
    ```bash
    "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
    ```
@@ -180,6 +193,7 @@ $ARGUMENTS
 ### 🔒 Gate — Loop Question
 
 - [ ] Asked only with `ask` = true, not headless, and `trend` stuck or worse (`counters progress`), or the soak limit used up
+- [ ] Unasked non-routine choices recorded (`decisions record`)
 - [ ] Used-up soak given its allowance on `Try again` (`counters grant`)
 - [ ] Wait and reply recorded (`owner-pause`, `owner-answer`)
 - [ ] Stop wrote a handover and released the lock
@@ -335,7 +349,7 @@ $ARGUMENTS
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → the validated selection explicitly chooses local discovery or proves no red run; clear the held CI identity.
    - **If** exit 80 → use the existing mapped metadata/jobs read fallback, retaining the printed request identity, exact repository, attempt, workflow and commit. Write its normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`; rerun the same `runs locate` command with `--evidence-file="{OUTBOX}/ci-evidence.json"`. Record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word (it names the ambiguous references, the branch conflict such as `Supply branch={x} in its checkout`, or the unavailable evidence and its reference):
+   - **If** exit 8 or 82 → ask the owner in this session; plain text, not through a host question tool. One message, `**Q1 — CI run:**` with the engine's message carried word for word:
      - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
      - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
      - `Recommended: none — only you know which run you meant`.
@@ -352,7 +366,7 @@ $ARGUMENTS
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --ci-selection-file="{CI_SELECTION_FILE}" >/dev/null || exit 1
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
-   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro. A changed generation restarts at Step 3 regardless of older fix or context rows.
+   Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
 5. Record the runtime and the run's modes, then finish:
    ```bash
    "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
@@ -429,7 +443,7 @@ $ARGUMENTS
    Hold `value` as `LOOP_ATTEMPT`, `max` as `LOOP_MAX` and `ask` as `LOOP_ASK`.
    Route — first match wins:
    - **If** exit 0 → `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak` → **Loop Question** → Step 4.
-   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up, so the owner decides: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
+   - **If** exit 1 **and** `LOOP_ASK` = true → `debug.soak.maxAttempts` is used up: `LOOP_POINT` = `soak`, `LOOP_FIX` = `debug-failure-soak`, `LOOP_LIMIT` = true → **Loop Question** → Step 4.
    - **Else** → **Failure Path** (exit 1: `debug.soak.maxAttempts` used up, max-retry exhaustion).
 6. **Else** → **Failure Path**.
 
@@ -460,7 +474,7 @@ $ARGUMENTS
      ```bash
      "{BKIT}" context fetch --idx={IDX} --script="docs/plans/{YYYYMM}/logs/{FID}/context-fetch-{DEBUG_ATTEMPT}-{IDX}.sh" --fid={FID} --month={YYYYMM} --file="{STATUS}" --ci-selection-file="{CI_SELECTION_FILE}"
      ```
-   Narrate each block's outcome (`outcome`) separately, and always note the blocks with fetch issues.
+   Narrate each block's `outcome` separately, naming the blocks with fetch issues.
    With selected CI, adapt legacy blocks only in this temporary script to honor all selection pins and emit the identity receipt plus complete nonempty logs. A mapped fallback writes normalized metadata/job/log evidence through the same `context fetch` validator. Require `outcome: checked` for the selected CI block collected in this generation; unchecked, skipped, missing, partial or mismatched CI evidence → **Failure Path** before diagnosis. Older context artifacts cannot satisfy this check.
 3. Confirm the current Step 3 artifact. When `TEST_SOURCE` = ci, narrate the selected identity and that no local gate executed; do not label it local output. Otherwise confirm the local-test artifact. Do not re-run the tests here:
    - **If** `docs/plans/{YYYYMM}/logs/{FID}/context-tests-local-{DEBUG_ATTEMPT}.md` is non-empty → narrate `[bkit-debug] local test output CHECKED — captured by Step 3`.
diff --git a/.opencode/commands/bkit-design.md b/.opencode/commands/bkit-design.md
index b8084ca54..57145ab80 100644
--- a/.opencode/commands/bkit-design.md
+++ b/.opencode/commands/bkit-design.md
@@ -211,7 +211,7 @@ $ARGUMENTS
 
 ## 🤖 Step 3 — Grill
 
-1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`) with `counters max`.
+1. Read the runtime: `runtime assert`, then the grill settings (`bkit.workflows.design.grill`):
    ```bash
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=design
    "{BKIT}" counters max --point=design.grill --file="{STATUS}" --workflow=design
@@ -240,7 +240,7 @@ $ARGUMENTS
      - State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
    - Look up facts in the repo, docs and tools, and never ask the owner for them. Pending lookups hold back only the questions that depend on them.
    - Decide nothing on the owner's behalf.
-   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the whole round counts as the single turn of `GRILL_TURNS` it replaces.
+   - End the turn's message with the line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends the interview; the design goes on with what is settled.` Add `Or say "one by one" and I'll ask them one at a time.` when the turn asks 3 or more questions. **If** the owner replies "one by one" → ask each question of the turn in its own message; the round still counts as one turn of `GRILL_TURNS`.
    - Narrate `design grill: turn {k} of {GRILL_TURNS}` → record the wait → end turn → wait for answers:
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=design --type=owner-pause --field=reason=grill >/dev/null || exit 1
@@ -278,6 +278,9 @@ $ARGUMENTS
    - "don't know" → `Open`.
    - Empty section → `None.`
    - **If** nobody was asked → add the line `No human interviewed this run ({ask:false|headless}, {RUNTIME}); every answer is assumed.` under `Grill decisions`.
+     ```bash
+     "{BKIT}" decisions record --file="{STATUS}" --workflow=design --point=design.grill --from-grill=docs/plans/{YYYYMM}/logs/{FID}/design-grill-{RUN}.md >/dev/null || exit 1
+     ```
 
    Decide `DRAFT_REVIEW`:
    - **If** the human accepted the draft (its last question `Settled`) → `reviewed in the design interview`.
@@ -296,6 +299,7 @@ $ARGUMENTS
 - [ ] Interview held
 - [ ] Grill decisions appended
 - [ ] Draft acceptance scenario recorded
+- [ ] Assumed answers recorded (`decisions record`)
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 089b296ca..8af396f0d 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -176,7 +176,7 @@ $ARGUMENTS
    "{BKIT}" status path --workflow=ship --fid="{FID}" --month="{YYYYMM}"
    ```
    Then hold `path` as `STATUS` and `bookRoot` as `BOOK_ROOT`.
-   Open the run and record the runtime. The block refuses a checkout not on `SHIP_BRANCH` (15), clears stale sentinels, and writes the `workflow-started` and `ship-start-workflow` rows:
+   Open the run and record the runtime:
    ```bash
    "{BKIT}" workflows start --workflow=ship --fid="{FID}" --month="{YYYYMM}" --file="{STATUS}" --branch="{SHIP_BRANCH}" --session-dir="{SESSION_DIR}" --lock-held --token="{LOCK_TOKEN}" || exit 1
    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
@@ -490,7 +490,7 @@ Refresh `FEATURE_CODE_STATE` from `featureCodeState`; non-zero exit → **Failur
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=ship-deferred-sweep >/dev/null || exit 2
    ```
-   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. The invocation, its operations and receipts live in the book-root status file (`{STATUS}` under `$BOOK_ROOT`), so a resumed ship run reuses them:
+   Get the sweep's invocation id from the engine and keep `invocation` as `INVOCATION`. A resumed ship run reuses it:
    ```bash
    "{BKIT}" status invocation --workflow=ship --step=ship-deferred-sweep --file="{STATUS}" --agent=bkit-ship-deferred-sweep
    ```
diff --git a/DETAILS.md b/DETAILS.md
index 48c078a68..2850f7fc5 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,9 +347,9 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2185 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2188 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>412 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>252 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>253 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>182 symbols · 4 files"]
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index e73f77c4f..aaf294cbb 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -396,6 +396,56 @@ function exceptionEntries(lines, fieldLines) {
     }
     return out;
 }
+/** The choice rows a workflow wrote for a choice it took without the owner, a repeated row once. */
+function choiceRowsOf(rows) {
+    const seen = new Set();
+    return rows.filter((r) => {
+        if (r.type !== "decision-answer" || typeof r.point !== "string")
+            return false;
+        if (typeof r.question !== "string" || typeof r.chose !== "string")
+            return false;
+        const key = JSON.stringify(r);
+        if (seen.has(key))
+            return false;
+        seen.add(key);
+        return true;
+    });
+}
+/** The state a rolled-up build row's item reached at ship, from the decision file's folded rows. */
+function stateAtShip(row, read) {
+    const file = str(row.file) ?? str(row.artifact) ?? "";
+    if (read(file) === null)
+        return `state unknown (${file} not found)`;
+    const item = decisionItems(read, file).find((i) => i.n === row.q);
+    if (item === undefined)
+        return `state unknown (Q${String(row.q)} not found in ${file})`;
+    if (item.rejected)
+        return item.deferred
+            ? "Rejected by you at ship, written as a needs-decision deferral."
+            : "Rejected by you at ship.";
+    if (!item.assumed)
+        return "Confirmed by you at ship.";
+    return item.deferred
+        ? "Not confirmed at ship, written as a needs-decision deferral."
+        : "Not confirmed at ship.";
+}
+/** One line of `## Decisions Taken Without You` for a choice row. */
+function choiceLine(row, workflow, read) {
+    const point = String(row.point);
+    const artifact = str(row.artifact) ?? str(row.file);
+    const tail = artifact === undefined ? "" : ` (\`${artifact}\`)`;
+    const who = `(${str(row.why) ?? "unknown"}, ${str(row.runtime) ?? "unknown"})`;
+    const question = String(row.question);
+    const numbered = typeof row.q === "number" && !/^Q\d+\b/.test(question) ? `Q${row.q} — ${question}` : question;
+    const head = `- ${point} ${numbered}:`;
+    if (point === "design.grill")
+        return `${head} the design assumes ${String(row.chose)} ${who}.${row.assumed === true ? " Needs your confirmation at the plan's Acceptance Scenario box." : ""}${tail}`;
+    const reason = str(row.reason) === undefined ? "" : ` — ${str(row.reason)}`;
+    const base = `${head} taken as ${String(row.chose)}${reason} ${who}.`;
+    if (row.assumed !== true || !point.startsWith("build."))
+        return `${base}${tail}`;
+    return `${base} ${workflow === "ship" ? stateAtShip(row, read) : "Needs your confirmation: ship asks."}${tail}`;
+}
 export function buildSummary(input) {
     const { workflow } = input;
     const groups = stepGroups(input.rows);
@@ -576,28 +626,40 @@ export function buildSummary(input) {
         else
             concerns.push(`${g.label} CONCERNS`);
     }
+    const ownChoices = choiceRowsOf(input.rows);
     // The Decision Pause: accepted items in this run's decision files.
     const decided = groups
         .filter((g) => g.step === "build-decision")
         .flatMap((g) => g.rows.flatMap(({ row }) => artifactsOf(row)));
     const acceptItems = decided.flatMap((rel) => decisionItems(read, rel, "build")
         .filter((i) => /^Accept\b/.test(i.decision ?? ""))
-        .map((i) => ({ assumed: i.assumed, line: `${rel}: Decision: ${i.decision}` })));
+        .map((i) => ({
+        assumed: i.assumed,
+        line: `${rel}: Decision: ${i.decision}`,
+        rel,
+        n: i.n,
+        title: i.title,
+        decision: i.decision ?? "",
+    })));
     // `Accept (assumed)`: taken without the owner (`ask: false` or headless); ship asks to confirm.
-    const assumed = acceptItems.filter((a) => a.assumed).map((a) => a.line);
+    const assumedItems = acceptItems.filter((a) => a.assumed);
+    const assumed = assumedItems.map((a) => a.line);
     const accepted = acceptItems.filter((a) => !a.assumed).map((a) => a.line);
     if (accepted.length > 0)
         concerns.push(`${accepted.length} item(s) accepted at the Decision Pause`);
     if (assumed.length > 0)
         concerns.push(`${assumed.length} item(s) accepted without the owner (assumed; ship asks to confirm)`);
     // Ship: assumed Accepts the owner rejected or never confirmed; ship merged anyway.
-    const unconfirmed = workflow === "ship"
+    const unconfirmedItems = workflow === "ship"
         ? input.decisionFiles.flatMap((rel) => decisionItems(read, rel)
             .filter((i) => i.assumed)
-            .map((i) => `\`${rel}\` Q${i.n} — ${i.title}${i.rejected ? " (rejected)" : ""}`))
+            .map((i) => ({ rel, item: i })))
         : [];
-    if (unconfirmed.length > 0)
-        concerns.push(`shipped with ${unconfirmed.length} assumed item(s) the owner did not confirm`);
+    if (unconfirmedItems.length > 0)
+        concerns.push(`shipped with ${unconfirmedItems.length} assumed item(s) the owner did not confirm`);
+    const grillAssumed = ownChoices.filter((r) => r.point === "design.grill" && r.assumed === true);
+    if (workflow === "design" && grillAssumed.length > 0)
+        concerns.push(`${grillAssumed.length} grill answer(s) assumed without the owner`);
     if (input.deferralsAdded > 0)
         concerns.push(`${input.deferralsAdded} deferral(s) from this run remain open`);
     const verdict = fails.length > 0 ? "FAIL" : concerns.length > 0 ? "CONCERNS" : "PASS";
@@ -633,6 +695,23 @@ export function buildSummary(input) {
         out.push("", input.plans.length === 0
             ? "Plan tasks: no plan file."
             : `Plan tasks: ${tasks.filter((t) => t.done).length} of ${tasks.length} ticked in ${input.plans.map((p) => `\`${p.path}\``).join(", ")}.`, "", input.publish === false ? "Publish: held" : "Publish: pr", ...(input.publish === false ? ["", "Docs: not synced (ship syncs on landing)"] : []));
+    const choices = choiceRowsOf([
+        ...(workflow === "ship" ? (input.featureRows ?? []) : []),
+        ...ownChoices,
+    ]);
+    const covered = new Set(choices
+        .filter((r) => typeof r.file === "string")
+        .map((r) => `${String(r.file)}\0${String(r.q)}`));
+    const legacy = [
+        ...assumedItems
+            .filter((a) => !covered.has(`${a.rel}\0${a.n}`))
+            .map((a) => `- build Q${a.n} ${a.title}: taken as ${a.decision}. Needs your confirmation: ship asks. (\`${a.rel}\`)`),
+        ...unconfirmedItems
+            .filter((u) => !covered.has(`${u.rel}\0${u.item.n}`))
+            .map((u) => `- build Q${u.item.n} ${u.item.title}: ${u.item.decision ?? "assumed"}. ${u.item.rejected ? "Rejected by you at ship" : "Not confirmed at ship"}; each is a needs-decision deferral. (\`${u.rel}\`)`),
+    ];
+    const taken = [...choices.map((r) => choiceLine(r, workflow, read)), ...legacy];
+    out.push("", "## Decisions Taken Without You", "", ...(taken.length > 0 ? taken : ["None"]));
     out.push("", "## Steps", "", "| Step | Verdict | Failures | Attempts | Artifact |", "| --- | --- | --- | --- | --- |");
     for (const g of groups) {
         const { row } = lastOf(g);
@@ -712,8 +791,6 @@ export function buildSummary(input) {
         const pr = input.pr;
         out.push("", "## Pull Request", "", `PR #${pr.number}: +${pr.additions} / -${pr.deletions} lines across ${pr.changedFiles} files.`);
     }
-    if (unconfirmed.length > 0)
-        out.push("", "## Ship Completed with Assumed Items", "", "Accepted without the owner and not confirmed; each is a `needs-decision` deferral.", "", ...unconfirmed.map((u) => `- ${u}`));
     // Documentation warnings: advisory only, never part of the verdict.
     const docWarnings = documentationWarnings(input.rows, read);
     if (docWarnings.length > 0) {
@@ -745,7 +822,6 @@ export function buildSummary(input) {
         }
     }
     items.push(...accepted.map((a) => `- Accepted: ${a}`));
-    items.push(...assumed.map((a) => `- Assumed, not confirmed: ${a}`));
     for (const rel of workflow === "build" ? input.decisionFiles : []) {
         // A pause file the resume reads as never written asked nothing.
         if (unwrittenPause(read, rel))
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 9ff551a63..e910272b8 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1845,6 +1845,15 @@ function summaryVerb(ctx) {
                 .map((f) => rel(path.join(logDir, f)))
             : [],
         read,
+        featureRows: workflow === "ship"
+            ? events
+                .filter((e) => e.type === "decision-answer" &&
+                typeof e.point === "string" &&
+                ["design", "build", "debug"].includes(String(e.workflow)) &&
+                typeof e.at === "string" &&
+                e.at < started.at)
+                .sort((a, b) => Date.parse(String(a.at)) - Date.parse(String(b.at)))
+            : undefined,
         workstreams: organised === undefined ? undefined : parseWorkstreams(organised),
         suggestedPlans: organised === undefined ? undefined : parsePlans(organised),
         organised,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index cead15931..5f6067f19 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -94,11 +94,11 @@ Not scanned; run the rollup with `--reachability`.
 <!-- prettier-ignore -->
 | File | Evaluates at import | Downstream files | of which tests |
 | --- | --- | --- | --- |
-| `.bkit/core/engine/shared/text.ts` | `Symbol` | 235 | 144 |
-| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 217 | 134 |
-| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 217 | 134 |
-| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 217 | 134 |
-| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 217 | 134 |
+| `.bkit/core/engine/shared/text.ts` | `Symbol` | 236 | 145 |
+| `.bkit/core/engine/checks/after/ci-yml.ts` | `CI_SCRIPT_UNITS.flat` | 218 | 135 |
+| `.bkit/core/engine/checks/tips/index.ts` | `STAR_TIP.replace` | 218 | 135 |
+| `.bkit/core/engine/commands/workflow/branches.ts` | `LEDGERS.map` | 218 | 135 |
+| `.bkit/core/engine/commands/workflow/workflows.ts` | `Error` | 218 | 135 |
 
 1 further file nothing imports, though an entrypoint is supposed to do work when it loads. In the JSON report only.
 
@@ -126,9 +126,9 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>303 symbols · 18 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2185 symbols · 59 files"]
+    n_bkit_core_engine_commands["commands<br/>2188 symbols · 59 files"]
     n_bkit_core_engine_install["install<br/>412 symbols · 22 files"]
-    n_bkit_core_engine_ledgers["ledgers<br/>252 symbols · 6 files"]
+    n_bkit_core_engine_ledgers["ledgers<br/>253 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
     n_bkit_core_engine_shared["shared<br/>161 symbols · 13 files<br/>1 open finding"]
     n_bkit_core_engine_tools["tools<br/>182 symbols · 4 files"]
@@ -300,7 +300,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_steps["steps<br/>96 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_summary["summary<br/>37 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>25 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tests["tests<br/>162 symbols · 1 files"]
@@ -329,7 +329,7 @@ flowchart LR
     subgraph gn_bkit_core_engine_ledgers[".bkit/core/engine/ledgers"]
       n_bkit_core_engine_ledgers_compact["compact<br/>8 symbols · 1 files"]
       n_bkit_core_engine_ledgers_journal["journal<br/>18 symbols · 1 files"]
-      n_bkit_core_engine_ledgers_status["status<br/>90 symbols · 1 files"]
+      n_bkit_core_engine_ledgers_status["status<br/>91 symbols · 1 files"]
     end
     subgraph gn_bkit_core_engine_render[".bkit/core/engine/render"]
       n_bkit_core_engine_render_hosts["hosts<br/>32 symbols · 1 files"]
@@ -430,6 +430,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|14| n_bkit_core_engine_commands_workflow_prs
   n_bkit_core_engine_commands_workflow_context -->|14| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_steps -->|14| n_bkit_core_engine_commands_workflow_challenge
+  n_bkit_core_engine_commands_workflow_summary -->|14| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_summary_findings -->|14| n_bkit_core_engine_commands_workflow_challenge
   n_bkit_core_engine_install_modules_claude -->|14| n_bkit_core_engine_install_write
   nscripts_harvest -->|14| n_bkit_core_engine_ledgers_telemetry
@@ -441,7 +442,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_junit -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_ledgers -->|13| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_run_facts -->|13| n_bkit_core_engine_ledgers_telemetry
-  n_bkit_core_engine_commands_workflow_summary -->|13| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tests_changed -->|13| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_tracker -->|13| n_bkit_core_engine_shared_json
   n_bkit_core_engine_install_modules_core -->|13| n_bkit_core_engine_shared_json
@@ -796,7 +796,7 @@ flowchart LR
   linkStyle 82 stroke:#59636e,stroke-width:6px
   linkStyle 83 stroke:#59636e,stroke-width:6px
   linkStyle 84 stroke:#59636e,stroke-width:6px
-  linkStyle 85 stroke:#59636eb3,stroke-width:3px
+  linkStyle 85 stroke:#59636e,stroke-width:6px
   linkStyle 86 stroke:#59636eb3,stroke-width:3px
   linkStyle 87 stroke:#59636eb3,stroke-width:3px
   linkStyle 88 stroke:#59636eb3,stroke-width:3px
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index ded780e4d..70ddcdb53 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -4,7 +4,7 @@
     "reason": "1113 wave 12: related issues are written with their URL"
   },
   "workflows": {
-    "ceiling": 56692,
+    "ceiling": 56689,
     "reason": "1113 wave 12: related issues are written with their URL"
   }
 }
