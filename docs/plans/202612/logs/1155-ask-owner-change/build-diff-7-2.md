diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 9ea038ee9..ba6c00696 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -714,7 +714,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (already proved reds omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tests.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
-   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Test files only.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
 5. Finish:
@@ -742,7 +742,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 7. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-tasks.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls). Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
    With configured fallback, add Helper identity: `{HELPER_WHO}`.
-   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
 8. Finish:
@@ -897,7 +897,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       - **Else** → **Failure Path**.
 3. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    For verify:
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
    For holistic:
@@ -1175,7 +1175,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 4. **Subagent:** Invoke `.agents/plugins/bkit/agents/bkit-debug-failure-remediate.md` using `invoke_subagent` / `swarm` route (per **Subagent spawns**):
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Your working directory is `{WORKTREE_PATH}`: resolve every file path against `{WORKTREE_PATH}`, and prefix every `run_command` call with `cd "{WORKTREE_PATH}" && ...` (`run_command` does not persist `cd` across calls).
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index ed7375078..d374e3308 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -715,7 +715,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (already proved reds omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
-   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Test files only.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
 5. Finish:
@@ -743,7 +743,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
    With configured fallback, add Helper identity: `{HELPER_WHO}`.
-   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
 8. Finish:
@@ -898,7 +898,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       - **Else** → **Failure Path**.
 3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    For verify:
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
    For holistic:
@@ -1176,7 +1176,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `spawn_agent` tool (`fork_turns: "none"`):
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
diff --git a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
index b7bf6ba43..6fef2a941 100644
--- a/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
+++ b/.bkit/core/engine/audits/workflows/sensitive-files.test.ts
@@ -898,4 +898,68 @@ describe("the Sensitive files rule with PLAN_REVIEW owner approval", () => {
     ).toMatch(/sensitive-file `?Fix now`?/);
     expect(readLine, "bkit-build.md still passes owner PLAN_REVIEW").toContain("PLAN_REVIEW");
   });
+
+  it("build steps 7, 9 and 14 forward prior-run owner PLAN_REVIEW decisions alongside current-run pauses", () => {
+    const build = read("workflows/bkit-build.md");
+    const crossRunGlob = /(?:build-decision|\*-decision)-\*\.md/;
+
+    const step7Start = build.indexOf("### 🧠 Step 7 — Plan Execute");
+    const step7End = build.indexOf("### 🔒 Gate 7");
+    expect(step7Start, "bkit-build.md has Step 7").toBeGreaterThan(-1);
+    expect(step7End, "bkit-build.md has Gate 7 after Step 7").toBeGreaterThan(step7Start);
+    const step7 = build.slice(step7Start, step7End);
+
+    const step7Sub4Reads = invokeReadLines(subStep(step7, 4), "bkit-build-plan-tests");
+    expect(step7Sub4Reads, "Step 7 sub-step 4 invokes @bkit-build-plan-tests once").toHaveLength(1);
+    expect(
+      step7Sub4Reads[0]!,
+      "Step 7 sub-step 4 (@bkit-build-plan-tests) reads prior-run decision files across runs",
+    ).toMatch(crossRunGlob);
+    expect(step7Sub4Reads[0]!, "Step 7 sub-step 4 forwards owner PLAN_REVIEW").toContain(
+      "PLAN_REVIEW",
+    );
+
+    const step7Sub7Reads = invokeReadLines(subStep(step7, 7), "bkit-build-plan-tasks");
+    expect(step7Sub7Reads, "Step 7 sub-step 7 invokes @bkit-build-plan-tasks once").toHaveLength(1);
+    expect(
+      step7Sub7Reads[0]!,
+      "Step 7 sub-step 7 (@bkit-build-plan-tasks) reads prior-run decision files across runs",
+    ).toMatch(crossRunGlob);
+    expect(step7Sub7Reads[0]!, "Step 7 sub-step 7 forwards owner PLAN_REVIEW").toContain(
+      "PLAN_REVIEW",
+    );
+
+    const step9Start = build.indexOf("### 🧠 Step 9 — Plan Gaps Remediate");
+    const step9End = build.indexOf("### 🔒 Gate 9");
+    expect(step9Start, "bkit-build.md has Step 9").toBeGreaterThan(-1);
+    expect(step9End, "bkit-build.md has Gate 9 after Step 9").toBeGreaterThan(step9Start);
+    const step9Sub3Reads = invokeReadLines(
+      subStep(build.slice(step9Start, step9End), 3),
+      "bkit-build-plan-gaps-remediate",
+    );
+    expect(
+      step9Sub3Reads,
+      "Step 9 sub-step 3 invokes @bkit-build-plan-gaps-remediate once",
+    ).toHaveLength(1);
+    expect(
+      step9Sub3Reads[0]!,
+      "Step 9 sub-step 3 (@bkit-build-plan-gaps-remediate) reads prior-run decision files across runs",
+    ).toMatch(crossRunGlob);
+    expect(step9Sub3Reads[0]!, "Step 9 sub-step 3 forwards owner PLAN_REVIEW").toContain(
+      "PLAN_REVIEW",
+    );
+
+    const step14Start = build.indexOf("## 🧠 Step 14 — Failure Remediate");
+    const step14End = build.indexOf("### 🔒 Gate 14");
+    expect(step14Start, "bkit-build.md has Step 14").toBeGreaterThan(-1);
+    expect(step14End, "bkit-build.md has Gate 14 after Step 14").toBeGreaterThan(step14Start);
+    const step14Sub3 = subStep(build.slice(step14Start, step14End), 3);
+    expect(
+      step14Sub3,
+      "Step 14 sub-step 3 (APPROVED_SENSITIVE) checks prior-run decision files across runs",
+    ).toMatch(crossRunGlob);
+    expect(step14Sub3, "Step 14 sub-step 3 includes owner PLAN_REVIEW approvedSensitive").toContain(
+      "PLAN_REVIEW",
+    );
+  });
 });
diff --git a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
index 7748f387c..19aad4ee3 100644
--- a/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
+++ b/.bkit/core/engine/audits/workflows/workflow-shape.test.ts
@@ -239,7 +239,7 @@ it("Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-dec
   expect(failureFix).toContain("Hold as `APPROVED_SENSITIVE`");
   expect(failureFix).toContain("`Breaking Changes confirmed` is ticked");
   expect(failureFix).toContain("owner-answered `Fix now` `Sensitive files`");
-  expect(failureFix).toContain("build-decision-{RUN}-*.md");
+  expect(failureFix).toContain("build-decision-*.md");
   expect(failureFix).toContain("`Approved sensitive files`: `{APPROVED_SENSITIVE}`");
 });
 
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 7f5941815..21ee1cb73 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -7,6 +7,7 @@ import { afterEach, describe, expect, it, vi } from "vitest";
 
 import {
   approvedPlanReviewSensitiveChanges,
+  checkProblem,
   decisionHeader,
   decisionItems,
   gateRerun,
@@ -1979,4 +1980,279 @@ describe("planReviewSensitiveChanges", () => {
       "`.github/workflows/release.yml` — bump node",
     );
   });
