diff --git a/.bkit/core/.bkit/workflows.md b/.bkit/core/.bkit/workflows.md
index c7b3cfd90..d28e84026 100644
--- a/.bkit/core/.bkit/workflows.md
+++ b/.bkit/core/.bkit/workflows.md
@@ -298,7 +298,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 <!-- prettier-ignore -->
 | Event | Shape | Meaning |
 | --- | --- | --- |
-| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
+| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). A new build run's `workflows start` first moves the earlier build run's top-level `build-*` files into `build-run-{n}/` (`n` = the earlier run's number), so the new run reads only its own step files; a resumed run moves nothing. |
 | `step-done` | `{type, workflow, step, status, at, parentSha, artifacts, verdict?, attempt?, group?, failures?, scope?, round?, clamped?, challengeFindings?, uncommitted?}` | One completed step (the bulk). Challenge snapshots are described under § Summary / handover step. |
 | `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written only by Build's `bkit decisions route` and by `bkit counters grant` (`bkit status row` refuses the type); counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
 | `workflow-meta` | `{type, workflow, at, …fields}` | Workflow-level metadata merged onto the run (e.g. `debugAttempt`). |
@@ -334,7 +334,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 <!-- prettier-ignore -->
 | Event | Command |
 | --- | --- |
-| `workflow-started` | `bkit workflows start --lock-held --token=` (Step 2; ship Step 1, right after its lock) — appends only when the latest run is not this workflow `IN_PROGRESS`; prints `run` |
+| `workflow-started` | `bkit workflows start --lock-held --token=` (Step 2; ship Step 1, right after its lock) — appends only when the latest run is not this workflow `IN_PROGRESS`; prints `run`. A new build run first moves an earlier run's `build-*` files into `build-run-{n}/` |
 | `step-done` | `bkit steps done --step= [--verdict= --failures= --attempt= --artifact= --field=K=V]` — `parentSha` captured before the step's commit; `--commit=none` writes the row only |
 | `workflow-meta` | `bkit status meta` (`--debug-mode` / `--push-mode` / `--debug-attempt` / `--opened-pr`) |
 | `workflow-done` + telemetry | `bkit workflows close` |
@@ -988,7 +988,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve

<!-- prettier-ignore -->
 | Step | Subagent(s) | Notes |
 | --- | --- | --- |
 | 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
+| 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). In sub-step 3, a new run's `workflows start` moves an earlier build run's top-level `build-*` files into `build-run-{n}/` (a name clash there fails the start, nothing moved). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
@@ -1982,7 +1982,7 @@ Use an allow-list, never a deny-list, because a deny-list on the main checkout i
 | Plan draft | `docs/plans/{YYYYMM}/{FID}-plan.md` |
 | Plan active / completed | `docs/plans/{YYYYMM}/{FID}-plan*.md` (no move; `{YYYYMM}` = creation month) |
 | Superseded design / plan | `docs/plans/{YYYYMM}/archive/{TIMESTAMP}-{FID}-design.md`, `…-{FID}-plan*.md` (moved here by design / plan close on re-run; reachable by no workflow glob) |
-| Workflow logs | `docs/plans/{YYYYMM}/logs/{FID}/*.md` |
+| Workflow logs | `docs/plans/{YYYYMM}/logs/{FID}/*.md` (an earlier build run's `build-*` files sit in `build-run-{n}/`) |
 | Workflow state | `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (on `feat/{FID}` for `design`/`plan`/`build`/`debug` + every `ship` step, reaching `dev` via squash-merge or ship's close commit; `cloud` writes none — stateless dispatcher; see § status.jsonl) |
 | Concurrency lock | `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` (absolute, main repo working tree) |
 | Per-phase input | `docs/plans/{YYYYMM}/logs/{FID}/{phase}-input.md` (or `debug-input-{DEBUG_ATTEMPT}.md`) |
diff --git a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
index ac9c6457f..a56de2bb8 100644
--- a/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.integration.test.ts
@@ -1075,3 +1075,175 @@ describe("workflows close real-CLI context block", () => {
     });
   });
 });
+
+describe("workflows start", () => {
+  const fid = "1286-rebuilt";
+  const month = "202612";
+  const logDir = `docs/plans/${month}/logs/${fid}`;
+  const statusFile = `${logDir}/status.jsonl`;
+  const planFile = `docs/plans/${month}/${fid}-plan.md`;
+
+  const closedBuildRun = (day: string) => [
+    { type: "workflow-started", workflow: "build", at: `2026-12-${day}T00:00:00Z`, limits: {} },
+    { type: "workflow-done", workflow: "build", at: `2026-12-${day}T01:00:00Z` },
+  ];
+
+  const startBuild = (cwd: string, home: string) => {
+    const res = runCliJson(cwd, home, [
+      "workflows",
+      "start",
+      "--workflow=build",
+      `--fid=${fid}`,
+      `--month=${month}`,
+    ]);
+    // Free the lock so the next start in the same test can take it.
+    const lock = res.json?.lock as { path?: string } | undefined;
+    fs.rmSync(String(lock?.path), { force: true });
+    return res;
+  };
+
+  const topLevelBuildFiles = (cwd: string) =>
+    fs
+      .readdirSync(path.join(cwd, logDir))
+      .filter((f) => f.startsWith("build-") && fs.statSync(path.join(cwd, logDir, f)).isFile())
+      .sort();
+
+  const task = (n: number) => [
+    `<!-- bkit:task ${n} start -->`,
+    "",
+    `- [ ] **TASK ${n}:** Do thing ${n}`,
+    `  - **UPDATE:** \`src/t${n}.ts\`: task ${n} code`,
+    `  - **DONE WHEN:** task ${n} works`,
+    `  - **TEST FIRST:** n/a — docs only`,
+    "",
+    `<!-- bkit:task ${n} end -->`,
+    "",
+  ];
+
+  it("a new build run moves the earlier run's build files into build-run-1", () => {
+    const { cwd, home } = gitRepo("bkit-start-move-");
+    write(cwd, statusFile, jsonl(closedBuildRun("01")));
+    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\n");
+    write(cwd, `${logDir}/build-brief-1-1.md`, "brief\n");
+    write(cwd, `${logDir}/plan-summary.md`, "plan\n");
+
+    const res = startBuild(cwd, home);
+
+    expect(res.code, res.stderr).toBe(0);
+    expect(res.json).toMatchObject({ resumed: false, run: 2 });
+    expect(topLevelBuildFiles(cwd)).toEqual([]);
+    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1")).sort()).toEqual([
+      "build-brief-1-1.md",
+      "build-plan-tasks-1-log.md",
+    ]);
+    expect(read(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`)).toBe("DONE — TASK 1\n");
+    expect(read(cwd, `${logDir}/build-run-1/build-brief-1-1.md`)).toBe("brief\n");
+    expect(read(cwd, `${logDir}/plan-summary.md`)).toBe("plan\n");
+    expect(fs.existsSync(path.join(cwd, statusFile))).toBe(true);
+    const moveLines = res.stderr.split("\n").filter((l) => /build-run-1.*\b2\b/.test(l));
+    expect(moveLines).toHaveLength(1);
+  });
+
+  it("a resumed build run moves nothing", () => {
+    const { cwd, home } = gitRepo("bkit-start-resume-");
+    write(cwd, statusFile, jsonl(closedBuildRun("01")));
+    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\n");
+
+    const second = startBuild(cwd, home);
+    expect(second.code, second.stderr).toBe(0);
+    expect(second.json).toMatchObject({ resumed: false, run: 2 });
+    expect(read(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`)).toBe("DONE — TASK 1\n");
+
+    // The second run is open and writes its own files.
+    write(cwd, `${logDir}/build-brief-1-1.md`, "run 2 brief\n");
+    const resumed = startBuild(cwd, home);
+
+    expect(resumed.code, resumed.stderr).toBe(0);
+    expect(resumed.json).toMatchObject({ resumed: true, run: 2 });
+    expect(topLevelBuildFiles(cwd)).toEqual(["build-brief-1-1.md"]);
+    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1"))).toEqual([
+      "build-plan-tasks-1-log.md",
+    ]);
+    expect(fs.existsSync(path.join(cwd, logDir, "build-run-2"))).toBe(false);
+  });
+
+  it("a third run moves run 2's files into build-run-2", () => {
+    const { cwd, home } = gitRepo("bkit-start-third-");
+    write(cwd, statusFile, jsonl([...closedBuildRun("01"), ...closedBuildRun("10")]));
+    write(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`, "run 1 log\n");
+    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "run 2 log\n");
+    write(cwd, `${logDir}/build-summary.md`, "run 2 summary\n");
+
+    const res = startBuild(cwd, home);
+
+    expect(res.code, res.stderr).toBe(0);
+    expect(res.json).toMatchObject({ resumed: false, run: 3 });
+    expect(topLevelBuildFiles(cwd)).toEqual([]);
+    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-2")).sort()).toEqual([
+      "build-plan-tasks-1-log.md",
+      "build-summary.md",
+    ]);
+    expect(read(cwd, `${logDir}/build-run-2/build-plan-tasks-1-log.md`)).toBe("run 2 log\n");
+    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1"))).toEqual([
+      "build-plan-tasks-1-log.md",
+    ]);
+    expect(read(cwd, `${logDir}/build-run-1/build-plan-tasks-1-log.md`)).toBe("run 1 log\n");
+  });
+
+  it("a name clash in build-run-n fails the start and moves nothing", () => {
+    const { cwd, home } = gitRepo("bkit-start-clash-");
+    const before = jsonl(closedBuildRun("01"));
+    write(cwd, statusFile, before);
+    write(cwd, `${logDir}/build-brief-1-1.md`, "top level\n");
+    write(cwd, `${logDir}/build-summary.md`, "summary\n");
+    write(cwd, `${logDir}/build-run-1/build-brief-1-1.md`, "already archived\n");
+
+    const res = startBuild(cwd, home);
+
+    expect(res.code).not.toBe(0);
+    expect(topLevelBuildFiles(cwd)).toEqual(["build-brief-1-1.md", "build-summary.md"]);
+    expect(read(cwd, `${logDir}/build-brief-1-1.md`)).toBe("top level\n");
+    expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1"))).toEqual(["build-brief-1-1.md"]);
+    expect(read(cwd, `${logDir}/build-run-1/build-brief-1-1.md`)).toBe("already archived\n");
+    expect(read(cwd, statusFile)).toBe(before);
+  });
+
+  it("context brief --next returns group 1 after the move", () => {
+    const { cwd, home } = gitRepo("bkit-start-brief-");
+    write(
+      cwd,
+      planFile,
+      [
+        "# Rebuilt Plan",
+        "",
+        "## Agent Execution Runbook",
+        "",
+        "<!-- bkit:group 1 start -->",
+        "",
+        "### GROUP 1: First",
+        "",
+        ...task(1),
+        ...task(2),
+        "<!-- bkit:group 1 end -->",
+        "",
+      ].join("\n"),
+    );
+    write(cwd, statusFile, jsonl(closedBuildRun("01")));
+    // The earlier run's log reuses the new plan's task numbers.
+    write(cwd, `${logDir}/build-plan-tasks-1-log.md`, "DONE — TASK 1\nDONE — TASK 2\n");
+
+    const started = startBuild(cwd, home);
+    expect(started.code, started.stderr).toBe(0);
+
+    const brief = runCliJson(cwd, home, [
+      "context",
+      "brief",
+      `--plan=${planFile}`,
+      "--next",
+      `--dir=${logDir}`,
+    ]);
+
+    expect(brief.code, brief.stderr).toBe(0);
+    expect(brief.json).toMatchObject({ group: 1, tasks: [1, 2] });
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.test.ts b/.bkit/core/engine/commands/workflow/workflows.test.ts
index fad06ea0a..9c1d5192e 100644
--- a/.bkit/core/engine/commands/workflow/workflows.test.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.test.ts
@@ -18,7 +18,7 @@ import { branchesCommand } from "./branches";
 import { EXIT_LOCK_BUSY, locksCommand } from "./locks";
 import { chatFingerprint, restateOutcome } from "./run-facts";
 import { sessionPublication } from "./tracker";
-import { workflowsCommand } from "./workflows";
+import { artifactLinks, workflowsCommand } from "./workflows";
 
 useGateRunner();
 
@@ -8064,3 +8064,17 @@ describe("bkit workflows start & fail — manager escalate limits and Failure Pa
     expect(granted.json).toMatchObject({ granted: true, grants: 1, max: 2 });
   });
 });
+
+describe("artifactLinks", () => {
+  it("leaves out files under build-run-*/", () => {
+    const cwd = repo();
+    write(cwd, `${REL}/build-summary.md`, "current\n");
+    write(cwd, `${REL}/build-run-1/build-summary.md`, "archived\n");
+    write(cwd, `${REL}/build-run-1/build-plan-tasks-1-log.md`, "archived\n");
+    git(cwd, "add", "-A");
+    git(cwd, "commit", "-qm", "docs");
+    const links = artifactLinks(cwd, "HEAD", M, FID, "build", "cbartens/bkit");
+    expect(links.map((l) => l.path)).toEqual([`${REL}/build-summary.md`]);
+    expect(links.some((l) => l.url.includes("build-run-"))).toBe(false);
+  });
+});
diff --git a/.bkit/core/engine/commands/workflow/workflows.ts b/.bkit/core/engine/commands/workflow/workflows.ts
index 3d7b69001..4a01bfb3a 100644
--- a/.bkit/core/engine/commands/workflow/workflows.ts
+++ b/.bkit/core/engine/commands/workflow/workflows.ts
@@ -1774,6 +1774,31 @@ function previousRunWarning(file: string, resumed: boolean): string | null {
   }
 }
 
