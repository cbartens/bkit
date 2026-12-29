diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index afc187410..936c4016f 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -1061,6 +1061,62 @@ describe("fix-loop tier selection", () => {
       agent: verify.agent,
     });
   });
+
+  it("counters progress resets repeatTests after a clean holistic PASS that followed a red-gate rerun", async () => {
+    const holistic = tierLoops.find((item) => item.loop === "holistic")!;
+    const h = tierFixture(holistic);
+    h.check(2, ["pre-clean-other-a", "pre-clean-other-b"]);
+    h.fixed("normal");
+    // Real Step 10 writes build-plan-verify-holistic step-done first, then build-holistic-gate
+    // test-run rows for the same attempt (a red gate run followed by a passing gate rerun).
+    h.rows.push(
+      done("build", "build-plan-verify-holistic", h.at(), {
+        attempt: 99,
+        verdict: "PASS",
+        failures: 0,
+      }),
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-holistic-gate",
+        at: h.at(),
+        attempt: 99,
+        run: 1,
+        verdict: "FAIL",
+        exitCode: 1,
+        failures: 1,
+        scope: "unit",
+        log: "fixture.log",
+        failedTests: ["pre-clean-rerun-test"],
+      },
+      {
+        type: "test-run",
+        workflow: "build",
+        step: "build-holistic-gate",
+        at: h.at(),
+        attempt: 99,
+        run: 2,
+        verdict: "PASS",
+        exitCode: 0,
+        failures: 0,
+        scope: "unit",
+        log: "fixture.log",
+        failedTests: [],
+      },
+    );
+    h.save();
+    h.check(3, ["post-clean-a", "post-clean-b", "post-clean-c"]);
+    h.fixed("normal");
+    h.check(1, ["pre-clean-rerun-test"]);
+    const holisticRes = await h.progress();
+    expect(holisticRes.code, holisticRes.err).toBe(0);
+    expect(holisticRes.json).toMatchObject({
+      rowTrend: "closing",
+      repeatTests: [],
+      tier: "normal",
+      agent: holistic.agent,
+    });
+  });
 });
 
 describe("bkit counters derive", () => {
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index e36c4345f..68ee0a15d 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -1041,7 +1041,25 @@ export function loopTier(
         }
       }
       if (cleanIdx >= 0) {
-        repeatRows = activeRows.slice(cleanIdx + 1);
+        let cutIdx = cleanIdx;
+        if (lastClean.attempt !== undefined) {
+          for (let i = cleanIdx + 1; i < activeRows.length; i += 1) {
+            const r = activeRows[i];
+            if (
+              r &&
+              (r.type === "test-run" || r.type === "step-done") &&
+              r.step === testStep &&
+              (r.workflow === undefined || r.workflow === loop.workflow) &&
+              r.attempt === lastClean.attempt &&
+              (lastClean.group === undefined ||
+                (r.group === undefined && r.subPlan === undefined) ||
+                (r.group ?? r.subPlan) === lastClean.group)
+            ) {
+              cutIdx = i;
+            }
+          }
+        }
+        repeatRows = activeRows.slice(cutIdx + 1);
       }
     }
   }
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index e3566bdc4..95c59bc11 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -275,6 +275,210 @@ it("steps finish build-plan-tasks and build-plan-tests refuse --plan paths trave
 const readsMatchingTarget = (reads: string[], target: string) =>
   reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target);
 