+
+  it("checkProblem and approvedPlanReviewSensitiveChanges handle trailing periods, symmetrical set checks, and multi-block labels", () => {
+    const planRel = "docs/plans/202612/1155-t19-plan.md";
+    const decRel = "docs/plans/202612/logs/1155-t19/build-decision-1-1.md";
+    const statusRel = "docs/plans/202612/logs/1155-t19/status.jsonl";
+    const ownerStatus = `${[
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-27T00:00:00Z",
+        plan: planRel,
+      }),
+      JSON.stringify({
+        type: "decision-counts",
+        workflow: "build",
+        file: decRel,
+        at: "2026-12-27T00:01:00Z",
+      }),
+      JSON.stringify({
+        type: "decision-answer",
+        workflow: "build",
+        file: decRel,
+        q: 1,
+        answer: "Accept — owner approved",
+        by: "owner",
+        assumed: false,
+        at: "2026-12-27T00:02:00Z",
+      }),
+    ].join("\n")}\n`;
+
+    // 1. Period-terminated plan entry paired with ". Choosing Accept approves them."
+    const periodPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step.",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const periodDecision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step. Choosing Accept approves them.",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const periodRead = makePlanReviewRead({
+      [planRel]: periodPlan,
+      [decRel]: periodDecision,
+      [statusRel]: ownerStatus,
+    });
+    expect(checkProblem(periodRead, decRel)).toBeNull();
+    expect(approvedPlanReviewSensitiveChanges(periodRead, decRel)).toContain(
+      "`.github/workflows/ci.yml` — add cache step",
+    );
+
+    // 2a. Non-hardcoded closing prose after a bullet list stops cleanly before the prose.
+    const bulletPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const closingProseDecision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:**",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml` — add cache step",
+      "Review this diff before approving the build.",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const closingProseRead = makePlanReviewRead({
+      [planRel]: bulletPlan,
+      [decRel]: closingProseDecision,
+      [statusRel]: ownerStatus,
+    });
+    expect(checkProblem(closingProseRead, decRel)).toBeNull();
+    expect(approvedPlanReviewSensitiveChanges(closingProseRead, decRel)).toBe(
+      "- `.github/workflows/ci.yml` — add cache step",
+    );
+
+    // 2b. Extra unlisted sensitive-file line is rejected symmetrically by both checkProblem and approvedPlanReviewSensitiveChanges.
+    const extraLineDecision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:**",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml` — add cache step",
+      "- `.github/workflows/release.yml` — bump node",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+      "",
+    ].join("\n");
+    const extraLineRead = makePlanReviewRead({
+      [planRel]: bulletPlan,
+      [decRel]: extraLineDecision,
+      [statusRel]: ownerStatus,
+    });
+    expect(checkProblem(extraLineRead, decRel)).not.toBeNull();
+    expect(approvedPlanReviewSensitiveChanges(extraLineRead, decRel)).toBeNull();
+
+    // 3. Multi-block standalone Sensitive-file changes: labels in Q1's stem.
+    const multiBlockPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml` — add cache step",
+      "",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/release.yml` — bump node",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const multiBlockQ1 = [
+      "**Q1 — Plan review:**",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/ci.yml` — add cache step",
+      "",
+      "**Sensitive-file changes:**",
+      "- `.github/workflows/release.yml` — bump node",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: none — only you can approve a sensitive-file change",
+      "Default if unanswered: the run waits for you",
+    ].join("\n");
+    const extractedMulti = planReviewSensitiveChanges(multiBlockQ1);
+    expect(extractedMulti).toContain("`.github/workflows/ci.yml` — add cache step");
+    expect(extractedMulti).toContain("`.github/workflows/release.yml` — bump node");
+
+    const multiBlockDecision = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${planRel}`,
+      "Pause step: 4",
+      "",
+      multiBlockQ1,
+      "",
+    ].join("\n");
+    const multiBlockRead = makePlanReviewRead({
+      [planRel]: multiBlockPlan,
+      [decRel]: multiBlockDecision,
+      [statusRel]: ownerStatus,
+    });
+    expect(checkProblem(multiBlockRead, decRel)).toBeNull();
+    expect(approvedPlanReviewSensitiveChanges(multiBlockRead, decRel)).toContain(
+      "`.github/workflows/release.yml` — bump node",
+    );
+  });
+
+  it("planUntickedSensitiveChanges and whoMayAnswer fail closed when Plan header is stale or decision path is worktree-relative", () => {
+    const planText = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+
+    // 1. Stale/missing Plan: header falls back to workflow-started.plan for planUntickedSensitiveChanges and whoMayAnswer,
+    //    while approvedPlanReviewSensitiveChanges still refuses an unreadable Plan: header.
+    const realPlanRel = "docs/plans/202612/1155-t21-plan.md";
+    const missingPlanRel = "docs/plans/202612/1155-typo-plan.md";
+    const decRel = "docs/plans/202612/logs/1155-t21/build-decision-1-1.md";
+    const statusRel = "docs/plans/202612/logs/1155-t21/status.jsonl";
+    const staleDecText = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${missingPlanRel}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: A) Accept — looks ready",
+      "Default if unanswered: A) Accept",
+      "",
+    ].join("\n");
+    const staleStatus = `${[
+      JSON.stringify({
+        type: "workflow-started",
+        workflow: "build",
+        at: "2026-12-27T00:00:00Z",
+        plan: realPlanRel,
+      }),
+      JSON.stringify({
+        type: "decision-counts",
+        workflow: "build",
+        file: decRel,
+        at: "2026-12-27T00:01:00Z",
+      }),
+    ].join("\n")}\n`;
+    const staleRead = makePlanReviewRead({
+      [realPlanRel]: planText,
+      [decRel]: staleDecText,
+      [statusRel]: staleStatus,
+    });
+    expect(planUntickedSensitiveChanges(staleRead, decRel, decisionHeader(staleDecText))).toBe(
+      "`.github/workflows/ci.yml` — add cache step",
+    );
+    const staleQ1 = parseDecisionItems(staleDecText)[0]!;
+    expect(whoMayAnswer(staleRead, decRel, staleQ1, "A) Accept — approve and build")).toEqual({
+      by: "owner",
+      point: "workflow:build.sensitive-file",
+    });
+
+    // 2. Relative worktree decision path resolves Plan: against the worktree prefix before /docs/plans/.
+    const wtRel = ".worktrees/1155-wt";
+    const wtPlanHeader = "docs/plans/202612/1155-wt-plan.md";
+    const wtPlanKey = `${wtRel}/${wtPlanHeader}`;
+    const wtDecRel = `${wtRel}/docs/plans/202612/logs/1155-wt/build-decision-1-1.md`;
+    const wtStatusRel = `${wtRel}/docs/plans/202612/logs/1155-wt/status.jsonl`;
+    const wtDecText = [
+      "Question: PLAN_REVIEW",
+      "From: plan",
+      `Plan: ${wtPlanHeader}`,
+      "Pause step: 4",
+      "",
+      "**Q1 — Plan review:** The plan is ready to build. Accept it?",
+      "A) Accept — approve and build",
+      "B) Stop — hand over",
+      "Recommended: A) Accept — looks ready",
+      "Default if unanswered: A) Accept",
+      "",
+    ].join("\n");
+    const wtRead = makePlanReviewRead({
+      [wtPlanKey]: planText,
+      [wtDecRel]: wtDecText,
+      [wtStatusRel]: `${JSON.stringify({
+        type: "decision-counts",
+        workflow: "build",
+        file: wtDecRel,
+        at: "2026-12-27T00:01:00Z",
+      })}\n`,
+    });
+    expect(planUntickedSensitiveChanges(wtRead, wtDecRel, decisionHeader(wtDecText))).toBe(
+      "`.github/workflows/ci.yml` — add cache step",
+    );
+    const wtQ1 = parseDecisionItems(wtDecText)[0]!;
+    expect(whoMayAnswer(wtRead, wtDecRel, wtQ1, "A) Accept — approve and build")).toEqual({
+      by: "owner",
+      point: "workflow:build.sensitive-file",
+    });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 890552a18..88e2f6a50 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -620,11 +620,16 @@ export function checkProblem(read: ReadText, rel: string): string | null {
         if (listed === null) {
           return 'Q1: plan has unticked Sensitive-file changes; list them in the PLAN_REVIEW question and set "Recommended: none — only you can approve a sensitive-file change"';
         }
-        const listedLines = new Set(normalizeSensitiveLines(listed));
+        const listedLines = normalizeSensitiveLines(listed);
+        const listedSet = new Set(listedLines);
         const planLines = normalizeSensitiveLines(untickedSensitive);
-        if (!planLines.every((line) => listedLines.has(line))) {
+        const planSet = new Set(planLines);
+        if (!planLines.every((line) => listedSet.has(line))) {
           return "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
         }
+        if (listedLines.length === 0 || !listedLines.every((line) => planSet.has(line))) {
+          return "Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan";
+        }
         if (q1.recommended !== null) {
           return 'Q1: PLAN_REVIEW with unticked Sensitive-file changes must set "Recommended: none — {why}"';
         }
@@ -1313,6 +1318,7 @@ export function planReviewSensitiveChanges(itemText: string): string | null {
     if (PLAN_REVIEW_OPTION_OR_META.test(line.trim())) break;
     stem.push(line);
   }
+  const blocks: string[] = [];
   for (let start = 0; start < stem.length; start++) {
     const trimmedStart = stem[start]!.trimStart();
     const m = PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(trimmedStart));
@@ -1320,40 +1326,53 @@ export function planReviewSensitiveChanges(itemText: string): string | null {
     const inline = trimmedStart.slice(m.index + m[0].length).trim();
     const collected: string[] = [];
     let closedInline = false;
+    let sawListItem = false;
     if (inline !== "") {
       const cleaned = inline.replace(PLAN_REVIEW_CLOSING_NOTE, "").trim();
       closedInline = cleaned.length < inline.length;
       if (cleaned === "" || PLAN_REVIEW_SENSITIVE_NONE.test(cleaned)) continue;
       collected.push(cleaned);
     }
+    let end = start + 1;
     if (!closedInline) {
       for (let i = start + 1; i < stem.length; i++) {
-        const trimmed = stem[i]!.trim();
+        end = i;
+        const trimmedStartLine = stem[i]!.trimStart();
+        if (PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(trimmedStartLine))) break;
+        const trimmed = trimmedStartLine.trimEnd();
         if (trimmed === "") {
           if (collected.length === 0) continue;
           let next = i + 1;
           while (next < stem.length && stem[next]!.trim() === "") next++;
           if (
             next < stem.length &&
-            /^[-*]\s+/.test(stem[next]!.trim()) &&
-            !PLAN_REVIEW_CLOSING_LINE.test(stem[next]!.trim())
+            /^(?:[-*]|\d+[.)])\s+/.test(stem[next]!.trim()) &&
+            !PLAN_REVIEW_CLOSING_LINE.test(stem[next]!.trim()) &&
+            !PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(stem[next]!.trimStart()))
           ) {
             continue;
           }
           break;
         }
         if (PLAN_REVIEW_CLOSING_LINE.test(trimmed)) break;
+        const isListItem = /^(?:[-*]|\d+[.)])\s+/.test(trimmed);
+        if (sawListItem && !isListItem && !/^[ \t]+/.test(stem[i]!)) break;
         const lineTrimmedEnd = stem[i]!.trimEnd();
         const lineCleaned = lineTrimmedEnd.replace(PLAN_REVIEW_CLOSING_NOTE, "").trimEnd();
         if (lineCleaned.trim() === "") break;
         collected.push(lineCleaned);
+        if (isListItem) sawListItem = true;
+        end = i + 1;
         if (lineCleaned.length < lineTrimmedEnd.length) break;
       }
     }
     const body = collected.join("\n").trim();
-    if (body !== "" && !PLAN_REVIEW_SENSITIVE_NONE.test(body)) return body;
+    if (body !== "" && !PLAN_REVIEW_SENSITIVE_NONE.test(body)) {
+      blocks.push(body);
+    }
+    start = end - 1;
   }
-  return null;
+  return blocks.length > 0 ? blocks.join("\n") : null;
 }
 
 /** Reads the plan text referenced by a decision file (`Plan:` header, else `workflow-started`, `runPlanPath` or flat `plan.md`). */
