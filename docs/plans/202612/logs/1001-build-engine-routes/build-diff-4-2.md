diff --git a/.bkit/cli.md b/.bkit/cli.md
index 25efa78f8..67b545457 100644
--- a/.bkit/cli.md
+++ b/.bkit/cli.md
@@ -179,7 +179,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
-| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/.bkit/cli.md b/.bkit/core/.bkit/cli.md
index 761be6e28..f56228384 100644
--- a/.bkit/core/.bkit/cli.md
+++ b/.bkit/core/.bkit/cli.md
@@ -179,7 +179,7 @@ Build decision files: check the orchestrator's questions, write the engine's cou
 | `apply` | workflow | **`--file`** **`--by`** `--point` `--q` `--confirm` `--reject` `--answer` `--fix-task` `--reason-file` `--root` | Settle a pause's questions, appending decision-answer rows to the status.jsonl beside the decision file: --by=headless takes each recommendation; --by=owner confirms or rejects one assumed item, answers questions, or adds the fix task to a recorded Fix now; --by=rerun answers the loop question Try again. |
 | `answers` | workflow | **`--file`** | Print a decision file's folded answers: the answer last appended for each question, who gave it and its flags. Writes nothing. |
 | `skip` | workflow | **`--file`** | Whether a settled verify or holistic pause may route continue: exit 0 and route=continue when all five conditions hold, else exit 1 naming the first fact that fails. |
-| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written. |
+| `route` | workflow | **`--file`** `--rerun` `--root` | Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written. |
 | `pending` | workflow | **`--fid`** **`--month`** `--root` `--defer` | List the feature's assumed Accepts nobody confirmed; --defer writes one needs-decision deferral per item. |
 
 ### `disk`
