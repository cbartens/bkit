diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index d02d67800..d7c96a581 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -96,7 +96,7 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and hand over at step 7 headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -243,7 +243,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
-   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+   - **If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **Else** → take each recommendation:
    ```bash
    "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
@@ -251,7 +251,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
-   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
@@ -355,7 +355,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. Record the wait (step 4 `owner-pause` block). On a headless resume stopping again at the same open question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -367,13 +367,17 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}" --question
      ```
    - **Else** → push the record, but NEVER onto a branch with an open PR:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+     ```
+   - On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+     ```bash
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
      ```
-   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+   Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
 8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -384,7 +388,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+- [ ] Hard blockers asked in a session, or handed over at step 7 when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 - [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
diff --git a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
index 2effd75b4..2609523fe 100644
--- a/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-debug/SKILL.md
@@ -147,7 +147,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
@@ -178,7 +178,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
-5. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+5. Skip the diff and `@bkit-debug-abort-handover` on a repeated headless `Stop` (use the `--no-comment` call below). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -189,9 +189,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Repeat headless stop (keeps `bkit:question`, posts no second comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
-   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 6. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -330,12 +334,17 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
      - **If** exit 0 → re-run this sub-step.
      - **Else** → **Failure Path**.
    - **Else** → **Failure Path**.
-2. Open the run inside the worktree:
+2. Open the run inside the worktree and record the runtime:
    ```bash
    cd "{WORKTREE_PATH}" && mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
+   ```bash
+   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
+   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
+   ```
+   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 3. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
@@ -357,17 +366,19 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → local discovery is selected or no red run exists; clear the held CI identity.
    - **If** exit 80 → use the mapped metadata and jobs fallback, keeping the printed request identity, repository, attempt, workflow and commit. Write normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`, rerun `runs locate` with `--evidence-file="{OUTBOX}/ci-evidence.json"`, and record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
-     - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
-     - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
-     - `Recommended: none — only you know which run you meant`.
-     - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-     - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
-     - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
-     - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
-     - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
-     - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
+   - **If** exit 8 or 82:
+     - **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+     - **Else** → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
+       - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
+       - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
+       - `Recommended: none — only you know which run you meant`.
+       - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
+       - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
+       - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
+       - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+       - **If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+       - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
+       - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
      Persist only the validated file, then rederive gates and current-generation state:
    ```bash
@@ -375,15 +386,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Antigravit
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the runtime and the run's modes, then finish:
+5. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
    "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
    ```
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
 ### 🔒 Gate 2 — Worktree Setup
 
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 4b47ae9c7..febcf6372 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -787,7 +787,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
-   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
@@ -825,7 +825,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
      ```
 
-3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+3. For a headless resume over the same `Stop`, run only the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -836,11 +836,16 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Headless resume re-stop (restores `bkit:question`, skips the handover comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 11a82ba14..913bf005a 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -97,7 +97,7 @@ description: "Build Feature — Autonomous implementation (Codex)"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and hand over at step 7 headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -244,7 +244,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
-   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+   - **If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **Else** → take each recommendation:
    ```bash
    "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
@@ -252,7 +252,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
-   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
@@ -356,7 +356,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. Record the wait (step 4 `owner-pause` block). On a headless resume stopping again at the same open question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -368,13 +368,17 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}" --question
      ```
    - **Else** → push the record, but NEVER onto a branch with an open PR:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+     ```
+   - On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+     ```bash
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
      ```
-   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+   Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
 8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -385,7 +389,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+- [ ] Hard blockers asked in a session, or handed over at step 7 when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 - [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
diff --git a/.agents/skills/bkit-debug/SKILL.md b/.agents/skills/bkit-debug/SKILL.md
index a09d70e1e..c72709fbc 100644
--- a/.agents/skills/bkit-debug/SKILL.md
+++ b/.agents/skills/bkit-debug/SKILL.md
@@ -148,7 +148,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
@@ -179,7 +179,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
-5. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+5. Skip the diff and `@bkit-debug-abort-handover` on a repeated headless `Stop` (use the `--no-comment` call below). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -190,9 +190,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Repeat headless stop (keeps `bkit:question`, posts no second comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
-   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 6. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -331,12 +335,17 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
      - **If** exit 0 → re-run this sub-step.
      - **Else** → **Failure Path**.
    - **Else** → **Failure Path**.
-2. Open the run inside the worktree:
+2. Open the run inside the worktree and record the runtime:
    ```bash
    mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
+   ```bash
+   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
+   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
+   ```
+   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 3. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
@@ -358,17 +367,19 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → local discovery is selected or no red run exists; clear the held CI identity.
    - **If** exit 80 → use the mapped metadata and jobs fallback, keeping the printed request identity, repository, attempt, workflow and commit. Write normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`, rerun `runs locate` with `--evidence-file="{OUTBOX}/ci-evidence.json"`, and record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
-     - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
-     - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
-     - `Recommended: none — only you know which run you meant`.
-     - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-     - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
-     - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
-     - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
-     - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
-     - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
+   - **If** exit 8 or 82:
+     - **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+     - **Else** → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
+       - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
+       - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
+       - `Recommended: none — only you know which run you meant`.
+       - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
+       - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
+       - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
+       - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+       - **If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+       - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
+       - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
      Persist only the validated file, then rederive gates and current-generation state:
    ```bash
@@ -376,15 +387,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation (Codex)"
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the runtime and the run's modes, then finish:
+5. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
    "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
    ```
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
 ### 🔒 Gate 2 — Worktree Setup
 
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index 2d998f4a6..0b683dcd0 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -789,7 +789,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
-   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
@@ -827,7 +827,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
      ```
 
-3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+3. For a headless resume over the same `Stop`, run only the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -838,11 +838,16 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Headless resume re-stop (restores `bkit:question`, skips the handover comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
diff --git a/.bkit/cloud.md b/.bkit/cloud.md
index fafbf196d..daf948c1c 100644
--- a/.bkit/cloud.md
+++ b/.bkit/cloud.md
@@ -572,7 +572,8 @@ The tracker keys are read at step scope, never job-wide. The workflow grants `id
 <!-- prettier-ignore -->
 | Verdict / reason | Cause | Action |
 | --- | --- | --- |
-| `pass` | The issue carries `bkit:auto`. | None. |
+| `pass` | The issue carries `bkit:auto` (and any `bkit:question` wait has a matching owner answer). | None. |
+| `waiting` | The issue carries `bkit:question` with no matching owner answer. | Answer the open question on the decision/handover and re-trigger. |
 | `label-absent` | The issue lost `bkit:auto` (kill switch). | Re-add the label to resume. |
 | `no-issue` | No tracker issue is recorded for the run. | Link the issue (`bkit:fid=` marker or branch FID). |
 | `no-agent` | `bkit.cloud.agent` names no router job, or its credential is missing; the `jobs` column names the missing secret. | Set the named `BKIT_` secret, or run `bkit install --auto=<agent>`. |
@@ -618,9 +619,16 @@ The slash command body is already in the checked-out repo (mirrored to `.claude/
 | `dev` (post-merge) | no-op — the merge already happened | → `/bkit-debug {FID}` (capped) |
 | `main` | manual only | manual only |
 
+**Open-question wait and cross-phase resume (`bkit:question`):** When the issue carries `bkit:question`, `bkit_gate` calls `bkit workflows waiting --phase="$PHASE" --issue="$ISSUE" --fid="$FID" --check-answered --json` from the `dev` checkout against `pr-head`.
+
+- With no matching owner answer (CI has no managed-run `active` marker, so manager answers and `why: rerun` rows do not settle a wait in CI), `bkit_gate` logs `waiting`, writes the summary row, skips dispatch (`skip=true`) and exits green.
+- When a matching owner answer permits continuation of a waiting build, either CI conclusion (`success` selecting ship or `failure` selecting debug) resumes `build` with the issue as `arg` and the full `{FID}`, leaving the saved run and step intact.
+- After agent success in all three runner jobs (`run`, `opencode` and `codex`), `bkit workflows waiting --summary-file="$GITHUB_STEP_SUMMARY"` checks the feature worktree for a new open question. An unresolved wait appends `### Waiting on open question` to the job summary and exits 1 (job ends red) while `status.jsonl` stays `IN_PROGRESS` with no `workflow-failed` row. Actual agent failures skip that check and stay red on their own error.
+- **Host limits:** Cursor runs through its native Automations rather than `bkit-cloud.yml`, and Antigravity has no cloud runner job in `bkit-cloud.yml`.
+
 **Build still running (`feat/**`):** Before dispatch, read the branch's `docs/plans/*/logs/{FID}/status.jsonl` from `origin`:
 
-- A `build` `workflow-started` row with no later `workflow-done` / `workflow-failed`, and the newest build row < 30 min old → `/bkit-build` owns the branch → no-op.
+- A `build` `workflow-started` row with no later `workflow-done` / `workflow-failed`, and the newest build row < 30 min old → `/bkit-build` owns the branch → no-op, unless `bkit_gate` confirmed a released, owner-answered build wait (`WAIT_RESUMED=true`).
 - The newest build row >= 30 min old → abandoned → dispatch.
 - No file, or an unreadable one → dispatch.
 
diff --git a/.bkit/core/.bkit/cloud.md b/.bkit/core/.bkit/cloud.md
index 7ca7b741c..361c5e4b9 100644
--- a/.bkit/core/.bkit/cloud.md
+++ b/.bkit/core/.bkit/cloud.md
@@ -572,7 +572,8 @@ The tracker keys are read at step scope, never job-wide. The workflow grants `id
 <!-- prettier-ignore -->
 | Verdict / reason | Cause | Action |
 | --- | --- | --- |
-| `pass` | The issue carries `bkit:auto`. | None. |
+| `pass` | The issue carries `bkit:auto` (and any `bkit:question` wait has a matching owner answer). | None. |
+| `waiting` | The issue carries `bkit:question` with no matching owner answer. | Answer the open question on the decision/handover and re-trigger. |
 | `label-absent` | The issue lost `bkit:auto` (kill switch). | Re-add the label to resume. |
 | `no-issue` | No tracker issue is recorded for the run. | Link the issue (`bkit:fid=` marker or branch FID). |
 | `no-agent` | `bkit.cloud.agent` names no router job, or its credential is missing; the `jobs` column names the missing secret. | Set the named `BKIT_` secret, or run `bkit install --auto=<agent>`. |
@@ -618,9 +619,16 @@ The slash command body is already in the checked-out repo (mirrored to `.claude/
 | `dev` (post-merge) | no-op — the merge already happened | → `/bkit-debug {FID}` (capped) |
 | `main` | manual only | manual only |
 
+**Open-question wait and cross-phase resume (`bkit:question`):** When the issue carries `bkit:question`, `bkit_gate` calls `bkit workflows waiting --phase="$PHASE" --issue="$ISSUE" --fid="$FID" --check-answered --json` from the `dev` checkout against `pr-head`.
+
+- With no matching owner answer (CI has no managed-run `active` marker, so manager answers and `why: rerun` rows do not settle a wait in CI), `bkit_gate` logs `waiting`, writes the summary row, skips dispatch (`skip=true`) and exits green.
+- When a matching owner answer permits continuation of a waiting build, either CI conclusion (`success` selecting ship or `failure` selecting debug) resumes `build` with the issue as `arg` and the full `{FID}`, leaving the saved run and step intact.
+- After agent success in all three runner jobs (`run`, `opencode` and `codex`), `bkit workflows waiting --summary-file="$GITHUB_STEP_SUMMARY"` checks the feature worktree for a new open question. An unresolved wait appends `### Waiting on open question` to the job summary and exits 1 (job ends red) while `status.jsonl` stays `IN_PROGRESS` with no `workflow-failed` row. Actual agent failures skip that check and stay red on their own error.
+- **Host limits:** Cursor runs through its native Automations rather than `bkit-cloud.yml`, and Antigravity has no cloud runner job in `bkit-cloud.yml`.
+
 **Build still running (`feat/**`):** Before dispatch, read the branch's `docs/plans/*/logs/{FID}/status.jsonl` from `origin`:
 
-- A `build` `workflow-started` row with no later `workflow-done` / `workflow-failed`, and the newest build row < 30 min old → `/bkit-build` owns the branch → no-op.
+- A `build` `workflow-started` row with no later `workflow-done` / `workflow-failed`, and the newest build row < 30 min old → `/bkit-build` owns the branch → no-op, unless `bkit_gate` confirmed a released, owner-answered build wait (`WAIT_RESUMED=true`).
 - The newest build row >= 30 min old → abandoned → dispatch.
 - No file, or an unreadable one → dispatch.
 
diff --git a/.bkit/core/.bkit/trackers.md b/.bkit/core/.bkit/trackers.md
index 696cbf041..2f75bdb37 100644
--- a/.bkit/core/.bkit/trackers.md
+++ b/.bkit/core/.bkit/trackers.md
@@ -135,9 +135,10 @@ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected,
 | `fid-format` | FID slug regex assertion. `ISSUE_ID` empty (any tracker) → any lowercase slug; a minted FID has no all-digit word; a finished minted name repeats as `-b`, `-c`, … (`bkit fids resolve`) | `^[0-9]+-[a-z0-9-]+$` | `^[a-z]+-[0-9]+-[a-z0-9-]+$` | `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` | no strict assert |
 | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
 | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
-| `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
-| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable. Printed `labels: null` (failed engine read) → one MCP read of the labels, then write them plus `add` minus `remove`; the read failing → write the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` after the lock and keeps the waiting `next:*` before it. Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`, `bkit:question`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
+| `issue-update-review` | Close hand-off keeps phase, sets `next:*` where applicable and clears `bkit:question`. Printed `labels: null` (failed engine read) → one MCP read of the labels, then write them plus `add` minus `remove`; the read failing → write the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-failed` | Additive `bkit:failed` (clears `bkit:question`); `next:debug` only for an explicit debug target, otherwise clears `next:*` after the lock and keeps the waiting `next:*` before it. Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| Waiting handover (`--question`) | Additive `bkit:question` while keeping the phase label and clearing `bkit:failed` and `next:*`; `workflows handover --post --question` writes labels and review state (printed `labelsWrite.done: false` → same one-read MCP fallback as `issue-update-failed`) | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes). Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
 | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index b69a72125..eea521f8c 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -1018,7 +1018,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=worker`, `manager` or `owner`) writes no row for a file `decisions check` refuses and exits 6 (every form passes an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
-  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
+  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run hands over at step 7 with `bkit:question` and stays `IN_PROGRESS`, never taking the Failure Path (§ Ask points).
 - **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
@@ -1028,7 +1028,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). In an active managed run, see § Managed-run ask-point authority for manager answers. Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
-- **Stop:** the owner says stop → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_SHOW` and the decision file, ending with the resume line) → `workflows handover --post` (comment posted, `--push` only when `PUBLISH` is true) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
+- **Stop:** the owner says stop, or a headless run hits an open question → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_HANDOVER_SHOW` and the decision file, ending with the resume line) → `workflows handover --post --question` (comment posted, `bkit:question` added, `review` state on Linear/Jira, `--push` only when `PUBLISH` is true; on a headless re-stop at the same open question, skips `@bkit-debug-abort-handover` and passes `--no-comment`) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` clears `bkit:question` at Step 1 and resumes at the open decision file (following a recorded authorized answer, asking again in a live session, or stopping again headless). The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
 #### Ask points
 
