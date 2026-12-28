diff --git a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
index 9c2db07f9..4a358862d 100644
--- a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
@@ -2126,4 +2126,70 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
       expect(res.outputs.phase, `active ${conclusion}`).toBeUndefined();
     }
   });
+
+  it("bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer", () => {
+    const baseMs = Date.parse("2026-07-01T00:00:00Z");
+    const { headSha } = setupWaitingBuild({
+      baseMs,
+      released: false,
+      extraRows: [{ type: "workflow-done", workflow: "build", at: isoAt(baseMs, 5) }],
+    });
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
+    }
+  });
+
+  it("active build with a recent decision answer but no handover still blocks dispatch within 30 minutes", () => {
+    const recentBase = Date.now() - 30_000;
+    const { headSha } = setupWaitingBuild({
+      baseMs: recentBase,
+      released: false,
+      extraFiles: { [DECISION_REL]: decisionText() },
+      extraRows: [
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: isoAt(recentBase, 3),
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
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: isoAt(recentBase, 4),
+          file: DECISION_REL,
+          q: 1,
+          answer: "Try again",
+          by: "owner",
+          assumed: false,
+        },
+      ],
+    });
+
+    for (const conclusion of ["success", "failure"] as const) {
+      const result = runWaitingCtx(conclusion, headSha);
+      expect(result.status, `${conclusion}: ${result.stderr}`).toBe(0);
+      expect(result.outputs.skip, conclusion).toBe("true");
+      expect(result.outputs.phase, conclusion).toBeUndefined();
+    }
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index 6e2784b0e..8919e80ff 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -908,6 +908,145 @@ describe("waiting question handovers", () => {
     expect(tracker.labels).toEqual(["customer", "bkit:build", "bkit:failed"]);
     expect(tracker.updates).toContainEqual({ stateId: "review" });
   });
+
+  it("handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean", async () => {
+    const linearFid = "eng-4-export-csv";
+    const linearRel = `docs/plans/${M}/logs/${linearFid}`;
+    const cwd = repo();
+    const remote = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-qpush-remote-")),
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
+    const tracker = waitingTracker(["customer", "bkit:debug"]);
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
+    expect(handover.code, handover.err).toBe(0);
+    expect(handover.json).toMatchObject({ pushed: true, route: "stop" });
+    expect(tracker.labels).toEqual(["customer", "bkit:debug", "bkit:question"]);
+    expect(git(cwd, "status", "--porcelain")).toBe("");
+
+    const cloneDir = fs.realpathSync(
+      fs.mkdtempSync(path.join(os.tmpdir(), "bkit-workflows-qpush-clone-")),
+    );
+    dirs.push(cloneDir);
+    git(cloneDir, "clone", "-q", "-b", `feat/${linearFid}`, remote, ".");
+    const waiting = await run(cwd, [
+      "workflows",
+      "waiting",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+      "--issue=ENG-4",
+      `--worktree=${cloneDir}`,
+    ]);
+    expect(waiting.code, waiting.err).toBe(1);
+    expect(waiting.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: linearFid,
+      handover: `${linearRel}/debug-handover.md`,
+    });
+    expect(String(waiting.json.question)).toContain("Which CI run should debug inspect?");
+  });
+
+  function failCommentCreates() {
+    const baseFetch = globalThis.fetch;
+    vi.stubGlobal(
+      "fetch",
+      vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
+        if (String(init?.body ?? "").includes("commentCreate"))
+          return new Response("upstream failure", { status: 500 });
+        return baseFetch(url, init);
+      }),
+    );
+  }
+
+  it("waiting detects a headless debug Step 2 question handover even when tracker comment posting fails", async () => {
+    const linearFid = "eng-4-export-csv";
+    const linearRel = `docs/plans/${M}/logs/${linearFid}`;
+    const cwd = repo();
+    write(cwd, "package.json", JSON.stringify({ bkit: { tracker: { default: "linear" } } }));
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
+    failCommentCreates();
+
+    const handover = await run(cwd, [
+      "workflows",
+      "handover",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+      "--issue=ENG-4",
+      "--post",
+      "--question",
+    ]);
+    expect(handover.code, handover.err).toBe(0);
+    expect(handover.json).toMatchObject({ tracker: { done: false }, route: "stop" });
+
+    const waiting = await run(cwd, [
+      "workflows",
+      "waiting",
+      "--workflow=debug",
+      `--fid=${linearFid}`,
+      `--month=${M}`,
+      "--issue=ENG-4",
+    ]);
+    expect(waiting.code, waiting.err).toBe(1);
+    expect(waiting.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: linearFid,
+      handover: `${linearRel}/debug-handover.md`,
+    });
+    expect(String(waiting.json.question)).toContain("Which CI run should debug inspect?");
+  });
 });
 
 const WAIT_QUESTION = "Try another verification round?";
@@ -1433,6 +1572,235 @@ describe("unattended workflow waiting", () => {
       expect(movedOnRes.json).toMatchObject({ waiting: false, answered: false });
     }
   });
