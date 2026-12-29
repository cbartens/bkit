diff --git a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
index 1fc6ecc9a..168ee1275 100644
--- a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
@@ -2212,4 +2212,42 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
       );
     }
   });
+
+  it("bkit_gate routes an answered debug wait on green CI to debug instead of ship", () => {
+    const baseMs = Date.parse("2026-07-01T00:00:00Z");
+    const debugHandoverRel = `${REL}/debug-handover.md`;
+    const { headSha } = setupWaitingBuild({
+      baseMs,
+      released: false,
+      extraFiles: {
+        [debugHandoverRel]: `# Handover\n\n**Q1 — Debug loop:** ${WAIT_QUESTION}\n\nStopped headless; run stays IN_PROGRESS.\n`,
+      },
+      extraRows: [
+        { type: "workflow-done", workflow: "build", at: isoAt(baseMs, 3) },
+        { type: "workflow-started", workflow: "debug", at: isoAt(baseMs, 4) },
+        {
+          type: "step-done",
+          workflow: "debug",
+          at: isoAt(baseMs, 5),
+          step: "debug-start-workflow",
+          status: "DONE",
+          artifacts: [],
+        },
+        { type: "owner-pause", workflow: "debug", at: isoAt(baseMs, 6), reason: "loop" },
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          at: isoAt(baseMs, 7),
+          by: "owner",
+          answer: "Try again",
+        },
+      ],
+    });
+
+    const result = runWaitingCtx("success", headSha);
+    expect(result.status, result.stderr).toBe(0);
+    expect(result.outputs.skip).toBe("false");
+    expect(result.outputs.phase).toBe("debug");
+    expect(result.outputs.arg).toBe(PR_NUMBER);
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 85b043cf2..019a80db3 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -2145,6 +2145,161 @@ describe("unattended workflow waiting", () => {
       });
     }
   });
