diff --git a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
index 4a358862d..1fc6ecc9a 100644
--- a/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
+++ b/.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts
@@ -2192,4 +2192,24 @@ describe.skipIf(!hasTools)("bkit-cloud.yml waiting-question gate and build resum
       expect(result.outputs.phase, conclusion).toBeUndefined();
     }
   });
+
+  it("bkit_gate fails closed on bkit:question when pr-head has no pushed pause record", () => {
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
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index d395200ff..85b043cf2 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -1047,6 +1047,29 @@ describe("waiting question handovers", () => {
     });
     expect(String(waiting.json.question)).toContain("Which CI run should debug inspect?");
   });
+
+  it("handover --post completes with route stop when status.jsonl contains a malformed line", async () => {
+    const failureCase = await questionHandoverFixture();
+    fs.appendFileSync(statusOf(failureCase.cwd), "{ malformed json\n");
+    const failureRes = await run(
+      failureCase.cwd,
+      failureCase.args.filter((a) => a !== "--question"),
+    );
+    expect(failureRes.code, failureRes.err).toBe(0);
+    expect(failureRes.json).toMatchObject({ route: "stop" });
+    expect(failureCase.tracker.comments).toHaveLength(1);
+
+    const questionCase = await questionHandoverFixture();
+    fs.appendFileSync(statusOf(questionCase.cwd), "{ malformed json\n");
+    const questionRes = await run(questionCase.cwd, questionCase.args);
+    expect(questionRes.code, questionRes.err).toBe(0);
+    expect(questionRes.json).toMatchObject({
+      route: "stop",
+      labelsWrite: { done: true, action: "labels" },
+    });
+    expect(questionCase.tracker.labels).toContain("bkit:question");
+    expect(questionCase.tracker.comments).toHaveLength(1);
+  });
 });
 
 const WAIT_QUESTION = "Try another verification round?";
@@ -1801,6 +1824,327 @@ describe("unattended workflow waiting", () => {
     });
     expect(String(result.json.question)).toContain(WAIT_QUESTION);
   });
