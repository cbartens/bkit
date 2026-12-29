diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
index a0fda37d7..06c838a8e 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
@@ -107,7 +107,7 @@ tools:
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
    - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a gap's fix edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
index 0bd42064d..a84771421 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tasks.md
@@ -102,7 +102,7 @@ tools:
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
    - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a task edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
    - `Reword` → implement the task at the current paths.
diff --git a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
index 45c500ced..cc3f8dcb8 100644
--- a/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
+++ b/.agents/plugins/bkit/agents/bkit-build-plan-tests.md
@@ -92,7 +92,7 @@ tools:
    - Use the exact import path, symbol names and signatures from `CREATE`, `UPDATE` and `DONE WHEN`; the code step builds to them.
    - For each checked or faked value, read its producer where it exists and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`; mismatched fakes hide real failures.
    - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
+   - **If** a test creates or edits a sensitive file without ticked `Breaking Changes confirmed` and the plan's `Sensitive-file changes` line naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
      - **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index d5f8e744f..89cb6616c 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -66,13 +66,14 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
-    4. Route on `status resume`:
+    4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
+    5. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
-       - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+       - **If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
@@ -208,7 +209,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      Recommended: A) {name} — step {n}: {reason}
      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
      ```
-     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+     A hard blocker has `Recommended: none — {why}` (no step decides it) and `Default if unanswered:` saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 
    Items:
    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
@@ -313,8 +314,8 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
        - Keep it open; Step 7 builds it.