+
+  it("waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing", async () => {
+    const cwd = repo();
+    seedWaiting(cwd);
+
+    const result = await run(cwd, [
+      "workflows",
+      "waiting",
+      "--workflow=build",
+      `--fid=${FID}`,
+      "--summary-file=",
+      "--issue=",
+      "--worktree=",
+      "--month=",
+    ]);
+    expect(result.code, result.err).toBe(1);
+    expect(result.err).toBe("");
+    expect(result.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "build",
+      fid: FID,
+      issue: "12",
+      handover: `${REL}/build-handover.md`,
+    });
+    expect(String(result.json.question)).toContain(WAIT_QUESTION);
+  });
+
+  it("waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file", async () => {
+    const blockerQuestion = "Allow editing `.github/workflows/ci.yml`?";
+    const seedLoopWithBlocker = (cwd: string, loopQuestion: string) => {
+      write(
+        cwd,
+        WAIT_DECISION,
+        [
+          "Question: VERIFY_GAPS",
+          "From: verify",
+          "Pause step: 7",
+          "Group: 1",
+          "Verify attempt: 2",
+          "",
+          `**Q2 — Unnamed sensitive file:** ${blockerQuestion}`,
+          "A) Fix now — allow this edit",
+          "B) Stop — wait here",
+          "Recommended: none — owner decision required",
+          "Default if unanswered: the run waits for you",
+          "",
+        ].join("\n"),
+      );
+      write(
+        cwd,
+        `${REL}/status.jsonl`,
+        jsonl([
+          { type: "workflow-started", workflow: "build", at: waitAt(0), decisionLayout: "rows" },
+          {
+            type: "step-done",
+            workflow: "build",
+            at: waitAt(1),
+            step: "build-start-workflow",
+            status: "DONE",
+            artifacts: [],
+            parentSha: git(cwd, "rev-parse", "HEAD"),
+          },
+          {
+            type: "decision-counts",
+            workflow: "build",
+            at: waitAt(2),
+            file: WAIT_DECISION,
+            gate: "FAIL",
+            sourceChanged: false,
+            loop: {
+              title: "Verify",
+              question: loopQuestion,
+              options: ["Try again", "Decide"],
+              recommended: "Decide",
+              reason: "the limit is used up",
+              step: 3,
+              attempt: "2",
+              max: "2",
+            },
+          },
+          { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
+        ]),
+      );
+      write(
+        cwd,
+        `${REL}/build-handover.md`,
+        `# Handover\n\n**Q1 — Verify:** ${WAIT_QUESTION}\n\nStopped by the recommendation; run stays IN_PROGRESS.\n`,
+      );
+    };
+
+    const cwd = repo();
+    seedLoopWithBlocker(cwd, WAIT_QUESTION);
+    const summary = path.join(cwd, "summary.md");
+    const result = await inspectWaiting(cwd, "build", `--summary-file=${summary}`);
+    expect(result.code, result.err).toBe(1);
+    expect(result.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "build",
+      fid: FID,
+    });
+    expect(String(result.json.question)).toContain(WAIT_QUESTION);
+    expect(String(result.json.question)).toContain(blockerQuestion);
+    const summaryText = fs.readFileSync(summary, "utf8");
+    expect(summaryText).toContain("### Waiting on open question");
+    expect(summaryText).toContain(WAIT_QUESTION);
+    expect(summaryText).toContain(blockerQuestion);
+
+    const blankCwd = repo();
+    seedLoopWithBlocker(blankCwd, "   ");
+    const blankRes = await inspectWaiting(blankCwd, "build");
+    expect(blankRes.code, blankRes.err).toBe(1);
+    expect(String(blankRes.json.question).trim()).not.toBe("");
+    expect(String(blankRes.json.question)).toContain(blockerQuestion);
+  });
+
+  it("waiting scrubs secrets and credential shapes from question output and summary file", async () => {
+    const cwd = repo();
+    seedWaiting(cwd, "debug");
+    const envSecret = "super-secret-env-token-98765";
+    const urlSecret = "url-secret-pass-42";
+    const bearerSecret = "bearer-secret-token-12345";
+    write(
+      cwd,
+      `${REL}/debug-handover.md`,
+      [
+        "# Handover",
+        "",
+        `**Q1 — Debug blocker:** ${WAIT_QUESTION}`,
+        `Authorization: Bearer ${bearerSecret}`,
+        `Webhook: https://alice:${urlSecret}@example.com/hook`,
+        `Token: ${envSecret}`,
+        "",
+      ].join("\n"),
+    );
+
+    const summary = path.join(cwd, "summary.md");
+    process.env.TEST_BKIT_API_TOKEN = envSecret;
+    try {
+      const result = await inspectWaiting(cwd, "debug", `--summary-file=${summary}`);
+      expect(result.code, result.err).toBe(1);
+      const question = String(result.json.question);
+      const summaryText = fs.readFileSync(summary, "utf8");
+      for (const output of [question, summaryText]) {
+        expect(output).not.toContain(envSecret);
+        expect(output).not.toContain(urlSecret);
+        expect(output).not.toContain(bearerSecret);
+        expect(output).toContain("<TEST_BKIT_API_TOKEN>");
+        expect(output).toContain("<redacted>");
+      }
+    } finally {
+      delete process.env.TEST_BKIT_API_TOKEN;
+    }
+  });
 });
 
 describe("bkit workflows handover", () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index e66f17255..da14aac0f 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1840,13 +1840,34 @@ function waitingPause(
             row.key.startsWith(actionPrefix)),
       ) > lastStepDone;
     if (answered && (handover === null || !hasPauseMarker)) return null;
+    const loopQuestion = typeof loop?.question === "string" ? loop.question.trim() : "";
+    const openParts: string[] = [];
+    if (loop !== undefined) {
+      if (loopQuestion !== "" && (loopItem === undefined || !isContinuation(loopItem)))
+        openParts.push(loopQuestion);
+      for (const item of answeredItems) {
+        if (item.n === 1 || isContinuation(item)) continue;
+        const text = item.text.trim();
+        if (text !== "") openParts.push(text);
+      }
+    } else {
+      for (const item of answeredItems) {
+        if (isContinuation(item)) continue;
+        const text = item.text.trim();
+        if (text !== "") openParts.push(text);
+      }
+    }
     const question =
-      typeof loop?.question === "string"
-        ? loop.question
-        : items.map((item) => item.text).join("\n\n") ||
-          handoverText ||
-          decision.question ||
-          decision.file;
+      openParts.join("\n\n") ||
+      (loop !== undefined && loopQuestion !== "" ? loopQuestion : "") ||
+      items
+        .filter((item) => loop === undefined || item.n !== 1)
+        .map((item) => item.text.trim())
+        .filter((text) => text !== "")
+        .join("\n\n") ||
+      handoverText ||
+      decision.question ||
+      decision.file;
     return { workflow, answered, question, handover };
   }
   if (handoverText === null) return null;