@@ -1053,7 +1053,11 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD`, a group's `comments` text aside, or when `bkit.testing.maxLoadPerCore` takes another value → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
 - **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=worker --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
-- **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
+- **Open questions and who is there:** Separate whether the run can go on (a recommendation exists and `ask` is false) from who is there to answer an open question (a hard blocker, owner-reserved choice, or recommended `Stop`).
+  - **Live session:** asks the owner in session and waits; `Stop` hands over `IN_PROGRESS` with `bkit:question`.
+  - **Active managed run:** routes Group 2 points to the manager and escalates Group 4 points to the owner (§ Managed-run ask-point authority).
+  - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
+  - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
 
@@ -1161,7 +1165,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 
 **Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
 
-**Evidence selection (Steps 1-2):** parse the named existing branch with `branches parse --workflow=debug`, then adopt it with `worktrees setup --branch` when supplied. Resolve prompt, current human issue text and active status with `runs locate`, validating branch and commit ancestry. Exit 0 selects red CI; exit 1 selects local discovery only after an explicit local choice or a proven no-red result. Exit 80 enters the mapped read fallback and revalidates its normalized evidence; ambiguous or unavailable references and branch conflicts ask the owner a formatted question (`**Q1 — CI run:**`; an ambiguous branch asks `**Q1 — Branch:**`) before tests or edits, and the answer is written to `{SESSION_DIR}/owner-answer.md` and parsed again. `status meta --ci-selection-file` persists the validated selection atomically and `status route` rederives gates. Resolution runs before downstream resume; a changed `ciGeneration` returns to Step 3 and requires fresh context.
+**Evidence selection (Steps 1-2):** parse the named existing branch with `branches parse --workflow=debug`, then adopt it with `worktrees setup --branch` when supplied. Step 2 records `runtime row` + `runtime assert` right after `workflows start` so `RUNTIME_HEADLESS` is held before `runs locate`. Resolve prompt, current human issue text and active status with `runs locate`, validating branch and commit ancestry. Exit 0 selects red CI; exit 1 selects local discovery only after an explicit local choice or a proven no-red result. Exit 80 enters the mapped read fallback and revalidates its normalized evidence; ambiguous or unavailable references (exit 8 or 82) route `RUNTIME_HEADLESS` = true or owner `Stop` to **Loop Question** steps 5-6 (ending `resumes at Step 2.`, never the Failure Path), and in a live session ask the owner a formatted question (`**Q1 — CI run:**`; an ambiguous branch asks `**Q1 — Branch:**`) before tests or edits, writing the answer to `{SESSION_DIR}/owner-answer.md` and parsing again. `status meta --ci-selection-file` persists the validated selection atomically and `status route` rederives gates. Resolution runs before downstream resume; a changed `ciGeneration` returns to Step 3 and requires fresh context.
 
 **Selected CI loop:** Step 3 passes saved `--ci-run` / `--ci-url`, records `source: ci` and `ciGeneration`, and does not run a local discovery gate until a matching-generation DONE remediation or soak row exists. Local rounds keep their clamp records; CI evidence rounds have no local clamp. The CI evidence round's `failures` is the selected run's failed job count when `runs locate` read the jobs (capstone left out), else unknown. Step 4 requires freshly checked complete selected-run logs with the matching identity receipt; partial or unavailable evidence stops diagnosis. `[repro]` routes to Step 5 once per generation: YES proceeds directly to Diagnose or Soak; NO blocks resolution. Steps 5-8 carry the selected identity and stamp their rows with `ciGeneration`. At close, every branch, including `main` without a PR, requires the configured gate and selected workflow to pass at the exact head held from the final successful push or dispatch. A missing pushed head stops before success. Original and verifying run links stay separate in the comment and final report. A red, skipped, cancelled, absent or unavailable verification blocks success.
 
@@ -1556,7 +1560,8 @@ When `issues labels --write` or `workflows fail --post` cannot read current labe
 | Build close | `next:ship`, including held local close. |
 | Debug close | `next:ship` in PR mode; none in direct `dev` mode. |
 | Ship close | `--phase=merged` replaces the phase and clears every `next:*`. |
-| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock (`workflows fail` without `--token`, `issues labels --failed=on`) keeps the waiting `next:*`. |
+| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock (`workflows fail` without `--token`, `issues labels --failed=on`) keeps the waiting `next:*`. Clears `bkit:question`. |
+| Wait | Question handover (`workflows handover --post --question` / `issues labels --question=on`) keeps the phase label, adds `bkit:question`, clears `bkit:failed` and `next:*`, and moves Linear/Jira to `review`. |
 
 Build Steps 7-14 post-code failures (code, test, gate, challenge, verify or CI) pass `/bkit-debug {FID}` as `--next-step`. Steps 1-6 and open-blocker, missing-plan, lock, auth and argument failures omit it. Ship passes its existing debug target on debuggable failures; design, plan, debug and auto failures require human triage and carry no queue label.
 
diff --git a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
index fd51f039c..9c2db07f9 100644
--- a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
@@ -1534,3 +1534,596 @@ describe.skipIf(!hasBash)("bkit-cloud.yml gate step — per-job credential detec
     expect(selectedJobs(outputs)).toEqual([]);
   });
 });
+
+describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resume", () => {
+  const ISSUE = "1211";
+  const PR_NUMBER = "4821";
+  const FID = "1211-waiting-build";
+  const BRANCH = `feat/${FID}`;
+  const MONTH = "202612";
+  const REL = `docs/plans/${MONTH}/logs/${FID}`;
+  const DECISION_REL = `${REL}/build-decision-1-1.md`;
+  const HANDOVER_REL = `${REL}/build-handover.md`;
+  const WAIT_QUESTION = "Continue build after verify limit?";
+
+  let tmpRoot: string;
+  let fixture: Fixture;
+
+  interface PauseSeed {
+    baseMs?: number;
+    released?: boolean;
+    extraRows?: object[];
+    extraFiles?: Record<string, string>;
+  }
+
+  function isoAt(baseMs: number, offsetSeconds: number): string {
+    return new Date(baseMs + offsetSeconds * 1000).toISOString().replace(/\.\d{3}Z$/, "Z");
+  }
+
+  function writeText(root: string, rel: string, content: string): void {
+    const full = path.join(root, rel);
+    fs.mkdirSync(path.dirname(full), { recursive: true });
+    fs.writeFileSync(full, content);
+  }
+
+  function decisionText(): string {
+    return [
+      "Question: VERIFY_GAPS",
+      "From: verify",
+      "Pause step: 7",
+      "Group: 1",
+      "Verify attempt: 2",
+      "",
+    ].join("\n");
+  }
+
+  function handoverText(): string {
+    return [
+      "# Handover",
+      "",
+      `**Q1 — Verify:** ${WAIT_QUESTION}`,
+      "A) Stop — wait here",
+      "B) Try again — run another round",
+      "",
+      `Stopped by the recommendation; run stays IN_PROGRESS. /bkit-build #${ISSUE} resumes at Step 7.`,
+      "",
+    ].join("\n");
+  }
+
+  function runBkitCli(
+    cwd: string,
+    args: string[],
+  ): { status: number | null; stdout: string; stderr: string } {
+    const res = spawnSync(path.join(fixture.workspaceDir, "node_modules/.bin/bkit"), args, {
+      cwd,
+      encoding: "utf8",
+      env: {
+        ...process.env,
+        PATH: `${fixture.stubBinDir}:${process.env.PATH}`,
+        GITHUB_REPOSITORY: "owner/repo",
+        GH_TOKEN: "dummy",
+        STUB_ISSUE_LABELS: "bkit:auto\nbkit:question",
+      },
+    });
+    return { status: res.status, stdout: res.stdout ?? "", stderr: res.stderr ?? "" };
+  }
+
+  function setupWaitingBuild(seed: PauseSeed = {}): {
+    prHeadDir: string;
+    worktreeDir: string;
+    headSha: string;
+  } {
+    const baseMs = seed.baseMs ?? Date.parse("2026-07-01T00:00:00Z");
+    const released = seed.released ?? true;
+
+    // Seed dev with tracker/cloud config, feature row, and a STALE owner answer.
+    writeText(
+      fixture.workspaceDir,
+      "package.json",
+      JSON.stringify({
+        name: "c",
+        bkit: { tracker: { default: "github" }, cloud: { agent: "claude" } },
+      }),
+    );
+    writeText(
+      fixture.workspaceDir,
+      ".bkit/issues.jsonl",
+      JSON.stringify({ schema: 2, kind: "feature", key: FID }) + "\n",
+    );
+    const devHead = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: fixture.workspaceDir,
+      encoding: "utf8",
+    }).stdout.trim();
+    const staleBase = Date.parse("2026-06-01T00:00:00Z");
+    writeText(fixture.workspaceDir, DECISION_REL, decisionText());
+    writeText(fixture.workspaceDir, HANDOVER_REL, handoverText());
+    writeText(
+      fixture.workspaceDir,
+      `${REL}/status.jsonl`,
+      [
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: isoAt(staleBase, 0),
+          decisionLayout: "rows",
+        },
+        {
+          type: "step-done",
+          workflow: "build",
+          at: isoAt(staleBase, 1),
+          step: "build-start-workflow",
+          status: "DONE",
+          artifacts: [],
+          parentSha: devHead,
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: isoAt(staleBase, 2),
+          file: DECISION_REL,
+          gate: "FAIL",
+          sourceChanged: false,
+          loop: {
+            title: "Verify",
+            question: WAIT_QUESTION,
+            options: ["Try again", "Stop"],
+            recommended: "Stop",
+            reason: "the limit is used up",
+            step: 3,
+            attempt: "2",
+            max: "2",
+          },
+        },
+        { type: "owner-pause", workflow: "build", at: isoAt(staleBase, 3), reason: "decision" },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: isoAt(staleBase, 4),
+          file: DECISION_REL,
+          q: 1,
+          answer: "Try again",
+          by: "owner",
+          assumed: false,
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+    git(fixture.workspaceDir, "add", "-A");
+    git(fixture.workspaceDir, "commit", "-qm", "seed stale dev answer");
+    git(fixture.workspaceDir, "push", "-q", "origin", "dev");
+
+    // Independent pr-head checkout on feat/{FID} (mirrors actions/checkout path: pr-head).
+    const prHeadDir = path.join(fixture.workspaceDir, "pr-head");
+    git(fixture.workspaceDir, "clone", "-q", "-b", "dev", fixture.originDir, prHeadDir);
+    git(prHeadDir, "config", "user.email", "t@t.co");
+    git(prHeadDir, "config", "user.name", "t");
+    git(prHeadDir, "checkout", "-q", "-b", BRANCH);
+    const featParentSha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: prHeadDir,
+      encoding: "utf8",
+    }).stdout.trim();
+
+    const rows: object[] = [
+      { type: "workflow-started", workflow: "build", at: isoAt(baseMs, 0), decisionLayout: "rows" },
+      {
+        type: "step-done",
+        workflow: "build",
+        at: isoAt(baseMs, 1),
+        step: "build-start-workflow",
+        status: "DONE",
+        artifacts: [],
+        parentSha: featParentSha,
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        at: isoAt(baseMs, 2),
+        step: "build-plan-tasks",
+        status: "DONE",
+        group: 1,
+        artifacts: [],
+        parentSha: featParentSha,
+      },
+    ];
+    if (released) {
+      writeText(prHeadDir, DECISION_REL, decisionText());
+      writeText(prHeadDir, HANDOVER_REL, handoverText());
+      rows.push(
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: isoAt(baseMs, 3),
+          file: DECISION_REL,
+          gate: "FAIL",
+          sourceChanged: false,
+          loop: {
+            title: "Verify",
+            question: WAIT_QUESTION,
+            options: ["Try again", "Stop"],
+            recommended: "Stop",
+            reason: "the limit is used up",
+            step: 3,
+            attempt: "2",
+            max: "2",
+          },
+        },
+        { type: "owner-pause", workflow: "build", at: isoAt(baseMs, 4), reason: "decision" },
+      );
+    } else {
+      fs.rmSync(path.join(prHeadDir, DECISION_REL), { force: true });
+      fs.rmSync(path.join(prHeadDir, HANDOVER_REL), { force: true });
+    }
+    if (seed.extraRows) rows.push(...seed.extraRows);
+    writeText(
+      prHeadDir,
+      `${REL}/status.jsonl`,
+      rows.map((r) => JSON.stringify(r)).join("\n") + "\n",
+    );
+    if (seed.extraFiles) {
+      for (const [rel, content] of Object.entries(seed.extraFiles)) {
+        writeText(prHeadDir, rel, content);
+      }
+    }
+    git(prHeadDir, "add", "-A");
+    git(prHeadDir, "commit", "-qm", `chore(${FID}): pause state bkit [auto route]`);
+    git(prHeadDir, "push", "-u", "-q", "origin", BRANCH);
+    const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: prHeadDir,
+      encoding: "utf8",
+    }).stdout.trim();
+
+    // Matching feature worktree off the dev workspace (as the runner's worktree model holds).
+    git(fixture.workspaceDir, "fetch", "-q", "origin", BRANCH);
+    const worktreeDir = path.join(fixture.workspaceDir, ".worktrees", FID);
+    git(
+      fixture.workspaceDir,
+      "worktree",
+      "add",
+      "-q",
+      "-B",
+      BRANCH,
+      worktreeDir,
+      `origin/${BRANCH}`,
+    );
+
+    return { prHeadDir, worktreeDir, headSha };
+  }
+
+  function runWaitingCtx(conclusion: "success" | "failure", headSha: string): RunResult {
+    return runCtxStep(fixture, {
+      EVENT: "workflow_run",
+      CONCLUSION: conclusion,
+      BRANCH,
+      COMMIT_MSG: `chore(${FID}): pause state bkit [auto route]`,
+      HEAD_SHA: headSha,
+      HEAD_DIR: "pr-head",
+      STUB_PR_NUMBER: PR_NUMBER,
+      STUB_PR_BODY: `<!-- bkit:issue=#${ISSUE} bkit:fid=${FID} -->`,
+      STUB_ISSUE_LABELS: "bkit:auto\nbkit:question",
+      SEL_AGENT: "claude",
+      SEL_DISPATCHED: "claude",
+    });
+  }
+
+  function verdictMatches(summary: string, verdict: string): boolean {
+    return new RegExp(`^\\|.*\\|\\s*${verdict}\\s*\\|`, "m").test(summary);
+  }
+
+  function pushActiveBuildStep(prHeadDir: string): string {
+    const statusPath = path.join(prHeadDir, `${REL}/status.jsonl`);
+    const nowIso = isoAt(Date.now() - 10_000, 0);
+    const parentSha = spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: prHeadDir,
+      encoding: "utf8",
+    }).stdout.trim();
+    fs.appendFileSync(
+      statusPath,
+      JSON.stringify({
+        type: "step-done",
+        workflow: "build",
+        at: nowIso,
+        step: "build-decision",
+        status: "DONE",
+        artifacts: [DECISION_REL],
+        parentSha,
+      }) + "\n",
+    );
+    git(prHeadDir, "add", "-A");
+    git(prHeadDir, "commit", "-qm", `chore(${FID}): resumed build active bkit [auto route]`);
+    git(prHeadDir, "push", "-q", "origin", BRANCH);
+    return spawnSync("git", ["rev-parse", "HEAD"], {
+      cwd: prHeadDir,
+      encoding: "utf8",
+    }).stdout.trim();
+  }
+
+  function assertAnsweredBuildResumesOnce(conclusion: "success" | "failure"): string {
+    const baseMs = Date.parse("2026-07-01T00:00:00Z");
+    const { prHeadDir, worktreeDir, headSha } = setupWaitingBuild({
+      baseMs,
+      extraRows: [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: isoAt(baseMs, 5),
+          file: DECISION_REL,
+          q: 1,
+          answer: "Try again",
+          by: "owner",
+          assumed: false,
+        },
+      ],
+    });
+    const handoverBefore = fs.readFileSync(path.join(worktreeDir, HANDOVER_REL), "utf8");
+
+    const ctxResult = runWaitingCtx(conclusion, headSha);
+    expect(ctxResult.status, ctxResult.stderr).toBe(0);
+    expect(ctxResult.outputs.skip).toBe("false");
+    expect(ctxResult.outputs.phase).toBe("build");
+    expect(ctxResult.outputs.arg).toBe(ISSUE);
+    expect(ctxResult.outputs.issue).toBe(ISSUE);
+    expect(ctxResult.outputs.fid).toBe(FID);
+
+    const autoCtx = runBkitCli(fixture.workspaceDir, [
+      "runs",
+      "context",
+      `--phase=${ctxResult.outputs.phase}`,
+      `--arg=${ctxResult.outputs.arg}`,
+      "--json",
+    ]);
+    expect(autoCtx.status, autoCtx.stderr).toBe(0);
+    const parsedAuto = JSON.parse(autoCtx.stdout) as {
+      phase: string;
+      mode: string;
+      issueId: string;
+    };
+    expect(parsedAuto.phase).toBe("build");
+    expect(parsedAuto.mode).toBe("BRIEF");
+    expect(parsedAuto.issueId).toBe(ISSUE);
+
+    const startRes = runBkitCli(worktreeDir, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${FID}`,
+      `--month=${MONTH}`,
+      "--json",
+    ]);
+    expect(startRes.status, startRes.stderr).toBe(0);
+    const started = JSON.parse(startRes.stdout) as {
+      file: string;
+      resumed: boolean;
+      run: number;
+      openDecision: { file: string } | null;
+    };
+    expect(started.resumed).toBe(true);
+    expect(started.run).toBe(1);
+    expect(fs.realpathSync(started.file)).toBe(
+      fs.realpathSync(path.join(worktreeDir, `${REL}/status.jsonl`)),
+    );
+    expect(started.openDecision?.file).toBe(DECISION_REL);
+
+    const resumeRes = runBkitCli(worktreeDir, [
+      "status",
+      "resume",
+      "--workflow=build",
+      `--file=${started.file}`,
+      "--json",
+    ]);
+    expect(resumeRes.status, resumeRes.stderr).toBe(0);
+    const resumed = JSON.parse(resumeRes.stdout) as {
+      active: boolean;
+      after: string | null;
+      number: number;
+    };
+    expect(resumed.active).toBe(true);
+    expect(resumed.after).toBe("build-plan-tasks");
+    expect(resumed.number).toBeGreaterThan(1);
+
+    const answersRes = runBkitCli(worktreeDir, [
+      "decisions",
+      "answers",
+      `--file=${DECISION_REL}`,
+      "--json",
+    ]);
+    expect(answersRes.status, answersRes.stderr).toBe(0);
+    const answers = JSON.parse(answersRes.stdout) as {
+      items: Array<{ q: number; answer: string; by: string }>;
+    };
+    expect(answers.items).toHaveLength(1);
+    expect(answers.items[0]).toMatchObject({ q: 1, answer: "Try again", by: "owner" });
+
+    const rows = fs
+      .readFileSync(started.file, "utf8")
+      .trim()
+      .split("\n")
+      .map((l) => JSON.parse(l) as { type: string; workflow: string });
+    expect(rows.filter((r) => r.type === "workflow-started")).toHaveLength(1);
+    expect(rows.filter((r) => r.workflow === "ship" || r.workflow === "debug")).toEqual([]);
+    expect(fs.readFileSync(path.join(worktreeDir, HANDOVER_REL), "utf8")).toBe(handoverBefore);
+
+    // Replay the trigger while the resumed build owns the branch: no second dispatch.
+    const activeSha = pushActiveBuildStep(prHeadDir);
+    const replay = runWaitingCtx(conclusion, activeSha);
+    expect(replay.status, replay.stderr).toBe(0);
+    expect(replay.outputs.skip).toBe("true");
+    expect(replay.outputs.phase).toBeUndefined();
+    return ctxResult.outputs.phase ?? "";
+  }
+
+  beforeEach(() => {
+    tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-wait-"));
+    fixture = setupFixture(tmpRoot);
+  });
+
+  afterEach(() => {
+    fs.rmSync(tmpRoot, { recursive: true, force: true });
+  });
+
+  it("both CI triggers skip an unanswered build and report waiting", () => {
+    const { prHeadDir, headSha } = setupWaitingBuild();
+    const handoverBefore = fs.readFileSync(path.join(prHeadDir, HANDOVER_REL), "utf8");
+    const statusBefore = fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8");
+
+    for (const conclusion of ["success", "failure"] as const) {
+      const result = runWaitingCtx(conclusion, headSha);
+      expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
+      expect(result.outputs.skip, conclusion).toBe("true");
+      expect(result.outputs.phase, conclusion).toBeUndefined();
+      expect(result.outputs.arg, conclusion).toBeUndefined();
+      expect(verdictMatches(result.summary, "waiting"), `${conclusion}: ${result.summary}`).toBe(
+        true,
+      );
+      expect(fs.readFileSync(path.join(prHeadDir, HANDOVER_REL), "utf8"), conclusion).toBe(
+        handoverBefore,
+      );
+      expect(fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8"), conclusion).toBe(
+        statusBefore,
+      );
+    }
+  });
+
+  it("CI success routes ship to the answered build", () => {
+    expect(assertAnsweredBuildResumesOnce("success")).toBe("build");
+  });
+
+  it("CI failure routes debug to the answered build", () => {
+    expect(assertAnsweredBuildResumesOnce("failure")).toBe("build");
+  });
+
+  it("neither trigger accepts a stale, unrelated or unauthorized answer", () => {
+    const baseMs = Date.parse("2026-07-01T00:00:00Z");
+    const cases: Array<{ name: string; extraRows: object[] }> = [
+      { name: "stale answer only on dev", extraRows: [] },
+      {
+        name: "automatic Stop answer",
+        extraRows: [
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: isoAt(baseMs, 5),
+            file: DECISION_REL,
+            q: 1,
+            answer: "Stop",
+            by: "worker",
+            assumed: true,
+          },
+        ],
+      },
+      {
+        name: "answer for another decision file",
+        extraRows: [
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: isoAt(baseMs, 5),
+            file: `${REL}/build-decision-1-9.md`,
+            q: 1,
+            answer: "Try again",
+            by: "owner",
+            assumed: false,
+          },
+        ],
+      },
+      {
+        name: "rerun answer",
+        extraRows: [
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: isoAt(baseMs, 5),
+            file: DECISION_REL,
+            q: 1,
+            answer: "Try again",
+            by: "owner",
+            assumed: false,
+            why: "rerun",
+          },
+        ],
+      },
+      {
+        name: "manager answer in CI",
+        extraRows: [
+          {
+            type: "decision-answer",
+            workflow: "build",
+            at: isoAt(baseMs, 5),
+            file: DECISION_REL,
+            q: 1,
+            answer: "Try again",
+            by: "manager",
+            assumed: true,
+            step: 3,
+          },
+        ],
+      },
+    ];
+
+    for (const testCase of cases) {
+      fs.rmSync(tmpRoot, { recursive: true, force: true });
+      tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-wait-case-"));
+      fixture = setupFixture(tmpRoot);
+      const { prHeadDir, headSha } = setupWaitingBuild({ baseMs, extraRows: testCase.extraRows });
+      const statusBefore = fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8");
+
+      for (const conclusion of ["success", "failure"] as const) {
+        const result = runWaitingCtx(conclusion, headSha);
+        expect(result.status, `${testCase.name} (${conclusion}): ${result.stderr}`).toBe(0);
+        expect(result.outputs.skip, `${testCase.name} (${conclusion})`).toBe("true");
+        expect(result.outputs.phase, `${testCase.name} (${conclusion})`).toBeUndefined();
+        expect(
+          verdictMatches(result.summary, "waiting"),
+          `${testCase.name} (${conclusion}): ${result.summary}`,
+        ).toBe(true);
+        expect(
+          fs.readFileSync(path.join(prHeadDir, `${REL}/status.jsonl`), "utf8"),
+          `${testCase.name} (${conclusion})`,
+        ).toBe(statusBefore);
+      }
+    }
+  });
+
+  it("recent activity permits only a released and answered build to resume", () => {
+    // Part 1: released + answered build within the 30-minute window resumes on both triggers.
+    const recentBase = Date.now() - 60_000;
+    const released = setupWaitingBuild({
+      baseMs: recentBase,
+      released: true,
+      extraRows: [
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: isoAt(recentBase, 5),
+          file: DECISION_REL,
+          q: 1,
+          answer: "Try again",
+          by: "owner",
+          assumed: false,
+        },
+      ],
+    });
+    for (const conclusion of ["success", "failure"] as const) {
+      const res = runWaitingCtx(conclusion, released.headSha);
+      expect(res.status, `released ${conclusion}: ${res.stderr}`).toBe(0);
+      expect(res.outputs.skip, `released ${conclusion}`).toBe("false");
+      expect(res.outputs.phase, `released ${conclusion}`).toBe("build");
+      expect(res.outputs.arg, `released ${conclusion}`).toBe(ISSUE);
+    }
+
+    // Part 2: active build still owning the branch within the same 30-minute window blocks both triggers.
+    fs.rmSync(tmpRoot, { recursive: true, force: true });
+    tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-cloud-wait-active-"));
+    fixture = setupFixture(tmpRoot);
+    const active = setupWaitingBuild({
+      baseMs: Date.now() - 30_000,
+      released: false,
+    });
+    for (const conclusion of ["success", "failure"] as const) {
+      const res = runWaitingCtx(conclusion, active.headSha);
+      expect(res.status, `active ${conclusion}: ${res.stderr}`).toBe(0);
+      expect(res.outputs.skip, `active ${conclusion}`).toBe("true");
+      expect(res.outputs.phase, `active ${conclusion}`).toBeUndefined();
+    }
+  });
+});
diff --git a/.bkit/core/engine/audits/templates/templates-content.test.ts b/.bkit/core/engine/audits/templates/templates-content.test.ts
index 37b62e4f2..c69d4ca84 100644
--- a/.bkit/core/engine/audits/templates/templates-content.test.ts
+++ b/.bkit/core/engine/audits/templates/templates-content.test.ts
@@ -2226,3 +2226,22 @@ describe("flake audit ledger reconciliation (.bkit/core/docs/templates/bkit-audi
     expect(flakes).toMatch(/passed on attempt 2/);
   });
 });
+
+describe("tracker guide waiting label documentation", () => {
+  const sliceBetween = (text: string, start: number, end: number) =>
+    end > -1 ? text.slice(start, end) : text.slice(start);
+
+  it("bkit-tracker-guide.md documents bkit:question in transitions and label descriptions", () => {
+    const guide = readTrackerGuide();
+    const phaseTableIdx = guide.indexOf("| Phase event");
+    const humanAssigneesIdx = guide.indexOf("## Human assignees", phaseTableIdx);
+    expect(phaseTableIdx).toBeGreaterThan(-1);
+    const transitionsSection = sliceBetween(guide, phaseTableIdx, humanAssigneesIdx);
+    expect(transitionsSection).toContain("`bkit:question`");
+
+    const labelDescriptionsIdx = guide.indexOf("Role and workflow label descriptions");
+    expect(labelDescriptionsIdx).toBeGreaterThan(-1);
+    const labelDescriptionsLine = guide.slice(labelDescriptionsIdx).split("\n")[0];
+    expect(labelDescriptionsLine).toContain("`bkit:question`");
+  });
+});
diff --git a/.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts b/.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts
index f66f25f99..6894beaaa 100644
--- a/.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/workflow-templates.integration.test.ts
@@ -7,6 +7,7 @@ import * as path from "node:path";
 import { spawnSync } from "node:child_process";
 import { describe, expect, it } from "vitest";
 import { parse as parseYaml } from "yaml";
+import { requireTsx } from "../../../../../vitest.tsx-bin";
 
 /** A step's directory with the workspace prefix and slashes stripped; "." when unset. */
 function normStepDir(v: unknown): string {
@@ -544,6 +545,7 @@ interface CloudJob {
   needs?: string | string[];
   if?: string;
   env?: Record<string, unknown>;
+  outputs?: Record<string, unknown>;
   permissions?: Record<string, string>;
   steps: CloudStep[];
 }
@@ -571,6 +573,9 @@ const writesConfigToml = (st: CloudStep): boolean => /config\.toml/.test(st.run
 const isAlwaysRun = (st: CloudStep): boolean => st.if?.trim() === "always()" && Boolean(st.run);
 const dummyEnv = (st: CloudStep): Record<string, string> =>
   Object.fromEntries(Object.keys(st.env ?? {}).map((k) => [k, `value-${k}`]));
+const jobOutputs = (job: CloudJob): Record<string, unknown> => job.outputs ?? {};
+const isWaitingStep = (st: CloudStep): boolean => (st.run ?? "").includes("workflows waiting");
+const stepCondition = (st: CloudStep): string => (st.if ?? "success()").trim();
 
 describe("bkit-cloud.yml template — dispatch jobs", () => {
   const scriptsDir = import.meta.dirname ?? path.dirname(new URL(import.meta.url).pathname);
@@ -763,4 +768,192 @@ describe("bkit-cloud.yml template — dispatch jobs", () => {
     expect(before.some((st) => st.uses?.startsWith("actions/setup-node@"))).toBe(true);
     expect(before.some((st) => st.uses?.startsWith("pnpm/action-setup@"))).toBe(true);
   });
+
+  it("context job outputs issue and fid for runner jobs", () => {
+    for (const rel of [
+      ".bkit/templates/.github/workflows/bkit-cloud.yml",
+      ".github/workflows/bkit-cloud.yml",
+    ]) {
+      const text = fs.readFileSync(path.join(pkgRoot, rel), "utf-8");
+      const parsed = parseYaml(
+        text.replaceAll("{{CLOUD_RUNNER}}", "ubuntu-latest").replaceAll("{{NODE_VERSION}}", "22"),
+      ) as CloudDoc;
+      const outputs = jobOutputs(parsed.jobs.context!);
+      expect(outputs.issue, `${rel}: context.outputs.issue`).toBe("${{ steps.ctx.outputs.issue }}");
+      expect(outputs.fid, `${rel}: context.outputs.fid`).toBe("${{ steps.ctx.outputs.fid }}");
+      const ctxStep = parsed.jobs.context!.steps.find((st) => st.id === "ctx");
+      expect(ctxStep?.run, `${rel}: ctx step writes issue=`).toContain('echo "issue=');
+      expect(ctxStep?.run, `${rel}: ctx step writes fid=`).toContain('echo "fid=');
+    }
+  });
+
+  it("all three runners report a new feature worktree wait after success", () => {
+    const ISSUE = "1211";
+    const FID = "1211-worktree-wait";
+    const MONTH = "202612";
+    const REL = `docs/plans/${MONTH}/logs/${FID}`;
+    const DECISION_REL = `${REL}/build-decision-1-1.md`;
+    const HANDOVER_REL = `${REL}/build-handover.md`;
+    const WAIT_QUESTION = "Approve sensitive file edit before continuing?";
+
+    const runnerIds = ["run", "opencode", "codex"] as const;
+    const waitingStepOf = (jobId: (typeof runnerIds)[number]): CloudStep => {
+      const job = doc.jobs[jobId]!;
+      const dispatchIdx = job.steps.findIndex(isDispatchStep);
+      expect(dispatchIdx, `${jobId}: no dispatch step`).toBeGreaterThan(-1);
+      const after = job.steps.slice(dispatchIdx + 1);
+      const waitStep = after.find(isWaitingStep);
+      expect(waitStep, `${jobId}: no post-agent workflows waiting step`).toBeDefined();
+      return waitStep!;
+    };
+
+    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-runner-wait-"));
+    try {
+      const ws = path.join(dir, "ws");
+      const stubBin = path.join(dir, "bin");
+      fs.mkdirSync(ws, { recursive: true });
+      fs.mkdirSync(stubBin, { recursive: true });
+
+      const bkitShim = `#!/usr/bin/env bash\nexec "${requireTsx()}" "${path.join(pkgRoot, ".bkit/core/engine/cli.ts")}" "$@"\n`;
+      fs.writeFileSync(path.join(stubBin, "bkit"), bkitShim, { mode: 0o755 });
+      fs.mkdirSync(path.join(ws, "node_modules/.bin"), { recursive: true });
+      fs.writeFileSync(path.join(ws, "node_modules/.bin/bkit"), bkitShim, { mode: 0o755 });
+
+      for (const args of [
+        ["init", "-q", "-b", "dev"],
+        ["config", "user.email", "t@t.co"],
+        ["config", "user.name", "t"],
+      ]) {
+        spawnSync("git", args, { cwd: ws });
+      }
+      fs.writeFileSync(
+        path.join(ws, "package.json"),
+        JSON.stringify({ name: "c", bkit: { tracker: { default: "github" } } }),
+      );
+      fs.mkdirSync(path.join(ws, REL), { recursive: true });
+      fs.writeFileSync(
+        path.join(ws, `${REL}/status.jsonl`),
+        [
+          { type: "workflow-started", workflow: "build", at: "2026-07-01T00:00:00Z" },
+          { type: "workflow-done", workflow: "build", at: "2026-07-01T00:01:00Z", status: "DONE" },
+        ]
+          .map((r) => JSON.stringify(r))
+          .join("\n") + "\n",
+      );
+      spawnSync("git", ["add", "-A"], { cwd: ws });
+      spawnSync("git", ["commit", "-qm", "completed build on dev"], { cwd: ws });
+
+      const wt = path.join(ws, ".worktrees", FID);
+      spawnSync("git", ["worktree", "add", "-q", "-b", `feat/${FID}`, wt], { cwd: ws });
+      const headSha = spawnSync("git", ["rev-parse", "HEAD"], {
+        cwd: wt,
+        encoding: "utf8",
+      }).stdout.trim();
+      fs.mkdirSync(path.join(wt, REL), { recursive: true });
+      fs.writeFileSync(
+        path.join(wt, DECISION_REL),
+        [
+          "Question: VERIFY_GAPS",
+          "From: verify",
+          "Pause step: 7",
+          "Group: 1",
+          "Verify attempt: 2",
+          "",
+        ].join("\n"),
+      );
+      fs.writeFileSync(
+        path.join(wt, HANDOVER_REL),
+        `# Handover\n\n**Q1 — Verify:** ${WAIT_QUESTION}\n`,
+      );
+      const wtStatusPath = path.join(wt, `${REL}/status.jsonl`);
+      const wtStatusContent =
+        [
+          {
+            type: "workflow-started",
+            workflow: "build",
+            at: "2026-07-02T00:00:00Z",
+            decisionLayout: "rows",
+          },
+          {
+            type: "step-done",
+            workflow: "build",
+            at: "2026-07-02T00:00:01Z",
+            step: "build-start-workflow",
+            status: "DONE",
+            artifacts: [],
+            parentSha: headSha,
+          },
+          {
+            type: "decision-counts",
+            workflow: "build",
+            at: "2026-07-02T00:00:02Z",
+            file: DECISION_REL,
+            gate: "FAIL",
+            sourceChanged: false,
+            loop: {
+              title: "Verify",
+              question: WAIT_QUESTION,
+              options: ["Try again", "Stop"],
+              recommended: "Stop",
+              reason: "the limit is used up",
+              step: 3,
+              attempt: "2",
+              max: "2",
+            },
+          },
+          {
+            type: "owner-pause",
+            workflow: "build",
+            at: "2026-07-02T00:00:03Z",
+            reason: "decision",
+          },
+        ]
+          .map((r) => JSON.stringify(r))
+          .join("\n") + "\n";
+      fs.writeFileSync(wtStatusPath, wtStatusContent);
+
+      for (const jobId of runnerIds) {
+        const step = waitingStepOf(jobId);
+        // Must run only on agent success (default or explicit success()), never always() or failure().
+        const cond = stepCondition(step);
+        expect(cond, `${jobId}: post-agent waiting step must not run on failure`).not.toMatch(
+          /always\(\)|failure\(\)/,
+        );
+        expect(step.env?.BKIT_PHASE, `${jobId}: BKIT_PHASE`).toBe(
+          "${{ needs.context.outputs.phase }}",
+        );
+        expect(step.env?.BKIT_ARG, `${jobId}: BKIT_ARG`).toBe("${{ needs.context.outputs.arg }}");
+        expect(step.env?.BKIT_ISSUE, `${jobId}: BKIT_ISSUE`).toBe(
+          "${{ needs.context.outputs.issue }}",
+        );
+        expect(step.env?.BKIT_FID, `${jobId}: BKIT_FID`).toBe("${{ needs.context.outputs.fid }}");
+
+        const summaryFile = path.join(dir, `summary-${jobId}.md`);
+        fs.writeFileSync(summaryFile, "");
+        const res = spawnSync("bash", ["-eo", "pipefail", "-c", step.run!], {
+          cwd: ws,
+          encoding: "utf8",
+          env: {
+            ...process.env,
+            PATH: `${stubBin}:${process.env.PATH}`,
+            GITHUB_STEP_SUMMARY: summaryFile,
+            GITHUB_WORKSPACE: ws,
+            BKIT_PHASE: "build",
+            BKIT_ARG: ISSUE,
+            BKIT_ISSUE: ISSUE,
+            BKIT_FID: FID,
+          },
+        });
+        expect(res.status, `${jobId}: expected exit 1, got ${res.status} (${res.stderr})`).toBe(1);
+        const summary = fs.readFileSync(summaryFile, "utf8");
+        expect(summary, `${jobId}: summary heading`).toContain("### Waiting on open question");
+        expect(summary, `${jobId}: summary question`).toContain(WAIT_QUESTION);
+        expect(fs.readFileSync(wtStatusPath, "utf8"), `${jobId}: status mutated`).toBe(
+          wtStatusContent,
+        );
+      }
+    } finally {
+      fs.rmSync(dir, { recursive: true, force: true });
+    }
+  });
 });
