diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index ec0c0034e..c9552b332 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -1153,6 +1153,71 @@ describe("waiting question handovers", () => {
     expect(landedStatus).toContain('"workflow-started"');
     expect(landedStatus).not.toContain('"workflow-failed"');
   });
+
+  it("handover --post --push --question reports push failure when pushing the handover receipt commit is rejected", async () => {
+    const linearFid = "eng-4-export-csv";
+    const linearRel = `docs/plans/${M}/logs/${linearFid}`;
+    const cwd = repo();
+    const remote = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-qreceipt-remote-")),
+    );
+    dirs.push(remote);
+    git(remote, "init", "-q", "--bare");
+    git(cwd, "remote", "set-url", "origin", remote);
+    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
+    write(cwd, ".gitignore", "tmp/\n");
+    git(cwd, "add", "package.json", ".gitignore");
+    git(cwd, "commit", "-qm", "linear tracker");
+    git(cwd, "checkout", "-q", "-b", `feat/${linearFid}`);
+    git(cwd, "push", "-q", "origin", `feat/${linearFid}`);
+
+    fs.writeFileSync(
+      path.join(remote, "hooks", "pre-receive"),
+      [
+        "#!/bin/sh",
+        'if [ -f "first-push-seen" ]; then',
+        '  echo "receipt push rejected" >&2',
+        "  exit 1",
+        "fi",
+        'touch "first-push-seen"',
+        "exit 0",
+        "",
+      ].join("\n"),
+      { mode: 0o755 },
+    );
+
+    const started = await run(cwd, [
+      "workflows",
+      "start",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+    ]);
+    expect(started.code, started.err).toBe(0);
+    write(
+      cwd,
+      `${linearRel}/debug-handover.md`,
+      `# Handover\n\n**Q1 — Locate CI run:** Which CI run should debug inspect?\n\nStopped headless; run stays IN_PROGRESS. /bkit-debug ${linearFid} resumes at Step 2.\n`,
+    );
+    waitingTracker(["customer", "bkit:debug"]);
+
+    const handover = await run(cwd, [
+      "workflows",
+      "handover",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+      "--issue=ENG-4",
+      "--post",
+      "--push",
+      "--open-pr=none",
+      "--question",
+    ]);
+    expect(handover.code, handover.err).toBe(10);
+    expect(handover.json).toMatchObject({ pushed: false, ref: null, route: "stop" });
+    expect(handover.json.message).toEqual(expect.stringContaining("Record not pushed:"));
+    expect(git(cwd, "rev-parse", "HEAD")).not.toBe(git(remote, "rev-parse", `feat/${linearFid}`));
+  });
 });
 
 const WAIT_QUESTION = "Try another verification round?";
@@ -2729,6 +2794,234 @@ describe("unattended workflow waiting", () => {
     expect(liveRes.code, liveRes.err).toBe(0);
     expect(liveRes.json).toMatchObject({ waiting: false, answered: false });
   });