diff --git a/.bkit/core/engine/commands/workflow/decisions.test.ts b/.bkit/core/engine/commands/workflow/decisions.test.ts
index f18b742f4..40337fa77 100644
--- a/.bkit/core/engine/commands/workflow/decisions.test.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.test.ts
@@ -428,6 +428,7 @@ describe("bkit decisions skip", () => {
     const file = path.join(logs, "build-decision-1-1.md");
     fs.writeFileSync(file, text);
     fs.appendFileSync(seedStatus(logs), `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
+    commitAll(root, "verify step");
     return run(["decisions", "skip", `--file=${file}`], root);
   };
 
@@ -501,6 +502,7 @@ describe("bkit decisions skip", () => {
       `${JSON.stringify({ type: "workflow-started", workflow: "build", at: "2026-11-17T00:00:00Z" })}\n`,
     );
     fs.appendFileSync(status, `${JSON.stringify(verifiedAt(commitAll(root)))}\n`);
+    commitAll(root, "verify step");
     const counted = await run(["decisions", "counts", `--decision=${file}`], root);
     expect(counted.code).toBe(0);
     const named = (
@@ -1812,7 +1814,9 @@ describe("bkit decisions counts", () => {
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]", "Task 4 [src/b.ts:2]"], 2);
     const before = fs.readFileSync(out, "utf-8");
     const base = baseFile(root, { verdict: "none", baseRed: 0, branch: 3 });
-    const r = await countsAt(root, out, roundsAt(root, logs, [4, 4]), `--base-check=${base}`);
+    const status = roundsAt(root, logs, [4, 4]);
+    commitAll(root, "verify step");
+    const r = await countsAt(root, out, status, `--base-check=${base}`);
     expect(r.code).toBe(0);
     expect(fs.readFileSync(out, "utf-8")).toBe(before);
     expect(fs.existsSync(engineOf(out))).toBe(false);
@@ -1858,7 +1862,9 @@ describe("bkit decisions counts", () => {
   it("recommends Decide when the last round changed no source", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    const r = await countsAt(root, out, roundsAt(root, logs, [4, 4]));
+    const status = roundsAt(root, logs, [4, 4]);
+    commitAll(root, "verify step");
+    const r = await countsAt(root, out, status);
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: false, loop: { recommended: "Decide" } });
@@ -1869,11 +1875,12 @@ describe("bkit decisions counts", () => {
   it("recommends Try again when the last round made progress", async () => {
     const { root, logs } = checkout();
     const out = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 2);
-    const r = await countsAt(
-      root,
-      out,
-      roundsAt(root, logs, [5, 2], { changeCode: true, dirty: true }),
-    );
+    const status = roundsAt(root, logs, [5, 2], { changeCode: true });
+    // The verify step's own commit, then a committed source change after it.
+    commitAll(root, "verify step");
+    fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 99;\n");
+    commitAll(root, "fix");
+    const r = await countsAt(root, out, status);
     expect(r.code).toBe(0);
     const rows = countsRows(logs);
     expect(rows[0]).toMatchObject({ sourceChanged: true, loop: { recommended: "Try again" } });
@@ -1927,7 +1934,9 @@ describe("bkit decisions counts", () => {
       path.join(logs, "status.jsonl"),
       `${JSON.stringify(verifiedAt(commitAll(root)))}\n`,
     );
+    commitAll(root, "verify step");
     fs.writeFileSync(path.join(root, "src/a.ts"), "export const a = 2;\n");
+    commitAll(root, "fix");
     const r = await run(
       ["decisions", "counts", `--decision=${out}`, `--base-check=${baseFile(root, {})}`],
       root,
@@ -3627,6 +3636,7 @@ describe("bkit decisions source change from git", () => {
     const { root, logs, sha, src } = verifiedCheckout();
     const file = orchestratorPause(logs, ["Task 3 [src/a.ts:10]"], 1, false);
     const status = writeStatus(logs, [verifiedAt(sha)]);
+    commitAll(root, "chore(9-x): plan-verify attempt 1");
 
     // The flag is gone: the orchestrator no longer supplies the fact.
     const before = fs.readFileSync(status, "utf-8");
@@ -3642,7 +3652,14 @@ describe("bkit decisions source change from git", () => {
     expect(clean.code).toBe(0);
     expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });
 
+    // An uncommitted edit is no source change since the verify step's commit.
     fs.writeFileSync(src, "export const a = 2;\n");
+    const uncommitted = await run(["decisions", "counts", `--decision=${file}`], root);
+    expect(uncommitted.code).toBe(0);
+    expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: false });
+
+    // The same edit committed after the verify step's commit is.
+    commitAll(root, "fix: change a");
     const changed = await run(["decisions", "counts", `--decision=${file}`], root);
     expect(changed.code).toBe(0);
     expect(countsRowsOf(logs).at(-1)).toMatchObject({ sourceChanged: true });
@@ -3696,11 +3713,19 @@ describe("bkit decisions source change from git", () => {
     const skip = () => run(["decisions", "skip", `--file=${file}`], root);
 
     writeStatus(logs, [verifiedAt(sha)]);
+    commitAll(root, "chore(9-x): plan-verify attempt 1");
     const clean = await skip();
     expect(clean.code).toBe(0);
     expect(clean.json).toEqual({ route: "continue", problem: null });
 
+    // An uncommitted edit is no source change since the verify step's commit.
     fs.writeFileSync(src, "export const a = 2;\n");
+    const uncommitted = await skip();
+    expect(uncommitted.code).toBe(0);
+    expect(uncommitted.json).toEqual({ route: "continue", problem: null });
+
+    // The same edit committed after the verify step's commit is.
+    commitAll(root, "fix: change a");
     const changed = await skip();
     expect(changed.code).toBe(1);
     expect(changed.json.route).toBeNull();
@@ -3828,6 +3853,8 @@ describe("bkit decisions route", () => {
       ]),
       ...(o.rows?.(sha) ?? []),
     ]);
+    // The verify step's own commit: the rows land in a commit after the one `sha` names.
+    commitAll(root, "chore(7-x): plan-verify attempt 1");
     const bytes = () => [status, plan, file].map((f) => fs.readFileSync(f, "utf-8"));
     const route = (...extra: string[]) =>
       run(["decisions", "route", `--file=${file}`, ...extra], root);
@@ -4127,17 +4154,24 @@ describe("bkit decisions route", () => {
       const f = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
       const clean = await f.route();
       expect(clean.json, from).toMatchObject({ route: "continue" });
-      // A fresh pause whose header still says false, with the source edited since verify.
+      // Uncommitted edits and untracked files are no source change since the verify step's commit.
+      const u = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
+      fs.writeFileSync(path.join(u.root, "src/a.ts"), "export const a = 2;\n");
+      fs.writeFileSync(path.join(u.root, "src/new.ts"), "export const n = 1;\n");
+      expect((await u.route()).json, from).toMatchObject({ route: "continue" });
+      // A fresh pause whose header still says false, with the source changed in a commit after verify.
       const g = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
       fs.writeFileSync(path.join(g.root, "src/a.ts"), "export const a = 2;\n");
+      commitAll(g.root, "fix: change a");
       const before = fs.readFileSync(g.plan, "utf-8");
       const r = await g.route();
       expect(r.code, from).toBe(0);
       expect(r.json, from).toMatchObject({ route: from, ticked: [] });
       expect(fs.readFileSync(g.plan, "utf-8"), from).toBe(before);
-      // An untracked source file counts the same way.
+      // A committed new source file counts the same way.
       const h = fixture({ pause: pauseText({ from, loop: "B", items: ACCEPT }) });
       fs.writeFileSync(path.join(h.root, "src/new.ts"), "export const n = 1;\n");
+      commitAll(h.root, "feat: add new");
       expect((await h.route()).json, from).toMatchObject({ route: from, ticked: [] });
     }
   });
@@ -4276,6 +4310,28 @@ describe("bkit decisions route", () => {
       number: 11,
     });
   });
+
+  it("decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write", async () => {
+    const settled = pauseText({ from: "verify", loop: "B", items: ACCEPT });
+    expect(settled).toContain("From: verify\nGroup: 1\n");
+    const variants: Array<[name: string, pause: string]> = [
+      ["From line removed", settled.replace("From: verify\n", "")],
+      ["From: Verify", settled.replace("From: verify\n", "From: Verify\n")],
+      ["Group line removed on From: verify", settled.replace("Group: 1\n", "")],
+    ];
+    for (const [name, pause] of variants) {
+      for (const extra of [[], ["--rerun"]]) {
+        const label = `${name} ${extra.join(" ")}`.trim();
+        const f = fixture({ pause });
+        const before = f.bytes();
+        const r = await f.route(...extra);
+        expect(r.code, label).toBe(2);
+        expect(r.json?.route, label).not.toBe("tests");
+        expect(f.bytes(), label).toEqual(before);
+        expect(f.allowances(), label).toEqual([]);
+      }
+    }
+  });
 });
 
 describe("bkit decisions route with missing verification evidence", () => {
diff --git a/.bkit/core/engine/commands/workflow/decisions.ts b/.bkit/core/engine/commands/workflow/decisions.ts
index 3b2c1a77e..dc90b9cd1 100644
--- a/.bkit/core/engine/commands/workflow/decisions.ts
+++ b/.bkit/core/engine/commands/workflow/decisions.ts
@@ -170,6 +170,9 @@ function readBaseCheck(file: string): BaseCheck {
 /** Exit code: `check` refused the orchestrator's decision file. */
 export const EXIT_BAD_DECISION = 6;
 
+/** The `From` headers `decisions route` routes; any other exits 2. */
+const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary"] as const;
+
 /** A decision file's text, or null when the path is missing. */
 const readIf = (file: string): string | null =>
   fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
@@ -1153,7 +1156,7 @@ export const decisionsCommand: CommandSpec = {
     },
     route: {
       summary:
-        "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+        "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written.",
       use: "workflow",
       flags: [
         { name: "file", type: "string", required: true, help: "the decision file" },
@@ -1207,6 +1210,16 @@ export const decisionsCommand: CommandSpec = {
         const header = decisionFileHeader(readIf, file);
         const from = header.From ?? "";
         const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+        if (!(ROUTE_FROMS as readonly string[]).includes(from))
+          throw new CommandError(
+            EXIT.USAGE,
+            `${path.basename(file)}: From must be one of ${ROUTE_FROMS.join(", ")}, not "${header.From ?? ""}"`,
+          );
+        if (from === "verify" && group === undefined)
+          throw new CommandError(
+            EXIT.USAGE,
+            `${path.basename(file)}: a From: verify pause needs a numeric Group`,
+          );
         const plan = readRunPlan(statusFile);
         const planFile = plan?.file ?? runPlanPath(statusFile);
         const planText = plan?.text ?? null;
diff --git a/.bkit/core/engine/commands/workflow/open-decision.test.ts b/.bkit/core/engine/commands/workflow/open-decision.test.ts
index 1de6018c9..7e455bf01 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.test.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.test.ts
@@ -783,12 +783,18 @@ describe("pause settlement and live source change", () => {
       group: 1,
       ...o,
     });
-    return { root, git, sha, logs, status, write, verify };
+    /** Commit the tree the way the verify step's `steps finish` does: the row lands in a commit after `parentSha`. */
+    const commitStep = () => {
+      git("add", "-A");
+      git("commit", "-q", "-m", "chore(7-x): plan-verify attempt 1");
+    };
+    return { root, git, sha, logs, status, write, verify, commitStep };
   }
 
   it("sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source", () => {
     const r = repo();
     r.write([startRow(true), r.verify({})]);
+    r.commitStep();
     expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
     // Plan logs and ignored files are never source.
     fs.writeFileSync(path.join(r.root, "ignored.log"), "noise\n");
@@ -803,17 +809,19 @@ describe("pause settlement and live source change", () => {
     expect(skipProblem(settled.read, settled.rel)).toBeNull();
     expect(skipProblem(settled.read, settled.rel, { sourceChanged: false })).toBeNull();
 
+    // An uncommitted edit and an untracked file are not source changes since the step's commit.
     fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
-    const modified = sourceChangedSinceVerify(r.status, r.root, 1);
-    expect(modified).toBe(true);
-    expect(skipProblem(settled.read, settled.rel, { sourceChanged: modified })).toMatch(/source/i);
-
-    r.git("checkout", "--", "src/a.ts");
-    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
     fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
-    const untracked = sourceChangedSinceVerify(r.status, r.root, 1);
-    expect(untracked).toBe(true);
-    expect(skipProblem(settled.read, settled.rel, { sourceChanged: untracked })).not.toBeNull();
+    const uncommitted = sourceChangedSinceVerify(r.status, r.root, 1);
+    expect(uncommitted).toBe(false);
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: uncommitted })).toBeNull();
+
+    // The same changes, committed after the verify step's commit, count.
+    r.git("add", "src/a.ts", "src/new.ts");
+    r.git("commit", "-q", "-m", "fix: change source");
+    const committed = sourceChangedSinceVerify(r.status, r.root, 1);
+    expect(committed).toBe(true);
+    expect(skipProblem(settled.read, settled.rel, { sourceChanged: committed })).toMatch(/source/i);
     // Unknown evidence refuses too, whatever the header says.
     expect(skipProblem(settled.read, settled.rel, { sourceChanged: null })).not.toBeNull();
   });
@@ -829,12 +837,14 @@ describe("pause settlement and live source change", () => {
 
     // Another group's verification commit is no evidence for group 1.
     r.write([startRow(true), r.verify({ group: 2 })]);
+    r.commitStep();
     expect(sourceChangedSinceVerify(r.status, r.root, 2)).toBe(false);
     expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
 
     // A group verification is no evidence for the whole build.
     expect(sourceChangedSinceVerify(r.status, r.root, null)).toBeNull();
     r.write([startRow(true), r.verify({ step: "build-plan-verify-holistic", group: undefined })]);
+    r.commitStep();
     expect(sourceChangedSinceVerify(r.status, r.root, null)).toBe(false);
     expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
 
@@ -842,4 +852,49 @@ describe("pause settlement and live source change", () => {
     const saved = rowDir(orchestratorFile(), [startRow(true), countsRow({ gate: undefined })]);
     expect(skipProblem(saved.read, saved.rel, { sourceChanged: null })).not.toBeNull();
   });
+
+  /**
+   * `repo()` after a verify step: commit A (the row's `parentSha`) is the base commit, and the
+   * step's own whole-tree commit B carries the verify row plus a gate report the verification wrote.
+   */
+  function verifiedRepo() {
+    const r = repo();
+    r.write([startRow(true), r.verify({})]);
+    fs.mkdirSync(path.join(r.root, "reports"), { recursive: true });
+    fs.writeFileSync(path.join(r.root, "reports/junit.xml"), "<testsuites/>\n");
+    r.git("add", "-A");
+    r.git("commit", "-q", "-m", "chore(7-x): plan-verify attempt 1");
+    expect(r.git("status", "--porcelain")).toBe("");
+    return r;
+  }
+
+  it("sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha", () => {
+    const r = verifiedRepo();
+    expect(r.git("rev-parse", "HEAD^")).toBe(r.sha);
+    expect(r.git("show", "--name-only", "--format=", "HEAD")).toContain("reports/junit.xml");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+  });
+
+  it("sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit", () => {
+    const r = verifiedRepo();
+    // Working-tree noise never counts: an untracked code file and an uncommitted edit.
+    fs.writeFileSync(path.join(r.root, "src/new.ts"), "export const n = 1;\n");
+    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(false);
+
+    // A committed code change after the verify step's commit does count.
+    r.git("add", "src/a.ts");
+    r.git("commit", "-q", "-m", "fix: change a");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBe(true);
+  });
+
+  it("sourceChangedSinceVerify reads unknown when no commit holds the verify row", () => {
+    const r = repo();
+    r.write([startRow(true), r.verify({})]);
+    fs.writeFileSync(path.join(r.root, "src/a.ts"), "export const a = 2;\n");
+    r.git("add", "src/a.ts");
+    r.git("commit", "-q", "-m", "fix: change a");
+    expect(r.git("status", "--porcelain")).toContain("docs/");
+    expect(sourceChangedSinceVerify(r.status, r.root, 1)).toBeNull();
+  });
 });
diff --git a/.bkit/core/engine/commands/workflow/open-decision.ts b/.bkit/core/engine/commands/workflow/open-decision.ts
index 92d7056a0..f2760a47a 100644
--- a/.bkit/core/engine/commands/workflow/open-decision.ts
+++ b/.bkit/core/engine/commands/workflow/open-decision.ts
@@ -634,10 +634,12 @@ export function checkoutOf(file: string, cwd: string): string {
 }
 
 /**
- * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
- * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
- * a tracked change or an untracked, non-ignored file against it. Null when the row, its
- * `parentSha` or the commit is missing: the verification has to run again.
+ * Whether source changed since the applicable verification: a code file (`SOURCE_PATHS`, as
+ * `branches scan-diff --code`) changed in a commit between the verify step's own commit and HEAD.
+ * The step's commit is the first one after the row's `parentSha` that holds the last `DONE`
+ * `build-plan-verify` row of `group` (`build-plan-verify-holistic` when `group` is null).
+ * Untracked and uncommitted files never count. Null when the row, its `parentSha` or the commit
+ * holding the row is missing: the verification has to run again.
  */
 export function sourceChangedSinceVerify(
   statusFile: string,
@@ -662,14 +664,40 @@ export function sourceChangedSinceVerify(
   if (typeof sha !== "string" || !/^[0-9a-f]{7,64}$/i.test(sha)) return null;
   const top = checkoutOf(statusFile, cwd);
   if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok) return null;
+  const real = fs.realpathSync(top);
+  const statusRel = path.relative(real, fs.realpathSync(statusFile));
+  const stepCommit = rowCommit(top, sha, statusRel, JSON.stringify(row));
+  if (stepCommit === null) return null;
   // The run's own log folder is never source, wherever it sits.
-  const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+  const logDir = path.relative(real, fs.realpathSync(path.dirname(statusFile)));
   const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
-  const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
-  if (!diff.ok) return diff.stderr === "" ? true : null;
-  const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
-  if (!untracked.ok) return null;
-  return untracked.stdout !== "";
+  const diff = runGit(top, ["diff", "--quiet", stepCommit, "HEAD", "--", ...paths]);
+  if (diff.ok) return false;
+  return diff.stderr === "" ? true : null;
+}
+
+/**
+ * The first commit after `parentSha` on HEAD's ancestry whose `statusRel` holds the row `row`
+ * (its JSON): the step's own commit. Null when no such commit exists.
+ */
+function rowCommit(top: string, parentSha: string, statusRel: string, row: string): string | null {
+  const commits = runGit(top, [
+    "rev-list",
+    "--reverse",
+    "--ancestry-path",
+    `${parentSha}..HEAD`,
+    "--",
+    statusRel,
+  ]);
+  if (!commits.ok) return null;
+  for (const c of commits.stdout.split("\n").filter(Boolean)) {
+    const blob = runGit(top, ["show", `${c}:${statusRel}`]);
+    if (!blob.ok) continue;
+    const parsed = parseStatusLines(blob.stdout, statusRel);
+    if ("line" in parsed) continue;
+    if (parsed.rows.some((r) => JSON.stringify(r) === row)) return c;
+  }
+  return null;
 }
 
 /**
diff --git a/.bkit/core/engine/commands/workflow/status.test.ts b/.bkit/core/engine/commands/workflow/status.test.ts
index 7dfa545a8..2a0877064 100644
--- a/.bkit/core/engine/commands/workflow/status.test.ts
+++ b/.bkit/core/engine/commands/workflow/status.test.ts
@@ -2255,6 +2255,9 @@ describe("bkit status resume with an unticked takeover task", () => {
       takeoverPlan(o.ticked === true),
     );
     if (o.pause !== undefined) fs.writeFileSync(path.join(logs, "build-decision-1-1.md"), o.pause);
+    // The verify step's own commit: the rows land in a commit after the one `sha` names.
+    git("add", "-A");
+    git("commit", "-q", "-m", "chore(9-x): plan-verify attempt 1");
     return { root, status };
   }
   const verifyRow = (sha: string, step: string, extra: Record<string, unknown> = {}) =>
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 5fb1098d0..22ee1379c 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -1845,6 +1845,8 @@ describe("bkit steps finish", () => {
       group: 1,
     })}\n`;
     write(cwd, "logs/status.jsonl", started + verified);
+    git(cwd, "add", "logs/status.jsonl");
+    git(cwd, "commit", "-q", "-m", "verify step");
     write(cwd, "logs/build-decision-1-1.md", pause(["Gate: FAIL"]));
     write(cwd, "logs/build-decision-1-2.md", pause([]));
     const finishDecision = (n: number) =>
@@ -1917,19 +1919,141 @@ describe("bkit steps finish", () => {
     expect(unknown.err).toMatch(/verif/i);
     expect(fs.readFileSync(statusFile, "utf-8")).toBe(started);
 
-    // The verified commit is known, and the source changed since: the engine's reading wins.
+    // The verify step's own commit holds the row; an uncommitted edit is no source change since it.
     write(cwd, "logs/status.jsonl", started + verified);
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-q", "-m", "chore(1-x): plan-verify attempt 1");
     write(cwd, "a.ts", "export const a = 2;\n");
+    const uncommitted = await finish();
+    expect(uncommitted.code).toBe(0);
+    expect(uncommitted.json.row).toMatchObject({ step: "build-decision", route: "continue" });
+
+    // The same edit committed after the verify step's commit is a source change: the engine's reading wins.
+    write(cwd, "logs/status.jsonl", started + verified);
+    git(cwd, "add", "a.ts");
+    git(cwd, "commit", "-q", "-m", "fix: change a");
     const changed = await finish();
     expect(changed.code).toBe(1);
     expect(changed.err).toMatch(/source/i);
     expect(fs.readFileSync(statusFile, "utf-8")).toBe(started + verified);
+  });
 
-    // Source back at the verified commit: the same pause settles.
-    git(cwd, "checkout", "--", "a.ts");
-    const clean = await finish();
-    expect(clean.code).toBe(0);
-    expect(clean.json.row).toMatchObject({ step: "build-decision", route: "continue" });
+  it("steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause", async () => {
+    const cwd = repo();
+    const header = (status: string, attempt: number) => [
+      `Status: ${status}`,
+      "Question: VERIFY",
+      "From: verify",
+      "Pause step: 9",
+      "Group: 1",
+      `Verify attempt: ${attempt}`,
+      "Plan: docs/plans/x-plan.md",
+      "",
+    ];
+    // The first pause was left OPEN; a later verification (attempt 2) replaced its findings.
+    write(
+      cwd,
+      "logs/build-decision-1-1.md",
+      [
+        ...header("OPEN", 1),
+        "**Q1 — Task 3 gap:** accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: A) Accept — minor",
+        "",
+      ].join("\n"),
+    );
+    // The new pause that counters derive named after the superseded one, already answered.
+    write(
+      cwd,
+      "logs/build-decision-1-2.md",
+      [
+        ...header("DECIDED", 2),
+        "**Q1 — Task 4 gap:** accept it?",
+        "A) Accept — the item is recorded as accepted",
+        "B) Fix now — a fix task is added to the plan",
+        "Recommended: B) Fix now — real gap",
+        "Decision: Fix now — real gap",
+        "",
+      ].join("\n"),
+    );
+    const rows = [
+      { type: "workflow-started", workflow: "build", at: "2026-10-01T00:00:00Z" },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-10-01T00:10:00Z",
+        artifacts: [],
+        parentSha: git(cwd, "rev-parse", "HEAD"),
+        group: 1,
+        attempt: 1,
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:20:00Z",
+        file: "logs/build-decision-1-1.md",
+      },
+      {
+        type: "step-done",
+        workflow: "build",
+        step: "build-plan-verify",
+        status: "DONE",
+        at: "2026-10-01T00:30:00Z",
+        artifacts: [],
+        parentSha: git(cwd, "rev-parse", "HEAD"),
+        group: 1,
+        attempt: 2,
+      },
+      {
+        type: "decision-counts",
+        workflow: "build",
+        at: "2026-10-01T00:40:00Z",
+        file: "logs/build-decision-1-2.md",
+      },
+    ];
+    const statusText = rows.map((r) => JSON.stringify(r)).join("\n") + "\n";
+    write(cwd, "logs/status.jsonl", statusText);
+
+    const derived = await run(cwd, [
+      "counters",
+      "derive",
+      "--file=logs/status.jsonl",
+      "--workflow=build",
+      "--step=build-decision",
+      "--position=next",
+    ]);
+    expect(derived.code).toBe(0);
+    expect(derived.json).toMatchObject({ value: 2, count: 0 });
+
+    const r = await run(cwd, [
+      ...FINISH,
+      "--step=build-decision",
+      "--attempt-of=build-decision:next",
+      "--artifact=logs/build-decision-1-<attempt>.md",
+      "--field=route=verify",
+      "--commit=none",
+    ]);
+    expect(r.err).not.toContain("build-decision-1-2.md");
+    expect(r.code).toBe(0);
+    expect(r.json.attempt).toBe(2);
+    expect(r.json.row).toMatchObject({
+      step: "build-decision",
+      route: "verify",
+      attempt: 2,
+      artifacts: ["logs/build-decision-1-2.md"],
+    });
+    const written = fs
+      .readFileSync(path.join(cwd, "logs/status.jsonl"), "utf-8")
+      .split("\n")
+      .filter((l) => l.includes('"step":"build-decision"'));
+    expect(written).toHaveLength(1);
+    expect(JSON.parse(written[0]!)).toMatchObject({
+      attempt: 2,
+      artifacts: ["logs/build-decision-1-2.md"],
+    });
   });
 
   it("reads the agent's header, derives the attempt, writes and commits the row, prints the comment", async () => {
diff --git a/.bkit/core/engine/commands/workflow/steps.ts b/.bkit/core/engine/commands/workflow/steps.ts
index 7cfc59bab..f9f0e27d7 100644
--- a/.bkit/core/engine/commands/workflow/steps.ts
+++ b/.bkit/core/engine/commands/workflow/steps.ts
@@ -48,7 +48,12 @@ import { activeRunStart, savedPointLimit } from "./counters.js";
 import type { AskPoint } from "../../shared/settings.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
+import {
+  decisionHeader,
+  skipProblem,
+  sourceChangedSinceVerify,
+  supersededDecisionNumber,
+} from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -1134,9 +1139,11 @@ const POSITIONS = ["next", "current", "count"] as const;
 
 /**
  * `<step>:<next|current|count>[:all]` → the counter it names, from the active run, or
- * from every run of the workflow with `:all`.
+ * from every run of the workflow with `:all`. `build-decision:next` in a build run never names
+ * a pause file a later verification superseded, as `counters derive` does.
  */
 function derivedCounter(
+  cwd: string,
   file: string,
   workflow: string,
   spec: string,
@@ -1162,7 +1169,11 @@ function derivedCounter(
       `${step}: no DONE row in the active run — the step's own row is missing`,
     );
   }
-  return position === "next" ? count + 1 : count;
+  if (position !== "next") return count;
+  if (step !== "build-decision" || workflow !== "build" || !fs.existsSync(file)) return count + 1;
+  const tree = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+  const run = runNumber(readRuns(file), "build");
+  return Math.max(count + 1, supersededDecisionNumber(path.dirname(file), tree, "build", run) + 1);
 }
 
 /** The first `DONE …: description — …` line of a log, as a commit-subject fragment. */
@@ -1390,6 +1401,12 @@ function continueCheck(cwd: string, decisionFile: string | undefined, statusFile
   if (!read.ok) return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
   const header = decisionHeader(read.text);
   const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+  if (header.From === "verify" && group === null)
+    return {
+      check,
+      ok: false,
+      detail: `${decisionFile}: a From: verify pause needs a numeric Group`,
+    };
   const sourceChanged = sourceChangedSinceVerify(
     statusFile,
     cwd,
@@ -1536,10 +1553,10 @@ async function finish(ctx: RunContext): Promise<number> {
   let attempt: number | undefined;
   let derived = false;
   if (f.attemptOf !== undefined) {
-    attempt = derivedCounter(file, workflow, String(f.attemptOf), group);
+    attempt = derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group);
     derived = true;
   } else if (f.attempt === "next") {
-    attempt = derivedCounter(file, workflow, `${step}:next`, group);
+    attempt = derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group);
     derived = true;
   } else {
     attempt = nonNegativeInt(f.attempt, "attempt");
@@ -1549,7 +1566,7 @@ async function finish(ctx: RunContext): Promise<number> {
     const eq = spec.indexOf("=");
     if (eq <= 0)
       throw new CommandError(EXIT.USAGE, `--count-field "${spec}" must be key=<counter>`);
-    extras[spec.slice(0, eq)] = derivedCounter(file, workflow, spec.slice(eq + 1), group);
+    extras[spec.slice(0, eq)] = derivedCounter(ctx.cwd, file, workflow, spec.slice(eq + 1), group);
   }
   const scope = str(f.scope);
   if (scope !== undefined) extras.scope = scope;
@@ -2387,7 +2404,7 @@ export const stepsCommand: CommandSpec = {
 
         const attempt =
           f.attempt === "next"
-            ? derivedCounter(file, workflow, `${step}:next`, group)
+            ? derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group)
             : nonNegativeInt(f.attempt, "attempt");
 
         const written = writeStepRow(
@@ -2770,7 +2787,7 @@ export const stepsCommand: CommandSpec = {
           );
         const attempt =
           f.attemptOf !== undefined
-            ? derivedCounter(file!, workflow, String(f.attemptOf), group)
+            ? derivedCounter(ctx.cwd, file!, workflow, String(f.attemptOf), group)
             : nonNegativeInt(f.attempt, "attempt");
         const checks = gateChecks(ctx.cwd, {
           file,
diff --git a/.bkit/version b/.bkit/version
index 48f003c53..e123913a2 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -251,7 +251,7 @@
     ".codex/hooks/bkit-rules.cjs": "a4dc7defdd6fe2666715fae5e806b709c2e650e700d3b7c42c4a55e9107ad540",
     ".opencode/plugin/bkit-rules.js": "b76a64a03ab6cfccfdde988bf8460d60e68dc83e77faf036506b5dc2c8f47b67",
     ".bkit/router.md": "e5bc32d1bc0e29371a9cf407cb939f05fc64bd6c9502a1fe9687eba48ac7ce9f",
-    ".bkit/cli.md": "f27a7313d9592eeca79945d82212c0960639adad4fc36789cfe51bf466f25425",
+    ".bkit/cli.md": "8d5538f0293bc39b98d384a18a3f609cca3bb0d8569c0f187f1d8763d4740f86",
     ".claude/agents/bkit-build-plan-tests.md": "e228721bb7ec8e82250d4f069a2b615e928b20be2e5a507ce07eb29a7d43b709",
     ".cursor/agents/bkit-build-plan-tests.md": "1be51e80647a04eb71847ce37d52e46dafc9e48e605f7bea04f8ba08d0167ee2",
     ".opencode/agents/bkit-build-plan-tests.md": "37640e199e194059f67855b5362f75b2f59ce02f95a2d743c2c4e68b3bdaf184",
diff --git a/DETAILS.md b/DETAILS.md
index a370dfcfd..f2469600b 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -347,7 +347,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2231 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2233 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -355,7 +355,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|545| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|547| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|458| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
diff --git a/dist/commands/workflow/decisions.js b/dist/commands/workflow/decisions.js
index 1df2fd7fc..f5fc444a4 100644
--- a/dist/commands/workflow/decisions.js
+++ b/dist/commands/workflow/decisions.js
@@ -110,6 +110,8 @@ function readBaseCheck(file) {
 }
 /** Exit code: `check` refused the orchestrator's decision file. */
 export const EXIT_BAD_DECISION = 6;
+/** The `From` headers `decisions route` routes; any other exits 2. */
+const ROUTE_FROMS = ["verify", "holistic", "challenge", "tests", "summary"];
 /** A decision file's text, or null when the path is missing. */
 const readIf = (file) => fs.existsSync(file) ? fs.readFileSync(file, "utf-8") : null;
 /** The effect a bare fixed option name gets. */
@@ -920,7 +922,7 @@ export const decisionsCommand = {
             },
         },
         route: {
-            summary: "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, with nothing written.",
+            summary: "Settle an answered pause for /bkit-build: the route it takes, the step and sub-step it goes to, the loop allowance it grants and the accepted tasks it ticks, once. With --rerun, an open gate-only red pause is answered Try again first. Exit 6 for an open or invalid pause, and exit 2 for a missing or unknown From or a From: verify pause without a numeric Group, with nothing written.",
             use: "workflow",
             flags: [
                 { name: "file", type: "string", required: true, help: "the decision file" },
@@ -970,6 +972,10 @@ export const decisionsCommand = {
                 const header = decisionFileHeader(readIf, file);
                 const from = header.From ?? "";
                 const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : undefined;
+                if (!ROUTE_FROMS.includes(from))
+                    throw new CommandError(EXIT.USAGE, `${path.basename(file)}: From must be one of ${ROUTE_FROMS.join(", ")}, not "${header.From ?? ""}"`);
+                if (from === "verify" && group === undefined)
+                    throw new CommandError(EXIT.USAGE, `${path.basename(file)}: a From: verify pause needs a numeric Group`);
                 const plan = readRunPlan(statusFile);
                 const planFile = plan?.file ?? runPlanPath(statusFile);
                 const planText = plan?.text ?? null;
diff --git a/dist/commands/workflow/open-decision.js b/dist/commands/workflow/open-decision.js
index 3bbd83878..a71094429 100644
--- a/dist/commands/workflow/open-decision.js
+++ b/dist/commands/workflow/open-decision.js
@@ -535,10 +535,12 @@ export function checkoutOf(file, cwd) {
     return at < 0 ? cwd : abs.slice(0, at);
 }
 /**
- * Whether source changed since the applicable verification: the last `DONE` `build-plan-verify`
- * row of `group` (`build-plan-verify-holistic` when `group` is null) names a commit, and git shows
- * a tracked change or an untracked, non-ignored file against it. Null when the row, its
- * `parentSha` or the commit is missing: the verification has to run again.
+ * Whether source changed since the applicable verification: a code file (`SOURCE_PATHS`, as
+ * `branches scan-diff --code`) changed in a commit between the verify step's own commit and HEAD.
+ * The step's commit is the first one after the row's `parentSha` that holds the last `DONE`
+ * `build-plan-verify` row of `group` (`build-plan-verify-holistic` when `group` is null).
+ * Untracked and uncommitted files never count. Null when the row, its `parentSha` or the commit
+ * holding the row is missing: the verification has to run again.
  */
 export function sourceChangedSinceVerify(statusFile, cwd, group) {
     if (!fs.existsSync(statusFile))
@@ -560,16 +562,45 @@ export function sourceChangedSinceVerify(statusFile, cwd, group) {
     const top = checkoutOf(statusFile, cwd);
     if (!runGit(top, ["cat-file", "-e", `${sha}^{commit}`]).ok)
         return null;
+    const real = fs.realpathSync(top);
+    const statusRel = path.relative(real, fs.realpathSync(statusFile));
+    const stepCommit = rowCommit(top, sha, statusRel, JSON.stringify(row));
+    if (stepCommit === null)
+        return null;
     // The run's own log folder is never source, wherever it sits.
-    const logDir = path.relative(fs.realpathSync(top), fs.realpathSync(path.dirname(statusFile)));
+    const logDir = path.relative(real, fs.realpathSync(path.dirname(statusFile)));
     const paths = [...SOURCE_PATHS, ...(logDir === "" ? [] : [`:(exclude)${logDir}`])];
-    const diff = runGit(top, ["diff", "--quiet", sha, "--", ...paths]);
-    if (!diff.ok)
-        return diff.stderr === "" ? true : null;
-    const untracked = runGit(top, ["ls-files", "--others", "--exclude-standard", "--", ...paths]);
-    if (!untracked.ok)
+    const diff = runGit(top, ["diff", "--quiet", stepCommit, "HEAD", "--", ...paths]);
+    if (diff.ok)
+        return false;
+    return diff.stderr === "" ? true : null;
+}
+/**
+ * The first commit after `parentSha` on HEAD's ancestry whose `statusRel` holds the row `row`
+ * (its JSON): the step's own commit. Null when no such commit exists.
+ */
+function rowCommit(top, parentSha, statusRel, row) {
+    const commits = runGit(top, [
+        "rev-list",
+        "--reverse",
+        "--ancestry-path",
+        `${parentSha}..HEAD`,
+        "--",
+        statusRel,
+    ]);
+    if (!commits.ok)
         return null;
-    return untracked.stdout !== "";
+    for (const c of commits.stdout.split("\n").filter(Boolean)) {
+        const blob = runGit(top, ["show", `${c}:${statusRel}`]);
+        if (!blob.ok)
+            continue;
+        const parsed = parseStatusLines(blob.stdout, statusRel);
+        if ("line" in parsed)
+            continue;
+        if (parsed.rows.some((r) => JSON.stringify(r) === row))
+            return c;
+    }
+    return null;
 }
 /**
  * Whether source changed since the verification a verify or holistic pause judged, read from git
diff --git a/dist/commands/workflow/steps.js b/dist/commands/workflow/steps.js
index 2871b7461..499ff8b7a 100644
--- a/dist/commands/workflow/steps.js
+++ b/dist/commands/workflow/steps.js
@@ -23,7 +23,7 @@ import { CommandError, EXIT, git, isSharedBranch, parseJson, repoRoot, runGit, }
 import { activeRunStart, savedPointLimit } from "./counters.js";
 import { isResumable, runProgress, WORKFLOW_STEPS } from "./step-table.js";
 import { planFiles } from "./run-facts.js";
-import { decisionHeader, skipProblem, sourceChangedSinceVerify } from "./open-decision.js";
+import { decisionHeader, skipProblem, sourceChangedSinceVerify, supersededDecisionNumber, } from "./open-decision.js";
 import { findingGoal, mergeFindings, parseFindings, reportSection } from "./challenge.js";
 import { fidProblem, normaliseFid, readIssueTracker } from "./fids.js";
 import { buildComment } from "./issues.js";
@@ -896,9 +896,10 @@ function gateChecks(cwd, o) {
 const POSITIONS = ["next", "current", "count"];
 /**
  * `<step>:<next|current|count>[:all]` → the counter it names, from the active run, or
- * from every run of the workflow with `:all`.
+ * from every run of the workflow with `:all`. `build-decision:next` in a build run never names
+ * a pause file a later verification superseded, as `counters derive` does.
  */
-function derivedCounter(file, workflow, spec, group) {
+function derivedCounter(cwd, file, workflow, spec, group) {
     const [step, position, scope] = spec.split(":");
     if (!step ||
         !POSITIONS.includes(position ?? "") ||
@@ -914,7 +915,13 @@ function derivedCounter(file, workflow, spec, group) {
     if (position === "current" && count === 0) {
         throw new CommandError(EXIT.NO, `${step}: no DONE row in the active run — the step's own row is missing`);
     }
-    return position === "next" ? count + 1 : count;
+    if (position !== "next")
+        return count;
+    if (step !== "build-decision" || workflow !== "build" || !fs.existsSync(file))
+        return count + 1;
+    const tree = git(cwd, ["rev-parse", "--show-toplevel"]) ?? cwd;
+    const run = runNumber(readRuns(file), "build");
+    return Math.max(count + 1, supersededDecisionNumber(path.dirname(file), tree, "build", run) + 1);
 }
 /** The first `DONE …: description — …` line of a log, as a commit-subject fragment. */
 export function doneDescription(file) {
@@ -1116,6 +1123,12 @@ function continueCheck(cwd, decisionFile, statusFile) {
         return { check, ok: false, detail: `${decisionFile} is missing or unreadable` };
     const header = decisionHeader(read.text);
     const group = /^[0-9]+$/.test(header.Group ?? "") ? Number(header.Group) : null;
+    if (header.From === "verify" && group === null)
+        return {
+            check,
+            ok: false,
+            detail: `${decisionFile}: a From: verify pause needs a numeric Group`,
+        };
     const sourceChanged = sourceChangedSinceVerify(statusFile, cwd, header.From === "holistic" ? null : group);
     const problem = skipProblem((rel) => {
         const text = readTextFile(path.resolve(cwd, rel));
@@ -1238,11 +1251,11 @@ async function finish(ctx) {
     let attempt;
     let derived = false;
     if (f.attemptOf !== undefined) {
-        attempt = derivedCounter(file, workflow, String(f.attemptOf), group);
+        attempt = derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group);
         derived = true;
     }
     else if (f.attempt === "next") {
-        attempt = derivedCounter(file, workflow, `${step}:next`, group);
+        attempt = derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group);
         derived = true;
     }
     else {
@@ -1253,7 +1266,7 @@ async function finish(ctx) {
         const eq = spec.indexOf("=");
         if (eq <= 0)
             throw new CommandError(EXIT.USAGE, `--count-field "${spec}" must be key=<counter>`);
-        extras[spec.slice(0, eq)] = derivedCounter(file, workflow, spec.slice(eq + 1), group);
+        extras[spec.slice(0, eq)] = derivedCounter(ctx.cwd, file, workflow, spec.slice(eq + 1), group);
     }
     const scope = str(f.scope);
     if (scope !== undefined)
@@ -1987,7 +2000,7 @@ export const stepsCommand = {
                     }
                 }
                 const attempt = f.attempt === "next"
-                    ? derivedCounter(file, workflow, `${step}:next`, group)
+                    ? derivedCounter(ctx.cwd, file, workflow, `${step}:next`, group)
                     : nonNegativeInt(f.attempt, "attempt");
                 const written = writeStepRow(ctx.cwd, {
                     file,
@@ -2326,7 +2339,7 @@ export const stepsCommand = {
                 if (ref !== undefined && f.attemptOf !== undefined)
                     throw new CommandError(EXIT.USAGE, "--attempt-of reads the file on disk; give --attempt with --ref");
                 const attempt = f.attemptOf !== undefined
-                    ? derivedCounter(file, workflow, String(f.attemptOf), group)
+                    ? derivedCounter(ctx.cwd, file, workflow, String(f.attemptOf), group)
                     : nonNegativeInt(f.attempt, "attempt");
                 const checks = gateChecks(ctx.cwd, {
                     file,
diff --git a/docs/capabilities.md b/docs/capabilities.md
index 736ebe091..0af5ee48f 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -126,7 +126,7 @@ flowchart LR
   subgraph gn_bkit_core_engine[".bkit/core/engine"]
     n_bkit_core_engine_checks["checks<br/>325 symbols · 19 files"]
     n_bkit_core_engine_cli["cli<br/>33 symbols · 1 files"]
-    n_bkit_core_engine_commands["commands<br/>2231 symbols · 60 files"]
+    n_bkit_core_engine_commands["commands<br/>2233 symbols · 60 files"]
     n_bkit_core_engine_install["install<br/>489 symbols · 22 files"]
     n_bkit_core_engine_ledgers["ledgers<br/>254 symbols · 6 files"]
     n_bkit_core_engine_render["render<br/>68 symbols · 4 files"]
@@ -134,7 +134,7 @@ flowchart LR
     n_bkit_core_engine_tools["tools<br/>183 symbols · 4 files"]
   end
   nscripts_harvest["scripts/harvest<br/>216 symbols · 2 files"]
-  n_bkit_core_engine_commands -->|545| n_bkit_core_engine_ledgers
+  n_bkit_core_engine_commands -->|547| n_bkit_core_engine_ledgers
   n_bkit_core_engine_commands -->|458| n_bkit_core_engine_shared
   n_bkit_core_engine_commands -->|246| n_bkit_core_engine_install
   n_bkit_core_engine_install -->|198| n_bkit_core_engine_shared
@@ -279,7 +279,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_completeness["completeness<br/>4 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_context["context<br/>92 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_counters["counters<br/>30 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>30 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_decisions["decisions<br/>31 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_disk["disk<br/>56 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_fids["fids<br/>58 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_guard["guard<br/>12 symbols · 1 files"]
@@ -288,7 +288,7 @@ flowchart LR
         n_bkit_core_engine_commands_workflow_ledgers["ledgers<br/>137 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_locks["locks<br/>41 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_loops["loops<br/>8 symbols · 1 files"]
-        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>62 symbols · 1 files"]
+        n_bkit_core_engine_commands_workflow_open_decision["open-decision<br/>63 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plan_blocks["plan-blocks<br/>48 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_plans["plans<br/>15 symbols · 1 files"]
         n_bkit_core_engine_commands_workflow_prs["prs<br/>57 symbols · 1 files"]
@@ -358,7 +358,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|43| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_issues -->|42| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_ci_ci -->|39| n_bkit_core_engine_commands_lib
-  n_bkit_core_engine_commands_workflow_steps -->|36| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|37| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|35| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_workflows -->|34| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_status -->|33| n_bkit_core_engine_ledgers_status
@@ -389,11 +389,11 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_workflow_ledgers
   n_bkit_core_engine_commands_workflow_branches -->|20| n_bkit_core_engine_commands_land
   n_bkit_core_engine_commands_workflow_locks -->|20| n_bkit_core_engine_commands_lib
+  n_bkit_core_engine_commands_workflow_steps -->|20| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_steps -->|20| n_bkit_core_engine_commands_workflow_tests
   n_bkit_core_engine_commands_workflow_branches -->|19| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_checks_before_index -->|19| n_bkit_core_engine_checks_before_repo
   n_bkit_core_engine_commands_workflow_runs -->|19| n_bkit_core_engine_commands_workflow_ledgers
-  n_bkit_core_engine_commands_workflow_steps -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tasks -->|19| n_bkit_core_engine_commands_workflow_plan_blocks
   n_bkit_core_engine_commands_workflow_tracker -->|19| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_workflows -->|19| n_bkit_core_engine_commands_workflow_issues
@@ -451,6 +451,7 @@ flowchart LR
   n_bkit_core_engine_commands_install_upgrade -->|12| n_bkit_core_engine_render_models
   n_bkit_core_engine_commands_setup_setup -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_decisions -->|12| n_bkit_core_engine_ledgers_status
+  n_bkit_core_engine_commands_workflow_open_decision -->|12| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_repo -->|12| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_run_facts -->|12| n_bkit_core_engine_shared_json
   n_bkit_core_engine_commands_workflow_steps -->|12| n_bkit_core_engine_commands_workflow_challenge
@@ -464,8 +465,8 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_status
   n_bkit_core_engine_commands_workflow_ledgers -->|11| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_locks -->|11| n_bkit_core_engine_ledgers_status
-  n_bkit_core_engine_commands_workflow_open_decision -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_runs -->|11| n_bkit_core_engine_commands_workflow_tracker
+  n_bkit_core_engine_commands_workflow_steps -->|11| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_tests -->|11| n_bkit_core_engine_ledgers_status
   n_bkit_core_engine_commands_workflow_tracker -->|11| n_bkit_core_engine_commands_workflow_locks
   n_bkit_core_engine_commands_workflow_worktrees -->|11| n_bkit_core_engine_ledgers_status
@@ -498,7 +499,6 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_branches -->|9| n_bkit_core_engine_ledgers_telemetry
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_runs -->|9| n_bkit_core_engine_commands_workflow_repo
-  n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_open_decision
   n_bkit_core_engine_commands_workflow_steps -->|9| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_tracker -->|9| n_bkit_core_engine_commands_workflow_fids
   n_bkit_core_engine_install_modules_antigravity -->|9| n_bkit_core_engine_shared_package_roots
@@ -591,6 +591,7 @@ flowchart LR
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_shared_settings
   n_bkit_core_engine_commands_workflow_issues -->|6| n_bkit_core_engine_commands_workflow_audit_report
   n_bkit_core_engine_commands_workflow_open_decision -->|6| n_bkit_core_engine_commands_workflow_plan_blocks
+  n_bkit_core_engine_commands_workflow_open_decision -->|6| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_plans -->|6| n_bkit_core_engine_commands_workflow_tracker
   n_bkit_core_engine_commands_workflow_steps -->|6| n_bkit_core_engine_commands_workflow_step_table
   n_bkit_core_engine_commands_workflow_summary -->|6| n_bkit_core_engine_commands_workflow_summary_findings
@@ -983,6 +984,7 @@ flowchart LR
   linkStyle 256 stroke:#59636e80,stroke-width:2px
   linkStyle 257 stroke:#59636e80,stroke-width:2px
   linkStyle 258 stroke:#59636e80,stroke-width:2px
+  linkStyle 259 stroke:#59636e80,stroke-width:2px
 ```
 
 <!-- graphify:end -->
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 46c2c0988..818064cd7 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -384,3 +384,4 @@
 {"schema":3,"ts":1796935689605,"firstTs":1796904157777,"updates":3,"kind":"failure","key":"tracker-header-asserts-labels-nonempty-vs-null-fallback","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manual","step":"manager-landing"},"references":["#1135",".bkit/instructions.md",".bkit/core/workflows/bkit-build.md","8d5e309b6"],"summary":"Outside /bkit-auto, a Linear or Jira issue with no labels at Step 1 leaves LABELS empty after a failed label read, so the header's non-empty assertion blocks the MCP label fallback.","description":"The 1135 fix exempts only the /bkit-auto failure fallback from the Linear and Jira header rule that STATE and LABELS are non-empty before tool calls. In design, plan, build, debug and ship, a failed label read holds the Step 1 `--label` snapshot as `LABELS`; when the issue had no labels at Step 1 that snapshot is empty, and the header assertion then stops the fallback write. Found by the manager's fresh review of 1135 at landing.","severity":"LOW","status":"OPEN"}
 {"schema":3,"ts":1796935689606,"firstTs":1796935689606,"updates":1,"kind":"failure","key":"transition-labels-empty-snapshot-keeps-old-phase","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"manual","step":"manager-landing"},"references":["#1135",".bkit/core/engine/commands/workflow/issues.ts"],"summary":"transitionLabels computes the labels to remove from the passed snapshot, so an empty snapshot leaves the old workflow and next:* labels on the issue at a phase start.","description":"`transitionLabels` (`.bkit/core/engine/commands/workflow/issues.ts:236`) derives `remove` from the label snapshot it is given. When that snapshot is empty (a failed or skipped read), nothing is removed, so a phase start adds the new `bkit:*` label beside the previous workflow label and any `next:*` label. Pre-existing; found by the manager's fresh review of 1135 at landing.","severity":"MEDIUM","status":"OPEN"}
 {"schema":3,"ts":1796981953389,"firstTs":1796981953389,"updates":1,"kind":"failure","key":".bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-verify-holistic","subagent":"bkit-build-plan-verify","model":"claude-opus-5-5"},"references":["#1001",".bkit/core/engine/commands/workflow/open-decision.ts",".bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts","4cf31ee1f"],"category":"testing","summary":"The real-CLI missing-verification recovery test fails on an unloaded machine and passes under load, because supersededPause compares a whole-second verify row time with the pause file's millisecond mtime.","description":"`supersededPause` (`.bkit/core/engine/commands/workflow/open-decision.ts:883-903`) treats a pause as replaced only when a later DONE verify row has `Date.parse(at) > made`, where `at` is whole seconds (`statusTimestamp`, `ledgers/status.ts:675`) and `made` is the decision file's `mtimeMs` when no `decision-counts` row exists. When the fresh verification is recorded in the same wall-clock second as the pause file was written, the pause is not replaced and `status resume` still returns its questions. At HEAD 4cf31ee1f, load ~2.5, the test failed 6 of 6 runs at `planned-test-lock.integration.test.ts:1205` (`expected 2 to be null`, about 750ms); the holistic gate runs under higher load passed it (4156-4363ms).","rootCause":"Whole-second status timestamps compared with a strict greater-than against a millisecond file mtime.","severity":"MEDIUM","status":"OPEN"}
+{"schema":3,"ts":1797040590875,"firstTs":1797040590875,"updates":1,"kind":"failure","key":"build-plan-added-takeover-never-pending","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-plan-gaps-remediate"},"references":["1001-build-engine-routes",".bkit/core/engine/commands/workflow/open-decision.ts",".bkit/core/engine/commands/workflow/tasks.ts","docs/plans/202612/1001-build-engine-routes-plan.md","15c497544"],"category":"workflow","severity":"MEDIUM","summary":"A takeover group the plan adds is never pending, so the build's Pending takeovers route cannot run it before a verify or a Decision Pause","description":"Found by the 1001 build (group 4) on 2026-12-12. An owner's Fix now direction changed what 11 planned tests from earlier tasks must assert, and the code steps did not edit those tests, so `steps finish` refused nothing and wrote no `build-takeover` row. The build added takeover group 5 (TASKS 12-13, commit 15c497544) to the plan and `tests plan-check` lists all 11 as takeovers, but `pendingTakeoverGroups` (`.bkit/core/engine/commands/workflow/open-decision.ts:752`) counts a task only when a `build-takeover` status row names it, and only `steps finish` writes that row; no verb records one. So `tasks takeover --pending` prints null and Step 8's Pending takeovers section cannot run the tests step for the group before the verify or the Decision Pause; the planned tests stay red until the Group Loop reaches the group in plan order. `tests red` itself accepts such a group: it derives takeovers from the plan (`planTakeovers`) and records a passing rewrite as taken-over or updated (`.bkit/core/engine/commands/workflow/tests.ts:3862-3880`). Open work: let a plan-added takeover task count as pending.","status":"OPEN"}
