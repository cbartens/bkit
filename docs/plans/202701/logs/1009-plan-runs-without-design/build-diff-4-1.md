diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index e4d80b970..7700dacd7 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -8786,6 +8786,187 @@ describe("bkit workflows start from the session prompt: design, plan and build",
     expect((go.json.advisories as string[]).join("\n")).not.toContain("no parent design found");
   });
 
+  /**
+   * A `git` first on `PATH` whose first `failures` fetches of `dev` into `origin/dev` fail.
+   * `tried` counts those made before the first design or month lookup in Git (`ls-tree`): the
+   * worktree setup fetches later. `restore` takes the stand-in off `PATH` again.
+   */
+  const failDevFetches = (failures: number) => {
+    const bin = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-start-git-")));
+    dirs.push(bin);
+    const calls = path.join(bin, "calls");
+    const real = spawnSync("sh", ["-c", "command -v git"], { encoding: "utf-8" }).stdout.trim();
+    fs.writeFileSync(
+      path.join(bin, "git"),
+      `#!/bin/sh
+[ "$1" = "ls-tree" ] && echo lookup >> "${calls}"
+if [ "$*" = "fetch origin +refs/heads/dev:refs/remotes/origin/dev" ]; then
+  echo fetch >> "${calls}"
+  [ "$(grep -c fetch "${calls}")" -le ${failures} ] && exit 128
+fi
+exec "${real}" "$@"
+`,
+      { mode: 0o755 },
+    );
+    const savedPath = String(process.env.PATH);
+    vi.stubEnv("PATH", `${bin}${path.delimiter}${savedPath}`);
+    return {
+      tried: () => {
+        const lines = fs.existsSync(calls) ? fs.readFileSync(calls, "utf-8").split("\n") : [];
+        const lookup = lines.indexOf("lookup");
+        return lines.slice(0, lookup < 0 ? undefined : lookup).filter((l) => l === "fetch").length;
+      },
+      restore: () => vi.stubEnv("PATH", savedPath),
+    };
+  };
+  const NOT_FETCHED = /origin\/dev`? could not be fetched/;
+
+  it("workflows start for plan fetches dev again in the same session after a failed fetch", async () => {
+    const design = `docs/plans/202607/${CSV_FID}-design.md`;
+    const designRow = (type: string) =>
+      `${JSON.stringify({ type, workflow: "design", at: "2026-07-01T00:00:00Z" })}\n`;
+    const designOnlyOnOrigin = () => {
+      const t = startRepo();
+      t.advanceDev({
+        [design]: "# Design\n",
+        [`docs/plans/202607/logs/${CSV_FID}/status.jsonl`]:
+          designRow("workflow-started") + designRow("workflow-done"),
+      });
+      return t;
+    };
+    const taken = {
+      route: "go",
+      fid: CSV_FID,
+      month: "202607",
+      parentFid: CSV_FID,
+      parentMonth: "202607",
+      parentPath: design,
+    };
+
+    const t = designOnlyOnOrigin();
+    git(t.cwd, "remote", "set-url", "origin", `${t.remote}-missing`);
+    const s = t.session("plan", "/bkit-plan #101 #102");
+    const ask = await s.start();
+    expect(ask.code, ask.err).toBe(0);
+    expect(ask.json).toMatchObject({ route: "ask", askKind: "issue-ambiguous" });
+
+    git(t.cwd, "remote", "set-url", "origin", t.remote);
+    const go = await s.answer("#101");
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject(taken);
+    expect((go.json.advisories as string[]).join("\n")).not.toMatch(NOT_FETCHED);
+
+    // One call: the fetch that fails once is tried once more, before the lookups.
+    const once = designOnlyOnOrigin();
+    const flaky = failDevFetches(1);
+    const retried = await once.session("plan", "/bkit-plan #101").start();
+    flaky.restore();
+    expect(retried.code, retried.err).toBe(0);
+    expect(retried.json).toMatchObject(taken);
+    expect(flaky.tried()).toBe(2);
+    expect((retried.json.advisories as string[]).join("\n")).not.toMatch(NOT_FETCHED);
+  });
+
+  it("workflows start for plan says that origin/dev could not be fetched when it finds no design", async () => {
+    const line = "[bkit-plan] no parent design found: this plan is written without one";
+
+    const unreachable = startRepo();
+    git(unreachable.cwd, "remote", "set-url", "origin", `${unreachable.remote}-missing`);
+    const lost = await unreachable.session("plan", "/bkit-plan #101").start();
+    expect((lost.json.advisories as string[]).join("\n")).toMatch(NOT_FETCHED);
+
+    // The fetch is tried exactly once more, and the start that goes on still says so.
+    const down = startRepo();
+    const failing = failDevFetches(2);
+    const without = await down.session("plan", "/bkit-plan #101").start();
+    failing.restore();
+    expect(without.code, without.err).toBe(0);
+    expect(without.json).toMatchObject({ route: "go", parentFid: "" });
+    expect((without.json.advisories as string[]).join("\n")).toMatch(NOT_FETCHED);
+    expect(failing.tried()).toBe(2);
+
+    // A design that is found needs no such line.
+    const local = startRepo({
+      files: { [`docs/plans/202607/${CSV_FID}-design.md`]: "# Design\n" },
+    });
+    const alsoFailing = failDevFetches(2);
+    const found = await local.session("plan", "/bkit-plan #101").start();
+    alsoFailing.restore();
+    expect(found.code, found.err).toBe(0);
+    expect(found.json).toMatchObject({ route: "go", parentFid: CSV_FID });
+    expect((found.json.advisories as string[]).join("\n")).not.toMatch(NOT_FETCHED);
+
+    // With `--no-fetch`, and with a fetch that works, only the no-design line is printed.
+    const skipped = await startRepo().session("plan", "/bkit-plan #101").start("--no-fetch");
+    expect(skipped.code, skipped.err).toBe(0);
+    expect(skipped.json.advisories).toEqual([line]);
+    const working = startRepo();
+    const counted = failDevFetches(0);
+    const fetched = await working.session("plan", "/bkit-plan #101").start();
+    counted.restore();
+    expect(fetched.code, fetched.err).toBe(0);
+    expect(fetched.json.advisories).toEqual([line]);
+    expect(counted.tried()).toBe(1);
+  });
+
+  it("workflows start for plan keeps the month folder of the design after a start that could not reach origin", async () => {
+    const t = startRepo();
+    const design = `docs/plans/202607/${CSV_FID}-design.md`;
+    const designRow = (type: string) =>
+      `${JSON.stringify({ type, workflow: "design", at: "2026-07-01T00:00:00Z" })}\n`;
+    t.advanceDev({
+      [design]: "# Design\n",
+      [`docs/plans/202607/logs/${CSV_FID}/status.jsonl`]:
+        designRow("workflow-started") + designRow("workflow-done"),
+    });
+    const logs = `docs/plans/${thisMonth()}/logs/${CSV_FID}`;
+    /** A plan start while `origin` is out of reach: it fails, then the address is restored. */
+    const failedStart = async (repo: ReturnType<typeof startRepo>) => {
+      git(repo.cwd, "remote", "set-url", "origin", `${repo.remote}-missing`);
+      const failed = await repo.session("plan", "/bkit-plan #101").start();
+      git(repo.cwd, "remote", "set-url", "origin", repo.remote);
+      expect(failed.code, failed.err).not.toBe(0);
+      expect(repo.locks()).toEqual([]);
+    };
+
+    await failedStart(t);
+    const left = fs.existsSync(path.join(t.cwd, logs));
+    const go = await t.session("plan", "/bkit-plan #101").start();
+    expect(go.code, go.err).toBe(0);
+    expect(go.json).toMatchObject({
+      route: "go",
+      fid: CSV_FID,
+      month: "202607",
+      parentMonth: "202607",
+      parentPath: design,
+    });
+    expect(left).toBe(false);
+
+    // The run ends, local `dev` catches up, and the next start still exits 0.
+    for (const lock of t.locks()) fs.rmSync(lock);
+    git(t.cwd, "merge", "-q", "--ff-only", "origin/dev");
+    const again = await t.session("plan", "/bkit-plan #101").start();
+    expect(again.code, again.err).toBe(0);
+    expect(again.json).toMatchObject({ route: "go", fid: CSV_FID, month: "202607" });
+
+    // A log folder that holds a file stays, and decides the month.
+    const kept = startRepo();
+    write(kept.cwd, `${logs}/note.md`, "note\n");
+    await failedStart(kept);
+    expect(fs.readFileSync(path.join(kept.cwd, logs, "note.md"), "utf-8")).toBe("note\n");
+    const held = await kept.session("plan", "/bkit-plan #101").start();
+    expect(held.code, held.err).toBe(0);
+    expect(held.json).toMatchObject({ route: "go", month: thisMonth() });
+
+    // The month folder stays when it holds anything else.
+    const shared = startRepo();
+    const other = `docs/plans/${thisMonth()}/other.md`;
+    write(shared.cwd, other, "other\n");
+    await failedStart(shared);
+    expect(fs.existsSync(path.join(shared.cwd, logs))).toBe(false);
+    expect(fs.readFileSync(path.join(shared.cwd, other), "utf-8")).toBe("other\n");
+  });
+
   it("workflows start routes build across go ask and stop and exits 14 on open blockers", async () => {
     const t = startRepo();
     t.advanceDev({ "b.txt": "moved\n" });
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index cf2384ff6..2a5368ab1 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -842,6 +842,19 @@ function releaseStartLock(run: StartRun): void {
   run.out.lockToken = null;
 }
 
+/**
+ * After a failed start, removes the log folder its lock made when nothing is in it: an empty one
+ * would count as the feature's month.
+ */
+function removeEmptyLogDir(run: StartRun): void {
+  if (run.lock === undefined || run.opened) return;
+  const dir = path.dirname(run.lock.file);
+  if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) {
+    fs.rmdirSync(dir);
+    run.log(`removed the empty log folder ${dir}`);
+  }
+}
+
 /** `start` end to end: fills `run.out` and returns the exit code. */
 async function startFromPrompt(run: StartRun): Promise<number> {
   const { ctx, workflow, out, log } = run;
@@ -869,11 +882,21 @@ async function startFromPrompt(run: StartRun): Promise<number> {
     bkit: resolveBkitBinary(root),
   });
 
+  // A failed fetch is tried once more, and is not saved as done: the next call fetches again.
+  let fetchFailed = false;
   if (ctx.flags.noFetch !== true && state.fetched !== true) {
-    const res = fetchDev(ctx.cwd);
-    if (!res.ok) log(`git fetch origin ${DEV} failed: ${res.stderr}`);
-    state.fetched = true;
-    save();
+    let res = fetchDev(ctx.cwd);
+    if (!res.ok) {
+      log(`git fetch origin ${DEV} failed, trying once more: ${res.stderr}`);
+      res = fetchDev(ctx.cwd);
+    }
+    if (res.ok) {
+      state.fetched = true;
+      save();
+    } else {
+      fetchFailed = true;
+      log(`git fetch origin ${DEV} failed: ${res.stderr}`);
+    }
   }
   const resolved = resolveOwnerRepo(ctx.cwd);
   if (resolved === null)
@@ -1242,8 +1265,13 @@ async function startFromPrompt(run: StartRun): Promise<number> {
       auditPaths: inputs.auditPaths,
       workstreams: inputs.workstreams,
     });
-    if (inputs.parent === null)
+    if (inputs.parent === null) {
       advise("[bkit-plan] no parent design found: this plan is written without one");
+      if (fetchFailed)
+        advise(
+          `[bkit-plan] \`origin/${DEV}\` could not be fetched, so a design there may be missing`,
+        );
+    }
   }
 
   let budget = "";