diff --git a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
index 01c2998a9..1a28352e6 100644
--- a/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
+++ b/.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts
@@ -314,3 +314,99 @@ describe("every ask point records the choice it takes without asking", () => {
     }
   });
 });
+
+describe("open questions route to waiting handover, not Failure Path", () => {
+  const readWorkflow = (name: string) => workflows.find((w) => w.name === name)!.content;
+  const h2Section = (content: string, heading: RegExp) => {
+    const all = content.split("\n");
+    const start = all.findIndex((l) => /^## /.test(l) && heading.test(l));
+    expect(start, `no section ${heading}`).toBeGreaterThanOrEqual(0);
+    const rest = all.slice(start + 1);
+    const end = rest.findIndex((l) => /^## /.test(l));
+    return (end < 0 ? rest : rest.slice(0, end)).join("\n");
+  };
+
+  const isExit4Headless = (line: string) =>
+    /exit 4/.test(line) && /`RUNTIME_HEADLESS`\s*=\s*true/.test(line);
+  const sliceToMarker = (text: string, start: number, marker: string) => {
+    const end = text.indexOf(marker, start);
+    return end > -1 ? text.slice(start, end) : text.slice(start);
+  };
+
+  it("no ask point in build, debug, or ship sends an open question to the Failure Path", () => {
+    const build = readWorkflow("bkit-build.md");
+    const limitsLine = build.split("\n").find((l) => l.startsWith("- **Limits:**"));
+    expect(limitsLine, "no Limits line in bkit-build.md").toBeDefined();
+    expect(limitsLine).not.toMatch(/hard blockers[^\n]*Failure Path[^\n]*headless/i);
+
+    const decisionPause = h2Section(build, /Decision Pause/);
+    const exit4Headless = decisionPause.split("\n").filter(isExit4Headless);
+    expect(
+      exit4Headless.length,
+      "no exit 4 RUNTIME_HEADLESS route in Decision Pause",
+    ).toBeGreaterThan(0);
+    for (const line of exit4Headless) {
+      expect(line).not.toContain("Failure Path");
+      expect(line).toMatch(/step 7/i);
+    }
+    const gateIdx = decisionPause.indexOf("### 🔒 Gate — Decision Pause");
+    expect(gateIdx).toBeGreaterThan(-1);
+    expect(decisionPause.slice(gateIdx)).not.toMatch(/hard blockers[^\n]*Failure Path/i);
+
+    const debug = readWorkflow("bkit-debug.md");
+    const step2 = h2Section(debug, /Step 2 — Worktree Setup/);
+    const runtimeRowAt = step2.indexOf('"{BKIT}" runtime row --workflow=debug');
+    const runtimeAssertAt = step2.indexOf(
+      '"{BKIT}" runtime assert --file="{STATUS}" --workflow=debug',
+    );
+    const runsLocateAt = step2.indexOf('"{BKIT}" runs locate');
+    expect(runtimeRowAt).toBeGreaterThan(-1);
+    expect(runtimeAssertAt).toBeGreaterThan(runtimeRowAt);
+    expect(runsLocateAt).toBeGreaterThan(runtimeAssertAt);
+
+    const exit8Start = step2.indexOf("exit 8 or 82");
+    expect(exit8Start).toBeGreaterThan(-1);
+    const exit8Arm = sliceToMarker(step2, exit8Start, "\n   - **Else**");
+    expect(exit8Arm).toMatch(/`RUNTIME_HEADLESS`\s*=\s*true[^\n]*\*\*Loop Question\*\* steps 5-6/);
+    expect(exit8Arm).toMatch(/`Stop`[^\n]*\*\*Loop Question\*\* steps 5-6/);
+    expect(exit8Arm).not.toContain("Failure Path");
+
+    const loopQuestion = h2Section(debug, /Loop Question/);
+    const step2LoopStart = loopQuestion.indexOf("2. Route");
+    const step3LoopStart = loopQuestion.indexOf("3. Ask the owner");
+    expect(step2LoopStart).toBeGreaterThan(-1);
+    expect(step3LoopStart).toBeGreaterThan(step2LoopStart);
+    expect(loopQuestion.slice(step2LoopStart, step3LoopStart)).not.toContain("Failure Path");
+
+    const ship = readWorkflow("bkit-ship.md");
+    const mergeQuestion = h2Section(ship, /Merge Question/);
+    expect(mergeQuestion).not.toContain("**Failure Path**");
+  });
+
+  it("build Decision Pause step 7 records owner-pause for headless stops too", () => {
+    const decisionPause = h2Section(readWorkflow("bkit-build.md"), /Decision Pause/);
+    const step7Match = /^7\.[\s\S]*?(?=^8\. )/m.exec(decisionPause);
+    expect(step7Match, "no step 7 in Decision Pause").not.toBeNull();
+    const step7 = step7Match![0];
+    expect(step7).toContain("owner-pause");
+    expect(step7).not.toMatch(/\*\*If\*\*\s*`PAUSE_ASK`\s*=\s*true[^\n]*owner-pause/);
+  });
+
+  it("workflows.md states the single open-question rule without sending headless blockers to the Failure Path", () => {
+    const doc = fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/.bkit/workflows.md"), "utf-8");
+    const askStart = doc.indexOf("#### Ask points");
+    const managedStart = doc.indexOf("#### Managed-run ask-point authority");
+    expect(askStart).toBeGreaterThan(-1);
+    expect(managedStart).toBeGreaterThan(askStart);
+    const askPoints = doc.slice(askStart, managedStart);
+    expect(askPoints).not.toMatch(/hard blocker[^\n]*Failure Path[^\n]*headless/i);
+    expect(askPoints).toContain("bkit:question");
+    expect(askPoints).toContain("IN_PROGRESS");
+
+    const trackerIdx = doc.indexOf("## Tracker Integration");
+    const githubIdx = doc.indexOf("## GitHub Integration", trackerIdx);
+    expect(trackerIdx).toBeGreaterThan(-1);
+    expect(githubIdx).toBeGreaterThan(trackerIdx);
+    expect(doc.slice(trackerIdx, githubIdx)).toContain("`bkit:question`");
+  });
+});
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index f30536f65..56e689b5a 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -944,7 +944,9 @@ describe("Failure Path", () => {
   it("bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch", () => {
     const build = workflow("build");
     for (const part of [section(build, /Failure Path/), section(build, /Decision Pause/)]) {
-      const calls = commandLines(part, "workflows handover").map((l) => l.trim());
+      const calls = commandLines(part, "workflows handover")
+        .map((l) => l.trim())
+        .filter((l) => !l.includes("--no-comment"));
       const pushing = calls.filter((l) => l.includes("--push"));
       const local = calls.filter((l) => !l.includes("--push"));
       expect(pushing).toHaveLength(1);
@@ -1702,9 +1704,9 @@ describe("build", () => {
 
   it("Decision Pause step 7 quotes the handover show, never PAUSE_SHOW", () => {
     const pause = section(build, /Decision Pause/);
-    const at = pause.indexOf("7. **If** `PAUSE_ASK`");
+    const at = pause.indexOf("\n7. ");
     expect(at).toBeGreaterThanOrEqual(0);
-    const step7 = String(pause.slice(at).split(/\n\d+\. /)[0]);
+    const step7 = String(pause.slice(at + 1).split(/\n\d+\. /)[0]);
     const context = String(step7.split("\n").find((l) => l.includes("Owner Stop:")));
     expect(context).toContain("Owner Stop:");
     expect(context).toContain("PAUSE_HANDOVER_SHOW");
@@ -4377,6 +4379,12 @@ describe("verify and challenge Fixable rules", () => {
 describe("owner Stop writes full handover", () => {
   const bashBlocks = (text: string): string[] =>
     [...text.matchAll(/```bash\n([\s\S]*?)```/g)].map((m) => m[1]!);
+  const hasQuestionNoComment = (line: string): boolean =>
+    line.includes("--question") && line.includes("--no-comment");
+  const sliceUntil = (text: string, start: number, marker: string): string => {
+    const end = text.indexOf(marker, start);
+    return end > -1 ? text.slice(start, end) : text.slice(start);
+  };
 
   it("bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover", () => {
     const loop = section(workflow("debug"), /Loop Question/);
@@ -4412,6 +4420,25 @@ describe("owner Stop writes full handover", () => {
     expect(lockBlock).toBeDefined();
     expect(handoverBlock).not.toContain("locks release");
     expect(loop).toContain("NEVER run `workflows fail`");
+
+    const handoverLines = loop
+      .split("\n")
+      .filter((l) => l.includes('"{BKIT}" workflows handover --post --workflow=debug'));
+    expect(handoverLines.length).toBeGreaterThan(0);
+    for (const line of handoverLines) {
+      expect(line).toContain("--question");
+    }
+    expect(loop).toContain("labelsWrite");
+    expect(loop).toContain("--no-comment");
+    expect(handoverLines.some(hasQuestionNoComment)).toBe(true);
+
+    const step2 = stepBody(workflow("debug"), /Step 2 — Worktree Setup/);
+    const exit8Start = step2.indexOf("exit 8 or 82");
+    expect(exit8Start).toBeGreaterThan(-1);
+    const locateAsk = sliceUntil(step2, exit8Start, "\n   - **Else**");
+    expect(locateAsk).toMatch(/`RUNTIME_HEADLESS`\s*=\s*true[^\n]*\*\*Loop Question\*\* steps 5-6/);
+    expect(locateAsk).toMatch(/`Stop`[^\n]*\*\*Loop Question\*\* steps 5-6/);
+    expect(locateAsk).toContain("resumes at Step 2.");
   });
 
   it("bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover", () => {
@@ -4457,6 +4484,17 @@ describe("owner Stop writes full handover", () => {
     }
     expect(blocks.some((b) => b.includes("locks release"))).toBe(true);
     expect(pause).toContain("NEVER run `workflows fail`");
+
+    const handoverLines = pause
+      .split("\n")
+      .filter((l) => l.includes('"{BKIT}" workflows handover --post --workflow=build'));
+    expect(handoverLines.length).toBeGreaterThanOrEqual(2);
+    for (const line of handoverLines) {
+      expect(line).toContain("--question");
+    }
+    expect(pause).toContain("labelsWrite");
+    expect(pause).toContain("--no-comment");
+    expect(handoverLines.some(hasQuestionNoComment)).toBe(true);
   });
 
   it("bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release", () => {
@@ -4507,6 +4545,17 @@ describe("owner Stop writes full handover", () => {
     );
     expect(afterHandover).not.toContain("**Failure Path**");
     expect(merge).toContain("NEVER run `workflows fail`");
+
+    const handoverLines = merge
+      .split("\n")
+      .filter((l) => l.includes('"{BKIT}" workflows handover --post --workflow=ship'));
+    expect(handoverLines.length).toBeGreaterThan(0);
+    for (const line of handoverLines) {
+      expect(line).toContain("--question");
+    }
+    expect(merge).toContain("labelsWrite");
+    expect(merge).toContain("--no-comment");
+    expect(handoverLines.some(hasQuestionNoComment)).toBe(true);
   });
 });
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 268576b01..d22f21b3b 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -84,7 +84,7 @@ description: "Build Feature — Autonomous implementation"
 
 _No tracker connected, skip step._
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and hand over at step 7 headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -231,7 +231,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
-   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+   - **If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **Else** → take each recommendation:
    ```bash
    "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
@@ -239,7 +239,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
-   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
@@ -343,7 +343,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. Record the wait (step 4 `owner-pause` block). On a headless resume stopping again at the same open question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -355,13 +355,17 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}" --question
      ```
    - **Else** → push the record, but NEVER onto a branch with an open PR:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+     ```
+   - On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+     ```bash
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
      ```
-   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+   Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
 8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -372,7 +376,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+- [ ] Hard blockers asked in a session, or handed over at step 7 when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 - [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
index f2b9d5d55..eba528a35 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-debug.none.txt
@@ -135,7 +135,7 @@ _No tracker connected, skip step._
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
@@ -166,7 +166,7 @@ _No tracker connected, skip step._
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
-5. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+5. Skip the diff and `@bkit-debug-abort-handover` on a repeated headless `Stop` (use the `--no-comment` call below). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -177,9 +177,13 @@ _No tracker connected, skip step._
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Repeat headless stop (keeps `bkit:question`, posts no second comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
-   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 6. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -293,12 +297,17 @@ _No tracker connected, skip step._
      - **If** exit 0 → re-run this sub-step.
      - **Else** → **Failure Path**.
    - **Else** → **Failure Path**.
-2. Open the run inside the worktree:
+2. Open the run inside the worktree and record the runtime:
    ```bash
    mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
+   ```bash
+   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
+   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
+   ```
+   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 3. Write the input file — session prompt, issue text, plan (when present):
    ```bash
    "{BKIT}" workflows input --workflow=debug --fid={FID} --run={DEBUG_ATTEMPT} --file="{STATUS}" --prompt-file="{SESSION_DIR}/prompt.md" --plan="docs/plans/{YYYYMM}/{FID}-plan.md" || exit 1
@@ -319,17 +328,19 @@ _No tracker connected, skip step._
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → local discovery is selected or no red run exists; clear the held CI identity.
    - **If** exit 80 → use the mapped metadata and jobs fallback, keeping the printed request identity, repository, attempt, workflow and commit. Write normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`, rerun `runs locate` with `--evidence-file="{OUTBOX}/ci-evidence.json"`, and record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
-     - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
-     - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
-     - `Recommended: none — only you know which run you meant`.
-     - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-     - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
-     - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
-     - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
-     - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
-     - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
+   - **If** exit 8 or 82:
+     - **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+     - **Else** → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
+       - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
+       - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
+       - `Recommended: none — only you know which run you meant`.
+       - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
+       - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
+       - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
+       - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+       - **If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+       - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
+       - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
      Persist only the validated file, then rederive gates and current-generation state:
    ```bash
@@ -337,15 +348,12 @@ _No tracker connected, skip step._
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the runtime and the run's modes, then finish:
+5. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
    "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
    ```
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
 ### 🔒 Gate 2 — Worktree Setup
 
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index f1be1d470..e25153a12 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -744,7 +744,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
-   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
@@ -782,7 +782,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
      ```
 
-3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+3. For a headless resume over the same `Stop`, run only the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -793,11 +793,16 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Headless resume re-stop (restores `bkit:question`, skips the handover comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 8cf2b04b1..534f5a053 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -110,7 +110,7 @@ description: "Build Feature — Autonomous implementation"
 
 <!-- bkit:tracker true end -->
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and hand over at step 7 headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -259,7 +259,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
-   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+   - **If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **Else** → take each recommendation:
    ```bash
    "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
@@ -267,7 +267,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
-   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
@@ -371,7 +371,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. Record the wait (step 4 `owner-pause` block). On a headless resume stopping again at the same open question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -383,13 +383,17 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}" --question
      ```
    - **Else** → push the record, but NEVER onto a branch with an open PR:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+     ```
+   - On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+     ```bash
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
      ```
-   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+   Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
 8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -400,7 +404,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+- [ ] Hard blockers asked in a session, or handed over at step 7 when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 - [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
diff --git a/.bkit/core/workflows/bkit-debug.md b/.bkit/core/workflows/bkit-debug.md
index 9f33e6665..d51c50c2d 100644
--- a/.bkit/core/workflows/bkit-debug.md
+++ b/.bkit/core/workflows/bkit-debug.md
@@ -163,7 +163,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
@@ -194,7 +194,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
-5. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+5. Skip the diff and `@bkit-debug-abort-handover` on a repeated headless `Stop` (use the `--no-comment` call below). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -205,9 +205,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Repeat headless stop (keeps `bkit:question`, posts no second comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
-   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 6. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -368,12 +372,17 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      - **If** exit 0 → re-run this sub-step.
      - **Else** → **Failure Path**.
    - **Else** → **Failure Path**.
-2. Open the run inside the worktree:
+2. Open the run inside the worktree and record the runtime:
    ```bash
    mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
+   ```bash
+   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
+   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
+   ```
+   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 3. Write the input file — session prompt, issue text, plan (when present):
    <!-- bkit:tracker true start -->
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
@@ -397,17 +406,19 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → local discovery is selected or no red run exists; clear the held CI identity.
    - **If** exit 80 → use the mapped metadata and jobs fallback, keeping the printed request identity, repository, attempt, workflow and commit. Write normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`, rerun `runs locate` with `--evidence-file="{OUTBOX}/ci-evidence.json"`, and record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
-     - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
-     - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
-     - `Recommended: none — only you know which run you meant`.
-     - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-     - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
-     - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
-     - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
-     - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
-     - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
+   - **If** exit 8 or 82:
+     - **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+     - **Else** → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
+       - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
+       - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
+       - `Recommended: none — only you know which run you meant`.
+       - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
+       - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
+       - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
+       - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+       - **If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+       - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
+       - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
      Persist only the validated file, then rederive gates and current-generation state:
    ```bash
@@ -415,15 +426,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the runtime and the run's modes, then finish:
+5. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
    "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
    ```
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
 ### 🔒 Gate 2 — Worktree Setup
 
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index bb4591a73..2176f7003 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -832,7 +832,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
-   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
@@ -870,7 +870,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
      ```
 
-3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+3. For a headless resume over the same `Stop`, run only the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -881,11 +881,16 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Headless resume re-stop (restores `bkit:question`, skips the handover comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 13bede4a2..2a69ffb96 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -431,3 +431,4 @@
 {"schema":3,"ts":1798280720789,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":6,"lastConfirmed":1798280720789}
 {"schema":3,"ts":1798334945311,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798334945311}
 {"schema":3,"ts":1798338996204,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798338996204}
+{"schema":3,"ts":1798343524238,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798343524238}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index aa287407a..f7e9a56f9 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1274,7 +1274,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:517`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:521`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:219`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -11188,10 +11188,10 @@ One question per item, in item order, from `Q2` when the pause has a loop (`PAUS
 Offer only the file's options; NEVER add one.
 `decisions counts` or `decisions check` exit 6 → fix `problem`, retry both once. Other failures or failed retries → **Failure Path**.
 Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
-**If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+**If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
 **Else** → take each recommendation:
 Append one `docs/decisions.jsonl` row with `bkit ledgers append` (`.bkit/jsonl.md` § Write Idiom), passing `--invocation` from `status invocation --workflow=build --step={FROM_STEP} --file="{STATUS}"` (`FROM_STEP` per `From:`: `build-plan-verify[-holistic]`, `build-run-tests`, `build-challenge`) and no `by`. Name `{FID}`, step `{PAUSE_STEP}` and the gap or finding in `summary`, with `rationale` = `accepted by owner: {human's reason}`.
-**If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+**If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
 **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
 Discuss the follow-ups with the owner; ask what a directionless `Fix now` should do.
 Route — first match wins:
@@ -11262,7 +11262,9 @@ No-progress holistic round routed
 [workflow-pushes] **Else** → push the record, but NEVER onto a branch with an open PR:
 Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-Hard blockers asked in a session, or sent to the Failure Path when headless
+On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
+Hard blockers asked in a session, or handed over at step 7 when headless
 Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 Resolve the repo, the branch and how far the branch is behind `dev`:
 **If** `open` > 0 → **Failure Path** naming the open `blockers`.
@@ -11530,7 +11532,7 @@ Final return: display `{FINAL_RETURN}` verbatim. With selected CI, append `Origi
 **Modes:** Step 1 decides `PUSH_MODE` (`PR|LOCAL`) and `DEBUG_MODE` (`NORMAL|SOAK`). `DEBUG_MODE` selects the fix step: `NORMAL` → Diagnose (6) and Remediate (7); `SOAK` → Failure Remediate Soak (8). `REPRO` (`[repro]`) adds Failure Reproduce (5) after a first-attempt PASS, in either mode. A run starts in `SOAK` on `[soak]`, on an open run already soaking, or on an open run that spent its fix limit. `NORMAL` switches to `SOAK` mid-run when the diagnose agent sets `Mode: SOAK`, or when the fix attempts are used up. `SOAK` is terminal.
 **If** exit non-zero **and** `LOOP_ASK` = true → **Failure Path**.
 **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-**If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+**If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
 **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
 The line `Reply with a letter per question, or "yes" to take every recommendation. "stop" ends here with a handover; the next run resumes here.`
 Record the wait → end turn → wait for the answer:
@@ -11552,8 +11554,11 @@ Debug mode decided
 Repro decided
 [branches] Resume the worktree, adopt the existing `feat/{FID}` branch, or adopt the current session branch in place. This never creates a new branch:
 **If** exit 3 → resolve the rebase:
-Open the run inside the worktree:
-Record the runtime and the run's modes, then finish:
+Open the run inside the worktree and record the runtime:
+**If** exit 8 or 82:
+**If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+**If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+Record the run's modes, then finish:
 Runtime row written and asserted
 Derive this run's next test round independently of `{DEBUG_ATTEMPT}`, which numbers workflow runs:
 Hold `value` as `NORMAL_ATTEMPT`. Exit non-zero → **Failure Path**.
@@ -11886,7 +11891,7 @@ CI re-validated (`runs revalidate`)
 **If** exit 1 → `LIMIT_NEXT` = Step 9 → **Merge Question**.
 **If** exit 1 → `LIMIT_NEXT` = Step 3 → **Merge Question**.
 Used-up merge step sent to the **Merge Question**
-**If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+**If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
 Then `Recommended: A) Stop — step {n}: {reason}`, then `Default if unanswered: the run waits for you`.
 Asked only in a session with `ship.merge.ask` = true; with false, the recommended Stop recorded (`decisions record`)
 **If** exit 12 **and** `regenerable` = false → red CI cannot be regenerated. Hold `/bkit-debug {FID}` as `NEXT_STEP` → **Failure Path**.
diff --git a/.bkit/templates/.github/workflows/bkit-cloud.yml b/.bkit/templates/.github/workflows/bkit-cloud.yml
index 40c8afb97..887f79c07 100644
--- a/.bkit/templates/.github/workflows/bkit-cloud.yml
+++ b/.bkit/templates/.github/workflows/bkit-cloud.yml
@@ -136,6 +136,8 @@ jobs:
       skip: ${{ steps.ctx.outputs.skip }}
       phase: ${{ steps.ctx.outputs.phase }}
       arg: ${{ steps.ctx.outputs.arg }}
+      issue: ${{ steps.ctx.outputs.issue }}
+      fid: ${{ steps.ctx.outputs.fid }}
     steps:
       # With no router credential set, nothing below runs (no counter row, no checkout).
       # Which single job starts is decided by `Select agent job` after checkout.
@@ -338,10 +340,13 @@ jobs:
             fi
           fi
           bkit_cli() { (cd "$HEAD_DIR" && "$BKIT_BIN" "$@"); }
+          WAIT_RESUMED=false
+          ISSUE=""
           if [ "$EVENT" = "workflow_dispatch" ]; then
             # Dispatched: phase + issue come straight from inputs.
             PHASE="$IN_PHASE"
             ARG="$IN_ISSUE"
+            ISSUE="$IN_ISSUE"
             FID="$IN_ISSUE"
           else
             # CI-driven: success -> ship, failure -> debug; route by branch + conclusion.
@@ -528,6 +533,38 @@ jobs:
                 bkit_gate_row no-agent "bkit:auto present, no agent job selected"
                 return 1
               fi
+              if printf '%s' "$reply" | jq -e '.labels | index("bkit:question") != null' > /dev/null 2>&1; then
+                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf=""
+                wait_reply=$(bkit_cli workflows waiting --phase="$PHASE" --issue="$gate_issue" --fid="$FID" --check-answered --json 2>/dev/null) || wait_rc=$?
+                if [ "$wait_rc" -ne 0 ]; then
+                  echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-exit-$wait_rc) — bkit workflows waiting failed; no agent starts."
+                  bkit_gate_row unreadable "reason=waiting-exit-$wait_rc"
+                  return 1
+                fi
+                if ! printf '%s' "$wait_reply" | jq -e '(.waiting | type == "boolean") and (.answered | type == "boolean")' > /dev/null 2>&1; then
+                  echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-unparseable) — bkit workflows waiting printed unreadable JSON; no agent starts."
+                  bkit_gate_row unreadable "reason=waiting-unparseable"
+                  return 1
+                fi
+                wait_waiting=$(printf '%s' "$wait_reply" | jq -r '.waiting')
+                wait_answered=$(printf '%s' "$wait_reply" | jq -r '.answered')
+                wait_wf=$(printf '%s' "$wait_reply" | jq -r '.workflow // empty')
+                if [ "$wait_waiting" = "true" ]; then
+                  echo "::notice::[bkit-cloud] gate: waiting — issue $gate_issue carries bkit:question with no matching answer; no agent starts."
+                  bkit_gate_row waiting "bkit:question open on the issue"
+                  return 1
+                fi
+                if [ "$wait_answered" = "true" ]; then
+                  WAIT_RESUMED=true
+                  if [ "$wait_wf" = "build" ]; then
+                    PHASE=build
+                    ARG="$gate_issue"
+                  fi
+                  echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
+                  bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
+                  return 0
+                fi
+              fi
               echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto."
               bkit_gate_row pass "bkit:auto present"
               return 0
@@ -658,15 +695,19 @@ jobs:
               # running" = the branch's status.jsonl has a build workflow-started
               # with no later workflow-done / workflow-failed AND its newest build
               # row is under 30 min old (the lock-staleness window — older means
-              # abandoned). Unreadable status fails open: dispatch.
-              git fetch -q origin "$BRANCH" 2>/dev/null || true
-              BUILD_STATUS=$(git ls-tree -r --name-only "origin/$BRANCH" -- docs/plans 2>/dev/null | grep -E "/logs/$FID/status\.jsonl$" | sort | tail -1 || true)
-              if [ -n "$BUILD_STATUS" ]; then
-                BUILD_AGE=$(git show "origin/$BRANCH:$BUILD_STATUS" 2>/dev/null | jq -rs '[.[] | select(.workflow=="build")] | sort_by(.at) as $r | ($r | map(select(.type=="workflow-started" or .type=="workflow-done" or .type=="workflow-failed")) | last | .type) as $t | if $t=="workflow-started" then (now - ($r | last | .at | fromdateiso8601) | floor) else empty end' 2>/dev/null || true)
-                if [ -n "$BUILD_AGE" ] && [ "$BUILD_AGE" -lt 1800 ]; then
-                  echo "::notice::Build for $FID still running on $BRANCH (last row ${BUILD_AGE}s ago) — no-op exit; the build owns the branch."
-                  echo "skip=true" >> "$GITHUB_OUTPUT"
-                  exit 0
+              # abandoned). A confirmed, answered handover with its lock released
+              # (WAIT_RESUMED=true) can resume within the window. Unreadable status
+              # fails open: dispatch.
+              if [ "$WAIT_RESUMED" != "true" ]; then
+                git fetch -q origin "$BRANCH" 2>/dev/null || true
+                BUILD_STATUS=$(git ls-tree -r --name-only "origin/$BRANCH" -- docs/plans 2>/dev/null | grep -E "/logs/$FID/status\.jsonl$" | sort | tail -1 || true)
+                if [ -n "$BUILD_STATUS" ]; then
+                  BUILD_AGE=$(git show "origin/$BRANCH:$BUILD_STATUS" 2>/dev/null | jq -rs '[.[] | select(.workflow=="build")] | sort_by(.at) as $r | ($r | map(select(.type=="workflow-started" or .type=="workflow-done" or .type=="workflow-failed")) | last | .type) as $t | if $t=="workflow-started" then (now - ($r | last | .at | fromdateiso8601) | floor) else empty end' 2>/dev/null || true)
+                  if [ -n "$BUILD_AGE" ] && [ "$BUILD_AGE" -lt 1800 ]; then
+                    echo "::notice::Build for $FID still running on $BRANCH (last row ${BUILD_AGE}s ago) — no-op exit; the build owns the branch."
+                    echo "skip=true" >> "$GITHUB_OUTPUT"
+                    exit 0
+                  fi
                 fi
               fi
 
@@ -687,6 +728,8 @@ jobs:
             echo "skip=false"
             echo "phase=$PHASE"
             echo "arg=$ARG"
+            echo "issue=${ISSUE:-}"
+            echo "fid=${FID:-}"
           } >> "$GITHUB_OUTPUT"
 
   # ---------------------------------------------------------------------------
@@ -764,6 +807,20 @@ jobs:
           BKIT_LINEAR_API_KEY: ${{ secrets.BKIT_LINEAR_API_KEY }}
           BKIT_JIRA_API_KEY: ${{ secrets.BKIT_JIRA_API_KEY }}
 
+      - name: Fail if waiting on open question
+        env:
+          BKIT_PHASE: ${{ needs.context.outputs.phase }}
+          BKIT_ARG: ${{ needs.context.outputs.arg }}
+          BKIT_ISSUE: ${{ needs.context.outputs.issue }}
+          BKIT_FID: ${{ needs.context.outputs.fid }}
+        run: |
+          BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
+          if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
+          if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
+          "$BKIT_BIN" "$@"
+
   # ---------------------------------------------------------------------------
   # opencode job — dispatch via `opencode run` CLI (a provider BKIT_ secret required).
   # Runs only when `Select agent job` chose opencode and the context job resolved a phase.
@@ -832,6 +889,20 @@ jobs:
         run: |
           opencode run "/bkit-auto $BKIT_PHASE $BKIT_ARG"
 
+      - name: Fail if waiting on open question
+        env:
+          BKIT_PHASE: ${{ needs.context.outputs.phase }}
+          BKIT_ARG: ${{ needs.context.outputs.arg }}
+          BKIT_ISSUE: ${{ needs.context.outputs.issue }}
+          BKIT_FID: ${{ needs.context.outputs.fid }}
+        run: |
+          BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
+          if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
+          if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
+          "$BKIT_BIN" "$@"
+
   # ---------------------------------------------------------------------------
   # codex job — dispatch via openai/codex-action (BKIT_OPENAI_API_KEY required).
   # Runs only when `Select agent job` chose codex and the context job resolved a phase.
@@ -919,6 +990,20 @@ jobs:
           BKIT_LINEAR_API_KEY: ${{ secrets.BKIT_LINEAR_API_KEY }}
           BKIT_JIRA_API_KEY: ${{ secrets.BKIT_JIRA_API_KEY }}
 
+      - name: Fail if waiting on open question
+        env:
+          BKIT_PHASE: ${{ needs.context.outputs.phase }}
+          BKIT_ARG: ${{ needs.context.outputs.arg }}
+          BKIT_ISSUE: ${{ needs.context.outputs.issue }}
+          BKIT_FID: ${{ needs.context.outputs.fid }}
+        run: |
+          BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
+          if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
+          if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
+          "$BKIT_BIN" "$@"
+
       - name: Codex run summary
         if: always()
         env:
diff --git a/.bkit/templates/tracker/bkit-tracker-guide.md b/.bkit/templates/tracker/bkit-tracker-guide.md
index 5a9e425e2..49535ef61 100644
--- a/.bkit/templates/tracker/bkit-tracker-guide.md
+++ b/.bkit/templates/tracker/bkit-tracker-guide.md
@@ -215,15 +215,16 @@ Both routes produce `docs/plans/{YYYYMM}/{FID}-plan.md` using the feature's firs
 | Phase event            | Tracker action                                                                                                                                                                                                                                                                                                 |
 | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
 | Review an open feature | Prefer `bkit:plan` when a completed feature-wide plan exists, else `bkit:design` when a completed design exists, else apply the `next:*` rules above. Preserve any later active phase (`bkit:build`, `bkit:debug`, `bkit:ship`), and apply a child-only artifact to that child rather than the parent feature. |
-| Start a phase          | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label, clear previous phase, `next:*` and `bkit:failed` labels, and move status to active (`In progress` / `In Progress`).                                                                                              |
-| Hand off               | Keep the phase label in review (`In review` / `In Review`). Design hands off to plan, plan to build, and build or debug to ship. Add `bkit:failed` alongside the phase label on failure. Only a human opts an issue in to `bkit:auto`.                                                                         |
+| Start a phase          | Set the matching `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug` or `bkit:ship` label, clear previous phase, `next:*`, `bkit:failed` and `bkit:question` labels, and move status to active (`In progress` / `In Progress`).                                                                             |
+| Wait on a question     | Keep the phase label, add `bkit:question`, clear `bkit:failed` and `next:*`, and move status to review (`In review` / `In Review`) while the run stays `IN_PROGRESS` awaiting an owner answer.                                                                                                                 |
+| Hand off               | Keep the phase label in review (`In review` / `In Review`). Design hands off to plan, plan to build, and build or debug to ship. Add `bkit:failed` alongside the phase label on failure (clearing `bkit:question`). Only a human opts an issue in to `bkit:auto`.                                              |
 | Accept                 | `/bkit-ship` swaps `bkit:ship` for `bkit:merged` and moves status to review, leaving closure to the owner after verifying acceptance.                                                                                                                                                                          |
 
 Map active and review states to GitHub Project Status, Linear team issue status or Jira workflow transitions.
 
 ### Human assignees
 
-- At filing, at each handoff and during tracker review, check the issue and its latest decisions. Assign a person when the next step needs their design or plan answer, approval or manual action. A failed workflow (`bkit:failed`) needs a human assignee only when recovery requires that person's intervention.
+- At filing, at each handoff and during tracker review, check the issue and its latest decisions. Assign a person when the next step needs their design or plan answer, approval or manual action. A waiting workflow (`bkit:question`) needs the person who can answer the open question; a failed workflow (`bkit:failed`) needs a human assignee only when recovery requires that person's intervention.
 - Use the person named for the action or identified by the project's ownership rules. If several people could answer and any one answer is enough, use the designated decision maker. If nobody is designated, ask who will take it before assigning anyone.
 - When several people's inputs are required, record each person and their action on the issue. Assign each where the tracker allows it. With one assignee field, use the person who must act next and hand it over when their part is done. If the actions can happen in parallel, agree who goes in that field.
 - Remove each human assignment as soon as that person's last pending action is resolved or withdrawn. Preserve assignments for other pending work. When an agent can start the build, clear the design and plan assignments even if the issue still carries `bkit:plan` instead of `next:build`.
@@ -290,13 +291,13 @@ Set priority and size separately in the tracker's fields. [GitHub Project single
 
 Substitute this local guide's actual tracker key and URL (`<GUIDE_KEY>` and `<GUIDE_URL>`) everywhere below, update existing descriptions while preserving local objectives and examples, and reread saved state after adoption or a refresh to confirm every pointer resolves to this guide:
 
-| Where agents and contributors look                                                                                  | Starter text and rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
-| ------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
-| `.agents/rules.md` (`Project Rules` → `Workflows & Process`) and any pinned prioritisation or tracker-triage issue  | `Before creating, moving, prioritising or closing a tracker issue, apply [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` Preserve local rules and reuse an existing pointer on upgrades.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
-| Delivery or standing milestone / release description (GitHub milestones, Linear projects/milestones, Jira versions) | `<GUIDE_KEY> · Manage: <MANAGE_KEY> — <objective and what belongs here; keep each feature with its open and closed children; item-count progress includes parents, children and Manage, while release acceptance requires accepted outcomes and zero open blockers>.` Use plain issue keys (`#123`, `TEAM-123`) where list views render descriptions as plain text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
-| Management thread (`Manage: <Milestone>`, `Manage: Areas`, `Manage: Audits`)                                        | State the milestone objective, inclusion criteria and priority rules in the description (`Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).`). Keep live order on the board, record dated scope, priority, area-boundary and audit-run decisions in comments, list member snapshots in descending priority with unassigned items last, and keep the audit template-to-parent lookup in `Manage: Audits`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
-| Filing forms (`.github/ISSUE_TEMPLATE/bkit-{feature,task,bug}.yml`) and Linear/Jira project filing instructions     | Put `Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` in the opening instructions before the first input (or in the project overview when a provider surface lacks editable template instructions).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
-| Role and workflow label descriptions (or project instructions where label descriptions are unavailable)             | Update each label's description to state its inclusion or transition rule plus `Guide: <GUIDE_KEY>` (with a link where supported):<br/>• `area`: `Standing responsibility boundary linked to docs/areas.md; no delivery type or next:* label. Guide: <GUIDE_KEY>.`<br/>• `audit`: `Standing parent for one bkit audit template across runs; findings sit under delivery parents. Guide: <GUIDE_KEY>.`<br/>• `manage`: `One open coordination and decision thread per milestone or standing collection. Guide: <GUIDE_KEY>.`<br/>• `feature`: `Observable user outcome under an Area in one delivery milestone (type: Feature). Guide: <GUIDE_KEY>.`<br/>• `task`: `Executable change under a Feature or Area (type: Task, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `bug`: `Defect under a Feature or Area (type: Bug, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `next:design`: `Open-ended exploration needing deep research or multi-PR splits needing Suggested Plans (/bkit-design). Guide: <GUIDE_KEY>.`<br/>• `next:plan`: `Settled outcome needing a standalone plan for multi-step workflow handoffs, schema/API migrations, > 10 tasks or pre-build review (/bkit-plan). Guide: <GUIDE_KEY>.`<br/>• `next:build`: `Default for settled single-PR work (<= 10-task tie-breaker) after settling 1-3 bounded questions upfront, with packed ### Tasks groups (/bkit-build). Guide: <GUIDE_KEY>.`<br/>• `next:debug`: `Defect ready for diagnosis or [repro]/[soak] reproduction on the fix branch (/bkit-debug). Guide: <GUIDE_KEY>.`<br/>• `next:ship`: `Finished branch ready to merge when shipping is the first workflow (/bkit-ship). Guide: <GUIDE_KEY>.`<br/>• `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`: `Active or In-Review workflow phase set by bkit (mutually exclusive). Guide: <GUIDE_KEY>.`<br/>• `bkit:failed`: `Additive workflow failure marker awaiting attention or retry. Guide: <GUIDE_KEY>.`<br/>• `bkit:merged`: `PR merged by /bkit-ship; owner verifies acceptance before closing. Guide: <GUIDE_KEY>.`<br/>• `bkit:auto`: `Human opt-in allowing automated cloud workflow continuation. Guide: <GUIDE_KEY>.` |
+| Where agents and contributors look                                                                                  | Starter text and rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
+| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
+| `.agents/rules.md` (`Project Rules` → `Workflows & Process`) and any pinned prioritisation or tracker-triage issue  | `Before creating, moving, prioritising or closing a tracker issue, apply [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` Preserve local rules and reuse an existing pointer on upgrades.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
+| Delivery or standing milestone / release description (GitHub milestones, Linear projects/milestones, Jira versions) | `<GUIDE_KEY> · Manage: <MANAGE_KEY> — <objective and what belongs here; keep each feature with its open and closed children; item-count progress includes parents, children and Manage, while release acceptance requires accepted outcomes and zero open blockers>.` Use plain issue keys (`#123`, `TEAM-123`) where list views render descriptions as plain text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
+| Management thread (`Manage: <Milestone>`, `Manage: Areas`, `Manage: Audits`)                                        | State the milestone objective, inclusion criteria and priority rules in the description (`Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).`). Keep live order on the board, record dated scope, priority, area-boundary and audit-run decisions in comments, list member snapshots in descending priority with unassigned items last, and keep the audit template-to-parent lookup in `Manage: Audits`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
+| Filing forms (`.github/ISSUE_TEMPLATE/bkit-{feature,task,bug}.yml`) and Linear/Jira project filing instructions     | Put `Filing guide: [<GUIDE_KEY> — How to organise work in the tracker](<GUIDE_URL>).` in the opening instructions before the first input (or in the project overview when a provider surface lacks editable template instructions).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
+| Role and workflow label descriptions (or project instructions where label descriptions are unavailable)             | Update each label's description to state its inclusion or transition rule plus `Guide: <GUIDE_KEY>` (with a link where supported):<br/>• `area`: `Standing responsibility boundary linked to docs/areas.md; no delivery type or next:* label. Guide: <GUIDE_KEY>.`<br/>• `audit`: `Standing parent for one bkit audit template across runs; findings sit under delivery parents. Guide: <GUIDE_KEY>.`<br/>• `manage`: `One open coordination and decision thread per milestone or standing collection. Guide: <GUIDE_KEY>.`<br/>• `feature`: `Observable user outcome under an Area in one delivery milestone (type: Feature). Guide: <GUIDE_KEY>.`<br/>• `task`: `Executable change under a Feature or Area (type: Task, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `bug`: `Defect under a Feature or Area (type: Bug, sized XS-XL). Guide: <GUIDE_KEY>.`<br/>• `next:design`: `Open-ended exploration needing deep research or multi-PR splits needing Suggested Plans (/bkit-design). Guide: <GUIDE_KEY>.`<br/>• `next:plan`: `Settled outcome needing a standalone plan for multi-step workflow handoffs, schema/API migrations, > 10 tasks or pre-build review (/bkit-plan). Guide: <GUIDE_KEY>.`<br/>• `next:build`: `Default for settled single-PR work (<= 10-task tie-breaker) after settling 1-3 bounded questions upfront, with packed ### Tasks groups (/bkit-build). Guide: <GUIDE_KEY>.`<br/>• `next:debug`: `Defect ready for diagnosis or [repro]/[soak] reproduction on the fix branch (/bkit-debug). Guide: <GUIDE_KEY>.`<br/>• `next:ship`: `Finished branch ready to merge when shipping is the first workflow (/bkit-ship). Guide: <GUIDE_KEY>.`<br/>• `bkit:design`, `bkit:plan`, `bkit:build`, `bkit:debug`, `bkit:ship`: `Active or In-Review workflow phase set by bkit (mutually exclusive). Guide: <GUIDE_KEY>.`<br/>• `bkit:failed`: `Additive workflow failure marker awaiting attention or retry. Guide: <GUIDE_KEY>.`<br/>• `bkit:question`: `Additive workflow wait marker awaiting an owner answer before resuming. Guide: <GUIDE_KEY>.`<br/>• `bkit:merged`: `PR merged by /bkit-ship; owner verifies acceptance before closing. Guide: <GUIDE_KEY>.`<br/>• `bkit:auto`: `Human opt-in allowing automated cloud workflow continuation. Guide: <GUIDE_KEY>.` |
 
 Update this guide and every affected description together whenever a filing rule changes.
 
diff --git a/.bkit/trackers.md b/.bkit/trackers.md
index 34a0b6907..aeed9ea0c 100644
--- a/.bkit/trackers.md
+++ b/.bkit/trackers.md
@@ -135,9 +135,10 @@ This renders `N. <body>` when a tracker is wired, and `N. _No tracker connected,
 | `fid-format` | FID slug regex assertion. `ISSUE_ID` empty (any tracker) → any lowercase slug; a minted FID has no all-digit word; a finished minted name repeats as `-b`, `-c`, … (`bkit fids resolve`) | `^[0-9]+-[a-z0-9-]+$` | `^[a-z]+-[0-9]+-[a-z0-9-]+$` | `^[a-z][a-z0-9]+-[0-9]+-[a-z0-9-]+$` | no strict assert |
 | `issue-read` | Read state + labels + body + comments; skipped when `ISSUE_ID` empty | `issue_read` `get` / `get_comments` | `get_issue` / `list_comments` | `getJiraIssue` `view: "evidence"` / `executeRead` `listJiraIssueComments` | skip (vars empty) |
 | `issue-scan` | Bounded related-issue scan at design/plan/debug entry — writes each hit's body + comments under a `## #{number} — {title} ({state})` heading, its URL on its own line, to a file (advisory, top 10, never gates); broad keyword search in title+body, all states | `search_issues` for ranking only + per-hit `issue_read` `get` / `get_comments` | `list_issues` + per-hit `list_comments` | `searchJiraIssuesUsingJql` (`text ~` per keyword, inside `bkit.tracker.jira.project`) + per-hit `listJiraIssueComments` | skip stub (no scan) |
-| `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
-| `issue-update-review` | Close hand-off keeps phase and sets `next:*` where applicable. Printed `labels: null` (failed engine read) → one MCP read of the labels, then write them plus `add` minus `remove`; the read failing → write the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
-| `issue-update-failed` | Additive `bkit:failed`; `next:debug` only for an explicit debug target, otherwise clears `next:*` after the lock and keeps the waiting `next:*` before it. Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-phase` | Step 1: set phase label (`bkit:debug` included; drops `next:*`, `bkit:failed`, `bkit:question`) + active state | `issue_write` labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.progress` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.progress` | skip |
+| `issue-update-review` | Close hand-off keeps phase, sets `next:*` where applicable and clears `bkit:question`. Printed `labels: null` (failed engine read) → one MCP read of the labels, then write them plus `add` minus `remove`; the read failing → write the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels; board to review | `save_issue_label` per new label, then `save_issue` labels, then separate `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full labels, then transition to `bkit.tracker.jira.review` | skip |
+| `issue-update-failed` | Additive `bkit:failed` (clears `bkit:question`); `next:debug` only for an explicit debug target, otherwise clears `next:*` after the lock and keeps the waiting `next:*` before it. Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
+| Waiting handover (`--question`) | Additive `bkit:question` while keeping the phase label and clearing `bkit:failed` and `next:*`; `workflows handover --post --question` writes labels and review state (printed `labelsWrite.done: false` → same one-read MCP fallback as `issue-update-failed`) | `issue_write` full labels | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-merged` | Ship terminal — `bkit:merged` + In Review (issue left open; human closes). Printed `labels: null` → one MCP read of the labels, then write them plus `add` minus `remove`, else the Step 1 `--label` snapshot plus `add` minus `remove` | `issue_write` `bkit:merged` (no close) | `save_issue_label` per new label, then `save_issue` labels, then `save_issue` state `bkit.tracker.linear.review` | `editJiraIssue` full label set, then transition to `bkit.tracker.jira.review` | skip |
 | `issue-update-status` | Projects v2 board status (best-effort) | `projects_write` add / update item | no-op (state carries) | no-op (status carries) | skip |
 | `comment-post-step` | engine-owned routine progress; create-only fallback | `add_issue_comment` | `save_comment` without `id` | `addOrEditJiraIssueComment` without `commentId` | skip |
diff --git a/.bkit/version b/.bkit/version
index 324190541..ccaae090a 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,11 +12,11 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "baf921f941075ea328691d867f161b9c557ea44fa1d6727ad540c94a7ad3c62f",
     ".claude/commands/bkit-auto.md": "2be5405db73cf94488925a838b825c0f34a6ba0b84e481ac286f14fa3e7123ff",
-    ".claude/commands/bkit-build.md": "c1633db43bef12e767b7551981c506489d79671a0f95ff1fc5fcb362dd5f4c2f",
-    ".claude/commands/bkit-debug.md": "617859a3f4dd632f255053ef72796292a9a67215f73ef5702652d54dd667ff9e",
+    ".claude/commands/bkit-build.md": "a070edcabe5445e348cba6156a93f274c2dc2a5853c60cf370a2697c5ace5ff7",
+    ".claude/commands/bkit-debug.md": "9b77d16143d154ae86a0f7100e105177930c4d9610789107b315d7cd089ec7e9",
     ".claude/commands/bkit-design.md": "77c9e2b8c3565252135445076e93dbf01156b60af9e1d348699cd0a726d83a5b",
     ".claude/commands/bkit-plan.md": "d252337d6d020894bbcd7a16b9628cf6c68189d80a0fa3f5273e2b5d9240c098",
-    ".claude/commands/bkit-ship.md": "e881f1427f85751485ce76c2198a4997579018f31a38c0d66589845467de0acc",
+    ".claude/commands/bkit-ship.md": "5918bc959ceb28b2b416fb75f2dddd9a86c5e874421073ac68c3250b4023d84a",
     ".claude/agents/bkit-build-challenge-1.md": "11a8c833bb0c25ae31e279172f3645dd959b6ed30bba9112f75dd8639c61cfa6",
     ".claude/agents/bkit-build-challenge-2.md": "7712895516488bb36aba4966b55543a15feec1ca6bd64e0fe8321a03402149d8",
     ".claude/agents/bkit-build-install-skills.md": "5568042ddb6292f15356195bedeebd0deebe77091254f51748132970884e5410",
@@ -44,11 +44,11 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "643a63a359d297faa1d2f0865907be8cb5e0bffd36d595c8100a7f458ca837dc",
-    ".cursor/commands/bkit-build.md": "0ea09800dd1de8d68ce398c1475ded581666f7f2bde348b3aac127de517fea91",
-    ".cursor/commands/bkit-debug.md": "5d5ee0b98094a6f40ecf788350354d0e51c0a0f53f74b515ab758bec10452a8f",
+    ".cursor/commands/bkit-build.md": "e9419c4e2806107705067a8e7c1bf2aae1495bd502d66826da880bb5ad55e194",
+    ".cursor/commands/bkit-debug.md": "ed37b2a4ce175cbdacdf594a79dd8b81c751139dce6a718539b091f3a97e4189",
     ".cursor/commands/bkit-design.md": "92f9726807543d0622b6638ef60d0c36277b41760d1910e16a316bc5dac784b6",
     ".cursor/commands/bkit-plan.md": "7817b257893671741f0589a43e3afe07d974e056428a69f6d622b136b3dcf852",
-    ".cursor/commands/bkit-ship.md": "a793a00108b3923af5161da1607209879515809c511dbf0b6048bef69c8d3fe7",
+    ".cursor/commands/bkit-ship.md": "c5f7256154ea0ae9df5823ccb02597afd73477d9152bc860b9528caf5f872374",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "42022a47aaa89856f5180de65bd6c1d9579a915677c20b750911ddf01832eda2",
-    ".opencode/commands/bkit-build.md": "600a870475423a393e8ac60093183dc4c056212c279852201d425456ed9f97c7",
-    ".opencode/commands/bkit-debug.md": "923e30101b50f040d49f86b320495b4d250de6132e5a7ee650d950d5d0aadaad",
+    ".opencode/commands/bkit-build.md": "9fcd638285b9a535f0694d39cb6b7657ed76c859659244b9af598c0a28b6a947",
+    ".opencode/commands/bkit-debug.md": "b139f803c6c6732f4a31ca70449f96b0f2e26c7364e74e3b579ec3919ef73268",
     ".opencode/commands/bkit-design.md": "0c2d8f113a4894d9e28527c3ac842e9a3e341cb6ec6716bc4412b239f43ad097",
     ".opencode/commands/bkit-plan.md": "a4301063f0e4fc69ce5512a7636967e01ab649514c626e9c7af0f3c984bd261f",
-    ".opencode/commands/bkit-ship.md": "81a6218cad5626e9fa875d5c415e5d3ee17f10b4931d7088ea00702ccd7acff1",
+    ".opencode/commands/bkit-ship.md": "d75bba09b4e4a4bfbdf4914e1691deb7ef0b1c7dbf422867bdcf5c89c71221bc",
     ".claude/agents/bkit-design-spike.md": "6673641d623af75ad95261069c20f7912c6fdebc27a2415b2f4075e2398dd4b6",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
@@ -204,14 +204,14 @@
     "docs/templates/bkit-audit-prompts.md": "3cedaa1a32e587d5996fc4f6b15a6145be5d149460b63851047c1bc16eb3934a",
     ".bkit/templates.md": "3724a12cc21501140b5a16bfe647406df53a3a4d76122dd5605d540ac2a45032",
     "docs/templates/bkit-audit-adoption.md": "bffde57fde4c0bf901bcff6ecf3fb6727d4bf37b282133286cea89a4c52438b2",
-    ".bkit/cloud.md": "fd3f9d6b81e4c9665e7722525c0c8c1c97b6b6f8497607a22331c710a757f4d1",
+    ".bkit/cloud.md": "aa1d9df80d7a46c639071e768c258c81dcca3416145497e0cc385db526206d00",
     ".bkit/comparison.md": "b4592c68b02e3071c12f11f6079c6a9aa0122a0decf027c3d5f769c0197d8f5f",
     ".bkit/install.md": "5f18e95edb30fbaeb20b0a35cc6ed392446668b8bdad7ed738a0848abeb24e26",
     ".bkit/jsonl.md": "74b4882e9dfd43a68bc6f85f35a52b1cbeab5dbd7e35ee4c02d5c452713184f1",
     ".bkit/providers.md": "a79b7d489c8a600a9fe7d3e8eebd819b501e29c7b0914f49f46d17c8acd05e0e",
     ".bkit/prompts.md": "57391f29c46d092dc63329d903c0f4fa75d21cfabb29e633fa37b7da8436b93f",
-    ".bkit/trackers.md": "2ed2d6a5a93e9be022b93b86120cfb85f2103c06a179ec184b323aad8e8cd76e",
-    ".bkit/workflows.md": "5169bc1ae93cc1871f829af462abe1051941d8a9898c573aa03712b14e8326ee",
+    ".bkit/trackers.md": "d54e9fb9a34a26f36b945eed5eb658f6d9ba035b2e9ce572123c74df06360195",
+    ".bkit/workflows.md": "6c826f8f4dc7395b44e9e4f8fb101d142fc24393f8888066ab7cb3cfba7994fe",
     ".bkit/README.md": "ed4f2c5a0c7b1db701fd6184b2b3ee0571323287f73909a7e812de72a894c411",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "a1200dc2f9c6ae8db56a9a1aa4517d59a41a0574bf8be6b89985b3aa252fe0ad",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index faa6fd25d..9e67c4317 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -1018,7 +1018,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Record:** the orchestrator writes `build-decision-{RUN}-{K}.md` with the file tool, and `bkit decisions check` refuses a file without lettered options with effects, a Recommended and a Default if unanswered line per question, or a file no `decision-counts` row names, or one numbered from `Q2` whose row holds no loop question, or one whose row's loop question was built for a different question count (exit 6, the `problem` printed); `decisions apply` (`--by=worker`, `manager` or `owner`) writes no row for a file `decisions check` refuses and exits 6 (every form passes an old file). `bkit decisions counts` runs for every pause and records the engine's numbers as a `decision-counts` row (a bare row when no count applies). Only an old file keeps its own answer lines: a `Status` header, no `decision-counts` row, in a run whose `workflow-started` row has no `decisionLayout` field (started before this engine). Any other file's `Status:` and `Decision:` lines are never answers, and no answer row settles it while `decisions check` refuses it, nor one written before its first `decision-counts` row. Every answer is a `decision-answer` row in `status.jsonl`, never a line in the orchestrator's file; a pause is open while the `Status` the rows give is `OPEN`. The file holds the header (`Question` (`VERIFY_GAPS|CHALLENGE|TESTS_LOOP|CHANGED_TESTS|UNPROVEN`), `From` (`verify` / `holistic` / `challenge` / `tests` / `summary`), `Pause step`, `Group` (verify), `Verify attempt` or `Test attempt`, `Plan`), then one item per question in the question layout (§ Ask points). A loop pause's `{workflow} {point}: attempt {n} of {max}` line (`{n}` the rounds run, never above `{max}`: an `--attempt` above `--max` is the round the limit refused), `## Progress` block and loop question `Q1` (`--loop`) are never in the file: they are the counts row's `loop` and the `show` lines `decisions counts` prints; a `VERIFY_GAPS` item, verify or holistic, is titled `Task {N}` when its gap names a task, so the `tasks tick --decision` tick finds it; an item answered `Fix now` also gets a `fixTask` on its `decision-answer` row, naming the task that carries its fix, which the summary checks. Status ends `DECIDED`, or `ASSUMED` while an assumed accept is in it. The owner's own words go in `Owner:` lines at the end of the file.
 - **Who asks:**
   - **If** `ask` is true and the run is not headless → the orchestrator asks, in session. Never a subagent, because subagents cannot reach the human.
-  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run takes the Failure Path.
+  - **If** `ask` is false or the run is headless → `bkit decisions apply --by=worker` takes each recommendation. Exit 4 means hard blockers are left: in a session only those are asked; headless, the run hands over at step 7 with `bkit:question` and stays `IN_PROGRESS`, never taking the Failure Path (§ Ask points).
 - **Unproven tests:** before the summary, `bkit tests green` over the whole plan lists each planned test still `unproven` (never failed before its code existed). One pause, `Question: UNPROVEN`, one item per test, options `Accept` / `Stop`, recommended `Accept`; asked once per run (a decision file with `Question: UNPROVEN` already there skips it). Headless → `Accept (assumed)`, which ship asks the owner to confirm. Route `summary`: the summary step.
 - **Hard blockers:** the unfixable gaps (`no-test-first`, `test-first-malformed`, `test-first-unread`, `exception-refused`, and holistic gaps logged `Fixable: false`) and `**Fixable:** false` challenge findings. `Recommended: none — {why}`; "yes" never answers one. `Fix now` on one needs the owner's direction: with none, the pause asks what the fix should do and builds no task.
 - **Accept** by the owner: written ONLY after explicit human approval of that item. Agents NEVER write one on their own judgement. An `exception-refused` gap or an `UNPROVEN` item → a `**TEST EXCEPTION:**` field in the task's block, committed alone (`git commit -- {plan}`) so `tests green` honours them; each entry ends `— {reason} (owner, {YYYY-MM-DD})`, and the field replaces the task's existing one, never a second, so the plan-alone commit always changes its lines and blame points at it; other → `docs/decisions.jsonl` row (`by.step` `build-decision`, `rationale` `accepted by owner: …`). Verify and `bkit challenge merge` read the decision files' answers and drop accepted items. An accepted challenge task is also ticked `[x]` and its title ends ` — accepted by owner`, so the summary does not count it as unfinished. Group-gate failures are never items.
@@ -1028,7 +1028,7 @@ One mechanism for every build question: verify gaps logged `Fixable: false`, a n
 - **Allowance:** `decisions route` runs the grant for every route but Stop from a verify, holistic or tests pause, for that loop (holistic counts the run's fix rounds against `build.holistic`); it writes a row only when the limit is used up and `ask` is true.
 - **Then:** `steps finish --step=build-decision --field=route={fix|retry|verify|holistic|tests|summary|plan|continue} --comment-body` (decision posted to the tracker) → the step `bkit decisions route --file=` prints. `DECISION_ROUTES` in `step-table.ts` is the one table of routes (`fix`, `retry`, `continue`, `verify`, `holistic`, `tests`, `summary`, `plan`); the command reads it, ticks the accepted or carried-forward gaps' tasks once, grants the allowance and settles the challenge round, and prints `route`, `record` (the route to record: the re-run check for a gate re-run), `step`, `number`, `subStep`, `gateRerun`, `rerunFrom`, `pendingTakeovers`, `challengeRound`, `challengeDone` and `recovery`. A holistic route goes to Step 7 first while a takeover task is unticked, and to Step 10 otherwise. Missing verification evidence: `recovery` = true, or `status resume` `verificationRecovery` non-null, restarts the full group or whole-build verification at sub-step 1 with nothing granted or ticked, and the fresh verdict routes. A source change since a verification is a committed code file (the `branches scan-diff --code` set, minus the run's log folder) changed between the commit that holds the verify row (or the same verification's gate row, when one follows it) and `HEAD`. Untracked and uncommitted files never count. When no commit holding the row is found, the answer is unknown, which means recovery. The row's `route` is what `bkit status resume` reads to resume after a decision: `retry` resumes at Step 9 (`build-plan-gaps-remediate`) when the paused step was `build-plan-verify` or `build-group-gate`, at Step 10's fix round (`build-plan-gaps-remediate-holistic`) when it was `build-plan-verify-holistic` or `build-plan-gaps-remediate-holistic`, at Step 13 (`build-failure-diagnose`) when it was `build-run-tests`. A challenge decision with a fix to run → `fix`; one already in the last round also sets `CHALLENGE_DONE`, so the challenge goes on to Step 12.
 - **Fixer reads the answer:** Step 9 and Step 10's fix round (`@bkit-build-plan-gaps-remediate`) and Step 13 (`@bkit-debug-failure-diagnose`) read the newest `build-decision-{RUN}-*.md`: each runs `bkit decisions answers --file=<the decision file>` and follows its output plus the file's `Owner:` lines, so the owner's words reach the next round (an answer whose `by` is not `owner` is not the owner's). In an active managed run, see § Managed-run ask-point authority for manager answers. Step 7's agents read a `Fix now` direction from the task block in their brief, and Steps 8-10 run `decisions answers` the same way. No subagent learns an owner's answer from a paraphrase in its `Context` (the build's **Owner decisions** contract line). Repeated failing tests (`repeatTests`) read every run and are not reset by a decision.
-- **Stop:** the owner says stop → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_SHOW` and the decision file, ending with the resume line) → `workflows handover --post` (comment posted, `--push` only when `PUBLISH` is true) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` resumes at the open decision file and asks. The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
+- **Stop:** the owner says stop, or a headless run hits an open question → `context diff` + `@bkit-debug-abort-handover` writes `build-handover.md` (opening with `PAUSE_HANDOVER_SHOW` and the decision file, ending with the resume line) → `workflows handover --post --question` (comment posted, `bkit:question` added, `review` state on Linear/Jira, `--push` only when `PUBLISH` is true; on a headless re-stop at the same open question, skips `@bkit-debug-abort-handover` and passes `--no-comment`) → lock released in its own step → STOP with the run still `IN_PROGRESS`; no `workflows fail`, no `bkit:failed`. Next `/bkit-build` clears `bkit:question` at Step 1 and resumes at the open decision file (following a recorded authorized answer, asking again in a live session, or stopping again headless). The handover writes `owner-pause` too, so the wait until the resume counts as one owner stop; the resume's own `owner-pause` joins that open stop.
 
 #### Ask points
 
@@ -1053,7 +1053,11 @@ A change to a sensitive file (`.agents/rules.md` § Sensitive files) has no sett
 - **Limits are fixed for the run:** `workflows start` copies the workflow's own points into the `workflow-started` row's `limits`. `counters route --point= --file= --workflow=` reads that copy and prints `limitsFrom` = `run`; a run with no copy for the point reads `package.json` (`limitsFrom` = `package.json`). `counters max --point= --file= --workflow=` reads the same copy; without `--file` it reads `package.json`. A step commit never changes them: `steps finish` with `--commit=auto` refuses when `package.json` `bkit.workflows` differs from `HEAD`, a group's `comments` text aside, or when `bkit.testing.maxLoadPerCore` takes another value → exit 13, nothing written, `changed` names each dotted key. The check reads `bkit.workflows` before a code step's `bkit:generate` runs: a difference from `HEAD` is the step's own edit and exits 13 everywhere; a difference `bkit:generate` makes also exits 13, except in bkit's own repository (its main checkout is the engine's package root) when it only adds keys, which ride the step's commit and are listed in the output and the `step-done` row as `generatedWorkflows`. In bkit's own repository finish also judges a difference already in the working file (a key the agent's own `bkit:generate` run seeded, or one an earlier refused finish left) by what `bkit:generate` makes of `HEAD`'s values: it sets the working `bkit.workflows` aside, writes `HEAD`'s into `package.json`, runs `bkit:generate`, and a working reading equal to the result was generated and rides; any other difference is the step's own edit, the working reading is put back into `package.json` as `bkit:generate` left it, written as two-space JSON with a final newline (the step's original bytes go back when that write fails), and finish exits 13, and so does a failed `bkit:generate` with such a difference. Elsewhere finish never rewrites `package.json`. In a shared checkout a `package.json` already dirty when the run started is not the step's: the commit leaves it out, so it is not checked.
 - **Headless** (`runtimeHeadless` true, GitHub Actions only) behaves as `ask: false` at every point. `bkit counters route` and `counters max` print `ask` already false when headless.
 - **Recorded and shown:** every choice taken because `ask` is false, the run is headless, or an orchestrator settled an open question at a settle point (`design.questions`, `plan.questions`) is written once as a `decision-answer` row with its `point` (`bkit decisions apply --by=worker --point=`, or `bkit decisions record --point=`), never by hand. `bkit workflows summary` lists the rows in `## Decisions Taken Without You`, right after `## Verdict`, in all five workflow summaries; ship also lists the rows of the feature's earlier design, plan, build and debug runs. Only assumed accepts and assumed grill answers hold the verdict at CONCERNS; a run with no such rows prints `None`. Rows are one choice when workflow, point, artifact, `q`, question and `chose` match, so a `--fix-task` copy of a headless Fix now lists once. Ship says "Confirmed by you at ship." only for an item the decision file's rows show the owner answered; an item no answer row settles reads `state unknown (...)`. Routine continues (a plain "continue" with nothing to choose) are not listed. A test fails when an ask point routes past a question without a record.
-- **`ask: false`:** each decision point applies `Decide or ask`: loop questions and used-up limits take the option their question recommends by `Decision order`; `Fix now` is applied; `Accept` is recorded as assumed. A choice a rule reserves to the owner and a hard blocker are still asked in a session and go to the Failure Path headless; an actual error keeps its failure route.
+- **Open questions and who is there:** Separate whether the run can go on (a recommendation exists and `ask` is false) from who is there to answer an open question (a hard blocker, owner-reserved choice, or recommended `Stop`).
+  - **Live session:** asks the owner in session and waits; `Stop` hands over `IN_PROGRESS` with `bkit:question`.
+  - **Active managed run:** routes Group 2 points to the manager and escalates Group 4 points to the owner (§ Managed-run ask-point authority).
+  - **Headless (`runtimeHeadless` = true):** takes each recommendation (`bkit decisions apply --by=worker` or `bkit decisions record`); an open question hands over `IN_PROGRESS` with `bkit:question` (`review` state on Linear/Jira) and releases the lock — never taking the Failure Path. Real errors (failed commands, refused gates, exhausted recovery budgets, missing authorization) keep their Failure Path.
+  - **Resume:** Step 1 clears `bkit:question`. An authorized answer settles the current pause and continues in the same run; with the question still open, a live session asks again even when `ask` is false, and a headless run stops again without posting a second handover comment (`workflows handover --post --question --no-comment`).
 - **Question layout**, every point: the `{workflow} {point}: attempt {n} of {max}` line (loop questions; `turn` for the grill), then the shape in `.bkit/authoring.md` § Human questions. Present questions through the host's question tool when available and permitted in the current session, splitting multi-question rounds across calls by whole questions, asking any oversized single question intact in plain text, and falling back to plain text in chat when no usable tool is available (`.bkit/providers.md` § Owner question tools). Option names: `Try again` / `Decide` / `Stop`, `Accept` / `Fix now`, `Confirm` / `Reject`. Each step routing on the owner's answer reads a lettered reply (`B`, `B)`, `B) {option}`) as the option it labels; `parseDecisionItems` reads a `Decision:` line the same way (`optionAnswer`).
 - **Progress report:** `bkit counters progress --check=<step> --fix=<step>` (and `decisions counts --loop`) → the `## Progress` block of a loop question. Counted from `status.jsonl` and git, never judged by an agent:
 
@@ -1161,7 +1165,7 @@ Every ask-the-human rule, workflow pause, and prompt confirmation check belongs
 
 **Goal:** diagnose and remediate a failing test or CI run, and push the fix back to the adopted branch. With `[repro]`, write a failing test before remediation, including when CI already supplies the failure.
 
-**Evidence selection (Steps 1-2):** parse the named existing branch with `branches parse --workflow=debug`, then adopt it with `worktrees setup --branch` when supplied. Resolve prompt, current human issue text and active status with `runs locate`, validating branch and commit ancestry. Exit 0 selects red CI; exit 1 selects local discovery only after an explicit local choice or a proven no-red result. Exit 80 enters the mapped read fallback and revalidates its normalized evidence; ambiguous or unavailable references and branch conflicts ask the owner a formatted question (`**Q1 — CI run:**`; an ambiguous branch asks `**Q1 — Branch:**`) before tests or edits, and the answer is written to `{SESSION_DIR}/owner-answer.md` and parsed again. `status meta --ci-selection-file` persists the validated selection atomically and `status route` rederives gates. Resolution runs before downstream resume; a changed `ciGeneration` returns to Step 3 and requires fresh context.
+**Evidence selection (Steps 1-2):** parse the named existing branch with `branches parse --workflow=debug`, then adopt it with `worktrees setup --branch` when supplied. Step 2 records `runtime row` + `runtime assert` right after `workflows start` so `RUNTIME_HEADLESS` is held before `runs locate`. Resolve prompt, current human issue text and active status with `runs locate`, validating branch and commit ancestry. Exit 0 selects red CI; exit 1 selects local discovery only after an explicit local choice or a proven no-red result. Exit 80 enters the mapped read fallback and revalidates its normalized evidence; ambiguous or unavailable references (exit 8 or 82) route `RUNTIME_HEADLESS` = true or owner `Stop` to **Loop Question** steps 5-6 (ending `resumes at Step 2.`, never the Failure Path), and in a live session ask the owner a formatted question (`**Q1 — CI run:**`; an ambiguous branch asks `**Q1 — Branch:**`) before tests or edits, writing the answer to `{SESSION_DIR}/owner-answer.md` and parsing again. `status meta --ci-selection-file` persists the validated selection atomically and `status route` rederives gates. Resolution runs before downstream resume; a changed `ciGeneration` returns to Step 3 and requires fresh context.
 
 **Selected CI loop:** Step 3 passes saved `--ci-run` / `--ci-url`, records `source: ci` and `ciGeneration`, and does not run a local discovery gate until a matching-generation DONE remediation or soak row exists. Local rounds keep their clamp records; CI evidence rounds have no local clamp. The CI evidence round's `failures` is the selected run's failed job count when `runs locate` read the jobs (capstone left out), else unknown. Step 4 requires freshly checked complete selected-run logs with the matching identity receipt; partial or unavailable evidence stops diagnosis. `[repro]` routes to Step 5 once per generation: YES proceeds directly to Diagnose or Soak; NO blocks resolution. Steps 5-8 carry the selected identity and stamp their rows with `ciGeneration`. At close, every branch, including `main` without a PR, requires the configured gate and selected workflow to pass at the exact head held from the final successful push or dispatch. A missing pushed head stops before success. Original and verifying run links stay separate in the comment and final report. A red, skipped, cancelled, absent or unavailable verification blocks success.
 
@@ -1556,7 +1560,8 @@ When `issues labels --write` or `workflows fail --post` cannot read current labe
 | Build close | `next:ship`, including held local close. |
 | Debug close | `next:ship` in PR mode; none in direct `dev` mode. |
 | Ship close | `--phase=merged` replaces the phase and clears every `next:*`. |
-| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock (`workflows fail` without `--token`, `issues labels --failed=on`) keeps the waiting `next:*`. |
+| Failure | `next:debug` only when `--next-step` targets `/bkit-debug`, in place of other `next:*`. A failure of a run that took its lock otherwise clears `next:*`; a failure before the lock (`workflows fail` without `--token`, `issues labels --failed=on`) keeps the waiting `next:*`. Clears `bkit:question`. |
+| Wait | Question handover (`workflows handover --post --question` / `issues labels --question=on`) keeps the phase label, adds `bkit:question`, clears `bkit:failed` and `next:*`, and moves Linear/Jira to `review`. |
 
 Build Steps 7-14 post-code failures (code, test, gate, challenge, verify or CI) pass `/bkit-debug {FID}` as `--next-step`. Steps 1-6 and open-blocker, missing-plan, lock, auth and argument failures omit it. Ship passes its existing debug target on debuggable failures; design, plan, debug and auto failures require human triage and carry no queue label.
 
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index a60bace4e..09bd5670c 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -93,7 +93,7 @@ description: "Build Feature — Autonomous implementation"
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and hand over at step 7 headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -240,7 +240,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
-   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+   - **If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **Else** → take each recommendation:
    ```bash
    "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
@@ -248,7 +248,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
-   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
@@ -352,7 +352,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. Record the wait (step 4 `owner-pause` block). On a headless resume stopping again at the same open question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -364,13 +364,17 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}" --question
      ```
    - **Else** → push the record, but NEVER onto a branch with an open PR:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+     ```
+   - On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+     ```bash
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
      ```
-   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+   Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
 8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -381,7 +385,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+- [ ] Hard blockers asked in a session, or handed over at step 7 when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 - [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
diff --git a/.claude/commands/bkit-debug.md b/.claude/commands/bkit-debug.md
index 82f6cd58e..e0793effe 100644
--- a/.claude/commands/bkit-debug.md
+++ b/.claude/commands/bkit-debug.md
@@ -144,7 +144,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
@@ -175,7 +175,7 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
-5. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+5. Skip the diff and `@bkit-debug-abort-handover` on a repeated headless `Stop` (use the `--no-comment` call below). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -186,9 +186,13 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Repeat headless stop (keeps `bkit:question`, posts no second comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
-   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 6. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -327,12 +331,17 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
      - **If** exit 0 → re-run this sub-step.
      - **Else** → **Failure Path**.
    - **Else** → **Failure Path**.
-2. Open the run inside the worktree:
+2. Open the run inside the worktree and record the runtime:
    ```bash
    mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
+   ```bash
+   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
+   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
+   ```
+   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 3. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
@@ -354,17 +363,19 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → local discovery is selected or no red run exists; clear the held CI identity.
    - **If** exit 80 → use the mapped metadata and jobs fallback, keeping the printed request identity, repository, attempt, workflow and commit. Write normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`, rerun `runs locate` with `--evidence-file="{OUTBOX}/ci-evidence.json"`, and record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
-     - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
-     - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
-     - `Recommended: none — only you know which run you meant`.
-     - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-     - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
-     - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
-     - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
-     - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
-     - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
+   - **If** exit 8 or 82:
+     - **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+     - **Else** → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
+       - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
+       - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
+       - `Recommended: none — only you know which run you meant`.
+       - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
+       - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
+       - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
+       - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+       - **If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+       - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
+       - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
      Persist only the validated file, then rederive gates and current-generation state:
    ```bash
@@ -372,15 +383,12 @@ description: "Debug Feature — Autonomous diagnosis and remediation"
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the runtime and the run's modes, then finish:
+5. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
    "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
    ```
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
 ### 🔒 Gate 2 — Worktree Setup
 
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index d7c9cb5b9..f3bd0996f 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -785,7 +785,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
-   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
@@ -823,7 +823,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
      ```
 
-3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+3. For a headless resume over the same `Stop`, run only the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -834,11 +834,16 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Headless resume re-stop (restores `bkit:question`, skips the handover comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 5ed9a862d..ba68bac06 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -92,7 +92,7 @@ Build Feature — Autonomous implementation
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and hand over at step 7 headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -239,7 +239,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
-   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+   - **If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **Else** → take each recommendation:
    ```bash
    "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
@@ -247,7 +247,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
-   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
@@ -351,7 +351,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. Record the wait (step 4 `owner-pause` block). On a headless resume stopping again at the same open question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -363,13 +363,17 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}" --question
      ```
    - **Else** → push the record, but NEVER onto a branch with an open PR:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+     ```
+   - On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+     ```bash
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
      ```
-   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+   Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
 8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -380,7 +384,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+- [ ] Hard blockers asked in a session, or handed over at step 7 when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 - [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
diff --git a/.cursor/commands/bkit-debug.md b/.cursor/commands/bkit-debug.md
index aa6bc5359..e7af9bad3 100644
--- a/.cursor/commands/bkit-debug.md
+++ b/.cursor/commands/bkit-debug.md
@@ -143,7 +143,7 @@ Debug Feature — Autonomous diagnosis and remediation
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
@@ -174,7 +174,7 @@ Debug Feature — Autonomous diagnosis and remediation
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
-5. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+5. Skip the diff and `@bkit-debug-abort-handover` on a repeated headless `Stop` (use the `--no-comment` call below). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -185,9 +185,13 @@ Debug Feature — Autonomous diagnosis and remediation
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Repeat headless stop (keeps `bkit:question`, posts no second comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
-   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 6. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -326,12 +330,17 @@ Debug Feature — Autonomous diagnosis and remediation
      - **If** exit 0 → re-run this sub-step.
      - **Else** → **Failure Path**.
    - **Else** → **Failure Path**.
-2. Open the run inside the worktree:
+2. Open the run inside the worktree and record the runtime:
    ```bash
    mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
+   ```bash
+   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
+   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
+   ```
+   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 3. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
@@ -353,17 +362,19 @@ Debug Feature — Autonomous diagnosis and remediation
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → local discovery is selected or no red run exists; clear the held CI identity.
    - **If** exit 80 → use the mapped metadata and jobs fallback, keeping the printed request identity, repository, attempt, workflow and commit. Write normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`, rerun `runs locate` with `--evidence-file="{OUTBOX}/ci-evidence.json"`, and record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
-     - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
-     - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
-     - `Recommended: none — only you know which run you meant`.
-     - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-     - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
-     - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
-     - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
-     - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
-     - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
+   - **If** exit 8 or 82:
+     - **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+     - **Else** → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
+       - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
+       - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
+       - `Recommended: none — only you know which run you meant`.
+       - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
+       - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
+       - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
+       - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+       - **If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+       - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
+       - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
      Persist only the validated file, then rederive gates and current-generation state:
    ```bash
@@ -371,15 +382,12 @@ Debug Feature — Autonomous diagnosis and remediation
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the runtime and the run's modes, then finish:
+5. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
    "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
    ```
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
 ### 🔒 Gate 2 — Worktree Setup
 
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index 7723d4100..59bf2e64a 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -784,7 +784,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
-   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
@@ -822,7 +822,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
      ```
 
-3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+3. For a headless resume over the same `Stop`, run only the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -833,11 +833,16 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Headless resume re-stop (restores `bkit:question`, skips the handover comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
diff --git a/.github/workflows/bkit-cloud.yml b/.github/workflows/bkit-cloud.yml
index 1e73ebf7c..d6da47584 100644
--- a/.github/workflows/bkit-cloud.yml
+++ b/.github/workflows/bkit-cloud.yml
@@ -136,6 +136,8 @@ jobs:
       skip: ${{ steps.ctx.outputs.skip }}
       phase: ${{ steps.ctx.outputs.phase }}
       arg: ${{ steps.ctx.outputs.arg }}
+      issue: ${{ steps.ctx.outputs.issue }}
+      fid: ${{ steps.ctx.outputs.fid }}
     steps:
       # With no router credential set, nothing below runs (no counter row, no checkout).
       # Which single job starts is decided by `Select agent job` after checkout.
@@ -338,10 +340,13 @@ jobs:
             fi
           fi
           bkit_cli() { (cd "$HEAD_DIR" && "$BKIT_BIN" "$@"); }
+          WAIT_RESUMED=false
+          ISSUE=""
           if [ "$EVENT" = "workflow_dispatch" ]; then
             # Dispatched: phase + issue come straight from inputs.
             PHASE="$IN_PHASE"
             ARG="$IN_ISSUE"
+            ISSUE="$IN_ISSUE"
             FID="$IN_ISSUE"
           else
             # CI-driven: success -> ship, failure -> debug; route by branch + conclusion.
@@ -528,6 +533,38 @@ jobs:
                 bkit_gate_row no-agent "bkit:auto present, no agent job selected"
                 return 1
               fi
+              if printf '%s' "$reply" | jq -e '.labels | index("bkit:question") != null' > /dev/null 2>&1; then
+                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf=""
+                wait_reply=$(bkit_cli workflows waiting --phase="$PHASE" --issue="$gate_issue" --fid="$FID" --check-answered --json 2>/dev/null) || wait_rc=$?
+                if [ "$wait_rc" -ne 0 ]; then
+                  echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-exit-$wait_rc) — bkit workflows waiting failed; no agent starts."
+                  bkit_gate_row unreadable "reason=waiting-exit-$wait_rc"
+                  return 1
+                fi
+                if ! printf '%s' "$wait_reply" | jq -e '(.waiting | type == "boolean") and (.answered | type == "boolean")' > /dev/null 2>&1; then
+                  echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-unparseable) — bkit workflows waiting printed unreadable JSON; no agent starts."
+                  bkit_gate_row unreadable "reason=waiting-unparseable"
+                  return 1
+                fi
+                wait_waiting=$(printf '%s' "$wait_reply" | jq -r '.waiting')
+                wait_answered=$(printf '%s' "$wait_reply" | jq -r '.answered')
+                wait_wf=$(printf '%s' "$wait_reply" | jq -r '.workflow // empty')
+                if [ "$wait_waiting" = "true" ]; then
+                  echo "::notice::[bkit-cloud] gate: waiting — issue $gate_issue carries bkit:question with no matching answer; no agent starts."
+                  bkit_gate_row waiting "bkit:question open on the issue"
+                  return 1
+                fi
+                if [ "$wait_answered" = "true" ]; then
+                  WAIT_RESUMED=true
+                  if [ "$wait_wf" = "build" ]; then
+                    PHASE=build
+                    ARG="$gate_issue"
+                  fi
+                  echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
+                  bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
+                  return 0
+                fi
+              fi
               echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto."
               bkit_gate_row pass "bkit:auto present"
               return 0
@@ -658,15 +695,19 @@ jobs:
               # running" = the branch's status.jsonl has a build workflow-started
               # with no later workflow-done / workflow-failed AND its newest build
               # row is under 30 min old (the lock-staleness window — older means
-              # abandoned). Unreadable status fails open: dispatch.
-              git fetch -q origin "$BRANCH" 2>/dev/null || true
-              BUILD_STATUS=$(git ls-tree -r --name-only "origin/$BRANCH" -- docs/plans 2>/dev/null | grep -E "/logs/$FID/status\.jsonl$" | sort | tail -1 || true)
-              if [ -n "$BUILD_STATUS" ]; then
-                BUILD_AGE=$(git show "origin/$BRANCH:$BUILD_STATUS" 2>/dev/null | jq -rs '[.[] | select(.workflow=="build")] | sort_by(.at) as $r | ($r | map(select(.type=="workflow-started" or .type=="workflow-done" or .type=="workflow-failed")) | last | .type) as $t | if $t=="workflow-started" then (now - ($r | last | .at | fromdateiso8601) | floor) else empty end' 2>/dev/null || true)
-                if [ -n "$BUILD_AGE" ] && [ "$BUILD_AGE" -lt 1800 ]; then
-                  echo "::notice::Build for $FID still running on $BRANCH (last row ${BUILD_AGE}s ago) — no-op exit; the build owns the branch."
-                  echo "skip=true" >> "$GITHUB_OUTPUT"
-                  exit 0
+              # abandoned). A confirmed, answered handover with its lock released
+              # (WAIT_RESUMED=true) can resume within the window. Unreadable status
+              # fails open: dispatch.
+              if [ "$WAIT_RESUMED" != "true" ]; then
+                git fetch -q origin "$BRANCH" 2>/dev/null || true
+                BUILD_STATUS=$(git ls-tree -r --name-only "origin/$BRANCH" -- docs/plans 2>/dev/null | grep -E "/logs/$FID/status\.jsonl$" | sort | tail -1 || true)
+                if [ -n "$BUILD_STATUS" ]; then
+                  BUILD_AGE=$(git show "origin/$BRANCH:$BUILD_STATUS" 2>/dev/null | jq -rs '[.[] | select(.workflow=="build")] | sort_by(.at) as $r | ($r | map(select(.type=="workflow-started" or .type=="workflow-done" or .type=="workflow-failed")) | last | .type) as $t | if $t=="workflow-started" then (now - ($r | last | .at | fromdateiso8601) | floor) else empty end' 2>/dev/null || true)
+                  if [ -n "$BUILD_AGE" ] && [ "$BUILD_AGE" -lt 1800 ]; then
+                    echo "::notice::Build for $FID still running on $BRANCH (last row ${BUILD_AGE}s ago) — no-op exit; the build owns the branch."
+                    echo "skip=true" >> "$GITHUB_OUTPUT"
+                    exit 0
+                  fi
                 fi
               fi
 
@@ -687,6 +728,8 @@ jobs:
             echo "skip=false"
             echo "phase=$PHASE"
             echo "arg=$ARG"
+            echo "issue=${ISSUE:-}"
+            echo "fid=${FID:-}"
           } >> "$GITHUB_OUTPUT"
 
   # ---------------------------------------------------------------------------
@@ -764,6 +807,20 @@ jobs:
           BKIT_LINEAR_API_KEY: ${{ secrets.BKIT_LINEAR_API_KEY }}
           BKIT_JIRA_API_KEY: ${{ secrets.BKIT_JIRA_API_KEY }}
 
+      - name: Fail if waiting on open question
+        env:
+          BKIT_PHASE: ${{ needs.context.outputs.phase }}
+          BKIT_ARG: ${{ needs.context.outputs.arg }}
+          BKIT_ISSUE: ${{ needs.context.outputs.issue }}
+          BKIT_FID: ${{ needs.context.outputs.fid }}
+        run: |
+          BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
+          if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
+          if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
+          "$BKIT_BIN" "$@"
+
   # ---------------------------------------------------------------------------
   # opencode job — dispatch via `opencode run` CLI (a provider BKIT_ secret required).
   # Runs only when `Select agent job` chose opencode and the context job resolved a phase.
@@ -832,6 +889,20 @@ jobs:
         run: |
           opencode run "/bkit-auto $BKIT_PHASE $BKIT_ARG"
 
+      - name: Fail if waiting on open question
+        env:
+          BKIT_PHASE: ${{ needs.context.outputs.phase }}
+          BKIT_ARG: ${{ needs.context.outputs.arg }}
+          BKIT_ISSUE: ${{ needs.context.outputs.issue }}
+          BKIT_FID: ${{ needs.context.outputs.fid }}
+        run: |
+          BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
+          if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
+          if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
+          "$BKIT_BIN" "$@"
+
   # ---------------------------------------------------------------------------
   # codex job — dispatch via openai/codex-action (BKIT_OPENAI_API_KEY required).
   # Runs only when `Select agent job` chose codex and the context job resolved a phase.
@@ -919,6 +990,20 @@ jobs:
           BKIT_LINEAR_API_KEY: ${{ secrets.BKIT_LINEAR_API_KEY }}
           BKIT_JIRA_API_KEY: ${{ secrets.BKIT_JIRA_API_KEY }}
 
+      - name: Fail if waiting on open question
+        env:
+          BKIT_PHASE: ${{ needs.context.outputs.phase }}
+          BKIT_ARG: ${{ needs.context.outputs.arg }}
+          BKIT_ISSUE: ${{ needs.context.outputs.issue }}
+          BKIT_FID: ${{ needs.context.outputs.fid }}
+        run: |
+          BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
+          if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
+          if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
+          "$BKIT_BIN" "$@"
+
       - name: Codex run summary
         if: always()
         env:
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 76c832f59..6797ab116 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -96,7 +96,7 @@ $ARGUMENTS
 - **No issue:** `ISSUE_ID` empty → run issue-less; skip every issue-tied tracker read, label, comment and board call. Once Step 1 sub-step 4 holds `FID`, emit: Warning: no issue named — running issue-less as {FID}; no tracker reads, labels or comments. Name {FID} in the next prompt to continue this run.
 
 
-- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and go to the **Failure Path** headless.
+- **Limits:** `bkit.workflows.build.verify` / `.challenge` / `.tests` / `.holistic` each hold `ask` and `maxAttempts`, read via `bkit counters route --point=`. Verify counts rounds per group, challenge counts rounds (`CHALLENGE_ROUND`, Step 11; the last round's fixes get no further round), tests counts rounds, holistic counts fix rounds over the run. A verify, tests or holistic limit used up asks the owner at the **Decision Pause** when `ask` = true in a session; the owner's `Fix now`, `Try again` or `Accept` gives that loop one more allowance (`bkit decisions route`), and asks again when used up. `ask` = false, or headless → a used-up limit goes to the **Failure Path**, and the **Decision Pause** takes each recommendation (`bkit decisions apply --by=worker`); a question never resets a count; hard blockers (no recommendation) are asked in a session and hand over at step 7 headless.
 
 **Rules:** Copied word for word from `.agents/rules.md`.
 
@@ -243,7 +243,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    "{BKIT}" runtime assert --file="{STATUS}" --workflow=build
    ```
    Hold `ask` as `PAUSE_ASK` (false when headless), `runtimeHeadless` as `RUNTIME_HEADLESS`, `runtime` as `RUNTIME`. **If** `PAUSE_ASK` = true → step 4, asking every item.
-   - **If** `PAUSE_ASK` = false **and** a resume into a live session finds an automatic `Stop` for Q1 → step 4 asks the stopped question; a headless resume stops again → step 7.
+   - **If** `PAUSE_ASK` = false **and** a live resume finds an automatic `Stop` for Q1 → step 4 asks it; a headless resume stops again → step 7 (skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **Else** → take each recommendation:
    ```bash
    "{BKIT}" decisions apply --by=worker --file="docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-{DECISION}.md" --point={PAUSE_POINT}
@@ -251,7 +251,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Route:
    - **If** exit 0 **and** `loop` = `Stop` (`TESTS_LOOP` included) → step 7.
    - **If** exit 0 → narrate `Decision pause {DECISION}: recommendations taken without asking ({RUNTIME})` → step 5.
-   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → **Failure Path** naming each printed `hardBlockers` question.
+   - **If** exit 4 **and** `RUNTIME_HEADLESS` = true → step 7 naming each printed `hardBlockers` question (on headless resume at the same question, skip `@bkit-debug-abort-handover`, add `--no-comment`).
    - **If** exit 4 → step 4, asking only the printed `hardBlockers` questions.
    - **Else** → **Failure Path**.
 4. Ask the owner in this session; NEVER hand questions or acceptances to subagents:
@@ -355,7 +355,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    - **If** `gateRerun` = true **and** `rerunFrom` = `holistic` **and** `step` != `build-plan-tasks` → run § Pending takeovers, then `HOLISTIC_VERDICT` = PASS → Step 10 sub-step 4.
    - **Else** → the printed step and sub-step; a printed Step 7 runs a takeover group's code first.
 
-7. **If** `PAUSE_ASK` = true → record the wait (step 4 `owner-pause` block). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+7. Record the wait (step 4 `owner-pause` block). On a headless resume stopping again at the same open question, skip the diff and `@bkit-debug-abort-handover` and run the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -367,13 +367,17 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
    Then keep the record:
    - **If** `PUBLISH` = false → keep the record in the kept worktree, linked by branch, and NEVER pass `--push`:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --ref="{BRANCH}" --worktree="{WORKTREE_PATH}" --question
      ```
    - **Else** → push the record, but NEVER onto a branch with an open PR:
      ```bash
-     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+     ```
+   - On headless re-stop, restore `bkit:question` without a second comment (use `--ref="{BRANCH}"` when `PUBLISH` = false):
+     ```bash
+     "{BKIT}" workflows handover --post --workflow=build --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
      ```
-   Route as **Failure Path** step 5 does, but go on to step 8 where it goes to its step 6.
+   Route as **Failure Path** step 5 does (**If** `labelsWrite.done` = false → apply printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback)), going to step 8 where it goes to step 6.
 8. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=build --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -384,7 +388,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
 
 - [ ] Red gate checked against the base commit (`tests base`); counts written (`decisions counts`); decision file checked (`decisions check`)
 - [ ] Questions asked in the session, or recommendations taken and recorded (`decisions apply --by=worker --point`)
-- [ ] Hard blockers asked in a session, or sent to the Failure Path when headless
+- [ ] Hard blockers asked in a session, or handed over at step 7 when headless
 - [ ] Acceptances written only on the owner's approval; assumed ones left without a ledger row or `TEST EXCEPTION`
 - [ ] Fix now tasks shaped to the owner's direction, each recorded with `--fix-task`, and checked (`tests plan-check`)
 - [ ] Answers routed by the engine once (`decisions route`): accepted tasks checked off and a used-up verify, holistic or tests loop given its allowance by that call alone, and a missing verification commit sent to full verification at sub-step 1
diff --git a/.opencode/commands/bkit-debug.md b/.opencode/commands/bkit-debug.md
index 82bcc7f22..502d2c8f8 100644
--- a/.opencode/commands/bkit-debug.md
+++ b/.opencode/commands/bkit-debug.md
@@ -147,7 +147,7 @@ $ARGUMENTS
 
 2. Route — first match wins:
    - **If** `LOOP_ROUTINE` is held → narrate `debug {LOOP_POINT}: attempt {LOOP_ATTEMPT} of {LOOP_MAX}, taken without asking ({LOOP_TREND})` → return to the calling step.
-   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. A resume with nobody to ask (headless) stops again.
+   - **If** `LOOP_ASK` = false **and** a resume in a live session finds an automatic `Stop` → step 3 asks the stopped question. Otherwise, with nobody to ask, jump to step 5's `--no-comment` block.
    - **If** `LOOP_ASK` = false → take step 3's recommendation, `LOOP_CHOSE` = `A) Stop`, `LOOP_STEP` = 3 when `LOOP_LIMIT` = true, else 5, and record it → step 5:
    ```bash
    set -- --point=debug.soak --question="Q1 — Soak"
@@ -178,7 +178,7 @@ $ARGUMENTS
      ```bash
      "{BKIT}" status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=loop >/dev/null || exit 1
      ```
-5. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+5. Skip the diff and `@bkit-debug-abort-handover` on a repeated headless `Stop` (use the `--no-comment` call below). **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" {BASE_FLAG} --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -189,9 +189,13 @@ $ARGUMENTS
    **If** the agent fails or leaves no file → note the error, and still run handover and step 6.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Repeat headless stop (keeps `bkit:question`, posts no second comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=debug --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
-   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6.
+   Route: as **Failure Path** step 5 routes it, with step 6 here in place of its step 6. **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 6. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
@@ -330,12 +334,17 @@ $ARGUMENTS
      - **If** exit 0 → re-run this sub-step.
      - **Else** → **Failure Path**.
    - **Else** → **Failure Path**.
-2. Open the run inside the worktree:
+2. Open the run inside the worktree and record the runtime:
    ```bash
    mkdir -p "{OUTBOX}" || exit 1
    "{BKIT}" workflows start --workflow=debug --fid={FID} --month={YYYYMM} --lock-held --token={LOCK_TOKEN} --session-dir="{SESSION_DIR}"
    ```
    Hold `file` as `STATUS`.
+   ```bash
+   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
+   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
+   ```
+   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 3. Write the input file — session prompt, issue text, plan (when present):
    **If** `ISSUE_ID` empty → drop `--description-file` and `--comments-file`.
    ```bash
@@ -357,17 +366,19 @@ $ARGUMENTS
    - **If** exit 0 → hold `runId` as `CI_RUN_ID`, `runUrl` as `CI_RUN_URL`, `runAttempt` as `CI_RUN_ATTEMPT`, `workflowId` as `CI_WORKFLOW_ID`, `workflowPath` as `CI_WORKFLOW_PATH`, `headSha` as `CI_HEAD_SHA`.
    - **If** exit 1 → local discovery is selected or no red run exists; clear the held CI identity.
    - **If** exit 80 → use the mapped metadata and jobs fallback, keeping the printed request identity, repository, attempt, workflow and commit. Write normalized `request`, `run`, complete `jobs` and `complete: true` to `{OUTBOX}/ci-evidence.json`, rerun `runs locate` with `--evidence-file="{OUTBOX}/ci-evidence.json"`, and record the transport with `prs transport-row`. Never substitute local discovery for unavailable reads.
-   - **If** exit 8 or 82 → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
-     - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
-     - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
-     - `Recommended: none — only you know which run you meant`.
-     - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
-     - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
-     - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
-     - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
-     - **If** the answer is `Stop` → release the workflow lock (`locks release --kind=workflow --workflow=debug --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}`) → **STOP**, no further downstream steps.
-     - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
-     - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
+   - **If** exit 8 or 82:
+     - **If** `RUNTIME_HEADLESS` = true → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+     - **Else** → ask the owner in this session with `**Q1 — CI run:**` and the engine's message word for word. Use the available host question tool when permitted, or ask intact in plain text. Show:
+       - One option line per printed candidate reference: `A) Use {reference} — debug reads that run's failures instead of running the tests itself`. Exit 82 with no candidate lists none.
+       - Then `Use local discovery — debug runs the tests itself instead of reading CI` and `Stop — the run ends here with a handover; the next run resumes here`, lettered after the candidates.
+       - `Recommended: none — only you know which run you meant`.
+       - `Default if unanswered: the run waits for you; the run stops when nobody can be asked`.
+       - `Reply with a letter per question. "stop" ends here with a handover; the next run resumes here.`
+       - Record the wait with `status row --file="{STATUS}" --workflow=debug --type=owner-pause --field=reason=decision` → end turn → wait for the answer. The workflow lock stays held while the owner answers.
+       - Record `status row --file="{STATUS}" --workflow=debug --type=owner-answer` first. A reply that names a letter (`B`, `B)` or `B) {option}`) means the option that letter labels.
+       - **If** the answer is `Stop` → **Loop Question** steps 5-6 (ending `resumes at Step 2.`).
+       - **If** the answer is `Use local discovery` → treat the run as exit 1: local discovery, no CI identity.
+       - **Else** the answer names a reference → write it with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run `runs locate` with `--prompt-file="{SESSION_DIR}/owner-answer.md"`, the other flags as above → route the new exit code again.
    - **Else**, or fallback still unavailable → **Failure Path** with the unresolved evidence reference.
      Persist only the validated file, then rederive gates and current-generation state:
    ```bash
@@ -375,15 +386,12 @@ $ARGUMENTS
    "{BKIT}" status route --file="{STATUS}" --workflow=debug --prompt-file="{SESSION_DIR}/prompt.md"
    ```
    Hold `ciGeneration` as `CI_GENERATION`, `ciFixDone` as `CI_FIX_DONE`, `ciReproduced` as `CI_REPRODUCED`, `gates` as `GATES`, and the returned attempt/mode/repro.
-5. Record the runtime and the run's modes, then finish:
+5. Record the run's modes, then finish:
    ```bash
-   "{BKIT}" runtime row --workflow=debug --file="{STATUS}" >/dev/null || exit 1
-   "{BKIT}" runtime assert --file="{STATUS}" --workflow=debug || exit 1
    "{BKIT}" steps done --file="{STATUS}" --workflow=debug --step=debug-start-workflow --commit=none >/dev/null || exit 1
    "{BKIT}" status meta --file="{STATUS}" --workflow=debug --debug-attempt=run --debug-mode={DEBUG_MODE} --push-mode={PUSH_MODE} >/dev/null || exit 1
    "{BKIT}" steps finish --file="{STATUS}" --workflow=debug --step=debug-worktree-setup --required-derived-artifact=docs/plans/{YYYYMM}/logs/{FID}/debug-input-{DEBUG_ATTEMPT}.md --field=debugMode={DEBUG_MODE} --field=pushMode={PUSH_MODE} --message="chore({FID}): worktree-setup" --number=2 --post --title="Worktree Setup" --tree={BRANCH}
    ```
-   Hold `runtimeHeadless` as `RUNTIME_HEADLESS`.
 
 ### 🔒 Gate 2 — Worktree Setup
 
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index 83298f2c6..c55fdd1e2 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -788,7 +788,7 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NEXT` held). State the failure in plain English before the technical cause.
 
 1. Route — first match wins:
-   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question. A headless resume stops again.
+   - **If** `MERGE_ASK` = false **and** it resumes in a live session over an automatic `Stop` → step 2 asks the stopped question; headless resumes go straight to step 3's `--no-comment` command.
    - **If** `MERGE_ASK` = false → take the recommended Stop and record it → step 3:
    ```bash
    "{BKIT}" decisions record --file="{STATUS}" --workflow=ship --point=ship.merge --question="Q1 — Merge" --chose="A) Stop" --step=3 --reason="the merge attempts are used up" >/dev/null || exit 1
@@ -826,7 +826,7 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
      "{BKIT}" status row --file="{STATUS}" --workflow=ship --type=owner-pause --field=reason=merge >/dev/null || exit 1
      ```
 
-3. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
+3. For a headless resume over the same `Stop`, run only the `--no-comment` handover below. **If** `{WORKTREE_PATH}` is set → write the run's diff to the file the agent reads. A failure leaves the diff out:
    ```bash
    cd "{WORKTREE_PATH}" && "{BKIT}" context diff --reset-log --artifact="tmp/bkit-diff-{FID}.md" --base=origin/dev --fid={FID} --step=abort-handover >/dev/null
    ```
@@ -837,11 +837,16 @@ Asked from Step 9 or Step 10 when `ship.merge.maxAttempts` is used up (`LIMIT_NE
    **If** the agent fails or leaves no file → note the error, and still run handover and step 4.
    Push the record, never to a branch with an open PR:
    ```bash
-   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}"
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question
+   ```
+   Headless resume re-stop (restores `bkit:question`, skips the handover comment):
+   ```bash
+   "{BKIT}" workflows handover --post --workflow=ship --fid={FID} --month={YYYYMM} --push --worktree="{WORKTREE_PATH}" --question --no-comment
    ```
    Route:
    - **If** exit 80 → call `list_pull_requests` (head `{BRANCH}`, state open) → re-run with `--open-pr={number}` or `--open-pr=none`.
    - **Else** → add `message` to the final message when it is not empty → follow `route`: `stop`, or none printed → step 4.
+   - **If** `labelsWrite.done` = false → apply the printed `labels` / `trackerState` via the tracker MCP (**Labels** fallback).
 4. Release the lock. NEVER run `workflows fail`:
    ```bash
    "{BKIT}" locks release --kind=workflow --workflow=ship --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN} >/dev/null || exit 1
diff --git a/docs/security.md b/docs/security.md
index cc8663a2e..1c149100b 100644
--- a/docs/security.md
+++ b/docs/security.md
@@ -286,7 +286,7 @@ The shell hooks read a command, an inline script, a patch or a directly named sc
 
 **Kill switch on every tracker:** the `bkit:auto` label is read through `bkit issues fetch` on GitHub, Linear and Jira alike. An unreadable label (missing key, service down, issue not found, bkit not installable, unparseable output) starts no agent and exits green, with the reason in the log and job summary. Tracker keys (`BKIT_LINEAR_API_KEY`, `BKIT_JIRA_API_KEY`) are set at step scope, never job-wide.
 
-**Same-repo PR steering its own routing:** a same-repo PR's head `status.jsonl` and `.bkit/issues.jsonl` are DATA the routing run reads from a `pr-head` checkout. The routing config (`bkit.cloud.agent`, `bkit.tracker.default`) is read from the `dev` checkout (workspace root), so a branch cannot change which agent starts. The code that decides the kill switch never comes from that branch: bkit is installed from the `dev` checkout (workspace root) and run against `pr-head`, because an agent session writing the branch with `GITHUB_TOKEN` cannot edit `.github/workflows/*` but can edit `package.json` and the lockfile. The `pr-head` checkout keeps no credential in its git config. The author of the data is collaborator-trusted (write access).
+**Same-repo PR steering its own routing:** a same-repo PR's head `status.jsonl` and `.bkit/issues.jsonl` are DATA the routing run reads from a `pr-head` checkout. The routing config (`bkit.cloud.agent`, `bkit.tracker.default`) is read from the `dev` checkout (workspace root), so a branch cannot change which agent starts. The code that decides the kill switch never comes from that branch: bkit is installed from the `dev` checkout (workspace root) and run against `pr-head`, because an agent session writing the branch with `GITHUB_TOKEN` cannot edit `.github/workflows/*` but can edit `package.json` and the lockfile. The `pr-head` checkout keeps no credential in its git config. The author of the data is collaborator-trusted (write access). When the issue carries `bkit:question`, `bkit_gate` also reads the PR head's `status.jsonl` through `bkit workflows waiting --check-answered` and resumes a waiting build only when a matching owner `decision-answer` row settles the open pause (never a manager answer or `why: rerun`); under the threat model (`Agents mean well`), a forged answer row in a collaborator-writable branch is `LOW`.
 
 **Same-repo trigger gate:** every CI-driven dispatch job additionally requires `workflow_run.head_repository.full_name == github.repository`, so a fork PR's CI completion never boots one. `workflow_run` runs in the base repo with the workflow's own `permissions:`, and the `dev` arm performs a privileged `git push origin dev` (the dispatch-counter row) before any agent boots — without the guard, a fork-triggered run reaches that write with `contents: write`. The guard gates the trigger only; outbound lookups made inside the job filter their own results (see the `dev` arm exception below).
 
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 41732f450..0c5234275 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "design update: an unrevised design element that a spike invalidates is always FAIL"
   },
   "workflows": {
-    "ceiling": 58512,
-    "reason": "#1238 task 21 quotes the design spike evidence file (+5 words)"
+    "ceiling": 58711,
+    "reason": "Group 2 workflow updates for #1211 (open-question waiting handover in build, debug, and ship)"
   }
 }