+
+  it("waiting keeps a later headless stop open after an earlier answered owner-pause in the same step", async () => {
+    const cwd = repo();
+    write(
+      cwd,
+      `${REL}/status.jsonl`,
+      jsonl([
+        { type: "workflow-started", workflow: "debug", at: waitAt(0) },
+        {
+          type: "step-done",
+          workflow: "debug",
+          step: "debug-start-workflow",
+          status: "DONE",
+          at: waitAt(1),
+        },
+        { type: "owner-pause", workflow: "debug", reason: "loop", at: waitAt(2) },
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          by: "owner",
+          answer: "Try again",
+          at: waitAt(3),
+        },
+        {
+          type: "question-handover",
+          workflow: "debug",
+          at: waitAt(4),
+          handover: `${REL}/debug-handover.md`,
+        },
+      ]),
+    );
+    write(
+      cwd,
+      `${REL}/debug-handover.md`,
+      `# Handover\n\n**Q1 — Loop:** ${WAIT_QUESTION}\n\nStopped headless; run stays IN_PROGRESS.\n`,
+    );
+
+    const result = await inspectWaiting(cwd, "debug", "--check-answered");
+    expect(result.code, result.err).toBe(0);
+    expect(result.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: FID,
+    });
+  });
+
+  it("waiting keeps a lowercase stop owner-answer open instead of treating it as answered", async () => {
+    const debugCwd = repo();
+    seedWaiting(debugCwd, "debug");
+    fs.appendFileSync(
+      statusOf(debugCwd),
+      jsonl([
+        {
+          type: "owner-answer",
+          workflow: "debug",
+          by: "owner",
+          answer: "stop",
+          at: waitAt(4),
+        },
+      ]),
+    );
+    const debugRes = await inspectWaiting(debugCwd, "debug", "--check-answered");
+    expect(debugRes.code, debugRes.err).toBe(0);
+    expect(debugRes.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "debug",
+      fid: FID,
+    });
+
+    const buildCwd = repo();
+    seedWaiting(buildCwd, "build");
+    fs.appendFileSync(
+      statusOf(buildCwd),
+      jsonl([decisionWaitAnswer({ by: "owner", answer: "stop", assumed: false, at: waitAt(4) })]),
+    );
+    const buildRes = await inspectWaiting(buildCwd, "build", "--check-answered");
+    expect(buildRes.code, buildRes.err).toBe(0);
+    expect(buildRes.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "build",
+      fid: FID,
+    });
+  });
+
+  it("waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop", async () => {
+    // 1. Owner records Stop over a manager's Accept (assumed) -> rejected: true, assumed: true.
+    const ownerVetoCwd = repo();
+    const planRel = `docs/plans/${M}/${FID}-plan.md`;
+    write(
+      ownerVetoCwd,
+      planRel,
+      [
+        "# Plan",
+        "",
+        "<!-- bkit:task 1 start -->",
+        "- [ ] **TASK 1:** Medium finding",
+        "  **Severity:** MEDIUM · **Fixable:** true",
+        "<!-- bkit:task 1 end -->",
+        "",
+      ].join("\n"),
+    );
+    write(
+      ownerVetoCwd,
+      WAIT_DECISION,
+      [
+        "Question: CHALLENGE",
+        "From: challenge",
+        "Pause step: 8",
+        `Plan: ${planRel}`,
+        "",
+        "**Q1 — Task 1:** Accept the medium finding?",
+        "A) Accept — retain as-is",
+        "B) Fix now — implement the fix",
+        "C) Stop — wait here",
+        "Recommended: A) Accept — step 3: bounded medium finding",
+        "Default if unanswered: the run waits for you",
+        "",
+      ].join("\n"),
+    );
+    write(
+      ownerVetoCwd,
+      `${REL}/build-handover.md`,
+      "# Handover\n\n**Q1 — Task 1:** Accept the medium finding?\n\nStopped; run stays IN_PROGRESS.\n",
+    );
+    const commonOwner = git(
+      ownerVetoCwd,
+      "rev-parse",
+      "--path-format=absolute",
+      "--git-common-dir",
+    );
+    const markerOwner = path.join(commonOwner, "bkit-outbox", "manage", "waiting-veto", "active");
+    fs.mkdirSync(path.dirname(markerOwner), { recursive: true });
+    fs.writeFileSync(markerOwner, `${FID}\n`);
+    write(
+      ownerVetoCwd,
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
+          parentSha: git(ownerVetoCwd, "rev-parse", "HEAD"),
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
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: waitAt(4),
+          file: WAIT_DECISION,
+          q: 1,
+          answer: "Accept (assumed) — bounded medium finding (manager, LOCAL, 2026-07-01)",
+          by: "manager",
+          assumed: true,
+          step: 3,
+        },
+        {
+          type: "decision-answer",
+          workflow: "build",
+          at: waitAt(5),
+          file: WAIT_DECISION,
+          q: 1,
+          answer: "Stop — the owner's choice (owner, 2026-07-01)",
+          by: "owner",
+          assumed: true,
+          rejected: true,
+        },
+      ]),
+    );
+
+    const ownerVetoRes = await inspectWaiting(ownerVetoCwd, "build", "--check-answered");
+    expect(ownerVetoRes.code, ownerVetoRes.err).toBe(0);
+    expect(ownerVetoRes.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "build",
+      fid: FID,
+    });
+
+    // 2. Manager changes an earlier continuation answer to Stop.
+    const managerStopCwd = repo();
+    seedWaiting(managerStopCwd, "build");
+    const commonMgr = git(
+      managerStopCwd,
+      "rev-parse",
+      "--path-format=absolute",
+      "--git-common-dir",
+    );
+    const markerMgr = path.join(commonMgr, "bkit-outbox", "manage", "waiting-mgr-stop", "active");
+    fs.mkdirSync(path.dirname(markerMgr), { recursive: true });
+    fs.writeFileSync(markerMgr, `${FID}\n`);
+    fs.appendFileSync(
+      statusOf(managerStopCwd),
+      jsonl([
+        decisionWaitAnswer({
+          by: "manager",
+          answer: "Try again",
+          assumed: false,
+          step: 3,
+          at: waitAt(4),
+        }),
+        decisionWaitAnswer({
+          by: "manager",
+          answer: "Stop",
+          assumed: false,
+          step: 3,
+          at: waitAt(5),
+        }),
+      ]),
+    );
+
+    const managerStopRes = await inspectWaiting(managerStopCwd, "build", "--check-answered");
+    expect(managerStopRes.code, managerStopRes.err).toBe(0);
+    expect(managerStopRes.json).toMatchObject({
+      waiting: true,
+      answered: false,
+      workflow: "build",
+      fid: FID,
+    });
+  });
+
+  it("waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop", async () => {
+    for (const [workflow, reason] of [
+      ["ship", "merge"],
+      ["debug", "loop"],
+    ] as const) {
+      const cwd = repo();
+      write(
+        cwd,
+        `${REL}/status.jsonl`,
+        jsonl([
+          { type: "workflow-started", workflow, at: waitAt(0) },
+          {
+            type: "step-done",
+            workflow,
+            step: `${workflow}-start-workflow`,
+            status: "DONE",
+            at: waitAt(1),
+          },
+          {
+            type: "owner-pause",
+            workflow,
+            reason,
+            at: waitAt(2),
+          },
+          {
+            type: "owner-answer",
+            workflow,
+            by: "owner",
+            answer: "Continue",
+            at: waitAt(3),
+          },
+          {
+            type: "decision-answer",
+            workflow,
+            by: "worker",
+            chose: "B) Stop",
+            answer: "Stop — recommended; applied without asking (HEADLESS)",
+            at: waitAt(4),
+          },
+          {
+            type: "question-handover",
+            workflow,
+            at: waitAt(5),
+            handover: `${REL}/${workflow}-handover.md`,
+          },
+        ]),
+      );
+      write(
+        cwd,
+        `${REL}/${workflow}-handover.md`,
+        `# Handover\n\n**Q1 — Open:** ${WAIT_QUESTION}\n\nStopped headless; run stays IN_PROGRESS.\n`,
+      );
+
+      const replayed = await inspectWaiting(cwd, workflow, "--check-answered");
+      expect(replayed.code, replayed.err).toBe(0);
+      expect(replayed.json, workflow).toMatchObject({
+        waiting: true,
+        answered: false,
+        workflow,
+        fid: FID,
+      });
+
+      const lowerCwd = repo();
+      seedWaiting(lowerCwd, workflow);
+      fs.appendFileSync(
+        statusOf(lowerCwd),
+        jsonl([
+          {
+            type: "owner-answer",
+            workflow,
+            by: "owner",
+            answer: "B) stop",
+            at: waitAt(4),
+          },
+        ]),
+      );
+      const lowerRes = await inspectWaiting(lowerCwd, workflow, "--check-answered");
+      expect(lowerRes.code, lowerRes.err).toBe(0);
+      expect(lowerRes.json, `${workflow} lowercase stop`).toMatchObject({
+        waiting: true,
+        answered: false,
+        workflow,
+        fid: FID,
+      });
+    }
+  });
 });
 
 describe("bkit workflows handover", () => {
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 4a6313431..e66f17255 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1497,7 +1497,7 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
     writeParkedCommits(tree, workflow, rec);
   }
   if (question && fs.existsSync(statusAbs)) {
-    const activeRows = activeRunStatusRows(readStatusRows(statusAbs), workflow);
+    const activeRows = activeRunStatusRows(readStatusRowsLenient(statusAbs), workflow);
     const lastProgress = findLastIndex(
       activeRows,
       (row) =>
@@ -1577,11 +1577,12 @@ async function handoverVerb(ctx: RunContext): Promise<number> {
         bodyFile: artifact,
       })
     : null;
-  const progress = fs.existsSync(statusAbs)
-    ? activeRunStatusRows(readStatusRows(statusAbs), workflow)
-        .filter((row) => row.type === "step-done" || row.type === "decision-counts")
-        .at(-1)
-    : undefined;
+  const progress =
+    question && fs.existsSync(statusAbs)
+      ? activeRunStatusRows(readStatusRowsLenient(statusAbs), workflow)
+          .filter((row) => row.type === "step-done" || row.type === "decision-counts")
+          .at(-1)
+      : undefined;
   const key = question
     ? runActionKey(
         statusAbs,
@@ -1710,6 +1711,22 @@ interface WaitingPause {
   handover: string | null;
 }
 
+function readStatusRowsLenient(file: string): StatusRow[] {
+  if (!fs.existsSync(file)) return [];
+  const rows: StatusRow[] = [];
+  for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
+    const trimmed = line.trim();
+    if (trimmed === "") continue;
+    const parsed = parseJson(trimmed);
+    if (!parsed.ok) continue;
+    if (typeof parsed.value !== "object" || parsed.value === null || Array.isArray(parsed.value))
+      continue;
+    const row = parsed.value as StatusRow;
+    if (typeof row.type === "string") rows.push(row);
+  }
+  return rows;
+}
+
 function findLastIndex<T>(items: readonly T[], predicate: (item: T) => boolean): number {
   for (let i = items.length - 1; i >= 0; i -= 1) {
     if (predicate(items[i]!)) return i;
@@ -1770,13 +1787,14 @@ function waitingPause(
       if (row.type !== "decision-answer") return true;
       if (row.why === "rerun") return false;
       const item = items.find((i) => i.n === Number(row.q));
-      if (item === undefined || row.deferred || row.rejected) return false;
-      if (row.by === "owner" && row.assumed !== true) return true;
+      if (item === undefined) return false;
+      if (row.by === "owner") return row.assumed !== true || row.rejected === true;
       if (row.by === "worker") {
+        if (row.deferred || row.rejected) return false;
         if (loop !== undefined && item.n === 1) return false;
         if (item.recommended === null) return false;
         const answer = optionAnswer(String(row.answer), item.options);
-        if (/^Stop\b/i.test(answer)) return false;
+        if (/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(answer)) return false;
         const choice = answer.split(" — ")[0]?.trim() ?? "";
         return (
           choice === item.recommended || (item.recommended === "Accept" && /^Accept\b/.test(choice))
@@ -1785,20 +1803,26 @@ function waitingPause(
       if (row.by !== "manager" || !boundManaged) return false;
       if (!(Number(row.step) >= 1 && Number(row.step) <= 6)) return false;
       const answer = optionAnswer(String(row.answer), item.options);
-      if (/^Stop\b/.test(answer)) return false;
       return whoMayAnswer(baseRead, decision.file, item, answer).by === "manager";
     });
-    const hasAuthorizedAnswer = permitted.some(
-      (row) => row.type === "decision-answer" && (row.by === "owner" || row.by === "manager"),
-    );
     const answeredItems = decisionItems(scoped(permitted), decision.file, workflow);
+    const isContinuation = (item: (typeof answeredItems)[number]): boolean =>
+      item.decision !== null &&
+      !item.rejected &&
+      !item.deferred &&
+      !/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(item.decision);
+    const hasAuthorizedAnswer = answeredItems.some(
+      (item) => (item.by === "owner" || item.by === "manager") && isContinuation(item),
+    );
     const loopItem = loop !== undefined ? answeredItems.find((item) => item.n === 1) : undefined;
-    const loopSettled = /^Try again\b/.test(loopItem?.decision ?? "");
+    const loopSettled =
+      loopItem !== undefined &&
+      isContinuation(loopItem) &&
+      /^Try again\b/i.test(loopItem.decision ?? "");
     const answered =
       hasAuthorizedAnswer &&
       answeredItems.length > 0 &&
-      (loopSettled ||
-        answeredItems.every((item) => item.decision !== null && !/^Stop\b/.test(item.decision)));
+      (loopSettled || answeredItems.every(isContinuation));
     const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
     const lastStepDone = findLastIndex(
       activeAll,
@@ -1846,14 +1870,10 @@ function waitingPause(
       (row.workflow === workflow &&
         row.type === "decision-answer" &&
         row.by === "worker" &&
-        /^(?:[A-Z]\)[ \t]*)?Stop\b/.test(String(row.chose ?? row.answer ?? ""))),
+        /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""))),
   );
-  const pauseIndex =
-    ownerPauseIndex > lastStepDone
-      ? ownerPauseIndex
-      : headlessPauseIndex > lastStepDone
-        ? headlessPauseIndex
-        : -1;
+  const latestPause = Math.max(ownerPauseIndex, headlessPauseIndex);
+  const pauseIndex = latestPause > lastStepDone ? latestPause : -1;
   if (pauseIndex < 0) return null;
   const pause = activeAll[pauseIndex]!;
   const headlessDecision =
@@ -1913,10 +1933,13 @@ function waitingPause(
         (row) => row.type === "allowance-granted" && row.point === point && Number(row.value) > 0,
       );
   const reply =
-    typeof answer?.answer === "string" ? answer.answer.replace(/^[A-Z]\)[ \t]*/, "") : "";
+    typeof answer?.answer === "string" ? answer.answer.replace(/^[A-Z]\)[ \t]*/i, "") : "";
   return {
     workflow,
-    answered: answerIndex >= 0 && !/^Stop\b/.test(reply) && (reply.trim() !== "" || grant),
+    answered:
+      answerIndex >= 0 &&
+      !/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(reply) &&
+      (reply.trim() !== "" || grant),
     question: handoverText,
     handover,
   };
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 25ac7eaa3..90c225ea5 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -436,3 +436,4 @@
 {"schema":3,"ts":1798360258309,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":33,"lastConfirmed":1798360258309}
 {"schema":3,"ts":1798364366264,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"2b536da6d7290befc349a0d87a54cbf207bed7b0"},"recurrenceCount":20,"lastConfirmed":1798364366264}
 {"schema":3,"ts":1798366694203,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":34,"lastConfirmed":1798366694203}
+{"schema":3,"ts":1798372140240,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":35,"lastConfirmed":1798372140240}
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 07143bfa9..0252e4dc5 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1138,7 +1138,7 @@ async function handoverVerb(ctx) {
         writeParkedCommits(tree, workflow, rec);
     }
     if (question && fs.existsSync(statusAbs)) {
-        const activeRows = activeRunStatusRows(readStatusRows(statusAbs), workflow);
+        const activeRows = activeRunStatusRows(readStatusRowsLenient(statusAbs), workflow);
         const lastProgress = findLastIndex(activeRows, (row) => row.type === "step-done" ||
             row.type === "decision-counts" ||
             row.type === "owner-answer" ||
@@ -1216,8 +1216,8 @@ async function handoverVerb(ctx) {
             bodyFile: artifact,
         })
         : null;
-    const progress = fs.existsSync(statusAbs)
-        ? activeRunStatusRows(readStatusRows(statusAbs), workflow)
+    const progress = question && fs.existsSync(statusAbs)
+        ? activeRunStatusRows(readStatusRowsLenient(statusAbs), workflow)
             .filter((row) => row.type === "step-done" || row.type === "decision-counts")
             .at(-1)
         : undefined;
@@ -1316,6 +1316,25 @@ async function handoverVerb(ctx) {
     });
     return code;
 }
+function readStatusRowsLenient(file) {
+    if (!fs.existsSync(file))
+        return [];
+    const rows = [];
+    for (const line of fs.readFileSync(file, "utf-8").split("\n")) {
+        const trimmed = line.trim();
+        if (trimmed === "")
+            continue;
+        const parsed = parseJson(trimmed);
+        if (!parsed.ok)
+            continue;
+        if (typeof parsed.value !== "object" || parsed.value === null || Array.isArray(parsed.value))
+            continue;
+        const row = parsed.value;
+        if (typeof row.type === "string")
+            rows.push(row);
+    }
+    return rows;
+}
 function findLastIndex(items, predicate) {
     for (let i = items.length - 1; i >= 0; i -= 1) {
         if (predicate(items[i]))
@@ -1361,17 +1380,19 @@ function waitingPause(tree, file, fid, workflow, events) {
             if (row.why === "rerun")
                 return false;
             const item = items.find((i) => i.n === Number(row.q));
-            if (item === undefined || row.deferred || row.rejected)
+            if (item === undefined)
                 return false;
-            if (row.by === "owner" && row.assumed !== true)
-                return true;
+            if (row.by === "owner")
+                return row.assumed !== true || row.rejected === true;
             if (row.by === "worker") {
+                if (row.deferred || row.rejected)
+                    return false;
                 if (loop !== undefined && item.n === 1)
                     return false;
                 if (item.recommended === null)
                     return false;
                 const answer = optionAnswer(String(row.answer), item.options);
-                if (/^Stop\b/i.test(answer))
+                if (/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(answer))
                     return false;
                 const choice = answer.split(" — ")[0]?.trim() ?? "";
                 return (choice === item.recommended || (item.recommended === "Accept" && /^Accept\b/.test(choice)));
@@ -1381,18 +1402,21 @@ function waitingPause(tree, file, fid, workflow, events) {
             if (!(Number(row.step) >= 1 && Number(row.step) <= 6))
                 return false;
             const answer = optionAnswer(String(row.answer), item.options);
-            if (/^Stop\b/.test(answer))
-                return false;
             return whoMayAnswer(baseRead, decision.file, item, answer).by === "manager";
         });
-        const hasAuthorizedAnswer = permitted.some((row) => row.type === "decision-answer" && (row.by === "owner" || row.by === "manager"));
         const answeredItems = decisionItems(scoped(permitted), decision.file, workflow);
+        const isContinuation = (item) => item.decision !== null &&
+            !item.rejected &&
+            !item.deferred &&
+            !/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(item.decision);
+        const hasAuthorizedAnswer = answeredItems.some((item) => (item.by === "owner" || item.by === "manager") && isContinuation(item));
         const loopItem = loop !== undefined ? answeredItems.find((item) => item.n === 1) : undefined;
-        const loopSettled = /^Try again\b/.test(loopItem?.decision ?? "");
+        const loopSettled = loopItem !== undefined &&
+            isContinuation(loopItem) &&
+            /^Try again\b/i.test(loopItem.decision ?? "");
         const answered = hasAuthorizedAnswer &&
             answeredItems.length > 0 &&
-            (loopSettled ||
-                answeredItems.every((item) => item.decision !== null && !/^Stop\b/.test(item.decision)));
+            (loopSettled || answeredItems.every(isContinuation));
         const activeAll = activeRunStatusRows(allRows, workflow, { includeWorkflowless: true });
         const lastStepDone = findLastIndex(activeAll, (row) => row.workflow === workflow && row.type === "step-done");
         const actionPrefix = `${workflow}/${currentRun}/question-handover/`;
@@ -1424,12 +1448,9 @@ function waitingPause(tree, file, fid, workflow, events) {
         (row.workflow === workflow &&
             row.type === "decision-answer" &&
             row.by === "worker" &&
-            /^(?:[A-Z]\)[ \t]*)?Stop\b/.test(String(row.chose ?? row.answer ?? ""))));
-    const pauseIndex = ownerPauseIndex > lastStepDone
-        ? ownerPauseIndex
-        : headlessPauseIndex > lastStepDone
-            ? headlessPauseIndex
-            : -1;
+            /^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(String(row.chose ?? row.answer ?? ""))));
+    const latestPause = Math.max(ownerPauseIndex, headlessPauseIndex);
+    const pauseIndex = latestPause > lastStepDone ? latestPause : -1;
     if (pauseIndex < 0)
         return null;
     const pause = activeAll[pauseIndex];
@@ -1483,10 +1504,12 @@ function waitingPause(tree, file, fid, workflow, events) {
         after
             .slice(answerIndex + 1)
             .some((row) => row.type === "allowance-granted" && row.point === point && Number(row.value) > 0);
-    const reply = typeof answer?.answer === "string" ? answer.answer.replace(/^[A-Z]\)[ \t]*/, "") : "";
+    const reply = typeof answer?.answer === "string" ? answer.answer.replace(/^[A-Z]\)[ \t]*/i, "") : "";
     return {
         workflow,
-        answered: answerIndex >= 0 && !/^Stop\b/.test(reply) && (reply.trim() !== "" || grant),
+        answered: answerIndex >= 0 &&
+            !/^(?:[A-Z]\)[ \t]*)?Stop\b/i.test(reply) &&
+            (reply.trim() !== "" || grant),
         question: handoverText,
         handover,
     };