+
+  it("waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak", async () => {
+    const setupSoakSensitive = (runName: string, extraRows: object[]) => {
+      const cwd = repo();
+      const common = git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir");
+      const marker = path.join(common, "bkit-outbox", "manage", runName, "active");
+      fs.mkdirSync(path.dirname(marker), { recursive: true });
+      fs.writeFileSync(marker, `${FID}\n`);
+
+      const handoverRel = `${REL}/debug-handover.md`;
+      write(
+        cwd,
+        handoverRel,
+        "# Handover\n\n**Q1 — Sensitive file:** Allow editing `.github/workflows/ci.yml` during soak?\n\nStopped headless; run stays IN_PROGRESS.\n",
+      );
+      write(
+        cwd,
+        `${REL}/status.jsonl`,
+        jsonl([
+          { type: "workflow-started", workflow: "debug", at: waitAt(0) },
+          {
+            type: "step-done",
+            workflow: "debug",
+            at: waitAt(1),
+            step: "debug-start-workflow",
+            status: "DONE",
+            artifacts: [],
+            parentSha: git(cwd, "rev-parse", "HEAD"),
+          },
+          {
+            type: "decision-answer",
+            workflow: "debug",
+            at: waitAt(2),
+            point: "debug.fix",
+            chose: "Switch to soak",
+            by: "worker",
+            assumed: false,
+          },
+          { type: "workflow-meta", workflow: "debug", at: waitAt(3), debugMode: "SOAK" },
+          ...extraRows,
+          {
+            type: "question-handover",
+            workflow: "debug",
+            at: waitAt(5),
+            handover: handoverRel,
+          },
+          {
+            type: "owner-answer",
+            workflow: "debug",
+            at: waitAt(6),
+            by: "manager",
+            assumed: true,
+            step: 3,
+            answer: "Approve",
+          },
+        ]),
+      );
+      return cwd;
+    };
+
+    const headlessCwd = setupSoakSensitive("waiting-soak-headless", []);
+    const headlessMgr = await inspectWaiting(headlessCwd, "debug", "--check-answered");
+    expect(headlessMgr.code, headlessMgr.err).toBe(0);
+    expect(headlessMgr.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: FID,
+    });
+
+    const decisionPauseCwd = setupSoakSensitive("waiting-soak-decision", [
+      {
+        type: "owner-pause",
+        workflow: "debug",
+        at: waitAt(4),
+        reason: "decision",
+      },
+    ]);
+    const decisionPauseMgr = await inspectWaiting(decisionPauseCwd, "debug", "--check-answered");
+    expect(decisionPauseMgr.code, decisionPauseMgr.err).toBe(0);
+    expect(decisionPauseMgr.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: FID,
+    });
+
+    fs.appendFileSync(
+      statusOf(decisionPauseCwd),
+      jsonl([
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          at: waitAt(7),
+          by: "owner",
+          assumed: false,
+          answer: "Approve",
+        },
+      ]),
+    );
+    const ownerRes = await inspectWaiting(decisionPauseCwd, "debug", "--check-answered");
+    expect(ownerRes.code, ownerRes.err).toBe(0);
+    expect(ownerRes.json).toMatchObject({
+      waiting: false,
+      answered: true,
+      workflow: "debug",
+      fid: FID,
+    });
+  });
+
+  it("waiting detects and resumes question-handover pauses when the handover markdown file is absent", async () => {
+    const debugCwd = repo();
+    write(
+      debugCwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "debug", at: waitAt(0) },
+        {
+          type: "step-done",
+          workflow: "debug",
+          at: waitAt(1),
+          step: "debug-start-workflow",
+          status: "DONE",
+          artifacts: [],
+          parentSha: git(debugCwd, "rev-parse", "HEAD"),
+        },
+        { type: "question-handover", workflow: "debug", at: waitAt(2) },
+      ]),
+    );
+
+    const openDebug = await inspectWaiting(debugCwd, "debug");
+    expect(openDebug.code, openDebug.err).toBe(1);
+    expect(openDebug.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: FID,
+      handover: null,
+    });
+    expect(openDebug.json.question).toEqual(expect.stringMatching(/\S/));
+
+    fs.appendFileSync(
+      statusOf(debugCwd),
+      jsonl([
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          at: waitAt(3),
+          by: "owner",
+          assumed: false,
+          answer: "Continue",
+        },
+      ]),
+    );
+    const answeredDebug = await inspectWaiting(debugCwd, "debug", "--check-answered");
+    expect(answeredDebug.code, answeredDebug.err).toBe(0);
+    expect(answeredDebug.json).toMatchObject({
+      waiting: false,
+      answered: true,
+      workflow: "debug",
+      fid: FID,
+      handover: null,
+    });
+
+    const buildCwd = repo();
+    write(
+      buildCwd,
+      WAIT_DECISION,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Pause step: 7",
+        "",
+        "**Q1 — Verify:** Fix the gap?",
+        "A) Fix now — apply the fix",
+        "B) Stop — wait here",
+        "Recommended: A) Fix now — step 3: bounded fix",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    write(
+      buildCwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "build", at: waitAt(0), decisionLayout: "rows" },
+        {
+          type: "step-done",
+          workflow: "build",
+          at: waitAt(1),
+          step: "build-start-workflow",
+          status: "DONE",
+          artifacts: [],
+          parentSha: git(buildCwd, "rev-parse", "HEAD"),
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: waitAt(2),
+          file: WAIT_DECISION,
+          gate: "FAIL",
+          sourceChanged: false,
+        },
+        { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
+        { type: "question-handover", workflow: "build", at: waitAt(4) },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: waitAt(5),
+          file: WAIT_DECISION,
+          q: 1,
+          answer: "Fix now",
+          by: "owner",
+          assumed: false,
+        },
+      ]),
+    );
+
+    const answeredBuild = await inspectWaiting(buildCwd, "build", "--check-answered");
+    expect(answeredBuild.code, answeredBuild.err).toBe(0);
+    expect(answeredBuild.json).toMatchObject({
+      waiting: false,
+      answered: true,
+      workflow: "build",
+      fid: FID,
+      handover: null,
+    });
+  });
 });
 
 describe("bkit workflows handover", () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 857687967..fa37e9581 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1622,7 +1622,14 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     if (receipt.sha !== undefined && receipt.carried !== undefined) {
       handBack(tree, receipt.sha, receipt.carried, ctx.log, recordedPaths);
     }
-    if (receipt.pushed && receipt.ref !== null) {
+    if (receipt.code !== EXIT.OK) {
+      ctx.log(
+        `handover receipt land failed: code=${receipt.code} skipped=${receipt.skipped ?? "none"}`,
+      );
+      code = receipt.code;
+      pushed = false;
+      skipped = receipt.skipped;
+    } else if (receipt.pushed && receipt.ref !== null) {
       pushed = true;
       ref = receipt.ref;
       if (receipt.linkRef !== undefined) linkRef = receipt.linkRef;
@@ -1635,7 +1642,12 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
     if (dirty !== "") {
       const staged = runGit(tree, ["add", "--", statusRel]);
-      if (staged.ok) {
+      if (!staged.ok) {
+        ctx.log(`handover receipt: git add failed: ${staged.stderr}`);
+        pushed = false;
+        skipped = null;
+        if (code === EXIT.OK) code = EXIT_PUSH_FAILED;
+      } else {
         const committed = runGit(tree, [
           "commit",
           "-m",
@@ -1643,13 +1655,28 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
           "--",
           statusRel,
         ]);
-        if (committed.ok && pushed) {
+        if (!committed.ok) {
+          ctx.log(`handover receipt: ${committed.stderr || committed.stdout}`);
+          pushed = false;
+          skipped = null;
+          if (code === EXIT.OK) code = EXIT_PUSH_FAILED;
+        } else if (pushed) {
           const receiptPush = await pushBranch(
             tree,
             { mode: "abort", openPr: str(ctx.flags.openPr) },
             ctx.log,
           );
-          if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) ref = receiptPush.out.ref;
+          if (receiptPush.code === EXIT.USE_MCP) return receiptPush.code;
+          if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) {
+            ref = receiptPush.out.ref;
+          } else {
+            ctx.log(
+              `handover receipt push failed: code=${receiptPush.code} skipped=${receiptPush.out.skipped ?? "none"}`,
+            );
+            pushed = false;
+            skipped = receiptPush.out.skipped;
+            code = receiptPush.out.skipped === "open-pr" ? EXIT_OPEN_PR_KEPT : EXIT_PUSH_FAILED;
+          }
         }
       }
     }
@@ -1854,7 +1881,7 @@ function waitingPause(
             typeof row.key === "string" &&
             row.key.startsWith(actionPrefix)),
       ) > markerFloor;
-    if (answered && (handover === null || !hasPauseMarker)) return null;
+    if (answered && !hasPauseMarker) return null;
     const loopQuestion = typeof loop?.question === "string" ? loop.question.trim() : "";
     const openParts: string[] = [];
     if (loop !== undefined) {
@@ -1885,7 +1912,6 @@ function waitingPause(
       decision.file;
     return { workflow, answered, question, handover };
   }
-  if (handoverText === null) return null;
   const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
   const lastStepDone = findLastIndex(
     activeAll,
@@ -1902,25 +1928,34 @@ function waitingPause(
     /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""));
   const workerStopIndex = findLastIndex(activeAll, isWorkerStopDecision);
   const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
-  const headlessPauseIndex = findLastIndex(
+  const questionHandoverIndex = findLastIndex(
     activeAll,
     (row) =>
       (row.workflow === workflow && row.type === "question-handover") ||
       (row.type === "engine-action" &&
         typeof row.key === "string" &&
-        row.key.startsWith(actionPrefix)) ||
-      isWorkerStopDecision(row),
+        row.key.startsWith(actionPrefix)),
   );
+  if (handoverText === null && questionHandoverIndex <= lastStepDone) return null;
+  const headlessPauseIndex = Math.max(questionHandoverIndex, workerStopIndex);
   const latestPause = Math.max(ownerPauseIndex, headlessPauseIndex);
   const pauseIndex = latestPause > lastStepDone ? latestPause : -1;
   if (pauseIndex < 0) return null;
   const pause = activeAll[pauseIndex]!;
+  const lastOwnerAnswerBeforePause = findLastIndex(
+    activeAll.slice(0, pauseIndex),
+    (row) => row.workflow === workflow && row.type === "owner-answer",
+  );
   const effectiveOwnerPause =
-    ownerPauseIndex > lastStepDone && ownerPauseIndex > workerStopIndex
+    ownerPauseIndex > lastStepDone &&
+    ownerPauseIndex > workerStopIndex &&
+    ownerPauseIndex > lastOwnerAnswerBeforePause
       ? activeAll[ownerPauseIndex]!
       : undefined;
   const headlessDecision =
-    workerStopIndex > lastStepDone && workerStopIndex > ownerPauseIndex
+    workerStopIndex > lastStepDone &&
+    workerStopIndex > ownerPauseIndex &&
+    workerStopIndex > lastOwnerAnswerBeforePause
       ? activeAll[workerStopIndex]!
       : undefined;
   const point =
@@ -1983,13 +2018,17 @@ function waitingPause(
       );
   const reply =
     typeof answer?.answer === "string" ? answer.answer.replace(/^[A-Z]\)[ \t]*/i, "") : "";
+  const fallbackQuestion =
+    (typeof effectiveOwnerPause?.question === "string" && effectiveOwnerPause.question.trim() !== ""
+      ? effectiveOwnerPause.question.trim()
+      : null) ?? `Open question recorded for ${workflow} (${fid}); ${handoverRel} is absent.`;
   return {
     workflow,
     answered:
       answerIndex >= 0 &&
       !/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(reply) &&
       (reply.trim() !== "" || grant),
-    question: handoverText,
+    question: handoverText ?? fallbackQuestion,
     handover,
   };
 }
diff --git a/.bkit/templates/.github/workflows/bkit-cloud.yml b/.bkit/templates/.github/workflows/bkit-cloud.yml
index 4ae9484d8..140392ef6 100644
--- a/.bkit/templates/.github/workflows/bkit-cloud.yml
+++ b/.bkit/templates/.github/workflows/bkit-cloud.yml
@@ -538,7 +538,7 @@ jobs:
                 return 1
               fi
               if printf '%s' "$reply" | jq -e '.labels | index("bkit:question") != null' > /dev/null 2>&1; then
-                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf="" wait_handover=""
+                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf=""
                 wait_reply=$(bkit_cli workflows waiting --phase="$PHASE" --issue="$gate_issue" --fid="$FID" --check-answered --json 2>/dev/null) || wait_rc=$?
                 if [ "$wait_rc" -ne 0 ]; then
                   echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-exit-$wait_rc) — bkit workflows waiting failed; no agent starts."