@@ -5530,6 +5558,7 @@ export const workflowsCommand: CommandSpec = {
           run.out.reason = err instanceof Error ? err.message : String(err);
           run.log(String(run.out.reason));
           releaseStartLock(run);
+          removeEmptyLogDir(run);
         }
         if (code !== EXIT.OK) run.out.route = null;
         ctx.emit(run.out);
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index fdd63a246..f6cdebe7d 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -174,3 +174,4 @@
 {"schema":3,"ts":1798919899994,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"build comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1009#issuecomment-8315223802"],"recurrenceCount":1}
 {"schema":3,"ts":1798921023256,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":168,"lastConfirmed":1798921023256}
 {"schema":3,"ts":1798921466684,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":169,"lastConfirmed":1798921466684}
+{"schema":3,"ts":1798923052451,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":170,"lastConfirmed":1798923052451}
diff --git a/DETAILS.md b/DETAILS.md
index 7b01795e3..095cd758e 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -351,7 +351,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3279 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3280 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 95810d2ec..453261949 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -507,6 +507,19 @@ function releaseStartLock(run) {
     releaseLock(run.lock.file, { workflow: run.workflow, ...run.lock });
     run.out.lockToken = null;
 }
+/**
+ * After a failed start, removes the log folder its lock made when nothing is in it: an empty one
+ * would count as the feature's month.
+ */
+function removeEmptyLogDir(run) {
+    if (run.lock === undefined || run.opened)
+        return;
+    const dir = path.dirname(run.lock.file);
+    if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) {
+        fs.rmdirSync(dir);
+        run.log(`removed the empty log folder ${dir}`);
+    }
+}
 /** `start` end to end: fills `run.out` and returns the exit code. */
 async function startFromPrompt(run) {
     const { ctx, workflow, out, log } = run;
@@ -533,12 +546,22 @@ async function startFromPrompt(run) {
         sessionDir,
         bkit: resolveBkitBinary(root),
     });
+    // A failed fetch is tried once more, and is not saved as done: the next call fetches again.
+    let fetchFailed = false;
     if (ctx.flags.noFetch !== true && state.fetched !== true) {
-        const res = fetchDev(ctx.cwd);
-        if (!res.ok)
+        let res = fetchDev(ctx.cwd);
+        if (!res.ok) {
+            log(`git fetch origin ${DEV} failed, trying once more: ${res.stderr}`);
+            res = fetchDev(ctx.cwd);
+        }
+        if (res.ok) {
+            state.fetched = true;
+            save();
+        }
+        else {
+            fetchFailed = true;
             log(`git fetch origin ${DEV} failed: ${res.stderr}`);
-        state.fetched = true;
-        save();
+        }
     }
     const resolved = resolveOwnerRepo(ctx.cwd);
     if (resolved === null)
@@ -858,8 +881,11 @@ async function startFromPrompt(run) {
             auditPaths: inputs.auditPaths,
             workstreams: inputs.workstreams,
         });
-        if (inputs.parent === null)
+        if (inputs.parent === null) {
             advise("[bkit-plan] no parent design found: this plan is written without one");
+            if (fetchFailed)
+                advise(`[bkit-plan] \`origin/${DEV}\` could not be fetched, so a design there may be missing`);
+        }
     }
     let budget = "";
     if (workflow === "debug") {
@@ -4595,6 +4621,7 @@ export const workflowsCommand = {
                     run.out.reason = err instanceof Error ? err.message : String(err);
                     run.log(String(run.out.reason));
                     releaseStartLock(run);
+                    removeEmptyLogDir(run);
                 }
                 if (code !== EXIT.OK)
                     run.out.route = null;
diff --git a/docs/capabilities.md b/docs/capabilities.md
index e6b8e6c81..79531428e 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -129,7 +129,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>390 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>3279 symbols · 69 files"]
+    n_bkit_core_engine_commands["commands<br/>3280 symbols · 69 files"]
     n_bkit_core_engine_install["install<br/>590 symbols · 23 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>309 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>89 symbols · 4 files"]
@@ -335,7 +335,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_tests_jump["tests-jump<br/>7 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_time_split["time-split<br/>23 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_tracker["tracker<br/>93 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>204 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_workflows["workflows<br/>205 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_worktrees["worktrees<br/>103 symbols · 1 files"]
       end
     end
