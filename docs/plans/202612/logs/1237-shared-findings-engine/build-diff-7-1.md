diff --git a/.agents/plugins/bkit/skills/bkit-build/SKILL.md b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
index 56a6ab012..90f78e8bf 100644
--- a/.agents/plugins/bkit/skills/bkit-build/SKILL.md
+++ b/.agents/plugins/bkit/skills/bkit-build/SKILL.md
@@ -62,9 +62,12 @@ description: "Build Feature — Autonomous implementation (Antigravity)"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+    2. Decide `PAUSE_POINT`:
+       - **If** `UNSETTLED` → `build.challenge`.
+       - **If** `UNPROVEN` → `build.verify`.
+       - **Else** → `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
-       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
@@ -210,8 +213,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -1080,10 +1083,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
    - **If** `MERGE_ROUTE` = `validate`:
-     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-     - Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+     - Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+     - **If** locked, timed out or refused → record `unsettled`.
      - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-     - Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+     - Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
        ```
diff --git a/.agents/skills/bkit-build/SKILL.md b/.agents/skills/bkit-build/SKILL.md
index 43604c25f..9aafbe57f 100644
--- a/.agents/skills/bkit-build/SKILL.md
+++ b/.agents/skills/bkit-build/SKILL.md
@@ -63,9 +63,12 @@ description: "Build Feature — Autonomous implementation (Codex)"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+    2. Decide `PAUSE_POINT`:
+       - **If** `UNSETTLED` → `build.challenge`.
+       - **If** `UNPROVEN` → `build.verify`.
+       - **Else** → `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
-       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
@@ -211,8 +214,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -1081,10 +1084,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
    - **If** `MERGE_ROUTE` = `validate`:
-     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-     - Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+     - Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+     - **If** locked, timed out or refused → record `unsettled`.
      - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-     - Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+     - Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
        ```
diff --git a/.bkit/core/engine/commands/workflow/review.test.ts b/.bkit/core/engine/commands/workflow/review.test.ts
index 4c6698050..e8b6eacad 100644
--- a/.bkit/core/engine/commands/workflow/review.test.ts
+++ b/.bkit/core/engine/commands/workflow/review.test.ts
@@ -5,8 +5,14 @@ import * as path from "node:path";
 
 import { afterEach, describe, expect, it } from "vitest";
 
-import { runCommand } from "../lib";
-import { EXIT_INVALID_CHECK, EXIT_NO_FINDING, EXIT_NO_STATUS, reviewCommand } from "./review";
+import { EXIT, runCommand } from "../lib";
+import {
+  EXIT_CONFLICT,
+  EXIT_INVALID_CHECK,
+  EXIT_NO_FINDING,
+  EXIT_NO_STATUS,
+  reviewCommand,
+} from "./review";
 import { findingKey } from "./review-findings";
 
 const dirs: string[] = [];
@@ -1143,4 +1149,204 @@ describe("bkit review unit", () => {
     expect(nullRow.err).toContain("[bkit-review]");
     expect(nullRow.err).toMatch(/line\s*2\b/i);
   });