@@ -1946,25 +1967,27 @@ function waitingPause(
 }
 
 function waitingVerb(ctx: RunContext): number {
+  const nonEmpty = (value: Parameters<typeof str>[0]): string | undefined => {
+    const text = str(value)?.trim();
+    return text ? text : undefined;
+  };
   const root = repoRoot(ctx.cwd);
   const checkout = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-  const hint = workflowName(str(ctx.flags.workflow) ?? str(ctx.flags.phase) ?? "build");
+  const hint = workflowName(nonEmpty(ctx.flags.workflow) ?? nonEmpty(ctx.flags.phase) ?? "build");
   const tracker = readIssueTracker(root);
   const bareIssueRe = /^#?([0-9]+)$|^([A-Z][A-Z0-9]*-[0-9]+)$/;
   const arg = str(ctx.flags.arg) ?? "";
   const issueArg = bareIssueRe.exec(arg.trim());
-  const rawFid = str(ctx.flags.fid)?.trim();
+  const rawFid = nonEmpty(ctx.flags.fid);
   const fidIsBareIssue = rawFid ? bareIssueRe.exec(rawFid) : null;
   let issue =
-    str(ctx.flags.issue)?.replace(/^#/, "") ??
+    (nonEmpty(ctx.flags.issue)?.replace(/^#/, "") || undefined) ??
     issueArg?.[1] ??
     issueArg?.[2] ??
     fidIsBareIssue?.[1] ??
     fidIsBareIssue?.[2];
-  const explicitWorktree =
-    str(ctx.flags.worktree) === undefined
-      ? []
-      : [path.resolve(ctx.cwd, String(ctx.flags.worktree))];
+  const rawWorktree = nonEmpty(ctx.flags.worktree);
+  const explicitWorktree = rawWorktree === undefined ? [] : [path.resolve(ctx.cwd, rawWorktree)];
   const worktreesDir = path.join(root, ".worktrees");
   const linkedWorktrees = fs.existsSync(worktreesDir)
     ? fs
@@ -2000,11 +2023,11 @@ function waitingVerb(ctx: RunContext): number {
   const shape = tracker === "none" && issue !== undefined ? "any" : tracker;
   const problem = fidProblem(fid, shape, issue);
   if (problem !== undefined) throw new CommandError(EXIT.USAGE, problem);
-  issue ??= issueIdOf(fid, shape) ?? undefined;
+  issue ??= issueIdOf(fid, shape === "none" ? "any" : shape) ?? undefined;
   const trees = [
     ...new Set([...explicitWorktree, resolveFeatureWorktree(root, fid), checkout, root]),
   ];
-  const explicitMonth = str(ctx.flags.month);
+  const explicitMonth = nonEmpty(ctx.flags.month);
   const bucketTree =
     explicitMonth !== undefined
       ? root
@@ -2041,9 +2064,10 @@ function waitingVerb(ctx: RunContext): number {
     .filter((pause): pause is WaitingPause => pause !== null);
   const current = pauses.length === 1 ? pauses[0]! : null;
   const waiting = pauses.length > 1 || (current !== null && !current.answered);
-  const question =
+  const rawQuestion =
     current?.question ??
     (pauses.length > 1 ? pauses.map((pause) => pause.question).join("\n\n") : null);
+  const question = rawQuestion === null ? null : scrubSecrets(redact(rawQuestion), tree);
   ctx.emit({
     waiting,
     answered: current?.answered ?? false,
@@ -2054,7 +2078,7 @@ function waitingVerb(ctx: RunContext): number {
     handover: current?.handover ?? null,
   });
   if (waiting && ctx.flags.checkAnswered !== true) {
-    const summary = str(ctx.flags.summaryFile);
+    const summary = nonEmpty(ctx.flags.summaryFile);
     if (summary !== undefined)
       fs.appendFileSync(
         path.resolve(ctx.cwd, summary),
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 90c225ea5..c385bbee9 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -437,3 +437,4 @@
 {"schema":3,"ts":1798364366264,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798364366264}
 {"schema":3,"ts":1798366694203,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":34,"lastConfirmed":1798366694203}
 {"schema":3,"ts":1798372140240,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":35,"lastConfirmed":1798372140240}
+{"schema":3,"ts":1798377919205,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":36,"lastConfirmed":1798377919205}
diff --git a/.bkit/templates/.github/workflows/bkit-cloud.yml b/.bkit/templates/.github/workflows/bkit-cloud.yml
index ef0cbce71..4ae9484d8 100644
--- a/.bkit/templates/.github/workflows/bkit-cloud.yml
+++ b/.bkit/templates/.github/workflows/bkit-cloud.yml
@@ -559,10 +559,17 @@ jobs:
                   bkit_gate_row waiting "bkit:question open on the issue"
                   return 1
                 fi
-                WAIT_RESUMED=true
-                if [ "$wait_wf" = "build" ]; then
-                  PHASE=build
-                  ARG="$gate_issue"
+                if [ "${BRANCH:-}" != "dev" ]; then
+                  case "$wait_wf" in
+                    build)
+                      PHASE=build
+                      ARG="$gate_issue"
+                      WAIT_RESUMED=true
+                      ;;
+                    debug | ship)
+                      PHASE="$wait_wf"
+                      ;;
+                  esac
                 fi
                 echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
                 bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
@@ -819,7 +826,8 @@ jobs:
         run: |
           BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
           if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
-          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG"
+          if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then set -- "$@" --summary-file="$GITHUB_STEP_SUMMARY"; fi
           if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
           if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
           "$BKIT_BIN" "$@"
@@ -901,7 +909,8 @@ jobs:
         run: |
           BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
           if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
-          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG"
+          if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then set -- "$@" --summary-file="$GITHUB_STEP_SUMMARY"; fi
           if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
           if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
           "$BKIT_BIN" "$@"
@@ -1002,7 +1011,8 @@ jobs:
         run: |
           BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
           if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
-          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG"
+          if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then set -- "$@" --summary-file="$GITHUB_STEP_SUMMARY"; fi
           if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
           if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
           "$BKIT_BIN" "$@"
diff --git a/.github/workflows/bkit-cloud.yml b/.github/workflows/bkit-cloud.yml
index cf3da64fe..93d035a42 100644
--- a/.github/workflows/bkit-cloud.yml
+++ b/.github/workflows/bkit-cloud.yml
@@ -559,10 +559,17 @@ jobs:
                   bkit_gate_row waiting "bkit:question open on the issue"
                   return 1
                 fi
-                WAIT_RESUMED=true
-                if [ "$wait_wf" = "build" ]; then
-                  PHASE=build
-                  ARG="$gate_issue"
+                if [ "${BRANCH:-}" != "dev" ]; then
+                  case "$wait_wf" in
+                    build)
+                      PHASE=build
+                      ARG="$gate_issue"
+                      WAIT_RESUMED=true
+                      ;;
+                    debug | ship)
+                      PHASE="$wait_wf"
+                      ;;
+                  esac
                 fi
                 echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
                 bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
@@ -819,7 +826,8 @@ jobs:
         run: |
           BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
           if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
-          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG"
+          if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then set -- "$@" --summary-file="$GITHUB_STEP_SUMMARY"; fi
           if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
           if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
           "$BKIT_BIN" "$@"
@@ -901,7 +909,8 @@ jobs:
         run: |
           BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
           if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
-          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG"
+          if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then set -- "$@" --summary-file="$GITHUB_STEP_SUMMARY"; fi
           if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
           if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
           "$BKIT_BIN" "$@"
@@ -1002,7 +1011,8 @@ jobs:
         run: |
           BKIT_BIN="${GITHUB_WORKSPACE:-$PWD}/node_modules/.bin/bkit"
           if [ ! -x "$BKIT_BIN" ]; then BKIT_BIN="bkit"; fi
-          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG" --summary-file="$GITHUB_STEP_SUMMARY"
+          set -- workflows waiting --phase="$BKIT_PHASE" --arg="$BKIT_ARG"
+          if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then set -- "$@" --summary-file="$GITHUB_STEP_SUMMARY"; fi
           if [ -n "$BKIT_ISSUE" ]; then set -- "$@" --issue="$BKIT_ISSUE"; fi
           if [ -n "$BKIT_FID" ]; then set -- "$@" --fid="$BKIT_FID"; fi
           "$BKIT_BIN" "$@"
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 0252e4dc5..478b3c104 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1427,12 +1427,38 @@ function waitingPause(tree, file, fid, workflow, events) {
                 row.key.startsWith(actionPrefix))) > lastStepDone;
         if (answered && (handover === null || !hasPauseMarker))
             return null;
-        const question = typeof loop?.question === "string"
-            ? loop.question
-            : items.map((item) => item.text).join("\n\n") ||
-                handoverText ||
-                decision.question ||
-                decision.file;
+        const loopQuestion = typeof loop?.question === "string" ? loop.question.trim() : "";
+        const openParts = [];
+        if (loop !== undefined) {
+            if (loopQuestion !== "" && (loopItem === undefined || !isContinuation(loopItem)))
+                openParts.push(loopQuestion);
+            for (const item of answeredItems) {
+                if (item.n === 1 || isContinuation(item))
+                    continue;
+                const text = item.text.trim();
+                if (text !== "")
+                    openParts.push(text);
+            }
+        }
+        else {
+            for (const item of answeredItems) {
+                if (isContinuation(item))
+                    continue;
+                const text = item.text.trim();
+                if (text !== "")
+                    openParts.push(text);
+            }
+        }
+        const question = openParts.join("\n\n") ||
+            (loop !== undefined && loopQuestion !== "" ? loopQuestion : "") ||
+            items
+                .filter((item) => loop === undefined || item.n !== 1)
+                .map((item) => item.text.trim())
+                .filter((text) => text !== "")
+                .join("\n\n") ||
+            handoverText ||
+            decision.question ||
+            decision.file;
         return { workflow, answered, question, handover };
     }
     if (handoverText === null)
@@ -1515,23 +1541,26 @@ function waitingPause(tree, file, fid, workflow, events) {
     };
 }
 function waitingVerb(ctx) {
+    const nonEmpty = (value) => {
+        const text = str(value)?.trim();
+        return text ? text : undefined;
+    };
     const root = repoRoot(ctx.cwd);
     const checkout = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
-    const hint = workflowName(str(ctx.flags.workflow) ?? str(ctx.flags.phase) ?? "build");
+    const hint = workflowName(nonEmpty(ctx.flags.workflow) ?? nonEmpty(ctx.flags.phase) ?? "build");
     const tracker = readIssueTracker(root);
     const bareIssueRe = /^#?([0-9]+)$|^([A-Z][A-Z0-9]*-[0-9]+)$/;
     const arg = str(ctx.flags.arg) ?? "";
     const issueArg = bareIssueRe.exec(arg.trim());
-    const rawFid = str(ctx.flags.fid)?.trim();
+    const rawFid = nonEmpty(ctx.flags.fid);
     const fidIsBareIssue = rawFid ? bareIssueRe.exec(rawFid) : null;
-    let issue = str(ctx.flags.issue)?.replace(/^#/, "") ??
+    let issue = (nonEmpty(ctx.flags.issue)?.replace(/^#/, "") || undefined) ??
         issueArg?.[1] ??
         issueArg?.[2] ??
         fidIsBareIssue?.[1] ??
         fidIsBareIssue?.[2];
-    const explicitWorktree = str(ctx.flags.worktree) === undefined
-        ? []
-        : [path.resolve(ctx.cwd, String(ctx.flags.worktree))];
+    const rawWorktree = nonEmpty(ctx.flags.worktree);
+    const explicitWorktree = rawWorktree === undefined ? [] : [path.resolve(ctx.cwd, rawWorktree)];
     const worktreesDir = path.join(root, ".worktrees");
     const linkedWorktrees = fs.existsSync(worktreesDir)
         ? fs
@@ -1571,11 +1600,11 @@ function waitingVerb(ctx) {
     const problem = fidProblem(fid, shape, issue);
     if (problem !== undefined)
         throw new CommandError(EXIT.USAGE, problem);
-    issue ??= issueIdOf(fid, shape) ?? undefined;
+    issue ??= issueIdOf(fid, shape === "none" ? "any" : shape) ?? undefined;
     const trees = [
         ...new Set([...explicitWorktree, resolveFeatureWorktree(root, fid), checkout, root]),
     ];
-    const explicitMonth = str(ctx.flags.month);
+    const explicitMonth = nonEmpty(ctx.flags.month);
     const bucketTree = explicitMonth !== undefined
         ? root
         : (trees.find((candidate) => monthBuckets(candidate, fid).some((m) => fs.existsSync(path.join(candidate, statusRelPath(m, fid))))) ??
@@ -1607,8 +1636,9 @@ function waitingVerb(ctx) {
         .filter((pause) => pause !== null);
     const current = pauses.length === 1 ? pauses[0] : null;
     const waiting = pauses.length > 1 || (current !== null && !current.answered);
-    const question = current?.question ??
+    const rawQuestion = current?.question ??
         (pauses.length > 1 ? pauses.map((pause) => pause.question).join("\n\n") : null);
+    const question = rawQuestion === null ? null : scrubSecrets(redact(rawQuestion), tree);
     ctx.emit({
         waiting,
         answered: current?.answered ?? false,
@@ -1619,7 +1649,7 @@ function waitingVerb(ctx) {
         handover: current?.handover ?? null,
     });
     if (waiting && ctx.flags.checkAnswered !== true) {
-        const summary = str(ctx.flags.summaryFile);
+        const summary = nonEmpty(ctx.flags.summaryFile);
         if (summary !== undefined)
             fs.appendFileSync(path.resolve(ctx.cwd, summary), `\n### Waiting on open question\n\n${question}\n`);
         return EXIT.NO;
