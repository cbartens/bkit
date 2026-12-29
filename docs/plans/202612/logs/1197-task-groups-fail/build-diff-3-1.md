diff --git a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
index 836a7ebfe..a34d62915 100644
--- a/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
+++ b/.bkit/core/engine/audits/repo/agent-text-ceiling.test.ts
@@ -642,6 +642,29 @@ describe("bkit-text-ceiling lower on the staged text", () => {
     expect(r.out).toContain("still unmerged");
     expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
   });
+
+  it("lower --worktree refuses before counting while a prompt file is unmerged", () => {
+    const fx = makeFixture({ "a.md": 10 }, { "p1.md": 30 });
+    const git = gitIn(fx);
+    expect(git("init", "-q", "-b", "main").status).toBe(0);
+    expect(git("add", "-A").status).toBe(0);
+    expect(git("commit", "-q", "-m", "baseline").status).toBe(0);
+    expect(git("branch", "b").status).toBe(0);
+    fs.writeFileSync(promptFile(fx, "p1.md"), "alpha beta\n");
+    expect(git("commit", "-q", "-am", "main side").status).toBe(0);
+    expect(git("checkout", "-q", "b").status).toBe(0);
+    fs.writeFileSync(promptFile(fx, "p1.md"), "gamma delta\n");
+    expect(git("commit", "-q", "-am", "b side").status).toBe(0);
+    expect(git("checkout", "-q", "main").status).toBe(0);
+    expect(git("merge", "-q", "--no-edit", "b").status).not.toBe(0);
+    const unmerged = git("diff", "--name-only", "--diff-filter=U").out.trim().split("\n");
+    expect(unmerged).toEqual([`${P}/p1.md`]);
+    const before = fs.readFileSync(fx.record);
+    const r = run(["lower", "--worktree"], fx);
+    expect(r.status).toBe(1);
+    expect(r.out).toContain("still unmerged");
+    expect(fs.readFileSync(fx.record).equals(before)).toBe(true);
+  });
 });
 
 describe("bkit-text-ceiling missing folders and a broken record", () => {
diff --git a/.bkit/core/engine/audits/repo/package-json.test.ts b/.bkit/core/engine/audits/repo/package-json.test.ts
index adefe3cd2..e2c367acc 100644
--- a/.bkit/core/engine/audits/repo/package-json.test.ts
+++ b/.bkit/core/engine/audits/repo/package-json.test.ts
@@ -87,6 +87,19 @@ describe("package.json manifest invariants (BAR-138)", () => {
     expect(calls.some((line) => line.startsWith("bkit:graph:refresh"))).toBe(false);
     expect(result.stdout + result.stderr).toMatch(/graphify missing.*skipping/i);
   });
+
+  it("bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist", () => {
+    const { result, calls } = generationFixture(false, false);
+    expect(result.status, result.stdout + result.stderr).toBe(0);
+    const prettierCore = calls.findLastIndex((line) =>
+      /(?:prettier.*--write|^--write).*\.bkit\/core(?:\s|$)|^format$/.test(line),
+    );
+    const lastBuild = calls.lastIndexOf("build");
+    const upgrade = calls.findIndex((line) => line.startsWith("bkit upgrade"));
+    expect(prettierCore, calls.join("\n")).toBeGreaterThanOrEqual(0);
+    expect(lastBuild, calls.join("\n")).toBeGreaterThan(prettierCore);
+    expect(upgrade, calls.join("\n")).toBeGreaterThan(prettierCore);
+  });
   it("bkit's root package.json wraps every test-running bkit:gate script in the tests lock", () => {
     const manifest = JSON.parse(fs.readFileSync(path.resolve("package.json"), "utf-8")) as {
       scripts: Record<string, string>;
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 676a111ef..cd4990279 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -3388,6 +3388,68 @@ describe("bkit steps finish — the tests step touches only tests, the code step
     expect(result.err).toMatch(/graph|refresh/i);
     expect(git(failed.cwd, "rev-parse", "HEAD")).toBe(failed.head);
   });
+
+  it("steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15", async () => {
+    const stray = graphFinishFixture();
+    const strayGate = path.join(stray.bin, "stray-once");
+    fs.writeFileSync(strayGate, "1");
+    write(
+      stray.cwd,
+      "refresh.sh",
+      [
+        "printf 'new capabilities\\n' > docs/capabilities.md",
+        "printf 'new details\\n' > DETAILS.md",
+        `if [ -f '${strayGate}' ]; then printf 'unexpected\\n' > unexpected.txt; fi`,
+        "",
+      ].join("\n"),
+    );
+    git(stray.cwd, "add", "refresh.sh");
+    git(stray.cwd, "commit", "-qm", "stray once");
+    const strayFirst = await stray.finish();
+    expect(strayFirst.code).not.toBe(0);
+    expect(strayFirst.err).toContain("unexpected.txt");
+    expect(fs.readFileSync(path.join(stray.cwd, "docs/capabilities.md"), "utf-8")).toBe(
+      "old capabilities\n",
+    );
+    expect(fs.readFileSync(path.join(stray.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
+    fs.rmSync(path.join(stray.cwd, "unexpected.txt"), { force: true });
+    fs.rmSync(strayGate, { force: true });
+    const strayRetry = await stray.finish();
+    expect(strayRetry.code, strayRetry.err).toBe(0);
+    expect(git(stray.cwd, "show", "HEAD:docs/capabilities.md")).toBe("new capabilities");
+    expect(git(stray.cwd, "show", "HEAD:DETAILS.md")).toBe("new details");
+
+    const hooked = graphFinishFixture();
+    const hookGate = path.join(hooked.bin, "fail-hook-once");
+    fs.writeFileSync(hookGate, "1");
+    write(
+      hooked.cwd,
+      ".git/hooks/pre-commit",
+      [
+        "#!/bin/sh",
+        `if [ -f '${hookGate}' ]; then rm -f '${hookGate}'; echo 'hook failed once' >&2; exit 1; fi`,
+        "exit 0",
+        "",
+      ].join("\n"),
+    );
+    fs.chmodSync(path.join(hooked.cwd, ".git/hooks/pre-commit"), 0o755);
+    const hookFirst = await hooked.finish();
+    expect(hookFirst.code).toBe(8);
+    expect(fs.readFileSync(path.join(hooked.cwd, "docs/capabilities.md"), "utf-8")).toBe(
+      "old capabilities\n",
+    );
+    expect(fs.readFileSync(path.join(hooked.cwd, "DETAILS.md"), "utf-8")).toBe("old details\n");
+    const hookRetry = await hooked.finish();
+    expect(hookRetry.code, hookRetry.err).toBe(0);
+    expect(git(hooked.cwd, "show", "HEAD:docs/capabilities.md")).toBe("new capabilities");
+    expect(git(hooked.cwd, "show", "HEAD:DETAILS.md")).toBe("new details");
+
+    const handEdited = graphFinishFixture();
+    write(handEdited.cwd, "docs/capabilities.md", "hand edit\n");
+    const refused = await handEdited.finish();
+    expect(refused.code).toBe(EXIT_SOURCE_TOUCHED);
+    expect(handEdited.calls()).toEqual([]);
+  });
   /** The group's build-tests-red row, naming the planned test at its committed blob. */
   const redRow = (cwd: string, extra: Record<string, unknown> = {}) =>
     fs.appendFileSync(
@@ -5735,6 +5797,50 @@ describe("bkit steps finish — a build code step makes the generated output cur
     }
   });
 
+  it("steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes", async () => {
+    const cases: Array<[string, string]> = [
+      ["null", "printf 'null\\n' > package.json"],
+      ["array", "printf '[]\\n' > package.json"],
+      ["string", "printf '\"text\"\\n' > package.json"],
+      ["deleted", "rm -f package.json"],
+    ];
+    const shapes: Array<[string, Record<string, unknown>]> = [
+      ["no-workflows", {}],
+      ["with-workflows", { bkit: { workflows: { plan: { tasks: 5 } } } }],
+    ];
+    for (const [kind, cmd] of cases) {
+      for (const [shapeName, bkit] of shapes) {
+        const label = `${kind}/${shapeName}`;
+        const cwd = stale(cmd, "#!/bin/sh\nexit 0\n");
+        const pkg = JSON.parse(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"));
+        Object.assign(pkg, bkit);
+        write(cwd, "package.json", JSON.stringify(pkg) + "\n");
+        git(cwd, "add", "package.json");
+        git(cwd, "commit", "-qm", "package shape");
+        const beforeBytes = fs.readFileSync(path.join(cwd, "package.json"), "utf-8");
+        const head = git(cwd, "rev-parse", "HEAD");
+        vi.stubEnv("BKIT_ENGINE_JOURNAL", "on");
+        let result: Awaited<ReturnType<typeof run>>;
+        try {
+          result = await run(cwd, EXECUTE);
+        } finally {
+          vi.unstubAllEnvs();
+        }
+        expect(result.code, `${label}: ${result.err}`).toBe(1);
+        expect(result.err, label).not.toContain("changed bkit.workflows");
+        expect(result.err, label).toMatch(
+          /package\.json.*(malformed|missing|object|deleted|invalid|JSON)|(malformed|missing|deleted).*package\.json/i,
+        );
+        expect(git(cwd, "rev-parse", "HEAD"), label).toBe(head);
+        expect(fs.readFileSync(path.join(cwd, STATUS), "utf-8"), label).toBe(SEED);
+        expect(fs.readFileSync(path.join(cwd, "package.json"), "utf-8"), label).toBe(beforeBytes);
+        expect(frictionRows(cwd), label).toEqual([
+          expect.objectContaining({ key: "steps-finish-generate/build-plan-tasks" }),
+        ]);
+      }
+    }
+  });
+
   function shortGenerationTimeout() {
     const realSpawn = originalChildProcess.spawnSync;
     const bounds: Array<number | undefined> = [];
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 1d0f80463..c6fa11b64 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -1348,12 +1348,14 @@ function treeSnapshot(top: string): Map<string, string> {
   return out;
 }
 
-/** Why a package.json that exists cannot be used; null when it is absent or valid JSON. */
-function packageParseProblem(file: string): string | null {
-  if (!fs.existsSync(file)) return null;
+/** Why a package.json cannot be used after generation; null when it is a valid JSON object (or was absent before and remains absent). */
+function packageParseProblem(file: string, existedBefore: boolean): string | null {
+  if (!fs.existsSync(file)) return existedBefore ? "deleted" : null;
   const read = readTextFile(file);
   if (!read.ok) return "unreadable";
-  return parseJson(read.text).ok ? null : "not valid JSON";
+  const parsed = parseJson(read.text);
+  if (!parsed.ok) return "not valid JSON";
+  return isRecord(parsed.value) ? null : "not a JSON object";
 }
 
 /** The `bkit.workflows` object of HEAD's or the working tree's package.json; `{}` when unreadable. */
@@ -1576,20 +1578,46 @@ function requirePlanFile(opts: { planArg: string; planPath: string }): void {
   }
 }
 
+type GraphOutputSnapshot = Array<{ abs: string; bytes: Buffer | null }>;
+
+function snapshotGraphOutputs(top: string): GraphOutputSnapshot {
+  return [...GRAPH_OUTPUTS].map((rel) => {
+    const abs = path.join(top, rel);
+    return { abs, bytes: fs.existsSync(abs) ? fs.readFileSync(abs) : null };
+  });
+}
+
+function restoreGraphOutputs(snapshot: GraphOutputSnapshot): void {
+  for (const { abs, bytes } of snapshot) {
+    if (bytes === null) {
+      fs.rmSync(abs, { force: true });
+    } else {
+      fs.mkdirSync(path.dirname(abs), { recursive: true });
+      fs.writeFileSync(abs, bytes);
+    }
+  }
+}
+
 /**
  * A tests step whose edits change graph inputs refreshes the capability graph before its commit:
  * the consumer's declared `bkit:graph:refresh --worktree`, only with Graphify installed. The
- * refresh may change `docs/capabilities.md` and `DETAILS.md` only. Returns the exit code that
- * refuses the finish, or null when the commit goes on.
+ * refresh may change `docs/capabilities.md` and `DETAILS.md` only. Restores `GRAPH_OUTPUTS` on
+ * failure or stray output, and returns the snapshot so the caller restores them if commit fails.
  */
-function refreshGraph(ctx: RunContext, top: string, step: string): number | null {
-  if (resolveGate(top, ["bkit:graph:refresh"]) === null) return null;
+function refreshGraph(
+  ctx: RunContext,
+  top: string,
+  step: string,
+): { refused: number; snapshot: null } | { refused: null; snapshot: GraphOutputSnapshot | null } {
+  if (resolveGate(top, ["bkit:graph:refresh"]) === null) return { refused: null, snapshot: null };
   const before = treeSnapshot(top);
-  if (![...before.keys()].some((rel) => GRAPH_INPUT.test(rel))) return null;
+  if (![...before.keys()].some((rel) => GRAPH_INPUT.test(rel)))
+    return { refused: null, snapshot: null };
   if (!onPath("graphify")) {
     ctx.log("graph refresh skipped: graphify is not installed");
-    return null;
+    return { refused: null, snapshot: null };
   }
+  const graphBefore = snapshotGraphOutputs(top);
   const argv = [...scriptCommand("bkit:graph:refresh"), "--worktree"];
   const res = spawnSync(argv[0]!, argv.slice(1), {
     cwd: top,
@@ -1601,12 +1629,13 @@ function refreshGraph(ctx: RunContext, top: string, step: string): number | null
   });
   const failure = generateFailure(res);
   if (failure !== null) {
+    restoreGraphOutputs(graphBefore);
     ctx.log(`${argv.join(" ")} ${failure}: graph refresh failed for ${step} (nothing written)`);
     const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
     const tail = out === "" ? [] : out.split("\n").slice(-20);
     for (const line of tail) ctx.log(`  ${line}`);
     ctx.emit({ pass: false, graphRefresh: "failed", failure, output: tail });
-    return EXIT.NO;
+    return { refused: EXIT.NO, snapshot: null };
   }
   const after = treeSnapshot(top);
   const stray = [...after.keys()]
@@ -1614,16 +1643,39 @@ function refreshGraph(ctx: RunContext, top: string, step: string): number | null
     .sort();
   for (const rel of before.keys()) if (!after.has(rel) && !GRAPH_OUTPUTS.has(rel)) stray.push(rel);
   if (stray.length > 0) {
+    restoreGraphOutputs(graphBefore);
     ctx.log(
       `graph refresh changed ${stray.join(", ")}: it may change only ${[...GRAPH_OUTPUTS].join(" and ")}; put the rest back, then finish again (nothing written)`,
     );
     ctx.emit({ pass: false, graphRefresh: "stray", changed: stray });
-    return EXIT.NO;
+    return { refused: EXIT.NO, snapshot: null };
   }
-  return null;
+  return { refused: null, snapshot: graphBefore };
 }
 
 async function finish(ctx: RunContext): Promise<number> {
+  let graphSnapshot: GraphOutputSnapshot | null = null;
+  let graphCommitted = false;
+  try {
+    return await finishBody(
+      ctx,
+      (snapshot) => {
+        graphSnapshot = snapshot;
+      },
+      () => {
+        graphCommitted = true;
+      },
+    );
+  } finally {
+    if (graphSnapshot !== null && !graphCommitted) restoreGraphOutputs(graphSnapshot);
+  }
+}
+
+async function finishBody(
+  ctx: RunContext,
+  onGraphSnapshot: (snapshot: GraphOutputSnapshot) => void,
+  onGraphCommitted: () => void,
+): Promise<number> {
   const f = ctx.flags;
   const file = statusFile(ctx);
   const workflow = String(f.workflow);
@@ -2140,7 +2192,7 @@ async function finish(ctx: RunContext): Promise<number> {
         killSignal: "SIGKILL",
       });
       const exitText = generateFailure(res);
-      const malformed = packageParseProblem(packageFile);
+      const malformed = packageParseProblem(packageFile, bytesBefore !== undefined);
       const status =
         exitText ?? (malformed === null ? null : `left package.json malformed (${malformed})`);
       if (status !== null) {
@@ -2246,8 +2298,9 @@ async function finish(ctx: RunContext): Promise<number> {
         });
         return EXIT_TESTS_TOUCHED;
       }
-      const refused = refreshGraph(ctx, top, step);
-      if (refused !== null) return refused;
+      const refreshed = refreshGraph(ctx, top, step);
+      if (refreshed.refused !== null) return refreshed.refused;
+      if (refreshed.snapshot !== null) onGraphSnapshot(refreshed.snapshot);
     }
   }
 
@@ -2608,6 +2661,7 @@ async function finish(ctx: RunContext): Promise<number> {
       fs.writeFileSync(planTick.planFile, planTick.originalText);
     throw err;
   }
+  if (written.code === EXIT.OK && written.commit !== null) onGraphCommitted();
   if (written.code !== EXIT.OK && written.code !== EXIT.NEEDS_HUMAN) rollbackAdviceRow();
   if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
     fs.writeFileSync(planTick.planFile, planTick.originalText);
@@ -2621,7 +2675,7 @@ async function finish(ctx: RunContext): Promise<number> {
         ? `${written.progressLine} · ${advice.sentence}`
         : written.progressLine;
   const checks = gateChecks(ctx.cwd, {
-    file,
+    file: written.code === EXIT.OK || fs.existsSync(file) ? file : undefined,
     workflow,
     step,
     group,
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 9d81c3808..4370948e7 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -434,3 +434,4 @@
 {"schema":3,"ts":1798279827521,"kind":"friction","key":"owner-pause/design.grill","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.grill","description":"The design workflow stopped and asked the owner (`owner-pause` at design.grill).","source":"orchestrator","status":"OPEN","run":{"parentSha":"9c312645ee48d85416dd0585e3a9a09cc76044eb"},"recurrenceCount":7,"lastConfirmed":1798279827521}
 {"schema":3,"ts":1798280720789,"kind":"friction","key":"owner-pause/design.draft","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"design paused for the owner at design.draft","description":"The design workflow stopped and asked the owner (`owner-pause` at design.draft).","source":"orchestrator","status":"OPEN","run":{"parentSha":"e150116a6132c5aef86fc7d153e68be136f870c8"},"recurrenceCount":6,"lastConfirmed":1798280720789}
 {"schema":3,"ts":1798340035551,"kind":"friction","key":"steps-finish-generate/build-plan-gaps-remediate-holistic","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate-holistic"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-gaps-remediate-holistic and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"c72b69473883f632e24f3a2fd3922364fd0e47aa"},"recurrenceCount":8,"lastConfirmed":1798340035551}
+{"schema":3,"ts":1798352291086,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":31,"lastConfirmed":1798352291086}
diff --git a/DETAILS.md b/DETAILS.md
index ba943c0e8..c3c1e7bff 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -349,7 +349,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2788 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2792 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index bb90cab27..8a1d06875 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -1071,14 +1071,17 @@ function treeSnapshot(top) {
     }
     return out;
 }
-/** Why a package.json that exists cannot be used; null when it is absent or valid JSON. */
-function packageParseProblem(file) {
+/** Why a package.json cannot be used after generation; null when it is a valid JSON object (or was absent before and remains absent). */
+function packageParseProblem(file, existedBefore) {
     if (!fs.existsSync(file))
-        return null;
+        return existedBefore ? "deleted" : null;
     const read = readTextFile(file);
     if (!read.ok)
         return "unreadable";
-    return parseJson(read.text).ok ? null : "not valid JSON";
+    const parsed = parseJson(read.text);
+    if (!parsed.ok)
+        return "not valid JSON";
+    return isRecord(parsed.value) ? null : "not a JSON object";
 }
 /** The `bkit.workflows` object of HEAD's or the working tree's package.json; `{}` when unreadable. */
 function readWorkflows(top, side) {
@@ -1270,22 +1273,40 @@ function requirePlanFile(opts) {
         throw new CommandError(EXIT.USAGE, `--plan (${opts.planArg}) must be a file`);
     }
 }
+function snapshotGraphOutputs(top) {
+    return [...GRAPH_OUTPUTS].map((rel) => {
+        const abs = path.join(top, rel);
+        return { abs, bytes: fs.existsSync(abs) ? fs.readFileSync(abs) : null };
+    });
+}
+function restoreGraphOutputs(snapshot) {
+    for (const { abs, bytes } of snapshot) {
+        if (bytes === null) {
+            fs.rmSync(abs, { force: true });
+        }
+        else {
+            fs.mkdirSync(path.dirname(abs), { recursive: true });
+            fs.writeFileSync(abs, bytes);
+        }
+    }
+}
 /**
  * A tests step whose edits change graph inputs refreshes the capability graph before its commit:
  * the consumer's declared `bkit:graph:refresh --worktree`, only with Graphify installed. The
- * refresh may change `docs/capabilities.md` and `DETAILS.md` only. Returns the exit code that
- * refuses the finish, or null when the commit goes on.
+ * refresh may change `docs/capabilities.md` and `DETAILS.md` only. Restores `GRAPH_OUTPUTS` on
+ * failure or stray output, and returns the snapshot so the caller restores them if commit fails.
  */
 function refreshGraph(ctx, top, step) {
     if (resolveGate(top, ["bkit:graph:refresh"]) === null)
-        return null;
+        return { refused: null, snapshot: null };
     const before = treeSnapshot(top);
     if (![...before.keys()].some((rel) => GRAPH_INPUT.test(rel)))
-        return null;
+        return { refused: null, snapshot: null };
     if (!onPath("graphify")) {
         ctx.log("graph refresh skipped: graphify is not installed");
-        return null;
+        return { refused: null, snapshot: null };
     }
+    const graphBefore = snapshotGraphOutputs(top);
     const argv = [...scriptCommand("bkit:graph:refresh"), "--worktree"];
     const res = spawnSync(argv[0], argv.slice(1), {
         cwd: top,
@@ -1297,13 +1318,14 @@ function refreshGraph(ctx, top, step) {
     });
     const failure = generateFailure(res);
     if (failure !== null) {
+        restoreGraphOutputs(graphBefore);
         ctx.log(`${argv.join(" ")} ${failure}: graph refresh failed for ${step} (nothing written)`);
         const out = `${res.stdout ?? ""}${res.stderr ?? ""}`.trim();
         const tail = out === "" ? [] : out.split("\n").slice(-20);
         for (const line of tail)
             ctx.log(`  ${line}`);
         ctx.emit({ pass: false, graphRefresh: "failed", failure, output: tail });
-        return EXIT.NO;
+        return { refused: EXIT.NO, snapshot: null };
     }
     const after = treeSnapshot(top);
     const stray = [...after.keys()]
@@ -1313,13 +1335,29 @@ function refreshGraph(ctx, top, step) {
         if (!after.has(rel) && !GRAPH_OUTPUTS.has(rel))
             stray.push(rel);
     if (stray.length > 0) {
+        restoreGraphOutputs(graphBefore);
         ctx.log(`graph refresh changed ${stray.join(", ")}: it may change only ${[...GRAPH_OUTPUTS].join(" and ")}; put the rest back, then finish again (nothing written)`);
         ctx.emit({ pass: false, graphRefresh: "stray", changed: stray });
-        return EXIT.NO;
+        return { refused: EXIT.NO, snapshot: null };
     }
-    return null;
+    return { refused: null, snapshot: graphBefore };
 }
 async function finish(ctx) {
+    let graphSnapshot = null;
+    let graphCommitted = false;
+    try {
+        return await finishBody(ctx, (snapshot) => {
+            graphSnapshot = snapshot;
+        }, () => {
+            graphCommitted = true;
+        });
+    }
+    finally {
+        if (graphSnapshot !== null && !graphCommitted)
+            restoreGraphOutputs(graphSnapshot);
+    }
+}
+async function finishBody(ctx, onGraphSnapshot, onGraphCommitted) {
     const f = ctx.flags;
     const file = statusFile(ctx);
     const workflow = String(f.workflow);
@@ -1782,7 +1820,7 @@ async function finish(ctx) {
                 killSignal: "SIGKILL",
             });
             const exitText = generateFailure(res);
-            const malformed = packageParseProblem(packageFile);
+            const malformed = packageParseProblem(packageFile, bytesBefore !== undefined);
             const status = exitText ?? (malformed === null ? null : `left package.json malformed (${malformed})`);
             if (status !== null) {
                 ctx.log(`${argv.join(" ")} ${status}: finish refused the step (nothing written)`);
@@ -1888,9 +1926,11 @@ async function finish(ctx) {
                 });
                 return EXIT_TESTS_TOUCHED;
             }
-            const refused = refreshGraph(ctx, top, step);
-            if (refused !== null)
-                return refused;
+            const refreshed = refreshGraph(ctx, top, step);
+            if (refreshed.refused !== null)
+                return refreshed.refused;
+            if (refreshed.snapshot !== null)
+                onGraphSnapshot(refreshed.snapshot);
         }
     }
     // The attempt finished is the latest one this run saved artifacts for.
@@ -2206,6 +2246,8 @@ async function finish(ctx) {
             fs.writeFileSync(planTick.planFile, planTick.originalText);
         throw err;
     }
+    if (written.code === EXIT.OK && written.commit !== null)
+        onGraphCommitted();
     if (written.code !== EXIT.OK && written.code !== EXIT.NEEDS_HUMAN)
         rollbackAdviceRow();
     if (written.code !== EXIT.OK && planTick !== undefined && planTick.ticked.length > 0)
@@ -2220,7 +2262,7 @@ async function finish(ctx) {
             ? `${written.progressLine} · ${advice.sentence}`
             : written.progressLine;
     const checks = gateChecks(ctx.cwd, {
-        file,
+        file: written.code === EXIT.OK || fs.existsSync(file) ? file : undefined,
         workflow,
         step,
         group,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 3f672df29..246cb620a 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -127,7 +127,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>372 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2788 symbols · 65 files"]
+    n_bkit_core_engine_commands["commands<br/>2792 symbols · 65 files"]
     n_bkit_core_engine_install["install<br/>581 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>303 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>73 symbols · 4 files"]
@@ -308,7 +308,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_status["status<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_base["step-base<br/>8 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_step_table["step-table<br/>21 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_steps["steps<br/>109 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_steps["steps<br/>113 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary["summary<br/>40 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_summary_findings["summary-findings<br/>13 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tasks["tasks<br/>36 symbols · 1 files"]
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index f998e0bc8..9bed76590 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -960,3 +960,6 @@
 {"schema":3,"ts":1798286548946,"firstTs":1798282044379,"updates":2,"kind":"deferral","key":"1293-codex-antigravity-cloud-workers","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-v1-draft.md § Out of Scope","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Codex Cloud and Antigravity remote agents as cloud workers)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Q-G","docs/plans/202612/logs/1293-feature-run-cloud/design-review-2.md § OUT OF SCOPE","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C12","719-codex-cloud-no-session-guard",".bkit/core/.bkit/cloud.md:31"],"type":"feature","category":"agentic","severity":"MEDIUM","reason":"hard-blocked","summary":"Codex Cloud and Antigravity remote agents cannot be managed cloud workers until a push to the feat branch and hook execution are proven","description":"Codex: in the 2026-12-26 live test, codex exec --cloud --json started a session with no --env and printed a thread id, the session started on a branch named work and had to be told to fetch the feat branch, and codex exec resume --cloud continued it. Its push was refused with a 403 (Permission denied), which may come from how Codex's GitHub access was set up; the test did not establish which. Whether bkit's hooks run there is unknown. Antigravity: its remote-agent page lists print mode and conversation paths among features not yet available in --remote-agent sessions, and no probe ran. A worker whose guard may not run, landing code on local dev with no PR review, would loosen security, so both hosts warn once and run local workers only (grill Q9). The operability review of both hosts waits for the same probes.","remediation":"Give Codex's GitHub connection push rights, then probe each host live: start a session on a pushed feat branch, send it a message from outside, push to that branch, and confirm a bkit hook and the pre-push hook fire; then add the host row as supported.","status":"OPEN"}
 {"schema":3,"ts":1798286548947,"firstTs":1798286548947,"updates":1,"kind":"deferral","key":"vale-write-good-package-unpinned","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"design","step":"design-apply-review","subagent":"bkit-design-update","model":"claude-opus-5-5"},"references":["1293","docs/plans/202612/logs/1293-feature-run-cloud/design-spike.md C16","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Out of Scope (Pinning the write-good package in .vale.ini)","docs/plans/202612/logs/1293-feature-run-cloud/design-v2-reviewed.md § Risks & Open Questions Prerequisites",".vale.ini:5"],"type":"issue","category":"tooling","severity":"MEDIUM","reason":"scope-declared","summary":".vale.ini Packages = write-good has no version, so vale sync on a fresh machine can install newer rules that fail prose on untouched files","description":"In the #1293 live test in the Claude cloud, vale sync got a 403 when reading the write-good release list and installed the newest rules. bkit ci prose then failed with 3 errors and 4494 warnings, all in files the push did not touch. With write-good v0.4.1, the version this machine resolves, the same push passed bkit:gate:min in 100 s. The #1293 design names pinning as a prerequisite for cloud builds and keeps the fix out of its scope; whether it gets its own issue is the owner's call.","remediation":"Pin the write-good package in .vale.ini to the version bkit's prose gate passes with (v0.4.1 in the test), and check vale sync installs it on a clean machine.","status":"OPEN"}
 {"schema":3,"ts":1798328995768,"firstTs":1798083181288,"updates":2,"kind":"deferral","key":"1234-antigravity-app-owner-answer-prompt-not-seen","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["1234",".bkit/core/.bkit/providers.md","1282","1358"],"reason":"hard-blocked","status":"CLOSED","severity":"LOW","type":"issue","category":"testing","summary":"The owner-answer prompt is proven in the Antigravity app as well as on the Antigravity CLI.","description":"Seen live on 2026-12-27 in Antigravity app 2.43.1, Turbo preset, in the manager chat of an active managed run: the approval card showed the hook's reason and the full `decisions apply --by=owner` command. The owner allowed it and the answer was recorded with `by: owner`.","remediation":"Done: the Antigravity App row of the verification record in .bkit/core/.bkit/providers.md now says `prompted`."}
+{"schema":3,"ts":1798346365849,"firstTs":1798346365849,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-bkit-core-engine-commands-workflow-steps-ts-1335-6a2c4807","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"`treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits and symlink file types, so a `bkit:graph:refresh` script can set the executable bit on an edited test file, replace an edited or deleted file with a symlink, or trigger a failed `git ls-files` without `refreshGraph` refusing the commit","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1335: `treeSnapshot` in `steps finish` ignores `runGit` failures, executable mode bits and symlink file types, so a `bkit:graph:refresh` script can set the executable bit on an edited test file, replace an edited or deleted file with a symlink, or trigger a failed `git ls-files` without `refreshGraph` refusing the commit. Done when: `treeSnapshot` checks `runGit(...).ok` for every git invocation (failing closed if snapshot capture fails), uses `fs.lstatSync` instead of `fs.statSync`, and records entry kind, executable mode and symlink target alongside file content hashes so mode changes and symlink swaps outside `docs/capabilities.md` and `DETAILS.md` are caught as `stray` and refused before commit; `dist/commands/workflow/steps.js` is rebuilt to match and existing `steps.test.ts` graph-refresh tests still pass.","source":".bkit/core/engine/commands/workflow/steps.ts:1335","status":"OPEN"}
+{"schema":3,"ts":1798346365855,"firstTs":1798346365855,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-low-scripts-gate-bkit-gate-changed-mjs-761-05739f18","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"The changed-file gate's `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and recursively walks symlinked directories or reads external files outside the repository, omitting the symlink guard enforced by `format` and `prose`","description":"LOW build challenge finding at scripts/gate/bkit-gate-changed.mjs:761: The changed-file gate's `tables` stage passes tracked `.md` symlinks directly to `bkit-insert-ignore.mjs --check`, which follows symlinks via `fs.statSync` and recursively walks symlinked directories or reads external files outside the repository, omitting the symlink guard enforced by `format` and `prose`. Done when: `runCli` in `scripts/gate/bkit-gate-changed.mjs` filters `plan.tableFiles` with `fs.lstatSync(path.join(ROOT, f)).isFile()` (matching `prose` and `format`) before invoking `bkit-insert-ignore.mjs --check`, skipping the `tables` stage when only symlinks or non-regular entries match; existing `scripts/gate/bkit-gate-changed.test.mjs` cases still pass.","source":"scripts/gate/bkit-gate-changed.mjs:761","status":"OPEN"}
+{"schema":3,"ts":1798346365856,"firstTs":1798346365856,"updates":1,"kind":"deferral","key":"1197-task-groups-fail-challenge-out-of-goal-scripts-graphify-bkit-graphify-sh-469-c3f240f4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1197-task-groups-fail"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"`bkit-graphify.sh refresh --worktree` and its shipped consumer template allocate the scratch Git index path with `mktemp -u` directly in `${TMPDIR:-/tmp}`, creating a world-readable (`0644`) repository index and TOCTOU/lock-collision window on shared hosts and leaking the file permanently when `git add -A` or `git write-tree` fails under `set -euo pipefail`","description":"Out-of-goal MEDIUM build challenge finding at scripts/graphify/bkit-graphify.sh:469: `bkit-graphify.sh refresh --worktree` and its shipped consumer template allocate the scratch Git index path with `mktemp -u` directly in `${TMPDIR:-/tmp}`, creating a world-readable (`0644`) repository index and TOCTOU/lock-collision window on shared hosts and leaking the file permanently when `git add -A` or `git write-tree` fails under `set -euo pipefail`. Done when: Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` create a private `0700` directory with `mktemp -d \"${TMPDIR:-/tmp}/graph-index-XXXXXX\"`, store `scratch_index` inside that directory, capture snapshot failure without `set -e` skipping cleanup (removing the scratch directory via `trap` and emitting `[graph] could not snapshot the working tree`), and no longer call `mktemp -u`; existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.. Tests: `tests/shell/bkit-graphify-refresh.bats` `refresh --worktree stores its scratch index in a private 0700 directory and cleans it up on snapshot failure` fails on `GIT_INDEX_FILE` being placed directly inside `$TMPDIR` rather than a `0700` subdirectory and remaining on disk in `$TMPDIR` without `[graph] could not snapshot the working tree` when `git add -A` exits non-zero after `git read-tree HEAD`.","remediation":"Both `scripts/graphify/bkit-graphify.sh` and `.bkit/templates/scripts/graphify/bkit-graphify.sh` create a private `0700` directory with `mktemp -d \"${TMPDIR:-/tmp}/graph-index-XXXXXX\"`, store `scratch_index` inside that directory, capture snapshot failure without `set -e` skipping cleanup (removing the scratch directory via `trap` and emitting `[graph] could not snapshot the working tree`), and no longer call `mktemp -u`; existing `tests/shell/bkit-graphify-refresh.bats` cases still pass.","source":"scripts/graphify/bkit-graphify.sh:469","status":"OPEN"}
diff --git a/docs/deployments.md b/docs/deployments.md
index cfaafb1a4..a1f184267 100644
--- a/docs/deployments.md
+++ b/docs/deployments.md
@@ -619,7 +619,7 @@ Gate fails locally → fix + re-stage; do not `--no-verify` or amend over failed
 Source-repo only. Any `.bkit/core/engine/**/*.ts` change MUST include `pnpm build && git add dist/` in same commit.
 
 - `pnpm bkit:check:dist` runs `node scripts/gate/bkit-check-dist.mjs`. It compiles the staged tree (the index), or with `--ref=<commit>` that commit's tree, in a scratch folder under `tmp/`, compares each output's mode and content with the `dist/` of the same tree, and fails when they differ or when the compile writes no file under `dist/`. It leaves the working tree's `dist/` alone.
-- A build code step's `bkit steps finish` runs the repo's `bkit:generate` (which starts with `pnpm build`) before the commit, so the pre-commit `pnpm bkit:check:dist` finds `dist/` current; a generation that fails, runs past 30 minutes or leaves `package.json` unparseable makes finish exit 1 before the commit, and a build-plan-tests step whose edits change code then runs a declared `bkit:graph:refresh --worktree`, which may change `docs/capabilities.md` and `DETAILS.md` only; a hand `pnpm build && git add dist/` is for every other commit.
+- A build code step's `bkit steps finish` runs the repo's `bkit:generate` (which runs `pnpm cli:sync`, formats `.bkit/core`, and runs `pnpm build` before `pnpm bkit upgrade`) before the commit, so the pre-commit `pnpm bkit:check:dist` finds `dist/` current; a generation that fails, runs past 30 minutes or leaves `package.json` unparseable makes finish exit 1 before the commit, and a build-plan-tests step whose edits change code then runs a declared `bkit:graph:refresh --worktree`, which may change `docs/capabilities.md` and `DETAILS.md` only; a hand `pnpm build && git add dist/` is for every other commit.
 - Hooks run `typecheck` + the unit and integration tiers, not `pnpm build`, and never commit a freshened `dist/`; run `pnpm build && git add dist/` by hand.
 - Source-repo pre-commit runs `pnpm bkit:check:dist` when the commit adds, changes, deletes or renames a non-test `.bkit/core/engine/**/*.ts` file. Source-repo pre-push runs it on every push except a min push, with `--ref` of the commit pushed to `dev`, else of the checked-out branch's pushed commit; with neither it reads the index.
 - CI `bkit-tests-static` "Assert Dist Freshness" runs `pnpm bkit:check:dist` — `.github/workflows/bkit-ci.yml` only.
diff --git a/package.json b/package.json
index fa644d942..08e7d40e9 100644
--- a/package.json
+++ b/package.json
@@ -64,7 +64,7 @@
     "bkit:deps:audit": "pnpm audit",
     "bkit:test:file": "node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs",
     "bkit:gate:changed": "bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs",
-    "bkit:generate": "pnpm build && pnpm cli:sync && pnpm exec prettier --write --ignore-unknown .bkit/core .bkit/shared .bkit/templates .bkit/instructions.md || exit $?; rc=0; pnpm instructions:sync || rc=1; pnpm bkit upgrade || rc=1; ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u || rc=1; if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh --worktree || rc=1; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi; exit $rc",
+    "bkit:generate": "pnpm cli:sync && pnpm exec prettier --write --ignore-unknown .bkit/core .bkit/shared .bkit/templates .bkit/instructions.md && pnpm build || exit $?; rc=0; pnpm instructions:sync || rc=1; pnpm bkit upgrade || rc=1; ${BKIT_LOCK_WAIT_S:+env LOCAL_STACK_LOCK_WAIT_S=${LOCAL_STACK_LOCK_WAIT_S:-$BKIT_LOCK_WAIT_S}} vitest run .bkit/core/engine/render -u || rc=1; if command -v graphify >/dev/null 2>&1; then pnpm bkit:graph:refresh --worktree || rc=1; else echo \"[bkit] graphify missing — skipping the capability register (install graphify to rebuild docs/capabilities.md)\"; fi; exit $rc",
     "bkit:lint:file": "oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern",
     "bkit": "node dist/cli.js",
     "typecheck": "tsc --noEmit && pnpm bkit:typecheck:tests",
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 7346636d5..ad889f9c0 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -205,6 +205,27 @@ function readProseGlobs(root) {
   return globs;
 }
 
+/** Parse target paths from `scripts["format:tables:check"]` in `package.json` under `root`; null when absent. */
+function readTableRoots(root) {
+  const pkgPath = path.join(root, "package.json");
+  if (!fs.existsSync(pkgPath)) return null;
+  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
+  const script = pkg?.scripts?.["format:tables:check"];
+  if (typeof script !== "string") return null;
+  const tokens = [];
+  for (const match of script.matchAll(/'([^']*)'|"([^"]*)"|(\S+)/g)) {
+    const value = match[1] ?? match[2] ?? match[3] ?? "";
+    if (value) tokens.push(value);
+  }
+  const scriptIndex = tokens.findIndex((t) => /bkit-insert-ignore\.(?:m?js|cjs)$/.test(t));
+  const rest = scriptIndex >= 0 ? tokens.slice(scriptIndex + 1) : tokens.slice(1);
+  const targets = rest
+    .filter((t) => !t.startsWith("-"))
+    .map((t) => t.replace(/^\.\//, "").replace(/\/+$/, ""))
+    .filter(Boolean);
+  return targets.length > 0 ? targets : [".agents", "docs", "README.md"];
+}
+
 /**
  * Stage plan for a list of repo-relative changed paths under `root`.
  * Reads `git -C <root> diff --name-only --diff-filter=D HEAD` for deleted workflow, prompt,
@@ -226,18 +247,23 @@ export function planChanged(files, root = ROOT) {
     normalised.filter((f) => f.endsWith(".md")),
     root,
   );
+  const tableRoots = readTableRoots(root);
   const agentChanged = normalised.some(isAgentSource);
   return {
     slopDelta: normalised.some((f) => CODE_FILE.test(f)),
     instructions: agentChanged,
     bkitCheck: agentChanged || normalised.some((f) => MIRROR_PREFIXES.some((p) => f.startsWith(p))),
     graphCheck: normalised.some((f) => f.startsWith(".bkit/core/engine/") && f.endsWith(".ts")),
-    tableFiles: normalised.filter(
-      (f) =>
-        tracked.has(f) &&
-        !RECORD_TREES.some((tree) => f.startsWith(tree)) &&
-        !f.split("/").includes("skills"),
-    ),
+    tableFiles:
+      tableRoots === null
+        ? []
+        : normalised.filter(
+            (f) =>
+              tracked.has(f) &&
+              tableRoots.some((target) => f === target || f.startsWith(`${target}/`)) &&
+              !RECORD_TREES.some((tree) => f.startsWith(tree)) &&
+              !f.split("/").includes("skills"),
+          ),
     fullVitestUnit: files.some((f) => VITEST_CONFIG_FILES.has(f)),
     touchesCeiling: ceilingTouched,
     ceilingMissing: ceilingTouched && !fs.existsSync(path.join(root, CEILING_TEST)),
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index 4ba287fca..28237e313 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -47,7 +47,8 @@ function mechanicalGateFixture(t, { graphify = true } = {}) {
         "bkit:slop:delta": "bkit ci slop",
         "bkit:graph:check": "bash scripts/graphify/bkit-graphify.sh check",
         "instructions:sync": "tsx .bkit/core/engine/tools/instructions.ts --write",
-        "format:tables:check": "node scripts/prettier/bkit-insert-ignore.mjs --check docs",
+        "format:tables:check":
+          "node scripts/prettier/bkit-insert-ignore.mjs --check docs .bkit/core/.agents",
       },
     }),
     ".bkit/core/engine/example.ts": "export const example = 1;\n",
@@ -172,6 +173,26 @@ test("changed gate skips missing Graphify and avoids unrelated stages", (t) => {
   );
 });
 
+test("planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it", (t) => {
+  const plan = planChanged(
+    [
+      ".claude/commands/manage.md",
+      ".bkit/templates/tracker/bkit-tracker-guide.md",
+      ".github/SECURITY.md",
+      "docs/testing.md",
+      "docs/plans/202612/plan.md",
+    ],
+    root,
+  );
+  assert.deepEqual(plan.tableFiles, ["docs/testing.md"]);
+
+  const noTablesRepo = gitRepo(t, {
+    "package.json": JSON.stringify({ scripts: {} }),
+    "docs/testing.md": "# Testing\n",
+  });
+  assert.deepEqual(planChanged(["docs/testing.md"], noTablesRepo).tableFiles, []);
+});
+
 /**
  * A scratch dir next to this test, removed when the test ends. Not under tmp/: prettier skips
  * .gitignore'd paths, so a probe there would never reach the format check.
diff --git a/scripts/gate/bkit-text-ceiling.mjs b/scripts/gate/bkit-text-ceiling.mjs
index 908ef2017..dbc098824 100644
--- a/scripts/gate/bkit-text-ceiling.mjs
+++ b/scripts/gate/bkit-text-ceiling.mjs
@@ -111,14 +111,19 @@ const names = (out) => out.split("\0").filter(Boolean);
  * `uncommitted` (staged changes not in HEAD; every staged file before the first commit).
  * Refuses while a counted file is unmerged, before any count. Outside a work tree, null.
  */
-function stagedLister(root, command) {
-  if (git(root, ["rev-parse", "--is-inside-work-tree"])?.trim() !== "true") return null;
+function requireNoUnmergedText(root, command) {
+  if (git(root, ["rev-parse", "--is-inside-work-tree"])?.trim() !== "true") return;
   const text = unmergedText(root);
   if (text.length > 0) {
     throw new CeilingError(
       `${command} refused: ${text.join(", ")} still unmerged; resolve the text conflicts first, because conflict markers would be counted as words. The record is unchanged.`,
     );
   }
+}
+
+function stagedLister(root, command) {
+  if (git(root, ["rev-parse", "--is-inside-work-tree"])?.trim() !== "true") return null;
+  requireNoUnmergedText(root, command);
   const read = (args) => {
     const out = git(root, args);
     if (out === null) {
@@ -341,8 +346,9 @@ function writeRecord(recordPath, rec) {
  * `staged` names the command (lower, update) that counts the index inside a git work tree and the
  * files on disk outside one; without it, the files on disk.
  */
-function load(root, recordPath, { allowConflict = false, staged } = {}) {
+function load(root, recordPath, { allowConflict = false, staged, rejectUnmerged } = {}) {
   const record = loadRecord(root, recordPath, allowConflict);
+  if (rejectUnmerged) requireNoUnmergedText(root, rejectUnmerged);
   const lister = staged ? stagedLister(root, staged) : null;
   const state = {};
   const empty = [];
@@ -577,9 +583,11 @@ function main(argv) {
         .join(", ")}`,
     );
   } else if (command === "lower") {
+    const worktree = argv.includes("--worktree");
     const ctx = load(root, recordPath, {
       allowConflict: true,
-      staged: argv.includes("--worktree") ? undefined : "lower",
+      staged: worktree ? undefined : "lower",
+      rejectUnmerged: worktree ? "lower" : undefined,
     });
     noteStaged(ctx);
     requireFolders(ctx);