+
+  it("review check refuses a round that has no step-done snapshot instead of falling back to round 1", async () => {
+    const { dir, sha, statusFile } = initTempRepo(1);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Round-1 confirmed finding");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Round-1 confirmed finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "finding-check",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        id: "C1-1",
+        key: key1,
+        step: "build-challenge",
+        round: 1,
+        attempt: 1,
+        result: "confirmed",
+        basis: "ran",
+        why: "reproduced in round 1",
+        evidence: { run: "pnpm test", files: ["src/a.ts"] },
+        sha,
+      },
+    ]);
+
+    const r2Override = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=2",
+        "--attempt=2",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=rejected",
+        "--basis=ran",
+        "--why=attempted override on round 2 without snapshot",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(r2Override.code, r2Override.err).toBe(EXIT_NO_FINDING);
+
+    const r1Conflict = await runReview(
+      [
+        "check",
+        `--file=${statusFile}`,
+        "--step=build-challenge",
+        "--round=1",
+        "--attempt=1",
+        "--id=C1-1",
+        `--key=${key1}`,
+        "--result=rejected",
+        "--basis=ran",
+        "--why=conflicting round 1 override",
+        "--evidence-file=src/a.ts",
+      ],
+      dir,
+    );
+    expect(r1Conflict.code, r1Conflict.err).toBe(EXIT_CONFLICT);
+
+    const checkRows = readStatus(statusFile).filter((r) => r.type === "finding-check");
+    expect(checkRows).toHaveLength(1);
+    expect(checkRows[0]?.round).toBe(1);
+    expect(checkRows[0]?.result).toBe("confirmed");
+  });
+
+  it("review open rejects traversal fid and step and invalid or regex-meta workflow values", async () => {
+    const { dir, sha, statusFile } = initTempRepo(5);
+    const key1 = findingKey("src/a.ts:1", "HIGH", "Build finding");
+    writeStatus(statusFile, [
+      { type: "workflow-started", workflow: "build", at: "2026-12-14T10:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-challenge",
+        status: "DONE",
+        at: "2026-12-14T10:05:00Z",
+        round: 1,
+        attempt: 1,
+        parentSha: sha,
+        verdict: "CONCERNS",
+        challengeFindings: [
+          {
+            id: "C1-1",
+            key: key1,
+            severity: "HIGH",
+            location: "src/a.ts:1",
+            title: "Build finding",
+            goal: "in",
+            confidence: "possible",
+            confidenceMarked: true,
+          },
+        ],
+      },
+      {
+        type: "decision-answer",
+        workflow: "build",
+        at: "2026-12-14T10:06:00Z",
+        file: "build-decision-1-1.md",
+        question: "Q1",
+        choice: "A",
+        by: "owner",
+      },
+    ]);
+    fs.writeFileSync(
+      path.join(path.dirname(statusFile), "build-decision-1-1.md"),
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Run: 2026-12-14T10:00:00Z",
+        "",
+        "**Q1 — Task 9 C1-1 [src/a.ts:1]:** Build finding.",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — acceptable (step 5)",
+        "Default if unanswered: the run waits for you; taken as A when nobody can be asked",
+        "",
+      ].join("\n"),
+    );
+
+    const victimOutsideTmp = path.join(dir, "victim-build-challenge.jsonl");
+    fs.writeFileSync(victimOutsideTmp, "sentinel-content\n");
+    const badFid = await runReview(
+      [
+        "open",
+        "--step=build-challenge",
+        `--file=${statusFile}`,
+        "--fid=x/../../victim",
+        "--reset-log",
+      ],
+      dir,
+    );
+    expect(badFid.code, badFid.err).toBe(EXIT.USAGE);
+    expect(fs.readFileSync(victimOutsideTmp, "utf-8")).toBe("sentinel-content\n");
+
+    const backslashFid = await runReview(
+      ["open", "--step=build-challenge", `--file=${statusFile}`, "--fid=a\\..\\b"],
+      dir,
+    );
+    expect(backslashFid.code, backslashFid.err).toBe(EXIT.USAGE);
+
+    const victimStepFile = path.join(dir, "step-victim.jsonl");
+    fs.writeFileSync(victimStepFile, "step-sentinel\n");
+    const badStep = await runReview(
+      [
+        "open",
+        "--step=build/../../step-victim",
+        `--file=${statusFile}`,
+        "--fid=1237-test",
+        "--reset-log",
+      ],
+      dir,
+    );
+    expect(badStep.code, badStep.err).toBe(EXIT.USAGE);
+    expect(fs.readFileSync(victimStepFile, "utf-8")).toBe("step-sentinel\n");
+
+    const regexMetaWf = await runReview(
+      ["open", "--step=build-challenge", `--file=${statusFile}`, "--workflow=.*"],
+      dir,
+    );
+    expect(regexMetaWf.code, regexMetaWf.err).toBe(EXIT.USAGE);
+
+    const invalidRegexWf = await runReview(
+      ["open", "--step=build-challenge", `--file=${statusFile}`, "--workflow=[invalid"],
+      dir,
+    );
+    expect(invalidRegexWf.code, invalidRegexWf.err).toBe(EXIT.USAGE);
+
+    const badStatusFile = path.join(path.dirname(statusFile), "status-bad-wf.jsonl");
+    writeStatus(badStatusFile, [
+      { type: "workflow-started", workflow: "[invalid", at: "2026-12-14T10:00:00Z" },
+    ]);
+    const badStatusWf = await runReview(
+      ["open", "--step=custom-review", `--file=${badStatusFile}`],
+      dir,
+    );
+    expect(badStatusWf.code, badStatusWf.err).not.toBe(0);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/review.ts b/.bkit/core/engine/commands/workflow/review.ts
index 62e3012b9..89016705d 100644
--- a/.bkit/core/engine/commands/workflow/review.ts
+++ b/.bkit/core/engine/commands/workflow/review.ts
@@ -21,6 +21,7 @@ import {
 } from "./context.js";
 import { resolveAcceptedFindings } from "./challenge.js";
 import { defaultRange } from "./feature-base.js";
+import { FID_PATTERNS } from "./fids.js";
 import { parsePlanBlocks, type PlanTaskBlock } from "./plan-blocks.js";
 import {
   activeCheckRows,
@@ -58,6 +59,17 @@ export const EXIT_DIFF_FAILED = 27;
 const CHECK_RESULTS: readonly CheckResult[] = ["confirmed", "rejected", "unsettled"];
 const CHECK_BASES: readonly CheckBasis[] = ["ran", "read"];
 const MAX_CHECK_TEXT = 500;
+const IDENT_RE = /^[a-z][a-z0-9-]*$/;
+
+function assertIdentifier(value: string, label: string): string {
+  if (!IDENT_RE.test(value)) {
+    throw new CommandError(
+      EXIT.USAGE,
+      `invalid ${label} "${value}": must match ${IDENT_RE.source}`,
+    );
+  }
+  return value;
+}
 
 function readStatusRows(filePath: string): StatusRow[] {
   const parsed = parseStatusLines(fs.readFileSync(filePath, "utf-8"), filePath);
@@ -186,11 +198,19 @@ function sameFiles(a: readonly string[], b: readonly string[]): boolean {
 }
 
 function deriveFid(filePath: string, explicit?: string): string | undefined {
-  if (explicit !== undefined && explicit !== "") return explicit;
+  if (explicit !== undefined) {
+    if (!FID_PATTERNS.none.test(explicit)) {
+      throw new CommandError(
+        EXIT.USAGE,
+        `invalid --fid "${explicit}": must match ${FID_PATTERNS.none.source}`,
+      );
+    }
+    return explicit;
+  }
   const dir = path.dirname(filePath);
   if (path.basename(path.dirname(dir)) === "logs") {
     const name = path.basename(dir);
-    if (name && name !== "." && name !== "..") return name;
+    if (FID_PATTERNS.none.test(name)) return name;
   }
   return undefined;
 }
@@ -371,11 +391,18 @@ export const reviewCommand: CommandSpec = {
         [EXIT_DIFF_FAILED]: "round-2 scope diff could not be resolved or written",
       },
       run: (ctx) => {
-        const step = String(ctx.flags.step);
+        const step = assertIdentifier(String(ctx.flags.step), "--step");
+        const explicitWorkflow =
+          ctx.flags.workflow !== undefined
+            ? assertIdentifier(String(ctx.flags.workflow), "--workflow")
+            : undefined;
         const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
         const requestedRound = positiveInt(ctx.flags.round, "round");
         const attempt = positiveInt(ctx.flags.attempt, "attempt");
-        const fid = deriveFid(filePath, str(ctx.flags.fid));
+        const fid = deriveFid(
+          filePath,
+          ctx.flags.fid !== undefined ? String(ctx.flags.fid) : undefined,
+        );
         const explicitLog = str(ctx.flags.log);
         const log =
           explicitLog !== undefined
@@ -397,11 +424,7 @@ export const reviewCommand: CommandSpec = {
           fs.writeFileSync(log, "");
         }
         const rows = readStatusRows(filePath);
-        const workflow = inferWorkflow(
-          step,
-          rows,
-          ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined,
-        );
+        const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "workflow");
         const active = activeRunRows(rows, workflow);
         const snap = foldedStepSnapshot(active, step, requestedRound);
         const targetRound = requestedRound ?? snap.round;
@@ -416,9 +439,9 @@ export const reviewCommand: CommandSpec = {
         const taskByKey = mapPlanTasksByFindingKey(planTasks, ctx.cwd);
 
         const logDir = path.dirname(filePath);
-        const decisionRe = new RegExp(`^${workflow}-decision-.*\\.md$`);
+        const decisionPrefix = `${workflow}-decision-`;
         const decisionFiles = fs.existsSync(logDir)
-          ? fs.readdirSync(logDir).filter((f) => decisionRe.test(f))
+          ? fs.readdirSync(logDir).filter((f) => f.startsWith(decisionPrefix) && f.endsWith(".md"))
           : [];
         const accepted = resolveAcceptedFindings({
           decisionFiles,
diff --git a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
index 86d9bb1f6..8ffe56f3f 100644
--- a/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
+++ b/.bkit/core/engine/render/__snapshots__/bkit-build.none.txt
@@ -58,9 +58,12 @@ description: "Build Feature — Autonomous implementation"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+    2. Decide `PAUSE_POINT`:
+       - **If** `UNSETTLED` → `build.challenge`.
+       - **If** `UNPROVEN` → `build.verify`.
+       - **Else** → `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
-       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
@@ -198,8 +201,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -1033,10 +1036,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
    - **If** `MERGE_ROUTE` = `validate`:
-     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-     - Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+     - Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+     - **If** locked, timed out or refused → record `unsettled`.
      - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-     - Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+     - Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
        ```
diff --git a/.bkit/core/workflows/bkit-build.md b/.bkit/core/workflows/bkit-build.md
index 42b1d698a..4e6acc956 100644
--- a/.bkit/core/workflows/bkit-build.md
+++ b/.bkit/core/workflows/bkit-build.md
@@ -58,9 +58,12 @@ description: "Build Feature — Autonomous implementation"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+    2. Decide `PAUSE_POINT`:
+       - **If** `UNSETTLED` → `build.challenge`.
+       - **If** `UNPROVEN` → `build.verify`.
+       - **Else** → `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
-       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
@@ -226,8 +229,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -1119,10 +1122,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
    - **If** `MERGE_ROUTE` = `validate`:
-     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-     - Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+     - Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+     - **If** locked, timed out or refused → record `unsettled`.
      - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-     - Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+     - Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
        ```
diff --git a/.bkit/instructions.md b/.bkit/instructions.md
index d77fd1e8c..c8aa9ee71 100644
--- a/.bkit/instructions.md
+++ b/.bkit/instructions.md
@@ -1285,7 +1285,7 @@ Clause section lines:
 
 - rule: Universal Rules › Git, CI & Merges
 - drift:
-  - `bkit-build:494`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
+  - `bkit-build:497`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
   - `bkit-design:210`: "--only-if-dirty-tracked --scope=core --mode=commit" Commits every dirty tracked file in scope core, not only files this run touched; `commit-only-your-files` says ONLY commit files you touched, named explicitly
     - kept: commits only the bookkeeping allow-list (this run's log dir and ledgers) on the originating branch, never pushed, so the new worktree branch carries the run's log and ledger rows
@@ -10809,7 +10809,7 @@ Hold `challengeRound` as `CHALLENGE_ROUND` and `challengeDone` as `CHALLENGE_DON
 **If** `after` = `build-challenge` → Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then sub-steps 2 and 5.
 **Open decision:** Resume the pause `openDecision` returned:
 **If** `from` = `challenge` → restore the tasks:
-Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
 Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
 NEVER go on to Step 11 sub-step 6: the pause routes.
 **If** `gateRerun` = true → the **Gate rerun** steps below.
@@ -10857,8 +10857,8 @@ Title each task item `Task {N} {id} [{loc}]` and each overflow item `{id} [{loc}
 **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
 **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
 **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-**If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-**If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+**If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+**If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 Check a red gate against the base commit, before the file exists. **If** `PAUSE_QUESTION` = `TESTS_LOOP` **or** `GATE_VERDICT` = FAIL → `GATE_LOG` = `{OUTBOX}/run-tests-{TEST_ATTEMPT}.log` for `TESTS_LOOP`; `{OUTBOX}/build-holistic-gate-{HOLISTIC_ATTEMPT}.log` when `PAUSE_STEP` = 10; else `{OUTBOX}/build-group-gate-{GROUP}-{VERIFY_ATTEMPT}.log`:
 One question per item, in item order, from `Q2` when the pause has a loop (`PAUSE_LOOP` set, or `TESTS_LOOP`), else from `Q1`:
 Offer only the file's options for each question; NEVER add one.
@@ -11059,10 +11059,11 @@ Merge the findings into the plan. `CRITICAL` / `HIGH` / `MEDIUM` findings become
 **If** exit 23 → hold the printed `problems` and add `Your last findings failed the plan check: {problems}. Give every finding a TEST FIRST within the plan caps.`
 Clear `CHALLENGE_REFORMAT`.
 **If** `MERGE_ROUTE` = `validate`:
-**If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+**If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+**If** locked, timed out or refused → record `unsettled`.
 **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
 **If** `MERGE_ROUTE` = `none` → Step 12.
 **If** `MERGE_ROUTE` = `pause` → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHALLENGE` → **Decision Pause**.
 **If** `MERGE_ROUTE` = `fix`:
@@ -11132,7 +11133,10 @@ Re-run from step 1.
 Go back to where this section was run from.
 **If** `verificationRecovery` != null → go to Step `number` at sub-step 1: the full group or whole-build verification runs again for the commit that is missing, and Step 7 runs first while a takeover task is unticked. Leave the old pause unanswered and unfinished; the newly recorded verification result routes the run.
 Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-`PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+Decide `PAUSE_POINT`:
+**If** `UNSETTLED` → `build.challenge`.
+**If** `UNPROVEN` → `build.verify`.
+**Else** → `build.{from}`.
 **Gate rerun:** Skip **Decision Pause** step 3 and re-run the gate:
 Run **Decision Pause** step 6's `decisions route` block with `--rerun` added. The engine answers the loop question `Try again` and grants no allowance. An interruption before step 6's `steps finish` leaves the pause `OPEN`, so the next resume re-runs the gate.
 Run step 6's `steps finish --step=build-decision` block, then its jump.
diff --git a/.bkit/version b/.bkit/version
index b25684f6f..43505471c 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -12,7 +12,7 @@
     ".bkit/.env.example": "a08d37924bd91bf8b9dc573b413d8e3c789c160a7c42523368159ff36ae7c9d2",
     ".opencode/opencode.json": "f302f9b80b0e246372dda0a9fdab43061bd435ebf8a7cab2e9bf6e68134813d1",
     ".claude/commands/bkit-auto.md": "2c300fbc7535e789c855bf65f0732c98362257f19052137b5dfd6311f1af7127",
-    ".claude/commands/bkit-build.md": "70dc758e2aa8ac6f0aed2b49d35f44281e923ae26143a054b92f403fa4864bf2",
+    ".claude/commands/bkit-build.md": "c6862205057556ee7d42a0db9ee6ec8bdf10c6158e303bd6e19715298637cf89",
     ".claude/commands/bkit-debug.md": "a4beb9a61c0e8ae7918dcf79a9f1e7b3b720bb712fac0c3ae837dc0df7455948",
     ".claude/commands/bkit-design.md": "c4de419175bf91b5d7d1528fbd5093301b4c63a69fd0c9b3556a490ca2fa954a",
     ".claude/commands/bkit-plan.md": "0812d5cbbd6fb9fa95dfda1d2f3f184fb128d88ba36d180da53e7dbb4192491a",
@@ -44,7 +44,7 @@
     ".claude/agents/bkit-utility-compress-markdown.md": "4166fcc15da448a7ffabf3fe766cdad79533ae5237b8f762259320a0b23c4d03",
     ".claude/agents/bkit-utility-update-documentation.md": "c9f22ed8ab44d95b75a27b81fbc665a768b3a037fef4b52b52c0df54b41e7955",
     ".cursor/commands/bkit-auto.md": "3f060dd5776b5bb7ba87cd6dd070a454baad42d8b75726aed456d4206272106b",
-    ".cursor/commands/bkit-build.md": "fad51c6e0ec19604c54117681a1d564870d067beb874474d141a3027114cd927",
+    ".cursor/commands/bkit-build.md": "91379b5115aec89434c40176d0c64883d0f65e6e4c74aaeb4786e2b2ae03a2ec",
     ".cursor/commands/bkit-debug.md": "1b490fe60a2e6583ca7ecf110740b3d5e1c3a09f3d1fd7470c063b2941791f0c",
     ".cursor/commands/bkit-design.md": "2ac0dac1e100859089b6b864d9ae3f8bab60fdfd33d355d6150f4906b39865ec",
     ".cursor/commands/bkit-plan.md": "8fd1abbca32f0b18c8789511b71c0ad032daa2582e9292ad1a9ff0311ce78f53",
@@ -102,7 +102,7 @@
     ".opencode/agents/bkit-utility-compress-markdown.md": "7d0f6969f0265445abf4ed67f512f2ef834d713e45210c8b4e20eebbe44766b1",
     ".opencode/agents/bkit-utility-update-documentation.md": "b8f988c3799f957eb310afc2eed7426af440779ff0a3fa617361353fd2ee8922",
     ".opencode/commands/bkit-auto.md": "77965a2b31df89e1a9fbd1b49dfbe3586dc2c1d4f1cf6fa5391172f78372cebf",
-    ".opencode/commands/bkit-build.md": "99c17b1ed414fa405cfdaf5aea81aa3748a9488b0a3717645a4a2c77cad25ff2",
+    ".opencode/commands/bkit-build.md": "85454eee686376b4710769376a63856aa48128fe59611a3d807f6a75027452e5",
     ".opencode/commands/bkit-debug.md": "f7e2bc4afff68db80d5b17ee58a9ed36a3a8465de52e76461e5b6f57045405b2",
     ".opencode/commands/bkit-design.md": "e4410c449804165eecb0624ad57b51ffd3377df91d7f90b2d37d9060f866cc3b",
     ".opencode/commands/bkit-plan.md": "7dc117fb50fe3f28a88252c3d86aeb0a86d89797a094c74e54752d7db03b02e1",
diff --git a/.claude/commands/bkit-build.md b/.claude/commands/bkit-build.md
index b7f8669f6..9795c239b 100644
--- a/.claude/commands/bkit-build.md
+++ b/.claude/commands/bkit-build.md
@@ -59,9 +59,12 @@ description: "Build Feature — Autonomous implementation"
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+    2. Decide `PAUSE_POINT`:
+       - **If** `UNSETTLED` → `build.challenge`.
+       - **If** `UNPROVEN` → `build.verify`.
+       - **Else** → `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
-       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
@@ -207,8 +210,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -1077,10 +1080,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
    - **If** `MERGE_ROUTE` = `validate`:
-     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-     - Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+     - Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+     - **If** locked, timed out or refused → record `unsettled`.
      - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-     - Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+     - Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
        ```
diff --git a/.cursor/commands/bkit-build.md b/.cursor/commands/bkit-build.md
index a646aa107..6378bde0d 100644
--- a/.cursor/commands/bkit-build.md
+++ b/.cursor/commands/bkit-build.md
@@ -58,9 +58,12 @@ Build Feature — Autonomous implementation
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+    2. Decide `PAUSE_POINT`:
+       - **If** `UNSETTLED` → `build.challenge`.
+       - **If** `UNPROVEN` → `build.verify`.
+       - **Else** → `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
-       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
@@ -206,8 +209,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -1076,10 +1079,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
    - **If** `MERGE_ROUTE` = `validate`:
-     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-     - Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+     - Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+     - **If** locked, timed out or refused → record `unsettled`.
      - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-     - Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+     - Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
        ```
diff --git a/.opencode/commands/bkit-build.md b/.opencode/commands/bkit-build.md
index c2470996f..768fd57e4 100644
--- a/.opencode/commands/bkit-build.md
+++ b/.opencode/commands/bkit-build.md
@@ -62,9 +62,12 @@ $ARGUMENTS
     - **Else** → Step `number`.
   - **Open decision:** Resume the pause `openDecision` returned:
     1. Hold its `decision` as `DECISION`, `question` as `PAUSE_QUESTION`, `pauseStep` as `PAUSE_STEP`, `group` as `GROUP`, `verifyAttempt` as `VERIFY_ATTEMPT` and `testAttempt` as `TEST_ATTEMPT`.
-    2. `PAUSE_POINT`: `UNSETTLED` → `build.challenge`, `UNPROVEN` → `build.verify`, else `build.{from}`.
+    2. Decide `PAUSE_POINT`:
+       - **If** `UNSETTLED` → `build.challenge`.
+       - **If** `UNPROVEN` → `build.verify`.
+       - **Else** → `build.{from}`.
     3. **If** `from` = `challenge` → restore the tasks:
-       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5: the merge writes nothing and prints the open tasks.
+       - Run Step 11 sub-step 1's `counters max` block (hold `value` as `CHALLENGE_MAX`), then Step 11 sub-steps 2 and 5.
        - Hold `fixTasks` as `CHALLENGE_TASKS`, `trend` as `CHALLENGE_TREND`, `inGoalCounts` as `CHALLENGE_IN_GOAL_COUNTS` and `overflowLocations` as `CHALLENGE_OVERFLOW_LOCATIONS`.
        - NEVER go on to Step 11 sub-step 6: the pause routes.
     4. Route on `status resume`:
@@ -210,8 +213,8 @@ A resume reads `verificationRecovery` before this section applies or asks for an
      - **Else** → options `Accept` and `Fix now`, with a recommendation per finding.
    - **If** `PAUSE_QUESTION` = `TESTS_LOOP` → write no items: the loop question carries a failing suite test.
    - **If** `PAUSE_QUESTION` = `UNPROVEN` → write one item per entry of `UNPROVEN_TESTS`, titled with its task number and test name. Each item is a planned test that never failed before its code existed, so nothing shows it catches its bug. Options `Accept` and `Stop`, recommended `Accept`. Its question ends `Accept it? You write the reason, and it is recorded as your TEST EXCEPTION.`
-   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → one hard-blocker item (id, location, command); options `Run check`, `Skip check`, `Stop` (no recommendation).
-   - **If** `PAUSE_QUESTION` = `UNSETTLED` → one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns); `Try again` and `Stop` (no `Accept`, no recommendation).
+   - **If** `PAUSE_QUESTION` = `CHECK_HARM` → write one hard-blocker item (id, location, command) with options `Run check`, `Skip check` and `Stop`, and no recommendation.
+   - **If** `PAUSE_QUESTION` = `UNSETTLED` → write one hard-blocker item per unsettled `HIGH`/`CRITICAL` finding, titled `Task {N} {id} [{location}]` (checks, results, unknowns), with options `Try again` and `Stop`, no `Accept` and no recommendation.
 
    `{COUNT_FLAGS}` = `--base-check="{OUTBOX}/base-check.json"` (base check ran), and for a pause with a loop `--file="{STATUS}" --max={PAUSE_MAX}` with `--loop=tests --attempt={TEST_ATTEMPT}` (`TESTS_LOOP`), `--loop=verify --group={GROUP} --attempt={VERIFY_ATTEMPT}` (`PAUSE_LOOP` = `verify`) or `--loop=holistic --attempt={HOLISTIC_ROUNDS}` (`PAUSE_LOOP` = `holistic`); empty when none applies:
 
@@ -1080,10 +1083,11 @@ Code failure: `NEXT_STEP` = `/bkit-debug {FID}`.
 6. Clear `CHALLENGE_REFORMAT`.
    Route:
    - **If** `MERGE_ROUTE` = `validate`:
-     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path** (second `validate` in one round).
-     - Check each `CHALLENGE_VALIDATE` item (`id`/`key` → `FINDING_ID`/`FINDING_KEY`) with `bkit:test:file` else a read-only command (no `--file`, own `--log`, time-limited, no worktree writes; lock/timeout/refusal → `unsettled`).
+     - **If** `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND` → **Failure Path**.
+     - Check each `CHALLENGE_VALIDATE` item with `bkit:test:file` or a time-limited read-only command (no `--file`, own `--log`, no worktree writes).
+     - **If** locked, timed out or refused → record `unsettled`.
      - **If** a check could harm data or state → `PAUSE_STEP` = 11, `PAUSE_POINT` = `build.challenge`, `PAUSE_QUESTION` = `CHECK_HARM` → **Decision Pause**.
-     - Record each check (repeat `--evidence-file` per read or tested file; omit `--run` when `basis` is `read`), set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
+     - Record each check with `--evidence-file` per file, omit `--run` for `read`, set `CHALLENGE_VALIDATED` = `CHALLENGE_ROUND`, then loop back to sub-step 5:
        ```bash
        "{BKIT}" review check --file="{STATUS}" --step=build-challenge --round={CHALLENGE_ROUND} --attempt={CHALLENGE_ATTEMPT} --id="{FINDING_ID}" --key="{FINDING_KEY}" --result={CHECK_RESULT} --basis={CHECK_BASIS} --why="{CHECK_WHY}" --evidence-file="{EVIDENCE_FILE}" --run="{CHECK_RUN}"
        ```
diff --git a/DETAILS.md b/DETAILS.md
index 25748e3d9..c55cdec82 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2567 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2568 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -355,7 +355,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|586| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|588| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/review.js b/dist/commands/workflow/review.js
index 25696f6eb..2fc80f125 100644
--- a/dist/commands/workflow/review.js
+++ b/dist/commands/workflow/review.js
@@ -8,6 +8,7 @@ import { CommandError, EXIT } from "../lib.js";
 import { appendRecord, DIFF_GUARD, PARTIAL_MARK, rawDirFor, tryWriteDiffArtifact, } from "./context.js";
 import { resolveAcceptedFindings } from "./challenge.js";
 import { defaultRange } from "./feature-base.js";
+import { FID_PATTERNS } from "./fids.js";
 import { parsePlanBlocks } from "./plan-blocks.js";
 import { activeCheckRows, activeRunRows, checkStaleEvidence, deriveFindingStatuses, isHexSha, mapPlanTasksByFindingKey, normalizeEvidenceFile, snapshotFindings, } from "./review-findings.js";
 import { positiveInt, str } from "./status.js";
@@ -30,6 +31,13 @@ export const EXIT_DIFF_FAILED = 27;
 const CHECK_RESULTS = ["confirmed", "rejected", "unsettled"];
 const CHECK_BASES = ["ran", "read"];
 const MAX_CHECK_TEXT = 500;
+const IDENT_RE = /^[a-z][a-z0-9-]*$/;
+function assertIdentifier(value, label) {
+    if (!IDENT_RE.test(value)) {
+        throw new CommandError(EXIT.USAGE, `invalid ${label} "${value}": must match ${IDENT_RE.source}`);
+    }
+    return value;
+}
 function readStatusRows(filePath) {
     const parsed = parseStatusLines(fs.readFileSync(filePath, "utf-8"), filePath);
     if ("problem" in parsed) {
@@ -147,12 +155,16 @@ function sameFiles(a, b) {
     return sa.every((v, i) => v === sb[i]);
 }
 function deriveFid(filePath, explicit) {
-    if (explicit !== undefined && explicit !== "")
+    if (explicit !== undefined) {
+        if (!FID_PATTERNS.none.test(explicit)) {
+            throw new CommandError(EXIT.USAGE, `invalid --fid "${explicit}": must match ${FID_PATTERNS.none.source}`);
+        }
         return explicit;
+    }
     const dir = path.dirname(filePath);
     if (path.basename(path.dirname(dir)) === "logs") {
         const name = path.basename(dir);
-        if (name && name !== "." && name !== "..")
+        if (FID_PATTERNS.none.test(name))
             return name;
     }
     return undefined;
@@ -302,11 +314,14 @@ export const reviewCommand = {
                 [EXIT_DIFF_FAILED]: "round-2 scope diff could not be resolved or written",
             },
             run: (ctx) => {
-                const step = String(ctx.flags.step);
+                const step = assertIdentifier(String(ctx.flags.step), "--step");
+                const explicitWorkflow = ctx.flags.workflow !== undefined
+                    ? assertIdentifier(String(ctx.flags.workflow), "--workflow")
+                    : undefined;
                 const filePath = path.resolve(ctx.cwd, String(ctx.flags.file));
                 const requestedRound = positiveInt(ctx.flags.round, "round");
                 const attempt = positiveInt(ctx.flags.attempt, "attempt");
-                const fid = deriveFid(filePath, str(ctx.flags.fid));
+                const fid = deriveFid(filePath, ctx.flags.fid !== undefined ? String(ctx.flags.fid) : undefined);
                 const explicitLog = str(ctx.flags.log);
                 const log = explicitLog !== undefined
                     ? path.resolve(ctx.cwd, explicitLog)
@@ -324,7 +339,7 @@ export const reviewCommand = {
                     fs.writeFileSync(log, "");
                 }
                 const rows = readStatusRows(filePath);
-                const workflow = inferWorkflow(step, rows, ctx.flags.workflow !== undefined ? String(ctx.flags.workflow) : undefined);
+                const workflow = assertIdentifier(inferWorkflow(step, rows, explicitWorkflow), "workflow");
                 const active = activeRunRows(rows, workflow);
                 const snap = foldedStepSnapshot(active, step, requestedRound);
                 const targetRound = requestedRound ?? snap.round;
@@ -337,9 +352,9 @@ export const reviewCommand = {
                 }
                 const taskByKey = mapPlanTasksByFindingKey(planTasks, ctx.cwd);
                 const logDir = path.dirname(filePath);
-                const decisionRe = new RegExp(`^${workflow}-decision-.*\\.md$`);
+                const decisionPrefix = `${workflow}-decision-`;
                 const decisionFiles = fs.existsSync(logDir)
-                    ? fs.readdirSync(logDir).filter((f) => decisionRe.test(f))
+                    ? fs.readdirSync(logDir).filter((f) => f.startsWith(decisionPrefix) && f.endsWith(".md"))
                     : [];
                 const accepted = resolveAcceptedFindings({
                     decisionFiles,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 59d5a2b77..2db4c3c8c 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>352 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2567 symbols · 62 files"]
+    n_bkit_core_engine_commands["commands<br/>2568 symbols · 62 files"]
     n_bkit_core_engine_install["install<br/>518 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>272 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>194 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|586| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|588| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|474| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
@@ -296,7 +296,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_prs["prs<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_repo["repo<br/>12 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_review["review<br/>24 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>69 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_review_findings["review-findings<br/>70 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_roadmap["roadmap<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_run_facts["run-facts<br/>57 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_runs["runs<br/>114 symbols · 1 files"]
@@ -601,6 +601,7 @@ flowchart LR
   n_bkit_core_engine_commands_land -->|6| n_bkit_core_engine_commands_ci_ci
   n_bkit_core_engine_commands_lib -->|6| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_branches -->|6| n_bkit_core_engine_install_version_file
+  n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_challenge -->|6| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_context -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_counters -->|6| n_bkit_core_engine_shared_settings
@@ -609,6 +610,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_review_findings -->|6| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_review -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_tests_base -->|6| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests -->|6| n_bkit_core_engine_ledgers_telemetry
@@ -929,56 +932,56 @@ flowchart LR
   linkStyle 180 stroke:#59636eb3,stroke-width:3px
   linkStyle 181 stroke:#59636eb3,stroke-width:3px
   linkStyle 182 stroke:#59636eb3,stroke-width:3px
-  linkStyle 183 stroke:#59636e80,stroke-width:2px
-  linkStyle 184 stroke:#59636e80,stroke-width:2px
-  linkStyle 185 stroke:#59636e80,stroke-width:2px
-  linkStyle 186 stroke:#59636e80,stroke-width:2px
-  linkStyle 187 stroke:#59636e80,stroke-width:2px
-  linkStyle 188 stroke:#59636e80,stroke-width:2px
-  linkStyle 189 stroke:#59636e80,stroke-width:2px
-  linkStyle 190 stroke:#59636e80,stroke-width:2px
-  linkStyle 191 stroke:#59636e80,stroke-width:2px
-  linkStyle 192 stroke:#59636e80,stroke-width:2px
-  linkStyle 193 stroke:#59636e80,stroke-width:2px
-  linkStyle 194 stroke:#59636e80,stroke-width:2px
-  linkStyle 195 stroke:#59636e80,stroke-width:2px
-  linkStyle 196 stroke:#59636e80,stroke-width:2px
-  linkStyle 197 stroke:#59636e80,stroke-width:2px
-  linkStyle 198 stroke:#59636e80,stroke-width:2px
-  linkStyle 199 stroke:#59636e80,stroke-width:2px
-  linkStyle 200 stroke:#59636e80,stroke-width:2px
-  linkStyle 201 stroke:#59636e80,stroke-width:2px
-  linkStyle 202 stroke:#59636e80,stroke-width:2px
-  linkStyle 203 stroke:#59636e80,stroke-width:2px
-  linkStyle 204 stroke:#59636e80,stroke-width:2px
-  linkStyle 205 stroke:#59636e80,stroke-width:2px
-  linkStyle 206 stroke:#59636e80,stroke-width:2px
-  linkStyle 207 stroke:#59636e80,stroke-width:2px
-  linkStyle 208 stroke:#59636e80,stroke-width:2px
-  linkStyle 209 stroke:#59636e80,stroke-width:2px
-  linkStyle 210 stroke:#59636e80,stroke-width:2px
-  linkStyle 211 stroke:#59636e80,stroke-width:2px
-  linkStyle 212 stroke:#59636e80,stroke-width:2px
-  linkStyle 213 stroke:#59636e80,stroke-width:2px
-  linkStyle 214 stroke:#59636e80,stroke-width:2px
-  linkStyle 215 stroke:#59636e80,stroke-width:2px
-  linkStyle 216 stroke:#59636e80,stroke-width:2px
-  linkStyle 217 stroke:#59636e80,stroke-width:2px
-  linkStyle 218 stroke:#59636e80,stroke-width:2px
-  linkStyle 219 stroke:#59636e80,stroke-width:2px
-  linkStyle 220 stroke:#59636e80,stroke-width:2px
-  linkStyle 221 stroke:#59636e80,stroke-width:2px
-  linkStyle 222 stroke:#59636e80,stroke-width:2px
-  linkStyle 223 stroke:#59636e80,stroke-width:2px
-  linkStyle 224 stroke:#59636e80,stroke-width:2px
-  linkStyle 225 stroke:#59636e80,stroke-width:2px
-  linkStyle 226 stroke:#59636e80,stroke-width:2px
-  linkStyle 227 stroke:#59636e80,stroke-width:2px
-  linkStyle 228 stroke:#59636e80,stroke-width:2px
-  linkStyle 229 stroke:#59636e80,stroke-width:2px
-  linkStyle 230 stroke:#59636e80,stroke-width:2px
-  linkStyle 231 stroke:#59636e80,stroke-width:2px
-  linkStyle 232 stroke:#59636e80,stroke-width:2px
+  linkStyle 183 stroke:#59636eb3,stroke-width:3px
+  linkStyle 184 stroke:#59636eb3,stroke-width:3px
+  linkStyle 185 stroke:#59636eb3,stroke-width:3px
+  linkStyle 186 stroke:#59636eb3,stroke-width:3px
+  linkStyle 187 stroke:#59636eb3,stroke-width:3px
+  linkStyle 188 stroke:#59636eb3,stroke-width:3px
+  linkStyle 189 stroke:#59636eb3,stroke-width:3px
+  linkStyle 190 stroke:#59636eb3,stroke-width:3px
+  linkStyle 191 stroke:#59636eb3,stroke-width:3px
+  linkStyle 192 stroke:#59636eb3,stroke-width:3px
+  linkStyle 193 stroke:#59636eb3,stroke-width:3px
+  linkStyle 194 stroke:#59636eb3,stroke-width:3px
+  linkStyle 195 stroke:#59636eb3,stroke-width:3px
+  linkStyle 196 stroke:#59636eb3,stroke-width:3px
+  linkStyle 197 stroke:#59636eb3,stroke-width:3px
+  linkStyle 198 stroke:#59636eb3,stroke-width:3px
+  linkStyle 199 stroke:#59636eb3,stroke-width:3px
+  linkStyle 200 stroke:#59636eb3,stroke-width:3px
+  linkStyle 201 stroke:#59636eb3,stroke-width:3px
+  linkStyle 202 stroke:#59636eb3,stroke-width:3px
+  linkStyle 203 stroke:#59636eb3,stroke-width:3px
+  linkStyle 204 stroke:#59636eb3,stroke-width:3px
+  linkStyle 205 stroke:#59636eb3,stroke-width:3px
+  linkStyle 206 stroke:#59636eb3,stroke-width:3px
+  linkStyle 207 stroke:#59636eb3,stroke-width:3px
+  linkStyle 208 stroke:#59636eb3,stroke-width:3px
+  linkStyle 209 stroke:#59636eb3,stroke-width:3px
+  linkStyle 210 stroke:#59636eb3,stroke-width:3px
+  linkStyle 211 stroke:#59636eb3,stroke-width:3px
+  linkStyle 212 stroke:#59636eb3,stroke-width:3px
+  linkStyle 213 stroke:#59636eb3,stroke-width:3px
+  linkStyle 214 stroke:#59636eb3,stroke-width:3px
+  linkStyle 215 stroke:#59636eb3,stroke-width:3px
+  linkStyle 216 stroke:#59636eb3,stroke-width:3px
+  linkStyle 217 stroke:#59636eb3,stroke-width:3px
+  linkStyle 218 stroke:#59636eb3,stroke-width:3px
+  linkStyle 219 stroke:#59636eb3,stroke-width:3px
+  linkStyle 220 stroke:#59636eb3,stroke-width:3px
+  linkStyle 221 stroke:#59636eb3,stroke-width:3px
+  linkStyle 222 stroke:#59636eb3,stroke-width:3px
+  linkStyle 223 stroke:#59636eb3,stroke-width:3px
+  linkStyle 224 stroke:#59636eb3,stroke-width:3px
+  linkStyle 225 stroke:#59636eb3,stroke-width:3px
+  linkStyle 226 stroke:#59636eb3,stroke-width:3px
+  linkStyle 227 stroke:#59636eb3,stroke-width:3px
+  linkStyle 228 stroke:#59636eb3,stroke-width:3px
+  linkStyle 229 stroke:#59636eb3,stroke-width:3px
+  linkStyle 230 stroke:#59636eb3,stroke-width:3px
+  linkStyle 231 stroke:#59636eb3,stroke-width:3px
+  linkStyle 232 stroke:#59636eb3,stroke-width:3px
   linkStyle 233 stroke:#59636e80,stroke-width:2px
   linkStyle 234 stroke:#59636e80,stroke-width:2px
   linkStyle 235 stroke:#59636e80,stroke-width:2px
@@ -1019,6 +1022,9 @@ flowchart LR
   linkStyle 270 stroke:#59636e80,stroke-width:2px
   linkStyle 271 stroke:#59636e80,stroke-width:2px
   linkStyle 272 stroke:#59636e80,stroke-width:2px
+  linkStyle 273 stroke:#59636e80,stroke-width:2px
+  linkStyle 274 stroke:#59636e80,stroke-width:2px
+  linkStyle 275 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
