diff --git a/.bkit/core/engine/commands/workflow/counters.test.ts b/.bkit/core/engine/commands/workflow/counters.test.ts
index f7b6db60e..381262b45 100644
--- a/.bkit/core/engine/commands/workflow/counters.test.ts
+++ b/.bkit/core/engine/commands/workflow/counters.test.ts
@@ -163,6 +163,121 @@ it("loopProgress reports trend closing when a plan-only fix reduces verify failu
 it("loopProgress counts only substantive current-plan fixes for holistic progress", async () => {
   await expect(planProgressMatrix(true)).resolves.toBeUndefined();
 });
+
+it("loopProgress counts substantive current-plan fixes in a nested subdirectory checkout", async () => {
+  const repoRoot = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-sub-plan-")));
+  dirs.push(repoRoot);
+  const git = (...args: string[]) => {
+    const r = spawnSync("git", ["-c", "user.email=t@t", "-c", "user.name=t", ...args], {
+      cwd: repoRoot,
+      encoding: "utf8",
+    });
+    expect(r.status, r.stderr).toBe(0);
+    return r.stdout.trim();
+  };
+  git("init", "-q");
+  const subCwd = path.join(repoRoot, "packages/app");
+  const logs = path.join(subCwd, "docs/plans/202610/logs/1-x");
+  fs.mkdirSync(logs, { recursive: true });
+  const plan = path.join(subCwd, "docs/plans/202610/1-x-plan.md");
+  const original = "# Plan\n- [ ] **TASK 1:** Fix\n  - **DONE WHEN:** old criterion\n";
+  fs.writeFileSync(plan, original);
+  git("add", "-A");
+  git("commit", "-qm", "base");
+  const first = git("rev-parse", "HEAD");
+
+  fs.writeFileSync(plan, original.replace("old criterion", "updated criterion"));
+  git("add", "-A");
+  git("commit", "-qm", "substantive plan fix");
+  const last = git("rev-parse", "HEAD");
+
+  const file = path.join(logs, "status.jsonl");
+  const rows = [
+    started("build", "2026-10-01T00:00:00Z"),
+    done("build", "build-plan-verify", "2026-10-01T00:01:00Z", {
+      failures: 5,
+      parentSha: first,
+      group: 1,
+      scope: "same",
+      attempt: 1,
+    }),
+    done("build", "build-plan-verify", "2026-10-01T00:02:00Z", {
+      failures: 2,
+      parentSha: last,
+      group: 1,
+      scope: "same",
+      attempt: 2,
+    }),
+  ];
+  fs.writeFileSync(file, rows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+  git("add", "-A");
+  git("commit", "-qm", "record verify rounds");
+
+  const direct = loopProgress(
+    file,
+    subCwd,
+    "build",
+    "build-plan-verify",
+    "build-plan-gaps-remediate",
+    1,
+  );
+  expect(direct.codeChanged).toBe(true);
+  expect(direct.trend).toBe("closing");
+
+  const progress = await run(
+    [
+      "counters",
+      "progress",
+      `--file=${file}`,
+      "--workflow=build",
+      "--check=build-plan-verify",
+      "--fix=build-plan-gaps-remediate",
+      "--group=1",
+    ],
+    subCwd,
+  );
+  expect(progress.code, progress.err).toBe(0);
+  expect(progress.json.codeChanged).toBe(true);
+  expect(progress.json.trend).toBe("closing");
+
+  // Tick-only control in the same nested subdirectory checkout stays stuck.
+  git("checkout", first, "--", "packages/app/docs/plans/202610/1-x-plan.md");
+  fs.writeFileSync(plan, original.replace("[ ]", "[x]"));
+  git("add", "-A");
+  git("commit", "-qm", "tick only");
+  const tickSha = git("rev-parse", "HEAD");
+  const tickRows = [
+    started("build", "2026-10-01T00:00:00Z"),
+    done("build", "build-plan-verify", "2026-10-01T00:01:00Z", {
+      failures: 5,
+      parentSha: first,
+      group: 1,
+      scope: "same",
+      attempt: 1,
+    }),
+    done("build", "build-plan-verify", "2026-10-01T00:02:00Z", {
+      failures: 2,
+      parentSha: tickSha,
+      group: 1,
+      scope: "same",
+      attempt: 2,
+    }),
+  ];
+  fs.writeFileSync(file, tickRows.map((r) => JSON.stringify(r)).join("\n") + "\n");
+  git("add", "-A");
+  git("commit", "-qm", "record tick-only verify rounds");
+
+  const tickDirect = loopProgress(
+    file,
+    subCwd,
+    "build",
+    "build-plan-verify",
+    "build-plan-gaps-remediate",
+    1,
+  );
+  expect(tickDirect.codeChanged).toBe(false);
+  expect(tickDirect.trend).toBe("stuck");
+});
 afterEach(() => {
   for (const d of dirs.splice(0)) fs.rmSync(d, { recursive: true, force: true });
 });
diff --git a/.bkit/core/engine/commands/workflow/counters.ts b/.bkit/core/engine/commands/workflow/counters.ts
index 394877921..9eba1c494 100644
--- a/.bkit/core/engine/commands/workflow/counters.ts
+++ b/.bkit/core/engine/commands/workflow/counters.ts
@@ -805,9 +805,27 @@ export function loopProgress(
     )
       return source;
     const top = checkoutOf(file, cwd);
-    const plan = path.relative(top, runPlanPath(path.resolve(cwd, file)));
-    const before = runGit(top, ["show", `${from.parentSha}:${plan}`]);
-    const after = runGit(top, ["show", `${to.parentSha}:${plan}`]);
+    const gitTop = git(top, ["rev-parse", "--show-toplevel"]);
+    if (gitTop === null) return false;
+    const realpath = fs.realpathSync.native ?? fs.realpathSync;
+    const canonical = (p: string) => {
+      try {
+        return realpath(p);
+      } catch {
+        return path.resolve(p);
+      }
+    };
+    const root = canonical(gitTop);
+    const planAbs = path.resolve(
+      canonical(top),
+      path.relative(path.resolve(top), runPlanPath(path.resolve(cwd, file))),
+    );
+    const rel = path.relative(root, planAbs);
+    if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
+      return false;
+    const plan = rel.split(path.sep).join("/");
+    const before = runGit(root, ["show", `${from.parentSha}:${plan}`]);
+    const after = runGit(root, ["show", `${to.parentSha}:${plan}`]);
     if (!before.ok || !after.ok) return false;
     const normalize = (text: string) => text.replace(/^(\s*- )\[[ xX]\]/gm, "$1[ ]");
     return normalize(before.stdout) !== normalize(after.stdout);
diff --git a/.bkit/core/engine/commands/workflow/steps.test.ts b/.bkit/core/engine/commands/workflow/steps.test.ts
index 30e78847d..280210f75 100644
--- a/.bkit/core/engine/commands/workflow/steps.test.ts
+++ b/.bkit/core/engine/commands/workflow/steps.test.ts
@@ -171,6 +171,111 @@ it("steps finish build-plan-verify refuses --plan and --green paths traversing o
   await expect(finishContainmentMatrix()).resolves.toBeUndefined();
 });
 
+const readsMatchingTarget = (reads: string[], target: string) =>
+  reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target);
+
+it("steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout", async () => {
+  const cwd = repo();
+  const body =
+    "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+  write(
+    cwd,
+    "logs/verify-1.md",
+    "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\nGroup 1\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n",
+  );
+  write(cwd, "plan.md", body);
+  write(cwd, "green.md", green);
+  write(
+    cwd,
+    "package.json",
+    JSON.stringify({
+      scripts: {
+        "bkit:generate": "node -e \"require('fs').writeFileSync('generated-marker','ran')\"",
+      },
+    }),
+  );
+  git(cwd, "add", "-A");
+  git(cwd, "commit", "-qm", "fixture");
+
+  const nested = path.join(cwd, ".worktrees/child");
+  git(cwd, "worktree", "add", "-q", "-b", "feat/child", nested);
+  const nestedPlan = path.join(nested, "plan.md");
+  const nestedGreen = path.join(nested, "green.md");
+  const baseArgs = [
+    "steps",
+    "finish",
+    "--file=logs/status.jsonl",
+    "--workflow=build",
+    "--step=build-plan-verify",
+    "--group=1",
+    "--attempt-of=build-plan-verify:next",
+    "--agent=bkit-build-plan-verify",
+    "--artifact=logs/verify-1.md",
+    "--message=chore(1-x): verify",
+  ];
+
+  for (const [extra, target] of [
+    [["--plan=.worktrees/child/plan.md", "--green=green.md"], nestedPlan],
+    [["--plan=plan.md", "--green=.worktrees/child/green.md"], nestedGreen],
+    [["--plan=.git/HEAD", "--green=green.md"], path.join(cwd, ".git/HEAD")],
+  ] as const) {
+    const head = git(cwd, "rev-parse", "HEAD");
+    const status = git(cwd, "status", "--porcelain");
+    const index = git(cwd, "write-tree");
+    vi.mocked(fs.readFileSync).mockClear();
+    const result = await run(cwd, [...baseArgs, ...extra]);
+    const reads = vi.mocked(fs.readFileSync).mock.calls.map((call) => String(call[0]));
+    expect(result.code, `${extra.join(" ")}: ${result.err}`).toBe(2);
+    expect(readsMatchingTarget(reads, target)).toEqual([]);
+    expect(fs.readFileSync(nestedPlan, "utf8")).toBe(body);
+    expect(fs.readFileSync(path.join(cwd, "plan.md"), "utf8")).toBe(body);
+    expect(fs.existsSync(path.join(cwd, "generated-marker"))).toBe(false);
+    expect(fs.existsSync(path.join(cwd, "logs/status.jsonl"))).toBe(false);
+    expect(git(cwd, "status", "--porcelain")).toBe(status);
+    expect(git(cwd, "write-tree")).toBe(index);
+    expect(git(cwd, "rev-parse", "HEAD")).toBe(head);
+  }
+});
+
+it("steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root", async () => {
+  const realRoot = repo();
+  const body =
+    "# Plan\n<!-- bkit:group 1 start -->\n### TASK GROUP 1: Demo\n<!-- bkit:task 1 start -->\n- [ ] **TASK 1:** First\n<!-- bkit:task 1 end -->\n<!-- bkit:group 1 end -->\n";
+  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+  write(
+    realRoot,
+    "logs/verify-1.md",
+    "Verdict: PASS\nFailures: 0\nFixable: false\nTasks: 1\nLoosened: none\n\n<!-- verdict:end -->\n\n# Verify\n\n## Scope\nGroup 1\n\n## Groups Verified\nGroup 1\n\n## Integration Gaps\nNone\n\n## Previously Attempted\nNone\n\n## Notes\nSatisfied.\n\n## Identified Gaps Log\nNone\n",
+  );
+  write(realRoot, "plan.md", body);
+  write(realRoot, "green.md", green);
+  git(realRoot, "add", "-A");
+  git(realRoot, "commit", "-qm", "fixture");
+
+  const linkParent = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-steps-link-")));
+  dirs.push(linkParent);
+  const symlinkRoot = path.join(linkParent, "checkout-link");
+  fs.symlinkSync(realRoot, symlinkRoot);
+
+  const result = await run(realRoot, [
+    "steps",
+    "finish",
+    "--file=logs/status.jsonl",
+    "--workflow=build",
+    "--step=build-plan-verify",
+    "--group=1",
+    "--attempt-of=build-plan-verify:next",
+    "--agent=bkit-build-plan-verify",
+    "--artifact=logs/verify-1.md",
+    "--message=chore(1-x): verify",
+    `--plan=${path.join(symlinkRoot, "plan.md")}`,
+    `--green=${path.join(symlinkRoot, "green.md")}`,
+  ]);
+  expect(result.code, result.err).toBe(0);
+  expect(fs.readFileSync(path.join(realRoot, "plan.md"), "utf8")).toContain("- [x] **TASK 1:**");
+});
+
 const dirs: string[] = [];
 afterEach(() => {
   pkgRootOverride.dir = null;
diff --git a/.bkit/core/engine/commands/workflow/tasks.test.ts b/.bkit/core/engine/commands/workflow/tasks.test.ts
index 494fd3f06..b5b01c229 100644
--- a/.bkit/core/engine/commands/workflow/tasks.test.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.test.ts
@@ -20,7 +20,7 @@ import { localLimit } from "../../../../../vitest.timeout-budget";
 import { CONFIG_DEFAULTS } from "../../shared/settings";
 import { runCommand } from "../lib";
 import { parsePlanBlocks } from "./plan-blocks";
-import { addTakeoverTasks, gappedTasks, tasksCommand } from "./tasks";
+import { addTakeoverTasks, containedPlanInput, gappedTasks, tasksCommand } from "./tasks";
 import { checkPlanText, planTakeovers } from "./tests";
 
 vi.mock("node:fs", async (importOriginal) => {
@@ -103,6 +103,92 @@ async function taskContainmentMatrix() {
 it("tasks rejects escaped plan green and decision inputs before reading or ticking", async () => {
   await expect(taskContainmentMatrix()).resolves.toBeUndefined();
 });
+
+const readsMatchingTarget = (reads: string[], target: string) =>
+  reads.filter((file) => fs.existsSync(file) && fs.realpathSync(file) === target);
+
+it("containedPlanInput and tasks tick refuse nested linked worktree and .git paths from main checkout", async () => {
+  const body = planText(group(1, task(1)));
+  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+  cwd = repo({ "plan.md": body, "green.md": green });
+  const nested = path.join(cwd, ".worktrees/child");
+  git(cwd, "worktree", "add", "-q", "-b", "feat/child", nested);
+  const nestedPlan = path.join(nested, "plan.md");
+  const nestedGreen = path.join(nested, "green.md");
+  const gitHead = path.join(cwd, ".git/HEAD");
+  const readSpy = vi.mocked(fs.readFileSync);
+
+  expect(containedPlanInput(cwd, "plan.md")).toBe(path.join(cwd, "plan.md"));
+  expect(containedPlanInput(nested, "plan.md")).toBe(nestedPlan);
+  for (const blocked of [
+    ".worktrees/child/plan.md",
+    nestedPlan,
+    ".worktrees/child/green.md",
+    ".git/HEAD",
+    gitHead,
+  ]) {
+    expect(() => containedPlanInput(cwd, blocked), blocked).toThrowError(
+      expect.objectContaining({ code: 2 }),
+    );
+  }
+
+  try {
+    for (const [args, target] of [
+      [["tick", "--group=1", "--tasks=1", "--plan=.worktrees/child/plan.md"], nestedPlan],
+      [["tick", "--group=1", "--tasks=1", `--plan=${nestedPlan}`], nestedPlan],
+      [
+        ["tick", "--group=1", "--tasks=1", "--plan=plan.md", "--green=.worktrees/child/green.md"],
+        nestedGreen,
+      ],
+      [["tick", "--group=1", "--tasks=1", "--plan=.git/HEAD"], gitHead],
+    ] as const) {
+      readSpy.mockClear();
+      const result = await run([...args]);
+      const reads = readSpy.mock.calls.map((call) => String(call[0]));
+      expect(result.code, `${args.join(" ")}: ${result.err}`).toBe(2);
+      expect(readsMatchingTarget(reads, target)).toEqual([]);
+      expect(read(nestedPlan)).toBe(body);
+      expect(read(path.join(cwd, "plan.md"))).toBe(body);
+    }
+  } finally {
+    readSpy.mockClear();
+  }
+});
+
+it("tasks accepts absolute plan green and decision paths through a symlinked checkout root", async () => {
+  const body = planText(group(1, task(1)));
+  const green = "Gaps: 0\nUnproven: 0\n\n<!-- verdict:end -->\n\n## Gaps\n\nNone\n";
+  const decision = "Status: DECIDED\nQuestion: VERIFY_GAPS\nFrom: verify\nGroup: 1\n";
+  const realRoot = repo({ "plan.md": body, "green.md": green, "decision.md": decision });
+  const linkParent = tmp();
+  const symlinkRoot = path.join(linkParent, "checkout-link");
+  fs.symlinkSync(realRoot, symlinkRoot);
+
+  cwd = realRoot;
+  const fromReal = await run([
+    "tick",
+    `--plan=${path.join(symlinkRoot, "plan.md")}`,
+    `--green=${path.join(symlinkRoot, "green.md")}`,
+    `--decision=${path.join(symlinkRoot, "decision.md")}`,
+    "--group=1",
+    "--tasks=1",
+  ]);
+  expect(fromReal.code, fromReal.err).toBe(0);
+  expect(read(path.join(realRoot, "plan.md"))).toContain("- [x] **TASK 1:**");
+
+  fs.writeFileSync(path.join(realRoot, "plan.md"), body);
+  cwd = symlinkRoot;
+  const fromSymlink = await run([
+    "tick",
+    `--plan=${path.join(realRoot, "plan.md")}`,
+    `--green=${path.join(realRoot, "green.md")}`,
+    `--decision=${path.join(realRoot, "decision.md")}`,
+    "--group=1",
+    "--tasks=1",
+  ]);
+  expect(fromSymlink.code, fromSymlink.err).toBe(0);
+  expect(read(path.join(realRoot, "plan.md"))).toContain("- [x] **TASK 1:**");
+});
 const tmp = () => {
   const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-tasks-")));
   dirs.push(d);
diff --git a/.bkit/core/engine/commands/workflow/tasks.ts b/.bkit/core/engine/commands/workflow/tasks.ts
index 600238410..b02c4d7a5 100644
--- a/.bkit/core/engine/commands/workflow/tasks.ts
+++ b/.bkit/core/engine/commands/workflow/tasks.ts
@@ -74,7 +74,8 @@ export function containedPlanInput(cwd: string, arg: string): string {
   const refuse = () => {
     throw new CommandError(EXIT.USAGE, `${arg} must name a file inside the checkout`);
   };
-  if (outside(path.resolve(cwd), file)) refuse();
+  if (!path.isAbsolute(arg) && outside(path.resolve(cwd), file)) refuse();
+  const realpath = fs.realpathSync.native ?? fs.realpathSync;
   try {
     let existing = file;
     while (!fs.lstatSync(existing, { throwIfNoEntry: false })) {
@@ -82,7 +83,24 @@ export function containedPlanInput(cwd: string, arg: string): string {
       if (parent === existing) refuse();
       existing = parent;
     }
-    if (outside(fs.realpathSync(cwd), fs.realpathSync(existing))) refuse();
+    const realRoot = realpath(cwd);
+    const realExisting = realpath(existing);
+    if (outside(realRoot, realExisting)) refuse();
+    const realTarget =
+      existing === file ? realExisting : path.join(realExisting, path.relative(existing, file));
+    const rel = path.relative(realRoot, realTarget);
+    if (rel !== "") {
+      let cur = realRoot;
+      for (const seg of rel.split(path.sep)) {
+        if (seg.toLowerCase() === ".git") refuse();
+        cur = path.join(cur, seg);
+        if (
+          fs.statSync(cur, { throwIfNoEntry: false })?.isDirectory() === true &&
+          fs.lstatSync(path.join(cur, ".git"), { throwIfNoEntry: false }) !== undefined
+        )
+          refuse();
+      }
+    }
   } catch (error) {
     if (error instanceof CommandError) throw error;
     refuse();
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 69545a4ad..7b145f9c4 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -326,3 +326,4 @@
 {"schema":3,"ts":1797927571635,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":31,"lastConfirmed":1797927571635}
 {"schema":3,"ts":1797928443570,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":32,"lastConfirmed":1797928443570}
 {"schema":3,"ts":1797928449357,"kind":"friction","key":"tracker-comment/comment-lock","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-lock"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment lock unavailable","description":"plan comment reporting encountered an exhausted lock problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":33,"lastConfirmed":1797928449357}
+{"schema":3,"ts":1798337465196,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":27,"lastConfirmed":1798337465196}
diff --git a/dist/commands/workflow/counters.js b/dist/commands/workflow/counters.js
index 54f6705cf..a4239abb5 100644
--- a/dist/commands/workflow/counters.js
+++ b/dist/commands/workflow/counters.js
@@ -570,9 +570,26 @@ export function loopProgress(file, cwd, workflow, check, _fix, group, sinceClean
             to.failures >= from.failures)
             return source;
         const top = checkoutOf(file, cwd);
-        const plan = path.relative(top, runPlanPath(path.resolve(cwd, file)));
-        const before = runGit(top, ["show", `${from.parentSha}:${plan}`]);
-        const after = runGit(top, ["show", `${to.parentSha}:${plan}`]);
+        const gitTop = git(top, ["rev-parse", "--show-toplevel"]);
+        if (gitTop === null)
+            return false;
+        const realpath = fs.realpathSync.native ?? fs.realpathSync;
+        const canonical = (p) => {
+            try {
+                return realpath(p);
+            }
+            catch {
+                return path.resolve(p);
+            }
+        };
+        const root = canonical(gitTop);
+        const planAbs = path.resolve(canonical(top), path.relative(path.resolve(top), runPlanPath(path.resolve(cwd, file))));
+        const rel = path.relative(root, planAbs);
+        if (rel === "" || rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel))
+            return false;
+        const plan = rel.split(path.sep).join("/");
+        const before = runGit(root, ["show", `${from.parentSha}:${plan}`]);
+        const after = runGit(root, ["show", `${to.parentSha}:${plan}`]);
         if (!before.ok || !after.ok)
             return false;
         const normalize = (text) => text.replace(/^(\s*- )\[[ xX]\]/gm, "$1[ ]");
diff --git a/dist/commands/workflow/tasks.js b/dist/commands/workflow/tasks.js
index 2d3a4211d..31f0ec9d6 100644
--- a/dist/commands/workflow/tasks.js
+++ b/dist/commands/workflow/tasks.js
@@ -36,8 +36,9 @@ export function containedPlanInput(cwd, arg) {
     const refuse = () => {
         throw new CommandError(EXIT.USAGE, `${arg} must name a file inside the checkout`);
     };
-    if (outside(path.resolve(cwd), file))
+    if (!path.isAbsolute(arg) && outside(path.resolve(cwd), file))
         refuse();
+    const realpath = fs.realpathSync.native ?? fs.realpathSync;
     try {
         let existing = file;
         while (!fs.lstatSync(existing, { throwIfNoEntry: false })) {
@@ -46,8 +47,23 @@ export function containedPlanInput(cwd, arg) {
                 refuse();
             existing = parent;
         }
-        if (outside(fs.realpathSync(cwd), fs.realpathSync(existing)))
+        const realRoot = realpath(cwd);
+        const realExisting = realpath(existing);
+        if (outside(realRoot, realExisting))
             refuse();
+        const realTarget = existing === file ? realExisting : path.join(realExisting, path.relative(existing, file));
+        const rel = path.relative(realRoot, realTarget);
+        if (rel !== "") {
+            let cur = realRoot;
+            for (const seg of rel.split(path.sep)) {
+                if (seg.toLowerCase() === ".git")
+                    refuse();
+                cur = path.join(cur, seg);
+                if (fs.statSync(cur, { throwIfNoEntry: false })?.isDirectory() === true &&
+                    fs.lstatSync(path.join(cur, ".git"), { throwIfNoEntry: false }) !== undefined)
+                    refuse();
+            }
+        }
     }
     catch (error) {
         if (error instanceof CommandError)
diff --git a/docs/deferrals.jsonl b/docs/deferrals.jsonl
index 879ffc203..57a7b57f4 100644
--- a/docs/deferrals.jsonl
+++ b/docs/deferrals.jsonl
@@ -859,3 +859,5 @@
 {"schema":3,"ts":1797837788493,"firstTs":1797837788493,"updates":1,"kind":"deferral","key":"543-oos-cloud-state","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["https://github.com/cbartens/bkit/issues/543","docs/plans/202612/logs/543-show-unconfigured-setup/plan-v1-draft.md § Out of Scope"],"reason":"scope-declared","status":"OPEN","type":"feature","category":"architecture","severity":"LOW","summary":"Cloud dashboard detection is outside the host setup parity plan","description":"The issue explicitly excludes detecting cloud/dashboard state beyond local artifacts. All tips in this plan retain local-only checks.","remediation":"Use a separate boundary design with live tests if the owner expands scope."}
 {"schema":3,"ts":1797840868214,"firstTs":1797840868214,"updates":1,"kind":"deferral","key":"1310-load-limit-policy","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["https://github.com/cbartens/bkit/issues/1310","docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md#out-of-scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Load-limit and wait-budget policy changes remain outside the machine-load timing plan.","description":"Issue 1310 explicitly excludes changing the load limit or waiting budget; measure current policy first.","remediation":"Owner may propose policy changes after reviewing load-wait measurements.","status":"OPEN"}
 {"schema":3,"ts":1797840868217,"firstTs":1797840868217,"updates":1,"kind":"deferral","key":"1310-runless-load-waits","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"plan","step":"plan-generate","subagent":"bkit-plan-generate","modelSource":"unavailable"},"references":["https://github.com/cbartens/bkit/issues/1310","docs/plans/202612/logs/1310-stats-record-time/plan-v1-draft.md#out-of-scope"],"type":"feature","category":"observability","severity":"LOW","reason":"scope-declared","summary":"Load waits without an active workflow remain outside the machine-load timing plan.","description":"Issue 1310 explicitly excludes runless waits because there is no status.jsonl destination; retain appendTestSpan's implicit no-op.","remediation":"A separate owner proposal must choose a destination and retention contract if runless measurements become necessary.","status":"OPEN"}
+{"schema":3,"ts":1798334147008,"firstTs":1798334147008,"updates":1,"kind":"deferral","key":"1314-count-plan-fix-challenge-low-bkit-core-engine-commands-workflow-tasks-ts-651-c867f79d","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1314-count-plan-fix"],"type":"issue","category":"correctness","severity":"LOW","reason":"low-severity","summary":"preparePlanTick reads a symlinked status.jsonl beside an in-checkout --decision file without checkout containment and trusts external decision-answer rows","description":"LOW build challenge finding at .bkit/core/engine/commands/workflow/tasks.ts:651: preparePlanTick reads a symlinked status.jsonl beside an in-checkout --decision file without checkout containment and trusts external decision-answer rows. Done when: `readDecision` in `preparePlanTick` (`.bkit/core/engine/commands/workflow/tasks.ts`) validates every existing path it reads (including the companion `status.jsonl`) with `containedPlanInput(cwd, p)` before calling `fs.readFileSync`, refusing a symlinked external `status.jsonl` with `EXIT.USAGE` (2) before reading it or ticking the plan, and `dist/commands/workflow/tasks.js` is rebuilt to match.","source":".bkit/core/engine/commands/workflow/tasks.ts:651","status":"OPEN"}
+{"schema":3,"ts":1798334147061,"firstTs":1798334147061,"updates":1,"kind":"deferral","key":"1314-count-plan-fix-challenge-out-of-goal-bkit-core-engine-commands-workflow-steps-ts-1533-af8fa1f4","repo":"cbartens/bkit","bkit":{"version":"6.3.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["1314-count-plan-fix"],"type":"issue","category":"correctness","severity":"MEDIUM","reason":"out-of-goal","summary":"steps finish --plan on build-plan-tests and code steps plus exported addTakeoverTasks bypass checkout containment and can read or overwrite an external plan file","description":"Out-of-goal MEDIUM build challenge finding at .bkit/core/engine/commands/workflow/steps.ts:1533: steps finish --plan on build-plan-tests and code steps plus exported addTakeoverTasks bypass checkout containment and can read or overwrite an external plan file. Done when: `steps finish` calls `containedPlanInput` on `--plan` before `bkit:generate` and input reads for `build-plan-tests` and `CODE_STEPS` (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`), `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` validates `planFile` with `containedPlanInput(cwd, planFile)` before reading or writing, and `dist/commands/workflow/steps.js` and `dist/commands/workflow/tasks.js` are rebuilt to match.. Tests: `.bkit/core/engine/commands/workflow/steps.test.ts` `steps finish refuses escaped --plan on build-plan-tests and code steps before generate or plan access` fails on `steps finish --workflow=build --step=build-plan-tests` reading an outside `--plan` and `--step=build-plan-tasks` running `bkit:generate` and reading or writing an outside `--plan` instead of exiting 2 with no effects.; `.bkit/core/engine/commands/workflow/tasks.test.ts` `addTakeoverTasks refuses planFile outside cwd before reading or writing` fails on `addTakeoverTasks` reading and writing takeover tasks into an outside-checkout plan file instead of throwing `CommandError` with code 2 and leaving outside bytes unchanged.","remediation":"`steps finish` calls `containedPlanInput` on `--plan` before `bkit:generate` and input reads for `build-plan-tests` and `CODE_STEPS` (`build-plan-tasks`, `build-plan-gaps-remediate`, `build-plan-gaps-remediate-holistic`), `addTakeoverTasks` in `.bkit/core/engine/commands/workflow/tasks.ts` validates `planFile` with `containedPlanInput(cwd, planFile)` before reading or writing, and `dist/commands/workflow/steps.js` and `dist/commands/workflow/tasks.js` are rebuilt to match.","source":".bkit/core/engine/commands/workflow/steps.ts:1533","status":"OPEN"}