+/**
+ * Moves every top-level `build-*` file in `dir` into `build-run-{n}/`, so a new build run sees
+ * only its own step files. A name already present in the target refuses the whole move.
+ */
+function archiveBuildRun(dir: string, n: number, log: (m: string) => void): void {
+  const names = fs
+    .readdirSync(dir, { withFileTypes: true })
+    .filter((e) => e.isFile() && e.name.startsWith("build-"))
+    .map((e) => e.name);
+  if (names.length === 0) return;
+  const folder = `build-run-${n}`;
+  const target = path.join(dir, folder);
+  for (const name of names) {
+    if (fs.existsSync(path.join(target, name))) {
+      throw new CommandError(
+        EXIT.USAGE,
+        `${folder}/${name} already exists; nothing moved. Rename or remove it, then start again`,
+      );
+    }
+  }
+  fs.mkdirSync(target, { recursive: true });
+  for (const name of names) fs.renameSync(path.join(dir, name), path.join(target, name));
+  log(`moved the build files of run ${n} into ${folder}/: ${names.length} file(s)`);
+}
+
 /** Markdown link per feature doc and per log of this workflow, as on `ref`. */
 export function artifactLinks(
   root: string,
@@ -1790,8 +1815,10 @@ export function artifactLinks(
       path.posix.dirname(f) === `docs/plans/${month}` &&
       path.posix.basename(f).startsWith(`${fid}-`),
   );
-  const logs = list(`docs/plans/${month}/logs/${fid}/`).filter((f) =>
-    path.posix.basename(f).startsWith(`${workflow}-`),
+  const logs = list(`docs/plans/${month}/logs/${fid}/`).filter(
+    (f) =>
+      path.posix.dirname(f) === `docs/plans/${month}/logs/${fid}` &&
+      path.posix.basename(f).startsWith(`${workflow}-`),
   );
   // The URL names the branch, never the remote-tracking ref it was read from.
   const urlRef = ref.replace(/^origin\//, "");
@@ -3179,6 +3206,12 @@ export const workflowsCommand: CommandSpec = {
         if (holeyWarning !== null) ctx.log(holeyWarning);
         let row: Record<string, unknown> | null = null;
         if (!resumed) {
+          if (workflow === "build") {
+            const earlier = fold(readStatusEvents(file)).filter(
+              (r) => r.workflow === "build",
+            ).length;
+            if (earlier > 0) archiveBuildRun(path.dirname(file), earlier, ctx.log);
+          }
           // The run's limits, frozen here: `counters route` and `counters escalate` read them for the whole run.
           const asks = readBkitConfig(where.tree).asks;
           const limits: Record<string, unknown> = Object.fromEntries(
diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 1487e7bb8..700beaf87 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -232,3 +232,4 @@
 {"schema":3,"ts":1797681487333,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":23,"lastConfirmed":1797681487333}
 {"schema":3,"ts":1797721090771,"kind":"friction","key":"tracker-comment/comment-delivery","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"plan","step":"comment-delivery"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment delivery unavailable","description":"plan comment reporting encountered an exhausted delivery problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/1013#issuecomment-7313936358"],"recurrenceCount":24,"lastConfirmed":1797721090771}
 {"schema":3,"ts":1797724524066,"kind":"friction","key":"owner-pause/build.decision","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"owner-pause"},"category":"human-confirm","scope":"bkit-repo","severity":"LOW","summary":"build paused for the owner at build.decision","description":"The build workflow stopped and asked the owner (`owner-pause` at build.decision).","source":"orchestrator","status":"OPEN","run":{"parentSha":"1f40a58cce0ee871dd4265ed0c615173053f6a19"},"recurrenceCount":27,"lastConfirmed":1797724524066}
+{"schema":3,"ts":1797744795258,"kind":"friction","key":"steps-finish-generate/build-plan-tasks","repo":"cbartens/bkit","bkit":{"version":"6.2.0"},"by":{"workflow":"build","step":"build-plan-tasks"},"category":"agent-rework","scope":"bkit-repo","severity":"LOW","summary":"bkit:generate failed at a code step's finish","description":"`bkit steps finish` ran the repo's `bkit:generate` for build-plan-tasks and it exited 1; the step landed and the generated output may be stale.","source":"orchestrator","status":"OPEN","run":{"parentSha":"45399c5e80d5971b983db416428e01b385a36ffe"},"recurrenceCount":24,"lastConfirmed":1797744795258}
diff --git a/.bkit/version b/.bkit/version
index ff8e3310c..3e63b84fa 100644
--- a/.bkit/version
+++ b/.bkit/version
@@ -211,7 +211,7 @@
     ".bkit/providers.md": "57a52180cc5faf0fa46e4a384af6e954937b5b8b07b10bd422f03ebf7fb753a8",
     ".bkit/prompts.md": "108c15cf657baa4f62959b9e2353233146f9981d78cc08b2675f043f86f1e024",
     ".bkit/trackers.md": "92e42a80742345388d0b9510e4520f44562eba1e77e715c45eacb5bfab1684a2",
-    ".bkit/workflows.md": "045c8c846150b4c814fa36c058c0757332d0275c50b8008732a43e5274c8e231",
+    ".bkit/workflows.md": "94542011e21de1d7392e1273ef32331649483ec4fb97227f786bdbd44c2ecdff",
     ".bkit/README.md": "c8c8be03352cc02bda3c79ba521791bc99489decc01d2eb6761f1407188cb626",
     ".cursor/rules/bkit-rules.mdc": "2827aff70e507fe2c146d0803b4d8e0d2d38568e92389d08cbaef20cc549f33a",
     ".claude/hooks/bkit-gateguard.cjs": "1b06a7428f513d22bbfff68bb85b53b87fe3f96f9e7b52a6b38938b53255a4fd",
diff --git a/.bkit/workflows.md b/.bkit/workflows.md
index ae5207a73..62c68721c 100644
--- a/.bkit/workflows.md
+++ b/.bkit/workflows.md
@@ -298,7 +298,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 <!-- prettier-ignore -->
 | Event | Shape | Meaning |
 | --- | --- | --- |
-| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). |
+| `workflow-started` | `{type, workflow, at, parentSha, limits?, progress?, decisionLayout?}` | Opens a new run of a phase workflow. `progress` is the run's comment link, written by `workflows start` from the session's random id; every post that names the run's status file reads it. `limits` holds the workflow's ask point settings and optional `<workflow>.escalate` setting as `package.json` gave them when the run started; `counters route` and `counters escalate` read them for the whole run (§ Ask points). `decisionLayout` = `rows` (build) marks a run whose pause answers are rows, so none of its decision files is read as an old file (§ Decision Pause, Record). A new build run's `workflows start` first moves the earlier build run's top-level `build-*` files into `build-run-{n}/` (`n` = the earlier run's number), so the new run reads only its own step files; a resumed run moves nothing. |
 | `step-done` | `{type, workflow, step, status, at, parentSha, artifacts, verdict?, attempt?, group?, failures?, scope?, round?, clamped?, challengeFindings?, uncommitted?}` | One completed step (the bulk). Challenge snapshots are described under § Summary / handover step. |
 | `allowance-granted` | `{type, workflow, at, point, group?, value}` | The owner chose to go on at a used-up limit: one more full allowance of `maxAttempts` for that ask point (and group), or one more manager unstick allowance for `<workflow>.escalate`. Written only by Build's `bkit decisions route` and by `bkit counters grant` (`bkit status row` refuses the type); counted by `counters route` / `counters max`, `counters escalate` and `challenge merge --round` (§ Ask points). Not folded. |
 | `workflow-meta` | `{type, workflow, at, …fields}` | Workflow-level metadata merged onto the run (e.g. `debugAttempt`). |
@@ -334,7 +334,7 @@ Rationale: keeping per-run state on `feat/{FID}` removes the divergence between
 <!-- prettier-ignore -->
 | Event | Command |
 | --- | --- |
-| `workflow-started` | `bkit workflows start --lock-held --token=` (Step 2; ship Step 1, right after its lock) — appends only when the latest run is not this workflow `IN_PROGRESS`; prints `run` |
+| `workflow-started` | `bkit workflows start --lock-held --token=` (Step 2; ship Step 1, right after its lock) — appends only when the latest run is not this workflow `IN_PROGRESS`; prints `run`. A new build run first moves an earlier run's `build-*` files into `build-run-{n}/` |
 | `step-done` | `bkit steps done --step= [--verdict= --failures= --attempt= --artifact= --field=K=V]` — `parentSha` captured before the step's commit; `--commit=none` writes the row only |
 | `workflow-meta` | `bkit status meta` (`--debug-mode` / `--push-mode` / `--debug-attempt` / `--opened-pr`) |
 | `workflow-done` + telemetry | `bkit workflows close` |
@@ -988,7 +988,7 @@ Each subsection documents a command's behaviour: steps, subagents, artifacts, ve

<!-- prettier-ignore -->
 | Step | Subagent(s) | Notes |
 | --- | --- | --- |
 | 1 — Start Workflow | — | Pre-flight: fetch `origin/dev`. Issue recovery as in design Step 1 (issue-less: tracker reads, labels, comments and the blocker check skipped). Set label `bkit:build`, `In Progress`. Check `relations.blocked_by` — any blocker not in `{Done, Cancelled}` → Failure Path with `Blocked by {BLOCKER_ID}`. Resolve `FID`, then lock (missing month bucket → current month). no commits on `dev` — `start-workflow` step entry deferred to Step 2 inside the worktree. |
-| 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
+| 2 — Worktree Setup | — | `bkit worktrees setup` (create / resume / adopt; dependencies installed). In sub-step 3, a new run's `workflows start` moves an earlier build run's top-level `build-*` files into `build-run-{n}/` (a name clash there fails the start, nothing moved). No path moves — plan stays at canonical bucket from design close. `bkit workflows input` writes `build-input-{RUN}.md`: session prompt, issue text and the plan as it arrived — the whole plan again, so only `@bkit-build-plan-convert` reads it; it stays as the record of what the run was given. Every other build agent reads the plan or its group's brief, and run instructions in the session prompt (a redo, a resume, a constraint) reach the brief's `Deviations` section through `--note-file` (Step 7). |
 | 3 — Branch Sync | — | `bkit branches sync --merge-docs`: fetch `origin/dev`; when commits touching `docs/` or a ledger path (`LEDGERS`, `.bkit/core/engine/commands/workflow/branches.ts`) are behind, merge it — ledger conflicts union, other `docs/` conflicts take `dev`, a conflict outside `docs/` aborts the merge (exit 11 → Failure Path). A declared `bkit:generate` script then runs on a clean tree and its output is committed as `chore({FID}): regenerate after merging dev`; a failing script → exit 25 → Failure Path. |
 | 4 — Plan Convert | `@bkit-build-plan-convert`, run only when the plan is missing, has no task markers or is older than an issue comment | `bkit tests plan-check --existence=report` on `{FID}-plan.md` → `build-plan-check.md`. No plan (exit 2), a plan with no task markers (exit 1, problem `markers`) or with a `packing` / `matrix` / `supersession` problem, or a valid plan with issue comments posted after its last commit (`newerThanPlan` > 0 from Step 2's `workflows input`) → `@bkit-build-plan-convert` writes the plan in task-block form from `build-input-{RUN}.md` and the plan file, keeping any existing plan's other sections; where they disagree the newer text wins, so later comments change the plan before any code; convert copies each `TEST EXCEPTION` an input writes word for word and never writes its own; row `build-plan-convert`, then the check re-runs. Still failing → convert once more with the printed problems, then Failure Path. Any other problem (caps, a stray `TEST FIRST` line) → Failure Path before any code, naming each problem. A valid plan with no newer comments writes a no-agent skip row (`build-plan-convert`, `--attempt=1`, comment `Status=skipped (plan already in task-block form)`). Both paths then run sub-step 5: `bkit plans summary` builds an unstamped summary comment (posted via `bkit issues comment --post --purpose=attention` when `ISSUE_ID` is non-empty); when `reviewed` is false, build enters § Decision Pause (`From: plan`, `Question: PLAN_REVIEW`) to ask once in attended runs or record `Accept (assumed)` headless before continuing to Step 5. `bkit install` / `check` / `upgrade` list each `{FID}-plan.md` with no task markers whose FID has not shipped as advisory `plan-task-markers-missing`; nothing to do by hand, this step converts it. |
 | 5 — Plan Current | `@bkit-build-plan-current` (skipped when the mechanical trigger clears) | Orchestrator trigger `bkit branches anchor-read --field=baseSha --against-dev-base` reads the plan's `bkit:anchor` (§ Anchor Block) and exits 12 — skipping the judgement, no agent, no artifact, its own comment naming the skip — on any of: no plan, no anchor, `baseSha` unreachable in this clone, nothing landed since it on the `dev` the branch is based on (local `dev` while it is a fast-forward of `origin/dev`, so landings not yet pushed count; else `origin/dev`). Else it prints `value` (= `BASE_SHA`) and `against` (the ref it compared with), and the agent derives its own changed-path list from it, intersects that against the paths the plan's tasks depend on, and reads per-path diffs for the intersection only. `Executable` tasks are not findings; `Reword` / `Broken` are. Judges the plan against the codebase — the design doc is not an input, and `designPath` / `designBaseSha` have no consumer here. The step's `verdict` is advisory on every value — PASS / CONCERNS / FAIL all → Step 6; CONCERNS / FAIL are recorded, comment-posted with `Affected`, and echoed as a console advisory, never blocking. Findings carry into Step 7 as a Read for `@bkit-build-plan-tasks`; build never revises the plan, a re-run of `/bkit-plan` does. |
@@ -1982,7 +1982,7 @@ Use an allow-list, never a deny-list, because a deny-list on the main checkout i
 | Plan draft | `docs/plans/{YYYYMM}/{FID}-plan.md` |
 | Plan active / completed | `docs/plans/{YYYYMM}/{FID}-plan*.md` (no move; `{YYYYMM}` = creation month) |
 | Superseded design / plan | `docs/plans/{YYYYMM}/archive/{TIMESTAMP}-{FID}-design.md`, `…-{FID}-plan*.md` (moved here by design / plan close on re-run; reachable by no workflow glob) |
-| Workflow logs | `docs/plans/{YYYYMM}/logs/{FID}/*.md` |
+| Workflow logs | `docs/plans/{YYYYMM}/logs/{FID}/*.md` (an earlier build run's `build-*` files sit in `build-run-{n}/`) |
 | Workflow state | `docs/plans/{YYYYMM}/logs/{FID}/status.jsonl` (on `feat/{FID}` for `design`/`plan`/`build`/`debug` + every `ship` step, reaching `dev` via squash-merge or ship's close commit; `cloud` writes none — stateless dispatcher; see § status.jsonl) |
 | Concurrency lock | `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` (absolute, main repo working tree) |
 | Per-phase input | `docs/plans/{YYYYMM}/logs/{FID}/{phase}-input.md` (or `debug-input-{DEBUG_ATTEMPT}.md`) |
diff --git a/dist/commands/workflow/workflows.js b/dist/commands/workflow/workflows.js
index 9e92820df..76db5358a 100644
--- a/dist/commands/workflow/workflows.js
+++ b/dist/commands/workflow/workflows.js
@@ -1395,12 +1395,36 @@ function previousRunWarning(file, resumed) {
         return null;
     }
 }
+/**
+ * Moves every top-level `build-*` file in `dir` into `build-run-{n}/`, so a new build run sees
+ * only its own step files. A name already present in the target refuses the whole move.
+ */
+function archiveBuildRun(dir, n, log) {
+    const names = fs
+        .readdirSync(dir, { withFileTypes: true })
+        .filter((e) => e.isFile() && e.name.startsWith("build-"))
+        .map((e) => e.name);
+    if (names.length === 0)
+        return;
+    const folder = `build-run-${n}`;
+    const target = path.join(dir, folder);
+    for (const name of names) {
+        if (fs.existsSync(path.join(target, name))) {
+            throw new CommandError(EXIT.USAGE, `${folder}/${name} already exists; nothing moved. Rename or remove it, then start again`);
+        }
+    }
+    fs.mkdirSync(target, { recursive: true });
+    for (const name of names)
+        fs.renameSync(path.join(dir, name), path.join(target, name));
+    log(`moved the build files of run ${n} into ${folder}/: ${names.length} file(s)`);
+}
 /** Markdown link per feature doc and per log of this workflow, as on `ref`. */
 export function artifactLinks(root, ref, month, fid, workflow, ownerRepo) {
     const list = (dir) => (git(root, ["ls-tree", "-r", "--name-only", ref, "--", dir]) ?? "").split("\n").filter(Boolean);
     const docs = list(`docs/plans/${month}/`).filter((f) => path.posix.dirname(f) === `docs/plans/${month}` &&
         path.posix.basename(f).startsWith(`${fid}-`));
-    const logs = list(`docs/plans/${month}/logs/${fid}/`).filter((f) => path.posix.basename(f).startsWith(`${workflow}-`));
+    const logs = list(`docs/plans/${month}/logs/${fid}/`).filter((f) => path.posix.dirname(f) === `docs/plans/${month}/logs/${fid}` &&
+        path.posix.basename(f).startsWith(`${workflow}-`));
     // The URL names the branch, never the remote-tracking ref it was read from.
     const urlRef = ref.replace(/^origin\//, "");
     return [...docs, ...logs].map((f) => ({
@@ -2602,6 +2626,11 @@ export const workflowsCommand = {
                     ctx.log(holeyWarning);
                 let row = null;
                 if (!resumed) {
+                    if (workflow === "build") {
+                        const earlier = fold(readStatusEvents(file)).filter((r) => r.workflow === "build").length;
+                        if (earlier > 0)
+                            archiveBuildRun(path.dirname(file), earlier, ctx.log);
+                    }
                     // The run's limits, frozen here: `counters route` and `counters escalate` read them for the whole run.
                     const asks = readBkitConfig(where.tree).asks;
                     const limits = Object.fromEntries(ASK_POINTS.filter((p) => p.startsWith(`${workflow}.`)).map((p) => [p, asks[p]]));