+it("steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target", async () => {
+  const cwd = repo();
+  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-runplan-"));
+  try {
+    const planBody =
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+    const taskArtifact =
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n";
+    const outsidePlan = path.join(outside, "external-plan.md");
+    fs.writeFileSync(outsidePlan, planBody);
+    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/fid"), { recursive: true });
+    fs.symlinkSync(outsidePlan, path.join(cwd, "docs/plans/202612/fid-plan.md"));
+    const statusFile = "docs/plans/202612/logs/fid/status.jsonl";
+    write(
+      cwd,
+      statusFile,
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
+    );
+    write(cwd, "logs/tasks.md", taskArtifact);
+    git(cwd, "add", "logs/tasks.md");
+    git(cwd, "commit", "-qm", "fixture");
+
+    const outsideReal = fs.realpathSync(outsidePlan);
+    vi.mocked(fs.readFileSync).mockClear();
+    await run(cwd, [
+      "steps",
+      "finish",
+      `--file=${statusFile}`,
+      "--workflow=build",
+      "--step=build-plan-tasks",
+      "--agent=bkit-build-plan-tasks",
+      "--artifact=logs/tasks.md",
+      "--group=1",
+      "--attempt=1",
+      "--commit=none",
+    ]);
+    const symlinkReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+    expect(readsMatchingTarget(symlinkReads, outsideReal)).toEqual([]);
+
+    // Outside-checkout runPlanPath: logs/status.jsonl resolves runPlanPath to ../logs-plan.md.
+    const nestedRepo = path.join(outside, "repo");
+    fs.mkdirSync(nestedRepo, { recursive: true });
+    git(nestedRepo, "init", "-q");
+    git(nestedRepo, "config", "user.name", "test");
+    git(nestedRepo, "config", "user.email", "test@example.invalid");
+    const parentPlan = path.join(outside, "logs-plan.md");
+    fs.writeFileSync(parentPlan, planBody);
+    write(
+      nestedRepo,
+      "logs/status.jsonl",
+      `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
+    );
+    write(nestedRepo, "logs/tasks.md", taskArtifact);
+    git(nestedRepo, "add", "logs/tasks.md");
+    git(nestedRepo, "commit", "-qm", "fixture");
+
+    const parentPlanReal = fs.realpathSync(parentPlan);
+    vi.mocked(fs.readFileSync).mockClear();
+    await run(nestedRepo, [
+      "steps",
+      "finish",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-plan-tasks",
+      "--agent=bkit-build-plan-tasks",
+      "--artifact=logs/tasks.md",
+      "--group=1",
+      "--attempt=1",
+      "--commit=none",
+    ]);
+    const parentReads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+    expect(readsMatchingTarget(parentReads, parentPlanReal)).toEqual([]);
+  } finally {
+    fs.rmSync(outside, { recursive: true, force: true });
+  }
+});
+
+it("steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate", async () => {
+  const cwd = repo();
+  const outside = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-outside-codesteps-"));
+  try {
+    const planBody =
+      "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+    const outsidePlan = path.join(outside, "external-plan.md");
+    fs.writeFileSync(outsidePlan, planBody);
+    const traversal = path.relative(cwd, outsidePlan);
+    fs.symlinkSync(outsidePlan, path.join(cwd, "link-plan.md"));
+    fs.mkdirSync(path.join(cwd, "docs/plans/202612/logs/fid"), { recursive: true });
+    fs.symlinkSync(outsidePlan, path.join(cwd, "docs/plans/202612/fid-plan.md"));
+    write(
+      cwd,
+      "logs/tasks.md",
+      "Verdict: PASS\n\n<!-- verdict:end -->\n\n# Build Plan\n\n## Execution Log\n\nDONE — TASK 1: documented the result in README.md\n",
+    );
+    write(
+      cwd,
+      "logs/remediate.md",
+      "Verdict: PASS\nFixed: 1\n\n<!-- verdict:end -->\n\n# Plan Gaps\n\n## Remediation Log\n\nDONE — Gap 1: the fixture gap — fixed (src/a.ts)\n",
+    );
+    write(
+      cwd,
+      "package.json",
+      JSON.stringify({
+        scripts: {
+          "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+        },
+      }),
+    );
+    git(cwd, "add", "logs/tasks.md", "logs/remediate.md", "package.json");
+    git(cwd, "commit", "-qm", "fixture");
+
+    const nested = path.join(cwd, ".worktrees/child");
+    git(cwd, "worktree", "add", "-q", "-b", "feat/child-codesteps", nested);
+    const nestedPlan = path.join(nested, "plan.md");
+    fs.writeFileSync(nestedPlan, planBody);
+
+    const outsideReal = fs.realpathSync(outsidePlan);
+    const gitHeadReal = fs.realpathSync(path.join(cwd, ".git/HEAD"));
+    const nestedReal = fs.realpathSync(nestedPlan);
+
+    // 1. All CODE_STEPS without --plan must not read an escaping symlink at runPlanPath(statusAbs).
+    const codeSteps = [
+      {
+        step: "build-plan-tasks",
+        agent: "bkit-build-plan-tasks",
+        artifact: "logs/tasks.md",
+        flags: ["--group=1"],
+      },
+      {
+        step: "build-plan-gaps-remediate",
+        agent: "bkit-build-plan-gaps-remediate",
+        artifact: "logs/remediate.md",
+        flags: ["--group=1"],
+      },
+      {
+        step: "build-plan-gaps-remediate-holistic",
+        agent: "bkit-build-plan-gaps-remediate",
+        artifact: "logs/remediate.md",
+        flags: [],
+      },
+    ];
+    for (const item of codeSteps) {
+      const statusFile = "docs/plans/202612/logs/fid/status.jsonl";
+      write(
+        cwd,
+        statusFile,
+        `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-12-01T00:00:00Z" })}\n`,
+      );
+      vi.mocked(fs.readFileSync).mockClear();
+      await run(cwd, [
+        "steps",
+        "finish",
+        `--file=${statusFile}`,
+        "--workflow=build",
+        `--step=${item.step}`,
+        `--agent=${item.agent}`,
+        `--artifact=${item.artifact}`,
+        "--attempt=1",
+        "--commit=none",
+        ...item.flags,
+      ]);
+      const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+      expect(readsMatchingTarget(reads, outsideReal), `${item.step} runPlanPath symlink`).toEqual(
+        [],
+      );
+    }
+
+    // 2. Explicit uncontained --plan on gaps-remediate steps must exit 2 before bkit:generate and file reads.
+    for (const item of codeSteps.slice(1)) {
+      for (const [planArg, target] of [
+        [traversal, outsideReal],
+        ["link-plan.md", outsideReal],
+        [".git/HEAD", gitHeadReal],
+        [".worktrees/child/plan.md", nestedReal],
+      ] as const) {
+        const statusFile = `logs/status-${item.step}.jsonl`;
+        fs.rmSync(path.join(cwd, statusFile), { force: true });
+        fs.rmSync(path.join(cwd, "generated-marker"), { force: true });
+        vi.mocked(fs.readFileSync).mockClear();
+        const result = await run(cwd, [
+          "steps",
+          "finish",
+          `--file=${statusFile}`,
+          "--workflow=build",
+          `--step=${item.step}`,
+          `--agent=${item.agent}`,
+          `--artifact=${item.artifact}`,
+          `--plan=${planArg}`,
+          "--attempt=1",
+          "--commit=none",
+          ...item.flags,
+        ]);
+        const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+        expect(result.code, `${item.step} --plan=${planArg}: ${result.err}`).toBe(2);
+        expect(readsMatchingTarget(reads, target)).toEqual([]);
+        expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
+        expect(fs.existsSync(path.join(cwd, statusFile))).toBe(false);
+      }
+    }
+  } finally {
+    fs.rmSync(outside, { recursive: true, force: true });
+  }
+});
+
 it("steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout", async () => {
   const cwd = repo();
   const body =
@@ -407,8 +611,11 @@ function repo() {
   return cwd;
 }
 
-const write = (cwd: string, rel: string, body: string) =>
-  fs.writeFileSync(path.join(cwd, rel), body);
+const write = (cwd: string, rel: string, body: string) => {
+  const file = path.join(cwd, rel);
+  fs.mkdirSync(path.dirname(file), { recursive: true });
+  fs.writeFileSync(file, body);
+};
 
 async function run(cwd: string, argv: string[]) {
   const out: string[] = [];
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 32c5cf7d1..89fc13808 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -748,9 +748,18 @@ function stepProgress(cwd: string, r: StepRow, number?: number): string | undefi
   let groups: number[] = [];
   if (r.workflow === "build" && canonical !== null) {
     const [file] = planFiles(canonical[1]!, canonical[2]!, canonical[3]!);
+    let safeFile: string | undefined;
     if (file !== undefined) {
-      const text = readTextFile(file);
-      if (!text.ok) throw new CommandError(EXIT.USAGE, `progress plan ${file} is unreadable`);
+      try {
+        safeFile = containedPlanInput(cwd, file);
+      } catch (error) {
+        if (!(error instanceof CommandError)) throw error;
+        safeFile = undefined;
+      }
+    }
+    if (safeFile !== undefined) {
+      const text = readTextFile(safeFile);
+      if (!text.ok) throw new CommandError(EXIT.USAGE, `progress plan ${safeFile} is unreadable`);
       const plan = parsePlanBlocks(text.text);
       if (plan.errors.length > 0 || plan.fenceOpen !== undefined)
         throw new CommandError(
@@ -1557,12 +1566,8 @@ async function finish(ctx: RunContext): Promise<number> {
 
   if (
     workflow === "build" &&
-    [
-      "build-plan-verify",
-      "build-plan-verify-holistic",
-      "build-plan-tests",
-      "build-plan-tasks",
-    ].includes(step)
+    (CODE_STEPS.has(step) ||
+      ["build-plan-verify", "build-plan-verify-holistic", "build-plan-tests"].includes(step))
   ) {
     const planArg = str(f.plan);
     if (planArg !== undefined) containedPlanInput(ctx.cwd, planArg);
@@ -2400,10 +2405,22 @@ async function finish(ctx: RunContext): Promise<number> {
     const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
     const statusAbs = path.resolve(ctx.cwd, file);
     const planArg = str(f.plan);
-    const planFile =
-      planArg === undefined ? runPlanPath(statusAbs) : path.resolve(ctx.cwd, planArg);
-    if (planArg !== undefined) requirePlanFile({ planArg, planPath: planFile });
-    const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
+    let planFile: string | undefined;
+    if (planArg !== undefined) {
+      planFile = containedPlanInput(ctx.cwd, planArg);
+      requirePlanFile({ planArg, planPath: planFile });
+    } else {
+      try {
+        planFile = containedPlanInput(ctx.cwd, runPlanPath(statusAbs));
+      } catch (error) {
+        if (!(error instanceof CommandError)) throw error;
+        planFile = undefined;
+      }
+    }
+    const plan =
+      planFile !== undefined && fs.existsSync(planFile)
+        ? fs.readFileSync(planFile, "utf-8")
+        : undefined;
     const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
     const completed = execution?.ok ? doneTasks(execution.text) : [];
     const planBlocks = parsePlanBlocks(plan ?? "");
@@ -2441,14 +2458,17 @@ async function finish(ctx: RunContext): Promise<number> {
               task: changingTask,
               reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${isGitObjectSha(c.text) ? ` at blob ${c.text}` : ""}`,
             }));
-      const takeovers = addTakeoverTasks(
-        ctx.cwd,
-        planFile,
-        path.resolve(ctx.cwd, file),
-        entries,
-        ctx.log,
-        planCaps(top, "head"),
-      );
+      const takeovers =
+        planFile === undefined || entries.length === 0
+          ? []
+          : addTakeoverTasks(
+              ctx.cwd,
+              planFile,
+              path.resolve(ctx.cwd, file),
+              entries,
+              ctx.log,
+              planCaps(top, "head"),
+            );
       const contradicts = entries.map((e, i) => ({
         test: e.test,
         name: e.name,
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 292e1b4ec..4b9d19503 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -765,7 +765,23 @@ export function loopTier(file, cwd, loop, progress, group, sinceClean, gate) {
                 }
             }
             if (cleanIdx >= 0) {
-                repeatRows = activeRows.slice(cleanIdx + 1);
+                let cutIdx = cleanIdx;
+                if (lastClean.attempt !== undefined) {
+                    for (let i = cleanIdx + 1; i < activeRows.length; i += 1) {
+                        const r = activeRows[i];
+                        if (r &&
+                            (r.type === "test-run" || r.type === "step-done") &&
+                            r.step === testStep &&
+                            (r.workflow === undefined || r.workflow === loop.workflow) &&
+                            r.attempt === lastClean.attempt &&
+                            (lastClean.group === undefined ||
+                                (r.group === undefined && r.subPlan === undefined) ||
+                                (r.group ?? r.subPlan) === lastClean.group)) {
+                            cutIdx = i;
+                        }
+                    }
+                }
+                repeatRows = activeRows.slice(cutIdx + 1);
             }
         }
     }
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 4543e3817..aa4469496 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -581,10 +581,21 @@ function stepProgress(cwd, r, number) {
     let groups = [];
     if (r.workflow === "build" && canonical !== null) {
         const [file] = planFiles(canonical[1], canonical[2], canonical[3]);
+        let safeFile;
         if (file !== undefined) {
-            const text = readTextFile(file);
+            try {
+                safeFile = containedPlanInput(cwd, file);
+            }
+            catch (error) {
+                if (!(error instanceof CommandError))
+                    throw error;
+                safeFile = undefined;
+            }
+        }
+        if (safeFile !== undefined) {
+            const text = readTextFile(safeFile);
             if (!text.ok)
-                throw new CommandError(EXIT.USAGE, `progress plan ${file} is unreadable`);
+                throw new CommandError(EXIT.USAGE, `progress plan ${safeFile} is unreadable`);
             const plan = parsePlanBlocks(text.text);
             if (plan.errors.length > 0 || plan.fenceOpen !== undefined)
                 throw new CommandError(EXIT.USAGE, `invalid progress plan: ${plan.errors.map((e) => e.message).join("; ") || "unclosed code fence"}`);
@@ -1243,12 +1254,8 @@ async function finish(ctx) {
     const group = positiveInt(f.group, "group");
     const agents = list(f.agent);
     if (workflow === "build" &&
-        [
-            "build-plan-verify",
-            "build-plan-verify-holistic",
-            "build-plan-tests",
-            "build-plan-tasks",
-        ].includes(step)) {
+        (CODE_STEPS.has(step) ||
+            ["build-plan-verify", "build-plan-verify-holistic", "build-plan-tests"].includes(step))) {
         const planArg = str(f.plan);
         if (planArg !== undefined)
             containedPlanInput(ctx.cwd, planArg);
@@ -1981,10 +1988,24 @@ async function finish(ctx) {
         const top = git(ctx.cwd, ["rev-parse", "--show-toplevel"]) ?? ctx.cwd;
         const statusAbs = path.resolve(ctx.cwd, file);
         const planArg = str(f.plan);
-        const planFile = planArg === undefined ? runPlanPath(statusAbs) : path.resolve(ctx.cwd, planArg);
-        if (planArg !== undefined)
+        let planFile;
+        if (planArg !== undefined) {
+            planFile = containedPlanInput(ctx.cwd, planArg);
             requirePlanFile({ planArg, planPath: planFile });
-        const plan = fs.existsSync(planFile) ? fs.readFileSync(planFile, "utf-8") : undefined;
+        }
+        else {
+            try {
+                planFile = containedPlanInput(ctx.cwd, runPlanPath(statusAbs));
+            }
+            catch (error) {
+                if (!(error instanceof CommandError))
+                    throw error;
+                planFile = undefined;
+            }
+        }
+        const plan = planFile !== undefined && fs.existsSync(planFile)
+            ? fs.readFileSync(planFile, "utf-8")
+            : undefined;
         const execution = artifacts[0] ? readTextFile(path.resolve(ctx.cwd, artifacts[0])) : undefined;
         const completed = execution?.ok ? doneTasks(execution.text) : [];
         const planBlocks = parsePlanBlocks(plan ?? "");
@@ -2019,7 +2040,9 @@ async function finish(ctx) {
                     task: changingTask,
                     reason: `${step}${group === undefined ? "" : ` in group ${group}`} changed the recorded planned test from TASK ${c.task}${isGitObjectSha(c.text) ? ` at blob ${c.text}` : ""}`,
                 }));
-            const takeovers = addTakeoverTasks(ctx.cwd, planFile, path.resolve(ctx.cwd, file), entries, ctx.log, planCaps(top, "head"));
+            const takeovers = planFile === undefined || entries.length === 0
+                ? []
+                : addTakeoverTasks(ctx.cwd, planFile, path.resolve(ctx.cwd, file), entries, ctx.log, planCaps(top, "head"));
             const contradicts = entries.map((e, i) => ({
                 test: e.test,
                 name: e.name,
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f34f7dd60..eea3f07ac 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -982,3 +982,6 @@
 {"schema":3,"ts":1798362122798,"firstTs":1797462491380,"updates":2,"kind":"deferral","key":"1156-oos-plan-update-stub-verdict-header","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1156","https://github.com/cbartens/bkit/issues/1156","docs/plans/202612/1156-update-step-engine-plan.md","plan-update-stub-keeps-prior-verdict-header"],"status":"TRIAGED","reason":"scope-declared","category":"agentic","severity":"LOW","summary":"The open failure where bkit-plan-update seeds a later plan copy with the prior verdict header still in the body is in scope of #1156","description":"Task 7 of the #1156 plan adds --strip-header to the command that starts a new plan version."}
 {"schema":3,"ts":1798445458870,"firstTs":1798445458870,"updates":1,"kind":"deferral","key":"1192-feature-fix-loops-challenge-low-bkit-core-engine-commands-workflow-counters-ts-1565-5f2e170c","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1192-feature-fix-loops"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`counters progress --loop=verify` accepts missing `--group` and ungrouped `--loop` values accept extraneous `--group`, silently mixing groups or dropping all rounds","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:1565: `counters progress --loop=verify` accepts missing `--group` and ungrouped `--loop` values accept extraneous `--group`, silently mixing groups or dropping all rounds. Done when: `countersCommand.verbs.progress` in `.bkit/core/engine/commands/workflow/counters.ts` rejects `(loop.grouped === true) !== (group !== undefined)` with `EXIT.USAGE` (exit 2, matching `loops.ts:66`) whenever `--loop` is supplied.","source":".bkit/core/engine/commands/workflow/counters.ts:1565","status":"OPEN"}
 {"schema":3,"ts":1798445458871,"firstTs":1798445458871,"updates":1,"kind":"deferral","key":"1192-feature-fix-loops-challenge-low-bkit-core-engine-ledgers-status-ts-762-d8098c13","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1192-feature-fix-loops"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`bkit status row` accepts engine-owned `challenge-merge` rows, allowing spoofed or accidental writes to control `steps finish` resume trend telemetry","description":"LOW build challenge finding at .bkit/core/engine/ledgers/status.ts:762: `bkit status row` accepts engine-owned `challenge-merge` rows, allowing spoofed or accidental writes to control `steps finish` resume trend telemetry. Done when: `ENGINE_ROW_TYPES` in `.bkit/core/engine/ledgers/status.ts` includes `\"challenge-merge\"` and `.bkit/core/engine/commands/workflow/status.ts` maps it to `` `challenge merge` `` so `bkit status row --type=challenge-merge` exits 2 without modifying `status.jsonl`.","source":".bkit/core/engine/ledgers/status.ts:762","status":"OPEN"}
+{"schema":3,"ts":1798469932970,"firstTs":1798469932970,"updates":1,"kind":"deferral","key":"1192-feature-fix-loops-challenge-low-bkit-core-engine-commands-workflow-counters-ts-1591-5f2e170c","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1192-feature-fix-loops"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`counters progress --loop=verify` accepts missing `--group` and ungrouped `--loop` values accept extraneous `--group`, silently mixing groups or dropping all rounds","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/counters.ts:1591: `counters progress --loop=verify` accepts missing `--group` and ungrouped `--loop` values accept extraneous `--group`, silently mixing groups or dropping all rounds. Done when: `countersCommand.verbs.progress` in `.bkit/core/engine/commands/workflow/counters.ts` rejects `(loop.grouped === true) !== (group !== undefined)` with `EXIT.USAGE` (exit 2, matching `loops.ts:66`) whenever `--loop` is supplied.","source":".bkit/core/engine/commands/workflow/counters.ts:1591","status":"OPEN"}
+{"schema":3,"ts":1798469932974,"firstTs":1798469932974,"updates":1,"kind":"deferral","key":"1192-feature-fix-loops-challenge-low-bkit-core-engine-commands-workflow-steps-ts-2126-32991301","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1192-feature-fix-loops"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`steps finish` on `build-plan-tests` / `build-plan-tasks` crashes with uncaught `EISDIR` when `--plan` names a directory and leaks `--tier`/`--trend` when the plan path is absent or uncontained","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:2126: `steps finish` on `build-plan-tests` / `build-plan-tasks` crashes with uncaught `EISDIR` when `--plan` names a directory and leaks `--tier`/`--trend` when the plan path is absent or uncontained. Done when: `.bkit/core/engine/commands/workflow/steps.ts:2126` verifies `fs.statSync(planAbs, { throwIfNoEntry: false })?.isFile() === true` before reading `planAbs` (letting `requirePlanFile` reject directory `--plan` arguments with `EXIT.USAGE` exit 2 instead of uncaught `EISDIR`) and clears `rowTier` and `rowTrend` whenever `build-plan-tests` or `build-plan-tasks` cannot confirm a `Challenge round R findings` group from a readable contained plan file.","source":".bkit/core/engine/commands/workflow/steps.ts:2126","status":"OPEN"}
+{"schema":3,"ts":1798469932975,"firstTs":1798469932975,"updates":1,"kind":"deferral","key":"1192-feature-fix-loops-challenge-low-bkit-core-engine-render-hosts-ts-285-7b5ce0ef","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1192-feature-fix-loops"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`rewritePromptFrontmatter` uses `\\s*` instead of `[ \\t]*` on `name:`, `model:`, and `effort:` regexes, consuming the following frontmatter line when a key has an empty value","description":"LOW build challenge finding at .bkit/core/engine/render/hosts.ts:285: `rewritePromptFrontmatter` uses `\\s*` instead of `[ \\t]*` on `name:`, `model:`, and `effort:` regexes, consuming the following frontmatter line when a key has an empty value. Done when: `rewritePromptFrontmatter` in `.bkit/core/engine/render/hosts.ts` replaces `\\s*` with `[ \\t]*` on the `name:`, `model:`, and `effort:` regexes (matching `parseFrontmatter` at line 515) so empty-valued frontmatter keys never match across a newline and delete the next frontmatter field.","source":".bkit/core/engine/render/hosts.ts:285","status":"OPEN"}
