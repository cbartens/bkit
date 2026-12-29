diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index 05cb7f722..3b1eefef9 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -2475,4 +2475,223 @@ describe("bkit counters escalate and escalate grant", () => {
     expect(r.code).toBe(1);
     expect(r.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
   });
+
+  it("counters grant for escalate refuses a stale escalate owner-answer once a later non-escalate owner-pause has occurred", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+
+    const managerAnsweredLater = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "decision" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:04:00Z",
+        by: "manager",
+        answer: "Proceed",
+      },
+    ]);
+    const r1 = await run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${managerAnsweredLater}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+    expect(r1.code).toBe(1);
+    expect(r1.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    const unansweredLater = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "decision" },
+    ]);
+    const r2 = await run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${unansweredLater}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+    expect(r2.code).toBe(1);
+    expect(r2.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+  });
+
+  it("counters escalate keeps --file relative without leaking checkout root across linked worktrees", async () => {
+    const mainRoot = fs.realpathSync(
+      pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } }),
+    );
+    expect(spawnSync("git", ["init", "-q", "-b", "dev"], { cwd: mainRoot }).status).toBe(0);
+    expect(
+      spawnSync("git", ["config", "user.email", "test@example.com"], { cwd: mainRoot }).status,
+    ).toBe(0);
+    expect(spawnSync("git", ["config", "user.name", "Test"], { cwd: mainRoot }).status).toBe(0);
+    expect(spawnSync("git", ["add", "package.json"], { cwd: mainRoot }).status).toBe(0);
+    expect(spawnSync("git", ["commit", "-qm", "init"], { cwd: mainRoot }).status).toBe(0);
+
+    const wt = path.join(mainRoot, ".worktrees", "1188-wt");
+    expect(
+      spawnSync("git", ["worktree", "add", "-q", wt, "-b", "feat/1188-wt"], { cwd: mainRoot })
+        .status,
+    ).toBe(0);
+
+    const relStatus = "docs/plans/202612/logs/1188-wt/status.jsonl";
+    const mainStatus = path.join(mainRoot, ...relStatus.split("/"));
+    fs.mkdirSync(path.dirname(mainStatus), { recursive: true });
+    fs.writeFileSync(
+      mainStatus,
+      [
+        started("build", "2026-12-08T10:00:00Z"),
+        managerFix("build", "2026-12-08T10:01:00Z", "ep-1"),
+        { type: "owner-pause", workflow: "build", at: "2026-12-08T10:02:00Z", reason: "escalate" },
+        {
+          type: "owner-answer",
+          workflow: "build",
+          at: "2026-12-08T10:03:00Z",
+          by: "owner",
+          answer: "Grant",
+        },
+      ]
+        .map((r) => JSON.stringify(r))
+        .join("\n") + "\n",
+    );
+
+    const r = await escalate(mainStatus, "build", wt);
+    expect(r.code).toBe(1);
+    expect(r.json).toMatchObject({ allowed: false, route: "ask-owner" });
+
+    const grantCommand = String(r.json.grantCommand);
+    const question = String(r.json.question);
+    expect(grantCommand).toContain(`--file='../../${relStatus}'`);
+    expect(grantCommand).not.toContain(mainRoot);
+    expect(grantCommand).not.toContain(path.basename(mainRoot));
+    expect(question).not.toContain(mainRoot);
+    expect(question).not.toContain(path.basename(mainRoot));
+
+    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
+    expect(argv[0]).toBe("bkit");
+    const granted = await run(argv.slice(1), wt);
+    expect(granted.code, granted.err).toBe(0);
+    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
+  });
+
+  it("counters grant for escalate rejects grants after workflow-failed or after a later non-escalate owner-pause", async () => {
+    const cwd = pkgDir({ workflows: { build: { escalate: { ask: true, maxEscalate: 1 } } } });
+
+    const afterFailed = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Stop",
+      },
+      { type: "workflow-failed", workflow: "build", at: "2026-12-08T10:03:00Z" },
+    ]);
+    const rFailed = await run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${afterFailed}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+    expect(rFailed.code).toBe(1);
+    expect(rFailed.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    const afterDone = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+      { type: "workflow-done", workflow: "build", at: "2026-12-08T10:03:00Z" },
+    ]);
+    const rDone = await run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${afterDone}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+    expect(rDone.code).toBe(1);
+    expect(rDone.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+
+    const afterLaterPause = log([
+      started("build", "2026-12-08T10:00:00Z"),
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:01:00Z", reason: "escalate" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:02:00Z",
+        by: "owner",
+        answer: "Grant",
+      },
+      { type: "owner-pause", workflow: "build", at: "2026-12-08T10:03:00Z", reason: "decision" },
+      {
+        type: "owner-answer",
+        workflow: "build",
+        at: "2026-12-08T10:04:00Z",
+        by: "manager",
+        answer: "Proceed",
+      },
+    ]);
+    const rPause = await run(
+      [
+        "counters",
+        "grant",
+        "--name=ESCALATE",
+        "--value=1",
+        `--file=${afterLaterPause}`,
+        "--workflow=build",
+        "--point=build.escalate",
+      ],
+      cwd,
+    );
+    expect(rPause.code).toBe(1);
+    expect(rPause.json).toMatchObject({ granted: false, reason: "owner-answer-required" });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 86e26db61..f4a15032f 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -412,13 +412,21 @@ export function checkEscalateCap(o: {
 }
 
 /**
- * Whether the owner (never `by: "manager"`) answered an `owner-pause` (`reason: "escalate"`)
- * strictly after that pause and strictly after any prior `allowance-granted` row for `point`,
- * with no intervening non-escalate `owner-pause` for `workflow`.
+ * Whether the owner (never `by: "manager"`) answered the latest `owner-pause` (`reason: "escalate"`)
+ * in an open active run, strictly after that pause and strictly after any prior `allowance-granted`
+ * row for `point`, with no subsequent `owner-pause` or terminal workflow row.
  */
 function continuedByOwnerEscalate(file: string, workflow: string, point: EscalatePoint): boolean {
   const rows = readStatusRows(file);
   const run = activeRunStatusRows(rows, workflow);
+  if (
+    run.some(
+      (r) =>
+        (r.type === "workflow-failed" || r.type === "workflow-done") && r.workflow === workflow,
+    )
+  ) {
+    return false;
+  }
   const lastGrant = lastIndex(
     run,
     (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point,
@@ -431,16 +439,10 @@ function continuedByOwnerEscalate(file: string, workflow: string, point: Escalat
       (r.by === undefined || r.by === "owner"),
   );
   if (lastOwnerAnswer <= lastGrant) return false;
-  const lastEscalatePause = lastIndex(
-    run,
-    (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate",
-  );
-  if (lastEscalatePause <= lastGrant || lastOwnerAnswer <= lastEscalatePause) return false;
-  const precedingPause = lastIndex(
-    run.slice(0, lastOwnerAnswer),
-    (r) => r.type === "owner-pause" && r.workflow === workflow,
+  const lastPause = lastIndex(run, (r) => r.type === "owner-pause" && r.workflow === workflow);
+  return (
+    lastPause > lastGrant && run[lastPause]?.reason === "escalate" && lastOwnerAnswer > lastPause
   );
-  return precedingPause > lastGrant && run[precedingPause]?.reason === "escalate";
 }
 
 /** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index ffcc72e4b..1db425dbc 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -3161,6 +3161,189 @@ describe("bkit workflows close", () => {
       ],
     });
   });
+
+  it("workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds", async () => {
+    // 1. Positive timezone offset in Run 1 (11:00+02:00 = 09:00Z) must not beat Run 2 (10:00Z).
+    const cwdOffset = closable("build");
+    const baseOffset = git(cwdOffset, "rev-parse", "HEAD~1");
+    const statusOffset = path.join(cwdOffset, `${REL}/status.jsonl`);
+    write(
+      cwdOffset,
+      `${REL}/status.jsonl`,
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-08T11:00:00+02:00",
+          parentSha: baseOffset,
+        },
+        {
+          type: "directed-fix",
+          workflow: "build",
+          at: "2026-12-08T09:30:00Z",
+          by: "manager",
+          words: 40,
+          episode: "ep-run1-offset",
+          step: "build-group-gate",
+          attempt: 1,
+          why: "run 1 unstick",
+          commit: "1111111",
+          files: ["src/run1.ts"],
+          fix: "run 1 fix",
+          resume: "build-group-gate",
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          redTest: "src/run1.test.ts",
+        },
+        { type: "workflow-failed", workflow: "build", at: "2026-12-08T09:45:00Z" },
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-08T10:00:00Z",
+          parentSha: baseOffset,
+        },
+        {
+          type: "directed-fix",
+          workflow: "build",
+          at: "2026-12-08T10:05:00Z",
+          by: "manager",
+          words: 45,
+          episode: "ep-run2-utc",
+          step: "build-group-gate",
+          attempt: 1,
+          why: "run 2 unstick",
+          commit: "2222222",
+          files: ["src/run2.ts"],
+          fix: "run 2 fix",
+          resume: "build-group-gate",
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          redTest: "src/run2.test.ts",
+        },
+      ]),
+    );
+
+    const sumOffset = await run(cwdOffset, [
+      "workflows",
+      "summary",
+      "--workflow=build",
+      `--file=${statusOffset}`,
+    ]);
+    expect(sumOffset.code, sumOffset.err).toBe(0);
+    const mdOffset = fs.readFileSync(path.join(cwdOffset, sumOffset.json.file as string), "utf-8");
+    expect(mdOffset).toContain("## Manager Unsticks");
+    const sectionOffset = mdOffset.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
+    expect(sectionOffset).toContain("Episodes: 1 (1 commit row).");
+    expect(sectionOffset).toContain("`ep-run2-utc`");
+    expect(sectionOffset).not.toContain("`ep-run1-offset`");
+
+    const closeOffset = await run(cwdOffset, wf("close", "build"));
+    expect(closeOffset.code, closeOffset.err).toBe(0);
+    const outcomeOffset = writtenOutcome(cwdOffset);
+    expect(validate(outcomeOffset)).toEqual({ ok: true });
+    expect(outcomeOffset?.unsticks).toEqual({
+      episodes: 1,
+      rows: 1,
+      list: [
+        {
+          episode: "ep-run2-utc",
+          commits: 1,
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+        },
+      ],
+    });
+
+    // 2. Whole-second Run 1 (10:00:00Z) must not beat later fractional-second Run 2 (10:00:00.500Z).
+    const cwdFrac = closable("build");
+    const baseFrac = git(cwdFrac, "rev-parse", "HEAD~1");
+    const statusFrac = path.join(cwdFrac, `${REL}/status.jsonl`);
+    write(
+      cwdFrac,
+      `${REL}/status.jsonl`,
+      jsonl([
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-08T10:00:00Z",
+          parentSha: baseFrac,
+        },
+        {
+          type: "directed-fix",
+          workflow: "build",
+          at: "2026-12-08T10:00:00.100Z",
+          by: "manager",
+          words: 40,
+          episode: "ep-run1-whole",
+          step: "build-group-gate",
+          attempt: 1,
+          why: "run 1 unstick",
+          commit: "3333333",
+          files: ["src/whole.ts"],
+          fix: "whole fix",
+          resume: "build-group-gate",
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          redTest: "src/whole.test.ts",
+        },
+        { type: "workflow-failed", workflow: "build", at: "2026-12-08T10:00:00.200Z" },
+        {
+          type: "workflow-started",
+          workflow: "build",
+          at: "2026-12-08T10:00:00.500Z",
+          parentSha: baseFrac,
+        },
+        {
+          type: "directed-fix",
+          workflow: "build",
+          at: "2026-12-08T10:00:01Z",
+          by: "manager",
+          words: 45,
+          episode: "ep-run2-frac",
+          step: "build-group-gate",
+          attempt: 1,
+          why: "run 2 unstick",
+          commit: "4444444",
+          files: ["src/frac.ts"],
+          fix: "frac fix",
+          resume: "build-group-gate",
+          effortBefore: "medium",
+          effortAfter: "high",
+          modelBefore: "claude-opus-4-7",
+          modelAfter: "claude-opus-4-7",
+          redTest: "src/frac.test.ts",
+        },
+      ]),
+    );
+
+    const sumFrac = await run(cwdFrac, [
+      "workflows",
+      "summary",
+      "--workflow=build",
+      `--file=${statusFrac}`,
+    ]);
+    expect(sumFrac.code, sumFrac.err).toBe(0);
+    const mdFrac = fs.readFileSync(path.join(cwdFrac, sumFrac.json.file as string), "utf-8");
+    const sectionFrac = mdFrac.split("## Manager Unsticks")[1]!.split("\n## ")[0]!;
+    expect(sectionFrac).toContain("Episodes: 1 (1 commit row).");
+    expect(sectionFrac).toContain("`ep-run2-frac`");
+    expect(sectionFrac).not.toContain("`ep-run1-whole`");
+
+    const closeFrac = await run(cwdFrac, wf("close", "build"));
+    expect(closeFrac.code, closeFrac.err).toBe(0);
+    const outcomeFrac = writtenOutcome(cwdFrac);
+    expect(validate(outcomeFrac)).toEqual({ ok: true });
+    const unsticksFrac = outcomeFrac?.unsticks as { list: Array<{ episode: string }> } | undefined;
+    expect(unsticksFrac?.list.map((e) => e.episode)).toEqual(["ep-run2-frac"]);
+  });
 });
 
 // ---------------------------------------------------------------------------
@@ -6816,4 +6999,59 @@ describe("bkit workflows start & fail — manager escalate limits and Failure Pa
       expect.objectContaining({ type: "allowance-granted", point: "build.escalate" }),
     );
   });
+
+  it("workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout", async () => {
+    const cwd = repo();
+    const wt = path.join(cwd, ".worktrees", FID);
+    git(cwd, "worktree", "add", "-q", wt, "-b", `feat/${FID}`);
+    setEscalate(cwd, "build", { ask: true, maxEscalate: 1 });
+    setEscalate(wt, "build", { ask: true, maxEscalate: 1 });
+
+    // Start the workflow in the main checkout so status.jsonl lives in cwd even though .worktrees/{FID} exists.
+    const started = await run(cwd, wf("start", "build", `--month=${M}`));
+    expect(started.code, started.err).toBe(0);
+    expect(started.json.file).toBe(statusOf(cwd));
+    const lock = started.json.lock as { token: string; path: string };
+    appendManagerFix(cwd, "build", "ep-1");
+    markManaged(cwd);
+
+    const atCap = await run(
+      cwd,
+      wf("fail", "build", `--month=${M}`, `--token=${lock.token}`, "--next-step=/bkit-debug 12"),
+    );
+    expect(atCap.code, atCap.err).toBe(8);
+    expect(atCap.json).toMatchObject({
+      handoff: "owner",
+      route: "ask-owner",
+      used: 1,
+      max: 1,
+      remaining: 0,
+    });
+
+    const grantCommand = String(atCap.json.grantCommand);
+    const question = String(atCap.json.question);
+    const expectedRel = `${REL}/status.jsonl`;
+    expect(grantCommand).toContain(`--file='${expectedRel}'`);
+    expect(grantCommand).not.toContain(cwd);
+    expect(grantCommand).not.toContain(path.basename(cwd));
+    expect(question).not.toContain(cwd);
+    expect(question).not.toContain(path.basename(cwd));
+
+    const tPause = new Date(Date.now() + 2_000).toISOString();
+    const tAnswer = new Date(Date.now() + 3_000).toISOString();
+    fs.appendFileSync(
+      statusOf(cwd),
+      `${JSON.stringify({ type: "owner-pause", workflow: "build", at: tPause, reason: "escalate" })}\n${JSON.stringify({ type: "owner-answer", workflow: "build", at: tAnswer, by: "owner", answer: "Grant" })}\n`,
+    );
+
+    const parsed = spawnSync("/bin/sh", ["-c", `printf '%s\\0' ${grantCommand}`], {
+      encoding: "utf-8",
+    });
+    expect(parsed.status).toBe(0);
+    const argv = parsed.stdout.split("\0").filter((t) => t !== "");
+    expect(argv[0]).toBe("bkit");
+    const granted = await runCounters(cwd, argv.slice(1));
+    expect(granted.code, granted.err).toBe(0);
+    expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 309b55ad4..be8c30534 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -36,6 +36,7 @@ import {
   statusTimestamp,
   type StatusEvent,
   type StatusRow,
+  tsCompare,
   withTargetLock,
 } from "../../ledgers/status.js";
 import {
@@ -1415,11 +1416,11 @@ function coverage(tree: string): Record<string, CoverageStats> | undefined {
   return Object.keys(out).length ? out : undefined;
 }
 
-/** Last row of `type` for `workflow`, in `at` order (a union merge may interleave lines). */
+/** Last row of `type` for `workflow`, in chronological `at` order (a union merge may interleave lines). */
 function lastOfType(events: StatusEvent[], type: string, workflow: string) {
   return events
     .filter((e) => e.type === type && e.workflow === workflow)
-    .sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0))
+    .sort((a, b) => tsCompare(a.at, b.at))
     .at(-1) as (StatusEvent & Record<string, unknown>) | undefined;
 }
 
diff --git a/.bkit/core/engine/ledgers/status.test.ts b/.bkit/core/engine/ledgers/status.test.ts
index f0287a057..65965168c 100644
--- a/.bkit/core/engine/ledgers/status.test.ts
+++ b/.bkit/core/engine/ledgers/status.test.ts
@@ -7,6 +7,7 @@ import { describe, expect, it } from "vitest";
 
 import {
   type StatusEvent,
+  type StatusRow,
   actionHash,
   actionHistory,
   actionKey,
@@ -1240,4 +1241,36 @@ describe("directed status rows", () => {
     const fixCommits = active.filter((r) => r.type === "directed-fix").map((r) => r.commit);
     expect(fixCommits).toEqual(["aaa1111", "bbb2222"]);
   });
+
+  it("activeRunStatusRows excludes prior-run rows that share the exact whole-second timestamp of a later workflow-started", () => {
+    const sameSecond = "2026-12-08T10:00:00Z";
+    const rows: StatusRow[] = [
+      { type: "workflow-started", workflow: "build", at: sameSecond },
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: sameSecond,
+        ...validManagerFix,
+        episode: "ep-run1",
+        commit: "aaa1111",
+      },
+      { type: "workflow-failed", workflow: "build", at: sameSecond },
+      { type: "workflow-started", workflow: "build", at: sameSecond },
+      {
+        type: "directed-fix",
+        workflow: "build",
+        at: sameSecond,
+        ...validManagerFix,
+        episode: "ep-run2",
+        commit: "bbb2222",
+      },
+    ];
+
+    const active = activeRunStatusRows(rows, "build");
+    expect(active.some((r) => r.episode === "ep-run1")).toBe(false);
+    expect(active.some((r) => r.type === "workflow-failed")).toBe(false);
+    expect(active.filter((r) => r.type === "directed-fix").map((r) => r.episode)).toEqual([
+      "ep-run2",
+    ]);
+  });
 });
diff --git a/.bkit/core/engine/ledgers/status.ts b/.bkit/core/engine/ledgers/status.ts
index 5be4ff716..5a0eb80a5 100644
--- a/.bkit/core/engine/ledgers/status.ts
+++ b/.bkit/core/engine/ledgers/status.ts
@@ -627,7 +627,11 @@ export function activeRunStatusRows(
       : rows.filter((r, idx) => {
           if (!matchesWorkflow(r)) return false;
           const rowMs = typeof r.at === "string" ? Date.parse(r.at) : Number.NaN;
-          if (Number.isFinite(rowMs) && Number.isFinite(startMs)) return rowMs >= startMs;
+          if (Number.isFinite(rowMs) && Number.isFinite(startMs)) {
+            if (rowMs > startMs) return true;
+            if (rowMs < startMs) return false;
+            return startedIdx < 0 || idx >= startedIdx;
+          }
           return startedIdx >= 0 && idx > startedIdx;
         });
   return dedupeStatusRows(scoped.sort((a, b) => tsCompare(a.at, b.at)));
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index fba957da4..cc9ce45b9 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -160,3 +160,4 @@
 {"schema":3,"ts":1797390057595,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":23,"lastConfirmed":1797390057595}
 {"schema":3,"ts":1797420331145,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":17,"lastConfirmed":1797420331145}
 {"schema":3,"ts":1797432295619,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":11,"lastConfirmed":1797432295619}
+{"schema":3,"ts":1797436507773,"kind":"friction","key":"steps-finish/build-plan-gaps-remediate","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"a code step edited a planned test case","description":"`bkit steps finish` refused build-plan-gaps-remediate with exit 11: `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` \"wrapper long options, env -S variants, bare env -, and eval -- enforce deny, ask, and private-key tiers across all five hosts\" changed after the group's red; the step reruns.","source":"orchestrator","status":"OPEN","run":{"parentSha":"674d55940ec3c21ee0ae0c1f68a5d050efaaef90"},"recurrenceCount":12,"lastConfirmed":1797436507773}
diff --git a/DETAILS.md b/DETAILS.md
index 16e20c4fd..8eeb01282 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -357,7 +357,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|593| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|595| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|492| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index a21f7e561..97f894346 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -275,24 +275,24 @@ export function checkEscalateCap(o) {
     };
 }
 /**
- * Whether the owner (never `by: "manager"`) answered an `owner-pause` (`reason: "escalate"`)
- * strictly after that pause and strictly after any prior `allowance-granted` row for `point`,
- * with no intervening non-escalate `owner-pause` for `workflow`.
+ * Whether the owner (never `by: "manager"`) answered the latest `owner-pause` (`reason: "escalate"`)
+ * in an open active run, strictly after that pause and strictly after any prior `allowance-granted`
+ * row for `point`, with no subsequent `owner-pause` or terminal workflow row.
  */
 function continuedByOwnerEscalate(file, workflow, point) {
     const rows = readStatusRows(file);
     const run = activeRunStatusRows(rows, workflow);
+    if (run.some((r) => (r.type === "workflow-failed" || r.type === "workflow-done") && r.workflow === workflow)) {
+        return false;
+    }
     const lastGrant = lastIndex(run, (r) => r.type === ALLOWANCE_ROW && r.workflow === workflow && r.point === point);
     const lastOwnerAnswer = lastIndex(run, (r) => r.type === "owner-answer" &&
         r.workflow === workflow &&
         (r.by === undefined || r.by === "owner"));
     if (lastOwnerAnswer <= lastGrant)
         return false;
-    const lastEscalatePause = lastIndex(run, (r) => r.type === "owner-pause" && r.workflow === workflow && r.reason === "escalate");
-    if (lastEscalatePause <= lastGrant || lastOwnerAnswer <= lastEscalatePause)
-        return false;
-    const precedingPause = lastIndex(run.slice(0, lastOwnerAnswer), (r) => r.type === "owner-pause" && r.workflow === workflow);
-    return precedingPause > lastGrant && run[precedingPause]?.reason === "escalate";
+    const lastPause = lastIndex(run, (r) => r.type === "owner-pause" && r.workflow === workflow);
+    return (lastPause > lastGrant && run[lastPause]?.reason === "escalate" && lastOwnerAnswer > lastPause);
 }
 /** Rows of `type` in `workflow`'s active run (since its last workflow-started row). */
 function typedRowCount(file, workflow, type) {
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index ede98e732..6bd21075f 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -22,7 +22,7 @@
 import * as fs from "node:fs";
 import * as os from "node:os";
 import * as path from "node:path";
-import { activeRunStatusRows, appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, managerUnstickEpisodes, runNumber, runOrStepField, statusTimestamp, withTargetLock, } from "../../ledgers/status.js";
+import { activeRunStatusRows, appendLine, DECISION_LEDGER_APPEND_ROW, fold, lastRun, managerUnstickEpisodes, runNumber, runOrStepField, statusTimestamp, tsCompare, withTargetLock, } from "../../ledgers/status.js";
 import { compareTs, foldFrom, normalize, resolveRepoSlug, workflowTelemetry, } from "../../ledgers/telemetry.js";
 import { isAdvisorySuppressed } from "../../checks/after/suppression.js";
 import { listUnfilledProjectDocs } from "../../checks/after/tools.js";
@@ -1131,11 +1131,11 @@ function coverage(tree) {
     }
     return Object.keys(out).length ? out : undefined;
 }
-/** Last row of `type` for `workflow`, in `at` order (a union merge may interleave lines). */
+/** Last row of `type` for `workflow`, in chronological `at` order (a union merge may interleave lines). */
 function lastOfType(events, type, workflow) {
     return events
         .filter((e) => e.type === type && e.workflow === workflow)
-        .sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0))
+        .sort((a, b) => tsCompare(a.at, b.at))
         .at(-1);
 }
 /** Append the close's stats rows; best-effort, so a refused row or a bad path is logged and never fails the close. */
diff --git a/dist/ledgers/status.js b/dist/ledgers/status.js
index a86892c07..2081eb585 100644
--- a/dist/ledgers/status.js
+++ b/dist/ledgers/status.js
@@ -472,8 +472,13 @@ export function activeRunStatusRows(rows, workflow, opts) {
             if (!matchesWorkflow(r))
                 return false;
             const rowMs = typeof r.at === "string" ? Date.parse(r.at) : Number.NaN;
-            if (Number.isFinite(rowMs) && Number.isFinite(startMs))
-                return rowMs >= startMs;
+            if (Number.isFinite(rowMs) && Number.isFinite(startMs)) {
+                if (rowMs > startMs)
+                    return true;
+                if (rowMs < startMs)
+                    return false;
+                return startedIdx < 0 || idx >= startedIdx;
+            }
             return startedIdx >= 0 && idx > startedIdx;
         });
     return dedupeStatusRows(scoped.sort((a, b) => tsCompare(a.at, b.at)));
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 074a9aa08..151e9fd45 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -135,7 +135,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>193 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>183 symbols · 4 files"]
-  n_bkit_core_engine_commands -->|593| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|595| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|492| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|202| n_bkit_core_engine_shared
@@ -370,12 +370,12 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|34| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tests_base -->|33| n_bkit_core_engine_commands_workflow_junit
+  n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|33| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_issues -->|32| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_workflows -->|32| n_bkit_core_engine_commands_workflow_run_facts
   n_bkit_core_engine_commands_workflow_counters -->|31| n_bkit_core_engine_commands_workflow_status
-  n_bkit_core_engine_commands_workflow_workflows -->|31| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_branches -->|30| n_bkit_core_engine_commands_workflow_worktrees
   n_bkit_core_engine_commands_workflow_runs -->|30| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_status -->|28| n_bkit_core_engine_commands_lib
