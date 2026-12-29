diff --git a/.agents/plugins/bkit/agents/bkit-build-install-skills.md b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
index ca99b92bc..5d9c7fd7a 100644
--- a/.agents/plugins/bkit/agents/bkit-build-install-skills.md
+++ b/.agents/plugins/bkit/agents/bkit-build-install-skills.md
@@ -42,21 +42,19 @@ tools:
 
 1. Read every supplied input once at the start, and work from what it says, not from session memory.
 2. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-3. Identify the technologies that the feature requires.
-4. List the folder names under `.agents/skills/`, without reading the folders' contents. Each folder name identifies one installed skill.
-5. Identify each skill gap: a required technology that no folder name matches.
-6. For each gap, run `npx skills find {technology}`:
-   - Consider only the candidates that match the gap's technology.
-   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars.
-   - Never accept an unverified personal repo.
-   - **If** more than one candidate is accepted → keep only the best match. Each gap gets one skill.
-   - Hold the accepted skill's exact `{owner/repo}@{skill}`.
-7. For each accepted skill, run `npx skills add {owner/repo}@{skill} -y`:
-   - Name one skill, never a bare repo. A bare repo installs the publisher's whole catalogue.
-   - Check that the skill's folder now appears under `.agents/skills/`.
-   - Install at most 10 new skills in one run.
-8. **If** a gap has no accepted skill → record it under `Not Found`, and go on without blocking.
-9. Write the **Create** output in the Output format.
+3. Identify the feature's technologies.
+4. List `.agents/skills/` folder names without reading their contents.
+5. Identify technologies without matching folders.
+6. For gaps, run `npx skills find {technology}`:
+   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Record each gap's best match as `{owner/repo}@{skill}`.
+7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
+   - Name one skill, never a bare repo, which installs the whole catalogue.
+   - Check its folder exists under `.agents/skills/`.
+   - Install at most 10 skills.
+8. Record unmatched gaps under `Not Found` without blocking.
+9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+10. Write **Create** in the Output format.
 
 **Output format:**
 
@@ -65,19 +63,23 @@ tools:
 
 ## Technologies Identified
 
-[The name of each technology derived from the input.]
+[Required technologies.]
 
 ## Already Installed
 
-[Each skill folder already present in `.agents/skills/`. **If** none → `None`.]
+[Existing folders, or `None`.]
 
 ## Newly Installed
 
-[For each skill added: its folder, its `<owner/repo>@<skill>` and a link to its source. **If** none → `None`.]
+[Each new addition: ``- `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` and a source link, or `None`.]
+
+## Skills by Group
+
+[Every group: ``- Group 1: `.agents/skills/vitest/SKILL.md` `` or `- Group 2: None.`]
 
 ## Not Found
 
-[Each technology with no matching skill, or whose candidates all failed the quality bar, naming each skipped candidate and why it was skipped. **If** every technology matched → `None`.]
+[Unmatched technologies, skipped candidates and reasons, or `None`.]
 ```
 
 > ⛔ **STOP** once the accepted skills are installed and the output is written. Do not code or expand scope.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index 98b5cf075..cf21e34ff 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -83,8 +83,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
-   - **Else** → read the group's briefs (their task blocks), the plan gaps, the group gate log when one is supplied, and every log. Each failure in the group gate log is one gap.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index b570ceb23..9d8d8c072 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -90,10 +90,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Its task blocks are the work, in order.
-   - Its earlier tasks are context only.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
-   - The log's `DONE` lines hand the work over to verify.
+   - `DONE` log lines hand work to verify.
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index bd34216e5..a24b4e92e 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -71,6 +71,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 7c27efefb..6a627d207 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -647,7 +647,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] New skills installed
+- [ ] Installed skills; group mapping: `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
@@ -1020,7 +1020,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
index 86a11f65c..eecd8eeac 100644
--- a/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-ship/SKILL.md
@@ -586,14 +586,25 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Step 7 — Prune Skills
 
-1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+1. Recommend:
    ```bash
-   "{BKIT}" skills prune
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   ```
+   Narrate recommendations and reasons.
+2. Prune:
+   ```bash
+   "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
-2. Finish (bookkeeping to `$BOOK_ROOT`):
+3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
+   else
+   set --
+   fi
+   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
+   "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
 
 ### 🔒 Gate 7 — Prune Skills
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 4aa98e21e..5577f9610 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -648,7 +648,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] New skills installed
+- [ ] Installed skills; group mapping: `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
@@ -1021,7 +1021,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.agents/skills/bkit-ship/SKILL.md b/.agents/skills/bkit-ship/SKILL.md
index a39d01c2a..d137cf7c7 100644
--- a/.agents/skills/bkit-ship/SKILL.md
+++ b/.agents/skills/bkit-ship/SKILL.md
@@ -588,14 +588,25 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Step 7 — Prune Skills
 
-1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+1. Recommend:
    ```bash
-   "{BKIT}" skills prune
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   ```
+   Narrate recommendations and reasons.
+2. Prune:
+   ```bash
+   "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
-2. Finish (bookkeeping to `$BOOK_ROOT`):
+3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
+   else
+   set --
+   fi
+   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
+   "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
 
 ### 🔒 Gate 7 — Prune Skills
diff --git a/.bkit/cli.md b/.bkit/cli.md
index 0a5524923..ed726232a 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -355,12 +355,13 @@ One-off repository setup an operator runs.
 
 ### `skills`
 
-Prune feature-specific skills before ship merges.
+Recommend permanent skills and prune feature-specific skills before ship merges.
 
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `prune` | workflow | — | Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7). |
+| `recommend` | workflow | **`--fid`** **`--month`** **`--artifact`** | Record promotion recommendations for unlisted skills before pruning. |
+| `prune` | workflow | `--artifact` | Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7). |
 
 ### `status`
 
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 51c534a0c..690391918 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -355,12 +355,13 @@ One-off repository setup an operator runs.
 
 ### `skills`
 
-Prune feature-specific skills before ship merges.
+Recommend permanent skills and prune feature-specific skills before ship merges.
 
 <!-- prettier-ignore -->
 | Verb | Use | Flags | What it does |
 | --- | --- | --- | --- |
-| `prune` | workflow | — | Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7). |
+| `recommend` | workflow | **`--fid`** **`--month`** **`--artifact`** | Record promotion recommendations for unlisted skills before pruning. |
+| `prune` | workflow | `--artifact` | Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7). |
 
 ### `status`
 
diff --git a/.bkit/core/.bkit/prompts.md b/.bkit/core/.bkit/prompts.md
index 8ac0256b1..1b26a6e79 100644
--- a/.bkit/core/.bkit/prompts.md
+++ b/.bkit/core/.bkit/prompts.md
@@ -204,11 +204,11 @@ Canonical per-agent metadata, and the single source of truth for each agent's mo
 | `bkit-plan-update` | `claude-opus-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | merge review + scope critiques into plan (whole-doc rewrite — needs depth) |
 | `bkit-build-plan-convert` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 50 | write an issue or a free-form plan as task blocks (single-doc writer with one check command) |
 | `bkit-build-plan-current` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | judge plan vs changes landed since its base commit |
-| `bkit-build-install-skills` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | installs matching skills under the registry's activation boundaries |
-| `bkit-build-plan-tests` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | writes one task group's planned tests before its code (test files only); uses the machine lock for shared services |
-| `bkit-build-plan-tasks` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | task executor for one task group (source modifier with test loop); uses the machine lock for shared services; re-runs tests-lock waits |
+| `bkit-build-install-skills` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | installs matching skills and maps SKILL.md paths per group under the registry's activation boundaries |
+| `bkit-build-plan-tests` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; writes one group's planned tests; uses the machine lock for shared services |
+| `bkit-build-plan-tasks` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; executes one task group with test loop and shared-service lock; re-runs tests-lock waits |
 | `bkit-build-plan-verify` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-high` | `openai/gpt-6.1-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.1-sol` | `gemini-4-argon` | `high` | 100 | verify one group, or the whole plan once, vs the plan; re-runs tests-lock waits |
-| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | fix one group's, or the holistic pass's, verification gaps (source modifier with test loop); uses the machine lock for shared services; re-runs group-gate and changed-test lock waits |
+| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs group or holistic skill files; fixes verification gaps with tests and shared-service lock; re-runs group-gate and changed-test lock waits |
 | `bkit-build-challenge-1` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | parallel slot 1 (bug-hunting lens) |
 | `bkit-build-challenge-2` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `openai/gpt-6.1-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.1-sol` | `gemini-4-argon` | `xhigh` | 200 | parallel slot 2 (security lens; depth-sensitive — both opus) |
 | `bkit-debug-failure-reproduce` | `claude-opus-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | failing tests from a bug report, no fix; opus over the sonnet test-writer tier — an off-symptom test sends the fix loop after the wrong bug |
diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index 125ada3db..7425b7c9e 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -993,16 +993,16 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
-| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
-| 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
+| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. |
+| 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8.  Briefs supply Skills to read; workers read files and log SKILL — read:. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). Holistic remediation reads `build-install-skills.md` when present. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
+| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing).  The build summary reports skills given and read by group. |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
 **Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
@@ -1246,7 +1246,7 @@ The following table describes the local discovery route and shared step mechanic
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
 | 6 — Update Docs & Summary | `@bkit-ship-update-docs`, then `bkit workflows summary --pr={PR_NUMBER}` | Recompute coverage and reuse docs work only with matching recorded feature coverage and an existing artifact; otherwise rerun the docs agent. `context ledger-scan` supplies its pending-item artifact. `roadmap feature` appends `SHIPPED` and folds the board before recording successful docs coverage. Refresh the summary on every pass; a FAIL summary stops the merge. |
-| 7 — Prune Skills | — | `bkit skills prune` in the worktree: uninstalls every non-`bkit-*` skill `.agents/skills.md` does not list (whole-name match). Warns and carries on: a missing registry skips the prune, a failed uninstall is listed in `failed`. Reconciles the union of on-disk `.agents/skills/` directories and `skills-lock.json` keys — a disk-only scan strands lock entries whose directory was removed out-of-band. |
+| 7 — Prune Skills | — | `bkit skills prune` in the worktree: uninstalls every non-`bkit-*` skill `.agents/skills.md` does not list (whole-name match). Warns and carries on: a missing registry skips the prune, a failed uninstall is listed in `failed`. Reconciles the union of on-disk `.agents/skills/` directories and `skills-lock.json` keys — a disk-only scan strands lock entries whose directory was removed out-of-band. Runs skills recommend, narrates keep recommendations, records prune --artifact outcomes, then refreshes ship-summary.md. |
 | 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
 | 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
 | 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
diff --git a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
index 51d89976b..40333a168 100644
--- a/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
+++ b/.bkit/core/engine/audits/workflows/ship-invariants.test.ts
@@ -21,6 +21,35 @@ function readShip(): string {
   return fs.readFileSync(SHIP_MD, "utf-8");
 }
 