+
+  it("waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      WAIT_DECISION,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Pause step: 7",
+        "Group: 1",
+        "Verify attempt: 2",
+        "",
+        "**Q2 — Existing finding:** Accept the bounded retry?",
+        "A) Accept — retain the bounded retry",
+        "B) Fix now — change the retry",
+        "Recommended: A) Accept — step 3: the retry is bounded",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    write(
+      cwd,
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
+          parentSha: git(cwd, "rev-parse", "HEAD"),
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: waitAt(2),
+          file: WAIT_DECISION,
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
+        { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
+        decisionWaitAnswer({ q: 1, answer: "Try again", by: "owner", assumed: false }),
+      ]),
+    );
+    write(
+      cwd,
+      `${REL}/build-handover.md`,
+      `# Handover\n\n**Q1 — Verify:** ${WAIT_QUESTION}\n\nStopped by the recommendation; run stays IN_PROGRESS.\n`,
+    );
+
+    const result = await inspectWaiting(cwd, "build", "--check-answered");
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({
+      waiting: false,
+      answered: true,
+      workflow: "build",
+      fid: FID,
+    });
+  });
+
+  it("waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      WAIT_DECISION,
+      [
+        "Question: CHALLENGE_FINDINGS",
+        "From: challenge",
+        "Pause step: 8",
+        "",
+        "**Q1 — Bounded retry:** Fix the bounded retry?",
+        "A) Fix now — fix the bounded retry",
+        "B) Accept — retain the bounded retry",
+        "Recommended: A) Fix now — step 3: the fix is bounded",
+        "Default if unanswered: the run waits for you",
+        "",
+        "**Q2 — Unnamed sensitive file:** Allow editing `.github/workflows/ci.yml`?",
+        "A) Fix now — allow this edit",
+        "B) Stop — wait here",
+        "Recommended: none — owner decision required",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    write(
+      cwd,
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
+          parentSha: git(cwd, "rev-parse", "HEAD"),
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: waitAt(2),
+          file: WAIT_DECISION,
+          gate: "FAIL",
+          sourceChanged: false,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: waitAt(3),
+          file: WAIT_DECISION,
+          q: 1,
+          answer: "Fix now — recommended; applied without asking (HEADLESS)",
+          by: "worker",
+          assumed: false,
+          runtime: "HEADLESS",
+          step: 3,
+        },
+        { type: "owner-pause", workflow: "build", at: waitAt(4), reason: "decision" },
+        decisionWaitAnswer({ q: 2, answer: "Fix now", by: "owner", assumed: false, at: waitAt(5) }),
+      ]),
+    );
+    write(
+      cwd,
+      `${REL}/build-handover.md`,
+      "# Handover\n\n**Q2 — Unnamed sensitive file:** Allow editing `.github/workflows/ci.yml`?\n\nStopped headless; run stays IN_PROGRESS.\n",
+    );
+
+    const result = await inspectWaiting(cwd, "build", "--check-answered");
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({
+      waiting: false,
+      answered: true,
+      workflow: "build",
+      fid: FID,
+    });
+  });
+
+  it("waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid", async () => {
+    const cwd = repo();
+    const worktree = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", worktree, "-b", `feat/${FID}`);
+    const oldMonth = "202401";
+    const oldRel = `docs/plans/${oldMonth}/logs/${FID}`;
+    const oldDecision = `${oldRel}/build-decision-1-1.md`;
+    write(
+      worktree,
+      oldDecision,
+      [
+        "Question: VERIFY_GAPS",
+        "From: verify",
+        "Pause step: 7",
+        "Group: 1",
+        "Verify attempt: 2",
+        "",
+      ].join("\n"),
+    );
+    write(
+      worktree,
+      `${oldRel}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "build", at: waitAt(0), decisionLayout: "rows" },
+        {
+          type: "step-done",
+          workflow: "build",
+          at: waitAt(1),
+          step: "build-start-workflow",
+          status: "DONE",
+          artifacts: [],
+          parentSha: git(worktree, "rev-parse", "HEAD"),
+        },
+        {
+          type: "decision-counts",
+          workflow: "build",
+          at: waitAt(2),
+          file: oldDecision,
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
+        { type: "owner-pause", workflow: "build", at: waitAt(3), reason: "decision" },
+      ]),
+    );
+    write(
+      worktree,
+      `${oldRel}/build-handover.md`,
+      `# Handover\n\n**Q1 — Verify:** ${WAIT_QUESTION}\n\nStopped by the recommendation; run stays IN_PROGRESS.\n`,
+    );
+
+    const result = await run(cwd, [
+      "workflows",
+      "waiting",
+      "--phase=build",
+      `--fid=${FID}`,
+      "--issue=12",
+    ]);
+    expect(result.code, result.err).toBe(1);
+    expect(result.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "build",
+      fid: FID,
+      issue: "12",
+      handover: `${oldRel}/build-handover.md`,
+    });
+    expect(String(result.json.question)).toContain(WAIT_QUESTION);
+  });
 });
 
 describe("bkit workflows handover", () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index c023dd63d..4a6313431 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -157,6 +157,7 @@ import {
   EXIT_REMOVE_FAILED,
   EXIT_SPLIT_BUCKET,
   acquireWorkflowLock,
+  monthBuckets,
   owns,
   readHolder,
   readRunsLenient,
@@ -1486,6 +1487,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
   // A run that stays open keeps its commit list, because the record goes below: a parked
   // copy in this clone's git dir, and a row in its status log that lands with the handover.
   const statusAbs = path.join(tree, statusRelPath(month, fid));
+  const question = ctx.flags.question === true;
   if (
     rec !== null &&
     fs.existsSync(statusAbs) &&
@@ -1494,6 +1496,30 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     appendRunCommits(statusAbs, workflow, rec);
     writeParkedCommits(tree, workflow, rec);
   }
+  if (question && fs.existsSync(statusAbs)) {
+    const activeRows = activeRunStatusRows(readStatusRows(statusAbs), workflow);
+    const lastProgress = findLastIndex(
+      activeRows,
+      (row) =>
+        row.type === "step-done" ||
+        row.type === "decision-counts" ||
+        row.type === "owner-answer" ||
+        row.type === "decision-answer",
+    );
+    const hasMarker =
+      findLastIndex(activeRows, (row) => row.type === "question-handover") > lastProgress;
+    if (!hasMarker) {
+      fs.appendFileSync(
+        statusAbs,
+        appendLine({
+          type: "question-handover",
+          workflow,
+          at: statusTimestamp(),
+          ...(present ? { handover: artifact } : {}),
+        }),
+      );
+    }
+  }
   if (push && shared) {
     const r = await landFailedRecord(ctx, {
       workflow,
@@ -1551,12 +1577,6 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
         bodyFile: artifact,
       })
     : null;
-  if (handed !== undefined) {
-    handBack(tree, handed.sha, handed.carried, ctx.log, new Set(rec?.paths.map((p) => p.path)));
-  }
-  // The run is over once its record is handed back: the next run starts a fresh one.
-  if (rec !== null) removeRecord(tree, fid);
-  const question = ctx.flags.question === true;
   const progress = fs.existsSync(statusAbs)
     ? activeRunStatusRows(readStatusRows(statusAbs), workflow)
         .filter((row) => row.type === "step-done" || row.type === "decision-counts")
@@ -1572,6 +1592,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
         typeof progress?.at === "string" ? progress.at : undefined,
       )
     : undefined;
+  const statusBeforePost = fs.existsSync(statusAbs) ? fs.readFileSync(statusAbs, "utf-8") : null;
   const tracker =
     ctx.flags.post === true && ctx.flags.noComment !== true && comment !== null
       ? await postForVerb(ctx, comment, {
@@ -1581,6 +1602,56 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
           purpose: "attention",
         })
       : undefined;
+  const statusChangedByPost =
+    fs.existsSync(statusAbs) && fs.readFileSync(statusAbs, "utf-8") !== statusBeforePost;
+  const recordedPaths = new Set(rec?.paths.map((p) => p.path));
+  if (handed !== undefined) {
+    handBack(tree, handed.sha, handed.carried, ctx.log, recordedPaths);
+  }
+  if (statusChangedByPost && ((push && shared) || flush) && code === EXIT.OK) {
+    const receipt = await landFailedRecord(ctx, {
+      workflow,
+      fid,
+      month,
+      book: tree,
+      shared,
+      viaPr: flush,
+    });
+    if (receipt.sha !== undefined && receipt.carried !== undefined) {
+      handBack(tree, receipt.sha, receipt.carried, ctx.log, recordedPaths);
+    }
+    if (receipt.pushed && receipt.ref !== null) {
+      pushed = true;
+      ref = receipt.ref;
+      if (receipt.linkRef !== undefined) linkRef = receipt.linkRef;
+    }
+  }
+  // The run is over once its record is handed back: the next run starts a fresh one.
+  if (rec !== null) removeRecord(tree, fid);
+  if (push && !shared && fs.existsSync(statusAbs)) {
+    const statusRel = statusRelPath(month, fid);
+    const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
+    if (dirty !== "") {
+      const staged = runGit(tree, ["add", "--", statusRel]);
+      if (staged.ok) {
+        const committed = runGit(tree, [
+          "commit",
+          "-m",
+          `docs(${fid}): ${workflow} handover receipt bkit [skip ci]`,
+          "--",
+          statusRel,
+        ]);
+        if (committed.ok && pushed) {
+          const receiptPush = await pushBranch(
+            tree,
+            { mode: "abort", openPr: str(ctx.flags.openPr) },
+            ctx.log,
+          );
+          if (receiptPush.code === EXIT.OK && receiptPush.out.pushed) ref = receiptPush.out.ref;
+        }
+      }
+    }
+  }
   const questionState = trackerState(
     { question: true },
     undefined,
@@ -1701,16 +1772,50 @@ function waitingPause(
       const item = items.find((i) => i.n === Number(row.q));
       if (item === undefined || row.deferred || row.rejected) return false;
       if (row.by === "owner" && row.assumed !== true) return true;
+      if (row.by === "worker") {
+        if (loop !== undefined && item.n === 1) return false;
+        if (item.recommended === null) return false;
+        const answer = optionAnswer(String(row.answer), item.options);
+        if (/^Stop\b/i.test(answer)) return false;
+        const choice = answer.split(" — ")[0]?.trim() ?? "";
+        return (
+          choice === item.recommended || (item.recommended === "Accept" && /^Accept\b/.test(choice))
+        );
+      }
       if (row.by !== "manager" || !boundManaged) return false;
       if (!(Number(row.step) >= 1 && Number(row.step) <= 6)) return false;
       const answer = optionAnswer(String(row.answer), item.options);
       if (/^Stop\b/.test(answer)) return false;
       return whoMayAnswer(baseRead, decision.file, item, answer).by === "manager";
     });
+    const hasAuthorizedAnswer = permitted.some(
+      (row) => row.type === "decision-answer" && (row.by === "owner" || row.by === "manager"),
+    );
     const answeredItems = decisionItems(scoped(permitted), decision.file, workflow);
+    const loopItem = loop !== undefined ? answeredItems.find((item) => item.n === 1) : undefined;
+    const loopSettled = /^Try again\b/.test(loopItem?.decision ?? "");
     const answered =
+      hasAuthorizedAnswer &&
       answeredItems.length > 0 &&
-      answeredItems.every((item) => item.decision !== null && !/^Stop\b/.test(item.decision));
+      (loopSettled ||
+        answeredItems.every((item) => item.decision !== null && !/^Stop\b/.test(item.decision)));
+    const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
+    const lastStepDone = findLastIndex(
+      activeAll,
+      (row) => row.workflow === workflow && row.type === "step-done",
+    );
+    const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
+    const hasPauseMarker =
+      findLastIndex(
+        activeAll,
+        (row) =>
+          (row.workflow === workflow &&
+            (row.type === "owner-pause" || row.type === "question-handover")) ||
+          (row.type === "engine-action" &&
+            typeof row.key === "string" &&
+            row.key.startsWith(actionPrefix)),
+      ) > lastStepDone;
+    if (answered && (handover === null || !hasPauseMarker)) return null;
     const question =
       typeof loop?.question === "string"
         ? loop.question
@@ -1734,6 +1839,7 @@ function waitingPause(
   const headlessPauseIndex = findLastIndex(
     activeAll,
     (row) =>
+      (row.workflow === workflow && row.type === "question-handover") ||
       (row.type === "engine-action" &&
         typeof row.key === "string" &&
         row.key.startsWith(actionPrefix)) ||
@@ -1872,11 +1978,22 @@ function waitingVerb(ctx: RunContext): number {
   const problem = fidProblem(fid, shape, issue);
   if (problem !== undefined) throw new CommandError(EXIT.USAGE, problem);
   issue ??= issueIdOf(fid, shape) ?? undefined;
-  const month = resolveMonth(root, fid, str(ctx.flags.month));
-  const rel = statusRelPath(month, fid);
   const trees = [
     ...new Set([...explicitWorktree, resolveFeatureWorktree(root, fid), checkout, root]),
   ];
+  const explicitMonth = str(ctx.flags.month);
+  const bucketTree =
+    explicitMonth !== undefined
+      ? root
+      : (trees.find((candidate) =>
+          monthBuckets(candidate, fid).some((m) =>
+            fs.existsSync(path.join(candidate, statusRelPath(m, fid))),
+          ),
+        ) ??
+        trees.find((candidate) => monthBuckets(candidate, fid).length > 0) ??
+        root);
+  const month = resolveMonth(bucketTree, fid, explicitMonth);
+  const rel = statusRelPath(month, fid);
   const tree = trees.find((tree) => fs.existsSync(path.join(tree, rel)));
   if (tree === undefined) {
     if (ctx.flags.checkAnswered !== true) {
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index fb27dcab6..d59a89fb6 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -433,3 +433,5 @@
 {"schema":3,"ts":1798338996204,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":19,"lastConfirmed":1798338996204}
 {"schema":3,"ts":1798343524238,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":32,"lastConfirmed":1798343524238}
 {"schema":3,"ts":1798352357920,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":8,"lastConfirmed":1798352357920}
+{"schema":3,"ts":1798360258309,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798360258309}
+{"schema":3,"ts":1798364366264,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798364366264}
diff --git a/.bkit/templates/.github/workflows/bkit-cloud.yml b/.bkit/templates/.github/workflows/bkit-cloud.yml
index eafb54c00..ef0cbce71 100644
--- a/.bkit/templates/.github/workflows/bkit-cloud.yml
+++ b/.bkit/templates/.github/workflows/bkit-cloud.yml
@@ -538,7 +538,7 @@ jobs:
                 return 1
               fi
               if printf '%s' "$reply" | jq -e '.labels | index("bkit:question") != null' > /dev/null 2>&1; then
-                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf=""
+                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf="" wait_handover=""
                 wait_reply=$(bkit_cli workflows waiting --phase="$PHASE" --issue="$gate_issue" --fid="$FID" --check-answered --json 2>/dev/null) || wait_rc=$?
                 if [ "$wait_rc" -ne 0 ]; then
                   echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-exit-$wait_rc) — bkit workflows waiting failed; no agent starts."
@@ -553,21 +553,20 @@ jobs:
                 wait_waiting=$(printf '%s' "$wait_reply" | jq -r '.waiting')
                 wait_answered=$(printf '%s' "$wait_reply" | jq -r '.answered')
                 wait_wf=$(printf '%s' "$wait_reply" | jq -r '.workflow // empty')
-                if [ "$wait_waiting" = "true" ]; then
+                wait_handover=$(printf '%s' "$wait_reply" | jq -r '.handover // empty')
+                if [ "$wait_waiting" = "true" ] || [ "$wait_answered" != "true" ] || [ -z "$wait_handover" ]; then
                   echo "::notice::[bkit-cloud] gate: waiting — issue $gate_issue carries bkit:question with no matching answer; no agent starts."
                   bkit_gate_row waiting "bkit:question open on the issue"
                   return 1
                 fi
-                if [ "$wait_answered" = "true" ]; then
-                  WAIT_RESUMED=true
-                  if [ "$wait_wf" = "build" ]; then
-                    PHASE=build
-                    ARG="$gate_issue"
-                  fi
-                  echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
-                  bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
-                  return 0
+                WAIT_RESUMED=true
+                if [ "$wait_wf" = "build" ]; then
+                  PHASE=build
+                  ARG="$gate_issue"
                 fi
+                echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
+                bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
+                return 0
               fi
               echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto."
               bkit_gate_row pass "bkit:auto present"
diff --git a/.github/workflows/bkit-cloud.yml b/.github/workflows/bkit-cloud.yml
index d48a3fc03..cf3da64fe 100644
--- a/.github/workflows/bkit-cloud.yml
+++ b/.github/workflows/bkit-cloud.yml
@@ -538,7 +538,7 @@ jobs:
                 return 1
               fi
               if printf '%s' "$reply" | jq -e '.labels | index("bkit:question") != null' > /dev/null 2>&1; then
-                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf=""
+                local wait_rc=0 wait_reply="" wait_waiting="" wait_answered="" wait_wf="" wait_handover=""
                 wait_reply=$(bkit_cli workflows waiting --phase="$PHASE" --issue="$gate_issue" --fid="$FID" --check-answered --json 2>/dev/null) || wait_rc=$?
                 if [ "$wait_rc" -ne 0 ]; then
                   echo "::warning::[bkit-cloud] gate: unreadable (reason=waiting-exit-$wait_rc) — bkit workflows waiting failed; no agent starts."
@@ -553,21 +553,20 @@ jobs:
                 wait_waiting=$(printf '%s' "$wait_reply" | jq -r '.waiting')
                 wait_answered=$(printf '%s' "$wait_reply" | jq -r '.answered')
                 wait_wf=$(printf '%s' "$wait_reply" | jq -r '.workflow // empty')
-                if [ "$wait_waiting" = "true" ]; then
+                wait_handover=$(printf '%s' "$wait_reply" | jq -r '.handover // empty')
+                if [ "$wait_waiting" = "true" ] || [ "$wait_answered" != "true" ] || [ -z "$wait_handover" ]; then
                   echo "::notice::[bkit-cloud] gate: waiting — issue $gate_issue carries bkit:question with no matching answer; no agent starts."
                   bkit_gate_row waiting "bkit:question open on the issue"
                   return 1
                 fi
-                if [ "$wait_answered" = "true" ]; then
-                  WAIT_RESUMED=true
-                  if [ "$wait_wf" = "build" ]; then
-                    PHASE=build
-                    ARG="$gate_issue"
-                  fi
-                  echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
-                  bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
-                  return 0
+                WAIT_RESUMED=true
+                if [ "$wait_wf" = "build" ]; then
+                  PHASE=build
+                  ARG="$gate_issue"
                 fi
+                echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto (resuming answered $wait_wf wait)."
+                bkit_gate_row pass "bkit:auto present (answered $wait_wf wait)"
+                return 0
               fi
               echo "::notice::[bkit-cloud] gate: pass — issue $gate_issue carries bkit:auto."
               bkit_gate_row pass "bkit:auto present"
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 736b312c6..07143bfa9 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -44,7 +44,7 @@ import { fidProblem, issueIdOf, logged, namedFid, readIssueTracker } from "./fid
 import { agentContextBlock, buildBlock, chatFingerprint, ciList, chatTimestamps, contextSource, hostChat, modelsBlock, planBlock, planFiles, runChats, runHosts, runLines, runStatusRows, stepsBlock, testsLockBlock, timeBlock, undeliveredCompactionAdvice, } from "./run-facts.js";
 import { buildSummary, refOf, SUMMARY_WORKFLOWS } from "./summary.js";
 import { parsePlans, parseWorkstreams } from "./plans.js";
-import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
+import { EXIT_LOCK_BUSY, EXIT_REMOVE_FAILED, EXIT_SPLIT_BUCKET, acquireWorkflowLock, monthBuckets, owns, readHolder, readRunsLenient, releaseLock, resolveMonth, workflowLockPath, } from "./locks.js";
 import { DECISION_LAYOUT, decisionItems, hasOwnerPlanReview, openDecision, optionAnswer, whoMayAnswer, } from "./open-decision.js";
 import { highestVersion } from "./plan-versions.js";
 import { mergePr, probePr } from "./prs.js";
@@ -1130,12 +1130,29 @@ async function handoverVerb(ctx) {
     // A run that stays open keeps its commit list, because the record goes below: a parked
     // copy in this clone's git dir, and a row in its status log that lands with the handover.
     const statusAbs = path.join(tree, statusRelPath(month, fid));
+    const question = ctx.flags.question === true;
     if (rec !== null &&
         fs.existsSync(statusAbs) &&
         lastRun(readRunsLenient(statusAbs), workflow)?.status === "IN_PROGRESS") {
         appendRunCommits(statusAbs, workflow, rec);
         writeParkedCommits(tree, workflow, rec);
     }
+    if (question && fs.existsSync(statusAbs)) {
+        const activeRows = activeRunStatusRows(readStatusRows(statusAbs), workflow);
+        const lastProgress = findLastIndex(activeRows, (row) => row.type === "step-done" ||
+            row.type === "decision-counts" ||
+            row.type === "owner-answer" ||
+            row.type === "decision-answer");
+        const hasMarker = findLastIndex(activeRows, (row) => row.type === "question-handover") > lastProgress;
+        if (!hasMarker) {
+            fs.appendFileSync(statusAbs, appendLine({
+                type: "question-handover",
+                workflow,
+                at: statusTimestamp(),
+                ...(present ? { handover: artifact } : {}),
+            }));
+        }
+    }
     if (push && shared) {
         const r = await landFailedRecord(ctx, {
             workflow,
@@ -1199,13 +1216,6 @@ async function handoverVerb(ctx) {
             bodyFile: artifact,
         })
         : null;
-    if (handed !== undefined) {
-        handBack(tree, handed.sha, handed.carried, ctx.log, new Set(rec?.paths.map((p) => p.path)));
-    }
-    // The run is over once its record is handed back: the next run starts a fresh one.
-    if (rec !== null)
-        removeRecord(tree, fid);
-    const question = ctx.flags.question === true;
     const progress = fs.existsSync(statusAbs)
         ? activeRunStatusRows(readStatusRows(statusAbs), workflow)
             .filter((row) => row.type === "step-done" || row.type === "decision-counts")
@@ -1214,6 +1224,7 @@ async function handoverVerb(ctx) {
     const key = question
         ? runActionKey(statusAbs, workflow, "question-handover", typeof progress?.file === "string" ? progress.file : undefined, typeof progress?.step === "string" ? progress.step : undefined, typeof progress?.at === "string" ? progress.at : undefined)
         : undefined;
+    const statusBeforePost = fs.existsSync(statusAbs) ? fs.readFileSync(statusAbs, "utf-8") : null;
     const tracker = ctx.flags.post === true && ctx.flags.noComment !== true && comment !== null
         ? await postForVerb(ctx, comment, {
             fid,
@@ -1222,6 +1233,54 @@ async function handoverVerb(ctx) {
             purpose: "attention",
         })
         : undefined;
+    const statusChangedByPost = fs.existsSync(statusAbs) && fs.readFileSync(statusAbs, "utf-8") !== statusBeforePost;
+    const recordedPaths = new Set(rec?.paths.map((p) => p.path));
+    if (handed !== undefined) {
+        handBack(tree, handed.sha, handed.carried, ctx.log, recordedPaths);
+    }
+    if (statusChangedByPost && ((push && shared) || flush) && code === EXIT.OK) {
+        const receipt = await landFailedRecord(ctx, {
+            workflow,
+            fid,
+            month,
+            book: tree,
+            shared,
+            viaPr: flush,
+        });
+        if (receipt.sha !== undefined && receipt.carried !== undefined) {
+            handBack(tree, receipt.sha, receipt.carried, ctx.log, recordedPaths);
+        }
+        if (receipt.pushed && receipt.ref !== null) {
+            pushed = true;
+            ref = receipt.ref;
+            if (receipt.linkRef !== undefined)
+                linkRef = receipt.linkRef;
+        }
+    }
+    // The run is over once its record is handed back: the next run starts a fresh one.
+    if (rec !== null)
+        removeRecord(tree, fid);
+    if (push && !shared && fs.existsSync(statusAbs)) {
+        const statusRel = statusRelPath(month, fid);
+        const dirty = git(tree, ["status", "--porcelain", "--", statusRel]) ?? "";
+        if (dirty !== "") {
+            const staged = runGit(tree, ["add", "--", statusRel]);
+            if (staged.ok) {
+                const committed = runGit(tree, [
+                    "commit",
+                    "-m",
+                    `docs(${fid}): ${workflow} handover receipt bkit [skip ci]`,
+                    "--",
+                    statusRel,
+                ]);
+                if (committed.ok && pushed) {
+                    const receiptPush = await pushBranch(tree, { mode: "abort", openPr: str(ctx.flags.openPr) }, ctx.log);
+                    if (receiptPush.code === EXIT.OK && receiptPush.out.pushed)
+                        ref = receiptPush.out.ref;
+                }
+            }
+        }
+    }
     const questionState = trackerState({ question: true }, undefined, readBkitConfig(repoRoot(ctx.cwd)));
     let transition = transitionLabels(list(ctx.flags.label), { question: true });
     let labels = transition.labels;
@@ -1306,6 +1365,17 @@ function waitingPause(tree, file, fid, workflow, events) {
                 return false;
             if (row.by === "owner" && row.assumed !== true)
                 return true;
+            if (row.by === "worker") {
+                if (loop !== undefined && item.n === 1)
+                    return false;
+                if (item.recommended === null)
+                    return false;
+                const answer = optionAnswer(String(row.answer), item.options);
+                if (/^Stop\b/i.test(answer))
+                    return false;
+                const choice = answer.split(" — ")[0]?.trim() ?? "";
+                return (choice === item.recommended || (item.recommended === "Accept" && /^Accept\b/.test(choice)));
+            }
             if (row.by !== "manager" || !boundManaged)
                 return false;
             if (!(Number(row.step) >= 1 && Number(row.step) <= 6))
@@ -1315,9 +1385,24 @@ function waitingPause(tree, file, fid, workflow, events) {
                 return false;
             return whoMayAnswer(baseRead, decision.file, item, answer).by === "manager";
         });
+        const hasAuthorizedAnswer = permitted.some((row) => row.type === "decision-answer" && (row.by === "owner" || row.by === "manager"));
         const answeredItems = decisionItems(scoped(permitted), decision.file, workflow);
-        const answered = answeredItems.length > 0 &&
-            answeredItems.every((item) => item.decision !== null && !/^Stop\b/.test(item.decision));
+        const loopItem = loop !== undefined ? answeredItems.find((item) => item.n === 1) : undefined;
+        const loopSettled = /^Try again\b/.test(loopItem?.decision ?? "");
+        const answered = hasAuthorizedAnswer &&
+            answeredItems.length > 0 &&
+            (loopSettled ||
+                answeredItems.every((item) => item.decision !== null && !/^Stop\b/.test(item.decision)));
+        const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
+        const lastStepDone = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "step-done");
+        const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
+        const hasPauseMarker = findLastIndex(activeAll, (row) => (row.workflow === workflow &&
+            (row.type === "owner-pause" || row.type === "question-handover")) ||
+            (row.type === "engine-action" &&
+                typeof row.key === "string" &&
+                row.key.startsWith(actionPrefix))) > lastStepDone;
+        if (answered && (handover === null || !hasPauseMarker))
+            return null;
         const question = typeof loop?.question === "string"
             ? loop.question
             : items.map((item) => item.text).join("\n\n") ||
@@ -1332,9 +1417,10 @@ function waitingPause(tree, file, fid, workflow, events) {
     const lastStepDone = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "step-done");
     const ownerPauseIndex = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "owner-pause");
     const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
-    const headlessPauseIndex = findLastIndex(activeAll, (row) => (row.type === "engine-action" &&
-        typeof row.key === "string" &&
-        row.key.startsWith(actionPrefix)) ||
+    const headlessPauseIndex = findLastIndex(activeAll, (row) => (row.workflow === workflow && row.type === "question-handover") ||
+        (row.type === "engine-action" &&
+            typeof row.key === "string" &&
+            row.key.startsWith(actionPrefix)) ||
         (row.workflow === workflow &&
             row.type === "decision-answer" &&
             row.by === "worker" &&
@@ -1463,11 +1549,17 @@ function waitingVerb(ctx) {
     if (problem !== undefined)
         throw new CommandError(EXIT.USAGE, problem);
     issue ??= issueIdOf(fid, shape) ?? undefined;
-    const month = resolveMonth(root, fid, str(ctx.flags.month));
-    const rel = statusRelPath(month, fid);
     const trees = [
         ...new Set([...explicitWorktree, resolveFeatureWorktree(root, fid), checkout, root]),
     ];
+    const explicitMonth = str(ctx.flags.month);
+    const bucketTree = explicitMonth !== undefined
+        ? root
+        : (trees.find((candidate) => monthBuckets(candidate, fid).some((m) => fs.existsSync(path.join(candidate, statusRelPath(m, fid))))) ??
+            trees.find((candidate) => monthBuckets(candidate, fid).length > 0) ??
+            root);
+    const month = resolveMonth(bucketTree, fid, explicitMonth);
+    const rel = statusRelPath(month, fid);
     const tree = trees.find((tree) => fs.existsSync(path.join(tree, rel)));
     if (tree === undefined) {
         if (ctx.flags.checkAnswered !== true) {
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 9543e64f5..81a547394 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -956,3 +956,6 @@
 {"schema":3,"ts":1798286548946,"firstTs":1798282044379,"updates":2,"kind":"deferral","key":"1293-codex-antigravity-cloud-workers","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md § Out of Scope","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Codex Cloud and Antigravity remote agents as cloud workers)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Q-G","docs/plans/202612/logs/1293-feature-run-cloud/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C12","719-codex-cloud-no-session-guard",".bkit/core/.bkit/cloud.md:31"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"hard-blocked","summary":"Codex Cloud and Antigravity remote agents cannot be managed cloud workers until a push to the feat branch and hook execution are proven","description":"Codex: in the 2026-12-26 live test, codex exec --cloud --json started a session with no --env and printed a thread id, the session started on a branch named work and had to be told to fetch the feat branch, and codex exec resume --cloud continued it. Its push was refused with a 403 (Permission denied), which may come from how Codex's GitHub access was set up; the test did not establish which. Whether bkit's hooks run there is unknown. Antigravity: its remote-agent page lists print mode and conversation paths among features not yet available in --remote-agent sessions, and no probe ran. A worker whose guard may not run, landing code on local dev with no PR review, would loosen security, so both hosts warn once and run local workers only (grill Q9). The operability review of both hosts waits for the same probes.","remediation":"Give Codex's GitHub connection push rights, then probe each host live: start a session on a pushed feat branch, send it a message from outside, push to that branch, and confirm a bkit hook and the pre-push hook fire; then add the host row as supported.","status":"OPEN"}
 {"schema":3,"ts":1798286548947,"firstTs":1798286548947,"updates":1,"kind":"deferral","key":"vale-write-good-package-unpinned","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C16","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Pinning the write-good package in .vale.ini)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Prerequisites",".vale.ini:5"],"type":"issue","category":"tooling","severity":"MEDIUM","reason":"scope-declared","summary":".vale.ini Packages = write-good has no version, so vale sync on a fresh machine can install newer rules that fail prose on untouched files","description":"In the #1293 live test in the Claude cloud, vale sync got a 403 when reading the write-good release list and installed the newest rules. bkit ci prose then failed with 3 errors and 4494 warnings, all in files the push did not touch. With write-good v0.4.1, the version this machine resolves, the same push passed bkit:gate:min in 100 s. The #1293 design names pinning as a prerequisite for cloud builds and keeps the fix out of its scope; whether it gets its own issue is the owner's call.","remediation":"Pin the write-good package in .vale.ini to the version bkit's prose gate passes with (v0.4.1 in the test), and check vale sync installs it on a clean machine.","status":"OPEN"}
 {"schema":3,"ts":1798328995768,"firstTs":1798083181288,"updates":2,"kind":"deferral","key":"1234-antigravity-app-owner-answer-prompt-not-seen","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1234",".bkit/core/.bkit/providers.md","1282","1358"],"reason":"hard-blocked","status":"CLOSED","severity":"LOW","type":"issue","category":"testing","summary":"The owner-answer prompt is proven in the Antigravity app as well as on the Antigravity CLI.","description":"Seen live on 2026-12-27 in Antigravity app 2.43.1, Turbo preset, in the manager chat of an active managed run: the approval card showed the hook's reason and the full `decisions apply --by=owner` command. The owner allowed it and the answer was recorded with `by: owner`.","remediation":"Done: the Antigravity App row of the verification record in .bkit/core/.bkit/providers.md now says `prompted`."}
+{"schema":3,"ts":1798357816142,"firstTs":1798357816142,"updates":1,"kind":"deferral","key":"1211-unattended-runs-wait-challenge-low-bkit-templates-github-workflows-bkit-cloud-yml-1033-c32998eb","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1211-unattended-runs-wait"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`Codex run summary` queries `pulls/${ARG}/commits` with an issue number on a `workflow_run` resumed build after `bkit_gate` rewrote `ARG` to `$gate_issue`","description":"LOW build challenge finding at .bkit/templates/.github/workflows/bkit-cloud.yml:1033: `Codex run summary` queries `pulls/${ARG}/commits` with an issue number on a `workflow_run` resumed build after `bkit_gate` rewrote `ARG` to `$gate_issue`. Done when: `Codex run summary` passes `PHASE: ${{ needs.context.outputs.phase }}` and skips `pulls/${ARG}/commits` when `PHASE` is `design`, `plan`, or `build` (or queries commits from the PR/branch only when `ARG` is a PR number), keeping `### bkit-cloud codex` accurate on resumed builds.","source":".bkit/templates/.github/workflows/bkit-cloud.yml:1033","status":"OPEN"}
+{"schema":3,"ts":1798357816146,"firstTs":1798357816146,"updates":1,"kind":"deferral","key":"1211-unattended-runs-wait-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1706-ff8e9323","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1211-unattended-runs-wait"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`waitingPause` passes formatted `row.answer` text to `whoMayAnswer`, neutralizing Group 4 manager `Accept` restrictions on forged or hand-edited `status.jsonl` rows","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:1706: `waitingPause` passes formatted `row.answer` text to `whoMayAnswer`, neutralizing Group 4 manager `Accept` restrictions on forged or hand-edited `status.jsonl` rows. Done when: `waitingPause` normalizes `answer` to its bare option name (stripping ` (assumed)` and any ` — ...` rationale suffix) before calling `whoMayAnswer`, so manager `Accept` rows on owner-only `VERIFY_GAPS`, `TESTS_LOOP`, and `HIGH`/`CRITICAL` or unfixable `CHALLENGE` items are rejected.","source":".bkit/core/engine/commands/workflow/workflows.ts:1706","status":"OPEN"}
+{"schema":3,"ts":1798357816147,"firstTs":1798357816147,"updates":1,"kind":"deferral","key":"1211-unattended-runs-wait-challenge-low-bkit-core-engine-commands-workflow-workflows-ts-1887-c2059dc1","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1211-unattended-runs-wait"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`waitingVerb` passes unvalidated `status.jsonl` `workflow` names into `new RegExp` and `path.join`, allowing `*-handover.md` path traversal and regex crashes on crafted `status.jsonl` rows","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/workflows.ts:1887: `waitingVerb` passes unvalidated `status.jsonl` `workflow` names into `new RegExp` and `path.join`, allowing `*-handover.md` path traversal and regex crashes on crafted `status.jsonl` rows. Done when: `waitingVerb` filters `fold(events).map((run) => run.workflow)` with `Object.hasOwn(FEATURE_STATUS, name)` so only valid workflow names (`design`, `plan`, `build`, `debug`, `ship`) reach `waitingPause`.","source":".bkit/core/engine/commands/workflow/workflows.ts:1887","status":"OPEN"}