@@ -553,8 +553,7 @@ jobs:
                 wait_waiting=$(printf '%s' "$wait_reply" | jq -r '.waiting')
                 wait_answered=$(printf '%s' "$wait_reply" | jq -r '.answered')
                 wait_wf=$(printf '%s' "$wait_reply" | jq -r '.workflow // empty')
-                wait_handover=$(printf '%s' "$wait_reply" | jq -r '.handover // empty')
-                if [ "$wait_waiting" = "true" ] || [ "$wait_answered" != "true" ] || [ -z "$wait_handover" ]; then
+                if [ "$wait_waiting" = "true" ] || [ "$wait_answered" != "true" ]; then
                   echo "::notice::[bkit-cloud] gate: waiting — issue $gate_issue carries bkit:question with no matching answer; no agent starts."
                   bkit_gate_row waiting "bkit:question open on the issue"
                   return 1
diff --git a/.github/workflows/bkit-cloud.yml b/.github/workflows/bkit-cloud.yml
index 93d035a42..ad1cf4f20 100644
--- a/.github/workflows/bkit-cloud.yml
+++ b/.github/workflows/bkit-cloud.yml
@@ -538,7 +538,7 @@ jobs:
                 return 1
               fi
               if printf '%s' "$reply" | jq -e '.labels | index("bkit:question") != null' > /dev/null 2>&1; then