@@ -1362,19 +1381,32 @@ function readReferencedPlanText(
   rel: string,
   header: Record<string, string>,
   statusRel = "",
+  allowFallbackOnUnreadableHeader = false,
 ): { planRel: string; text: string | null } | null {
+  const checkoutPrefix = (p: string): string => {
+    if (p === "") return "";
+    const norm = p.replace(/\\/g, "/");
+    const at = norm.lastIndexOf("/docs/plans/");
+    return at > 0 ? norm.slice(0, at) : "";
+  };
   const resolvePlan = (p: string): string => {
     if (path.isAbsolute(p)) return p;
-    const anchor = path.isAbsolute(rel) ? rel : path.isAbsolute(statusRel) ? statusRel : "";
-    if (anchor !== "") {
-      const top = checkoutOf(anchor, "");
-      if (top !== "") return path.join(top, p);
+    const prefix = checkoutPrefix(rel) || checkoutPrefix(statusRel);
+    if (prefix !== "") {
+      const normP = p.replace(/\\/g, "/");
+      if (normP.startsWith(`${prefix}/`)) return p;
+      return path.isAbsolute(rel) || path.isAbsolute(statusRel)
+        ? path.join(prefix, p)
+        : `${prefix}/${normP}`;
     }
     return p;
   };
   const fromHeader = header.Plan?.trim() ?? "";
   if (fromHeader !== "") {
-    return { planRel: fromHeader, text: read(resolvePlan(fromHeader)) };
+    const text = read(resolvePlan(fromHeader));
+    if (text !== null || !allowFallbackOnUnreadableHeader) {
+      return { planRel: fromHeader, text };
+    }
   }
   const besideRel = path.join(path.dirname(rel), "status.jsonl");
   const rawStatus = (statusRel !== "" ? read(statusRel) : null) ?? read(besideRel);
@@ -1410,7 +1442,7 @@ export function planUntickedSensitiveChanges(
   header: Record<string, string>,
   statusRel = "",
 ): string | null {
-  const referenced = readReferencedPlanText(read, rel, header, statusRel);
+  const referenced = readReferencedPlanText(read, rel, header, statusRel, true);
   if (referenced === null || referenced.text === null) return null;
   if (isBreakingChangesConfirmed(referenced.text.split(/\r?\n/))) return null;
   const sensitive = extractSensitiveChanges(referenced.text);
diff --git a/.bkit/core/engine/commands/workflow/plan-blocks.test.ts b/.bkit/core/engine/commands/workflow/plan-blocks.test.ts
index e77664aa7..7fb41bc54 100644
--- a/.bkit/core/engine/commands/workflow/plan-blocks.test.ts
+++ b/.bkit/core/engine/commands/workflow/plan-blocks.test.ts
@@ -6,6 +6,8 @@ import { describe, expect, it } from "vitest";
 import {
   codeSpan,
   derivedTestMatrix,
+  extractSensitiveChanges,
+  isBreakingChangesConfirmed,
   outOfScope,
   parsePlanBlocks,
   reuseInventory,
@@ -579,3 +581,62 @@ it("parses matrix Type column and classifies e2e in testTier", () => {
   expect(matrix!.typeColumn).toBe(1);
   expect(matrix!.rows.map((r) => r.tier)).toEqual(["Unit", "Integration", "E2E"]);
 });
+
+it("breakingChangesLines and isBreakingChangesConfirmed ignore nested fences and inline-code comment tokens", () => {
+  // 1. Nested 4-backtick fence containing a 3-backtick inner fence and a ticked confirmation example
+  //    must not spoof isBreakingChangesConfirmed (true) or shadow the real unticked section.
+  const nestedFenceSpoof = [
+    "# Plan",
+    "",
+    "## Example",
+    "````markdown",
+    "```markdown",
+    "## Breaking Changes & Naming Review",
+    "- [x] **Breaking Changes confirmed**",
+    "```",
+    "````",
+    "",
+    "## Breaking Changes & Naming Review",
+    "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+    "",
+    "### Human Confirmation",
+    "- [ ] **Breaking Changes confirmed**",
+    "",
+  ];
+  expect(isBreakingChangesConfirmed(nestedFenceSpoof)).toBe(false);
+  expect(extractSensitiveChanges(nestedFenceSpoof.join("\n"))).toContain(
+    ".github/workflows/ci.yml",
+  );
+
+  // 2. Earlier inline-code HTML comment opener must not silence Breaking Changes / Sensitive-file changes.
+  const inlineCommentOpener = [
+    "# Plan",
+    "",
+    "## Context",
+    "Markers start with `<!--` in generated docs.",
+    "",
+    "## Breaking Changes & Naming Review",
+    "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+    "",
+    "### Human Confirmation",
+    "- [ ] **Breaking Changes confirmed**",
+    "",
+  ].join("\n");
+  expect(extractSensitiveChanges(inlineCommentOpener)).toContain(".github/workflows/ci.yml");
+
+  // 3. Line-leading triple-backtick inline code span (info string contains backticks) is not a fence opener.
+  const inlineTripleBacktick = [
+    "# Plan",
+    "",
+    "## Context",
+    "```inline code``` mentions a token on its own line.",
+    "",
+    "## Breaking Changes & Naming Review",
+    "**Sensitive-file changes:** `.husky/pre-push` — enforce gate order",
+    "",
+    "### Human Confirmation",
+    "- [ ] **Breaking Changes confirmed**",
+    "",
+  ].join("\n");
+  expect(extractSensitiveChanges(inlineTripleBacktick)).toContain(".husky/pre-push");
+});
diff --git a/.bkit/core/engine/commands/workflow/plan-blocks.ts b/.bkit/core/engine/commands/workflow/plan-blocks.ts
index 08d0f0d9e..f486034ef 100644
--- a/.bkit/core/engine/commands/workflow/plan-blocks.ts
+++ b/.bkit/core/engine/commands/workflow/plan-blocks.ts
@@ -337,15 +337,22 @@ const GROUP_HEAD = /^###\s+(?:TASK\s+)?GROUP\s+(\d+):\s*(.*)$/;
 export const TASK_HEAD = /^\s*- \[([ xX])\] \*\*TASK (\d+):\*\*\s*(.*)$/;
 const LABEL_LINE = /^(\s*)(?:- )?\*\*([A-Za-z][A-Za-z -]*?):\*\*\s*(.*)$/;
 const SUB_BULLET = /^(\s*)- (.*)$/;
-const FENCE = /^\s*(`{3,}|~{3,})/;
+const FENCE = /^\s*(`{3,}|~{3,})(.*)$/;
 const FENCE_CLOSE = /^\s*(`{3,}|~{3,})\s*$/;
 
 /** The open fence after a line; closing fences match its character and minimum length. */
 export function nextFence(line: string, open: string | null): string | null {
-  const mark = FENCE.exec(line)?.[1];
+  const m = FENCE.exec(line);
+  const mark = m?.[1];
+  if (mark === undefined) return open;
+  if (open === null) {
+    // CommonMark: backtick fence info strings cannot contain backticks.
+    if (mark[0] === "`" && m![2]!.includes("`")) return null;
+    return mark;
+  }
   // A closing fence carries no info string: only the fence characters and spaces.
-  const closes = open !== null && mark?.startsWith(open) === true && FENCE_CLOSE.test(line);
-  return mark !== undefined && (open === null || closes) ? (open === null ? mark : null) : open;
+  const closes = mark.startsWith(open) && FENCE_CLOSE.test(line);
+  return closes ? null : open;
 }
 
 const STRAY_TASK = /\*\*\s*task\s+\d+/i;
@@ -796,7 +803,8 @@ const SENSITIVE_LABEL =
 const SENSITIVE_LABEL_PREFIX =
   /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
 const SENSITIVE_NONE_INLINE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
-const CHECKBOX_LINE = /^\s*[-*]\s+\[[ xX]\]/;
+const CONFIRMATION_CHECKBOX_LINE =
+  /^\s*[-*]\s+\[[ xX]\]\s+\*{0,2}(?:Breaking Changes|Acceptance Scenario|Open Questions(?:\s+&\s+Assumptions)?)\s+confirmed\b/i;
 
 const stripHeadingPrefix = (text: string) => text.replace(/^[^A-Za-z0-9]+/, "").trim();
 
@@ -806,33 +814,64 @@ const stripHeadingPrefix = (text: string) => text.replace(/^[^A-Za-z0-9]+/, "").
  */
 function stripFencesAndComments(lines: readonly string[]): string[] {
   const out: string[] = [];
-  let fence = false;
+  let fence: string | null = null;
   let inComment = false;
   for (const raw of lines) {
-    if (!inComment && /^\s*(`{3,}|~{3,})/.test(raw)) {
-      fence = !fence;
-      out.push("");
-      continue;
-    }
-    if (fence) {
-      out.push("");
-      continue;
-    }
-    let line = raw;
-    if (inComment) {
-      const end = line.indexOf("-->");
-      if (end < 0) {
+    if (!inComment) {
+      const afterFence = nextFence(raw, fence);
+      if (fence !== null || afterFence !== null) {
+        fence = afterFence;
         out.push("");
         continue;
       }
-      line = line.slice(end + 3);
-      inComment = false;
     }
-    line = line.replace(/<!--[\s\S]*?-->/g, "");
-    const open = line.indexOf("<!--");
-    if (open >= 0) {
-      line = line.slice(0, open);
-      inComment = true;
+    let line = "";
+    let i = 0;
+    while (i < raw.length) {
+      if (inComment) {
+        const end = raw.indexOf("-->", i);
+        if (end < 0) {
+          i = raw.length;
+        } else {
+          inComment = false;
+          i = end + 3;
+        }
+        continue;
+      }
+      if (raw.startsWith("<!--", i)) {
+        inComment = true;
+        i += 4;
+        continue;
+      }
+      if (raw[i] === "`") {
+        let len = 1;
+        while (i + len < raw.length && raw[i + len] === "`") len += 1;
+        let close = -1;
+        let j = i + len;
+        while (j < raw.length) {
+          if (raw[j] === "`") {
+            let run = 1;
+            while (j + run < raw.length && raw[j + run] === "`") run += 1;
+            if (run === len) {
+              close = j;
+              break;
+            }
+            j += run;
+            continue;
+          }
+          j += 1;
+        }
+        if (close >= 0) {
+          line += raw.slice(i, close + len);
+          i = close + len;
+          continue;
+        }
+        line += raw.slice(i, i + len);
+        i += len;
+        continue;
+      }
+      line += raw[i]!;
+      i += 1;
     }
     out.push(line);
   }
@@ -874,14 +913,9 @@ export function isBreakingChangesConfirmed(lines: readonly string[]): boolean {
   return section.some((line) => BREAKING_CONFIRMED_BOX.test(line.trim()));
 }
 
-/**
- * The plan's `Sensitive-file changes:` entries from `Breaking Changes` (matching
- * `/^breaking changes\b/i` and skipping fenced code blocks and HTML comments),
- * collecting all entries before `Human Confirmation`.
- */
-export function sensitiveFileChanges(lines: readonly string[]): string | undefined {
+function sensitiveFileChangeBlocks(lines: readonly string[]): string[] {
   const sectionLines = breakingChangesLines(lines);
-  if (sectionLines === undefined) return undefined;
+  if (sectionLines === undefined) return [];
   const blocks: string[] = [];
   let i = 0;
   while (i < sectionLines.length) {
@@ -902,7 +936,7 @@ export function sensitiveFileChanges(lines: readonly string[]): string | undefin
     while (j < sectionLines.length) {
       const next = sectionLines[j]!;
       if (/^#{1,6}\s+/.test(next) || /^\s*---+\s*$/.test(next)) break;
-      if (CHECKBOX_LINE.test(next)) break;
+      if (CONFIRMATION_CHECKBOX_LINE.test(next)) break;
       if (SENSITIVE_LABEL.test(next.trim())) break;
       if (next.trim() === "") {
         if (!sawContent) {
@@ -912,17 +946,17 @@ export function sensitiveFileChanges(lines: readonly string[]): string | undefin
         let k = j + 1;
         while (k < sectionLines.length && sectionLines[k]!.trim() === "") k++;
         const peek = k < sectionLines.length ? sectionLines[k]! : "";
-        const isLooseBullet = startIsBullet
-          ? /^\s+[-*]\s+/.test(peek) && !CHECKBOX_LINE.test(peek)
-          : /^[-*]\s+/.test(peek.trimStart()) && !CHECKBOX_LINE.test(peek);
-        if (isLooseBullet && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
+        const isLooseList = startIsBullet
+          ? /^\s+(?:[-*]|\d+[.)])\s+/.test(peek) && !CONFIRMATION_CHECKBOX_LINE.test(peek)
+          : /^(?:[-*]|\d+[.)])\s+/.test(peek.trimStart()) && !CONFIRMATION_CHECKBOX_LINE.test(peek);
+        if (isLooseList && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
           j++;
           continue;
         }
         break;
       }
       if (startIsBullet && /^[-*]\s+/.test(next)) break;
-      if (inlineIsNone && /^[-*]\s+/.test(next.trimStart())) break;
+      if (inlineIsNone && /^(?:[-*]|\d+[.)])\s+/.test(next.trimStart())) break;
       collected.push(next);
       sawContent = true;
       j++;
@@ -930,20 +964,34 @@ export function sensitiveFileChanges(lines: readonly string[]): string | undefin
     blocks.push(collected.join("\n").trim());
     i = j;
   }
+  return blocks;
+}
+
+/**
+ * The plan's `Sensitive-file changes:` entries from `Breaking Changes` (matching
+ * `/^breaking changes\b/i` and skipping fenced code blocks and HTML comments),
+ * collecting all entries before `Human Confirmation`.
+ */
+export function sensitiveFileChanges(lines: readonly string[]): string | undefined {
+  const blocks = sensitiveFileChangeBlocks(lines);
   return blocks.length > 0 ? blocks.join("\n") : undefined;
 }
 
 /** Non-`None` `Sensitive-file changes` body extracted from `planText`, or `""` when absent/`None`. */
 export function extractSensitiveChanges(planText: string): string {
-  const raw = sensitiveFileChanges(planText.split(/\r?\n/));
-  if (raw === undefined) return "";
-  const body = raw
-    .split("\n")
-    .map((line) => line.replace(SENSITIVE_LABEL_PREFIX, ""))
-    .join("\n")
-    .trim();
-  if (body === "" || SENSITIVE_NONE_INLINE.test(body)) return "";
-  return body;
+  const blocks = sensitiveFileChangeBlocks(planText.split(/\r?\n/));
+  if (blocks.length === 0) return "";
+  const kept: string[] = [];
+  for (const block of blocks) {
+    const body = block
+      .split("\n")
+      .map((line) => line.replace(SENSITIVE_LABEL_PREFIX, ""))
+      .join("\n")
+      .trim();
+    if (body === "" || SENSITIVE_NONE_INLINE.test(body)) continue;
+    kept.push(body);
+  }
+  return kept.join("\n");
 }
 
 /** Normalises non-empty sensitive-file change lines for cross-checking between plan and pause. */
@@ -955,6 +1003,7 @@ export function normalizeSensitiveLines(text: string): string[] {
         .trim()
         .replace(/^[-*]\s+/, "")
         .replace(/\s+/g, " ")
+        .replace(/\.$/, "")
         .trim(),
     )
     .filter((line) => line !== "");
diff --git a/.bkit/core/engine/commands/workflow/plans.test.ts b/.bkit/core/engine/commands/workflow/plans.test.ts
index ee6493d41..956354c9b 100644
--- a/.bkit/core/engine/commands/workflow/plans.test.ts
+++ b/.bkit/core/engine/commands/workflow/plans.test.ts
@@ -1461,4 +1461,214 @@ describe("plan review summary and unreviewed listing", () => {
     expect(starSummary.sensitiveChanges).not.toContain("Unrelated star bullet");
     expect(starSummary.sensitiveChanges).not.toContain("Breaking Changes confirmed");
   });
+
+  it("plans summary preserves Sensitive-file changes across checklist bullets, nested fences, inline HTML comment spans, loose numbered lists, and multi-block None", () => {
+    // 1. Checklist bullets (- [ ] and - [x] confirmed —) inside Sensitive-file changes, stopping only at confirmation checkboxes.
+    const checklistPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      "- [ ] `.github/workflows/ci.yml` — add unit shard",
+      "- [x] confirmed — `.husky/pre-push` — enforce gate order",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const checklistSummary = extractPlanSummary(checklistPlan);
+    expect(checklistSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(checklistSummary.sensitiveChanges).toContain(".husky/pre-push");
+    expect(checklistSummary.sensitiveChanges).not.toContain("Breaking Changes confirmed");
+    expect(checklistSummary.sensitiveConfirmed).toBe(false);
+
+    // 2. 4-backtick fence wrapping 3-backtick code earlier in the plan.
+    const nestedFencePlan = [
+      "# Feature Plan",
+      "",
+      "## Context",
+      "````markdown",
+      "```markdown",
+      "## Breaking Changes",
+      "**Sensitive-file changes:** None.",
+      "```",
+      "````",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const nestedFenceSummary = extractPlanSummary(nestedFencePlan);
+    expect(nestedFenceSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(nestedFenceSummary.sensitiveConfirmed).toBe(false);
+
+    // 3. Unclosed HTML comment delimiter inside an inline backtick code span earlier in the plan,
+    //    plus an inline-code `<!-- bkit:end -->` HTML comment inside a sensitive-file bullet.
+    const inlineCommentPlan = [
+      "# Feature Plan",
+      "",
+      "## Context",
+      "Document the `<!-- bkit:start` marker prefix in prose.",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      "- `.agents/rules.md` — preserve `<!-- bkit:end -->` anchor",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const inlineCommentSummary = extractPlanSummary(inlineCommentPlan);
+    expect(inlineCommentSummary.sensitiveChanges).toContain(".agents/rules.md");
+    expect(inlineCommentSummary.sensitiveChanges).toContain("`<!-- bkit:end -->`");
+    expect(inlineCommentSummary.sensitiveConfirmed).toBe(false);
+
+    // 4. Loose numbered list across blank lines.
+    const looseNumberedPlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:**",
+      "1. `.github/workflows/ci.yml` — add unit shard",
+      "",
+      "2. `.husky/pre-push` — enforce gate order",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const looseNumberedSummary = extractPlanSummary(looseNumberedPlan);
+    expect(looseNumberedSummary.sensitiveChanges).toContain("1. `.github/workflows/ci.yml`");
+    expect(looseNumberedSummary.sensitiveChanges).toContain("2. `.husky/pre-push`");
+    expect(looseNumberedSummary.sensitiveConfirmed).toBe(false);
+
+    // 5. Multi-block None. filtering: mixed None. + real block drops None., and multiple None. blocks yield "".
+    const mixedNonePlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** None.",
+      "",
+      "**Sensitive-file changes:** `.github/workflows/ci.yml` — add cache step",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const mixedNoneSummary = extractPlanSummary(mixedNonePlan);
+    expect(mixedNoneSummary.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(mixedNoneSummary.sensitiveChanges).not.toMatch(/\bNone\.?\b/i);
+
+    const doubleNonePlan = [
+      "# Feature Plan",
+      "",
+      "## Breaking Changes & Naming Review",
+      "**Sensitive-file changes:** None.",
+      "",
+      "**Sensitive-file changes:** None.",
+      "",
+      "### Human Confirmation",
+      "- [ ] **Breaking Changes confirmed**",
+      "",
+    ].join("\n");
+    const doubleNoneSummary = extractPlanSummary(doubleNonePlan);
+    expect(doubleNoneSummary.sensitiveChanges).toBe("");
+  });
+
+  it("plans summary resolves owner PLAN_REVIEW against the worktree checkout when invoked from another cwd", async () => {
+    const mainDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-plans-t21-main-")));
+    dirs.push(mainDir);
+    const wtRel = ".worktrees/1155-wt";
+    const planInWt = "docs/plans/202612/1155-wt-plan.md";
+    const logDirInWt = "docs/plans/202612/logs/1155-wt";
+    const decInWt = `${logDirInWt}/build-decision-1-1.md`;
+    const statusInWt = `${logDirInWt}/status.jsonl`;
+
+    const wtRoot = path.join(mainDir, wtRel);
+    fs.mkdirSync(path.join(wtRoot, logDirInWt), { recursive: true });
+    fs.writeFileSync(
+      path.join(wtRoot, planInWt),
+      [
+        "# Feature Plan",
+        "",
+        "## Breaking Changes & Naming Review",
+        "**Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard",
+        "",
+        "### Human Confirmation",
+        "- [ ] **Breaking Changes confirmed**",
+        "",
+      ].join("\n"),
+    );
+    fs.writeFileSync(
+      path.join(wtRoot, decInWt),
+      [
+        "Question: PLAN_REVIEW",
+        "From: plan",
+        `Plan: ${planInWt}`,
+        "Pause step: 4",
+        "",
+        "**Q1 — Plan review:** **Sensitive-file changes:** `.github/workflows/ci.yml` — add unit shard. Choosing Accept approves those listed edits.",
+        "A) Accept — approve and build",
+        "B) Stop — hand over",
+        "Recommended: none — only you can approve a sensitive-file change",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    fs.writeFileSync(
+      path.join(wtRoot, statusInWt),
+      `${[
+        JSON.stringify({
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-27T00:00:00Z",
+          plan: planInWt,
+        }),
+        JSON.stringify({
+          type: "decision-counts",
+          workflow: "build",
+          file: decInWt,
+          at: "2026-12-27T00:01:00Z",
+        }),
+        JSON.stringify({
+          type: "decision-answer",
+          workflow: "build",
+          file: decInWt,
+          q: 1,
+          answer: "Accept — owner approved",
+          by: "owner",
+          assumed: false,
+          at: "2026-12-27T00:02:00Z",
+        }),
+      ].join("\n")}\n`,
+    );
+
+    const out: string[] = [];
+    const err: string[] = [];
+    const code = await runCommand(
+      [
+        "plans",
+        "summary",
+        `--plan=${wtRel}/${planInWt}`,
+        `--status=${wtRel}/${statusInWt}`,
+        "--json",
+      ],
+      [plansCommand],
+      {
+        classicVerbs: new Set(),
+        cwd: mainDir,
+        io: { stdout: (t) => out.push(t), stderr: (t) => err.push(t) },
+      },
+    );
+    expect(code, err.join("")).toBe(EXIT.OK);
+    const parsed = JSON.parse(out.join("")) as {
+      reviewed: boolean;
+      sensitiveChanges: string;
+      sensitiveConfirmed: boolean;
+    };
+    expect(parsed.sensitiveChanges).toContain(".github/workflows/ci.yml");
+    expect(parsed.sensitiveConfirmed).toBe(false);
+    expect(parsed.reviewed).toBe(true);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/plans.ts b/.bkit/core/engine/commands/workflow/plans.ts
index 879c0a006..0abe72693 100644
--- a/.bkit/core/engine/commands/workflow/plans.ts
+++ b/.bkit/core/engine/commands/workflow/plans.ts
@@ -27,6 +27,7 @@ import {
 import { FID_PATTERNS } from "./fids.js";
 import {
   approvedPlanReviewSensitiveChanges,
+  checkoutOf,
   decisionHeader,
   hasOwnerPlanReview,
   isPlanReviewHeader,
@@ -764,7 +765,8 @@ export const plansCommand: CommandSpec = {
         const planText = fs.readFileSync(planAbs, "utf-8");
         const statusFlag = String(ctx.flags.status);
         const statusAbs = path.resolve(ctx.cwd, statusFlag);
-        const statusRel = path.relative(ctx.cwd, statusAbs);
+        const checkoutRoot = checkoutOf(statusAbs, ctx.cwd);
+        const statusRel = path.relative(checkoutRoot, statusAbs);
         const decisionFlag =
           ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
         const logDir = path.dirname(statusAbs);
@@ -772,7 +774,7 @@ export const plansCommand: CommandSpec = {
         let decisionForSummary = decisionFlag;
         if (decisionFlag !== undefined) {
           const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
-          decisionSet.add(path.relative(ctx.cwd, decisionAbs));
+          decisionSet.add(path.relative(checkoutRoot, decisionAbs));
           const { real: targetReal, ancestor } = canonicalPathWithAncestor(decisionAbs);
           const cwdTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
           const cwdRoot = safeRealpath(
@@ -799,12 +801,12 @@ export const plansCommand: CommandSpec = {
         if (fs.existsSync(logDir)) {
           for (const f of fs.readdirSync(logDir)) {
             if (/^[a-z]+-decision-\d+-\d+\.md$/.test(f)) {
-              decisionSet.add(path.relative(ctx.cwd, path.join(logDir, f)));
+              decisionSet.add(path.relative(checkoutRoot, path.join(logDir, f)));
             }
           }
         }
         const read: ReadText = (rel) => {
-          const abs = path.isAbsolute(rel) ? rel : path.join(ctx.cwd, rel);
+          const abs = path.resolve(checkoutRoot, rel);
           return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
         };
         const decisionFiles = [...decisionSet];
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 53de50ad1..db15e6d2c 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -662,7 +662,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (already proved reds omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
-   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Test files only.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
 5. Finish:
@@ -690,7 +690,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
    With configured fallback, add Helper identity: `{HELPER_WHO}`.
-   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
 8. Finish:
@@ -845,7 +845,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       - **Else** → **Failure Path**.
 3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    For verify:
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
    For holistic:
@@ -1123,7 +1123,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index e113ac891..68f3ff055 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -755,7 +755,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (already proved reds omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
-   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Test files only.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
 5. Finish:
@@ -783,7 +783,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
    With configured fallback, add Helper identity: `{HELPER_WHO}`.
-   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
 8. Finish:
@@ -938,7 +938,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       - **Else** → **Failure Path**.
 3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    For verify:
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
    For holistic:
@@ -1216,7 +1216,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index 09de55add..0cd0b8111 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -11280,7 +11280,7 @@ Route the recorded round:
 Tests executed
 Exhausted test loop sent to the Decision Pause
 Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 Finish, then re-run Step 12:
 **Else** → check unsettled `HIGH` / `CRITICAL` challenge findings:
 **Else** → sub-step 2.
diff --git a/.bkit/version b/.bkit/version
index adc90ef78..3b344097c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f88f7d9b018d44d34d4f86952dd1db6a048f576a3a1a4e34ea88ab320f8e116f",
     ".claude/commands/bkit-auto.md": "5034905257c72e76f7ff64b423810c0152d5217e9dc564a56a6a3c0439c6eaf3",
-    ".claude/commands/bkit-build.md": "7ce110dd914bd9f0c7b1fde60dfb29714eca4533682546330f99186422336945",
+    ".claude/commands/bkit-build.md": "cff866ef9aae2f1e53a79a56cce1a724d6ee5d2cf584e855b2931b27aacb9812",
     ".claude/commands/bkit-debug.md": "1b202dd56da7723281cb06d3719976598ced39f780dcee90a9754b149654eb3d",
     ".claude/commands/bkit-design.md": "1948235fd29025fc0877fe9ea5ede518e1940bb5ce813e71d20762fa612e6d59",
     ".claude/commands/bkit-plan.md": "74103f7a6548fd0d58bb33e57975e99fc9b026d57bece12dba4411201ef63e3c",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "e2c3dbf46af3fd5be6092f9efef0aebd68ab8c66c8b0a1451bbc3c2fffa851cd",
     ".claude/agents/bkit-utility-update-documentation.md": "89b1e4fb5801c9cca20d7e9ddb2f773d46a78e0144bbdbc1953423058a4cf541",
     ".cursor/commands/bkit-auto.md": "59f50f4ffcd13d04cb81b34a7ea6cd4b6468df5f91d2c37e7e8a11ea9b6428f6",
-    ".cursor/commands/bkit-build.md": "f4b4d9db608326edf35dcaf4232993d4b9e93127ff90ff9e52475ad0d0e1a415",
+    ".cursor/commands/bkit-build.md": "4543bc0115f77dce4486bcca4feffb67a02eb28d9f28f001ab5fb44e5f2351d6",
     ".cursor/commands/bkit-debug.md": "9ab0b5940221a9854c7313e54bf2ff40ab990018319bd28403c6aa47f8064f1a",
     ".cursor/commands/bkit-design.md": "ab214b662e96b14ffbc30230531b2332155a61485fd0fc8168b0e6ec0ad89166",
     ".cursor/commands/bkit-plan.md": "9deadda2824449b443a9eeb63afdaa0d2851cd4ff310b7d58852e1ba4d114b41",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "fb1329299b3de7b3353cbb35b9ead7d838fb9446b62efbeb8b9f6b07df443352",
     ".opencode/agents/bkit-utility-update-documentation.md": "55ec66e332e6b3a2d4081ba473a6b1226afdf3141899f043a3a87b069614086f",
     ".opencode/commands/bkit-auto.md": "8a139f1e2dfc23b3505b30d992b366e5a0681292454eda7295b942d021b0071d",
-    ".opencode/commands/bkit-build.md": "8bf35074c2b9427748b9145c88f524667a2a36a7f79fb1bab3957eb853e05ef1",
+    ".opencode/commands/bkit-build.md": "19d65ec481253b3490bc36a658c580f2bfd7c582239502fd374802ed8bad8478",
     ".opencode/commands/bkit-debug.md": "694908b283f7f7edd19b77eeefba2c427b141f785527e0de696ef20ae9ebb955",
     ".opencode/commands/bkit-design.md": "9f0b615a0b12e0b4090cb4702c873dc1d98068c30ac0909d3d70f3d141176e8f",
     ".opencode/commands/bkit-plan.md": "4168726f73967e3fa5289daae3c0a8c0fddf32c2dc7d9cc43d12e490afd3425c",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index 589f4ad45..1e81bdb48 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -711,7 +711,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (already proved reds omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `@bkit-build-plan-tests` using `Agent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
-   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Test files only.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
 5. Finish:
@@ -739,7 +739,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 7. **Subagent:** Invoke `@bkit-build-plan-tasks` using `Agent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
    With configured fallback, add Helper identity: `{HELPER_WHO}`.
-   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
 8. Finish:
@@ -894,7 +894,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       - **Else** → **Failure Path**.
 3. **Subagent:** Invoke `@bkit-build-plan-gaps-remediate` using `Agent` tool:
    Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    For verify:
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
    For holistic:
@@ -1172,7 +1172,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 4. **Subagent:** Invoke `@bkit-debug-failure-remediate` using `Agent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index 9fb4d930d..b288d4b3c 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -710,7 +710,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (already proved reds omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `/bkit-build-plan-tests` using `Task` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
-   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Test files only.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
 5. Finish:
@@ -738,7 +738,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `Task` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
    With configured fallback, add Helper identity: `{HELPER_WHO}`.
-   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
 8. Finish:
@@ -893,7 +893,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       - **Else** → **Failure Path**.
 3. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `Task` tool:
    Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    For verify:
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
    For holistic:
@@ -1171,7 +1171,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 4. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `Task` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index af46f9cdc..e7d5255b5 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -714,7 +714,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    Hold `artifact` as `WRITE_BRIEF` and `tests` as `WRITE_LEFT` (already proved reds omitted). **If** `WRITE_LEFT` = 0 → step 7.
 4. **Subagent:** Invoke `/bkit-build-plan-tests` using `subagent` tool:
    Context: You are a subagent in the Build phase. Write the planned tests of group `{GROUP}` from the brief `{WRITE_BRIEF}`; append to the existing log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. **If** `RED_REPORT` is held → add `Your tests were run: read '{RED_REPORT}' and rewrite only the tests it lists as vacuous, missing, no-report or lint.`
-   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{WRITE_BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider its findings; do not revise plan), `{RED_REPORT}` (if held), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Test files only.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md`.
 5. Finish:
@@ -742,7 +742,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 7. **Subagent:** Invoke `/bkit-build-plan-tasks` using `subagent` tool:
    Context: Build phase. Execute group `{GROUP}`, tasks `{GROUP_TASKS}`, from `{BRIEF}`, appending to its log. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows. Plan caps (`bkit.workflows.plan.tasks`): {MAX_TASKS_PER_GROUP} tasks and {MAX_TESTS_PER_GROUP} `TEST FIRST` tests per group; {MAX_TESTS_PER_TASK} tests across {MAX_TEST_FILES_PER_TASK} test files per task. Pass the recorded red tests without editing them.
    With configured fallback, add Helper identity: `{HELPER_WHO}`.
-   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `{BRIEF}`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-current.md` (if present, consider findings when executing plan; do not revise plan), `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    Update: Source files.
    Create: `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tasks-{GROUP}-log.md`.
 8. Finish:
@@ -897,7 +897,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
       - **Else** → **Failure Path**.
 3. **Subagent:** Invoke `/bkit-build-plan-gaps-remediate` using `subagent` tool:
    Context: Build phase. For verify, Group `{GROUP}`, attempt `{VERIFY_ATTEMPT}`. For holistic, `Mode`: `Holistic`, attempt `{HOLISTIC_ATTEMPT}`. Include nonempty `{REPEAT_LINE}` and `Scope`: `{SCOPE}`. With `GATE_VERDICT` = FAIL, supply `{GATE_COMMAND}` as `Group gate` for verify or `Holistic gate` for holistic. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
-   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
+   Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, glob `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md` (latest plus any owner `PLAN_REVIEW` or sensitive-file `Fix now`, if present).
    For verify:
    Read: glob `docs/plans/{YYYYMM}/logs/{FID}/build-brief-{GROUP}-*.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-verify-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.md` (if present), `docs/plans/{YYYYMM}/logs/{FID}/build-tests-green-{GROUP}-{VERIFY_ATTEMPT}.md`, `docs/plans/{YYYYMM}/logs/{FID}/build-plan-tests-{GROUP}-log.md` (if present), glob `docs/plans/{YYYYMM}/logs/{FID}/build-plan-gaps-remediate-{GROUP}-*-log.md`.
    For holistic:
@@ -1175,7 +1175,7 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
    ```
    Hold `attempt` as `TEST_ATTEMPT`. This resume-only read does not route.
 2. Hold `invocation` of `"{BKIT}" status invocation --workflow=build --step=build-failure-remediate --file="{STATUS}" --agent=bkit-debug-failure-remediate` as `INVOCATION`.
-3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-{RUN}-*.md`, or empty when none.
+3. Hold as `APPROVED_SENSITIVE` the plan's `Sensitive-file changes` when `Breaking Changes confirmed` is ticked, any owner `PLAN_REVIEW` `approvedSensitive` (`decisions answers`), and any owner-answered `Fix now` `Sensitive files` entries in `docs/plans/{YYYYMM}/logs/{FID}/build-decision-*.md`, or empty when none.
 4. **Subagent:** Invoke `/bkit-debug-failure-remediate` using `subagent` tool:
    Context: You are a subagent in the Build Debug phase. Test failure during Build workflow. Invocation: `{INVOCATION}`. **If** `APPROVED_SENSITIVE` is set → add `Approved sensitive files`: `{APPROVED_SENSITIVE}`. Switch into the working directory with `cd "{WORKTREE_PATH}"`, check it with `pwd`, and use it for every file operation that follows.
    Read: `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl`, latest `docs/plans/{YYYYMM}/logs/{FID}/build-failure-diagnose-*.md`.
diff --git a/DETAILS.md b/DETAILS.md
index 60159bbca..a91fbd78c 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2941 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2943 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 69c23c04e..b9ac34a7e 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -499,11 +499,16 @@ export function checkProblem(read, rel) {
                 if (listed === null) {
                     return 'Q1: plan has unticked Sensitive-file changes; list them in the PLAN_REVIEW question and set "Recommended: none — only you can approve a sensitive-file change"';
                 }
-                const listedLines = new Set(normalizeSensitiveLines(listed));
+                const listedLines = normalizeSensitiveLines(listed);
+                const listedSet = new Set(listedLines);
                 const planLines = normalizeSensitiveLines(untickedSensitive);
-                if (!planLines.every((line) => listedLines.has(line))) {
+                const planSet = new Set(planLines);
+                if (!planLines.every((line) => listedSet.has(line))) {
                     return "Q1: PLAN_REVIEW omits one or more unticked Sensitive-file changes from the plan";
                 }
+                if (listedLines.length === 0 || !listedLines.every((line) => planSet.has(line))) {
+                    return "Q1: PLAN_REVIEW lists Sensitive-file changes not present in the plan";
+                }
                 if (q1.recommended !== null) {
                     return 'Q1: PLAN_REVIEW with unticked Sensitive-file changes must set "Recommended: none — {why}"';
                 }
@@ -1129,6 +1134,7 @@ export function planReviewSensitiveChanges(itemText) {
             break;
         stem.push(line);
     }
+    const blocks = [];
     for (let start = 0; start < stem.length; start++) {
         const trimmedStart = stem[start].trimStart();
         const m = PLAN_REVIEW_SENSITIVE_LABEL.exec(maskInlineCode(trimmedStart));
@@ -1137,6 +1143,7 @@ export function planReviewSensitiveChanges(itemText) {
         const inline = trimmedStart.slice(m.index + m[0].length).trim();
         const collected = [];
         let closedInline = false;
+        let sawListItem = false;
         if (inline !== "") {
             const cleaned = inline.replace(PLAN_REVIEW_CLOSING_NOTE, "").trim();
             closedInline = cleaned.length < inline.length;
@@ -1144,9 +1151,14 @@ export function planReviewSensitiveChanges(itemText) {
                 continue;
             collected.push(cleaned);
         }
+        let end = start + 1;
         if (!closedInline) {
             for (let i = start + 1; i < stem.length; i++) {
-                const trimmed = stem[i].trim();
+                end = i;
+                const trimmedStartLine = stem[i].trimStart();
+                if (PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(trimmedStartLine)))
+                    break;
+                const trimmed = trimmedStartLine.trimEnd();
                 if (trimmed === "") {
                     if (collected.length === 0)
                         continue;
@@ -1154,45 +1166,67 @@ export function planReviewSensitiveChanges(itemText) {
                     while (next < stem.length && stem[next].trim() === "")
                         next++;
                     if (next < stem.length &&
-                        /^[-*]\s+/.test(stem[next].trim()) &&
-                        !PLAN_REVIEW_CLOSING_LINE.test(stem[next].trim())) {
+                        /^(?:[-*]|\d+[.)])\s+/.test(stem[next].trim()) &&
+                        !PLAN_REVIEW_CLOSING_LINE.test(stem[next].trim()) &&
+                        !PLAN_REVIEW_SENSITIVE_LABEL.test(maskInlineCode(stem[next].trimStart()))) {
                         continue;
                     }
                     break;
                 }
                 if (PLAN_REVIEW_CLOSING_LINE.test(trimmed))
                     break;
+                const isListItem = /^(?:[-*]|\d+[.)])\s+/.test(trimmed);
+                if (sawListItem && !isListItem && !/^[ \t]+/.test(stem[i]))
+                    break;
                 const lineTrimmedEnd = stem[i].trimEnd();
                 const lineCleaned = lineTrimmedEnd.replace(PLAN_REVIEW_CLOSING_NOTE, "").trimEnd();
                 if (lineCleaned.trim() === "")
                     break;
                 collected.push(lineCleaned);
+                if (isListItem)
+                    sawListItem = true;
+                end = i + 1;
                 if (lineCleaned.length < lineTrimmedEnd.length)
                     break;
             }
         }
         const body = collected.join("\n").trim();
-        if (body !== "" && !PLAN_REVIEW_SENSITIVE_NONE.test(body))
-            return body;
+        if (body !== "" && !PLAN_REVIEW_SENSITIVE_NONE.test(body)) {
+            blocks.push(body);
+        }
+        start = end - 1;
     }
-    return null;
+    return blocks.length > 0 ? blocks.join("\n") : null;
 }
 /** Reads the plan text referenced by a decision file (`Plan:` header, else `workflow-started`, `runPlanPath` or flat `plan.md`). */
-function readReferencedPlanText(read, rel, header, statusRel = "") {
+function readReferencedPlanText(read, rel, header, statusRel = "", allowFallbackOnUnreadableHeader = false) {
+    const checkoutPrefix = (p) => {
+        if (p === "")
+            return "";
+        const norm = p.replace(/\\/g, "/");
+        const at = norm.lastIndexOf("/docs/plans/");
+        return at > 0 ? norm.slice(0, at) : "";
+    };
     const resolvePlan = (p) => {
         if (path.isAbsolute(p))
             return p;
-        const anchor = path.isAbsolute(rel) ? rel : path.isAbsolute(statusRel) ? statusRel : "";
-        if (anchor !== "") {
-            const top = checkoutOf(anchor, "");
-            if (top !== "")
-                return path.join(top, p);
+        const prefix = checkoutPrefix(rel) || checkoutPrefix(statusRel);
+        if (prefix !== "") {
+            const normP = p.replace(/\\/g, "/");
+            if (normP.startsWith(`${prefix}/`))
+                return p;
+            return path.isAbsolute(rel) || path.isAbsolute(statusRel)
+                ? path.join(prefix, p)
+                : `${prefix}/${normP}`;
         }
         return p;
     };
     const fromHeader = header.Plan?.trim() ?? "";
     if (fromHeader !== "") {
-        return { planRel: fromHeader, text: read(resolvePlan(fromHeader)) };
+        const text = read(resolvePlan(fromHeader));
+        if (text !== null || !allowFallbackOnUnreadableHeader) {
+            return { planRel: fromHeader, text };
+        }
     }
     const besideRel = path.join(path.dirname(rel), "status.jsonl");
     const rawStatus = (statusRel !== "" ? read(statusRel) : null) ?? read(besideRel);
@@ -1224,7 +1258,7 @@ function readReferencedPlanText(read, rel, header, statusRel = "") {
  * already confirmed via a ticked `Breaking Changes confirmed` box.
  */
 export function planUntickedSensitiveChanges(read, rel, header, statusRel = "") {
-    const referenced = readReferencedPlanText(read, rel, header, statusRel);
+    const referenced = readReferencedPlanText(read, rel, header, statusRel, true);
     if (referenced === null || referenced.text === null)
         return null;
     if (isBreakingChangesConfirmed(referenced.text.split(/\r?\n/)))
diff --git a/dist/commands/workflow/plan-blocks.js b/dist/commands/workflow/plan-blocks.js
index 3f8c21311..5a3b4ef39 100644
--- a/dist/commands/workflow/plan-blocks.js
+++ b/dist/commands/workflow/plan-blocks.js
@@ -176,14 +176,23 @@ const GROUP_HEAD = /^###\s+(?:TASK\s+)?GROUP\s+(\d+):\s*(.*)$/;
 export const TASK_HEAD = /^\s*- \[([ xX])\] \*\*TASK (\d+):\*\*\s*(.*)$/;
 const LABEL_LINE = /^(\s*)(?:- )?\*\*([A-Za-z][A-Za-z -]*?):\*\*\s*(.*)$/;
 const SUB_BULLET = /^(\s*)- (.*)$/;
-const FENCE = /^\s*(`{3,}|~{3,})/;
+const FENCE = /^\s*(`{3,}|~{3,})(.*)$/;
 const FENCE_CLOSE = /^\s*(`{3,}|~{3,})\s*$/;
 /** The open fence after a line; closing fences match its character and minimum length. */
 export function nextFence(line, open) {
-    const mark = FENCE.exec(line)?.[1];
+    const m = FENCE.exec(line);
+    const mark = m?.[1];
+    if (mark === undefined)
+        return open;
+    if (open === null) {
+        // CommonMark: backtick fence info strings cannot contain backticks.
+        if (mark[0] === "`" && m[2].includes("`"))
+            return null;
+        return mark;
+    }
     // A closing fence carries no info string: only the fence characters and spaces.
-    const closes = open !== null && mark?.startsWith(open) === true && FENCE_CLOSE.test(line);
-    return mark !== undefined && (open === null || closes) ? (open === null ? mark : null) : open;
+    const closes = mark.startsWith(open) && FENCE_CLOSE.test(line);
+    return closes ? null : open;
 }
 const STRAY_TASK = /\*\*\s*task\s+\d+/i;
 /** A bold `**TASK N:**` inside a task block other than its own task line. */
@@ -574,7 +583,7 @@ const BREAKING_CONFIRMED_BOX = /^[-*]\s+\[[xX]\]\s+\*\*Breaking Changes confirme
 const SENSITIVE_LABEL = /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)(.*)$/i;
 const SENSITIVE_LABEL_PREFIX = /^(?:[-*]\s+)?(?:\*\*Sensitive-file changes:\*\*|\*\*Sensitive-file changes\*\*:|Sensitive-file changes:)[ \t]*/i;
 const SENSITIVE_NONE_INLINE = /^(?:[-*]\s+)?(?:\(?none\)?\.?)$/i;
-const CHECKBOX_LINE = /^\s*[-*]\s+\[[ xX]\]/;
+const CONFIRMATION_CHECKBOX_LINE = /^\s*[-*]\s+\[[ xX]\]\s+\*{0,2}(?:Breaking Changes|Acceptance Scenario|Open Questions(?:\s+&\s+Assumptions)?)\s+confirmed\b/i;
 const stripHeadingPrefix = (text) => text.replace(/^[^A-Za-z0-9]+/, "").trim();
 /**
  * Strips fenced code blocks and HTML comments from `lines`, returning the
@@ -582,33 +591,67 @@ const stripHeadingPrefix = (text) => text.replace(/^[^A-Za-z0-9]+/, "").trim();
  */
 function stripFencesAndComments(lines) {
     const out = [];
-    let fence = false;
+    let fence = null;
     let inComment = false;
     for (const raw of lines) {
-        if (!inComment && /^\s*(`{3,}|~{3,})/.test(raw)) {
-            fence = !fence;
-            out.push("");
-            continue;
-        }
-        if (fence) {
-            out.push("");
-            continue;
-        }
-        let line = raw;
-        if (inComment) {
-            const end = line.indexOf("-->");
-            if (end < 0) {
+        if (!inComment) {
+            const afterFence = nextFence(raw, fence);
+            if (fence !== null || afterFence !== null) {
+                fence = afterFence;
                 out.push("");
                 continue;
             }
-            line = line.slice(end + 3);
-            inComment = false;
         }
-        line = line.replace(/<!--[\s\S]*?-->/g, "");
-        const open = line.indexOf("<!--");
-        if (open >= 0) {
-            line = line.slice(0, open);
-            inComment = true;
+        let line = "";
+        let i = 0;
+        while (i < raw.length) {
+            if (inComment) {
+                const end = raw.indexOf("-->", i);
+                if (end < 0) {
+                    i = raw.length;
+                }
+                else {
+                    inComment = false;
+                    i = end + 3;
+                }
+                continue;
+            }
+            if (raw.startsWith("<!--", i)) {
+                inComment = true;
+                i += 4;
+                continue;
+            }
+            if (raw[i] === "`") {
+                let len = 1;
+                while (i + len < raw.length && raw[i + len] === "`")
+                    len += 1;
+                let close = -1;
+                let j = i + len;
+                while (j < raw.length) {
+                    if (raw[j] === "`") {
+                        let run = 1;
+                        while (j + run < raw.length && raw[j + run] === "`")
+                            run += 1;
+                        if (run === len) {
+                            close = j;
+                            break;
+                        }
+                        j += run;
+                        continue;
+                    }
+                    j += 1;
+                }
+                if (close >= 0) {
+                    line += raw.slice(i, close + len);
+                    i = close + len;
+                    continue;
+                }
+                line += raw.slice(i, i + len);
+                i += len;
+                continue;
+            }
+            line += raw[i];
+            i += 1;
         }
         out.push(line);
     }
@@ -651,15 +694,10 @@ export function isBreakingChangesConfirmed(lines) {
         return false;
     return section.some((line) => BREAKING_CONFIRMED_BOX.test(line.trim()));
 }
-/**
- * The plan's `Sensitive-file changes:` entries from `Breaking Changes` (matching
- * `/^breaking changes\b/i` and skipping fenced code blocks and HTML comments),
- * collecting all entries before `Human Confirmation`.
- */
-export function sensitiveFileChanges(lines) {
+function sensitiveFileChangeBlocks(lines) {
     const sectionLines = breakingChangesLines(lines);
     if (sectionLines === undefined)
-        return undefined;
+        return [];
     const blocks = [];
     let i = 0;
     while (i < sectionLines.length) {
@@ -682,7 +720,7 @@ export function sensitiveFileChanges(lines) {
             const next = sectionLines[j];
             if (/^#{1,6}\s+/.test(next) || /^\s*---+\s*$/.test(next))
                 break;
-            if (CHECKBOX_LINE.test(next))
+            if (CONFIRMATION_CHECKBOX_LINE.test(next))
                 break;
             if (SENSITIVE_LABEL.test(next.trim()))
                 break;
@@ -695,10 +733,10 @@ export function sensitiveFileChanges(lines) {
                 while (k < sectionLines.length && sectionLines[k].trim() === "")
                     k++;
                 const peek = k < sectionLines.length ? sectionLines[k] : "";
-                const isLooseBullet = startIsBullet
-                    ? /^\s+[-*]\s+/.test(peek) && !CHECKBOX_LINE.test(peek)
-                    : /^[-*]\s+/.test(peek.trimStart()) && !CHECKBOX_LINE.test(peek);
-                if (isLooseBullet && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
+                const isLooseList = startIsBullet
+                    ? /^\s+(?:[-*]|\d+[.)])\s+/.test(peek) && !CONFIRMATION_CHECKBOX_LINE.test(peek)
+                    : /^(?:[-*]|\d+[.)])\s+/.test(peek.trimStart()) && !CONFIRMATION_CHECKBOX_LINE.test(peek);
+                if (isLooseList && !inlineIsNone && !SENSITIVE_LABEL.test(peek.trim())) {
                     j++;
                     continue;
                 }
@@ -706,7 +744,7 @@ export function sensitiveFileChanges(lines) {
             }
             if (startIsBullet && /^[-*]\s+/.test(next))
                 break;
-            if (inlineIsNone && /^[-*]\s+/.test(next.trimStart()))
+            if (inlineIsNone && /^(?:[-*]|\d+[.)])\s+/.test(next.trimStart()))
                 break;
             collected.push(next);
             sawContent = true;
@@ -715,21 +753,34 @@ export function sensitiveFileChanges(lines) {
         blocks.push(collected.join("\n").trim());
         i = j;
     }
+    return blocks;
+}
+/**
+ * The plan's `Sensitive-file changes:` entries from `Breaking Changes` (matching
+ * `/^breaking changes\b/i` and skipping fenced code blocks and HTML comments),
+ * collecting all entries before `Human Confirmation`.
+ */
+export function sensitiveFileChanges(lines) {
+    const blocks = sensitiveFileChangeBlocks(lines);
     return blocks.length > 0 ? blocks.join("\n") : undefined;
 }
 /** Non-`None` `Sensitive-file changes` body extracted from `planText`, or `""` when absent/`None`. */
 export function extractSensitiveChanges(planText) {
-    const raw = sensitiveFileChanges(planText.split(/\r?\n/));
-    if (raw === undefined)
-        return "";
-    const body = raw
-        .split("\n")
-        .map((line) => line.replace(SENSITIVE_LABEL_PREFIX, ""))
-        .join("\n")
-        .trim();
-    if (body === "" || SENSITIVE_NONE_INLINE.test(body))
+    const blocks = sensitiveFileChangeBlocks(planText.split(/\r?\n/));
+    if (blocks.length === 0)
         return "";
-    return body;
+    const kept = [];
+    for (const block of blocks) {
+        const body = block
+            .split("\n")
+            .map((line) => line.replace(SENSITIVE_LABEL_PREFIX, ""))
+            .join("\n")
+            .trim();
+        if (body === "" || SENSITIVE_NONE_INLINE.test(body))
+            continue;
+        kept.push(body);
+    }
+    return kept.join("\n");
 }
 /** Normalises non-empty sensitive-file change lines for cross-checking between plan and pause. */
 export function normalizeSensitiveLines(text) {
@@ -739,6 +790,7 @@ export function normalizeSensitiveLines(text) {
         .trim()
         .replace(/^[-*]\s+/, "")
         .replace(/\s+/g, " ")
+        .replace(/\.$/, "")
         .trim())
         .filter((line) => line !== "");
 }
diff --git a/dist/commands/workflow/plans.js b/dist/commands/workflow/plans.js
index 33aa0d90a..31f160b16 100644
--- a/dist/commands/workflow/plans.js
+++ b/dist/commands/workflow/plans.js
@@ -12,7 +12,7 @@ import * as path from "node:path";
 import { CommandError, EXIT, runGit, } from "../lib.js";
 import { extractSensitiveChanges, isBreakingChangesConfirmed, normalizeSensitiveLines, } from "./plan-blocks.js";
 import { FID_PATTERNS } from "./fids.js";
-import { approvedPlanReviewSensitiveChanges, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, } from "./open-decision.js";
+import { approvedPlanReviewSensitiveChanges, checkoutOf, decisionHeader, hasOwnerPlanReview, isPlanReviewHeader, } from "./open-decision.js";
 import { parseStatusLines } from "../../ledgers/status.js";
 import { readTextFile } from "../../shared/json.js";
 import { COMMENT_FILE_OUTPUT, GENERATED_MARKER, commentFileOf, stampMarker } from "./tracker.js";
@@ -657,14 +657,15 @@ export const plansCommand = {
                 const planText = fs.readFileSync(planAbs, "utf-8");
                 const statusFlag = String(ctx.flags.status);
                 const statusAbs = path.resolve(ctx.cwd, statusFlag);
-                const statusRel = path.relative(ctx.cwd, statusAbs);
+                const checkoutRoot = checkoutOf(statusAbs, ctx.cwd);
+                const statusRel = path.relative(checkoutRoot, statusAbs);
                 const decisionFlag = ctx.flags.decisionFile !== undefined ? String(ctx.flags.decisionFile) : undefined;
                 const logDir = path.dirname(statusAbs);
                 const decisionSet = new Set();
                 let decisionForSummary = decisionFlag;
                 if (decisionFlag !== undefined) {
                     const decisionAbs = path.resolve(ctx.cwd, decisionFlag);
-                    decisionSet.add(path.relative(ctx.cwd, decisionAbs));
+                    decisionSet.add(path.relative(checkoutRoot, decisionAbs));
                     const { real: targetReal, ancestor } = canonicalPathWithAncestor(decisionAbs);
                     const cwdTopRes = runGit(ctx.cwd, ["rev-parse", "--show-toplevel"]);
                     const cwdRoot = safeRealpath(cwdTopRes.ok && cwdTopRes.stdout.trim() !== "" ? cwdTopRes.stdout.trim() : ctx.cwd);
@@ -683,12 +684,12 @@ export const plansCommand = {
                 if (fs.existsSync(logDir)) {
                     for (const f of fs.readdirSync(logDir)) {
                         if (/^[a-z]+-decision-\d+-\d+\.md$/.test(f)) {
-                            decisionSet.add(path.relative(ctx.cwd, path.join(logDir, f)));
+                            decisionSet.add(path.relative(checkoutRoot, path.join(logDir, f)));
                         }
                     }
                 }
                 const read = (rel) => {
-                    const abs = path.isAbsolute(rel) ? rel : path.join(ctx.cwd, rel);
+                    const abs = path.resolve(checkoutRoot, rel);
                     return fs.existsSync(abs) ? fs.readFileSync(abs, "utf-8") : null;
                 };
                 const decisionFiles = [...decisionSet];
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fd31267af..f832b3be0 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2941 symbols · 68 files"]
+    n_bkit_core_engine_commands["commands<br/>2943 symbols · 68 files"]
     n_bkit_core_engine_install["install<br/>532 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>305 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -296,8 +296,8 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loop_defs["loop-defs<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>3 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>94 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>63 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>95 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>64 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>29 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
@@ -517,6 +517,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_guard -->|10| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_issues -->|10| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_plans -->|10| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_commands_workflow_runs -->|10| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_status -->|10| n_bkit_core_engine_shared_settings
@@ -540,7 +541,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_compaction_advice -->|9| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_context -->|9| n_bkit_core_engine_commands_workflow_scrub_secrets
   n_bkit_core_engine_commands_workflow_decisions -->|9| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_plans -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_review -->|9| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_review_findings -->|9| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 21fb16547..1e5e8545d 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -1020,3 +1020,4 @@
 {"schema":3,"ts":1798362122793,"firstTs":1797686900054,"updates":3,"kind":"deferral","key":"1143-cursor-grok-config-permission-mode-check","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1143","1339","https://github.com/cbartens/bkit/issues/1339"],"status":"CLOSED","reason":"needs-decision","category":"tooling","severity":"MEDIUM","summary":"`bkit check` does not read the user-level mode of the newer unified Cursor CLI, `[ui] permission_mode` in `~/.grok/config.toml`, so a Cursor CLI set to ask before every tool call gets no advisory","description":"Closed without a change: the owner dropped the advisory on 2026-12-27 and closed #1339 as not planned."}
 {"schema":3,"ts":1798362122798,"firstTs":1797462491380,"updates":2,"kind":"deferral","key":"1156-oos-plan-update-stub-verdict-header","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1156","https://github.com/cbartens/bkit/issues/1156","docs/plans/202612/1156-update-step-engine-plan.md","plan-update-stub-keeps-prior-verdict-header"],"status":"TRIAGED","reason":"scope-declared","category":"agentic","severity":"LOW","summary":"The open failure where bkit-plan-update seeds a later plan copy with the prior verdict header still in the body is in scope of #1156","description":"Task 7 of the #1156 plan adds --strip-header to the command that starts a new plan version."}
 {"schema":3,"ts":1798435452755,"firstTs":1798435452755,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1410-9e6566a5","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1410: `approvedPlanReviewSensitiveChanges` silently discards malformed `status.jsonl` lines instead of failing closed. Done when: `approvedPlanReviewSensitiveChanges` fails closed (returning `null`) whenever the `status.jsonl` beside the decision file contains any malformed line rather than dropping corrupt lines via `sanitizeStatusText`, so a truncated revocation or rejection row cannot leave a stale owner `Accept` authorizing sensitive-file edits","source":".bkit/core/engine/commands/workflow/open-decision.ts:1410","status":"OPEN"}
+{"schema":3,"ts":1798467434285,"firstTs":1798467434285,"updates":1,"kind":"deferral","key":"1155-ask-owner-change-challenge-low-bkit-core-engine-commands-workflow-open-decision-ts-1309-a3e91166","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1155-ask-owner-change"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`planReviewSensitiveChanges` accepts `Sensitive-file changes:` hidden inside multi-line HTML comments or fenced code blocks in `Q1`","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/open-decision.ts:1309: `planReviewSensitiveChanges` accepts `Sensitive-file changes:` hidden inside multi-line HTML comments or fenced code blocks in `Q1`. Done when: `planReviewSensitiveChanges` in `.bkit/core/engine/commands/workflow/open-decision.ts` strips fenced code blocks and HTML comments from the question stem (reusing the CommonMark fence-and-comment stripper from `plan-blocks.ts`, rebuilt into `dist/`) before matching `PLAN_REVIEW_SENSITIVE_LABEL`, so sensitive-file entries hidden in invisible HTML comments or fenced blocks never satisfy `checkProblem` or yield `approvedSensitive`","source":".bkit/core/engine/commands/workflow/open-decision.ts:1309","status":"OPEN"}
diff --git a/scripts/harvest/bkit-harvest.mjs b/scripts/harvest/bkit-harvest.mjs
index 4162b13c2..f265e90a7 100644
--- a/scripts/harvest/bkit-harvest.mjs
+++ b/scripts/harvest/bkit-harvest.mjs
@@ -1135,7 +1135,7 @@ const TASK_START = /^(\s*)- \[[ xX]\] \*\*(?:Task \d+|T\d+)\b/;
  * `.bkit/core/engine/commands/workflow/plan-blocks.ts`; a test holds them equal.
  */
 export const PLAN_MARKER = /^\s*<!--\s*bkit:(group|task)\s+(\d+)\s+(start|end)\s*-->\s*$/;
-export const PLAN_FENCE = /^\s*(`{3,}|~{3,})/;
+export const PLAN_FENCE = /^\s*(`{3,}|~{3,})(.*)$/;
 /** A reconciled challenge finding: a heading whose first severity word is the finding's. */
 const FINDING_HEADING = /^#{3,4} [^\n]*?\b(CRITICAL|HIGH|MEDIUM|LOW)\b/gm;
 const msOf = (iso) => (typeof iso === "string" ? Date.parse(iso) : NaN);
@@ -1210,11 +1210,19 @@ export function planGroups(text) {
   let fence = null;
   let group = null;
   let task = null;
-  for (const line of text.split("\n")) {
-    const mark = PLAN_FENCE.exec(line)?.[1];
-    if (mark !== undefined && (fence === null || mark.startsWith(fence))) {
-      fence = fence === null ? mark : null;
-      continue;
+  for (const line of text.split(/\r?\n/)) {
+    const fm = PLAN_FENCE.exec(line);
+    const mark = fm?.[1];
+    if (mark !== undefined) {
+      if (fence === null) {
+        if (!(mark[0] === "`" && fm[2].includes("`"))) {
+          fence = mark;
+          continue;
+        }
+      } else if (mark.startsWith(fence) && fm[2].trim() === "") {
+        fence = null;
+        continue;
+      }
     }
     if (fence !== null) continue;
     const m = PLAN_MARKER.exec(line);