+it("Step 7 runs skills recommend before skills prune --artifact, records ship-prune-skills.md and refreshes ship-summary.md", () => {
+  const source = readShip();
+  const step = source.split(/## .*Step 7 —/)[1]!.split(/^## /m)[0]!;
+  const recommend = step.indexOf("skills recommend");
+  const prune = step.indexOf("skills prune");
+  const finish = step.indexOf("steps finish");
+  const summary = step.indexOf("workflows summary --workflow=ship");
+  expect(recommend).toBeGreaterThanOrEqual(0);
+  expect(prune).toBeGreaterThan(recommend);
+  expect(finish).toBeGreaterThan(prune);
+  expect(summary).toBeGreaterThan(finish);
+  expect(step.slice(recommend, prune)).toContain('--fid="{FID}"');
+  expect(step.slice(recommend, prune)).toContain('--month="{YYYYMM}"');
+  expect(step.slice(prune, finish)).toContain(
+    '--artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"',
+  );
+  expect(step).toMatch(
+    /if \[ -s [^\n]*ship-prune-skills\.md|\*\*If\*\*[^\n]*(?:non-empty|nonempty)/,
+  );
+  expect(step).toContain("--step=ship-prune-skills");
+  expect(step.slice(recommend, prune)).toMatch(/warn|warning/i);
+  expect(step.slice(summary)).toMatch(/warn|warning/i);
+  expect(step).toContain(
+    "**If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.",
+  );
+  const keys = [...source.matchAll(/steps finish[^\n]*--step=(ship-[a-z-]+)/g)].map((m) => m[1]!);
+  expect([...new Set(keys)].sort()).toEqual([...CANONICAL_SHIP_STEP_KEYS].sort());
+});
+
 describe("deferred sweep — disabled-test evidence", () => {
   const sweep = fs.readFileSync(
     path.join(REPO_ROOT, ".bkit/core/prompts/bkit-ship-deferred-sweep.md"),
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index d762fd23a..fe64d0c39 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -23,6 +23,45 @@ const REPO_ROOT = path.resolve(__dirname, "../../../../..");
 const PHASES = ["design", "plan", "build", "debug", "ship"] as const;
 const ALL = ["auto", ...PHASES] as const;
 
+it("bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read:", () => {
+  const prompt = (name: string) =>
+    fs.readFileSync(path.join(REPO_ROOT, ".bkit/core/prompts", `${name}.md`), "utf-8");
+  const installer = prompt("bkit-build-install-skills");
+  expect(installer).toContain("## Skills by Group");
+  expect(installer).toMatch(/Newly Installed[\s\S]*\.agents\/skills\/\{skill\}\//);
+  for (const name of [
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ]) {
+    const text = prompt(name);
+    expect(text).toContain("Skills to read");
+    expect(text).toContain("SKILL — read:");
+    expect(text).toMatch(/not yet logged|already logged/);
+    expect(text).toMatch(/linked[\s\S]*\.md|\.md[\s\S]*linked/);
+    expect(text).toContain("**External skills:");
+    expect(text).not.toMatch(/^\s*- \*\*Skills:\*\*/m);
+  }
+  const remediation = prompt("bkit-build-plan-gaps-remediate");
+  expect(remediation).toContain("Holistic");
+  expect(remediation).toContain("Skills by Group");
+});
+
+it("bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md", () => {
+  const source = fs.readFileSync(
+    path.join(REPO_ROOT, ".bkit/core/workflows/bkit-build.md"),
+    "utf-8",
+  );
+  const gate = source.split(/### .*Gate 6 —/)[1]!.split(/^## /m)[0]!;
+  expect(gate).toMatch(/group/i);
+  expect(gate).toContain("build-install-skills.md");
+  const holistic = source.slice(
+    source.indexOf("@bkit-build-plan-gaps-remediate", source.indexOf("Step 10 —")),
+  );
+  expect(holistic).toMatch(/Read:[^\n]*build-install-skills\.md/);
+  expect(holistic).toMatch(/Read:[^\n]*if present/);
+});
+
 const workflow = (name: string) =>
   fs.readFileSync(path.join(REPO_ROOT, ".bkit", "core", "workflows", `bkit-${name}.md`), "utf-8");
 
@@ -2387,7 +2426,7 @@ describe("summary step", () => {
     const text = workflow(name);
     expect(text).not.toMatch(/@bkit-(plan|design|build|debug|ship)-summary/);
     const runs = commandLines(text, "workflows summary");
-    expect(runs, name).toHaveLength(1);
+    expect(runs, name).toHaveLength({ design: 1, plan: 1, build: 1, debug: 1, ship: 2 }[name]);
     expect(runs[0]).toContain(`--workflow=${name}`);
     const finish = commandLines(text, "steps finish").filter((l) =>
       l.includes(`--step=${name}-summary`),
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index 6ebb1ef98..324c7d33c 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -1826,6 +1826,78 @@ describe("bkit context brief", () => {
     return { dir, plan, logs };
   }
 
+  it("parses Skills by Group from build-install-skills.md into code and tests briefs and emits skills", async () => {
+    const { dir, plan, logs } = setupWithTests("skill-handoff");
+    const skill = ".agents/skills/vitest/SKILL.md";
+    fs.mkdirSync(path.join(dir, path.dirname(skill)), { recursive: true });
+    fs.writeFileSync(path.join(dir, skill), "# Vitest\n");
+    fs.writeFileSync(
+      path.join(logs, "build-install-skills.md"),
+      `## Skills by Group\n\n- Group 2: \`${skill}\`\n`,
+    );
+    for (const extra of [[], ["--tests-only"]]) {
+      const args = ["brief", `--plan=${plan}`, "--group=2", `--dir=${logs}`, ...extra];
+      const withSkills = await run(args, dir);
+      expect(withSkills.code).toBe(0);
+      expect(withSkills.json.skills).toEqual([skill]);
+      const body = read(withSkills.json.artifact);
+      expect(body).toContain("### Skills to read");
+      expect(body.slice(0, body.indexOf("## The work"))).toContain(skill);
+      fs.renameSync(path.join(logs, "build-install-skills.md"), path.join(logs, "saved-skills.md"));
+      const withoutSkills = await run(args, dir);
+      expect(withoutSkills.code).toBe(0);
+      expect(withSkills.json.workBytes).toBe(withoutSkills.json.workBytes);
+      expect(read(withoutSkills.json.artifact)).not.toContain("### Skills to read");
+      fs.renameSync(path.join(logs, "saved-skills.md"), path.join(logs, "build-install-skills.md"));
+    }
+  });
+
+  it("drops missing files, traversal paths, non-skill paths and bkit-* skills from Skills by Group", async () => {
+    const { dir, plan, logs } = setupWithTests("invalid-skills");
+    const good = ".agents/skills/vitest/SKILL.md";
+    for (const rel of [good, ".agents/skills/bkit-build/SKILL.md", "docs/SKILL.md"]) {
+      fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
+      fs.writeFileSync(path.join(dir, rel), "# Skill\n");
+    }
+    const paths = [
+      good,
+      good,
+      ".agents/skills/missing/SKILL.md",
+      ".agents/skills/../skills/vitest/SKILL.md",
+      "docs/SKILL.md",
+      ".agents/skills/bkit-build/SKILL.md",
+    ];
+    fs.writeFileSync(
+      path.join(logs, "build-install-skills.md"),
+      `## Skills by Group\n\n- Group 2: ${paths.map((p) => `\`${p}\``).join(", ")}\n`,
+    );
+    const r = await testsOnly(plan, logs, dir);
+    expect(r.code).toBe(0);
+    expect(r.json.skills).toEqual([good]);
+    const section = read(r.json.artifact).split("### Skills to read")[1]!.split("\n## ")[0]!;
+    expect(section).toContain(good);
+    for (const invalid of paths.slice(2)) expect(section).not.toContain(invalid);
+  });
+
+  it("writes None. under Skills to read when a group maps to None or is unmapped, and omits the section without build-install-skills.md", async () => {
+    for (const mapping of ["- Group 2: None.", "- Group 1: None."]) {
+      const { dir, plan, logs } = setupWithTests(`empty-skills-${mapping.includes("2")}`);
+      fs.writeFileSync(
+        path.join(logs, "build-install-skills.md"),
+        `## Skills by Group\n\n${mapping}\n`,
+      );
+      const r = await testsOnly(plan, logs, dir);
+      expect(r.code).toBe(0);
+      expect(r.json.skills).toEqual([]);
+      expect(read(r.json.artifact)).toMatch(/### Skills to read\s+None\./);
+      fs.unlinkSync(path.join(logs, "build-install-skills.md"));
+      const absent = await testsOnly(plan, logs, dir);
+      expect(absent.code).toBe(0);
+      expect(absent.json.skills).toEqual([]);
+      expect(read(absent.json.artifact)).not.toContain("### Skills to read");
+    }
+  });
+
   it("brief --next picks the first group with an open task", async () => {
     const { dir, plan, logs } = setup("next");
     const r = await run(["brief", `--plan=${plan}`, "--next", `--dir=${logs}`], dir);
@@ -1879,6 +1951,7 @@ describe("bkit context brief", () => {
       artifact: null,
       bytes: 0,
       group: null,
+      skills: [],
       tasks: [],
       tests: 0,
       workBytes: 0,
@@ -1929,6 +2002,7 @@ describe("bkit context brief", () => {
       "artifact",
       "bytes",
       "group",
+      "skills",
       "tasks",
       "tests",
       "workBytes",
@@ -2357,6 +2431,7 @@ describe("bkit context brief", () => {
       artifact: null,
       bytes: 0,
       group: 2,
+      skills: [],
       tasks: [],
       tests: 0,
       workBytes: 0,
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 2c464cdd5..59d3e1062 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -1197,7 +1197,29 @@ function nextBriefPath(dir: string, group: number, prefix = "build-brief"): stri
 export const plannedTests = (tasks: PlanTaskBlock[]) =>
   tasks.flatMap((t) => (t.testFirst?.tests ?? []).map((x) => ({ task: t.task, ...x })));
 
+/** Existing non-workflow skill files explicitly mapped to each task group. */
+export function parseGroupSkills(installLogText: string, top: string): Map<number, string[]> {
+  const groups = new Map<number, string[]>();
+  const section = installLogText.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+  for (const line of section.split("\n")) {
+    const group = /^- Group (\d+):\s*(.*)$/.exec(line);
+    if (!group) continue;
+    const skills = groups.get(Number(group[1])) ?? [];
+    for (const match of group[2]!.matchAll(/`([^`]+)`/g)) {
+      const rel = match[1]!;
+      if (!/^\.agents\/skills\/(?!bkit-)[A-Za-z0-9_-]+\/SKILL\.md$/.test(rel)) continue;
+      const file = path.join(top, rel);
+      if (fs.existsSync(file) && fs.statSync(file).isFile() && !skills.includes(rel))
+        skills.push(rel);
+    }
+    groups.set(Number(group[1]), skills);
+  }
+  return groups;
+}
+
 export interface BriefInput {
+  skills?: string[];
+  skillsRecorded?: boolean;
   plan: string;
   /** The plan's path as given, named where left-out entries can be read. */
   planFile: string;
@@ -1305,6 +1327,14 @@ export function briefText(o: BriefInput): { text: string; workBytes: number } {
   }
   out.push("");
 
+  if (o.skillsRecorded)
+    out.push(
+      "### Skills to read",
+      "",
+      ...(o.skills?.length ? o.skills.map((s) => `- \`${s}\``) : ["None."]),
+      "",
+    );
+
   const open = o.group.tasks.filter((t) => !o.isDone(t) && !isSkipped(t));
   const work = ["## The work", ""];
   for (const t of open) work.push(t.text.trim(), "");
@@ -1691,6 +1721,7 @@ export const contextCommand: CommandSpec = {
       ],
       output: {
         artifact: "the brief's path (null when --next finds no open group)",
+        skills: "existing SKILL.md paths mapped to this group by build-install-skills.md",
         bytes: "the brief's size in bytes",
         group: "the group briefed (null when --next finds no open group)",
         tasks: "the open task numbers the brief carries",
@@ -1718,6 +1749,13 @@ export const contextCommand: CommandSpec = {
           );
         }
         const dir = path.resolve(ctx.cwd, String(ctx.flags.dir));
+        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+        const installFile = path.join(dir, "build-install-skills.md");
+        const skillsRecorded = fs.existsSync(installFile);
+        const groupSkills = parseGroupSkills(
+          skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "",
+          top,
+        );
         const done = loggedDone(dir);
         const isDone = (t: PlanTaskBlock) => t.done || done.has(t.task);
         const group =
@@ -1731,6 +1769,7 @@ export const contextCommand: CommandSpec = {
             artifact: null,
             bytes: 0,
             group: null,
+            skills: [],
             tasks: [],
             tests: 0,
             workBytes: 0,
@@ -1761,6 +1800,7 @@ export const contextCommand: CommandSpec = {
             artifact: null,
             bytes: 0,
             group: group.group,
+            skills: groupSkills.get(group.group) ?? [],
             tasks: open.map((t) => t.task),
             tests,
             workBytes: 0,
@@ -1772,7 +1812,6 @@ export const contextCommand: CommandSpec = {
         const noteFile = noteFlag === undefined ? undefined : path.resolve(ctx.cwd, noteFlag);
         if (noteFile !== undefined && !fs.existsSync(noteFile))
           throw new CommandError(EXIT_ARTIFACT, `${noteFlag} does not exist`);
-        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const runStart =
           statusArg === undefined
             ? undefined
@@ -1792,6 +1831,8 @@ export const contextCommand: CommandSpec = {
           groups: blocks.groups,
           isDone,
           testsOnly,
+          skills: groupSkills.get(group.group) ?? [],
+          skillsRecorded,
           skipped,
           existing: split?.existing,
           takenOver: split?.takenOver,
@@ -1810,6 +1851,7 @@ export const contextCommand: CommandSpec = {
           artifact,
           bytes: Buffer.byteLength(text),
           group: group.group,
+          skills: groupSkills.get(group.group) ?? [],
           tasks: open.map((t) => t.task),
           tests,
           workBytes,
diff --git a/.bkit/core/engine/commands/workflow/skills.test.ts b/.bkit/core/engine/commands/workflow/skills.test.ts
index d7fcc401c..931bcb29c 100644
--- a/.bkit/core/engine/commands/workflow/skills.test.ts
+++ b/.bkit/core/engine/commands/workflow/skills.test.ts
@@ -6,7 +6,20 @@ import * as path from "node:path";
 import { afterEach, beforeEach, describe, expect, it } from "vitest";
 
 import { runCommand } from "../lib";
-import { SKILLS_CLI, installedSkills, listedIn, skillsCommand } from "./skills";
+import { SKILLS_CLI, installedSkills, listedIn, priorBuildInstalls, skillsCommand } from "./skills";
+
+it("ignores indented skill paths in historical install references", () => {
+  expect([
+    ...priorBuildInstalls(
+      [
+        "## Newly Installed",
+        "- `.agents/skills/real-skill/` — `publisher/skills@real-skill`",
+        "  - Reference: .agents/skills/not-installed-here/",
+        "\t- Reference: .agents/skills/tab-reference/SKILL.md",
+      ].join("\n"),
+    ),
+  ]).toEqual(["real-skill"]);
+});
 
 const dirs: string[] = [];
 let calls = "";
@@ -75,6 +88,146 @@ function checkout(opts: {
   return cwd;
 }
 
+async function skillReport(cwd: string, verb: string) {
+  const artifact = "docs/plans/202612/logs/1127-example/ship-prune-skills.md";
+  const out: string[] = [];
+  const err: string[] = [];
+  const code = await runCommand(
+    [
+      "skills",
+      verb,
+      `--artifact=${artifact}`,
+      ...(verb === "recommend" ? ["--fid=1127-example", "--month=202612"] : []),
+      "--json",
+    ],
+    [skillsCommand],
+    {
+      classicVerbs: new Set(),
+      cwd,
+      io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+    },
+  );
+  const file = path.join(cwd, artifact);
+  return {
+    code,
+    json: out.length ? JSON.parse(out.join("")) : undefined,
+    err: err.join(""),
+    text: fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : "",
+  };
+}
+
+function skillLog(cwd: string, fid: string, file: string, text: string) {
+  const target = path.join(cwd, "docs/plans/202612/logs", fid, file);
+  fs.mkdirSync(path.dirname(target), { recursive: true });
+  fs.writeFileSync(target, text);
+}
+
+it("recommends permanent when an earlier feature build-install-skills.md installed the skill", async () => {
+  const shapes = [
+    "- `.agents/skills/keep-me/` — `owner/repo@keep-me`",
+    "- `keep-me` — `owner/repo@Hook Development`",
+    "| `keep-me` | `owner/repo@keep-me` |",
+    "keep-me — `owner/repo@keep-me`",
+    "Installed `.agents/skills/keep-me/` for the feature.",
+  ];
+  for (const shape of shapes) {
+    const cwd = checkout({ folders: ["keep-me", "ignore-me"] });
+    skillLog(
+      cwd,
+      "1111-earlier",
+      "build-install-skills.md",
+      `## Newly Installed\n\n${shape}\n  - \`ignore-me\`\nUse owner/repo@latest.\n`,
+    );
+    const r = await skillReport(cwd, "recommend");
+    expect(r.code).toBe(0);
+    expect(r.text).toMatch(/keep-me[^\n]*recommend permanent/);
+    expect(r.text).toMatch(/ignore-me[^\n]*don't promote/);
+    expect(r.text).toMatch(/earlier|prior|previous/i);
+    expect(called()).toEqual([]);
+  }
+});
+
+it("recommends permanent when a build-plan log in this feature read the skill and don't promote otherwise", async () => {
+  const cwd = checkout({ folders: ["read-me", "unused"] });
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-tasks-1-log.md",
+    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
+  );
+  const r = await skillReport(cwd, "recommend");
+  expect(r.code).toBe(0);
+  expect(r.text).toMatch(/read-me[^\n]*recommend permanent/);
+  expect(r.text).toMatch(/unused[^\n]*don't promote/);
+  expect(r.text).toMatch(/read/i);
+  expect(called()).toEqual([]);
+});
+
+it("preserves existing pruned rows in ship-prune-skills.md when recommend and prune --artifact re-run on resume", async () => {
+  const cwd = checkout({ folders: ["read-me"] });
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-tests-1-log.md",
+    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
+  );
+  expect((await skillReport(cwd, "recommend")).code).toBe(0);
+  const first = await skillReport(cwd, "prune");
+  expect(first.code).toBe(0);
+  expect(first.text).toMatch(/read-me[^\n]*pruned/);
+  expect(first.text).toMatch(/read-me[^\n]*recommend permanent/);
+  const resumed = await skillReport(cwd, "recommend");
+  expect(resumed.code).toBe(0);
+  expect(resumed.text).toContain("read-me");
+  expect(resumed.text).toContain("recommend permanent");
+  expect(resumed.text).toContain("pruned");
+  const again = await skillReport(cwd, "prune");
+  expect(again.code).toBe(0);
+  expect(again.text).toBe(resumed.text);
+});
+
+it("handles missing .agents/skills.md and failed removals across recommend and prune --artifact without editing .agents/skills.md", async () => {
+  const missing = checkout({ folders: ["read-me"], registry: null });
+  expect((await skillReport(missing, "recommend")).code).toBe(0);
+  const skipped = await skillReport(missing, "prune");
+  expect(skipped.code).toBe(0);
+  expect(skipped.json.skipped).toBe("no-registry");
+  expect(fs.existsSync(path.join(missing, ".agents/skills.md"))).toBe(false);
+  expect(fs.existsSync(path.join(missing, ".agents/skills/read-me"))).toBe(true);
+  const cwd = checkout({ folders: ["read-me"], registry: "# Permanent\n" });
+  skillLog(
+    cwd,
+    "1127-example",
+    "build-plan-tasks-1-log.md",
+    "SKILL — read: `.agents/skills/read-me/SKILL.md`\n",
+  );
+  expect((await skillReport(cwd, "recommend")).code).toBe(0);
+  process.env.STUB_FAIL = "read-me";
+  const failed = await skillReport(cwd, "prune");
+  expect(failed.code).toBe(0);
+  expect(failed.text).toContain("recommend permanent");
+  expect(failed.text).toContain("failed (still installed)");
+  expect(fs.readFileSync(path.join(cwd, ".agents/skills.md"), "utf-8")).toBe("# Permanent\n");
+});
+
+it("rewrites the --artifact report with pruned and failed statuses while keeping prune JSON output unchanged", async () => {
+  const cwd = checkout({ folders: ["a-good", "b-fail", "bkit-build"] });
+  expect((await skillReport(cwd, "recommend")).code).toBe(0);
+  process.env.STUB_FAIL = "b-fail";
+  const r = await skillReport(cwd, "prune");
+  expect(r.code).toBe(0);
+  expect(r.json).toEqual({
+    removed: ["a-good"],
+    kept: ["bkit-build"],
+    failed: ["b-fail"],
+    skipped: null,
+  });
+  expect(r.text).toMatch(/a-good[^\n]*pruned/);
+  expect(r.text).toMatch(/b-fail[^\n]*failed \(still installed\)/);
+  expect(fs.existsSync(path.join(cwd, ".agents/skills/a-good"))).toBe(false);
+  expect(fs.existsSync(path.join(cwd, ".agents/skills/b-fail"))).toBe(true);
+});
+
 async function prune(cwd: string) {
   const out: string[] = [];
   const err: string[] = [];
diff --git a/.bkit/core/engine/commands/workflow/skills.ts b/.bkit/core/engine/commands/workflow/skills.ts
index a3dbdc235..c708b61d2 100644
--- a/.bkit/core/engine/commands/workflow/skills.ts
+++ b/.bkit/core/engine/commands/workflow/skills.ts
@@ -50,14 +50,164 @@ function parseLock(raw: string, log: (m: string) => void): object {
   return {};
 }
 
+/** Skill slugs explicitly recorded by an earlier install step. */
+export function priorBuildInstalls(text: string): Set<string> {
+  const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+  const names = new Set<string>();
+  for (const line of section.split("\n")) {
+    if (/^\s/.test(line)) continue;
+    for (const match of line.matchAll(/\.agents\/skills\/([A-Za-z0-9_-]+)\//g))
+      names.add(match[1]!);
+    const slug =
+      /^(?:- `([A-Za-z0-9_-]+)`|\| `([A-Za-z0-9_-]+)` \||([A-Za-z0-9_-]+) [—-] `[^`]+`)/.exec(line);
+    const name = slug?.[1] ?? slug?.[2] ?? slug?.[3];
+    if (name !== undefined) names.add(name);
+  }
+  return names;
+}
+
+export function readSkillsInBuild(text: string): Set<string> {
+  return new Set(
+    [...text.matchAll(/^SKILL — read: `\.agents\/skills\/([A-Za-z0-9_-]+)\/SKILL\.md`/gm)].map(
+      (m) => m[1]!,
+    ),
+  );
+}
+
+interface Recommendation {
+  skill: string;
+  status: string;
+  recommendation: string;
+  reason: string;
+}
+
+export function evaluateUnlistedSkills(
+  skills: string[],
+  prior: Set<string>,
+  read: Set<string>,
+): Recommendation[] {
+  return skills.map((skill) => ({
+    skill,
+    status: "installed",
+    recommendation: prior.has(skill) || read.has(skill) ? "recommend permanent" : "don't promote",
+    reason: prior.has(skill)
+      ? "Installed by an earlier build"
+      : read.has(skill)
+        ? "Read by this build"
+        : "No prior installation or current build read",
+  }));
+}
+
+function reportRows(file: string): Recommendation[] {
+  if (!fs.existsSync(file)) return [];
+  return fs
+    .readFileSync(file, "utf-8")
+    .split("\n")
+    .flatMap((line) => {
+      const m =
+        /^\| `?([A-Za-z0-9_-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(
+          line,
+        );
+      return m
+        ? [{ skill: m[1]!, status: m[2]!, recommendation: m[3]!.trim(), reason: m[4]!.trim() }]
+        : [];
+    });
+}
+
+function writeReport(file: string, rows: Recommendation[]) {
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(
+    file,
+    [
+      "## Pruned Skills",
+      "",
+      "| Skill | Status | Recommendation | Reason |",
+      "| --- | --- | --- | --- |",
+      ...rows.map((r) => `| ${r.skill} | ${r.status} | ${r.recommendation} | ${r.reason} |`),
+      ...(rows.length ? [] : ["", "None."]),
+      "",
+    ].join("\n"),
+  );
+}
+
+const ARTIFACT_FLAG = {
+  name: "artifact",
+  type: "string",
+  help: "recommendation and prune outcome report",
+} as const;
+
 export const skillsCommand: CommandSpec = {
   noun: "skills",
-  summary: "Prune feature-specific skills before ship merges.",
+  summary: "Recommend permanent skills and prune feature-specific skills before ship merges.",
   verbs: {
+    recommend: {
+      summary: "Record promotion recommendations for unlisted skills before pruning.",
+      use: "workflow",
+      flags: [
+        { name: "fid", type: "string", required: true, help: "feature identifier" },
+        { name: "month", type: "string", required: true, help: "plan month" },
+        { ...ARTIFACT_FLAG, required: true },
+      ],
+      output: { artifact: "recommendation report path", skills: "skills evaluated" },
+      run: (ctx) => {
+        const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+        const fid = String(ctx.flags.fid);
+        const month = String(ctx.flags.month);
+        if (!/^[A-Za-z0-9_-]+$/.test(fid) || !/^\d{6}$/.test(month)) {
+          ctx.log("Invalid feature identifier or plan month");
+          return EXIT.USAGE;
+        }
+        const prior = new Set<string>();
+        const read = new Set<string>();
+        const plans = path.join(top, "docs/plans");
+        if (fs.existsSync(plans))
+          for (const m of fs.readdirSync(plans, { withFileTypes: true })) {
+            if (!m.isDirectory()) continue;
+            const logs = path.join(plans, m.name, "logs");
+            if (!fs.existsSync(logs)) continue;
+            for (const f of fs.readdirSync(logs, { withFileTypes: true })) {
+              if (!f.isDirectory()) continue;
+              const dir = path.join(logs, f.name);
+              if (f.name !== fid) {
+                const install = path.join(dir, "build-install-skills.md");
+                if (fs.existsSync(install))
+                  for (const s of priorBuildInstalls(fs.readFileSync(install, "utf-8")))
+                    prior.add(s);
+              } else if (m.name === month) {
+                for (const file of fs.readdirSync(dir))
+                  if (/^build-plan-.*\.md$/.test(file))
+                    for (const s of readSkillsInBuild(
+                      fs.readFileSync(path.join(dir, file), "utf-8"),
+                    ))
+                      read.add(s);
+              }
+            }
+          }
+        const registryFile = path.join(top, REGISTRY);
+        const registry = fs.existsSync(registryFile) ? fs.readFileSync(registryFile, "utf-8") : "";
+        if (!fs.existsSync(registryFile))
+          ctx.log(`WARNING ${REGISTRY} missing — recommendations only; pruning will skip`);
+        const artifact = path.resolve(ctx.cwd, String(ctx.flags.artifact));
+        const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
+        for (const r of evaluateUnlistedSkills(
+          installedSkills(top, ctx.log).filter(
+            (s) => !s.startsWith("bkit-") && !listedIn(registry, s),
+          ),
+          prior,
+          read,
+        )) {
+          const old = rows.get(r.skill);
+          rows.set(r.skill, old?.status === "pruned" ? old : r);
+        }
+        writeReport(artifact, [...rows.values()]);
+        ctx.emit({ artifact: String(ctx.flags.artifact), skills: [...rows.keys()] });
+        return EXIT.OK;
+      },
+    },
     prune: {
       summary: "Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7).",
       use: "workflow",
-      flags: [],
+      flags: [ARTIFACT_FLAG],
       output: {
         removed: "skills uninstalled",
         kept: "skills left installed: listed in .agents/skills.md, or bkit's own",
@@ -104,6 +254,19 @@ export const skillsCommand: CommandSpec = {
           if (COULD_NOT_RUN_EXIT_CODES.has(status)) couldNotRun = true;
           failed.push(skill);
         }
+        if (typeof ctx.flags.artifact === "string") {
+          const artifact = path.resolve(ctx.cwd, ctx.flags.artifact);
+          const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
+          for (const skill of [...removed, ...failed]) {
+            const row =
+              rows.get(skill) ?? evaluateUnlistedSkills([skill], new Set(), new Set())[0]!;
+            rows.set(skill, {
+              ...row,
+              status: removed.includes(skill) ? "pruned" : "failed (still installed)",
+            });
+          }
+          writeReport(artifact, [...rows.values()]);
+        }
         ctx.emit({ removed, kept, failed, skipped: null });
         if (couldNotRun) {
           ctx.log(
diff --git a/.bkit/core/engine/commands/workflow/summary.test.ts b/.bkit/core/engine/commands/workflow/summary.test.ts
index feee2ea8f..428598625 100644
--- a/.bkit/core/engine/commands/workflow/summary.test.ts
+++ b/.bkit/core/engine/commands/workflow/summary.test.ts
@@ -62,6 +62,115 @@ describe("buildSummary", () => {
     ...over,
   });
 
+  it("renders build Skills section with per-group given and deduplicated read SKILL.md paths", () => {
+    const dir = "docs/plans/202612/logs/682-summary-verb";
+    const skill = ".agents/skills/vitest/SKILL.md";
+    const other = ".agents/skills/typescript-advanced-types/SKILL.md";
+    const files = {
+      [`${dir}/build-install-skills.md`]: `## Skills by Group\n\n- Group 1: \`${skill}\`\n- Group 2: \`${other}\`\n`,
+      [`${dir}/build-plan-tests-1-log.md`]: `SKILL — read: \`${skill}\`\nSKILL — read: \`${skill}\`\n`,
+      [`${dir}/build-plan-tasks-1-log.md`]: `SKILL — read: \`${skill}\`\n`,
+      [`${dir}/holistic.md`]: `SKILL — read: \`${other}\`\n`,
+    };
+    const rows = [
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-install-skills",
+        artifacts: [`${dir}/build-install-skills.md`],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tests",
+        group: 1,
+        artifacts: [`${dir}/build-plan-tests-1-log.md`],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-tasks",
+        group: 1,
+        artifacts: [`${dir}/build-plan-tasks-1-log.md`],
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-gaps-remediate-holistic",
+        artifacts: [`${dir}/holistic.md`],
+      },
+    ];
+    const md = buildSummary(input({ rows, read: reader(files) })).markdown;
+    expect(md).toContain("## Skills\n");
+    const section = md.split("## Skills\n")[1]!.split("\n## ")[0]!;
+    expect(section).toContain("1");
+    expect(section).toContain("2");
+    expect(section).toContain(skill);
+    expect(section).toContain(other);
+    expect(section).toMatch(/given/i);
+    expect(section).toMatch(/read/i);
+    expect(section.match(new RegExp(skill.replaceAll(".", "\\."), "g"))).toHaveLength(2);
+    expect(buildSummary(input({})).markdown).not.toContain("## Skills\n");
+    for (const workflow of ["design", "plan", "debug"] as const) {
+      expect(buildSummary(input({ workflow, rows, read: reader(files) })).markdown).toBe(
+        buildSummary(input({ workflow, rows, read: reader({}) })).markdown,
+      );
+    }
+  });
+
+  it("omits build Skills when ordinary build logs contain no skill evidence", () => {
+    const dir = "docs/plans/202612/logs/682-summary-verb";
+    const artifacts = ["tests", "tasks", "gaps-remediate"].map(
+      (step) => `${dir}/build-plan-${step}-1-log.md`,
+    );
+    const rows = artifacts.map((artifact) => ({
+      type: "step-done",
+      workflow: "build",
+      step: "build-plan-gaps-remediate",
+      group: 1,
+      artifacts: [artifact],
+    }));
+    const files = Object.fromEntries(
+      artifacts.map((artifact) => [artifact, "DONE — TASK 1: Complete.\n"]),
+    );
+    expect(buildSummary(input({ rows, read: reader(files) })).markdown).not.toContain(
+      "## Skills\n",
+    );
+  });
+
+  it("renders ship Pruned Skills section from ship-prune-skills.md", () => {
+    const artifact = "docs/plans/202612/logs/682-summary-verb/ship-prune-skills.md";
+    const rows = [
+      { type: "step-done", workflow: "ship", step: "ship-prune-skills", artifacts: [artifact] },
+    ];
+    const report =
+      "## Pruned Skills\n\n| Skill | Status | Recommendation | Reason |\n| --- | --- | --- | --- |\n| vitest | pruned | recommend permanent | Read by this build |\n| unused | failed (still installed) | don't promote | Never read |\n";
+    const md = buildSummary(
+      input({ workflow: "ship", rows, read: reader({ [artifact]: report }) }),
+    ).markdown;
+    expect(md).toContain("## Pruned Skills\n");
+    for (const text of [
+      "vitest",
+      "pruned",
+      "recommend permanent",
+      "Read by this build",
+      "unused",
+      "failed (still installed)",
+      "don't promote",
+      "Never read",
+    ])
+      expect(md).toContain(text);
+    expect(buildSummary(input({ workflow: "ship" })).markdown).not.toContain("## Pruned Skills\n");
+    const empty = buildSummary(
+      input({
+        workflow: "ship",
+        rows,
+        read: reader({ [artifact]: "## Pruned Skills\n\nNone.\n" }),
+      }),
+    ).markdown;
+    expect(empty).toMatch(/## Pruned Skills\s+None\./);
+  });
+
   it("writes the header every reader expects, and the next step with the ref", () => {
     const s = buildSummary(input({}));
     expect(s.markdown.split("\n").slice(0, 3)).toEqual([
diff --git a/.bkit/core/engine/commands/workflow/summary.ts b/.bkit/core/engine/commands/workflow/summary.ts
index 3fcf4d3e9..de38338e8 100644
--- a/.bkit/core/engine/commands/workflow/summary.ts
+++ b/.bkit/core/engine/commands/workflow/summary.ts
@@ -1246,6 +1246,58 @@ export function buildSummary(input: SummaryInput): Summary {
   }
   out.push("", "## Risks and Action Items", "", ...(items.length > 0 ? items : ["None"]));
 
+  if (workflow === "build") {
+    const groups = new Map<string, { given: Set<string>; read: Set<string> }>();
+    const evidence = (group: string) => {
+      const entry = groups.get(group) ?? { given: new Set<string>(), read: new Set<string>() };
+      groups.set(group, entry);
+      return entry;
+    };
+    const seen = new Set<string>();
+    for (const row of input.rows) {
+      for (const artifact of artifactsOf(row)) {
+        if (seen.has(artifact)) continue;
+        const install = artifact.endsWith("/build-install-skills.md");
+        const logGroup = /build-plan-(?:tests|tasks)-(\d+)-log\.md$/.exec(artifact)?.[1];
+        const remediation =
+          row.step === "build-plan-gaps-remediate" ||
+          row.step === "build-plan-gaps-remediate-holistic";
+        if (!install && logGroup === undefined && !remediation) continue;
+        seen.add(artifact);
+        const text = input.read(artifact);
+        if (text === null) continue;
+        if (install) {
+          const section = text.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+          for (const line of section.split("\n")) {
+            const mapping = /^- Group (\d+):\s*(.*)$/.exec(line);
+            if (!mapping) continue;
+            const entry = evidence(mapping[1]!);
+            for (const skill of mapping[2]!.matchAll(/`(\.agents\/skills\/[^`/]+\/SKILL\.md)`/g))
+              entry.given.add(skill[1]!);
+          }
+        } else {
+          for (const skill of text.matchAll(
+            /^SKILL — read: `(\.agents\/skills\/[^`/]+\/SKILL\.md)`/gm,
+          ))
+            evidence(logGroup ?? String(taskGroupOf(row) ?? "Holistic")).read.add(skill[1]!);
+        }
+      }
+    }
+    if (groups.size > 0) {
+      out.push("", "## Skills", "", "| Group | Given | Read |", "| --- | --- | --- |");
+      const list = (paths: Set<string>) => [...paths].map((p) => `\`${p}\``).join(", ") || "None.";
+      for (const [group, entry] of groups)
+        out.push(`| ${group} | ${list(entry.given)} | ${list(entry.read)} |`);
+    }
+  }
+
+  if (workflow === "ship") {
+    const artifact = input.rows
+      .flatMap(artifactsOf)
+      .find((a) => a.endsWith("/ship-prune-skills.md"));
+    const report = artifact === undefined ? null : input.read(artifact);
+    if (report !== null) out.push("", report.trim());
+  }
   out.push("", "## Recommended Next Step", "", "```text", nextStep, "```");
   if (step.or !== undefined && !notReproduced)
     out.push("", `Or, to address the reasons first: \`${withRef(step.or)}\``);
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 89198f2d5..1d927d47c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -595,7 +595,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] New skills installed
+- [ ] Installed skills; group mapping: `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
@@ -968,7 +968,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
index f1be1d470..68be60e92 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-ship.none.txt
@@ -548,14 +548,25 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Step 7 — Prune Skills
 
-1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+1. Recommend:
    ```bash
-   "{BKIT}" skills prune
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   ```
+   Narrate recommendations and reasons.
+2. Prune:
+   ```bash
+   "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
-2. Finish (bookkeeping to `$BOOK_ROOT`):
+3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
+   else
+   set --
+   fi
+   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
+   "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
 
 ### 🔒 Gate 7 — Prune Skills
diff --git a/.bkit/core/engine/render/hosts.test.ts b/.bkit/core/engine/render/hosts.test.ts
index 9dca5f3ed..4324362e2 100644
--- a/.bkit/core/engine/render/hosts.test.ts
+++ b/.bkit/core/engine/render/hosts.test.ts
@@ -6,6 +6,7 @@
 import { describe, expect, it, vi } from "vitest";
 import {
   applyAntigravityPrompt,
+  applyEffortRemap,
   applyCodexAgent,
   clampOpencodeVariant,
   escapeTomlMultiline,
@@ -31,6 +32,34 @@ import { stampManagedVersion } from "../install/version-file";
 import { getBkitDocsRoot } from "../shared/package-roots";
 
 const effortMap = parseEffortMap(path.join(getBkitDocsRoot(), "prompts.md"));
+
+it("renders build skill-mapping and SKILL — read instructions across all five hosts", () => {
+  const names = [
+    "bkit-build-install-skills",
+    "bkit-build-plan-tests",
+    "bkit-build-plan-tasks",
+    "bkit-build-plan-gaps-remediate",
+  ];
+  const models = new Map(names.map((name) => [name, "gpt-6-astra"]));
+  for (const name of names) {
+    const source = fs.readFileSync(path.resolve(__dirname, "../../prompts", `${name}.md`), "utf-8");
+    const rendered = [
+      applyEffortRemap(substituteWorkflow(source, "github").output, effortMap, "claude"),
+      applyT3(source, models, effortMap),
+      applyCodexAgent(source, models, effortMap),
+      applyOpencodeAgent(source, models, effortMap),
+      applyAntigravityPrompt(source, models, effortMap),
+    ];
+    const required = new Map([
+      ["bkit-build-install-skills", ["## Skills by Group"]],
+      ...names
+        .slice(1)
+        .map((key): [string, string[]] => [key, ["Skills to read", "SKILL — read:"]]),
+    ]);
+    for (const text of rendered)
+      for (const instruction of required.get(name)!) expect(text).toContain(instruction);
+  }
+});
 const lookup = new Map([["a", "gpt-6-astra"]]);
 const md = (fm: string, body = "Body.") => `---\n${fm}\n---\n${body}\n`;
 
diff --git a/.bkit/core/prompts/bkit-build-install-skills.md b/.bkit/core/prompts/bkit-build-install-skills.md
index f4dcae5cf..baf7ac066 100644
--- a/.bkit/core/prompts/bkit-build-install-skills.md
+++ b/.bkit/core/prompts/bkit-build-install-skills.md
@@ -43,21 +43,19 @@ maxTurns: 100
 
 1. Read every supplied input once at the start, and work from what it says, not from session memory.
 2. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-3. Identify the technologies that the feature requires.
-4. List the folder names under `.agents/skills/`, without reading the folders' contents. Each folder name identifies one installed skill.
-5. Identify each skill gap: a required technology that no folder name matches.
-6. For each gap, run `npx skills find {technology}`:
-   - Consider only the candidates that match the gap's technology.
-   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars.
-   - Never accept an unverified personal repo.
-   - **If** more than one candidate is accepted → keep only the best match. Each gap gets one skill.
-   - Hold the accepted skill's exact `{owner/repo}@{skill}`.
-7. For each accepted skill, run `npx skills add {owner/repo}@{skill} -y`:
-   - Name one skill, never a bare repo. A bare repo installs the publisher's whole catalogue.
-   - Check that the skill's folder now appears under `.agents/skills/`.
-   - Install at most 10 new skills in one run.
-8. **If** a gap has no accepted skill → record it under `Not Found`, and go on without blocking.
-9. Write the **Create** output in the Output format.
+3. Identify the feature's technologies.
+4. List `.agents/skills/` folder names without reading their contents.
+5. Identify technologies without matching folders.
+6. For gaps, run `npx skills find {technology}`:
+   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Record each gap's best match as `{owner/repo}@{skill}`.
+7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
+   - Name one skill, never a bare repo, which installs the whole catalogue.
+   - Check its folder exists under `.agents/skills/`.
+   - Install at most 10 skills.
+8. Record unmatched gaps under `Not Found` without blocking.
+9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+10. Write **Create** in the Output format.
 
 **Output format:**
 
@@ -66,19 +64,23 @@ maxTurns: 100
 
 ## Technologies Identified
 
-[The name of each technology derived from the input.]
+[Required technologies.]
 
 ## Already Installed
 
-[Each skill folder already present in `.agents/skills/`. **If** none → `None`.]
+[Existing folders, or `None`.]
 
 ## Newly Installed
 
-[For each skill added: its folder, its `<owner/repo>@<skill>` and a link to its source. **If** none → `None`.]
+[Each new addition: ``- `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` and a source link, or `None`.]
+
+## Skills by Group
+
+[Every group: ``- Group 1: `.agents/skills/vitest/SKILL.md` `` or `- Group 2: None.`]
 
 ## Not Found
 
-[Each technology with no matching skill, or whose candidates all failed the quality bar, naming each skipped candidate and why it was skipped. **If** every technology matched → `None`.]
+[Unmatched technologies, skipped candidates and reasons, or `None`.]
 ```
 
 > ⛔ **STOP** once the accepted skills are installed and the output is written. Do not code or expand scope.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 58611e1c3..5e8d7ba61 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -84,8 +84,11 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
-   - **Else** → read the group's briefs (their task blocks), the plan gaps, the group gate log when one is supplied, and every log. Each failure in the group gate log is one gap.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index c31d0f4f4..187deff37 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -91,10 +91,11 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Its task blocks are the work, in order.
-   - Its earlier tasks are context only.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
-   - The log's `DONE` lines hand the work over to verify.
+   - `DONE` log lines hand work to verify.
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index 14783e637..cc4a3d92d 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -72,6 +72,8 @@ maxTurns: 100
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index cf390c5aa..357e4aed3 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -688,7 +688,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] New skills installed
+- [ ] Installed skills; group mapping: `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
@@ -1061,7 +1061,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.bkit/core/workflows/bkit-ship.md b/.bkit/core/workflows/bkit-ship.md
index 8209a7949..094137929 100644
--- a/.bkit/core/workflows/bkit-ship.md
+++ b/.bkit/core/workflows/bkit-ship.md
@@ -629,14 +629,25 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Step 7 — Prune Skills
 
-1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+1. Recommend:
    ```bash
-   "{BKIT}" skills prune
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   ```
+   Narrate recommendations and reasons.
+2. Prune:
+   ```bash
+   "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
-2. Finish (bookkeeping to `$BOOK_ROOT`):
+3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
+   else
+   set --
+   fi
+   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
+   "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
 
 ### 🔒 Gate 7 — Prune Skills
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 06335260f..f1a7bb829 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -311,3 +311,7 @@
 {"schema":3,"ts":1797854779303,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":20,"lastConfirmed":1797854779303}
 {"schema":3,"ts":1797854822715,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":30,"lastConfirmed":1797854822715}
 {"schema":3,"ts":1797907792993,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":21,"lastConfirmed":1797907792993}
+{"schema":3,"ts":1797908165009,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":22,"lastConfirmed":1797908165009}
+{"schema":3,"ts":1797910675671,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":26,"lastConfirmed":1797910675671}
+{"schema":3,"ts":1797922715138,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":27,"lastConfirmed":1797922715138}
+{"schema":3,"ts":1797923439955,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":23,"lastConfirmed":1797923439955}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index b235a5fd2..f10c10cc9 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1480,7 +1480,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-annotations`, `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:679`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:690`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1723,7 +1723,7 @@ Clause section lines:
 - audit:
   - specialised: `bkit-audit-ci-performance`
 - drift:
-  - `bkit-ship:679`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
+  - `bkit-ship:690`: "probes for a run at it first, dispatches only when none" Dispatches CI by hand (gh workflow run via --dispatch-if-absent per `.bkit/workflows.md` § CI-Dispatch Gate (shared, single source)) when no run is found; `ci` says a push triggers CI, so do not trigger it manually
     - kept: Re-validate probes for an existing run first and dispatches only when the head has none, which happens when the head commit carries `[skip ci]` or GitHub started no run
 
 ```text
@@ -1742,7 +1742,7 @@ Clause section lines:
 - prompt:
   - verbatim: `bkit-build-plan-tasks`, `bkit-build-plan-tests`, `bkit-build-plan-gaps-remediate`, `bkit-build-plan-verify`, `bkit-debug-failure-remediate`, `bkit-debug-failure-reproduce`, `bkit-debug-failure-soak`
 - drift:
-  - `bkit-build-plan-gaps-remediate:111`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
+  - `bkit-build-plan-gaps-remediate:114`: "Run `bkit tests changed --fallback=bkit:gate:static-unit`. Every local test must pass." Runs only `pnpm bkit:gate:changed` on the changed files, or `pnpm bkit:gate:static-unit` when that is undeclared, not the integration tier the pre-push hook adds when `bkit:gate:static-unit-integration` is declared
     - kept: subagents never push; they run their own lighter gate (`local-tests`: a `/bkit-*` step's named command is the only wider run) and the pre-push hook runs the push gate
 
 ```text
@@ -2284,6 +2284,34 @@ Clause section lines:
 
 ## Clauses
 
+### build-skill-reads
+
+- prompt: where-used
+- workflow: forbidden
+- carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
+
+```text
+Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+```
+
+### build-skill-read-log
+
+- prompt: where-used
+- workflow: forbidden
+- carriers: prompt `bkit-build-plan-gaps-remediate`, `bkit-build-plan-tasks`, `bkit-build-plan-tests`
+
+```text
+Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
+```
+
+```text
+Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+```
+
+```text
+Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+```
+
 One `### {name}` per clause, in the lines of § Format, Clause section lines. Header clauses come in block order: Protocol, Contract, Rules.
 
 ### execution-protocol
@@ -11153,7 +11181,7 @@ Every verdict → Step 6.
 Base commit resolved, or the missing anchor named as the skip
 Plan not revised
 Plan-currency advisory emitted where needed
-New skills installed
+Installed skills; group mapping: `build-install-skills.md`
 Run Steps 7-9 for each open group: brief, red tests, code, verification, then fixes. Budgets use `--group`, files `{step}-{GROUP}-{ATTEMPT}.md`. No open group → Step 10.
 Hold `artifact` as `BRIEF`, `group` as `GROUP` and `tasks` as `GROUP_TASKS`. **If** `GROUP` = null → Step 10.
 Record the group's start commit, once per group:
@@ -11721,7 +11749,8 @@ Check for the plan:
 Write the FID's whole deferral lines, with `reason`, `references` and `description`, to the `Pending Items` artifact:
 Wait for the subagent to complete. Then append the `SHIPPED` row to the worktree ledger, re-render the mechanical `roadmap-status` board from it, and finish the step (bookkeeping to `$BOOK_ROOT`). The block exits 1 when the row did not land:
 Ledger row appended and roadmap board re-rendered
-Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+Recommend:
+Prune:
 **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
 Feature-specific skills pruned, warnings narrated
 Logs retained
@@ -11993,21 +12022,19 @@ OWASP: the rest of the Top 10.
 ```text
 **Role:** Senior technical lead matching feature requirements to relevant installable skills.
 [skills] **Install only:** NEVER execute scripts bundled with an installed skill.
-Identify the technologies that the feature requires.
-List the folder names under `.agents/skills/`, without reading the folders' contents. Each folder name identifies one installed skill.
-Identify each skill gap: a required technology that no folder name matches.
-For each gap, run `npx skills find {technology}`:
-Consider only the candidates that match the gap's technology.
-Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars.
-Never accept an unverified personal repo.
-**If** more than one candidate is accepted → keep only the best match. Each gap gets one skill.
-Hold the accepted skill's exact `{owner/repo}@{skill}`.
-For each accepted skill, run `npx skills add {owner/repo}@{skill} -y`:
-Name one skill, never a bare repo. A bare repo installs the publisher's whole catalogue.
-Check that the skill's folder now appears under `.agents/skills/`.
-Install at most 10 new skills in one run.
-**If** a gap has no accepted skill → record it under `Not Found`, and go on without blocking.
-Write the **Create** output in the Output format.
+Identify the feature's technologies.
+List `.agents/skills/` folder names without reading their contents.
+Identify technologies without matching folders.
+For gaps, run `npx skills find {technology}`:
+Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+Record each gap's best match as `{owner/repo}@{skill}`.
+Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
+Name one skill, never a bare repo, which installs the whole catalogue.
+Check its folder exists under `.agents/skills/`.
+Install at most 10 skills.
+Record unmatched gaps under `Not Found` without blocking.
+Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+Write **Create** in the Output format.
 ```
 
 #### bkit-build-plan-convert
@@ -12072,9 +12099,8 @@ Set `Affected` in **Create** with `Edit` to the number of `Reword` plus `Broken`
 **Role:** Senior engineer implementing plan tasks step-by-step against checklists and gates.
 **Plan gates:** Your brief carries the plan's tasks, not its Pre-Flight or gate boxes, and you tick no box in the plan. Satisfy each task's `DONE WHEN`, because verify judges each task by it.
 Prepare **Create**:
-Its task blocks are the work, in order.
-Its earlier tasks are context only.
-The log's `DONE` lines hand the work over to verify.
+Work through its task blocks in order; earlier tasks supply context.
+`DONE` log lines hand work to verify.
 **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 Satisfy each task's `DONE WHEN` before you start the next task.
 **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
@@ -12108,8 +12134,9 @@ Honour the brief's `Reuse Inventory rows` and `Architecture entries`:
 With no source change, return to the workflow for repeat gates.
 **Role:** Senior engineer closing specific verification gaps with surgical, scope-disciplined fixes.
 Read the inputs, and find where to resume:
-**If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
-**Else** → read the group's briefs (their task blocks), the plan gaps, the group gate log when one is supplied, and every log. Each failure in the group gate log is one gap.
+In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+**If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+**Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
 Resume at the first gap that is not `DONE`.
 **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
 Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
diff --git a/.bkit/prompts.md b/.bkit/prompts.md
index fe4abd02e..316d2c9b3 100644
--- a/.bkit/prompts.md
+++ b/.bkit/prompts.md
@@ -204,11 +204,11 @@ Canonical per-agent metadata, and the single source of truth for each agent's mo
 | `bkit-plan-update` | `claude-opus-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | merge review + scope critiques into plan (whole-doc rewrite — needs depth) |
 | `bkit-build-plan-convert` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 50 | write an issue or a free-form plan as task blocks (single-doc writer with one check command) |
 | `bkit-build-plan-current` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | judge plan vs changes landed since its base commit |
-| `bkit-build-install-skills` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | installs matching skills under the registry's activation boundaries |
-| `bkit-build-plan-tests` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | writes one task group's planned tests before its code (test files only); uses the machine lock for shared services |
-| `bkit-build-plan-tasks` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | task executor for one task group (source modifier with test loop); uses the machine lock for shared services; re-runs tests-lock waits |
+| `bkit-build-install-skills` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | installs matching skills and maps SKILL.md paths per group under the registry's activation boundaries |
+| `bkit-build-plan-tests` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; writes one group's planned tests; uses the machine lock for shared services |
+| `bkit-build-plan-tasks` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs briefed skill files; executes one task group with test loop and shared-service lock; re-runs tests-lock waits |
 | `bkit-build-plan-verify` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-high` | `openai/gpt-6.1-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.1-sol` | `gemini-4-argon` | `high` | 100 | verify one group, or the whole plan once, vs the plan; re-runs tests-lock waits |
-| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | fix one group's, or the holistic pass's, verification gaps (source modifier with test loop); uses the machine lock for shared services; re-runs group-gate and changed-test lock waits |
+| `bkit-build-plan-gaps-remediate` | `claude-sonnet-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `composer-2.5` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `medium` | 100 | reads and logs group or holistic skill files; fixes verification gaps with tests and shared-service lock; re-runs group-gate and changed-test lock waits |
 | `bkit-build-challenge-1` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `xhigh` | 200 | parallel slot 1 (bug-hunting lens) |
 | `bkit-build-challenge-2` | `claude-opus-5-5` | `gpt-6-astra` | `gemini-4-neon` | `grok-4.7-xhigh` | `openai/gpt-6.1-sol` | `deepseek-v4.1-flash:1214` | `gpt-6.1-sol` | `gemini-4-argon` | `xhigh` | 200 | parallel slot 2 (security lens; depth-sensitive — both opus) |
 | `bkit-debug-failure-reproduce` | `claude-opus-5-5` | `gpt-6.1-sol` | `gemini-4-neon` | `grok-4.7-high` | `deepseek/deepseek-v4.1-flash-1214` | `deepseek-v4.1-flash:1214` | `deepseek-v4.1-flash` | `deepseek-v4.1-flash` | `high` | 200 | failing tests from a bug report, no fix; opus over the sonnet test-writer tier — an off-symptom test sends the fix loop after the wrong bug |
diff --git a/.bkit/version b/.bkit/version
index 846f26ff0..b7fbfb5d2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,15 +12,15 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "809134d6e1f81267311ee98f70ce0806694754ff29bebd201c231503abdd5926",
-    ".claude/commands/bkit-build.md": "788f166f2355b42c2c9f699cb1a57cfc8a44e789532fa9c1056627f2ca8febfa",
+    ".claude/commands/bkit-build.md": "53fda8fab3df0879bf249100908080bc40e46f6cb80547f05d3af39be8ee77a3",
     ".claude/commands/bkit-debug.md": "b1accbf98c781e972bc589e7a471424ffa593c628bdbe2cbeeaf1f1abbbc9c88",
     ".claude/commands/bkit-design.md": "b0498f56a0e46f4d6c8a6c4e777021d3b4b18c2b9334e5038eeab803552f2437",
     ".claude/commands/bkit-plan.md": "7bb809a81a293674df80d7286f75bd2c04cd9e372d4127979ae994cf7d994fc8",
-    ".claude/commands/bkit-ship.md": "7b5a3232530e0b44b7e9f8687563afe65e8b961d119b17d74e82f43b2a0aa75a",
+    ".claude/commands/bkit-ship.md": "42af5dced38fe18465aeb3f4a7990a21dad926fcc94f1eedd2945ebbbcb6589c",
     ".claude/agents/bkit-build-challenge-1.md": "ca4409d6efd7822b35f1e71bdb80265b5e67962a8ae346cdfb8f8f0c6768d6fd",
     ".claude/agents/bkit-build-challenge-2.md": "a8d222569261804b4bb4046f1d39100057bfdb07bf63f9f7648fd81de7079429",
-    ".claude/agents/bkit-build-install-skills.md": "1b4bc90708421508e3cc36958534bf6b26cd59a7d6cae55625fbd4ad063e0d39",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "1dbe74ef1b53c6fd0a22c0c41c84d46628701991b22a819c39c32d93383f1b82",
+    ".claude/agents/bkit-build-install-skills.md": "9e1021374bfb5f17a06e2f15a0df4a23daf7ac14c7e11f553510030ea85274fd",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "462d4253f1cf7a1873542397f2bd8a047f139fa61de9e9b6153502a579f2360b",
     ".claude/agents/bkit-build-plan-verify.md": "dbf30fe93ab207caa131f3dcce6cdf3c13785dcd54db13eceb1b561e698218ab",
     ".claude/agents/bkit-debug-abort-handover.md": "acd6dfbeb0b15f4bf5ebf8d78a0436d49776e2436df332d95dfe774815c69ca2",
     ".claude/agents/bkit-debug-failure-diagnose.md": "8c94b8cbf82187a76e130af6774437e4406a479a266f818205282eef0572af71",
@@ -44,15 +44,15 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "a53c397f883656f7aa16cff3a1d3b7adf0dc6371c6bbf488616563a355d310fe",
     ".claude/agents/bkit-utility-update-documentation.md": "1afa9cb394d640819d19bdc2245ff527c526fdbfe1cdfb038865fc497a27afd3",
     ".cursor/commands/bkit-auto.md": "eab39283d40f27dc9dfd69a24fccd0f8b46075d57567729902b32dabdfebc979",
-    ".cursor/commands/bkit-build.md": "22c55f3365599b04a949a2483df247a5147ad8c800ca00566349b9bbe5bcc321",
+    ".cursor/commands/bkit-build.md": "e509e7eace9d37b646f920c732b2ad091820d33929d8494f223168159c39c345",
     ".cursor/commands/bkit-debug.md": "0ebda4397ba0edd8dc2c057eaaaee3a34f6b1e31cf17294789d95cf4d04d6281",
     ".cursor/commands/bkit-design.md": "4950ecb2880ddc816bedc1bed7903869fb3aa7048acb491ad5b08a5301a4d3c3",
     ".cursor/commands/bkit-plan.md": "7b732ef5e4f4d4f01ae0ed0584aa4d9293372b36ccb3eaf0ba174e7c2076b46b",
-    ".cursor/commands/bkit-ship.md": "63bcb57263d9af61f2b78dbfcd8a311accee5d47a8a106eb888488b15110cff2",
+    ".cursor/commands/bkit-ship.md": "fd1b25e622e38ab720646286a2442a129f92eed6a509810fee28a70f51a22a3f",
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
-    ".cursor/agents/bkit-build-install-skills.md": "ddcda6288687b0559cddebd0a01753feb411778b4e3262194dbb627f5123c9b8",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "7354d42340884c65ee7b1d6af1cf91fb6798cfeb70d8ecac1bf98db5135876e1",
+    ".cursor/agents/bkit-build-install-skills.md": "7f97f02c1c64900ed7f6e70b11adef38e3a3ee2f728c6cc76e50745a1bee6473",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "8a128cf48069df166bb8af1d040ee7f085d4ec615c2f4c0761a4657b6bbd604b",
     ".cursor/agents/bkit-build-plan-verify.md": "e5728cab42d37bed72de04f30ecaa994a4b65603c7c8e89ecd4608ec339ccea8",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -77,8 +77,8 @@
     ".cursor/agents/bkit-utility-update-documentation.md": "331877b1350d46ae28b23b29f7fa2df9bc110d176e56271d55287bbd606c510b",
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "4d32740da52eb2de3bf88ea34a1d2d11b75e87ffbdd8133939c849b59a9de7c7",
-    ".opencode/agents/bkit-build-install-skills.md": "da54dec59b160d2cb325ea8a83fb5d12a86c3e8e83a4b4991af761ed9f703de0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "bd22683e939b85c5ec60d09f1fe538a63cc3cc06d0415a7150fabb0414201483",
+    ".opencode/agents/bkit-build-install-skills.md": "e5f02f7aa675c93a84fe500132c4489708bc573c48ad1eebb46ef9beabf4ab44",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "b34ec9e08747a6db91c70f1b30bf6c55338d301a30a18ab4dc16e7009e7e88fe",
     ".opencode/agents/bkit-build-plan-verify.md": "fc889d21fa6860b28571a770119d2b124439ccb4f4b849d2f14b36810b9702e8",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94bb6d9faf0b3fbadb6e161e1775c65983d67e811cfd3dba0804eba0e915783d",
@@ -102,11 +102,11 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "94be3ed66192282bde332d7010f7606bbb6588cc653e49fe164442321945fd4e",
-    ".opencode/commands/bkit-build.md": "2b2f589e154080799785f0303cf596609c9d5b9829c0af69450815cc77d4cec6",
+    ".opencode/commands/bkit-build.md": "67804389bdc5c15b3ca662ec75f80ac5f7a359be7558614fecaf71780d06c151",
     ".opencode/commands/bkit-debug.md": "2069603489d49fd82bb64f5ab835a2740552ed63869d07f3fb8ffcb998aaa886",
     ".opencode/commands/bkit-design.md": "17baa6bd7c6e628a750a6ab0447e3859ed2b6eb4e2796139b27a8ed0ee9b3371",
     ".opencode/commands/bkit-plan.md": "98456920e3a3e1fd70f16c99de230f224db4c7181e90a657e82f32fe0d7f7da3",
-    ".opencode/commands/bkit-ship.md": "b1790e441c7e3e25b8dd9cef8b1a3eddc204392f1cd21c1ae81200fc2d95f9a9",
+    ".opencode/commands/bkit-ship.md": "394fde77caea1c05cdb285adf077ca222634dd898262a96eec50db9fec2650e5",
     ".claude/agents/bkit-design-spike.md": "149078f424311299903a93a1125b5075b58becac89725c8007ccaaf51cc9f40b",
     ".cursor/agents/bkit-design-spike.md": "270bc3bb9fa686a470816bfd374052ec3d94efdfb30a9bbafc009e77bc61e146",
     ".opencode/agents/bkit-design-spike.md": "f4a4c81b45d8944e640bec5ac5731720d658c737ab82e37cd9631a7070b44573",
@@ -116,9 +116,9 @@
     "package.json": "a0cebac668584ed5f2f314a6de9c1304a20e0b4a505bd9119ab2489272a1dd2c",
     ".codex/agents/bkit-build-challenge-1.toml": "1ee510e7d16612be2827102f60b786475524cf1faa59625562d904987e2ac605",
     ".codex/agents/bkit-build-challenge-2.toml": "2544a6c91cb45f88b9f5faae186a73be9adcde51c6db2c05070b189219469609",
-    ".codex/agents/bkit-build-install-skills.toml": "4176cd2aae9844d1f43075cc8d5bd3a43f92504409234c393233d2a36ff6a57d",
+    ".codex/agents/bkit-build-install-skills.toml": "494eadfeb645abec1c47fcd4a179c892acb2da09398e10e42cb63f33ae6baef1",
     ".codex/agents/bkit-build-plan-current.toml": "dafe59f2291c53b07633b7155c9209b7d4d6f5b290398dee3db1c09537df7eb2",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "965c5eb806a4b1e0a58c3a800f9905e8f1e43da154fba2dcb72acca75f4a7c6e",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "9ad60497c74e47dbae1d8d60ff1f829606abe725a165c62a50f0e6d5e9c47dcb",
     ".codex/agents/bkit-build-plan-verify.toml": "d05afc996c26c59c76f6a042f404e51254bef61b651eb4d9ed4113fb2f04295e",
     ".codex/agents/bkit-debug-abort-handover.toml": "e5a376dec4472fc8b856e7e45c3fb0061e5f0afa3ffb12d5c6bfe27889555241",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "6cab12d0a324488e02253ccedcb16b62c6aad0b7fcefba4ccdb545c107fb66ab",
@@ -209,9 +209,9 @@
     ".bkit/install.md": "a1869ab07bd9cd97c75174767fdcaa73304a2d859ab7865d65408ac925d1ddb2",
     ".bkit/jsonl.md": "08b002e29ee74d94dc07b8c295196c08ea14a43b4eae1bbed6d3bba49292b1fa",
     ".bkit/providers.md": "0d653871c552e1d2e6bac580e3a89cf98eccd290544e87e44d7a35fb4d07fc17",
-    ".bkit/prompts.md": "577228e8114ffa5876ec58281e57d19cc88a1e49a17f70e3f37e853ac0648cb0",
+    ".bkit/prompts.md": "6a76046716aa0bfe106880bed0128f596e948e2813c5223890900280e78b005a",
     ".bkit/trackers.md": "dd9c40bb95431a45bd7a2fe13fdfe693f4c0b05e4cdc421bcf6bdacb0efd0112",
-    ".bkit/workflows.md": "887852e35b351a7fb20750fd4724d19844a547b7b0dd6d4ce36347be7fd545f2",
+    ".bkit/workflows.md": "a585c784999585c219154363b7f99ba23e13787f267afcca92bee53a728c3d82",
     ".bkit/README.md": "71e10895871c0d5f499660f9ba4e877f9b8530c5068485ee02c8563113079119",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "1b06a7428f513d22bbfff68bb85b53b87fe3f96f9e7b52a6b38938b53255a4fd",
@@ -251,15 +251,15 @@
     ".codex/hooks/bkit-rules.cjs": "b88e35c72ae6aa3a44ac1f02b8212319cbb69b6a44117107241c989c1073689c",
     ".opencode/plugin/bkit-rules.js": "7b86e2f97ae16d1e6354ae94b16bad10e65b7758148d23331c20bf053e86949c",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "554b77113ef07e8568560bb74e5f100e563f1e44edd56fa730039888eb9b1977",
-    ".claude/agents/bkit-build-plan-tests.md": "3c9db7b1448c68d492c39e119fe1b3688c41c8152cedb6b96972b03aeb90f25f",
-    ".cursor/agents/bkit-build-plan-tests.md": "b20e31cbe0f32568a495127b862df7aac7ea96bb2e0d21566f01f2e2e6ee57bf",
-    ".opencode/agents/bkit-build-plan-tests.md": "b354974047ea6edb0853ad3e44ba17a8293791eef8474a85340674fe14aa7b56",
-    ".codex/agents/bkit-build-plan-tests.toml": "03bdcbdf0fab6248735600a94ce1826797ed7990e9edde2db631dc03b5c42b8c",
-    ".claude/agents/bkit-build-plan-tasks.md": "715f13d3250d0c07495d10a67e23170e92eaeed3a9682e1e7c3b2f32e913e84d",
-    ".cursor/agents/bkit-build-plan-tasks.md": "91458a327dcfee4bc6ef5c1b5aedec7af0471c8708bc3ec0c35497c59eba9e30",
-    ".opencode/agents/bkit-build-plan-tasks.md": "66f3a05c91f2798e2885105a8238c5aa33a28e6114fa4d41c0c959d0d1110ae1",
-    ".codex/agents/bkit-build-plan-tasks.toml": "ff9df54095b115360f6c8c14da5a1f033955d9cabbae063ee80ec5f298c9520d",
+    ".bkit/cli.md": "a7350119e9836435601a94464980fc6d3c28b7930103c743d7c0ea411b07afcf",
+    ".claude/agents/bkit-build-plan-tests.md": "f152a294e026595deb76a7b647888dfd237e4e4b4b6d2d1849afb3f6cbfe1304",
+    ".cursor/agents/bkit-build-plan-tests.md": "a07592d69c99f0eaa2b8b4fc9d3fe416fa844273a74d2ceeea8301f63c8d92cf",
+    ".opencode/agents/bkit-build-plan-tests.md": "b8abcd64723a7542aad6f7f1697ecbe8b25e925011d0e371996e97f647a231d9",
+    ".codex/agents/bkit-build-plan-tests.toml": "83ca306b265ec3e4edd2bc6a2a3bf936b8591d711e796473822f0a0b3837d262",
+    ".claude/agents/bkit-build-plan-tasks.md": "539fdfccb14432e8ee1577334747eeea0454e7cf2a1eb2fcbd03ab8b343beffc",
+    ".cursor/agents/bkit-build-plan-tasks.md": "0240b9a485448c06b295a133bac0916edc06cf21e0daac3e96a19b575f6c5be3",
+    ".opencode/agents/bkit-build-plan-tasks.md": "9aa470f387012f6b79b584a3bfbb30a37a1fb96036a85e23979efff1a8330163",
+    ".codex/agents/bkit-build-plan-tasks.toml": "1ee2f9ba90076619016e1690b150f7a25ea47f34e7aedf1e2667e14412af982b",
     ".opencode/plugin/bkit-guardrails.js": "0458239671957596a0c321dede750b70a16dbe2c221780003715083f5ad70a63",
     ".codex/rules/bkit.rules": "b571626bab5ea63a25f86295fac70c8ec7a872ae13a25a9b6e1fc2a3c4e44526"
   },
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index e14d10744..d6d9f6a2b 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -993,16 +993,16 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
-| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. |
-| 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8. |
+| 6 — Install Skills | `@bkit-build-install-skills` (skip if input contains `[skills=false]`) | If new skills installed → commit `chore({FID}): install-skills`. Maps new and permanent SKILL.md paths per group. |
+| 7 — Plan Execute | `@bkit-build-plan-tests`, then `@bkit-build-plan-tasks` | `bkit context brief --next` writes `build-brief-{GROUP}-{n}.md` — the group's open task blocks, the earlier tasks they depend on as context, and the plan's `Reuse Inventory` rows and `Architecture & Component Changes` entries naming the open tasks' `CREATE` / `UPDATE` / `DELETE` files (rows and entries past the 8 KB work cap are left out and counted; execute then reads the plan section) — and prints `group` (null → Step 10), `workBytes` and `workCap`. When the session prompt carries run instructions beyond naming the issue, the orchestrator writes them once to `{SESSION_DIR}/brief-note.md` and passes `--note-file`, so each brief ends with a `Deviations` section the agents apply to the tasks it names. A `build-group-start` row records the commit the group starts from, once per group. The orchestrator passes paths only; each agent reads its brief, not the plan and not `build-input-{RUN}.md`. Tests half (§ Test-first): `bkit context brief --group --tests-only --file` writes `build-brief-tests-{GROUP}-{n}.md`, the open task blocks with a planned test left, the `Derived Test Matrix` rows naming their test files, no `Reuse Inventory` or `Architecture` entries; `tests` = 0 → nothing written, the tests half is skipped. `@bkit-build-plan-tests` writes the group's planned tests and nothing else (`steps finish --step=build-plan-tests --plan` refuses a diff touching a file no `TEST FIRST` line of the group names: exit 15, `source`, one re-ask), log `build-plan-tests-{GROUP}-log.md` (`WROTE` / `PASSES` / `BLOCKED` / `SOURCE` lines). Then the orchestrator runs `bkit tests red --group` once for the group: exit 0 or 3 → code half; exit 1 → the tests agent is re-invoked once with the red report, the second red's gaps stand and reach `tests green` as `unproven`, answered once at Step 15. Code half: `@bkit-build-plan-tasks`, per group `build-plan-tasks-{GROUP}-log.md`, attempt-numbered rows (`--attempt-of=build-plan-tasks:next`), one log appended across attempts. Writes stub-first then incremental `DONE — TASK {N}` / `BLOCKED — TASK {N}` log entries via `Bash echo >>`; writes source and never a planned test case (`steps finish` exit 11, `tests` naming each recorded planned test whose own lines changed since its baseline and `contradicts` naming its takeover task, one re-ask; other tests in the same file are free). Does not modify the plan — ticking is verify's job (per-task `Edit`-tick phase after impl is done is a known timeout vector; verify absorbs recovery). `bkit tasks open --plan= --group= --log=` names each task with an unticked box and neither a `DONE` nor a `BLOCKED` line (a ticked task counts as done) and prints `handover`; `handover` = true (such a task is left — the agent stopped at its turn cap) → Step 7 re-runs once for that group as a handover, not a failed attempt, its briefs leaving out the `DONE` tasks and the tests already proved red; the tracker comment shows `HANDOVER`; after that the verify→remediate loop (Step 8 → Step 9, bounded by `build.verify.maxAttempts`) absorbs the recovery. Else → Step 8.  Briefs supply Skills to read; workers read files and log SKILL — read:. |
 | 8 — Plan Verify | `@bkit-build-plan-verify` | `bkit tests green --group` first (§ Test-first) → `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, read by verify and remediate; exit >= 2 → Failure Path. `bkit context diff --base=` the group's start commit → `build-diff-{GROUP}-{VERIFY_ATTEMPT}.md`, the changes since the group started. Per group, attempt-numbered: `build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`. Reads the group's briefs, the diff, the execute log's `DONE —` lines, `build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md` and `build-plan-current.md` (already-landed tasks). The tick is the engine's: the agent names the task numbers the codebase satisfies on the header's `Tasks` line and `steps finish --step=build-plan-verify --plan= --green=` writes the `[x]` before the verify commit — a task is satisfied only when its `DONE WHEN` field is satisfied in the codebase and the green report shows no gap for it (never on a `DONE —` claim alone). `tests green` prints `verdict` and a `fixable` per gap, so the prompt keeps only its diff reads, the `Updated tests` diff check among them, and notes the `Unproven` section without a gap. Missing `DONE WHEN` on any task → FAIL (template structure broken — remediation cannot recover, routes via Failure Path). `VERIFY_VERDICT` in `PASS\|CONCERNS\|FAIL`. PASS → `bkit tests plan-check --existence=report --no-packing` lists the plan's groups: exit 1 with a `matrix` / `supersession` problem → one convert retry at Step 4 sub-step 2 (still failing → Failure Path); a group numbered above `GROUP` → group gate (§ Group gate) → `build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` + row; none → `GATE_VERDICT` = SKIPPED. `GATE_VERDICT` in `PASS\|FAIL\|SKIPPED`; PASS + gate != FAIL → Step 7. Header `Fixable` = `true` when gap-remediate can fix any gap (each `Identified Gaps Log` line ends `— Fixable: true` / `— Fixable: false`); a test a task's `TEST EXCEPTION` field names is no gap. Every non-PASS first checks the group's verify rounds against `build.verify.maxAttempts` (`counters route --point=build.verify`; used up → § Decision Pause with the loop question, recommendation taken when `ask` is false or headless). FAIL → one fixable-only Step 9 attempt (`Scope: fixable only`) when `Fixable` = `true` and a round is left, else § Decision Pause (`VERIFY_GAPS`). Group gate FAIL alone → Step 9 while a round is left; used up → the same pause. A pause after a red gate runs the base check first (§ Decision Pause) and carries `Gate: FAIL` in its header. Other CONCERNS → Step 9 while a round is left, never asked; else § Decision Pause (`VERIFY_GAPS`). Reads prior verify and remediate logs to know what was already verified. |
 | 9 — Plan Gaps Remediate | `@bkit-build-plan-gaps-remediate` (only if Step 8 CONCERNS, group gate FAIL, or the fixable-only attempt) | The verify header's `Loosened` line (`VERIFY_LOOSENED`) not `none` → no fixer this round: `@bkit-build-plan-tests` restores each named test (removed or loosened expectations back as at `base`, additions kept, a `WROTE` log line), `steps finish --step=build-plan-tests` commits it, `tests red --group` records it again, Step 8 re-runs. Else attempt-numbered: `build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-log.md`; reads the group's briefs for its task blocks. Group gate FAIL → Context hands the agent the group gate command (`tests run`, log `{OUTBOX}/build-plan-gaps-remediate-{GROUP}-{VERIFY_ATTEMPT}-gate.log`): it re-runs it after each fix until exit 0, treats each newly exposed failure as a gap of the same round, sweeps for other tests built on the same failing assumption, and logs `DONE — Group gate: exit 0` (or `BLOCKED — Group gate`); `PASS` needs that line. Prompt-enforced only: Step 8's re-run is the check. Stub-first artifact + flat append-only log (`DONE —` per gap fixed; `BLOCKED —` per blocked gap, appended via `Bash echo >>`); reads glob of own prior attempts to skip already-fixed gaps. Header `Fixed` = gaps with `DONE` this attempt. Resumed into this step (a `retry` decision) → the group's last verify round is read back first: `VERIFY_ATTEMPT` (`counters derive --position=current`), `VERIFY_VERDICT` and the group gate's verdict (`status route`), the gate counted SKIPPED when that round wrote no gate log. No progress — `bkit branches scan-diff --since-step=build-plan-gaps-remediate --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1 (neither source files nor the run's plan file changed), or `Fixed` = 0 → § Decision Pause; verify never re-runs on unchanged code and plan. Else re-run Step 8 (its next row is the next `VERIFY_ATTEMPT`). No progress after a red gate → the loop question with the base-check verdict, not a bare stop. Over `build.verify.maxAttempts` → Failure Path. |
-| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). |
+| 10 — Plan Verify Holistic | `@bkit-build-plan-verify` (holistic mode), then `@bkit-build-plan-gaps-remediate` (holistic mode) on gaps | After the last group, and again each time later groups ran (challenge fix groups coming back through the loop): every group of the plan plus cross-group integration, cross-checked against every group's execute log; the agent runs no tests: the holistic gate (`build-holistic-gate`, `bkit:gate:static-unit` on the files changed since its newest passing run or its fix run, from the feature base when there is none) runs on every round and a red gate always goes to a fix round whose Context names the `Holistic gate` command; run-and-attempt-numbered `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md` (`counters derive --step=build-plan-verify-holistic --position=next`). Each integration gap is an `INTEGRATION:` line of the `Identified Gaps Log`, ending `— Fixable: true` unless closing it needs a choice the plan does not make. The agent names the satisfied task numbers on the header's `Tasks` line and `steps finish --step=build-plan-verify-holistic --plan=` ticks them across groups before the verify commit; the agent edits no plan. PASS, or CONCERNS with 0 failures (a group-count concern), with no red holistic gate → Step 11. Else the run's holistic fix rounds (`counters route --of=build-plan-gaps-remediate-holistic:next --point=build.holistic`, one allowance per run with no reset after a clean check) decide, as at Step 8: used up → § Decision Pause with the loop question (`--loop=holistic`), recommendation taken when `ask` is false or headless; `Fixable` = `false`, or the last round → § Decision Pause (`VERIFY_GAPS`, `From: holistic`); else a fix round in the same step: `@bkit-build-plan-gaps-remediate` with Context `Mode: Holistic` and `Scope: fixable only` reads the holistic report and the plan task blocks its gaps name, and writes `build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md` (row `build-plan-gaps-remediate-holistic`, `--attempt-of=build-plan-verify-holistic:current`, `Repeat tests` from `status route --step=build-plan-gaps-remediate-holistic`). No progress (`branches scan-diff --since-step=build-plan-gaps-remediate-holistic --file="{STATUS}" --code` exit 1 and `--paths="^docs/plans/{YYYYMM}/{FID}-plan\.md$"` exit 1, or `Fixed` = 0) → § Decision Pause; else Step 10 runs again. Resume: a holistic verify row or a holistic gate row, whatever its verdict, resumes at Step 10 and the round runs again, so no run reaches Step 11 without its gate; a done holistic fix row resumes at Step 7, which runs a takeover group the fix added and goes straight on to Step 10, which judges the fix, when no group is open; a `retry` decision from holistic resumes at the fix round, which reads `HOLISTIC_ATTEMPT` back (`--position=current`). Holistic remediation reads `build-install-skills.md` when present. |
 | 11 — Build Challenge | `@bkit-build-challenge-2`, plus `@bkit-build-challenge-1` on a large change (parallel) | At most `build.challenge.maxAttempts` rounds (`CHALLENGE_MAX`, `counters max --point=build.challenge`, plus any owner `Try again` allowance granted at Step 15; `challenge merge --round` refuses a round over it, exit 2 → Failure Path): `CHALLENGE_DONE` (`bkit status resume` `challengeDone`, the last round already merged) → Step 12 without reviewing again. `bkit challenge gate` fetches `origin dev` (offline → the last fetch, logged), then sizes the diff from the feature's start commit, on every pass (`docs/plans/**` excluded): under 300 lines and 10 files is small → the security reviewer (`-2`) runs alone and the finish and merge drop challenge-1's artifact and report; else both run. On round 1, `context diff` writes the run's diff to `tmp/bkit-diff-{FID}.md`; on round 2+, `bkit review open --step=build-challenge --round={CHALLENGE_ROUND} --artifact=tmp/bkit-diff-{FID}.md` writes the feature's own changes since round 1 (each file the branch's own commits or a hand-resolved merge changed since round 1, diffed against the feature's start commit, so nothing a `dev` merge brought in), open findings and stale-evidence widened files (falling back to the whole-run diff when the base commit is unresolved). Reviewers read the plan and the diff only and write every finding as one task block under `Findings Log` (`build-challenge-1.md`, `build-challenge-2.md`) with `Severity`, `Class`, `Fixable`, `Location`, `Goal`, `Confidence` (`proven\|likely\|possible`), `Evidence`, round-2 `Prior`, `DONE WHEN` and `TEST FIRST` (never a status). `bkit challenge merge --plan={FID}-plan.md` assigns stable finding ids, omits `rejected` findings, drops findings accepted by `key` (with legacy location fallback), appends in-goal `CRITICAL\|HIGH\|MEDIUM` findings as task blocks stamped `**Round:** N` (reopening still-open tasks at the same location and severity), writes `LOW` and out-of-goal deferrals, and prints the route: `validate` (unchecked `possible` `HIGH` / `CRITICAL` findings exist) → the orchestrator checks each highest-severity-first up to budget with `bkit:test:file` else a read-only command, opens a `CHECK_HARM` Decision Pause (`Run check` / `Skip check` / `Stop`) before any harmful check, records each result with `bkit review check`, and loops back to sub-step 5 (a second `validate` in one round → Failure Path); `none` → Step 12; `fix` → Step 7; `pause` (a `**Fixable:** false` task, `stuck` / `worse` trend, or overflow) → § Decision Pause (`Task {N} {id} [{loc}]` for tasks, `{id} [{loc}]` for overflow). Exit 22 or 23 re-runs reviewers once with the printed reason. |
 | 12 — Run Tests | — | `bkit tests run` runs the deepest `bkit:gate:*` the consumer declares — descending `static-unit-integration`, `static-unit` (§ Local gate scripts) — and saves the full output to `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log`; `--artifact` writes a copy clamped with `debug-evidence` to `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md`, which rides the step's commit (row `artifacts` + `clamped`), so the log survives the worktree. `.md`, not `.log`: `*.log` is gitignored. Exit 3 (no gate declared) / 4 (gate could not run, 126 / 127) → Failure Path, never a FAIL verdict. Pre-PR: no E2E (CI covers it on the resulting PR). Build does not run the live tier — the @live boundary needs a deployed URL, so it is validated post-merge by the push-only `bkit-tests-live` CI canary and reproduced on demand via `/bkit-debug`; build gates on local tiers only and records no `testsLiveSkipped` (out of build's scope by design, not skipped). A repo gating unit branch-coverage puts `test:coverage:unit` in `bkit:lane:unit`, so this gate and the CI unit lane run the same `package.json` script (one source for the threshold) and a coverage regression fails in the worktree here instead of only on the PR. `TEST_VERDICT` = PASS → Step 15. FAIL with a round left under `build.tests.maxAttempts` → `counters progress --check=build-run-tests --fix=build-failure-remediate`: `trend` `stuck` or `worse` → § Decision Pause (`TESTS_LOOP`: Stop / Try again), else Step 13 without asking; none left → § Decision Pause (`TESTS_LOOP`), recommendation taken when `ask` is false or headless. |
 | 13 — Failure Diagnose | `@bkit-debug-failure-diagnose` (only if Step 12 FAIL) | When any test failed in an earlier round too, gets `Repeat tests` (`status route` `repeatTests`), as Steps 9 and 10's fix rounds do. Reads the committed Step 12 test log `docs/plans/{YYYYMM}/logs/{FID}/run-tests-{TEST_ATTEMPT}.md` and prior build diagnose / remediate logs. Writes `build-failure-diagnose-{TEST_ATTEMPT}.md`. Resumed into Steps 13-14 → `TEST_ATTEMPT` is read back (`counters derive --step=build-run-tests --position=current`). |
 | 14 — Failure Remediate | `@bkit-debug-failure-remediate` (only if Step 12 FAIL) | Gets `Invocation` and `Approved sensitive files` (the plan's `Sensitive-file changes` plus owner `Fix now` `Sensitive files` entries from this run's `build-decision-{RUN}-*.md`) in its Context. Writes `build-failure-remediate-{TEST_ATTEMPT}-log.md`. Stub-first artifact + flat append-only log (`DONE —` per fix step; `BLOCKED —` per blocked step, appended via `Bash echo >>`). No skip-done — each attempt is diagnosis-driven. Re-run Step 12 (its next row is the next `TEST_ATTEMPT`). |
-| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing). |
+| 15 — Summary | `bkit workflows summary` | Checks unproven planned tests once (`UNPROVEN`), then calls `bkit review open --step=build-challenge --file="{STATUS}"` and opens a hard-blocker `UNSETTLED` Decision Pause (`From: summary`, `Try again` / `Stop`, no `Accept`, no headless assumption) when any unsettled `HIGH` / `CRITICAL` challenge finding remains without a settled post-latest-challenge `UNSETTLED` pause; owner `Try again` grants a challenge round allowance and returns to Step 11. A holistic or verify FAIL settled by an all-Accept Decision Pause (`route` = `continue`) is a Resolved Finding, with no re-run row. Unticked plan tasks, or no plan file (`No plan file`) → FAIL. A group's execute or gaps-fix FAIL is resolved by that group's later passing verify, or by a later passing holistic verify, with no failures; a later CONCERNS verify alone leaves the FAIL. A challenge finding is resolved by its verified fix tasks, and one accepted at a Decision Pause stays a CONCERNS reason; `reviewVerdict` floors the build-challenge verdict so an unchecked or unsettled `HIGH` / `CRITICAL` finding never reads as PASS. A group's verify FAIL is resolved by a later passing holistic verify, and a group-gate or holistic-gate FAIL by a later passing Step 12 run, because a Decision Pause `Fix now` can move the fix into a new group so the failed group is never checked again. A gaps-fix FAIL is also resolved when its own gate's last run passes after a later pause that the gate re-run (`decisions apply --by=rerun`) closed for that loop and group, with `Source changed` = `false`. Commit `chore({FID}): summary` → open-PR probe → push (`-u origin {BRANCH}`). PR already open (resumed build) → push would fire CI + cloud auto-router on a branch build is still writing → probe stops run first (same probe as Step 16). `bkit-cloud.yml` backstop: no-op while build runs (`.bkit/cloud.md` § Branch-aware routing).  The build summary reports skills given and read by group. |
 | 16 — Close Workflow & Create PR | — | `bkit:auto` re-read before close-workflow commit; open-PR probe; `bkit branches scan-diff --base=origin/dev --paths='(^\|/)(migrations\|migrate)/'` (case-insensitive, any depth — covers Supabase, Prisma, Drizzle, Rails) → `FORCE_BUILD`. `bkit prs open` (base pinned `dev`; the title is read from `{SESSION_DIR}/pr-title.txt` (`--title-file`), written with the file-write tool so it never passes through a shell command; body = the `bkit:issue` / `bkit:fid` marker + plan path; retries the create once; reads the base back → exit 6 when it is not `dev`, guarding repos whose default base is `main`); exit 80 → `create_pull_request` with the printed `title` / `base` / `head` and the content of the printed `bodyFile` as `body`. `FORCE_BUILD` → `bkit branches force-build --open-pr=<n>` after the PR opens: ` bkit [force build]` into the PR title (`gh pr edit`; exit 80 → `update_pull_request`, re-run `--title-set`), then an empty `chore({FID}): force build bkit [force build]` commit (auto-route suffix from `--label`) pushed — its `synchronize` event starts the run that reads the new title. Never amends; an `engine-action` row skips the commit on a re-run. Then CI-Dispatch Gate (`bkit runs dispatch`). After the push, the labels are re-read once more; an absent `bkit:auto` stops nothing and only adds a `Label bkit:auto removed during this run` line to the final message. Set state `In Review`; phase label `Build` persists. Worktree persists for follow-up `/bkit-debug` or `/bkit-ship`. Final return displays `build-summary.md` verbatim, appends what `bkit tips --workflow=<name>` prints (one tip, the star line, then how to silence both) as `## bkit Tips`, then offers a plain-English explanation on request. |
 
 **Failure Path includes handover:** when exhausted retry counts trigger it, it invokes `@bkit-debug-abort-handover` and posts the `Workflow Handover` comment. `workflows handover` prints `route` (`stop`) and `message` on every exit but 80 (the open-PR lookup needs the MCP) and an engine error, which print nothing; the workflow adds `message` to the final message and follows `route`, never the exit code, and goes on as for `stop` when none is printed. A push that reached nothing (exit 9, 10 or 11) prints the `Record not pushed` line as `message`.
@@ -1246,7 +1246,7 @@ The following table describes the local discovery route and shared step mechanic
 | 4 — Integrate (Path B only) | `@bkit-ship-conflict-resolve` (exit 24 only) | `branches sync --merge --target=<pinned target>` integrates dev locally, or continues the recorded feature merge. Existing mechanical settlement handles ledgers, lockfile, generated register, embedding docs and install record, then generation. Unresolved semantic paths remain in progress for the resolver, which verifies `MERGE_HEAD` equals the caller's target. Success plain-pushes, then returns to the recorded reconciliation step or Step 5. Other failures preserve/report the existing failure evidence. |
 | 5 — Deferred Sweep | `@bkit-ship-deferred-sweep` | Recompute feature coverage after integration, then compare the recorded successful `ship-feature-coverage` state and artifact before reuse; changed or missing state reruns the sweep. The sweep uses `branches scan-diff --disabled-tests` and `ledgers triage` for mechanical facts. PASS records the covered state; FAIL writes `.deferred-blocked` and stops before merge. Missing plans are warned and the ship input supplies intended outcomes. |
 | 6 — Update Docs & Summary | `@bkit-ship-update-docs`, then `bkit workflows summary --pr={PR_NUMBER}` | Recompute coverage and reuse docs work only with matching recorded feature coverage and an existing artifact; otherwise rerun the docs agent. `context ledger-scan` supplies its pending-item artifact. `roadmap feature` appends `SHIPPED` and folds the board before recording successful docs coverage. Refresh the summary on every pass; a FAIL summary stops the merge. |
-| 7 — Prune Skills | — | `bkit skills prune` in the worktree: uninstalls every non-`bkit-*` skill `.agents/skills.md` does not list (whole-name match). Warns and carries on: a missing registry skips the prune, a failed uninstall is listed in `failed`. Reconciles the union of on-disk `.agents/skills/` directories and `skills-lock.json` keys — a disk-only scan strands lock entries whose directory was removed out-of-band. |
+| 7 — Prune Skills | — | `bkit skills prune` in the worktree: uninstalls every non-`bkit-*` skill `.agents/skills.md` does not list (whole-name match). Warns and carries on: a missing registry skips the prune, a failed uninstall is listed in `failed`. Reconciles the union of on-disk `.agents/skills/` directories and `skills-lock.json` keys — a disk-only scan strands lock entries whose directory was removed out-of-band. Runs skills recommend, narrates keep recommendations, records prune --artifact outcomes, then refreshes ship-summary.md. |
 | 8 — Commit + Push Bookkeeping | — | Record `CODE_HEAD`; `ship-bookkeeping-push` row first; one `bkit ledgers commit --scope=pr` commit `docs({FID}): ship bookkeeping bkit [skip ci]` (docs, FID logs, ledgers, skill removals; refuses on `dev`, `main` or a detached HEAD, exit 12); `bkit branches push --mode=plain` to `{SHIP_BRANCH}` only when `outcome` = committed — an unconditional push would start a CI run on every ship. |
 | 9 — Re-validate | — | `runs revalidate --require-reconciled` returns newly observed feature code (21) to Step 3 within the merge allowance before resolving `VALIDATED_HEAD`. Bookkeeping retains its covered head. Wait only when `VALIDATED_HEAD` != `ENTRY_HEAD` **or** `REVALIDATE_REASON` = `gate-refusal`: probe for an existing run, dispatch only on absence, then wait at the validated head. Record `ship-revalidate-dispatch`; an exhausted CI wait records `ship-revalidate-timeout` and stops. Success → Step 10. |
 | 10 — Merge Gate + Merge PR | — | `runs gate --pr= --validated= --fresh-base` writes the snapshot before deciding and records each refusal once. Codes 17/19 return to Step 3; 10/11/14 return to Step 9; unavailable evidence or a title skip token stops. `prs merge --ship-retry --match-head=<gate mergeHead> --expect-merged` uses an empty body and leaves deletion to guarded close. Independent rereads return merged → Step 11, moved head (9) → validation, new conflict (10) → integration, or another explicit reason → terminal stop. The same durable allowance counts gate refusals and merge attempts. MCP fallback validates scoped pre/post facts through the engine before taking these routes. Red CI runs regenerate only when every failed step is on `CI_GENERATED_FLOOR` or `bkit.testing.ciGenerated`; committed regeneration plain-pushes and revalidates, while unchanged/undeclared/failed regeneration stops. A red CI run (here, at the Step 2 CI wait and at the Step 12 capstone) ends in the Failure Path with `Next step: /bkit-debug {FID}` in the failure comment and the final message. |
diff --git a/.claude/agents/bkit-build-install-skills.md b/.claude/agents/bkit-build-install-skills.md
index e162cd78c..f550342e4 100644
--- a/.claude/agents/bkit-build-install-skills.md
+++ b/.claude/agents/bkit-build-install-skills.md
@@ -45,21 +45,19 @@ autoCompactWindow: 400000
 
 1. Read every supplied input once at the start, and work from what it says, not from session memory.
 2. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-3. Identify the technologies that the feature requires.
-4. List the folder names under `.agents/skills/`, without reading the folders' contents. Each folder name identifies one installed skill.
-5. Identify each skill gap: a required technology that no folder name matches.
-6. For each gap, run `npx skills find {technology}`:
-   - Consider only the candidates that match the gap's technology.
-   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars.
-   - Never accept an unverified personal repo.
-   - **If** more than one candidate is accepted → keep only the best match. Each gap gets one skill.
-   - Hold the accepted skill's exact `{owner/repo}@{skill}`.
-7. For each accepted skill, run `npx skills add {owner/repo}@{skill} -y`:
-   - Name one skill, never a bare repo. A bare repo installs the publisher's whole catalogue.
-   - Check that the skill's folder now appears under `.agents/skills/`.
-   - Install at most 10 new skills in one run.
-8. **If** a gap has no accepted skill → record it under `Not Found`, and go on without blocking.
-9. Write the **Create** output in the Output format.
+3. Identify the feature's technologies.
+4. List `.agents/skills/` folder names without reading their contents.
+5. Identify technologies without matching folders.
+6. For gaps, run `npx skills find {technology}`:
+   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Record each gap's best match as `{owner/repo}@{skill}`.
+7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
+   - Name one skill, never a bare repo, which installs the whole catalogue.
+   - Check its folder exists under `.agents/skills/`.
+   - Install at most 10 skills.
+8. Record unmatched gaps under `Not Found` without blocking.
+9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+10. Write **Create** in the Output format.
 
 **Output format:**
 
@@ -68,19 +66,23 @@ autoCompactWindow: 400000
 
 ## Technologies Identified
 
-[The name of each technology derived from the input.]
+[Required technologies.]
 
 ## Already Installed
 
-[Each skill folder already present in `.agents/skills/`. **If** none → `None`.]
+[Existing folders, or `None`.]
 
 ## Newly Installed
 
-[For each skill added: its folder, its `<owner/repo>@<skill>` and a link to its source. **If** none → `None`.]
+[Each new addition: ``- `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` and a source link, or `None`.]
+
+## Skills by Group
+
+[Every group: ``- Group 1: `.agents/skills/vitest/SKILL.md` `` or `- Group 2: None.`]
 
 ## Not Found
 
-[Each technology with no matching skill, or whose candidates all failed the quality bar, naming each skipped candidate and why it was skipped. **If** every technology matched → `None`.]
+[Unmatched technologies, skipped candidates and reasons, or `None`.]
 ```
 
 > ⛔ **STOP** once the accepted skills are installed and the output is written. Do not code or expand scope.
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index e7a02d698..59985d607 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -86,8 +86,11 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
-   - **Else** → read the group's briefs (their task blocks), the plan gaps, the group gate log when one is supplied, and every log. Each failure in the group gate log is one gap.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index d2337b3aa..ce86d1ceb 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -93,10 +93,11 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Its task blocks are the work, in order.
-   - Its earlier tasks are context only.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
-   - The log's `DONE` lines hand the work over to verify.
+   - `DONE` log lines hand work to verify.
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index e0b85c708..27250324c 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -74,6 +74,8 @@ autoCompactWindow: 400000
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 4b0871a8e..3fa03c75d 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -644,7 +644,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] New skills installed
+- [ ] Installed skills; group mapping: `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
@@ -1017,7 +1017,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.claude/commands/bkit-ship.md b/.claude/commands/bkit-ship.md
index ae5992da3..0f03807de 100644
--- a/.claude/commands/bkit-ship.md
+++ b/.claude/commands/bkit-ship.md
@@ -584,14 +584,25 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Step 7 — Prune Skills
 
-1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+1. Recommend:
    ```bash
-   "{BKIT}" skills prune
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   ```
+   Narrate recommendations and reasons.
+2. Prune:
+   ```bash
+   "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
-2. Finish (bookkeeping to `$BOOK_ROOT`):
+3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
+   else
+   set --
+   fi
+   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
+   "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
 
 ### 🔒 Gate 7 — Prune Skills
diff --git a/.codex/agents/bkit-build-install-skills.toml b/.codex/agents/bkit-build-install-skills.toml
index 5e7fbf134..ce14d69d5 100644
--- a/.codex/agents/bkit-build-install-skills.toml
+++ b/.codex/agents/bkit-build-install-skills.toml
@@ -34,21 +34,19 @@ developer_instructions = """
 
 1. Read every supplied input once at the start, and work from what it says, not from session memory.
 2. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-3. Identify the technologies that the feature requires.
-4. List the folder names under `.agents/skills/`, without reading the folders' contents. Each folder name identifies one installed skill.
-5. Identify each skill gap: a required technology that no folder name matches.
-6. For each gap, run `npx skills find {technology}`:
-   - Consider only the candidates that match the gap's technology.
-   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars.
-   - Never accept an unverified personal repo.
-   - **If** more than one candidate is accepted → keep only the best match. Each gap gets one skill.
-   - Hold the accepted skill's exact `{owner/repo}@{skill}`.
-7. For each accepted skill, run `npx skills add {owner/repo}@{skill} -y`:
-   - Name one skill, never a bare repo. A bare repo installs the publisher's whole catalogue.
-   - Check that the skill's folder now appears under `.agents/skills/`.
-   - Install at most 10 new skills in one run.
-8. **If** a gap has no accepted skill → record it under `Not Found`, and go on without blocking.
-9. Write the **Create** output in the Output format.
+3. Identify the feature's technologies.
+4. List `.agents/skills/` folder names without reading their contents.
+5. Identify technologies without matching folders.
+6. For gaps, run `npx skills find {technology}`:
+   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Record each gap's best match as `{owner/repo}@{skill}`.
+7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
+   - Name one skill, never a bare repo, which installs the whole catalogue.
+   - Check its folder exists under `.agents/skills/`.
+   - Install at most 10 skills.
+8. Record unmatched gaps under `Not Found` without blocking.
+9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+10. Write **Create** in the Output format.
 
 **Output format:**
 
@@ -57,19 +55,23 @@ developer_instructions = """
 
 ## Technologies Identified
 
-[The name of each technology derived from the input.]
+[Required technologies.]
 
 ## Already Installed
 
-[Each skill folder already present in `.agents/skills/`. **If** none → `None`.]
+[Existing folders, or `None`.]
 
 ## Newly Installed
 
-[For each skill added: its folder, its `<owner/repo>@<skill>` and a link to its source. **If** none → `None`.]
+[Each new addition: ``- `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` and a source link, or `None`.]
+
+## Skills by Group
+
+[Every group: ``- Group 1: `.agents/skills/vitest/SKILL.md` `` or `- Group 2: None.`]
 
 ## Not Found
 
-[Each technology with no matching skill, or whose candidates all failed the quality bar, naming each skipped candidate and why it was skipped. **If** every technology matched → `None`.]
+[Unmatched technologies, skipped candidates and reasons, or `None`.]
 ```
 
 > ⛔ **STOP** once the accepted skills are installed and the output is written. Do not code or expand scope.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index fd9867f9e..4ffcddb6a 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -73,8 +73,11 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
-   - **Else** → read the group's briefs (their task blocks), the plan gaps, the group gate log when one is supplied, and every log. Each failure in the group gate log is one gap.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index 539ffd50d..bb8951539 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -80,10 +80,11 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Its task blocks are the work, in order.
-   - Its earlier tasks are context only.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
-   - The log's `DONE` lines hand the work over to verify.
+   - `DONE` log lines hand work to verify.
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index 764dfcb4e..cdbb9e8f4 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -61,6 +61,8 @@ developer_instructions = """
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.cursor/agents/bkit-build-install-skills.md b/.cursor/agents/bkit-build-install-skills.md
index a3e99e7c5..24754c489 100644
--- a/.cursor/agents/bkit-build-install-skills.md
+++ b/.cursor/agents/bkit-build-install-skills.md
@@ -42,21 +42,19 @@ tools:
 
 1. Read every supplied input once at the start, and work from what it says, not from session memory.
 2. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-3. Identify the technologies that the feature requires.
-4. List the folder names under `.agents/skills/`, without reading the folders' contents. Each folder name identifies one installed skill.
-5. Identify each skill gap: a required technology that no folder name matches.
-6. For each gap, run `npx skills find {technology}`:
-   - Consider only the candidates that match the gap's technology.
-   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars.
-   - Never accept an unverified personal repo.
-   - **If** more than one candidate is accepted → keep only the best match. Each gap gets one skill.
-   - Hold the accepted skill's exact `{owner/repo}@{skill}`.
-7. For each accepted skill, run `npx skills add {owner/repo}@{skill} -y`:
-   - Name one skill, never a bare repo. A bare repo installs the publisher's whole catalogue.
-   - Check that the skill's folder now appears under `.agents/skills/`.
-   - Install at most 10 new skills in one run.
-8. **If** a gap has no accepted skill → record it under `Not Found`, and go on without blocking.
-9. Write the **Create** output in the Output format.
+3. Identify the feature's technologies.
+4. List `.agents/skills/` folder names without reading their contents.
+5. Identify technologies without matching folders.
+6. For gaps, run `npx skills find {technology}`:
+   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Record each gap's best match as `{owner/repo}@{skill}`.
+7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
+   - Name one skill, never a bare repo, which installs the whole catalogue.
+   - Check its folder exists under `.agents/skills/`.
+   - Install at most 10 skills.
+8. Record unmatched gaps under `Not Found` without blocking.
+9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+10. Write **Create** in the Output format.
 
 **Output format:**
 
@@ -65,19 +63,23 @@ tools:
 
 ## Technologies Identified
 
-[The name of each technology derived from the input.]
+[Required technologies.]
 
 ## Already Installed
 
-[Each skill folder already present in `.agents/skills/`. **If** none → `None`.]
+[Existing folders, or `None`.]
 
 ## Newly Installed
 
-[For each skill added: its folder, its `<owner/repo>@<skill>` and a link to its source. **If** none → `None`.]
+[Each new addition: ``- `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` and a source link, or `None`.]
+
+## Skills by Group
+
+[Every group: ``- Group 1: `.agents/skills/vitest/SKILL.md` `` or `- Group 2: None.`]
 
 ## Not Found
 
-[Each technology with no matching skill, or whose candidates all failed the quality bar, naming each skipped candidate and why it was skipped. **If** every technology matched → `None`.]
+[Unmatched technologies, skipped candidates and reasons, or `None`.]
 ```
 
 > ⛔ **STOP** once the accepted skills are installed and the output is written. Do not code or expand scope.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 0e49cf196..45e8d4c14 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -83,8 +83,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
-   - **Else** → read the group's briefs (their task blocks), the plan gaps, the group gate log when one is supplied, and every log. Each failure in the group gate log is one gap.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index 6ac85433f..d63190196 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -90,10 +90,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Its task blocks are the work, in order.
-   - Its earlier tasks are context only.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
-   - The log's `DONE` lines hand the work over to verify.
+   - `DONE` log lines hand work to verify.
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index fd8bd11ee..6aad3a140 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -71,6 +71,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 09be57d88..76435ff9a 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -643,7 +643,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] New skills installed
+- [ ] Installed skills; group mapping: `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
@@ -1016,7 +1016,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.cursor/commands/bkit-ship.md b/.cursor/commands/bkit-ship.md
index e2829cbd0..f8c36b9ae 100644
--- a/.cursor/commands/bkit-ship.md
+++ b/.cursor/commands/bkit-ship.md
@@ -583,14 +583,25 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Step 7 — Prune Skills
 
-1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+1. Recommend:
    ```bash
-   "{BKIT}" skills prune
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   ```
+   Narrate recommendations and reasons.
+2. Prune:
+   ```bash
+   "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
-2. Finish (bookkeeping to `$BOOK_ROOT`):
+3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
+   else
+   set --
+   fi
+   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
+   "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
 
 ### 🔒 Gate 7 — Prune Skills
diff --git a/.opencode/agents/bkit-build-install-skills.md b/.opencode/agents/bkit-build-install-skills.md
index 8cfb1196a..ef4316ecd 100644
--- a/.opencode/agents/bkit-build-install-skills.md
+++ b/.opencode/agents/bkit-build-install-skills.md
@@ -43,21 +43,19 @@ tools:
 
 1. Read every supplied input once at the start, and work from what it says, not from session memory.
 2. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
-3. Identify the technologies that the feature requires.
-4. List the folder names under `.agents/skills/`, without reading the folders' contents. Each folder name identifies one installed skill.
-5. Identify each skill gap: a required technology that no folder name matches.
-6. For each gap, run `npx skills find {technology}`:
-   - Consider only the candidates that match the gap's technology.
-   - Accept a candidate only when an official publisher ships it, or when it has at least 1000 installs and its repo has at least 100 stars.
-   - Never accept an unverified personal repo.
-   - **If** more than one candidate is accepted → keep only the best match. Each gap gets one skill.
-   - Hold the accepted skill's exact `{owner/repo}@{skill}`.
-7. For each accepted skill, run `npx skills add {owner/repo}@{skill} -y`:
-   - Name one skill, never a bare repo. A bare repo installs the publisher's whole catalogue.
-   - Check that the skill's folder now appears under `.agents/skills/`.
-   - Install at most 10 new skills in one run.
-8. **If** a gap has no accepted skill → record it under `Not Found`, and go on without blocking.
-9. Write the **Create** output in the Output format.
+3. Identify the feature's technologies.
+4. List `.agents/skills/` folder names without reading their contents.
+5. Identify technologies without matching folders.
+6. For gaps, run `npx skills find {technology}`:
+   - Accept matching candidates from official publishers or verified repos with at least 1000 installs and 100 stars.
+   - Record each gap's best match as `{owner/repo}@{skill}`.
+7. Install accepted skills: `npx skills add {owner/repo}@{skill} -y`:
+   - Name one skill, never a bare repo, which installs the whole catalogue.
+   - Check its folder exists under `.agents/skills/`.
+   - Install at most 10 skills.
+8. Record unmatched gaps under `Not Found` without blocking.
+9. Map plan `TASK GROUP N` to matching existing `.agents/skills/<skill>/SKILL.md` paths (new and permanent technology/testing skills), excluding `bkit-*`.
+10. Write **Create** in the Output format.
 
 **Output format:**
 
@@ -66,19 +64,23 @@ tools:
 
 ## Technologies Identified
 
-[The name of each technology derived from the input.]
+[Required technologies.]
 
 ## Already Installed
 
-[Each skill folder already present in `.agents/skills/`. **If** none → `None`.]
+[Existing folders, or `None`.]
 
 ## Newly Installed
 
-[For each skill added: its folder, its `<owner/repo>@<skill>` and a link to its source. **If** none → `None`.]
+[Each new addition: ``- `.agents/skills/{skill}/` — `{owner/repo}@{skill}` `` and a source link, or `None`.]
+
+## Skills by Group
+
+[Every group: ``- Group 1: `.agents/skills/vitest/SKILL.md` `` or `- Group 2: None.`]
 
 ## Not Found
 
-[Each technology with no matching skill, or whose candidates all failed the quality bar, naming each skipped candidate and why it was skipped. **If** every technology matched → `None`.]
+[Unmatched technologies, skipped candidates and reasons, or `None`.]
 ```
 
 > ⛔ **STOP** once the accepted skills are installed and the output is written. Do not code or expand scope.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 24d9946e7..f7e26e253 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -84,8 +84,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the inputs, and find where to resume:
-   - **If** Context `Mode` = `Holistic` → read the holistic verify report and every log. Each line of its `Identified Gaps Log` is one gap. Read the plan's task block of each task a gap names, and the holistic gate log when one is supplied. Each failure in the holistic gate log is one gap.
-   - **Else** → read the group's briefs (their task blocks), the plan gaps, the group gate log when one is supplied, and every log. Each failure in the group gate log is one gap.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - In `Holistic` mode, use `build-install-skills.md` § `Skills by Group` instead, when present.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Remediation Log`.
+   - **If** Context `Mode` = `Holistic` → read the holistic verify report, logs and plan task blocks named by gaps. Each `Identified Gaps Log` line and supplied holistic gate failure is a gap.
+   - **Else** → read group briefs, plan gaps and logs. Each supplied group gate failure is a gap.
    - Resume at the first gap that is not `DONE`.
    - **If** Context `Scope` = `fixable only` → skip each gap logged `— Fixable: false`, and write no log line for it.
    - Skip each gap logged `test-loosened`, and write no log line for it: the tests step restores that test, because a code step never edits a planned test.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index 6c1b992db..ba0d7278b 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -91,10 +91,11 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-{GROUP}-{n}.md`):
-   - Its task blocks are the work, in order.
-   - Its earlier tasks are context only.
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Execution Log`.
+   - Work through its task blocks in order; earlier tasks supply context.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
-   - The log's `DONE` lines hand the work over to verify.
+   - `DONE` log lines hand work to verify.
    - **If** the log already holds `DONE — TASK {N}` for a task → skip that task.
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index 1d2f77450..6ce3f34fc 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -72,6 +72,8 @@ tools:
 2. Read every supplied input once at the start, and work from what it says, not from session memory.
 3. Read `.agents/docs.md` and load the documents required for the current phase or relevant to your task.
 4. Read the supplied brief (`build-brief-tests-{GROUP}-{n}.md`):
+   - Before coding, read `Skills to read` files not yet logged `SKILL — read:`. For topic indexes, read at most one task-matched linked `.md` in that skill folder.
+   - Log each read as ``SKILL — read: `{path}` `` in `## Test Log`.
    - Its task blocks' `TEST FIRST` entries are the work, in order; the rest of each block says what the test is for.
    - Its `Derived Test Matrix rows` say what each test asserts.
    - **If** it has a `Deviations` section → that section holds the owner's run instructions. Apply each one to the tasks it names.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 7cb3ebcdf..a1718d90f 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -647,7 +647,7 @@ A resume reads `verificationRecovery` before this section applies or asks for an
 ### 🔒 Gate 6 — Install Skills
 
 - [ ] Subagent invoked (`@bkit-build-install-skills`, no inline work)
-- [ ] New skills installed
+- [ ] Installed skills; group mapping: `build-install-skills.md`
 - [ ] Mechanical checks passed (`steps finish`)
 
 ---
@@ -1020,7 +1020,7 @@ This step checks the whole feature against the plan after the last group, and ag
 9. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
    Context: Build phase. `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. **If** `REPEAT_TESTS` is not empty → add `Repeat tests`: `{REPEAT_TESTS}`. **If** `GATE_VERDICT` = FAIL → add `Holistic gate`: `"{BKIT}" tests run --gate=bkit:gate:static-unit --changed-since=feature-base --since-pass-of=build-holistic-gate,build-holistic-gate-fix --log="{OUTBOX}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-gate.log" --file="{STATUS}" --workflow=build --step=build-holistic-gate-fix --attempt={HOLISTIC_ATTEMPT}`. `Scope`: `fixable only`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    With configured fallback, add Helper identity: `{HELPER_WHO}` and append `--who="{HELPER_WHO}"` to its supplied gate.
-   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/{FID}-plan.md`, `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-holistic-gate-{RUN}-{HOLISTIC_ATTEMPT}.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-*-log.md`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any holding an owner sensitive-file `Fix now`, if present). `docs/plans/{YYYYMM}/logs/{FID}/build-install-skills.md` (if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-holistic-{RUN}-{HOLISTIC_ATTEMPT}-log.md`.
 10. Finish:
diff --git a/.opencode/commands/bkit-ship.md b/.opencode/commands/bkit-ship.md
index e3fc62c16..758dc8bcf 100644
--- a/.opencode/commands/bkit-ship.md
+++ b/.opencode/commands/bkit-ship.md
@@ -587,14 +587,25 @@ Read the latest successful `ship-feature-coverage` row for `step=ship-update-doc
 
 ## 🤖 Step 7 — Prune Skills
 
-1. Prune the feature-specific skills: uninstall any skill not listed in `.agents/skills.md`. A missing registry skips the prune, and a failed uninstall is warned and listed in `failed`:
+1. Recommend:
    ```bash
-   "{BKIT}" skills prune
+   "{BKIT}" skills recommend --fid="{FID}" --month="{YYYYMM}" --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" || echo "WARNING: skill recommendation failed"
+   ```
+   Narrate recommendations and reasons.
+2. Prune:
+   ```bash
+   "{BKIT}" skills prune --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
    ```
    **If** `skipped` non-null **or** `failed` non-empty → narrate the warning → continue.
-2. Finish (bookkeeping to `$BOOK_ROOT`):
+3. Finish (bookkeeping to `$BOOK_ROOT`):
    ```bash
-   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills"
+   if [ -s "docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md" ]; then
+   set -- --artifact="docs/plans/{YYYYMM}/logs/{FID}/ship-prune-skills.md"
+   else
+   set --
+   fi
+   "{BKIT}" steps finish --workflow=ship --step=ship-prune-skills --file="{STATUS}" --commit=none --number=7 --post --title="Prune Skills" "$@" || exit 1
+   "{BKIT}" workflows summary --workflow=ship --file="{STATUS}" --pr={PR_NUMBER} || echo "WARNING: summary refresh failed"
    ```
 
 ### 🔒 Gate 7 — Prune Skills
diff --git a/DETAILS.md b/DETAILS.md
index 50e93cdf9..60ce50fa4 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2766 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2774 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index 307058107..acc532491 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -988,6 +988,27 @@ function nextBriefPath(dir, group, prefix = "build-brief") {
 }
 /** The TEST FIRST tests of `tasks`, in plan order. */
 export const plannedTests = (tasks) => tasks.flatMap((t) => (t.testFirst?.tests ?? []).map((x) => ({ task: t.task, ...x })));
+/** Existing non-workflow skill files explicitly mapped to each task group. */
+export function parseGroupSkills(installLogText, top) {
+    const groups = new Map();
+    const section = installLogText.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+    for (const line of section.split("\n")) {
+        const group = /^- Group (\d+):\s*(.*)$/.exec(line);
+        if (!group)
+            continue;
+        const skills = groups.get(Number(group[1])) ?? [];
+        for (const match of group[2].matchAll(/`([^`]+)`/g)) {
+            const rel = match[1];
+            if (!/^\.agents\/skills\/(?!bkit-)[A-Za-z0-9_-]+\/SKILL\.md$/.test(rel))
+                continue;
+            const file = path.join(top, rel);
+            if (fs.existsSync(file) && fs.statSync(file).isFile() && !skills.includes(rel))
+                skills.push(rel);
+        }
+        groups.set(Number(group[1]), skills);
+    }
+    return groups;
+}
 /**
  * The planned tests of `open` that already exist in the tree under `top`: the tests step
  * updates each one in place (adding expectations, never removing or loosening one) rather
@@ -1062,6 +1083,8 @@ export function briefText(o) {
             out.push(`  - TASK ${t.task}: ${t.title} — ${taskState(t)}`);
     }
     out.push("");
+    if (o.skillsRecorded)
+        out.push("### Skills to read", "", ...(o.skills?.length ? o.skills.map((s) => `- \`${s}\``) : ["None."]), "");
     const open = o.group.tasks.filter((t) => !o.isDone(t) && !isSkipped(t));
     const work = ["## The work", ""];
     for (const t of open)
@@ -1410,6 +1433,7 @@ export const contextCommand = {
             ],
             output: {
                 artifact: "the brief's path (null when --next finds no open group)",
+                skills: "existing SKILL.md paths mapped to this group by build-install-skills.md",
                 bytes: "the brief's size in bytes",
                 group: "the group briefed (null when --next finds no open group)",
                 tasks: "the open task numbers the brief carries",
@@ -1434,6 +1458,10 @@ export const contextCommand = {
                     throw new CommandError(EXIT_ARTIFACT, `${String(ctx.flags.plan)}:${e.line}: ${e.message} — run \`bkit tests plan-check\``);
                 }
                 const dir = path.resolve(ctx.cwd, String(ctx.flags.dir));
+                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                const installFile = path.join(dir, "build-install-skills.md");
+                const skillsRecorded = fs.existsSync(installFile);
+                const groupSkills = parseGroupSkills(skillsRecorded ? fs.readFileSync(installFile, "utf-8") : "", top);
                 const done = loggedDone(dir);
                 const isDone = (t) => t.done || done.has(t.task);
                 const group = groupFlag === undefined
@@ -1446,6 +1474,7 @@ export const contextCommand = {
                         artifact: null,
                         bytes: 0,
                         group: null,
+                        skills: [],
                         tasks: [],
                         tests: 0,
                         workBytes: 0,
@@ -1472,6 +1501,7 @@ export const contextCommand = {
                         artifact: null,
                         bytes: 0,
                         group: group.group,
+                        skills: groupSkills.get(group.group) ?? [],
                         tasks: open.map((t) => t.task),
                         tests,
                         workBytes: 0,
@@ -1483,7 +1513,6 @@ export const contextCommand = {
                 const noteFile = noteFlag === undefined ? undefined : path.resolve(ctx.cwd, noteFlag);
                 if (noteFile !== undefined && !fs.existsSync(noteFile))
                     throw new CommandError(EXIT_ARTIFACT, `${noteFlag} does not exist`);
-                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
                 const runStart = statusArg === undefined
                     ? undefined
                     : activeRunStart(path.resolve(ctx.cwd, statusArg), "build")?.parentSha;
@@ -1497,6 +1526,8 @@ export const contextCommand = {
                     groups: blocks.groups,
                     isDone,
                     testsOnly,
+                    skills: groupSkills.get(group.group) ?? [],
+                    skillsRecorded,
                     skipped,
                     existing: split?.existing,
                     takenOver: split?.takenOver,
@@ -1513,6 +1544,7 @@ export const contextCommand = {
                     artifact,
                     bytes: Buffer.byteLength(text),
                     group: group.group,
+                    skills: groupSkills.get(group.group) ?? [],
                     tasks: open.map((t) => t.task),
                     tests,
                     workBytes,
diff --git a/dist/commands/workflow/skills.js b/dist/commands/workflow/skills.js
index 93930a529..b5f139893 100644
--- a/dist/commands/workflow/skills.js
+++ b/dist/commands/workflow/skills.js
@@ -44,14 +44,135 @@ function parseLock(raw, log) {
     log("skills-lock.json is not valid JSON — pruning by .agents/skills/ folders only");
     return {};
 }
+/** Skill slugs explicitly recorded by an earlier install step. */
+export function priorBuildInstalls(text) {
+    const section = text.split(/^## Newly Installed\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+    const names = new Set();
+    for (const line of section.split("\n")) {
+        if (/^\s/.test(line))
+            continue;
+        for (const match of line.matchAll(/\.agents\/skills\/([A-Za-z0-9_-]+)\//g))
+            names.add(match[1]);
+        const slug = /^(?:- `([A-Za-z0-9_-]+)`|\| `([A-Za-z0-9_-]+)` \||([A-Za-z0-9_-]+) [—-] `[^`]+`)/.exec(line);
+        const name = slug?.[1] ?? slug?.[2] ?? slug?.[3];
+        if (name !== undefined)
+            names.add(name);
+    }
+    return names;
+}
+export function readSkillsInBuild(text) {
+    return new Set([...text.matchAll(/^SKILL — read: `\.agents\/skills\/([A-Za-z0-9_-]+)\/SKILL\.md`/gm)].map((m) => m[1]));
+}
+export function evaluateUnlistedSkills(skills, prior, read) {
+    return skills.map((skill) => ({
+        skill,
+        status: "installed",
+        recommendation: prior.has(skill) || read.has(skill) ? "recommend permanent" : "don't promote",
+        reason: prior.has(skill)
+            ? "Installed by an earlier build"
+            : read.has(skill)
+                ? "Read by this build"
+                : "No prior installation or current build read",
+    }));
+}
+function reportRows(file) {
+    if (!fs.existsSync(file))
+        return [];
+    return fs
+        .readFileSync(file, "utf-8")
+        .split("\n")
+        .flatMap((line) => {
+        const m = /^\| `?([A-Za-z0-9_-]+)`? \| (installed|pruned|failed \(still installed\)) \| ([^|]+) \| ([^|]+) \|$/.exec(line);
+        return m
+            ? [{ skill: m[1], status: m[2], recommendation: m[3].trim(), reason: m[4].trim() }]
+            : [];
+    });
+}
+function writeReport(file, rows) {
+    fs.mkdirSync(path.dirname(file), { recursive: true });
+    fs.writeFileSync(file, [
+        "## Pruned Skills",
+        "",
+        "| Skill | Status | Recommendation | Reason |",
+        "| --- | --- | --- | --- |",
+        ...rows.map((r) => `| ${r.skill} | ${r.status} | ${r.recommendation} | ${r.reason} |`),
+        ...(rows.length ? [] : ["", "None."]),
+        "",
+    ].join("\n"));
+}
+const ARTIFACT_FLAG = {
+    name: "artifact",
+    type: "string",
+    help: "recommendation and prune outcome report",
+};
 export const skillsCommand = {
     noun: "skills",
-    summary: "Prune feature-specific skills before ship merges.",
+    summary: "Recommend permanent skills and prune feature-specific skills before ship merges.",
     verbs: {
+        recommend: {
+            summary: "Record promotion recommendations for unlisted skills before pruning.",
+            use: "workflow",
+            flags: [
+                { name: "fid", type: "string", required: true, help: "feature identifier" },
+                { name: "month", type: "string", required: true, help: "plan month" },
+                { ...ARTIFACT_FLAG, required: true },
+            ],
+            output: { artifact: "recommendation report path", skills: "skills evaluated" },
+            run: (ctx) => {
+                const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
+                const fid = String(ctx.flags.fid);
+                const month = String(ctx.flags.month);
+                if (!/^[A-Za-z0-9_-]+$/.test(fid) || !/^\d{6}$/.test(month)) {
+                    ctx.log("Invalid feature identifier or plan month");
+                    return EXIT.USAGE;
+                }
+                const prior = new Set();
+                const read = new Set();
+                const plans = path.join(top, "docs/plans");
+                if (fs.existsSync(plans))
+                    for (const m of fs.readdirSync(plans, { withFileTypes: true })) {
+                        if (!m.isDirectory())
+                            continue;
+                        const logs = path.join(plans, m.name, "logs");
+                        if (!fs.existsSync(logs))
+                            continue;
+                        for (const f of fs.readdirSync(logs, { withFileTypes: true })) {
+                            if (!f.isDirectory())
+                                continue;
+                            const dir = path.join(logs, f.name);
+                            if (f.name !== fid) {
+                                const install = path.join(dir, "build-install-skills.md");
+                                if (fs.existsSync(install))
+                                    for (const s of priorBuildInstalls(fs.readFileSync(install, "utf-8")))
+                                        prior.add(s);
+                            }
+                            else if (m.name === month) {
+                                for (const file of fs.readdirSync(dir))
+                                    if (/^build-plan-.*\.md$/.test(file))
+                                        for (const s of readSkillsInBuild(fs.readFileSync(path.join(dir, file), "utf-8")))
+                                            read.add(s);
+                            }
+                        }
+                    }
+                const registryFile = path.join(top, REGISTRY);
+                const registry = fs.existsSync(registryFile) ? fs.readFileSync(registryFile, "utf-8") : "";
+                if (!fs.existsSync(registryFile))
+                    ctx.log(`WARNING ${REGISTRY} missing — recommendations only; pruning will skip`);
+                const artifact = path.resolve(ctx.cwd, String(ctx.flags.artifact));
+                const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
+                for (const r of evaluateUnlistedSkills(installedSkills(top, ctx.log).filter((s) => !s.startsWith("bkit-") && !listedIn(registry, s)), prior, read)) {
+                    const old = rows.get(r.skill);
+                    rows.set(r.skill, old?.status === "pruned" ? old : r);
+                }
+                writeReport(artifact, [...rows.values()]);
+                ctx.emit({ artifact: String(ctx.flags.artifact), skills: [...rows.keys()] });
+                return EXIT.OK;
+            },
+        },
         prune: {
             summary: "Uninstall every non-bkit skill .agents/skills.md does not list (ship Step 7).",
             use: "workflow",
-            flags: [],
+            flags: [ARTIFACT_FLAG],
             output: {
                 removed: "skills uninstalled",
                 kept: "skills left installed: listed in .agents/skills.md, or bkit's own",
@@ -97,6 +218,18 @@ export const skillsCommand = {
                         couldNotRun = true;
                     failed.push(skill);
                 }
+                if (typeof ctx.flags.artifact === "string") {
+                    const artifact = path.resolve(ctx.cwd, ctx.flags.artifact);
+                    const rows = new Map(reportRows(artifact).map((r) => [r.skill, r]));
+                    for (const skill of [...removed, ...failed]) {
+                        const row = rows.get(skill) ?? evaluateUnlistedSkills([skill], new Set(), new Set())[0];
+                        rows.set(skill, {
+                            ...row,
+                            status: removed.includes(skill) ? "pruned" : "failed (still installed)",
+                        });
+                    }
+                    writeReport(artifact, [...rows.values()]);
+                }
                 ctx.emit({ removed, kept, failed, skipped: null });
                 if (couldNotRun) {
                     ctx.log(`WARNING ${SKILLS_CLI.join(" ")} could not run — the skills in "failed" are still installed`);
diff --git a/dist/commands/workflow/summary.js b/dist/commands/workflow/summary.js
index 74081c3d8..53e9db3af 100644
--- a/dist/commands/workflow/summary.js
+++ b/dist/commands/workflow/summary.js
@@ -950,6 +950,60 @@ export function buildSummary(input) {
         });
     }
     out.push("", "## Risks and Action Items", "", ...(items.length > 0 ? items : ["None"]));
+    if (workflow === "build") {
+        const groups = new Map();
+        const evidence = (group) => {
+            const entry = groups.get(group) ?? { given: new Set(), read: new Set() };
+            groups.set(group, entry);
+            return entry;
+        };
+        const seen = new Set();
+        for (const row of input.rows) {
+            for (const artifact of artifactsOf(row)) {
+                if (seen.has(artifact))
+                    continue;
+                const install = artifact.endsWith("/build-install-skills.md");
+                const logGroup = /build-plan-(?:tests|tasks)-(\d+)-log\.md$/.exec(artifact)?.[1];
+                const remediation = row.step === "build-plan-gaps-remediate" ||
+                    row.step === "build-plan-gaps-remediate-holistic";
+                if (!install && logGroup === undefined && !remediation)
+                    continue;
+                seen.add(artifact);
+                const text = input.read(artifact);
+                if (text === null)
+                    continue;
+                if (install) {
+                    const section = text.split(/^## Skills by Group\s*$/m)[1]?.split(/^## /m)[0] ?? "";
+                    for (const line of section.split("\n")) {
+                        const mapping = /^- Group (\d+):\s*(.*)$/.exec(line);
+                        if (!mapping)
+                            continue;
+                        const entry = evidence(mapping[1]);
+                        for (const skill of mapping[2].matchAll(/`(\.agents\/skills\/[^`/]+\/SKILL\.md)`/g))
+                            entry.given.add(skill[1]);
+                    }
+                }
+                else {
+                    for (const skill of text.matchAll(/^SKILL — read: `(\.agents\/skills\/[^`/]+\/SKILL\.md)`/gm))
+                        evidence(logGroup ?? String(taskGroupOf(row) ?? "Holistic")).read.add(skill[1]);
+                }
+            }
+        }
+        if (groups.size > 0) {
+            out.push("", "## Skills", "", "| Group | Given | Read |", "| --- | --- | --- |");
+            const list = (paths) => [...paths].map((p) => `\`${p}\``).join(", ") || "None.";
+            for (const [group, entry] of groups)
+                out.push(`| ${group} | ${list(entry.given)} | ${list(entry.read)} |`);
+        }
+    }
+    if (workflow === "ship") {
+        const artifact = input.rows
+            .flatMap(artifactsOf)
+            .find((a) => a.endsWith("/ship-prune-skills.md"));
+        const report = artifact === undefined ? null : input.read(artifact);
+        if (report !== null)
+            out.push("", report.trim());
+    }
     out.push("", "## Recommended Next Step", "", "```text", nextStep, "```");
     if (step.or !== undefined && !notReproduced)
         out.push("", `Or, to address the reasons first: \`${withRef(step.or)}\``);
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 58dae3773..d0687708f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>369 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2766 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2774 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>527 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>298 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_context["context<br/>102 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_context["context<br/>103 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>53 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>47 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index b02e4da36..f3d2ecd19 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -372,3 +372,6 @@
 {"schema":3,"ts":1797832764648,"firstTs":1794620219193,"updates":2,"kind":"failure","key":"audit-dependencies-trivy-0-76-2-is-detected-on-the-dashboard-but-ne","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:ledger-issue-matching"},"references":["docs/audits/202611/dependencies.md","dependencies-7","bcd1b8fc3fae7ec6e8f61fcd39ac0bd67802e1cc","c0db9025f"],"summary":"Trivy 0.76.2 is detected on the dashboard but never reaches a PR","severity":"LOW","description":"Trivy 0.76.2 is detected on the dashboard but never reaches a PR (.github/workflows/bkit-trivy.yml:64); audit dependencies finding dependencies-7 Closed 2026-12-21, fixed in commit c0db9025f with the owner's approval: a packageRule in .github/renovate.json5 (and its template copy) looks ghcr.io/aquasecurity/trivy up as aquasec/trivy on Docker Hub, which dates each tag; the 7-day wait stays.","status":"CLOSED"}
 {"schema":3,"ts":1797832764655,"firstTs":1794620219192,"updates":3,"kind":"failure","key":"audit-dependencies-release-age-check-never-clears-for-updates-with-","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:ledger-issue-matching"},"references":["docs/audits/202611/dependencies.md","dependencies-6","bcd1b8fc3fae7ec6e8f61fcd39ac0bd67802e1cc","c0db9025f"],"summary":"Release-age check never clears for updates with no release timestamp (lock file maintenance #735, ubuntu digest #898)","severity":"LOW","description":"Release-age check never clears for updates with no release timestamp (lock file maintenance #735, ubuntu digest #898) (.github/renovate.json5:85); audit dependencies finding dependencies-6 Closed 2026-12-21, fixed in commit c0db9025f with the owner's approval: a packageRule in .github/renovate.json5 (and its template copy) sets minimumReleaseAge: null for lockFileMaintenance only; pnpm still ages the locked packages.","status":"CLOSED"}
 {"schema":3,"ts":1797832764656,"firstTs":1797038639910,"updates":3,"kind":"failure","key":"steps-finish-generate-render-snapshot-lock-wait-60s","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:ledger-issue-matching"},"references":["1180-rules-one-decision","package.json bkit:generate",".bkit/core/engine/commands/workflow/steps.ts:1991","vitest.test-lock.ts:216","281bf3755","c0db9025f"],"category":"other","severity":"LOW","status":"CLOSED","summary":"bkit:generate at a code step's finish fails when its render-snapshot vitest step cannot get the shared tests lock within the default 60s","description":"While other builds' gates held the machine-wide tests lock, the `vitest run .bkit/core/engine/render -u` part of `bkit:generate` waited 60s, gave up (Vitest tests lock exited before readiness (75)), and `bkit steps finish` reported generate: failed; the step landed with a possibly stale render snapshot. The earlier parts (build, cli:sync, instructions:sync, upgrade) ran clean. Rerunning that part with LOCAL_STACK_LOCK_WAIT_S=1100 passed (304/304) and updated one snapshot, committed in 281bf3755. Not caused by the 1180 change; the same failure hit the holistic fix step earlier in this run. Closed 2026-12-21, fixed in commit c0db9025f with the owner's approval: bkit:generate in package.json passes BKIT_LOCK_WAIT_S to the render step as LOCAL_STACK_LOCK_WAIT_S unless that is already set."}
+{"schema":3,"ts":1797923295323,"firstTs":1797923295323,"updates":1,"kind":"failure","key":"build-summary-empty-skills-section-without-mapping-or-reads","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/summary.ts","docs/plans/202612/logs/1127-build-agents-read/build-plan-verify-1-1.md"],"category":"workflow","severity":"LOW","status":"OPEN","summary":"Build summary shows an empty Skills section when skill installation was skipped","description":"With an ordinary group task log and no skill mapping or read evidence, the summary prints a group row with None in both columns.","rootCause":"The summary includes groups from task log names even without skill evidence."}
+{"schema":3,"ts":1797923400816,"firstTs":1797923400816,"updates":1,"kind":"failure","key":"prior-build-installs-counts-indented-skill-references","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":[".bkit/core/engine/commands/workflow/skills.ts","docs/plans/202612/logs/1127-build-agents-read/build-plan-verify-1-1.md"],"category":"workflow","severity":"MEDIUM","status":"OPEN","summary":"Nested skill references count as earlier installations","description":"A nested list item mentioning a skill folder beneath an actual installation causes a false recommendation to keep the referenced skill.","rootCause":"The path scan in priorBuildInstalls includes indented sub-bullets."}
+{"schema":3,"ts":1797926326351,"firstTs":1797598547266,"updates":5,"kind":"failure","key":"workflow-command-tests-child-spawn-etimedout-under-load","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["787-show-authoring-rules",".bkit/core/engine/commands/workflow/workflows.test.ts",".bkit/core/engine/commands/workflow/tests-base.test.ts",".bkit/core/engine/commands/workflow/roadmap.test.ts",".bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts","vitest.child-deadline.ts","#1328 — Diagnose the unsettled test and tooling failures, keeping their output","https://github.com/cbartens/bkit/issues/1328","docs/plans/202612/logs/1127-build-agents-read/build-plan-gaps-remediate-1-1-log.md"],"category":"testing","severity":"LOW","status":"TRIAGED","summary":"bkit tests changed fails 115 workflow-command tests with child spawnSync ETIMEDOUT when the 1-minute load is 14 to 27","rootCause":"Probable: child git and node processes exceed the vitest child deadline under heavy parallel machine load; the gate's load wait admitted the run after 1200 s while load stayed above its limit. Not confirmed by instrumentation.","remediation":"Raise or scale the child deadline under load, or have the gate keep waiting instead of starting while load exceeds its limit.","description":"In 787-show-authoring-rules group 10, bkit tests changed named workflows.test.ts (110 failed), shared-checkout.integration.test.ts (3), tests-base.test.ts (1) and roadmap.test.ts (1) after a hook-only change; failures were vitest.child-deadline.ts spawnSync ETIMEDOUT and follow-on undefined results. The tests-base and roadmap failures passed alone in 16s with no code change. Re-run on 2026-12-18 at 23:37 AEST, started at 1-minute load 9.34 (12.58 at the end): the same four files passed by name, 368 of 368 tests in 369.5 s, with no code change. Tracked by #1328 (Diagnose the unsettled test and tooling failures, keeping their output), filed 2026-12-21 from the 202612 triage audit. In 1127-build-agents-read group 1 remediation, the close commit tree excludes foreign files case in shared-checkout.integration.test.ts hit spawnSync git ETIMEDOUT on hash-object -- .bkit/issues.jsonl. The related suite passed 3224 tests and failed this one. Load at failure is unknown."}
diff --git a/docs/testing.md b/docs/testing.md
index 478976f76..42c9f0a26 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -800,7 +800,7 @@ When adding bkit-managed file types or scope keys, extend fixture — single sou
 | --- | --- | --- |
 | `commands/workflow/counters.test.ts` | Unit | Row counting at the three positions (`current` refuses 0); fold dedup (retries survive / replays collapse); active-run scoping; group isolation; `--all-runs`; run numbering incl. resume + interleave; fail-closed value / max; `loopProgress` trend over rounds of the same scope and gate state (a round whose gate did not run reads `?`), `unknown` trend with `recommend` null, `trendLine` (a scope with a line break quoted on one line), the holistic gate's failing tests added to each holistic round (a clean verify with a red gate stays a round), omitting removed strategy fields; `--point` (limit and `ask` from `package.json`, `ask` false when headless); `--of` + `--rows` summed |
 | `commands/workflow/status.test.ts` | Unit | `debugMode`/`pushMode` meta (run-level over step); last verdict / failures; `repeatTests` from failing tests that repeat across distinct earlier attempts of every run (per group gate, a row without `failedTests` counting as none; a gate row from an older attempt or run than the round the fix follows gives no repeats; legacy rows carrying `strategy` fold and resume cleanly); `--require` failures (including `--require=strategy` rejected) |
-| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice including settled-question rows with their evidence, `None` when empty, ship rollup of the feature's earlier design, plan, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. |
+| `commands/workflow/summary.test.ts` | Unit | `bkit workflows summary` verdict from status rows: unticked build task / last test FAIL / a build with no plan file (`No plan file`) → FAIL; a FAIL a later step answers, a CONCERNS row, a Decision Pause accept or a new deferral → CONCERNS; a verify pause's `Fix now` group resolved by its verified fix tasks, an `Accept`-only pause's group resolved by the pause, an all-`Accept` holistic pause (its `Holistic verify` loop item answered `Decide`) settling the last holistic verify / remediate FAIL before it while a `Fix now` item or a `Try again` loop answer settles nothing, an all-`Accept` pause whose `Source changed` header is present and not `false` settling nothing, a red `build-holistic-gate` resolved by a later passing Step 12 run, a group or holistic gaps-fix FAIL resolved by its own gate's later passing run when a pause closed by the gate re-run (a `decision-answer` row with `by` `rerun`) for that loop and group, with `Source changed` `false`, sits between them (a gate whose last run is red, CONCERNS or PASS with failures, another answer, a re-run before the fix round, a pause for the other loop or another group, another group's gate, or a `Source changed` that is `true` or missing keeps the FAIL; a later passing holistic verify still resolves a group's gaps-fix FAIL first), a test-fix FAIL resolved by a later same-scope passing run, and a build diagnose FAIL answered by one reported as a concern (a different or missing scope still counts, and a `debug-failure-diagnose` or `debug-failure-soak` FAIL is never cleared); next step per workflow and verdict; issue ref per tracker; the `## Challenge` line naming a skipped challenge-1 from the latest `challenge-gate` row; `Publish: held` and `Docs: not synced` lines on a held build (`Publish: pr` otherwise), with the verdict and next step unchanged by `publish`; a documentation warning whose fields hold line breaks, tabs or a backtick in the path rendered as one capped line per field; `no decision recorded` lists no pause file `openDecision` skips (`unwrittenPause`), while an uncounted `CHALLENGE` pause stays listed; the `## Decisions Taken Without You` section from `decision-answer` rows with a `point` (one line per choice including settled-question rows with their evidence, `None` when empty, ship rollup of the feature's earlier design, plan, build and debug rows, a status file with no such rows still summarises) `buildSummary` takes its pause verdict from `settledPause`, so an all-Accept pause missing `Source changed`, carrying `Gate: FAIL` or holding rejected items is refused, and `gateRerunPause` reuses `gateRerunAtCounts`. Build skills given/read deduplication and ship pruned-skill reports. |
 | `.bkit/core/engine/audits/workflows/counter-prose-audit.test.ts` | Unit (markdown-invariant) | No prose `Init` / `Increment`, no bare `*_ATTEMPT` comparison outside fenced blocks; counters derived in the block that routes on them, or by the routing / writing command itself (`steps finish --attempt=next` / `--attempt-of`, `counters route --of`); each derived counter maps to the right step; counted steps commit in-block or are exempted The holistic grant is asserted on `decisions route` (`grantLoopAllowance`), not on a `counters grant` line in `bkit-build.md`. |
 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` | Unit (markdown-invariant) | Every owner question lists lettered options with effects, a Recommended line and a Default line; Debug's Loop Question is checked on the lines `bkit decisions counts --loop=fix\|soak` prints. |
 | `.bkit/core/engine/audits/workflows/owner-wait-rows.test.ts` | Unit (markdown-invariant) | Every `ASK_POINTS` entry is classified, and each ask point's routing line in its workflow writes the choice record (`decisions apply --by=headless --point=`, `decisions record`) before it narrates; a new ask point without a record fails. |
@@ -874,7 +874,7 @@ Replay a stored verdict: each `completeness` row carries `sourceSha` (the sha256
 | File | Tier | Scope |
 | --- | --- | --- |
 | `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub + `PATH` shim) | `bkit runs gate`: every exit code (0/2/10/11/12/13/14/15/16/17/19/20/80); `--fresh-base` ancestry before overrides and bookkeeping carry-forward; repository/PR/head/base-scoped MCP facts; `--validated` carry-forward; `--capstone-only` (red run with green capstone passes, capstone still running polls); full mode refuses a green run whose capstone concluded `cancelled` / `skipped` / `timed_out` / `neutral` / `action_required` / `stale` / `startup_failure` (12); override honoured-vs-ignored; config resolution; code 16 opt-in via `bkit.testing.ciRequired`; code 12's `failedSteps` (`{job}/{step}` outside the capstone, `{job}/` for a failed, timed-out or cancelled job with no failed step) and `regenerable` (true only when every failed step is on the floor or `bkit.testing.ciGenerated`, a step name matched in its own job only); `--event` filter. `gate --squash-of --wait`: a run still going at the squash commit is waited for, then judged and recorded; a wait that runs out exits 11 with no `ship-merge-ci` row; an unreadable squash commit exits 20 before any wait; `--wait` without `--squash-of` exits 2. Also `runs mirror`, `runs wait`, `runs dispatch`, `runs declared` |
-| `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Unit (markdown-invariant) | No `git add -A`; staging only through `bkit ledgers`; every status write targets `{STATUS}`; the merge pinned to the gate's head (`runs gate --pr` before `prs merge --match-head`); canonical 12 step keys; Step 2 runs `status path` after the `cd` into the worktree; pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced; no fence checks out or pushes `dev` by hand, `branches sync-dev` brings it level; Failure Path = one `workflows fail` + one `workflows handover --flush`; issue-less runs and the main guard — a ship of `dev` / `main` prints the engine refusal, releases the lock and stops, the naming warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty, the Step 10 label re-read and Step 12 label calls skip when `ISSUE_ID` is empty, and the MCP merge asserts base `dev`; Step 2's exit-80 (MCP) arm reads check-run conclusions (`get_check_runs` or `actions_list`, never `get_status`), stops on a cancelled, action-required or stale check, sends a failed, timed-out, startup-failure or error check to `/bkit-debug`, and continues only when every check passed |
+| `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` | Unit (markdown-invariant) | No `git add -A`; staging only through `bkit ledgers`; every status write targets `{STATUS}`; the merge pinned to the gate's head (`runs gate --pr` before `prs merge --match-head`); canonical 12 step keys; Step 2 runs `status path` after the `cd` into the worktree; pre-merge pushes confined to Steps 2, 3, 4, Commit + Push Bookkeeping and 10, none forced; no fence checks out or pushes `dev` by hand, `branches sync-dev` brings it level; Failure Path = one `workflows fail` + one `workflows handover --flush`; issue-less runs and the main guard — a ship of `dev` / `main` prints the engine refusal, releases the lock and stops, the naming warning fires when the branch lacks `{FID}` and `ISSUE_ID` is empty, the Step 10 label re-read and Step 12 label calls skip when `ISSUE_ID` is empty, and the MCP merge asserts base `dev`; Step 2's exit-80 (MCP) arm reads check-run conclusions (`get_check_runs` or `actions_list`, never `get_status`), stops on a cancelled, action-required or stale check, sends a failed, timed-out, startup-failure or error check to `/bkit-debug`, and continues only when every check passed Step 7 recommendations precede pruning and refresh the summary. |
 | `.bkit/core/engine/commands/workflow/branches.test.ts` | Unit with real Git repositories | Local/remote feature reconciliation, inherited `dev` guards, unrelated staged/unstaged work preservation, and a pinned public merge target checked against the actual pending merge. |
 | `.bkit/core/engine/commands/workflow/prs.test.ts` | Unit (`gh` process stub) | Merged-on-entry coverage and `--ship-retry` classification: moved head revalidates, a new conflict reintegrates, and other merge refusals remain terminal. Scoped MCP facts follow the same routes. `prs checks` counts a cancelled, action-required or stale check as `cancelled`, apart from `failed`, and never green. |
 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` | Integration with real remote refs and worktrees | Landed-work proof for squash merges, independent index and working-tree content, modes, types and deletions; expected-tip deletion of the local ref, lease-guarded deletion of the remote ref at its proved tip (kept and reported when origin refuses), and preservation when evidence is missing or a ref moves. A plan-closed branch with a leftover push: `branches rebase` keeps `dev`'s copy of the feature's plan logs and `setup` then starts the build; a code conflict beside them still stops the start and the reason names the rule. |
@@ -904,7 +904,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `.bkit/core/engine/commands/workflow/review.test.ts` | Unit | `bkit review open` and `bkit review check` flag validation, secret scrubbing, replay/conflict/budget refusal, build-challenge round-2 scope artifact generation, plan/design snapshot open-list and rejected/unsettled rendering without code diffs, and unresolved-base fallback. |
 | `.bkit/core/engine/commands/workflow/review.integration.test.ts` | Integration | End-to-end `bkit review open`, `bkit review check` and `bkit steps finish` CLI invocations for build challenge, plan review and design review against real temporary git checkouts, status logs and plan/design files. |
 | `.bkit/core/engine/commands/workflow/progress.integration.test.ts` | Integration | Fresh plan reads, saved-run isolation and frozen allowances, cross-run soak attempts/grants, specialized completion producers, numeric gates preserving validation and command journaling, invalid inputs and refused commits without false completion. |
-| `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable. |
+| `.bkit/core/engine/render/hosts.test.ts` | Unit | Progress narration and explicit gate numbers survive Claude, Codex, Antigravity, Cursor and OpenCode rendering; sole completion output remains observable. Skill mappings and read logs survive all five hosts. |
 | `.bkit/core/engine/commands/workflow/tests-lock.integration.test.ts` | Integration | Real consumer gate wrapping, wait budgets and exit mapping, lock lifetime, CI and light-run bypass, inherited workers and nested wrappers; a file blocking the queue folder (exit 4 naming it); `bkit tests jump` moving a real waiting run to the front, and refusing a name no waiting run carries or two waiting runs share; a real lock wait through `bkit tests run` exiting 81 with the holder read from the status file. |
 | `.bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts` | Integration | The planned-test lock through the real `bkit` CLI in a temporary git repository: all recorded code-step edits are refused, open and done owners receive takeovers together, and refusals name the recorded red. Recovery runs through the real CLI: a missing verification commit repeats the applicable verification and routes from its fresh result, not from a saved false answer. |
 | `.bkit/core/engine/commands/workflow/tests-jump.test.ts` | Unit | `bkit tests jump` through the template's copy of the script: it reads the queue and jumps, no match and several matches report in the `EXIT.NO` style (several ask for `--checkout`), and a marker the script cannot write exits 3 with the script's reason. |
@@ -993,12 +993,12 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/workflow/shared-checkout.integration.test.ts` | Integration (real git, real bare `origin`) | A debug run in place on `dev` with foreign work in flight (a modified file, an untracked one, a staged one, a pre-existing ledger row, a local commit): the push sends only the run's commits (replayed as copies onto `origin/dev` when local `dev` is ahead or `origin/dev` moved, a plain push when level, a foreign commit never; with the run's record gone, or another run's newer record present, the push refuses with exit 20 or selects its own `--fid` record), and the run's commits, close commit and roadmap mirror row carry only its own paths and rows, leaving foreign staged, untracked and `.bkit/issues.jsonl` changes behind. |
 | `commands/workflow/branches.test.ts` | Unit (boundary: real temp git repos) | `bkit branches rebase / anchor-stamp / anchor-read / push / sync / sync-dev`: ledger union byte-identical to `merge=union`, lockfile from the rebase target then regenerated, the feature's own plan logs and `{FID}-plan.md` taking the rebase target's copy (each round with each round's branch copy kept, an emptied commit, beside `status.jsonl`, a branch edit kept under the outbox's `{FID}/dropped-logs/{time}/` and named on the `RESOLVED` line when `dev` changed an adjacent line, every kept copy of one rebase in one `{time}/` folder, the `SKIPPED` line naming the plan log whose target copy emptied the commit, also when the branch deleted it, a glob-named log `dev` deleted removed, or one `dev` changed taken, as a literal path with the other logs and the ledger its name matches kept, a copy that cannot be kept aside refusing with the rebase aborted, sentinel and log written) while another feature's plan log, a plan file on a branch not named `feat/{FID}` or whose `feat/` suffix is not a FID slug, and a code conflict beside them still refuse with the rule named, refuse-before-mutate; idempotent anchor stamp, `--base-ref` override, `bkitVersion` / `bkitLatest` stamped and the visible outdated line written then dropped after an upgrade, the outdated stamp prettier-clean and stable on re-stamp, empty `bkitLatest` when unknown; `--against` skip exits; one `git push`, lease only off `dev`/`main`, `--require-ci`, abort guard + `--open-pr`; a `--require-ci` feature push merging `origin/dev`'s ledger rows first (`mergedDev: true`), pushing as-is when `dev` has not moved or without `--require-ci`, and exiting 11 with nothing pushed on a code conflict; docs-from-dev merge committed as `chore({FID}): merge dev` with no skip token, also when only a ledger outside `docs/` moved, a declared `bkit:generate` run and committed after it (25 when it fails); `sync --merge` (ship Step 4) merging `origin/dev` into the checked-out branch: a clean merge committed with the branch as first parent, `current` when `dev` has not moved with a stale sentinel cleared, uncommitted work carried in its own commit first, a conflicted lockfile taken from `dev`, conflicts outside the ledgers and lockfile left in progress with exit 24 until `git add` and a re-run complete the merge, a failed ledger resolution aborting the merge with the sentinel written (11), `bkit:generate` committed after the merge, `--file` writing one `engine-action` merge row, usage (2) and detached (5) refusals; `regenerate` (ship Steps 3 and 10) committing only the paths `bkit:generate` changed while the run's own uncommitted files stay uncommitted, a rewrite and a delete committed, `--attempt` giving the `fix({FID}): regenerate attempt {N}` subject, `--file` writing one `engine-action` regenerate row, `unchanged` when nothing changed, `undeclared` with no or an empty script, 25 when `bkit:generate` fails or rewrites a file that was already uncommitted, usage (2) for `--attempt=0` and on `dev`; `rebase --file` writing one `engine-action` rebase row for a completed rebase and none for a refused one; `sync-dev` fast-forwarding local `dev` without a checkout, moving the checkout and installing only when on `dev` and `dev` moved (16 on a failed install), listing local-only `dev` commits with the publish command and pushing none (10 on a failed fetch); a refused rebase whose `--abort` fails reports `aborted: false` and `ABORT FAILED`. `bkit branches land`: workflow refusal, stray main-checkout artifacts (17), squash off `origin/dev` → `design DONE` commit pushed + audited + local `dev` fast-forwarded, staged files in the main checkout left staged, local-only `dev` commits left unpushed (`localDev: skipped`), another checked-out branch kept with only the `dev` pointer moved, `dev` moving under the push rebuilt and retried (`pushAttempts: 2`) or exhausted (8, branch kept, throwaway worktree gone), non-doc files refused (17) — a branch carrying unpushed `dev` commits additionally named as such, with the unpushed count and `git push origin dev` —, refused `dev` push → PR shape handing the PR to MCP (80, stage `open`) after pushing the roadmap commit (cloud, and on a laptop from the worktree holding the branch), refused PR merge → `origin/dev` merged into the branch locally and pushed (no server-side update-branch) then merged, a CLOSED PR stopping at once (17), uncommitted files in the feature worktree keeping the worktree and branch (`worktree.reason: uncommitted`), branch work missing from `origin/dev` stopping (18) with branch and worktree kept; `landBackoffMs` schedule (2s doubling, 30s cap, jitter, 3min total); the full local close is also run from the workflow in `close-squash.integration.test.ts`. `scan-diff --since-step=<step> --file --code`: exit 0 whether the subagent committed its fix before `steps finish` or left it for the finish commit, exit 1 when the step changed only logs, and skipping a `build-takeover` row a refused finish wrote after the subagent committed. `scan-diff --disabled-tests`: added disabling markers exit 1 with each hit's `file:line` and test name; no unmatched candidates exits 0 with an empty `disabled`. Exact assertion moves consume each added occurrence once and require unchanged test context across files; rewrites pair only within the same file and test. Unchanged duplicates and unrelated additions cannot conceal removals. Removed assertions retain their original test names; deleted files use old line numbers. Comments, non-assertion deletions and quoted markers in docs or source files are excluded. `notOnDev` keeps a landed branch landed after a later `dev` commit on its file, names only the file whose branch version never reached `dev`, and counts a file the branch deleted as landed when `dev` deleted it and a later commit re-added it. |
 | `commands/land.test.ts` | Unit (boundary: real temp git repos + bare remote) | `pushToDev`, the one routine every `dev` write goes through: commit built in a throwaway `origin/dev` checkout and pushed as `dev`, the main checkout untouched, local-only `dev` commits never pushed, `dev` moving under the push rebuilt and retried or exhausted, any other refusal handed to the caller's `refused` hook with the throwaway checkout still there, fetch failure, a throwing build; the throwaway checkout gone on every path; `landBackoffMs` schedule. |
-| `commands/workflow/skills.test.ts` | Unit (stub skills CLI) | `bkit skills prune`: union of folders and lock keys, never `bkit-*`, whole-name and literal matching, skips with a warning (exit 0) without `.agents/skills.md`, CLI failure and could-not-run warned and listed in `failed` (exit 0). |
+| `commands/workflow/skills.test.ts` | Unit (stub skills CLI) | `bkit skills prune`: union of folders and lock keys, never `bkit-*`, whole-name and literal matching, skips with a warning (exit 0) without `.agents/skills.md`, CLI failure and could-not-run warned and listed in `failed` (exit 0). Historical install shapes, current reads, recommendation resume and prune artifact outcomes. |
 | `commands/workflow/prs.test.ts` | Unit (stub `gh`) | `bkit prs open / probe / merge / verbose-ci / scan-body / cross-check / transport-row`: marker first in every body, open-PR refusal vs reuse, one retry, base read-back, 80 with the printed title / body; probe states; merge (empty body, `--match-head`, `--delete-branch`, exact-match auto-route subject, already-merged skip, `--expect-merged` 7, 80; `--base=refs/heads/main` spellings refused; a base retarget after the merge fails loudly); verbose-ci on / off / no-op / 5 / 80; body-only token scan; fallback-row cross-check; `transport-row --scan` (clean, token recorded then exit 1, unreadable 8, `--cross-check` refusal unrecorded). |
 | `commands/workflow/issues.test.ts` | Unit | `bkit issues text / labels / comment`: generated drop before the last-marker cut, oldest-first sort; phase vs additive label arithmetic, `merged` clears `bkit:failed`, board payloads from `bkit.tracker.github.project`; comment bodies, defused cut marker, fenced stderr, `--error-file`, `comment --report` posting from an audit report. Never shells out, because tracker writes stay on MCP. |
 | `commands/workflow/runs.test.ts` | Unit (`tests/fixtures/gh/` stub, stub `gh`) | `bkit runs gate / mirror / wait / dispatch / revalidate / context / declared` — see § Ship merge-gate. Locate: a CI selection keeps the failed job names in `failedJobs`, capstone left out. Gate `--pr` / `--squash-of` heads, title skip token (18), `--snapshot` written before deciding, `--record` refusal / `ship-merge-ci` rows (none while CI is missing or still running), unreadable PR (20); revalidate with no head move, unreadable PR (1), 80, bad `--reason`; auto context BRIEF / CI_DEV (slug refused, 9) / CI (marker, branch fallback, not open 7, no run 8, unknown phase 3, 80); dispatch `--file` / `--step` row + close transport. |
 | `commands/workflow/ledgers.test.ts` | Unit (boundary: real temp git repo) | `bkit ledgers commit / union / only-bookkeeping / findings` (`findings` prints an audit report's totals and ledger rows): a `--month` that is not six digits or a `--fid` that is not a lowercase slug exits 2 naming the flag and stages nothing, a tracked `*.bkit-lock` that was deleted is committed as a deletion unless the run's shared-checkout record lists it, while an untracked or changed one never is, allow-list per scope, unmatched glob never aborts, empty pathspec refused (exit 6), staging failure no false success, `--squash-of`, `--only-if-dirty-tracked`; union append-only, never `.bkit/issues.jsonl`; carry-forward range check; `append` mints a non-round `ts` and fills `schema` / `repo` / `bkit.version`, fills `firstTs` / `updates` from the entry's earlier rows (across calls, within one batch, after compaction; supplied values replaced; none on other kinds), keeps a row's own `repo`, writes `status: "OPEN"` on a friction, deferral or failure row that gives none and keeps a given `status`, `query --status=OPEN` returns a friction, deferral or failure winner that has no `status` as stored, takes `compliance` / `counter` / `outcome` with `--ledger=stats`, refuses a supplied `ts` / `schema` / `bkit`, a flat top-level field `by` holds, a wrong kind, an invalid row, an empty rows file, an unlisted writer and the `issues` ledger, writing nothing on refusal; `check` passes when every `**Ledger rows:**` key has a `decision` / `deferral` row or the line reads `None`, and exits 11 naming keys with no row (a `knowledge` row does not count), on a missing line or an unfilled one. `triage --fid= --plan=`: a `low-severity` deferral stays `Exempt`, another feature's rows and a FID with no row print and write nothing, an unjustified row prints its `bucket` and appends one same-`key` `unjustified` / `TRIAGED` row with a minted `ts`, a row whose only declaration is itself stays `Lazy`, a `CLOSED` row stays `Exempt` with no test result and no write, an already-adjudicated `unjustified` row reports `Lazy` (never `Exempt`) and writes nothing on a re-run; a plan with no task blocks exits 1 with the no-markers reason, and a plan whose task blocks do not parse exits 2 naming the line, both writing nothing. `compact`: every keyed ledger by default with per-ledger counts, `--ledger` narrows, `--dry-run` writes nothing, a second run changes nothing, an unknown `--ledger` exits 2. |
-| `commands/workflow/context.test.ts` | Unit (boundary: real `bash` for blocks, real temp git repos for `diff`) | `bkit context clamp / clamp-log / ledger-scan / diff / brief / list-blocks / run-block / finalise` (`fetch` in `context-fetch.test.ts`): both profiles read against the clamped file, in-place loss markers, ceiling; ranked ledger scan; `diff` writes `{base}...HEAD` without `docs/plans/**` with `--numstat` totals, `--base` narrows to a group's start sha (a `build-group-start` row's `parentSha` via `status route`), unknown base exits 5 and writes nothing, empty range writes a one-line note, past the 10000-line guard a `partial diff coverage` first line + `--stat` + the largest files first cut to 500 lines each, `topFiles` / `totalLines` ceiling, record in the clamp log; `brief` `--next` picks the first group with an open task (none open: nothing written, `group: null`), leaves out a task with a `DONE — TASK N` log line, carries one-line summaries of earlier `DEPENDS ON` tasks, the note file under Deviations, the reds already recorded, the Reuse Inventory rows and Architecture entries naming the open tasks' files (past the 8 KB work cap left out and counted), prints only path / size / group / tasks / `workBytes` / `workCap`, an unknown group exits 2; block parsing by ordinal; fence written byte-for-byte, clamp inside the fence; finalise verdict / contexts / records; `finalise --record` writes + commits the `context-fetch` row and prints the comment (`--file` required). |
+| `commands/workflow/context.test.ts` | Unit (boundary: real `bash` for blocks, real temp git repos for `diff`) | `bkit context clamp / clamp-log / ledger-scan / diff / brief / list-blocks / run-block / finalise` (`fetch` in `context-fetch.test.ts`): both profiles read against the clamped file, in-place loss markers, ceiling; ranked ledger scan; `diff` writes `{base}...HEAD` without `docs/plans/**` with `--numstat` totals, `--base` narrows to a group's start sha (a `build-group-start` row's `parentSha` via `status route`), unknown base exits 5 and writes nothing, empty range writes a one-line note, past the 10000-line guard a `partial diff coverage` first line + `--stat` + the largest files first cut to 500 lines each, `topFiles` / `totalLines` ceiling, record in the clamp log; `brief` `--next` picks the first group with an open task (none open: nothing written, `group: null`), leaves out a task with a `DONE — TASK N` log line, carries one-line summaries of earlier `DEPENDS ON` tasks, the note file under Deviations, the reds already recorded, the Reuse Inventory rows and Architecture entries naming the open tasks' files (past the 8 KB work cap left out and counted), prints only path / size / group / tasks / `workBytes` / `workCap`, an unknown group exits 2; block parsing by ordinal; fence written byte-for-byte, clamp inside the fence; finalise verdict / contexts / records; `finalise --record` writes + commits the `context-fetch` row and prints the comment (`--file` required). Validated per-group skills reach code and test briefs outside workBytes and appear in JSON output. |
 | `commands/workflow/roadmap.test.ts` | Unit (real fixture ledgers, real git remote for `mirror`) | `bkit roadmap fold`: ledger projection, deterministic regenerate, `ABANDONED` hidden, fail-open on malformed / absent ledger and unwritable board, consumer text preserved, notes blocks, `## Shipped` cap, marker self-heal. `feature --strict` (exit 1 when not appended); `feature` fills `firstTs` / `updates` from the same-identity rows. `mirror`: worktree row then the same row committed in a throwaway `origin/dev` checkout and pushed as `dev`, skipped only on `dev`, a refused push never fails the close. |
 | `.bkit/core/engine/ledgers/migrate.test.ts` | Unit | Ledger rows without `schema` rewritten through `normalize` (idempotent; malformed, non-object, blank and schema lines kept byte-for-byte; CRLF and missing final newline kept; an old line whose rewrite the file holds dropped, repeated old lines with none kept); `migrateLedgers` rewrites in place via temp file, dry run counts only, missing ledgers skipped; `isSchemaLedger` covers every ledger. |
 | `.bkit/core/engine/ledgers/compact.test.ts` | Unit | Keyed-ledger compaction: superseded rows dropped, winner kept in place (equal `ts` → later line); fold unchanged apart from `firstTs` / `updates`; winners stamped `firstTs` / `updates` right after `ts`, stale values corrected; idempotent; malformed, non-object, blank, keyless and other-kind lines kept byte-for-byte; CRLF and missing final newline kept; union-resurrected rows dropped again with the count kept; parallel same-key updates both counted; same-`ts` copies counted once; old-shape rows folded by identity; `compactLedgers` writes via temp file, dry run counts only, an already-compact or missing ledger untouched. |
@@ -1007,7 +1007,7 @@ Tests that compare against text an older bkit shipped read it from `tests/fixtur
 | `commands/ci/ci.test.ts` | Unit + real `slop-scan` | With stale origin/dev, a real default workflow gate excludes inherited findings at the run start while rejecting a feature finding; both runners reject uncommitted feature findings when the inferred start equals HEAD, while explicit flag, bare and inherited bases and clean trees retain the HEAD shortcut. An inferred marker must match the selected base. `bkit ci slop`: net-finding / net-score gate, net-new / worsened findings named (line-shift pairs dropped), base resolution (`--base`, bare argument, `$SLOP_BASE_REF`, merge-base fallbacks, skip when absent or HEAD), slop-scan could-not-run vs failed, base worktree removed on SIGTERM. `bkit ci prose` (fake vale): glob selection, vale exit mapping, fail when Vale/styles are unavailable; skip a valid empty file selection, write-good restore from the main worktree else `vale sync`. `bkit ci skip-token`: token in subject or body, `--ref`, unreadable commit. `bkit ci min-push`: the floor (`docs/plans/**`, `docs/audits/**`, `minPushPaths`, `ciSkipPaths`), every `--ref` checked, and the audit-template exception: accepted only when the text through `<!-- bkit:end -->` is unchanged; a new, deleted or renamed template, a second marker, `bkit-plan.md` or a nested template is refused; `--update` logs an accepted template once. `--target=main`: measured from the merge-base with `refs/remotes/origin/main`, so a local branch or tag named `origin/main` does not move the base; refuses a `docs/audits/**` file (a non-ASCII name too) or a changed audit-template project section, even when `minPushPaths` matches or the change is already on `origin/dev`; a template whose managed block does not parse (no markers, a second `<!-- bkit:end -->`, CRLF, new to `main` below a duplicated end marker) counts its whole text as project text, and one that parses at both sides is compared by its project section only; the refused files go in `audit`, `outside` keeps the files no min-push path matches, and stderr carries the dev-only sentence on an audit refusal only; a plans-only range is accepted, and a range that looks empty against `origin/dev` gets the same answer as without `--target` and names no audit file; exits 7 when `refs/remotes/origin/main` does not resolve or a changed template cannot be read at the pushed commit; without `--target` an audit-only range stays a min push. |
 | `commands/setup/setup.test.ts` | Unit (stub `gh`) | `bkit setup protect-main`: policy payload requiring `bkit.testing.ciCapstone`, pre-flight on the CI workflow and job name, `--dry-run`, `--print`, unauthenticated vs missing `gh`. |
 | `.bkit/core/engine/shared/settings.test.ts`, `json.test.ts`, `package-json.test.ts`, `package-manager.test.ts`, `timeouts.test.ts`, `egress.test.ts`, `branches.test.ts` | Unit | `package.json` `bkit` settings with per-key defaults (`testing.ciWorkflow`, `testing.ciCapstone`, `testing.ciGenerated` and `ciGeneratedSteps` = `CI_GENERATED_FLOOR` plus the key, `workflows.worktree.copy` / `install`, ask points (`ask` and limit per point, bad values falling back), tracker, board, required lanes, OpenCode providers, cloud variant, dependency-updater opt-out, which of tracker / cloud variant were explicitly set, an unknown tracker value kept as written); `package.json` edits; `parseJson` / `readJsonFile` (not JSON, a missing file and a directory all give `{ ok: false }`, never a throw); the installing-version reader (`readInstallingVersion`: the package's own version, and a throw naming the file when `package.json` is missing, not a JSON object, or lacks a non-empty string `version`); package-manager commands and could-not-run codes; the `TIMEOUTS` table; egress registry shape (bare lowercase hostnames, no duplicates, provider key placeholders); shared-branch rule (`isSharedBranch` true for `dev` / `main` only, false for look-alikes and the empty string); `workflows.build.publish` (default `true`, an explicit `local: false`, `remote: false` coerced to `true`, every invalid key listed, a non-object block reported). |
-| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four fix-loop `status route` sites (without `--require=strategy`), each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. |
+| `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` | Unit (markdown-invariant) | Shapes commands and routes depend on: one bkit lookup per workflow held as `{BKIT}`, Step 1 prompt file + `fids parse --prompt-file` + `fids resolve` + gated FID / lock in every phase workflow, `status resume` Resume and build's `openDecision` (a red gate re-run taken from `gateRerun` and `rerunFrom`, with no `GATE_RERUN` in `bkit-build.md`), build Decision Pause `Fix now` (a challenge task rewritten in place to the owner's direction, a hard blocker with no direction asked again, each `Fix now` item's `--fix-task` recorded before `tests plan-check`, `bkit-build` recording owner answers with one `decisions apply` call and routing a resumed pause with no question to `decisions check`, no workflow naming the engine decision file or the build reason file or passing the owner's words in `--reason`, no second acceptance on a reopened `DECIDED` / `ASSUMED` pause, a verify or holistic pause routed `continue` ahead of the re-runs only through `decisions skip` (holistic through `tasks tick --decision` without `--group` before the decision row, then Step 11; verify through `tasks tick --decision` before the decision row, a non-zero exit to the Failure Path, then Step 7; both `VERIFY_GAPS` lists titling items `Task {N}`), the **Owner decisions** contract naming the task block), ship `fids plans`, plan `fids design` with files, pre-worktree commit `--root`, one `workflows fail` per Failure Path (error via `--error-file` to `{workflow}-error.md` in the log folder, stderr file limited to the last 20 lines, no heredoc in any prompt or workflow, no `{OUTBOX}/*-result.json`, `--result-file`, `decision-items.json` or `decisions compose`), design / plan / build / debug keep the record through one `handover --push --worktree="{WORKTREE_PATH}"` skipped without a worktree, and ship `--flush`, build and debug gate logs written by `tests run --artifact` with failures from the engine's count, the committed test log and Step 13 reading it, challenge attempt via `--attempt-of`, PR URL in `artifacts`, the exit 5 / 6 re-ask Finish line and no `steps verdict`, the four fix-loop `status route` sites (without `--require=strategy`), each holding `repeatTests` and passing `Repeat tests` to its agent, with the gaps-remediate and failure-diagnose prompts enforcing the retry + `BLOCKED —` rule, auto's single `runs context`, a fresh `context diff` file written right before each agent that reads the diff, debug Step 1 decided by one `status route --prompt-file`, ship `runs gate --squash-of` / `branches sync-dev` / skill prune / `runs revalidate` / `prs merge` / `workflows close --flush` removing the worktree then returning to `{REPO_ROOT}`, design / plan close through `promote` → `land` → `links`, Locks lines without a lock-age wait, issue-less runs (no Step 1 STOP on a missing issue, the true-block `fids parse` Route with its exit 3 STOP for a non-slug branch, the `base.ref` = `dev` assert on every MCP merge fallback, every issue-tied call behind `**Skip if** ISSUE_ID empty`, `fids resolve` / `steps gate` carrying `--issue`, kill-switch checks skipped) and debug on `dev` (`{BASE_FLAG}` on every `context diff` and non-marker `branches scan-diff` line, `--base={startSha}` in place on dev and empty otherwise, the no-leak scan taking `{NOLEAK_BASE}` (`--base={startSha}` in place on dev, else `--base=origin/dev`), the build migration scan and the ship `context diff` lines passing `--base=origin/dev`, no push in Steps 9 / 10, the `EXIT_FOREIGN_PATH` stop-and-ask); plan's single review round (two reviewers + scope check), `tests plan-check --existence=refuse` after every plan-writing step, build Decision Pause `Fix now` and Step 8 sub-step 7 passing `--no-packing` while build Step 4 and `bkit-plan.md` omit it, no workflow naming a removed plan flag; build Branch Sync merging its docs, Plan Convert checking the plan, converting one with no task markers and checking again, Step 7 taking the next group's brief, Step 8 verifying the group's own diff; build Step 10 routing a red holistic gate to the holistic fix round with a `Holistic gate` Context line, a holistic pause with a red gate asking the loop question and never routing `continue`, the Decision Pause reading the holistic gate log for the base check, and no `cleanBase` or `HOLISTIC_BASE`; build Step 11 running `challenge gate` before the reviewers; build publish ending (`publish` resolved through `status route`, re-derived on resume, the non-LOCAL coercion warning, a held close skipping push / PR / CI and appending the held roadmap row, the `publish=true` close path kept, Gate 15 conditional, only the close gate on the held path, no push on a held or pre-publish Failure Path and Decision Pause); the build challenge (Step 11 holding the merge's trend and overflow locations for the Decision Pause, which asks about each task on a `stuck` or `worse` trend and recommends `Fix now` for every CRITICAL or HIGH task; each challenge prompt's output task block parsing with a `Goal` mark; plan conversion creating every goal section the reviewers judge against). Build's Decision Pause delegates routing, grants and ticking to `decisions route` (no prose route table, `decisions skip`, `tasks tick` or `--source-changed`; fewer condition lines than 72 and 76); Debug's Loop Question calls `decisions counts --loop`; Resume reads `verificationRecovery` before any open-decision branch. Build skill mapping/read logs, Gate 6 mapping, holistic skill input and two ship summary calls. |
 | `.bkit/core/engine/audits/workflows/local-gate-audit.test.ts` | Unit (markdown-invariant) | Local gates in workflows and prompts: a build close push retry that repeats no `workflows close`, no toolchain command inlined, every call site dispatching through a gate install seeds, workflows running gates only through `bkit tests run`, every `tests run`, `bkit tests changed` and `branches push` site (a Context command included) re-run on exit 81, the deepest declared gate tried first; only the migration scan names `origin/dev`; Step 8's group gate and the remediate `Group gate` command testing from `GROUP_BASE` (re-derived first) and `--since-pass-of` the group gate and its fix run, the fix command writing `build-group-gate-{GROUP}-fix` rows; Step 10's holistic gate on every round from `--since-pass-of=build-holistic-gate,build-holistic-gate-fix` with `--changed-since=feature-base`, the `Holistic gate` command writing `build-holistic-gate-fix` rows, the holistic verifier running no tests and taking no `Test base`, the holistic remediate prompt running the `Holistic gate` command until exit 0 and again on exit 81; the soak prompt running the changed-files gate. |
 | `.bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts` | Unit (real `bash` / `zsh`) | Every fenced shell block in `.bkit/core/workflows/*.md`, placeholders replaced, parses under `bash -n` and `zsh -n` (zsh half skipped when zsh is absent). |
 | `.bkit/core/engine/audits/templates/template-ci-yml.test.ts` | Unit (YAML via the `yaml` devDependency; `tests/fixtures/gh/` stub) | The template `bkit-ci.yml`, placeholders filled, parses as YAML with the capstone needing every other job, passes actionlint (skipped when absent); `bkit runs gate` finds the capstone among the template's job names and refuses when it fails; in both the repo and the template workflow, `Check Capability Register` runs on `pull_request` (no event filter on its step or job `if:`, `pull_request` in `on:`). |
diff --git a/scripts/gate/bkit-text-ceiling.json b/scripts/gate/bkit-text-ceiling.json
index 3c4854693..618d2bc66 100644
--- a/scripts/gate/bkit-text-ceiling.json
+++ b/scripts/gate/bkit-text-ceiling.json
@@ -8,7 +8,7 @@
     "reason": "#1238 plan and design reviews on shared findings engine"
   },
   "workflows": {
-    "ceiling": 58512,
-    "reason": "#1238 task 21 quotes the design spike evidence file (+5 words)"
+    "ceiling": 58541,
+    "reason": "#1127 maps skills to build groups and reports ship recommendations before pruning"
   }
 }