-     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 9f88e5c41..40c009e87 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -67,13 +67,14 @@ description: "Build Feature — Autonomous implementation (Codex)"
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
-    4. Route on `status resume`:
+    4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
+    5. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
-       - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+       - **If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
@@ -209,7 +210,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      Recommended: A) {name} — step {n}: {reason}
      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
      ```
-     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+     A hard blocker has `Recommended: none — {why}` (no step decides it) and `Default if unanswered:` saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 
    Items:
    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
@@ -314,8 +315,8 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
        - Keep it open; Step 7 builds it.
-     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
diff --git a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
index 966069fb7..0cbd75b56 100644
--- a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
+++ b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
@@ -751,4 +751,83 @@ describe("the Sensitive files rule with PLAN_REVIEW owner approval", () => {
       expect(prompt, `${name}: preserves Fix now by owner route`).toMatch(/`Fix now` by `owner`/);
     }
   });
+
+  it("build execution prompts require confirmed Sensitive-file changes or owner decision approval", () => {
+    for (const name of [
+      "bkit-build-plan-tasks",
+      "bkit-build-plan-tests",
+      "bkit-build-plan-gaps-remediate",
+    ]) {
+      const line = lineWith(read(`prompts/${name}.md`), "not named in the plan", name);
+      const arrow = line.indexOf("→");
+      expect(arrow, `${name}: has a conditional branch`).toBeGreaterThan(-1);
+      const condition = line.slice(0, arrow);
+      const proceed = line.slice(arrow);
+      expect(
+        condition,
+        `${name}: requires Breaking Changes confirmed before trusting the plan's Sensitive-file changes line`,
+      ).toMatch(/Breaking Changes confirmed/i);
+      expect(proceed, `${name}: checks bkit decisions answers`).toContain(
+        "`bkit decisions answers`",
+      );
+      expect(proceed, `${name}: requires owner PLAN_REVIEW Accept with approvedSensitive`).toMatch(
+        /owner[^.\n]*PLAN_REVIEW[^.\n]*Accept[^.\n]*approvedSensitive/i,
+      );
+      expect(proceed, `${name}: preserves owner Fix now route`).toMatch(/Fix now/i);
+    }
+  });
+
+  it("build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW", () => {
+    const build = read("workflows/bkit-build.md");
+    const openStart = build.indexOf("- **Open decision:**");
+    const gateRerunStart = build.indexOf("- **Gate rerun:**", openStart);
+    expect(openStart, "bkit-build.md has Open decision").toBeGreaterThan(-1);
+    expect(gateRerunStart, "bkit-build.md has Gate rerun after Open decision").toBeGreaterThan(
+      openStart,
+    );
+    const openDecisionBlock = build.slice(openStart, gateRerunStart);
+
+    expect(
+      openDecisionBlock,
+      "Open decision handles from = plan before rewriting questions = 0",
+    ).toMatch(/`from`\s*=\s*`plan`/);
+    expect(openDecisionBlock, "Open decision re-runs plans summary").toMatch(/plans summary/i);
+    expect(openDecisionBlock, "Open decision restores SENSITIVE_CHANGES").toContain(
+      "SENSITIVE_CHANGES",
+    );
+    expect(openDecisionBlock, "Open decision restores SENSITIVE_CONFIRMED").toContain(
+      "SENSITIVE_CONFIRMED",
+    );
+    expect(openDecisionBlock, "Open decision restores CHECK_FIRST").toContain("CHECK_FIRST");
+    const restoreAt = openDecisionBlock.indexOf("SENSITIVE_CHANGES");
+    const rewriteAt = openDecisionBlock.indexOf("**Decision Pause** step 2's question form");
+    expect(
+      rewriteAt,
+      "Open decision rewrites with Decision Pause step 2's question form",
+    ).toBeGreaterThan(-1);
+    expect(
+      restoreAt,
+      "Open decision restores SENSITIVE_CHANGES before the questions = 0 rewrite",
+    ).toBeLessThan(rewriteAt);
+  });
+
+  it("build prompts require owner confirmation before trusting the plan Sensitive-file changes line", () => {
+    for (const name of [
+      "bkit-build-plan-tasks",
+      "bkit-build-plan-tests",
+      "bkit-build-plan-gaps-remediate",
+    ]) {
+      const line = lineWith(read(`prompts/${name}.md`), "not named in the plan", name);
+      const condition = line.slice(0, line.indexOf("→"));
+      expect(
+        condition,
+        `${name}: does not trust an unconfirmed plan Sensitive-file changes line`,
+      ).toMatch(/Breaking Changes confirmed/i);
+      expect(
+        line,
+        `${name}: verifies owner PLAN_REVIEW Accept approvedSensitive via bkit decisions answers`,
+      ).toContain("approvedSensitive");
+      expect(line, `${name}: checks bkit decisions answers`).toContain("`bkit decisions answers`");
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/context.test.ts b/.bkit/core/engine/commands/workflow/context.test.ts
index ea07935d2..0991db666 100644
--- a/.bkit/core/engine/commands/workflow/context.test.ts
+++ b/.bkit/core/engine/commands/workflow/context.test.ts
@@ -2896,6 +2896,103 @@ describe("bkit context brief", () => {
     expect(inlineAdjacentBeforeWork).not.toContain("Breaking Changes confirmed");
   });
 
+  it("brief omits Sensitive-file changes when Breaking Changes confirmed is unticked", async () => {
+    const unticked = setupWithTests("sensitive-unticked");
+    const untickedSection = [
+      "## 👤 ⚠️ Breaking Changes & Naming Review",
+      "",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml`: add cache step",
+      "",
+      "### 👤 ✅ Human Confirmation",
+      "",
+      "- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.",
+      "",
+      "## Agent Execution Runbook",
+    ].join("\n");
+    fs.writeFileSync(
+      unticked.plan,
+      read(unticked.plan).replace("## Agent Execution Runbook", untickedSection),
+    );
+
+    for (const extra of [[], ["--tests-only"]]) {
+      const r = await run(
+        ["brief", `--plan=${unticked.plan}`, "--group=2", `--dir=${unticked.logs}`, ...extra],
+        unticked.dir,
+      );
+      expect(r.code).toBe(0);
+      const beforeWork = read(r.json.artifact).split("## The work")[0]!;
+      expect(beforeWork).not.toContain("### Sensitive-file changes");
+      expect(beforeWork).not.toContain(".github/workflows/ci.yml");
+    }
+
+    const noCheckbox = setupWithTests("sensitive-no-checkbox");
+    const noCheckboxSection = [
+      "## 👤 ⚠️ Breaking Changes & Naming Review",
+      "",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml`: add cache step",
+      "",
+      "## Agent Execution Runbook",
+    ].join("\n");
+    fs.writeFileSync(
+      noCheckbox.plan,
+      read(noCheckbox.plan).replace("## Agent Execution Runbook", noCheckboxSection),
+    );
+    const rNoBox = await run(
+      ["brief", `--plan=${noCheckbox.plan}`, "--group=2", `--dir=${noCheckbox.logs}`],
+      noCheckbox.dir,
+    );
+    expect(rNoBox.code).toBe(0);
+    const noBoxBeforeWork = read(rNoBox.json.artifact).split("## The work")[0]!;
+    expect(noBoxBeforeWork).not.toContain("### Sensitive-file changes");
+    expect(noBoxBeforeWork).not.toContain(".github/workflows/ci.yml");
+  });
+
+  it("briefText withholds unconfirmed non-None Sensitive-file changes when Breaking Changes confirmed is unticked", async () => {
+    const unticked = setup("sensitive-unconfirmed-withheld");
+    const untickedSection = [
+      "## 👤 ⚠️ Breaking Changes & Naming Review",
+      "",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml`: add deploy job",
+      "",
+      "### 👤 ✅ Human Confirmation",
+      "",
+      "- [ ] **Breaking Changes confirmed:** I have reviewed every breaking change, naming decision and sensitive-file change above.",
+      "",
+      "## Agent Execution Runbook",
+    ].join("\n");
+    fs.writeFileSync(
+      unticked.plan,
+      read(unticked.plan).replace("## Agent Execution Runbook", untickedSection),
+    );
+    const rUnticked = await run(
+      ["brief", `--plan=${unticked.plan}`, "--group=2", `--dir=${unticked.logs}`],
+      unticked.dir,
+    );
+    expect(rUnticked.code).toBe(0);
+    const untickedBeforeWork = read(rUnticked.json.artifact).split("## The work")[0]!;
+    expect(untickedBeforeWork).not.toContain("### Sensitive-file changes");
+    expect(untickedBeforeWork).not.toContain(".github/workflows/ci.yml");
+
+    const ticked = setup("sensitive-confirmed-included");
+    const tickedSection = untickedSection.replace(
+      "- [ ] **Breaking Changes confirmed:**",
+      "- [x] **Breaking Changes confirmed:**",
+    );
+    fs.writeFileSync(
+      ticked.plan,
+      read(ticked.plan).replace("## Agent Execution Runbook", tickedSection),
+    );
+    const rTicked = await run(
+      ["brief", `--plan=${ticked.plan}`, "--group=2", `--dir=${ticked.logs}`],
+      ticked.dir,
+    );
+    expect(rTicked.code).toBe(0);
+    const tickedBeforeWork = read(rTicked.json.artifact).split("## The work")[0]!;
+    expect(tickedBeforeWork).toContain("### Sensitive-file changes");
+    expect(tickedBeforeWork).toContain(".github/workflows/ci.yml");
+  });
+
   it("brief refuses a group the plan does not have", async () => {
     const { dir, plan, logs } = setup("nogroup");
     const r = await run(["brief", `--plan=${plan}`, "--group=9", `--dir=${logs}`], dir);
diff --git a/.bkit/core/engine/commands/workflow/context.ts b/.bkit/core/engine/commands/workflow/context.ts
index 4a53d35b9..d172eb65b 100644
--- a/.bkit/core/engine/commands/workflow/context.ts
+++ b/.bkit/core/engine/commands/workflow/context.ts
@@ -2608,48 +2608,145 @@ function loggedDone(dir: string): Set<number> {
 const INVENTORY_SECTION = "Reuse Inventory";
 const ARCHITECTURE_SECTION = "Architecture & Component Changes";
 const DOCUMENTATION_SECTION = "Documentation Updates";
-const BREAKING_SECTION = "Breaking Changes & Naming Review";
-const SENSITIVE_LABEL = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*(.*)$/;
+const BREAKING_HEADING = /^breaking changes\b/i;
+const HUMAN_CONFIRMATION_HEADING = /^human confirmation\b/i;
+const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirmed\b/i;
+const SENSITIVE_LABEL =
+  /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)(.*)$/i;
+const SENSITIVE_NONE_INLINE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
+const CHECKBOX_LINE = /^\s*[-*]\s+\[[ xX]\]/;
 
 /**
- * The plan's `**Sensitive-file changes:**` entry from `Breaking Changes & Naming Review`,
- * stopping before any subheading (such as `Human Confirmation`) or horizontal rule.
+ * Strips fenced code blocks and HTML comments from `lines`, returning the
+ * non-comment, non-fenced text of each line (blank string for skipped lines).
  */
-export function sensitiveFileChanges(lines: string[]): string | undefined {
-  const body = planSection(lines, BREAKING_SECTION);
-  if (body === undefined) return undefined;
-  const sectionLines = body.split("\n");
+function stripFencesAndComments(lines: readonly string[]): string[] {
+  const out: string[] = [];
   let fence = false;
+  let inComment = false;
+  for (const raw of lines) {
+    if (!inComment && /^\s*(`{3,}|~{3,})/.test(raw)) {
+      fence = !fence;
+      out.push("");
+      continue;
+    }
+    if (fence) {
+      out.push("");
+      continue;
+    }
+    let line = raw;
+    if (inComment) {
+      const end = line.indexOf("-->");
+      if (end < 0) {
+        out.push("");
+        continue;
+      }
+      line = line.slice(end + 3);
+      inComment = false;
+    }
+    line = line.replace(/<!--[\s\S]*?-->/g, "");
+    const open = line.indexOf("<!--");
+    if (open >= 0) {
+      line = line.slice(0, open);
+      inComment = true;
+    }
+    out.push(line);
+  }
+  return out;
+}
+
+/**
+ * Lines inside the first `## Breaking Changes...` / `### Breaking Changes...`
+ * section (outside code fences and HTML comments), up to the next heading of
+ * the same or higher level.
+ */
+function breakingChangesLines(lines: readonly string[]): string[] | undefined {
+  const clean = stripFencesAndComments(lines);
   let start = -1;
-  let inline = "";
-  for (let i = 0; i < sectionLines.length; i++) {
-    const line = sectionLines[i]!;
-    if (/^\s*(`{3,}|~{3,})/.test(line)) fence = !fence;
-    if (fence) continue;
-    if (/^#{1,6}\s+/.test(line) || /^\s*---+\s*$/.test(line)) break;
-    const m = SENSITIVE_LABEL.exec(line.trim());
-    if (m !== null) {
-      start = i;
-      inline = m[1]!.trim();
+  let level = 0;
+  for (let i = 0; i < clean.length; i++) {
+    const m = /^(#{2,3})\s+(.*?)\s*$/.exec(clean[i]!);
+    if (m === null) continue;
+    if (BREAKING_HEADING.test(headingText(m[2]!))) {
+      start = i + 1;
+      level = m[1]!.length;
       break;
     }
   }
   if (start < 0) return undefined;
-  const startIsBullet = /^[-*]\s+/.test(sectionLines[start]!.trimStart());
-  const collected = [sectionLines[start]!];
-  let sawContent = inline.length > 0;
-  for (let i = start + 1; i < sectionLines.length; i++) {
+  const result: string[] = [];
+  for (let i = start; i < clean.length; i++) {
+    const h = /^(#{1,6})\s+/.exec(clean[i]!);
+    if (h !== null && h[1]!.length <= level) break;
+    result.push(clean[i]!);
+  }
+  return result;
+}
+
+/** True when the plan's `Breaking Changes` section has a ticked `Breaking Changes confirmed` box. */
+export function isBreakingChangesConfirmed(lines: readonly string[]): boolean {
+  const section = breakingChangesLines(lines);
+  if (section === undefined) return false;
+  return section.some((line) => BREAKING_CONFIRMED_BOX.test(line.trim()));
+}
+
+/**
+ * The plan's `Sensitive-file changes:` entries from `Breaking Changes` (matching
+ * `/^breaking changes\b/i` and skipping fenced code blocks and HTML comments),
+ * collecting all entries before `Human Confirmation`.
+ */
+export function sensitiveFileChanges(lines: readonly string[]): string | undefined {
+  const sectionLines = breakingChangesLines(lines);
+  if (sectionLines === undefined) return undefined;
+  const blocks: string[] = [];
+  let i = 0;
+  while (i < sectionLines.length) {
     const line = sectionLines[i]!;
-    if (/^#{1,6}\s+/.test(line) || /^\s*---+\s*$/.test(line)) break;
-    if (line.trim() === "") {
-      if (sawContent) break;
+    const h = /^(#{1,6})\s+(.*)$/.exec(line);
+    if (h !== null && HUMAN_CONFIRMATION_HEADING.test(headingText(h[2]!))) break;
+    const m = SENSITIVE_LABEL.exec(line.trim());
+    if (m === null) {
+      i++;
       continue;
     }
-    if ((startIsBullet || inline.length > 0) && /^[-*]\s+/.test(line)) break;
-    collected.push(line);
-    sawContent = true;
+    const inline = m[1]!.trim();
+    const startIsBullet = /^[-*]\s+/.test(line.trimStart());
+    const inlineIsNone = inline.length > 0 && SENSITIVE_NONE_INLINE.test(inline);
+    const collected = [line];
+    let sawContent = inline.length > 0;
+    let j = i + 1;
+    while (j < sectionLines.length) {
+      const next = sectionLines[j]!;
+      if (/^#{1,6}\s+/.test(next) || /^\s*---+\s*$/.test(next)) break;
+      if (CHECKBOX_LINE.test(next)) break;
+      if (SENSITIVE_LABEL.test(next.trim())) break;
+      if (next.trim() === "") {
+        if (!sawContent) {
+          j++;
+          continue;
+        }
+        let k = j + 1;
+        while (k < sectionLines.length && sectionLines[k]!.trim() === "") k++;
+        const peek = k < sectionLines.length ? sectionLines[k]! : "";
+        const isLooseBullet = startIsBullet
+          ? /^\s+[-*]\s+/.test(peek) && !CHECKBOX_LINE.test(peek)
+          : /^[-*]\s+/.test(peek.trimStart()) && !CHECKBOX_LINE.test(peek);
+        if (isLooseBullet && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
+          j++;
+          continue;
+        }
+        break;
+      }
+      if (startIsBullet && /^[-*]\s+/.test(next)) break;
+      if (inlineIsNone && /^[-*]\s+/.test(next.trimStart())) break;
+      collected.push(next);
+      sawContent = true;
+      j++;
+    }
+    blocks.push(collected.join("\n").trim());
+    i = j;
   }
-  return collected.join("\n").trim();
+  return blocks.length > 0 ? blocks.join("\n") : undefined;
 }
 
 /** Backticked repo-relative paths in `text`, normalised. */
@@ -2863,7 +2960,7 @@ export function briefText(o: BriefInput): { text: string; workBytes: number } {
     const body = planSection(lines, name);
     if (body !== undefined && body !== "") out.push(`### ${name}`, "", body, "");
   }
-  const sensitive = sensitiveFileChanges(lines);
+  const sensitive = isBreakingChangesConfirmed(lines) ? sensitiveFileChanges(lines) : undefined;
   if (sensitive !== undefined) out.push("### Sensitive-file changes", "", sensitive, "");
 
   const isSkipped = (t: PlanTaskBlock) => !o.isDone(t) && (o.skipped?.has(t.task) ?? false);
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index bcc2274f3..414f808b3 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -8632,4 +8632,109 @@ describe("PLAN_REVIEW sensitive-file authorization", () => {
     expect(managerAnswers.code, managerAnswers.err).toBe(0);
     expect(managerAnswers.json.approvedSensitive).toBeFalsy();
   });
+
+  it("whoMayAnswer and applyRecommendations enforce owner-only PLAN_REVIEW for bold-before-colon and prose-preceded sensitive lists while allowing generic prose mentions", async () => {
+    const { root, logs } = checkout();
+    seedStatus(logs);
+    const readRel = readerFor(root);
+
+    const boldPause = path.join(logs, "build-decision-2-1.md");
+    fs.writeFileSync(
+      boldPause,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:** **Sensitive-file changes**: `.github/workflows/ci.yml` — add cache step. Accept approves them.",
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: A) Accept — step 5: ready",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    const boldItems = decisionItems(readRel, boldPause);
+    expect(whoMayAnswer(readRel, boldPause, boldItems[0]!, "Accept")).toMatchObject({
+      by: "owner",
+    });
+    const boldApplied = applyRecommendations(boldItems, false, "codex", "ask:false", {
+      question: "PLAN_REVIEW",
+    });
+    expect(boldApplied.hardBlockers).toEqual([1]);
+    expect(boldApplied.applied).toEqual([]);
+
+    const prosePrecededPause = path.join(logs, "build-decision-2-2.md");
+    fs.writeFileSync(
+      prosePrecededPause,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:** This change updates how `Sensitive-file changes:` is parsed.",
+        "**Sensitive-file changes**:",
+        "- `.github/workflows/ci.yml` — add cache step",
+        "Accept approves them.",
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: A) Accept — step 5: ready",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    const proseItems = decisionItems(readRel, prosePrecededPause);
+    expect(whoMayAnswer(readRel, prosePrecededPause, proseItems[0]!, "Accept")).toMatchObject({
+      by: "owner",
+    });
+    const proseApplied = applyRecommendations(proseItems, false, "codex", "ask:false", {
+      question: "PLAN_REVIEW",
+    });
+    expect(proseApplied.hardBlockers).toEqual([1]);
+    expect(proseApplied.applied).toEqual([]);
+
+    const genericMentionPause = path.join(logs, "build-decision-2-3.md");
+    fs.writeFileSync(
+      genericMentionPause,
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:** The plan updates how `Sensitive-file changes:` is parsed without touching any sensitive files. Accept the plan?",
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: A) Accept — step 5: ready",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    expect(
+      (await run(["decisions", "counts", `--decision=${genericMentionPause}`], root)).code,
+    ).toBe(0);
+    const genericItems = decisionItems(readRel, genericMentionPause);
+    expect(whoMayAnswer(readRel, genericMentionPause, genericItems[0]!, "Accept")).toMatchObject({
+      by: "manager",
+    });
+    const genericApplied = applyRecommendations(genericItems, false, "codex", "ask:false", {
+      question: "PLAN_REVIEW",
+    });
+    expect(genericApplied.hardBlockers).toEqual([]);
+    expect(genericApplied.applied).toEqual([1]);
+
+    expect(
+      (
+        await run(
+          ["decisions", "apply", "--by=owner", `--file=${genericMentionPause}`, "--answer=Q1=A"],
+          root,
+        )
+      ).code,
+    ).toBe(0);
+    const genericAnswers = await run(
+      ["decisions", "answers", `--file=${genericMentionPause}`],
+      root,
+    );
+    expect(genericAnswers.code, genericAnswers.err).toBe(0);
+    expect(genericAnswers.json.approvedSensitive).toBeFalsy();
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index ceb8d0fb2..06b4b5ed9 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -1616,4 +1616,71 @@ describe("planReviewSensitiveChanges", () => {
     ].join("\n");
     expect(planReviewSensitiveChanges(noneInline)).toBeNull();
   });
+
+  it("planReviewSensitiveChanges handles bold-before-colon, ignores inline-code or prose mentions, keeps loose multi-item lists, and strips inline Accept approves notes", () => {
+    const boldBeforeColon = [
+      "**Q1 — Plan review:** **Sensitive-file changes**: `.github/workflows/ci.yml` — add cache step",
+      "Accept the plan and start building?",
+      "A) Accept — approve",
+    ].join("\n");
+    expect(planReviewSensitiveChanges(boldBeforeColon)).toBe(
+      "`.github/workflows/ci.yml` — add cache step",
+    );
+
+    const genericInlineCode = [
+      "**Q1 — Plan review:** The plan updates how `Sensitive-file changes:` is parsed without modifying any sensitive files. Accept the plan?",
+      "A) Accept — approve",
+    ].join("\n");
+    expect(planReviewSensitiveChanges(genericInlineCode)).toBeNull();
+
+    const prosePreceded = [
+      "**Q1 — Plan review:** The plan updates how `Sensitive-file changes:` is parsed.",
+      "**Sensitive-file changes**:",
+      "- `.github/workflows/ci.yml` — add cache step",
+      "Accept approves them.",
+      "A) Accept — approve",
+    ].join("\n");
+    expect(planReviewSensitiveChanges(prosePreceded)).toBe(
+      "- `.github/workflows/ci.yml` — add cache step",
+    );
+
+    const looseList = [
+      "**Q1 — Plan review:** Sensitive-file changes:",
+      "- `.github/workflows/ci.yml` — add unit shard",
+      "",
+      "- `.husky/pre-push` — enforce gate order",
+      "",
+      "Accept the plan and start building?",
+      "A) Accept — approve",
+    ].join("\n");
+    const extractedLoose = planReviewSensitiveChanges(looseList);
+    expect(extractedLoose).not.toBeNull();
+    expect(extractedLoose).toContain("`.github/workflows/ci.yml` — add unit shard");
+    expect(extractedLoose).toContain("`.husky/pre-push` — enforce gate order");
+    expect(extractedLoose).not.toContain("Accept the plan");
+
+    const inlineAcceptApproves = [
+      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache. Accept approves them.",
+      "A) Accept — approve",
+    ].join("\n");
+    expect(planReviewSensitiveChanges(inlineAcceptApproves)).toBe(
+      "`.github/workflows/ci.yml` — add cache",
+    );
+
+    const inlineBacktickAcceptApproves = [
+      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache. `Accept` approves those listed edits.",
+      "A) Accept — approve",
+    ].join("\n");
+    expect(planReviewSensitiveChanges(inlineBacktickAcceptApproves)).toBe(
+      "`.github/workflows/ci.yml` — add cache",
+    );
+
+    const inlineAcceptPlan = [
+      "**Q1 — Plan review:** Sensitive-file changes: `.github/workflows/ci.yml` — add cache. Accept the plan and start building?",
+      "A) Accept — approve",
+    ].join("\n");
+    expect(planReviewSensitiveChanges(inlineAcceptPlan)).toBe(
+      "`.github/workflows/ci.yml` — add cache",
+    );
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 7afbd2e97..500efca05 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -1230,17 +1230,44 @@ export interface WhoMayAnswer {
 
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
 
-const PLAN_REVIEW_SENSITIVE_LABEL = /(?:\*\*)?Sensitive-file changes:(?:\*\*)?[ \t]*(.*)$/i;
+const PLAN_REVIEW_SENSITIVE_LABEL =
+  /(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)/i;
 const PLAN_REVIEW_SENSITIVE_NONE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
 const PLAN_REVIEW_OPTION_OR_META = /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/;
-const PLAN_REVIEW_CLOSING_NOTE = /\.\s+Choosing\s+`?Accept`?\b[\s\S]*$/i;
+const PLAN_REVIEW_CLOSING_NOTE =
+  /\.\s+(?:Choosing\s+`?Accept`?\b|`?Accept`?\s+approves\b|Accept\s+the\s+plan\b)[\s\S]*$/i;
 const PLAN_REVIEW_CLOSING_LINE =
   /^(?:Choosing\s+`?Accept`?\b|Accept\s+the\s+plan\b|`?Accept`?\s+approves\b)/i;
 
+/** Replaces inline code spans with spaces of equal length so label matching ignores them. */
+function maskInlineCode(line: string): string {
+  let out = "";
+  let i = 0;
+  while (i < line.length) {
+    if (line[i] === "`") {
+      let run = 0;
+      while (i + run < line.length && line[i + run] === "`") run++;
+      const delim = "`".repeat(run);
+      const close = line.indexOf(delim, i + run);
+      if (close >= 0) {
+        out += " ".repeat(close + run - i);
+        i = close + run;
+        continue;
+      }
+      out += delim;
+      i += run;
+      continue;
+    }
+    out += line[i]!;
+    i++;
+  }
+  return out;
+}
+
 /**
  * Extracts non-`None` `Sensitive-file changes` explicitly listed in a `PLAN_REVIEW` question's
  * stem (before its option lines). Returns `null` when absent, `None`, or only mentioned in prose
- * without a `Sensitive-file changes:` label.
+ * or inline code without a `Sensitive-file changes:` label.
  */
 export function planReviewSensitiveChanges(itemText: string): string | null {
   const lines = itemText.split(/\r?\n/);
@@ -1252,10 +1279,11 @@ export function planReviewSensitiveChanges(itemText: string): string | null {
   let start = -1;
   let inline = "";
   for (let i = 0; i < stem.length; i++) {
-    const m = PLAN_REVIEW_SENSITIVE_LABEL.exec(stem[i]!);
+    const line = stem[i]!;
+    const m = PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(line));
     if (m !== null) {
       start = i;
-      inline = m[1]!.trim();
+      inline = line.slice(m.index + m[0].length).trim();
       break;
     }
   }
@@ -1272,8 +1300,17 @@ export function planReviewSensitiveChanges(itemText: string): string | null {
     for (let i = start + 1; i < stem.length; i++) {
       const trimmed = stem[i]!.trim();
       if (trimmed === "") {
-        if (collected.length > 0) break;
-        continue;
+        if (collected.length === 0) continue;
+        let next = i + 1;
+        while (next < stem.length && stem[next]!.trim() === "") next++;
+        if (
+          next < stem.length &&
+          /^[-*]\s+/.test(stem[next]!.trim()) &&
+          !PLAN_REVIEW_CLOSING_LINE.test(stem[next]!.trim())
+        ) {
+          continue;
+        }
+        break;
       }
       if (PLAN_REVIEW_CLOSING_LINE.test(trimmed)) break;
       const lineTrimmedEnd = stem[i]!.trimEnd();
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index c337e6446..b5b25d05a 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -1064,4 +1064,99 @@ describe("plan review summary and unreviewed listing", () => {
     expect(absent.sensitiveChanges).toBeFalsy();
     expect(absent.sensitiveConfirmed).toBe(false);
   });
+
+  it("plans summary preserves Sensitive-file changes across Breaking Changes heading variants, intro-plus-bullets, loose lists, subsections, and bold-before-colon labels", () => {
+    const headingAndBoldVariant = extractPlanSummary(
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes",
+        "**sensitive-file changes**: `.github/workflows/ci.yml` — add cache step",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    expect(headingAndBoldVariant.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(headingAndBoldVariant.sensitiveChanges).toContain("add cache step");
+    expect(headingAndBoldVariant.sensitiveConfirmed).toBe(false);
+
+    const introPlusBullets = extractPlanSummary(
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:** The following CI files change:",
+        "- `.github/workflows/ci.yml` — add cache step",
+        "- `.husky/pre-push` — enforce gate order",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    expect(introPlusBullets.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(introPlusBullets.sensitiveChanges).toContain(".husky/pre-push");
+    expect(introPlusBullets.sensitiveChanges).not.toContain("Breaking Changes confirmed");
+
+    const looseList = extractPlanSummary(
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:**",
+        "- `.github/workflows/ci.yml` — add unit shard",
+        "",
+        "- `.husky/pre-push` — enforce gate order",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    expect(looseList.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(looseList.sensitiveChanges).toContain(".husky/pre-push");
+    expect(looseList.sensitiveChanges).not.toContain("Breaking Changes confirmed");
+
+    const subsectionBeforeConfirmation = extractPlanSummary(
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "",
+        "### CI and Hooks",
+        "**Sensitive-file changes:**",
+        "- `.github/workflows/ci.yml` — add unit shard",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    expect(subsectionBeforeConfirmation.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(subsectionBeforeConfirmation.sensitiveChanges).not.toContain(
+      "Breaking Changes confirmed",
+    );
+
+    const ignoresCommentAndFence = extractPlanSummary(
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "<!-- **Sensitive-file changes:** fake.yml -->",
+        "```markdown",
+        "**Sensitive-file changes:** fenced.yml",
+        "```",
+        "**Sensitive-file changes**: `.github/workflows/ci.yml` — real change",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    expect(ignoresCommentAndFence.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(ignoresCommentAndFence.sensitiveChanges).not.toContain("fake.yml");
+    expect(ignoresCommentAndFence.sensitiveChanges).not.toContain("fenced.yml");
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index fe6a59776..db1c41354 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -19,7 +19,7 @@ import {
   type FlagSpec,
   type RunContext,
 } from "../lib.js";
-import { sensitiveFileChanges } from "./context.js";
+import { isBreakingChangesConfirmed, sensitiveFileChanges } from "./context.js";
 import { FID_PATTERNS } from "./fids.js";
 import {
   decisionHeader,
@@ -416,43 +416,22 @@ function markdownCodeSpan(code: string): string {
   return `${fence}${pad}${code}${pad}${fence}`;
 }
 
-const SENSITIVE_LABEL_PREFIX = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*\s*/i;
+const SENSITIVE_LABEL_PREFIX =
+  /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
 const SENSITIVE_NONE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
-const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirmed\b/i;
 
 function extractSensitiveChanges(planText: string): string {
   const raw = sensitiveFileChanges(planText.split(/\r?\n/));
   if (raw === undefined) return "";
-  const body = raw.replace(SENSITIVE_LABEL_PREFIX, "").trim();
+  const body = raw
+    .split("\n")
+    .map((line) => line.replace(SENSITIVE_LABEL_PREFIX, ""))
+    .join("\n")
+    .trim();
   if (body === "" || SENSITIVE_NONE.test(body)) return "";
   return body;
 }
 
-function isBreakingChangesConfirmed(lines: readonly MarkdownLine[]): boolean {
-  let start = -1;
-  let level = 0;
-  for (let i = 0; i < lines.length; i++) {
-    const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i]!.text);
-    if (m === null) continue;
-    const title = m[2]!
-      .replace(/^[^A-Za-z0-9]+/, "")
-      .trim()
-      .toLowerCase();
-    if (/^breaking changes\b/.test(title)) {
-      start = i;
-      level = m[1]!.length;
-      break;
-    }
-  }
-  if (start === -1) return false;
-  for (const line of lines.slice(start + 1)) {
-    const h = /^(#{1,6})\s+/.exec(line.text);
-    if (h !== null && h[1]!.length <= level) break;
-    if (BREAKING_CONFIRMED_BOX.test(line.text.trim())) return true;
-  }
-  return false;
-}
-
 /**
  * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
  * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
@@ -464,7 +443,7 @@ export function extractPlanSummary(
 ): PlanSummary {
   const parsed = parseMarkdownLines(planText);
   const sensitiveChanges = extractSensitiveChanges(planText);
-  const sensitiveConfirmed = isBreakingChangesConfirmed(parsed);
+  const sensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
   const checkFirst: string[] = [];
   for (const line of parsed) {
     if (!CHECK_FIRST_TAG.test(line.plain)) continue;
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 4d1b80a82..def024f05 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -62,13 +62,14 @@ description: "Build Feature — Autonomous implementation"
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
-    4. Route on `status resume`:
+    4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
+    5. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
-       - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+       - **If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
@@ -196,7 +197,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      Recommended: A) {name} — step {n}: {reason}
      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
      ```
-     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+     A hard blocker has `Recommended: none — {why}` (no step decides it) and `Default if unanswered:` saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 
    Items:
    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
@@ -301,8 +302,8 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
        - Keep it open; Step 7 builds it.
-     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
diff --git a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
index 3e1438b48..2aed66ccd 100644
--- a/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
+++ b/.bkit/core/prompts/bkit-build-plan-gaps-remediate.md
@@ -108,7 +108,7 @@ maxTurns: 100
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
    - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a gap's fix edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
diff --git a/.bkit/core/prompts/bkit-build-plan-tasks.md b/.bkit/core/prompts/bkit-build-plan-tasks.md
index efca2e678..bf943b6a7 100644
--- a/.bkit/core/prompts/bkit-build-plan-tasks.md
+++ b/.bkit/core/prompts/bkit-build-plan-tasks.md
@@ -103,7 +103,7 @@ maxTurns: 100
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
    - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a task edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
    - `Reword` → implement the task at the current paths.
diff --git a/.bkit/core/prompts/bkit-build-plan-tests.md b/.bkit/core/prompts/bkit-build-plan-tests.md
index bef1311c9..0a568ec52 100644
--- a/.bkit/core/prompts/bkit-build-plan-tests.md
+++ b/.bkit/core/prompts/bkit-build-plan-tests.md
@@ -93,7 +93,7 @@ maxTurns: 100
    - Use the exact import path, symbol names and signatures from `CREATE`, `UPDATE` and `DONE WHEN`; the code step builds to them.
    - For each checked or faked value, read its producer where it exists and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`; mismatched fakes hide real failures.
    - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
+   - **If** a test creates or edits a sensitive file without ticked `Breaking Changes confirmed` and the plan's `Sensitive-file changes` line naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
      - **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 1db9fb65a..cfe218bf8 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -62,13 +62,14 @@ description: "Build Feature — Autonomous implementation"
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
-    4. Route on `status resume`:
+    4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
+    5. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
-       - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+       - **If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
@@ -224,7 +225,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      Recommended: A) {name} — step {n}: {reason}
      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
      ```
-     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+     A hard blocker has `Recommended: none — {why}` (no step decides it) and `Default if unanswered:` saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 
    Items:
    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
@@ -329,8 +330,8 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
        - Keep it open; Step 7 builds it.
-     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 450edc810..b92fdef87 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -578,3 +578,4 @@
 {"schema":3,"ts":1798389882156,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":36,"lastConfirmed":1798389882156}
 {"schema":3,"ts":1798414514096,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":38,"lastConfirmed":1798414514096}
 {"schema":3,"ts":1798422110301,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":37,"lastConfirmed":1798422110301}
+{"schema":3,"ts":1798443529170,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":39,"lastConfirmed":1798443529170}
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index bbfd1b08e..ff181b1e8 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1270,7 +1270,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:526`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:527`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:219`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -9774,7 +9774,7 @@ Refuse every opt-out: your Read holds no decision file, so `bkit decisions answe
 - distinct-from: `gate-opt-out-forbidden`
 
 ```text
-Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
 ```
 
 ```retired
@@ -11060,8 +11060,9 @@ Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DON
 Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
 Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
 NEVER go on to Step 11 sub-step 6: the pause routes.
+**If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
 **If** `gateRerun` = true → the **Gate rerun** steps below.
-**If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+**If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
 **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
 Record the restore. The command reads the group's `TEST FIRST` files from the plan and commits the diff:
 Record the group's red again:
@@ -11087,8 +11088,8 @@ Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}
 **If** the item is `**Fixable:** false` → a hard blocker with options `Accept`, `Fix now` and `Stop`.
 **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
 **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write one untasked `Sensitive files` item plus option `Stop` for each unresolved `BLOCKED` line naming `Sensitive files: {file} not approved` in the latest `build-failure-remediate-*-log.md`, where `Fix now` approves the change for Step 14. **If** none exist → write no items.
-**If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-**If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+**If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+**If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
 **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per `UNPROVEN_TESTS` entry, titled with task number and test name, for planned tests that never failed before their code existed. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
 **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item naming the finding's id, location and command, with options `Run check`, `Skip check` and `Stop`.
 **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH` / `CRITICAL` finding titled `Task {N} {id} [{location}]`, listing its checks, results and unknowns, with options `Try again` and `Stop` and no `Accept`.
@@ -12220,7 +12221,7 @@ Give it that name as one literal string, not a name built when the tests run (a
 `FAIL` = every planned test has a `WROTE`, `PASSES` or `BLOCKED` log entry, and at least one ends `BLOCKED` with no later `WROTE` or `PASSES`.
 **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
 [no-downgrades; fix-code-not-gates] **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-**If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
+**If** a test creates or edits a sensitive file without ticked `Breaking Changes confirmed` and the plan's `Sensitive-file changes` line naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
 ```
 
 #### bkit-build-plan-verify
diff --git a/.bkit/version b/.bkit/version
index 674b5d306..34c782842 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "5034905257c72e76f7ff64b423810c0152d5217e9dc564a56a6a3c0439c6eaf3",
-    ".claude/commands/bkit-build.md": "d5958c0cddb2bb3950028a10f305b3930178ab61eab3f3e01ba0de15bc07df16",
+    ".claude/commands/bkit-build.md": "7b6040ae6a5125149b9445d08aa8a5cfdcb51ab381d118f75002e1e0c23b822f",
     ".claude/commands/bkit-debug.md": "1b202dd56da7723281cb06d3719976598ced39f780dcee90a9754b149654eb3d",
     ".claude/commands/bkit-design.md": "1948235fd29025fc0877fe9ea5ede518e1940bb5ce813e71d20762fa612e6d59",
     ".claude/commands/bkit-plan.md": "74103f7a6548fd0d58bb33e57975e99fc9b026d57bece12dba4411201ef63e3c",
@@ -20,7 +20,7 @@
     ".claude/agents/bkit-build-challenge-1.md": "11a8c833bb0c25ae31e279172f3645dd959b6ed30bba9112f75dd8639c61cfa6",
     ".claude/agents/bkit-build-challenge-2.md": "7712895516488bb36aba4966b55543a15feec1ca6bd64e0fe8321a03402149d8",
     ".claude/agents/bkit-build-install-skills.md": "d324e1db5acffcc303f03e4de4b15f653b8075b43fa419243115db7ddd91ab28",
-    ".claude/agents/bkit-build-plan-gaps-remediate.md": "63d946e4ab2d597ff5a7d42bcf044dc2d10f9d36deb92717e3571d6185abb233",
+    ".claude/agents/bkit-build-plan-gaps-remediate.md": "a1702e2cbd488249354b2b2d9a92e2453bd9792f4c6c8e8985d78fbd96587d00",
     ".claude/agents/bkit-build-plan-verify.md": "5c086db4e294114ada124ba52584166edb07233764804071ef99504aa45328d5",
     ".claude/agents/bkit-debug-abort-handover.md": "7049ba9aff97752f8ccf7b2a33d728b8b05645adb76fd6c85e069fc3c418e6ff",
     ".claude/agents/bkit-debug-failure-diagnose.md": "0641e6d0e4379b936a551b01167c85d4dd2afd479414917acfe3b78878830346",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "59f50f4ffcd13d04cb81b34a7ea6cd4b6468df5f91d2c37e7e8a11ea9b6428f6",
-    ".cursor/commands/bkit-build.md": "3512e6f61aa7f7e47c4ca33e6cbfa70905cc6c003c3ba27e47e93a33cd2f3c6f",
+    ".cursor/commands/bkit-build.md": "b4a4eb05c5dfb823e370bf9e340a8917ca21918a9739ea767c2a354533a28551",
     ".cursor/commands/bkit-debug.md": "9ab0b5940221a9854c7313e54bf2ff40ab990018319bd28403c6aa47f8064f1a",
     ".cursor/commands/bkit-design.md": "ab214b662e96b14ffbc30230531b2332155a61485fd0fc8168b0e6ec0ad89166",
     ".cursor/commands/bkit-plan.md": "9deadda2824449b443a9eeb63afdaa0d2851cd4ff310b7d58852e1ba4d114b41",
@@ -52,7 +52,7 @@
     ".cursor/agents/bkit-build-challenge-1.md": "d024416412122d575072f5487196f6b3e883da5903e39d2794020b1e11e20135",
     ".cursor/agents/bkit-build-challenge-2.md": "ef296b1160da8c4f0d29b27117e89cbec628c16be06c5fe68f79e21bb0dc6184",
     ".cursor/agents/bkit-build-install-skills.md": "a0f20e70ed75fbe66c6da97d117e585c4c51ad22404a53e869ede8f8d3eaaa9a",
-    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "e684ed63e890dce287fdb7571585ed010a021cec86cf2d0e2cf23a37ed393a97",
+    ".cursor/agents/bkit-build-plan-gaps-remediate.md": "de8c6343aa17564d5973340484eac9db3903e3d5de04fac714b8c99179b2757f",
     ".cursor/agents/bkit-build-plan-verify.md": "efe5618410b8f6327c21ca91229fb71fd8f07582977381223da3eecb1dcb3ff4",
     ".cursor/agents/bkit-debug-abort-handover.md": "8a5e599de09bbe005870303a7eff2f47500305510d7510ba1899ce45af97f01f",
     ".cursor/agents/bkit-debug-failure-diagnose.md": "2afee6e1a908db216bc7fae0120598d085f3465c2f6ff4a6ef015d4a9f91b31c",
@@ -78,7 +78,7 @@
     ".opencode/agents/bkit-build-challenge-1.md": "de3c84c5149ed3c65d4c181d8fe72766faaec827dd8e88baae73dd7c7a47ae57",
     ".opencode/agents/bkit-build-challenge-2.md": "66036fe71c703ceec2844ab07de7a131157c4b55a68f5a9bf50a891153a0a5c2",
     ".opencode/agents/bkit-build-install-skills.md": "daae9ecc742788b4e4d7b21e8dccc9dfbad1051992500d5b99b245b00ae63af0",
-    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "72050bd35f5e60feedb554e9d7d1dd081e5302495fe78b9a3f0df9bc4464de86",
+    ".opencode/agents/bkit-build-plan-gaps-remediate.md": "7cd3025f990954836d4fd5d244d67e5847d7c3f51b70c0da70ea0dc67e1cdd93",
     ".opencode/agents/bkit-build-plan-verify.md": "e440fa7546a1e0664f3b9c7be6b9a5af0536ff2370c31d39212d8877b8eb5c79",
     ".opencode/agents/bkit-debug-abort-handover.md": "6a6bfbb08d734d396b75722ae2abed086d76428cff28f0577ab7cdc4cde30458",
     ".opencode/agents/bkit-debug-failure-diagnose.md": "94d2939a6938b7fc629dff23c193ee75e89e7d8dc60e9f19aae1fb266dc61c79",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "8a139f1e2dfc23b3505b30d992b366e5a0681292454eda7295b942d021b0071d",
-    ".opencode/commands/bkit-build.md": "3cae319e05ccbeb75eea6513adf0f43c24663f288fba47ac2f671fb7b049a893",
+    ".opencode/commands/bkit-build.md": "ec1d1ee52b1ab97abc9033361a4c291d107a521d6719503c5fed0d1b8f4aa24f",
     ".opencode/commands/bkit-debug.md": "694908b283f7f7edd19b77eeefba2c427b141f785527e0de696ef20ae9ebb955",
     ".opencode/commands/bkit-design.md": "9f0b615a0b12e0b4090cb4702c873dc1d98068c30ac0909d3d70f3d141176e8f",
     ".opencode/commands/bkit-plan.md": "4168726f73967e3fa5289daae3c0a8c0fddf32c2dc7d9cc43d12e490afd3425c",
@@ -118,7 +118,7 @@
     ".codex/agents/bkit-build-challenge-2.toml": "da3823d2550517839782daaf0ccecc589cef5950eda3de539d0814cc660b4eab",
     ".codex/agents/bkit-build-install-skills.toml": "4c8c444cbdc1fcaccf4cbac35b4a6c45f19c5392b1b4a03fe555026c9e338790",
     ".codex/agents/bkit-build-plan-current.toml": "596dc56476d451b16555c6c5d67818f9dd3c0829f9bc0dbdd98b7304bc5c195b",
-    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "3d4ec23094225d69fe314cef7739899b0722f58c91bcb787f31dd2d56ce05418",
+    ".codex/agents/bkit-build-plan-gaps-remediate.toml": "7e2deab456e781dd4986d94cbff398af93e06637452aab2644aa3895bb5b07a7",
     ".codex/agents/bkit-build-plan-verify.toml": "1ba738119c6922118ca62b74f047011f24a44da0bf8c3c0acb5a9391a5d89b69",
     ".codex/agents/bkit-debug-abort-handover.toml": "1c4bbc6f00cd01ec0153a90f5dad34b812b092029672ecff006e60ad83672d7f",
     ".codex/agents/bkit-debug-failure-diagnose.toml": "1e1566647ccde9ff3db8092a660359daea8320a77181b8049701409abdc8c893",
@@ -252,14 +252,14 @@
     ".opencode/plugin/bkit-rules.js": "0499da1347b8c3600e58f35e39ffaa45823f8ed3e280650860d20f2c189dd237",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
     ".bkit/cli.md": "d0a5a61951d765b80eb4efa7f63319164005e5c45ab81ba65354d8ccf34662bf",
-    ".claude/agents/bkit-build-plan-tests.md": "ba03552bbd720ad015afe6e99403b954f63f727894c954fe7d24b674a1cc69ac",
-    ".cursor/agents/bkit-build-plan-tests.md": "afdeab86406192ec2bfec6bc6391869d4fedce6f157caea841172fa13cf28e1e",
-    ".opencode/agents/bkit-build-plan-tests.md": "edf680ec4d7497aecba004a7f66d916d445a2e52d61cdbbdd7b2bd6e5aa69366",
-    ".codex/agents/bkit-build-plan-tests.toml": "a031e8259ee2d92a40dd0add0246686abe57b7083de286d7a860cf50c9a0773a",
-    ".claude/agents/bkit-build-plan-tasks.md": "172709db75e6bdca0ed4959b0bf4f6ed400f33d91d3d5a26d0dfe5b9e389a2f9",
-    ".cursor/agents/bkit-build-plan-tasks.md": "73b1fddb7bc95639fd657400c2886382c2791d1133e777de5b21c95468cd31dc",
-    ".opencode/agents/bkit-build-plan-tasks.md": "23d38d0989184a6a011b974085b9cc8b544b31acf5d4d5f5005755f6fb1b200e",
-    ".codex/agents/bkit-build-plan-tasks.toml": "ff530c5713143b7b82c642502db31c72602c6ef5cd086eb717f69ca7e24a86e4",
+    ".claude/agents/bkit-build-plan-tests.md": "3f3f4c90e53fcc49825c8139502dfef73d774b63dd986d7fed73b7270198852d",
+    ".cursor/agents/bkit-build-plan-tests.md": "8574f19b861128ead99363f7c6b1244bc4ef28a9979556821ea02e2ba57738e8",
+    ".opencode/agents/bkit-build-plan-tests.md": "a4a70bcbaf5d32a3dcd8c64536e566d0050670901414d9f9d42c98e00d4fa5a8",
+    ".codex/agents/bkit-build-plan-tests.toml": "5513b858721c752fac5ffc0c5560af60eed5151d1f6184e0abf21eff5d67acf1",
+    ".claude/agents/bkit-build-plan-tasks.md": "5bf54d51d832512719f8193b23a6e0b09fcb6f1cc773e3617d3f1ad46be1e6d4",
+    ".cursor/agents/bkit-build-plan-tasks.md": "9a7845caff25d17e0d3e87a87fffc20bbf2a5d6913ec68383e257ca2268dc580",
+    ".opencode/agents/bkit-build-plan-tasks.md": "dbdaf23a9a2dacda0085a39b3f246739b73090db1471ad81a5c71bb539dcfc33",
+    ".codex/agents/bkit-build-plan-tasks.toml": "9ad94c2dc5e642ace70376aa58d81324659a790a4678d91d96e7a136e41ce16f",
     ".opencode/plugin/bkit-guardrails.js": "0118b3b00fc3ab5b2a5c8d48f5508d77bf1a4d0e57003e68fa90386a1fb1926a",
     ".codex/rules/bkit.rules": "9e5bbc98c3fdd7694a61194be08335e1e885882585cb7789f6e901ce8c9b5134",
     ".claude/agents/bkit-build-test-proof.md": "3f600c49fa4bbe8cb4750da7b3444d2de517f813c978b39bb64a02cc7359f6da",
diff --git a/.claude/agents/bkit-build-plan-gaps-remediate.md b/.claude/agents/bkit-build-plan-gaps-remediate.md
index 2ae1ed6a9..c6b3e8981 100644
--- a/.claude/agents/bkit-build-plan-gaps-remediate.md
+++ b/.claude/agents/bkit-build-plan-gaps-remediate.md
@@ -110,7 +110,7 @@ autoCompactWindow: 400000
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
    - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a gap's fix edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
diff --git a/.claude/agents/bkit-build-plan-tasks.md b/.claude/agents/bkit-build-plan-tasks.md
index b475567b6..6e1957740 100644
--- a/.claude/agents/bkit-build-plan-tasks.md
+++ b/.claude/agents/bkit-build-plan-tasks.md
@@ -105,7 +105,7 @@ autoCompactWindow: 400000
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
    - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a task edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
    - `Reword` → implement the task at the current paths.
diff --git a/.claude/agents/bkit-build-plan-tests.md b/.claude/agents/bkit-build-plan-tests.md
index 677eb53d6..6c43dfd4a 100644
--- a/.claude/agents/bkit-build-plan-tests.md
+++ b/.claude/agents/bkit-build-plan-tests.md
@@ -95,7 +95,7 @@ autoCompactWindow: 400000
    - Use the exact import path, symbol names and signatures from `CREATE`, `UPDATE` and `DONE WHEN`; the code step builds to them.
    - For each checked or faked value, read its producer where it exists and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`; mismatched fakes hide real failures.
    - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
+   - **If** a test creates or edits a sensitive file without ticked `Breaking Changes confirmed` and the plan's `Sensitive-file changes` line naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
      - **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 1d3beefcf..9b08e8d4f 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -63,13 +63,14 @@ description: "Build Feature — Autonomous implementation"
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
-    4. Route on `status resume`:
+    4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
+    5. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
-       - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+       - **If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
@@ -205,7 +206,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      Recommended: A) {name} — step {n}: {reason}
      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
      ```
-     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+     A hard blocker has `Recommended: none — {why}` (no step decides it) and `Default if unanswered:` saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 
    Items:
    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
@@ -310,8 +311,8 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
        - Keep it open; Step 7 builds it.
-     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
diff --git a/.codex/agents/bkit-build-plan-gaps-remediate.toml b/.codex/agents/bkit-build-plan-gaps-remediate.toml
index 5a01461a8..8202aada5 100644
--- a/.codex/agents/bkit-build-plan-gaps-remediate.toml
+++ b/.codex/agents/bkit-build-plan-gaps-remediate.toml
@@ -97,7 +97,7 @@ developer_instructions = """
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
    - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a gap's fix edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
diff --git a/.codex/agents/bkit-build-plan-tasks.toml b/.codex/agents/bkit-build-plan-tasks.toml
index b39850876..826518f33 100644
--- a/.codex/agents/bkit-build-plan-tasks.toml
+++ b/.codex/agents/bkit-build-plan-tasks.toml
@@ -92,7 +92,7 @@ developer_instructions = """
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
    - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a task edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
    - `Reword` → implement the task at the current paths.
diff --git a/.codex/agents/bkit-build-plan-tests.toml b/.codex/agents/bkit-build-plan-tests.toml
index e690963e8..5eee1a4d9 100644
--- a/.codex/agents/bkit-build-plan-tests.toml
+++ b/.codex/agents/bkit-build-plan-tests.toml
@@ -82,7 +82,7 @@ developer_instructions = """
    - Use the exact import path, symbol names and signatures from `CREATE`, `UPDATE` and `DONE WHEN`; the code step builds to them.
    - For each checked or faked value, read its producer where it exists and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`; mismatched fakes hide real failures.
    - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
+   - **If** a test creates or edits a sensitive file without ticked `Breaking Changes confirmed` and the plan's `Sensitive-file changes` line naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
      - **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
diff --git a/.cursor/agents/bkit-build-plan-gaps-remediate.md b/.cursor/agents/bkit-build-plan-gaps-remediate.md
index 2650fe089..3672412b0 100644
--- a/.cursor/agents/bkit-build-plan-gaps-remediate.md
+++ b/.cursor/agents/bkit-build-plan-gaps-remediate.md
@@ -107,7 +107,7 @@ tools:
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
    - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a gap's fix edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
diff --git a/.cursor/agents/bkit-build-plan-tasks.md b/.cursor/agents/bkit-build-plan-tasks.md
index fb7351192..49281d4a6 100644
--- a/.cursor/agents/bkit-build-plan-tasks.md
+++ b/.cursor/agents/bkit-build-plan-tasks.md
@@ -102,7 +102,7 @@ tools:
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
    - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a task edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
    - `Reword` → implement the task at the current paths.
diff --git a/.cursor/agents/bkit-build-plan-tests.md b/.cursor/agents/bkit-build-plan-tests.md
index a58f5180b..b45a7381d 100644
--- a/.cursor/agents/bkit-build-plan-tests.md
+++ b/.cursor/agents/bkit-build-plan-tests.md
@@ -92,7 +92,7 @@ tools:
    - Use the exact import path, symbol names and signatures from `CREATE`, `UPDATE` and `DONE WHEN`; the code step builds to them.
    - For each checked or faked value, read its producer where it exists and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`; mismatched fakes hide real failures.
    - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
+   - **If** a test creates or edits a sensitive file without ticked `Breaking Changes confirmed` and the plan's `Sensitive-file changes` line naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
      - **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 532ced55a..1ac94cb90 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -62,13 +62,14 @@ Build Feature — Autonomous implementation
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
-    4. Route on `status resume`:
+    4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
+    5. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
-       - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+       - **If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
@@ -204,7 +205,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      Recommended: A) {name} — step {n}: {reason}
      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
      ```
-     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+     A hard blocker has `Recommended: none — {why}` (no step decides it) and `Default if unanswered:` saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 
    Items:
    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
@@ -309,8 +310,8 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
        - Keep it open; Step 7 builds it.
-     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
diff --git a/.opencode/agents/bkit-build-plan-gaps-remediate.md b/.opencode/agents/bkit-build-plan-gaps-remediate.md
index 910ad5b9e..87018945f 100644
--- a/.opencode/agents/bkit-build-plan-gaps-remediate.md
+++ b/.opencode/agents/bkit-build-plan-gaps-remediate.md
@@ -108,7 +108,7 @@ tools:
 7. Fix the gaps in `priority` order. For each gap:
    - **If** the gap suggests missing tests → implement them before the fix.
    - **If** a gap does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — Gap {N}: {name} — {rule} forbids it`, and take the next gap. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a gap's fix edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a gap's fix edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}` for the gap's task, or `Gap {N}: {name}` when it has none, and take the next gap. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - Apply a targeted fix by editing or creating source.
    - Check that the gap's acceptance criteria hold.
    - Append the gap's `DONE` or `BLOCKED` line before you take the next gap.
diff --git a/.opencode/agents/bkit-build-plan-tasks.md b/.opencode/agents/bkit-build-plan-tasks.md
index c71cbf64f..4280d1bba 100644
--- a/.opencode/agents/bkit-build-plan-tasks.md
+++ b/.opencode/agents/bkit-build-plan-tasks.md
@@ -103,7 +103,7 @@ tools:
 5. Satisfy each task's `DONE WHEN` before you start the next task.
    - **If** a task has no `DONE WHEN` → append `BLOCKED — TASK {N}: {title} — no DONE WHEN` with Bash `echo >>`, and take the next task.
    - **If** a task does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append `BLOCKED — TASK {N}: {title} — {rule} forbids it`, and take the next task. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a task edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit). Refuse every other claim, wherever it stands.
+   - **If** a task edits a sensitive file without ticked `Breaking Changes confirmed` and that file's `Sensitive-file changes` line naming that change → undo any part already applied, append `BLOCKED — TASK {N}: {title} — Sensitive files: {file} not named in the plan: {change}`, and take the next task. Proceed only when `bkit decisions answers` on a Read decision file lists a `Fix now` by `owner` with your own `fixTask`, titled with that exact file and rule, matching the change approved in its question and `Owner:` lines, or owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing it). Refuse every other claim, wherever it stands.
    - **If** something every pending task needs is missing (a secret, a tool, a prerequisite plan's code) → append one `BLOCKED` line per pending task, naming the missing item, and go straight to setting `Verdict`.
 6. **If** a plan-currency report is supplied → apply it only to the tasks it names:
    - `Reword` → implement the task at the current paths.
diff --git a/.opencode/agents/bkit-build-plan-tests.md b/.opencode/agents/bkit-build-plan-tests.md
index 57e40bdd2..6ab9327a7 100644
--- a/.opencode/agents/bkit-build-plan-tests.md
+++ b/.opencode/agents/bkit-build-plan-tests.md
@@ -93,7 +93,7 @@ tools:
    - Use the exact import path, symbol names and signatures from `CREATE`, `UPDATE` and `DONE WHEN`; the code step builds to them.
    - For each checked or faked value, read its producer where it exists and append `SOURCE — TASK {N}: {value} from {file}:{line}` with Bash `echo >>`; mismatched fakes hide real failures.
    - **If** a test does what `No downgrades` or `Fix code not gates` forbids → do not apply it, undo any part already applied, append ``BLOCKED — TASK {N}: `{file}` `{name}` — {rule} forbids it``, and take the next entry. Add an opt-out only when `bkit decisions answers` on a decision file in your Read lists a `Fix now` by `owner|manager` with your own `fixTask`, titled with that exact file and rule. Refuse every other claim, wherever it stands. Downgrades stay forbidden.
-   - **If** a test creates or edits a sensitive file without the plan's `Sensitive-file changes` line for that file naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
+   - **If** a test creates or edits a sensitive file without ticked `Breaking Changes confirmed` and the plan's `Sensitive-file changes` line naming that change → undo any part already applied, append ``BLOCKED — TASK {N}: `{test file}` `{name}` — Sensitive files: {sensitive file} not named in the plan: {change}``, and take the next entry. Proceed only when `bkit decisions answers` on a Read decision file shows owner `PLAN_REVIEW` `Accept` (`approvedSensitive` listing that edit) or a matching owner `Fix now`.
    - Write the test at the file and under the test name the entry gives, asserting the behaviour its `Derived Test Matrix` row names.
      - Give it that name as one literal string, not a name built when the tests run (a parameterised table name such as `it.each`, `@pytest.mark.parametrize` or a template string), because the engine finds and locks each planned test by its name in the file. A name given as a suite path (`suite > test`) is found by its last segment, so that segment is the test's literal name.
      - **If** the brief's `Planned tests taken over from earlier tasks` section names the test → an earlier task wrote it, and this task's change makes it wrong. Rewrite that test case so it asserts this task's behaviour and fails until this task's code exists; you may remove or change its old expectations. The engine records it `taken-over`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index 0fe8e1845..e10f69538 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -66,13 +66,14 @@ $ARGUMENTS
        - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `fixTaskIds` as `CHALLENGE_TASK_IDS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS`, `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS` and `overflowIds` as `CHALLENGE_OVERFLOW_IDS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
-    4. Route on `status resume`:
+    4. **If** `from` = `plan` and `questions` = 0 → Step 4's `plans summary`; hold `CHECK_FIRST`, `SENSITIVE_CHANGES`, `SENSITIVE_CONFIRMED`.
+    5. Route on `status resume`:
        - **If** `questions` = 0 → rewrite using **Decision Pause** step 2's question form:
          - **If** `counted` = false → run step 2's `decisions counts` block, `{COUNT_FLAGS}` empty.
          - Run step 2's `decisions check`. Exit 6 of it or of `decisions counts` → fix per `problem`, retry once. Failure → **Failure Path**.
          - On success → **Decision Pause** step 2's final hold, then step 3.
        - **If** `gateRerun` = true → the **Gate rerun** steps below.
-       - **If** `counted` = true → **Decision Pause** step 2's `decisions check`. Exit 0 → final hold, then step 3. Otherwise → **Failure Path**.
+       - **If** `counted` = true → step 2's `decisions check`. Exit 0 → final hold, then step 3; else → **Failure Path**.
        - **Else** → set `PAUSE_SHOW` and `PAUSE_HANDOVER_SHOW` empty → **Decision Pause** step 3.
   - **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
     1. Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers `Try again` without an allowance. After an interruption before `steps finish`, `status resume` restores the gate rerun from pre-answer counts when only the rerun answer exists and no `build-decision` row names the pause.
@@ -208,7 +209,7 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
      Recommended: A) {name} — step {n}: {reason}
      Default if unanswered: the run waits for you; taken as {letter} when nobody can be asked
      ```
-     A hard blocker (no agent can settle it) has `Recommended: none — {why}` (no step decides it) and a `Default if unanswered:` line saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
+     A hard blocker has `Recommended: none — {why}` (no step decides it) and `Default if unanswered:` saying the run stops when nobody can be asked. Default effects: `Accept` = `the item is recorded as accepted and the build moves on`, `Fix now` = `one more fix round runs before the build moves on` and `Stop` = `the run stops and hands over; the next run resumes here`. A step-6 pick reads `step 6 (goal: {goal}): {reason}`. Per `question`: word each so "yes" accepts the recommendation. State what the owner must decide, what each option does and the reason for the recommendation, in plain English, before naming any file, test or identifier.
 
    Items:
    - **If** `PAUSE_QUESTION` = `VERIFY_GAPS` **and** `PAUSE_STEP` = 10 → write one item per `Identified Gaps Log` line of `build-plan-verify-holistic-{RUN}-{HOLISTIC_ATTEMPT}.md`. Add the gap's last `BLOCKED` reason from `build-plan-gaps-remediate-holistic-{RUN}-*-log.md` when it has one.
@@ -313,8 +314,8 @@ A resume reads `verificationRecovery` before this section applies or asks; a non
        - Rewrite its rows in the `Derived Test Matrix` to match the new `TEST FIRST`.
        - Keep the task's number, title, group and meta line, `**Fixable:** false` included.
        - Keep it open; Step 7 builds it.
-     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task, because Step 14 reads the owner answer directly.
-     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` with no `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}` in place, apply any owner direction to it, and record `--fix-task=Q{n}={N}` instead of minting a new task.
+     - **If** the item is a `TESTS_LOOP` `Sensitive files` item → record `--answer=Q{n}={letter}` without `--fix-task` and write no plan task; Step 14 reads it directly.
+     - **If** the item is a `Sensitive files` gap on an unticked `TASK {N}` without `DONE — TASK {N}` in `build-plan-tasks-{GROUP}-log.md` → keep `TASK {N}`, apply any owner direction, and record `--fix-task=Q{n}={N}` instead of a new task.
      - **Else** → write a new task block:
        - Use the task-block form (`docs/templates/bkit-plan.md` § Agent Execution Runbook), numbered one above the plan's highest task.
        - Give it `**DONE WHEN:**` and `**TEST FIRST:**` the same way.
diff --git a/DETAILS.md b/DETAILS.md
index 8255e5bc9..3ea943ee0 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2932 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2935 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/context.js b/dist/commands/workflow/context.js
index cbe7b1367..a52820777 100644
--- a/dist/commands/workflow/context.js
+++ b/dist/commands/workflow/context.js
@@ -2133,55 +2133,152 @@ function loggedDone(dir) {
 const INVENTORY_SECTION = "Reuse Inventory";
 const ARCHITECTURE_SECTION = "Architecture & Component Changes";
 const DOCUMENTATION_SECTION = "Documentation Updates";
-const BREAKING_SECTION = "Breaking Changes & Naming Review";
-const SENSITIVE_LABEL = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*(.*)$/;
+const BREAKING_HEADING = /^breaking changes\b/i;
+const HUMAN_CONFIRMATION_HEADING = /^human confirmation\b/i;
+const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirmed\b/i;
+const SENSITIVE_LABEL = /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)(.*)$/i;
+const SENSITIVE_NONE_INLINE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
+const CHECKBOX_LINE = /^\s*[-*]\s+\[[ xX]\]/;
 /**
- * The plan's `**Sensitive-file changes:**` entry from `Breaking Changes & Naming Review`,
- * stopping before any subheading (such as `Human Confirmation`) or horizontal rule.
+ * Strips fenced code blocks and HTML comments from `lines`, returning the
+ * non-comment, non-fenced text of each line (blank string for skipped lines).
  */
-export function sensitiveFileChanges(lines) {
-    const body = planSection(lines, BREAKING_SECTION);
-    if (body === undefined)
-        return undefined;
-    const sectionLines = body.split("\n");
+function stripFencesAndComments(lines) {
+    const out = [];
     let fence = false;
-    let start = -1;
-    let inline = "";
-    for (let i = 0; i < sectionLines.length; i++) {
-        const line = sectionLines[i];
-        if (/^\s*(`{3,}|~{3,})/.test(line))
+    let inComment = false;
+    for (const raw of lines) {
+        if (!inComment && /^\s*(`{3,}|~{3,})/.test(raw)) {
             fence = !fence;
-        if (fence)
+            out.push("");
             continue;
-        if (/^#{1,6}\s+/.test(line) || /^\s*---+\s*$/.test(line))
-            break;
-        const m = SENSITIVE_LABEL.exec(line.trim());
-        if (m !== null) {
-            start = i;
-            inline = m[1].trim();
+        }
+        if (fence) {
+            out.push("");
+            continue;
+        }
+        let line = raw;
+        if (inComment) {
+            const end = line.indexOf("-->");
+            if (end < 0) {
+                out.push("");
+                continue;
+            }
+            line = line.slice(end + 3);
+            inComment = false;
+        }
+        line = line.replace(/<!--[\s\S]*?-->/g, "");
+        const open = line.indexOf("<!--");
+        if (open >= 0) {
+            line = line.slice(0, open);
+            inComment = true;
+        }
+        out.push(line);
+    }
+    return out;
+}
+/**
+ * Lines inside the first `## Breaking Changes...` / `### Breaking Changes...`
+ * section (outside code fences and HTML comments), up to the next heading of
+ * the same or higher level.
+ */
+function breakingChangesLines(lines) {
+    const clean = stripFencesAndComments(lines);
+    let start = -1;
+    let level = 0;
+    for (let i = 0; i < clean.length; i++) {
+        const m = /^(#{2,3})\s+(.*?)\s*$/.exec(clean[i]);
+        if (m === null)
+            continue;
+        if (BREAKING_HEADING.test(headingText(m[2]))) {
+            start = i + 1;
+            level = m[1].length;
             break;
         }
     }
     if (start < 0)
         return undefined;
-    const startIsBullet = /^[-*]\s+/.test(sectionLines[start].trimStart());
-    const collected = [sectionLines[start]];
-    let sawContent = inline.length > 0;
-    for (let i = start + 1; i < sectionLines.length; i++) {
+    const result = [];
+    for (let i = start; i < clean.length; i++) {
+        const h = /^(#{1,6})\s+/.exec(clean[i]);
+        if (h !== null && h[1].length <= level)
+            break;
+        result.push(clean[i]);
+    }
+    return result;
+}
+/** True when the plan's `Breaking Changes` section has a ticked `Breaking Changes confirmed` box. */
+export function isBreakingChangesConfirmed(lines) {
+    const section = breakingChangesLines(lines);
+    if (section === undefined)
+        return false;
+    return section.some((line) => BREAKING_CONFIRMED_BOX.test(line.trim()));
+}
+/**
+ * The plan's `Sensitive-file changes:` entries from `Breaking Changes` (matching
+ * `/^breaking changes\b/i` and skipping fenced code blocks and HTML comments),
+ * collecting all entries before `Human Confirmation`.
+ */
+export function sensitiveFileChanges(lines) {
+    const sectionLines = breakingChangesLines(lines);
+    if (sectionLines === undefined)
+        return undefined;
+    const blocks = [];
+    let i = 0;
+    while (i < sectionLines.length) {
         const line = sectionLines[i];
-        if (/^#{1,6}\s+/.test(line) || /^\s*---+\s*$/.test(line))
+        const h = /^(#{1,6})\s+(.*)$/.exec(line);
+        if (h !== null && HUMAN_CONFIRMATION_HEADING.test(headingText(h[2])))
             break;
-        if (line.trim() === "") {
-            if (sawContent)
-                break;
+        const m = SENSITIVE_LABEL.exec(line.trim());
+        if (m === null) {
+            i++;
             continue;
         }
-        if ((startIsBullet || inline.length > 0) && /^[-*]\s+/.test(line))
-            break;
-        collected.push(line);
-        sawContent = true;
+        const inline = m[1].trim();
+        const startIsBullet = /^[-*]\s+/.test(line.trimStart());
+        const inlineIsNone = inline.length > 0 && SENSITIVE_NONE_INLINE.test(inline);
+        const collected = [line];
+        let sawContent = inline.length > 0;
+        let j = i + 1;
+        while (j < sectionLines.length) {
+            const next = sectionLines[j];
+            if (/^#{1,6}\s+/.test(next) || /^\s*---+\s*$/.test(next))
+                break;
+            if (CHECKBOX_LINE.test(next))
+                break;
+            if (SENSITIVE_LABEL.test(next.trim()))
+                break;
+            if (next.trim() === "") {
+                if (!sawContent) {
+                    j++;
+                    continue;
+                }
+                let k = j + 1;
+                while (k < sectionLines.length && sectionLines[k].trim() === "")
+                    k++;
+                const peek = k < sectionLines.length ? sectionLines[k] : "";
+                const isLooseBullet = startIsBullet
+                    ? /^\s+[-*]\s+/.test(peek) && !CHECKBOX_LINE.test(peek)
+                    : /^[-*]\s+/.test(peek.trimStart()) && !CHECKBOX_LINE.test(peek);
+                if (isLooseBullet && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
+                    j++;
+                    continue;
+                }
+                break;
+            }
+            if (startIsBullet && /^[-*]\s+/.test(next))
+                break;
+            if (inlineIsNone && /^[-*]\s+/.test(next.trimStart()))
+                break;
+            collected.push(next);
+            sawContent = true;
+            j++;
+        }
+        blocks.push(collected.join("\n").trim());
+        i = j;
     }
-    return collected.join("\n").trim();
+    return blocks.length > 0 ? blocks.join("\n") : undefined;
 }
 /** Backticked repo-relative paths in `text`, normalised. */
 const backticked = (text) => rawSpans(text).map((s) => path.posix.normalize(s));
@@ -2356,7 +2453,7 @@ export function briefText(o) {
         if (body !== undefined && body !== "")
             out.push(`### ${name}`, "", body, "");
     }
-    const sensitive = sensitiveFileChanges(lines);
+    const sensitive = isBreakingChangesConfirmed(lines) ? sensitiveFileChanges(lines) : undefined;
     if (sensitive !== undefined)
         out.push("### Sensitive-file changes", "", sensitive, "");
     const isSkipped = (t) => !o.isDone(t) && (o.skipped?.has(t.task) ?? false);
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 06e761794..1bb92a16b 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -1056,15 +1056,40 @@ export const BARE_COUNT_QUESTIONS = [
     "PLAN_REVIEW",
 ];
 const HARD_BLOCKER_POINT = "workflow:build.hard-blocker-accept";
-const PLAN_REVIEW_SENSITIVE_LABEL = /(?:\*\*)?Sensitive-file changes:(?:\*\*)?[ \t]*(.*)$/i;
+const PLAN_REVIEW_SENSITIVE_LABEL = /(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)/i;
 const PLAN_REVIEW_SENSITIVE_NONE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
 const PLAN_REVIEW_OPTION_OR_META = /^(?:[A-Z]\)\s+|Recommended:|Default if unanswered:)/;
-const PLAN_REVIEW_CLOSING_NOTE = /\.\s+Choosing\s+`?Accept`?\b[\s\S]*$/i;
+const PLAN_REVIEW_CLOSING_NOTE = /\.\s+(?:Choosing\s+`?Accept`?\b|`?Accept`?\s+approves\b|Accept\s+the\s+plan\b)[\s\S]*$/i;
 const PLAN_REVIEW_CLOSING_LINE = /^(?:Choosing\s+`?Accept`?\b|Accept\s+the\s+plan\b|`?Accept`?\s+approves\b)/i;
+/** Replaces inline code spans with spaces of equal length so label matching ignores them. */
+function maskInlineCode(line) {
+    let out = "";
+    let i = 0;
+    while (i < line.length) {
+        if (line[i] === "`") {
+            let run = 0;
+            while (i + run < line.length && line[i + run] === "`")
+                run++;
+            const delim = "`".repeat(run);
+            const close = line.indexOf(delim, i + run);
+            if (close >= 0) {
+                out += " ".repeat(close + run - i);
+                i = close + run;
+                continue;
+            }
+            out += delim;
+            i += run;
+            continue;
+        }
+        out += line[i];
+        i++;
+    }
+    return out;
+}
 /**
  * Extracts non-`None` `Sensitive-file changes` explicitly listed in a `PLAN_REVIEW` question's
  * stem (before its option lines). Returns `null` when absent, `None`, or only mentioned in prose
- * without a `Sensitive-file changes:` label.
+ * or inline code without a `Sensitive-file changes:` label.
  */
 export function planReviewSensitiveChanges(itemText) {
     const lines = itemText.split(/\r?\n/);
@@ -1077,10 +1102,11 @@ export function planReviewSensitiveChanges(itemText) {
     let start = -1;
     let inline = "";
     for (let i = 0; i < stem.length; i++) {
-        const m = PLAN_REVIEW_SENSITIVE_LABEL.exec(stem[i]);
+        const line = stem[i];
+        const m = PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(line));
         if (m !== null) {
             start = i;
-            inline = m[1].trim();
+            inline = line.slice(m.index + m[0].length).trim();
             break;
         }
     }
@@ -1099,9 +1125,17 @@ export function planReviewSensitiveChanges(itemText) {
         for (let i = start + 1; i < stem.length; i++) {
             const trimmed = stem[i].trim();
             if (trimmed === "") {
-                if (collected.length > 0)
-                    break;
-                continue;
+                if (collected.length === 0)
+                    continue;
+                let next = i + 1;
+                while (next < stem.length && stem[next].trim() === "")
+                    next++;
+                if (next < stem.length &&
+                    /^[-*]\s+/.test(stem[next].trim()) &&
+                    !PLAN_REVIEW_CLOSING_LINE.test(stem[next].trim())) {
+                    continue;
+                }
+                break;
             }
             if (PLAN_REVIEW_CLOSING_LINE.test(trimmed))
                 break;
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 890dd3106..0702fe1ec 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -10,7 +10,7 @@
 import * as fs from "node:fs";
 import * as path from "node:path";
 import { CommandError, EXIT, runGit, } from "../lib.js";
-import { sensitiveFileChanges } from "./context.js";
+import { isBreakingChangesConfirmed, sensitiveFileChanges } from "./context.js";
 import { FID_PATTERNS } from "./fids.js";
 import { decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
@@ -325,46 +325,21 @@ function markdownCodeSpan(code) {
     const pad = code.startsWith("`") || code.endsWith("`") ? " " : "";
     return `${fence}${pad}${code}${pad}${fence}`;
 }
-const SENSITIVE_LABEL_PREFIX = /^(?:[-*]\s+)?\*\*Sensitive-file changes:\*\*\s*/i;
+const SENSITIVE_LABEL_PREFIX = /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
 const SENSITIVE_NONE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
-const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirmed\b/i;
 function extractSensitiveChanges(planText) {
     const raw = sensitiveFileChanges(planText.split(/\r?\n/));
     if (raw === undefined)
         return "";
-    const body = raw.replace(SENSITIVE_LABEL_PREFIX, "").trim();
+    const body = raw
+        .split("\n")
+        .map((line) => line.replace(SENSITIVE_LABEL_PREFIX, ""))
+        .join("\n")
+        .trim();
     if (body === "" || SENSITIVE_NONE.test(body))
         return "";
     return body;
 }
-function isBreakingChangesConfirmed(lines) {
-    let start = -1;
-    let level = 0;
-    for (let i = 0; i < lines.length; i++) {
-        const m = /^(#{2,3})\s+(.*?)\s*$/.exec(lines[i].text);
-        if (m === null)
-            continue;
-        const title = m[2]
-            .replace(/^[^A-Za-z0-9]+/, "")
-            .trim()
-            .toLowerCase();
-        if (/^breaking changes\b/.test(title)) {
-            start = i;
-            level = m[1].length;
-            break;
-        }
-    }
-    if (start === -1)
-        return false;
-    for (const line of lines.slice(start + 1)) {
-        const h = /^(#{1,6})\s+/.exec(line.text);
-        if (h !== null && h[1].length <= level)
-            break;
-        if (BREAKING_CONFIRMED_BOX.test(line.text.trim()))
-            return true;
-    }
-    return false;
-}
 /**
  * Extracts a concise (~15-line) plan summary comment from `planText`, scanning the full text
  * for up to two `[check this first]` points, filling missing sections with `"not in this plan"`,
@@ -373,7 +348,7 @@ function isBreakingChangesConfirmed(lines) {
 export function extractPlanSummary(planText, opts = {}) {
     const parsed = parseMarkdownLines(planText);
     const sensitiveChanges = extractSensitiveChanges(planText);
-    const sensitiveConfirmed = isBreakingChangesConfirmed(parsed);
+    const sensitiveConfirmed = isBreakingChangesConfirmed(planText.split(/\r?\n/));
     const checkFirst = [];
     for (const line of parsed) {
         if (!CHECK_FIRST_TAG.test(line.plain))
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 0afae59d5..ab4ddcf66 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2932 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2935 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -284,7 +284,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_challenge["challenge<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_compaction_advice["compaction-advice<br/>14 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>5 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_context["context<br/>148 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_context["context<br/>151 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_decisions["decisions<br/>55 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
@@ -296,9 +296,9 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>90 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>91 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>56 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plans["plans<br/>31 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plans["plans<br/>30 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>28 symbols · 1 files"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 9ce19f332..21fb16547 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1019,3 +1019,4 @@
 {"schema":3,"ts":1798399616831,"firstTs":1798399616831,"updates":1,"kind":"deferral","key":"1369-step-15-automatic-challenge-low-bkit-core-engine-commands-workflow-run-facts-ts-630-fe0b53a7","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1369-step-15-automatic"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/run-facts.ts:630: Unguarded `replaySkippedByReason` aggregation on plain `{}` objects in `run-facts.ts`, `analysis.ts`, and `scripts/harvest/bkit-harvest.mjs` allows prototype property corruption and unescaped Markdown table injection. Done when: `buildBlock` (`run-facts.ts`), `computeTestProofStats` (`analysis.ts`), and `renderReport` (`scripts/harvest/bkit-harvest.mjs`) aggregate `replaySkippedByReason` into null-prototype maps (`Object.create(null)` or `Map`) filtered against the closed `REPLAY_SKIP_REASONS` allowlist (ignoring prototype keys like `toString`, `constructor`, and `__proto__` and unknown keys), and table renderers escape `|` and newlines in cell text","source":".bkit/core/engine/commands/workflow/run-facts.ts:630","status":"OPEN"}
 {"schema":3,"ts":1798362122793,"firstTs":1797686900054,"updates":3,"kind":"deferral","key":"1143-cursor-grok-config-permission-mode-check","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1143","1339","https://github.com/cbartens/bkit/issues/1339"],"status":"CLOSED","reason":"needs-decision","category":"tooling","severity":"MEDIUM","summary":"`bkit check` does not read the user-level mode of the newer unified Cursor CLI, `[ui] permission_mode` in `~/.grok/config.toml`, so a Cursor CLI set to ask before every tool call gets no advisory","description":"Closed without a change: the owner dropped the advisory on 2026-12-27 and closed #1339 as not planned."}
 {"schema":3,"ts":1798362122798,"firstTs":1797462491380,"updates":2,"kind":"deferral","key":"1156-oos-plan-update-stub-verdict-header","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1156","https://github.com/cbartens/bkit/issues/1156","docs/plans/202612/1156-update-step-engine-plan.md","plan-update-stub-keeps-prior-verdict-header"],"status":"TRIAGED","reason":"scope-declared","category":"agentic","severity":"LOW","summary":"The open failure where bkit-plan-update seeds a later plan copy with the prior verdict header still in the body is in scope of #1156","description":"Task 7 of the #1156 plan adds --strip-header to the command that starts a new plan version."}
+{"schema":3,"ts":1798435452755,"firstTs":1798435452755,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1410-9e6566a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1410: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed. Done when: `approvedPlanReviewSensitiveChanges` fails closed (returning `null`) whenever the `status.jsonl` beside the decision file contains any malformed line rather than dropping corrupt lines via `sanitizeStatusText`, so a truncated revocation or rejection row cannot leave a stale owner `Accept` authorizing sensitive-file edits","source":".bkit/core/engine/commands/workflow/open-decision.ts:1410","status":"OPEN"}