-                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf="" wait_handover=""
+                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf=""
                 wait_reply=$(bkit_cli workflows waiting --phase="$PHASE" --issue="$gate_issue" --fid="$FID" --check-answered --json 2>/dev/null) || wait_rc=$?
                 if [ "$wait_rc" -ne 0 ]; then
                   echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-exit-$wait_rc) — bkit workflows waiting failed; no agent starts."
@@ -553,8 +553,7 @@ jobs:
                 wait_waiting=$(printf '%s' "$wait_reply" | jq -r '.waiting')
                 wait_answered=$(printf '%s' "$wait_reply" | jq -r '.answered')
                 wait_wf=$(printf '%s' "$wait_reply" | jq -r '.workflow // empty')
-                wait_handover=$(printf '%s' "$wait_reply" | jq -r '.handover // empty')
-                if [ "$wait_waiting" = "true" ] || [ "$wait_answered" != "true" ] || [ -z "$wait_handover" ]; then
+                if [ "$wait_waiting" = "true" ] || [ "$wait_answered" != "true" ]; then
                   echo "::notice::[bkit-cloud] gate: waiting — issue $gate_issue carries bkit:question with no matching answer; no agent starts."
                   bkit_gate_row waiting "bkit:question open on the issue"
                   return 1
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 2655015ee..e8b00f447 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1250,7 +1250,13 @@ async function handoverVerb(ctx) {
         if (receipt.sha !== undefined && receipt.carried !== undefined) {
             handBack(tree, receipt.sha, receipt.carried, ctx.log, recordedPaths);
         }
-        if (receipt.pushed && receipt.ref !== null) {
+        if (receipt.code !== EXIT.OK) {
+            ctx.log(`handover receipt land failed: code=${receipt.code} skipped=${receipt.skipped ?? "none"}`);
+            code = receipt.code;
+            pushed = false;
+            skipped = receipt.skipped;
+        }
+        else if (receipt.pushed && receipt.ref !== null) {
             pushed = true;
             ref = receipt.ref;
             if (receipt.linkRef !== undefined)
@@ -1265,7 +1271,14 @@ async function handoverVerb(ctx) {
         const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
         if (dirty !== "") {
             const staged = runGit(tree, ["add", "--", statusRel]);
-            if (staged.ok) {
+            if (!staged.ok) {
+                ctx.log(`handover receipt: git add failed: ${staged.stderr}`);
+                pushed = false;
+                skipped = null;
+                if (code === EXIT.OK)
+                    code = EXIT_PUSH_FAILED;
+            }
+            else {
                 const committed = runGit(tree, [
                     "commit",
                     "-m",
@@ -1273,10 +1286,26 @@ async function handoverVerb(ctx) {
                     "--",
                     statusRel,
                 ]);
-                if (committed.ok && pushed) {
+                if (!committed.ok) {
+                    ctx.log(`handover receipt: ${committed.stderr || committed.stdout}`);
+                    pushed = false;
+                    skipped = null;
+                    if (code === EXIT.OK)
+                        code = EXIT_PUSH_FAILED;
+                }
+                else if (pushed) {
                     const receiptPush = await pushBranch(tree, { mode: "abort", openPr: str(ctx.flags.openPr) }, ctx.log);
-                    if (receiptPush.code === EXIT.OK && receiptPush.out.pushed)
+                    if (receiptPush.code === EXIT.USE_MCP)
+                        return receiptPush.code;
+                    if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) {
                         ref = receiptPush.out.ref;
+                    }
+                    else {
+                        ctx.log(`handover receipt push failed: code=${receiptPush.code} skipped=${receiptPush.out.skipped ?? "none"}`);
+                        pushed = false;
+                        skipped = receiptPush.out.skipped;
+                        code = receiptPush.out.skipped === "open-pr" ? EXIT_OPEN_PR_KEPT : EXIT_PUSH_FAILED;
+                    }
                 }
             }
         }
@@ -1433,7 +1462,7 @@ function waitingPause(tree, file, fid, workflow, events, opts) {
             (row.type === "engine-action" &&
                 typeof row.key === "string" &&
                 row.key.startsWith(actionPrefix))) > markerFloor;
-        if (answered && (handover === null || !hasPauseMarker))
+        if (answered && !hasPauseMarker)
             return null;
         const loopQuestion = typeof loop?.question === "string" ? loop.question.trim() : "";
         const openParts = [];
@@ -1469,8 +1498,6 @@ function waitingPause(tree, file, fid, workflow, events, opts) {
             decision.file;
         return { workflow, answered, question, handover };
     }
-    if (handoverText === null)
-        return null;
     const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
     const lastStepDone = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "step-done");
     const ownerPauseIndex = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "owner-pause");
@@ -1480,20 +1507,27 @@ function waitingPause(tree, file, fid, workflow, events, opts) {
         /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""));
     const workerStopIndex = findLastIndex(activeAll, isWorkerStopDecision);
     const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
-    const headlessPauseIndex = findLastIndex(activeAll, (row) => (row.workflow === workflow && row.type === "question-handover") ||
+    const questionHandoverIndex = findLastIndex(activeAll, (row) => (row.workflow === workflow && row.type === "question-handover") ||
         (row.type === "engine-action" &&
             typeof row.key === "string" &&
-            row.key.startsWith(actionPrefix)) ||
-        isWorkerStopDecision(row));
+            row.key.startsWith(actionPrefix)));
+    if (handoverText === null && questionHandoverIndex <= lastStepDone)
+        return null;
+    const headlessPauseIndex = Math.max(questionHandoverIndex, workerStopIndex);
     const latestPause = Math.max(ownerPauseIndex, headlessPauseIndex);
     const pauseIndex = latestPause > lastStepDone ? latestPause : -1;
     if (pauseIndex < 0)
         return null;
     const pause = activeAll[pauseIndex];
-    const effectiveOwnerPause = ownerPauseIndex > lastStepDone && ownerPauseIndex > workerStopIndex
+    const lastOwnerAnswerBeforePause = findLastIndex(activeAll.slice(0, pauseIndex), (row) => row.workflow === workflow && row.type === "owner-answer");
+    const effectiveOwnerPause = ownerPauseIndex > lastStepDone &&
+        ownerPauseIndex > workerStopIndex &&
+        ownerPauseIndex > lastOwnerAnswerBeforePause
         ? activeAll[ownerPauseIndex]
         : undefined;
-    const headlessDecision = workerStopIndex > lastStepDone && workerStopIndex > ownerPauseIndex
+    const headlessDecision = workerStopIndex > lastStepDone &&
+        workerStopIndex > ownerPauseIndex &&
+        workerStopIndex > lastOwnerAnswerBeforePause
         ? activeAll[workerStopIndex]
         : undefined;
     const point = effectiveOwnerPause !== undefined
@@ -1553,12 +1587,15 @@ function waitingPause(tree, file, fid, workflow, events, opts) {
             .slice(answerIndex + 1)
             .some((row) => row.type === "allowance-granted" && row.point === point && Number(row.value) > 0);
     const reply = typeof answer?.answer === "string" ? answer.answer.replace(/^[A-Z]\)[ \t]*/i, "") : "";
+    const fallbackQuestion = (typeof effectiveOwnerPause?.question === "string" && effectiveOwnerPause.question.trim() !== ""
+        ? effectiveOwnerPause.question.trim()
+        : null) ?? `Open question recorded for ${workflow} (${fid}); ${handoverRel} is absent.`;
     return {
         workflow,
         answered: answerIndex >= 0 &&
             !/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(reply) &&
             (reply.trim() !== "" || grant),
-        question: handoverText,
+        question: handoverText ?? fallbackQuestion,
         handover,
     };
 }
