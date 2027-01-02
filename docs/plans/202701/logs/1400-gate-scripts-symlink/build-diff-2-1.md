diff --git a/.bkit/friction.jsonl b/.bkit/friction.jsonl
index 69e9d2b28..761fc346f 100644
--- a/.bkit/friction.jsonl
+++ b/.bkit/friction.jsonl
@@ -380,3 +380,6 @@
 {"schema":3,"ts":1798776073255,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":86,"lastConfirmed":1798776073255}
 {"schema":3,"ts":1798777035365,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":87,"lastConfirmed":1798777035365}
 {"schema":3,"ts":1798777489988,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":88,"lastConfirmed":1798777489988}
+{"schema":3,"ts":1798778069932,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":89,"lastConfirmed":1798778069932}
+{"schema":3,"ts":1798778482228,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":90,"lastConfirmed":1798778482228}
+{"schema":3,"ts":1798781940813,"kind":"friction","key":"tracker-comment/comment-source","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"comment-source"},"category":"tool-failure","scope":"bkit-repo","severity":"MEDIUM","summary":"Workflow comment source unavailable","description":"build comment reporting encountered an exhausted source problem; substantive workflow work continues.","source":"orchestrator","status":"OPEN","remediation":"Inspect tracker availability or local comment state; delivery may start a fresh comment.","references":["https://github.com/cbartens/bkit/issues/849#issuecomment-8207330995"],"recurrenceCount":91,"lastConfirmed":1798781940813}
diff --git a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
index 26232d5f6..cde5f4f08 100644
--- a/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
+++ b/.bkit/templates/scripts/ci/bkit-gate-changed.mjs
@@ -523,13 +523,14 @@ function testsNaming(changed) {
 }
 
 /**
- * Repo-relative test files the Vitest JSON report at `report` shows as passed. A missing or
- * unreadable report shows none, so `named` runs every file.
+ * Repo-relative test files the Vitest JSON report at `report` shows only as passed, each with its
+ * number of passed entries (one per project that ran it). A missing or unreadable report shows
+ * none, so `named` runs every file.
  */
 function passedTestFiles(report) {
   const none = (why) => {
     console.error(`[bkit:gate:changed] related: ${why}, so named leaves no file out`);
-    return new Set();
+    return new Map();
   };
   if (!fs.existsSync(report)) return none("no JSON report");
   let parsed;
@@ -540,11 +541,53 @@ function passedTestFiles(report) {
     return none(`unreadable JSON report (${err.message})`);
   }
   if (!Array.isArray(parsed?.testResults)) return none("the JSON report lists no files");
-  return new Set(
-    parsed.testResults
-      .filter((result) => result?.status === "passed")
-      .map((result) => normalizeRelPath(result.name)),
+  const passed = countFiles(
+    parsed.testResults.filter((result) => result?.status === "passed").map((result) => result.name),
   );
+  for (const result of parsed.testResults)
+    if (result?.status !== "passed") passed.delete(normalizeRelPath(result?.name));
+  return passed;
+}
+
+/** How often each file occurs in `names`, keyed by repo-relative path. */
+function countFiles(names) {
+  const counts = new Map();
+  for (const name of names) {
+    const file = normalizeRelPath(name);
+    counts.set(file, (counts.get(file) ?? 0) + 1);
+  }
+  return counts;
+}
+
+/**
+ * The files of `passed` among `tests` that every project including them passed: the report holds at
+ * least as many passed entries as `vitest list` prints. Without a readable list, none.
+ */
+function passedInEveryProject(tests, passed) {
+  const candidates = tests.filter((f) => passed.has(f));
+  if (candidates.length === 0) return new Set();
+  // `--json` stays last: Vitest reads a path after it as the file to write the list to.
+  const res = spawnSync(bin("vitest"), ["list", "--filesOnly", ...candidates, "--json"], {
+    cwd: ROOT,
+    encoding: "utf-8",
+    maxBuffer: 64 * 1024 * 1024,
+  });
+  let listed;
+  if (res.status === 0) {
+    try {
+      listed = JSON.parse(res.stdout);
+    } catch (err) {
+      if (!(err instanceof SyntaxError)) throw err;
+    }
+  }
+  if (!Array.isArray(listed)) {
+    console.error(
+      "[bkit:gate:changed] related: vitest list failed or is unreadable, so named leaves no file out",
+    );
+    return new Set();
+  }
+  const included = countFiles(listed.map((entry) => entry?.file));
+  return new Set(candidates.filter((f) => passed.get(f) >= included.get(f)));
 }
 
 function runCli() {
@@ -556,6 +599,8 @@ function runCli() {
     ? [`--maxWorkers=${process.env.BKIT_TEST_WORKERS}`]
     : [];
   const reportDir = process.env.BKIT_TEST_REPORT_DIR || "";
+  // Added only with a report folder. `--reporter` replaces the configured reporters, so a repo whose
+  // Vitest config names other reporters names them here too.
   const junitArgs = (label) =>
     reportDir
       ? [
@@ -574,38 +619,31 @@ function runCli() {
   if (widensToFullUnit) {
     stage("unit", run("unit", bin("vitest"), ["run", ...workerArgs, ...junitArgs("vitest-unit")]));
   } else {
-    // A `--reporter` argument replaces the configured reporters, so the JSON report is named
-    // beside the console and JUnit ones.
-    const reporters = reportDir
-      ? junitArgs("vitest-related")
-      : [
-          "--reporter=default",
-          ...(process.env.GITHUB_ACTIONS === "true" ? ["--reporter=github-actions"] : []),
-        ];
-    const reportHome = fs.mkdtempSync(path.join(os.tmpdir(), "bkit-related-"));
-    const report = path.join(reportHome, "related.json");
+    // With a report folder, `related` also writes the JSON report that says which files passed.
+    const report = reportDir
+      ? path.join(fs.mkdtempSync(path.join(os.tmpdir(), "bkit-related-")), "related.json")
+      : null;
     const code = run("related", bin("vitest"), [
       "related",
       "--run",
       "--passWithNoTests",
       ...workerArgs,
-      ...reporters,
-      "--reporter=json",
-      `--outputFile.json=${report}`,
+      ...junitArgs("vitest-related"),
+      ...(report ? ["--reporter=json", `--outputFile.json=${report}`] : []),
       ...files,
     ]);
-    // A failed run leaves nothing out.
-    const passed = code === 0 ? passedTestFiles(report) : new Set();
-    fs.rmSync(reportHome, { recursive: true, force: true });
+    // Without a report folder, or after a failed run, `named` leaves no file out.
+    const passed = report && code === 0 ? passedTestFiles(report) : new Map();
+    if (report) fs.rmSync(path.dirname(report), { recursive: true, force: true });
     stage("related", code);
 
     const isTest = (f) => TEST_GLOBS.some((g) => f.endsWith(g.slice(1)));
     const named = testsNaming(files);
     if (named === null) stage("named", 1);
     else {
-      const tests = [...new Set([...named, ...files.filter(isTest)])]
-        .filter((f) => !passed.has(f))
-        .sort();
+      const all = [...new Set([...named, ...files.filter(isTest)])].sort();
+      const done = passedInEveryProject(all, passed);
+      const tests = all.filter((f) => !done.has(f));
       if (tests.length > 0) {
         stage(
           "named",
diff --git a/DETAILS.md b/DETAILS.md
index 6239da83a..16631a314 100644
--- a/DETAILS.md
+++ b/DETAILS.md
@@ -360,7 +360,7 @@ flowchart LR
   end
   subgraph gnscripts["scripts"]
     nscripts_ci["ci<br/>53 symbols · 7 files"]
-    nscripts_gate["gate<br/>101 symbols · 4 files"]
+    nscripts_gate["gate<br/>103 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|715| n_bkit_core_engine_ledgers
diff --git a/docs/capabilities.md b/docs/capabilities.md
index fcdbb3b51..f45ca00e4 100644
--- a/docs/capabilities.md
+++ b/docs/capabilities.md
@@ -137,7 +137,7 @@ flowchart LR
   end
   subgraph gnscripts["scripts"]
     nscripts_ci["ci<br/>53 symbols · 7 files"]
-    nscripts_gate["gate<br/>101 symbols · 4 files"]
+    nscripts_gate["gate<br/>103 symbols · 4 files"]
     nscripts_harvest["harvest<br/>178 symbols · 4 files"]
   end
   n_bkit_core_engine_commands -->|715| n_bkit_core_engine_ledgers
@@ -375,7 +375,7 @@ flowchart LR
     end
   end
   nscripts_ci["scripts/ci<br/>41 symbols · 6 files"]
-  nscripts_gate["scripts/gate<br/>101 symbols · 4 files"]
+  nscripts_gate["scripts/gate<br/>103 symbols · 4 files"]
   nscripts_harvest["scripts/harvest<br/>177 symbols · 3 files"]
   n_bkit_core_engine_commands_workflow_branches -->|133| n_bkit_core_engine_commands_lib
   n_bkit_core_engine_commands_workflow_workflows -->|124| n_bkit_core_engine_commands_lib
diff --git a/docs/decisions.jsonl b/docs/decisions.jsonl
index 0a0562d2d..857873139 100644
--- a/docs/decisions.jsonl
+++ b/docs/decisions.jsonl
@@ -1381,3 +1381,4 @@
 {"schema":3,"ts":1798766808330,"firstTs":1798615105664,"updates":3,"kind":"decision","key":"1400-gate-script-edits-approved-as-listed","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1400","https://github.com/cbartens/bkit/issues/1400#issuecomment-8213239547","https://github.com/cbartens/bkit/issues/1382","https://github.com/cbartens/bkit/issues/1400#issuecomment-8220365047","https://github.com/cbartens/bkit/issues/1400#issuecomment-8269979247"],"status":"ACTIVE","type":"workflow","category":"testing","summary":"The build of #1400 may change bkit's check scripts exactly as its three question comments list them.","description":"Four edits are approved: (1) every start check compares real paths on both sides, `fs.realpathSync(process.argv[1])` with `fs.realpathSync(fileURLToPath(import.meta.url))`, in the listed shipped scripts, bkit's own copies, `scripts/harvest/bkit-harvest.mjs` and `scripts/ci/bkit-test-powers.mjs`; (2) both copies of `bkit-gate-changed.mjs` leave a test file out of `named` when a passing `related` run has reported it; (3) both copies of `slop-scan.config.json` ignore `docs/plans/**/spike/**`; (4) `SHIPPED_AWAKE_HASHES` in `.bkit/core/engine/install/modules/core.ts` gains the text of `bkit-test-awake.mjs` from releases 6.3.0 and 6.4.0, so `bkit upgrade` replaces an unedited copy. Any other change to a gate is a new question.","rationale":"The owner answered \"Q57 A\" and \"Q73 A\" on 2026-12-30 and \"Q102 A, Q103 A\" on 2027-01-01, in the manager's chat of managed run #1147.","alternatives":"Change only the start check, so tests still run twice and spike code can still block a push; resolve only the called path, so a start with `--preserve-symlinks-main` passes without running; leave the upgrade list as it is, so projects copy the script again by hand.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798768701136,"firstTs":1798768701136,"updates":1,"kind":"decision","key":"1147-cloud-clones-may-hold-the-managed-run-marker","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1147#issuecomment-8270461372","https://github.com/cbartens/bkit/issues/1147","https://github.com/cbartens/bkit/issues/1293"],"status":"ACTIVE","type":"workflow","category":"workflow","summary":"Each cloud build of managed run #1147 may create the run's marker file in its own clone, so the manager's answers count there.","description":"The worker creates `.git/bkit-outbox/manage/1147/active` in its clone with one line, its own feature. The file is never committed. The manager's answers then count there within the same limits as on the owner's computer, and owner-only questions still go to the owner. It covers the cloud builds of this run only.","rationale":"The owner answered \"Q104 A\" on 2027-01-01, in the manager's chat of managed run #1147. bkit counts a manager's answer only where this file names the feature, and Git never copies the file to a cloud clone.","alternatives":"The owner answers every pause of a cloud build, including those that the manager may answer.","decided":{"by":"owner"}}
 {"schema":3,"ts":1798776144967,"firstTs":1798776144967,"updates":1,"kind":"decision","key":"1374-git-read-calls-set-safe-bare-repository","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1374","https://github.com/cbartens/bkit/issues/1374#issuecomment-8240096465",".bkit/core/engine/ledgers/telemetry.ts"],"status":"ACTIVE","type":"architecture","category":"security","summary":"bkit's own Git calls go through `gitCallEnv`, which sets `safe.bareRepository=explicit`, except for commands that can run a hook","description":"`gitCallEnv` in `.bkit/core/engine/ledgers/telemetry.ts` is the one shared place. Commands that can run a hook leave the setting out, because Git hands it on to the hook and to everything the hook starts. The file lookups in `launch.ts` and `cloud-env.ts` read a refusal by Git as an answer, so they use their own settings.","rationale":"The owner answered \"Q86 A\" in the manager's chat of managed run #1147 on 31 December 2026: one shared place, in #1374.","alternatives":"A build of its own before the push of `dev`; the change after the push.","decided":{"by":"owner"}}
+{"schema":3,"ts":1798781213188,"firstTs":1798781213188,"updates":1,"kind":"decision","key":"1400-shipped-gate-skips-nothing-without-a-report-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":["https://github.com/cbartens/bkit/issues/1400#issuecomment-8273512566","https://github.com/cbartens/bkit/issues/1400"],"status":"ACTIVE","type":"testing","category":"testing","summary":"Without `BKIT_TEST_REPORT_DIR`, the shipped `bkit-gate-changed.mjs` names no reporter for `related` and leaves no test file out of `named`.","description":"In `.bkit/templates/scripts/ci/bkit-gate-changed.mjs`, a run without a report folder calls `vitest related` without any `--reporter`, so the reporters that a project configures still decide. `named` then runs every file it finds. With a report folder, `named` leaves out a file only when every project that includes it passed it in `related`.","rationale":"The owner answered \"Q107 B\" on 2027-01-01, in the manager's chat of managed run #1147. `--reporter` replaces the reporters of the project's Vitest config, so a reporter that fails a run would be lost. Skipping nothing there closes that gap with fewer moving parts.","alternatives":"Read the configured reporters in a child process and name them again: about 55 lines in a script that every project carries, and dependent on how each Vitest version presents its config. A comment only: the gap stays open.","decided":{"by":"owner"}}
diff --git a/docs/failures.jsonl b/docs/failures.jsonl
index 26ac1ca72..5d6d3e7fa 100644
--- a/docs/failures.jsonl
+++ b/docs/failures.jsonl
@@ -673,3 +673,4 @@
 {"schema":3,"ts":1798780194071,"firstTs":1798644580210,"updates":2,"kind":"failure","key":"junit-timeout-test-kills-child-before-it-writes-its-pid-file","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"manual"},"references":["1321","https://github.com/cbartens/bkit/issues/1321",".bkit/core/engine/commands/workflow/junit.test.ts"],"category":"testing","severity":"LOW","status":"CLOSED","summary":"The junit.test.ts test for a timed-out runTestFile fails on a busy machine, because the 300 ms limit can end the helper before it writes child.pid","description":"'terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly' failed once in the Step 12 run of #1321 with ENOENT on child.pid, after 387 ms. Reproduced in a scratch copy whose helper script sleeps 1 s before it starts: the same ENOENT on every run of the old test.","rootCause":"The fake pnpm script starts node and then writes child.pid. The test gave it a fixed limit of 300 ms, so a slow start let the limit stop the process group before the script reached that line.","remediation":"The limit is now localLimit(1_500): 9 s off CI and 1.5 s under CI. The child sleeps 60 s, longer than the limit, so only the group stop can end it. All assertions are kept. With the 1 s slow start the new test passes, and it fails against an engine copy that stops only the script and not its group."}
 {"schema":3,"ts":1798775155261,"firstTs":1798622507907,"updates":2,"kind":"failure","key":"gate-changed-test-file-ends-before-its-last-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-verify"},"references":["https://github.com/cbartens/bkit/issues/1316","https://github.com/cbartens/bkit/issues/1400","scripts/gate/bkit-gate-changed.test.mjs","scripts/ci/bkit-test-limits.mjs","docs/plans/202701/logs/1400-gate-scripts-symlink/build-tests-green-1-2.md"],"category":"testing","severity":"LOW","summary":"Two runs of scripts/gate/bkit-gate-changed.test.mjs ended without their last tests, so `bkit tests green` reported passing tests as not run","description":"Seen in the #1316 build on 2026-12-30 (`bkit tests green`, group 2, attempt 7) and in the #1400 build on 2027-01-01 (`bkit tests green`, group 1, attempt 2), both in a cloud container. The #1316 run ended after 114 seconds without its last planned tests. The #1400 run ended after 124 seconds and reported 34 tests, 34 passed and 0 failed, while the file holds 35; only the last test was missing. Each time the same file, unchanged, then passed in full on its own (28 of 28 in 118 seconds, 35 of 35 in 123 seconds). The limit of 180 seconds was not reached. The cause is not proven. `--test-force-exit` is the candidate: a comment in scripts/harvest/bkit-harvest.test.mjs says it ends a run between two awaited top-level tests, and that file keeps one root test open to avoid it.","remediation":"Find out why the runner ended early, for example by running the file repeatedly with and without `--test-force-exit`. Then make a cut-off run fail as such instead of reporting tests as not run.","status":"OPEN"}
 {"schema":3,"ts":1798777700581,"firstTs":1798777700581,"updates":1,"kind":"failure","key":"insert-ignore-and-secrets-start-checks-miss-preserve-symlinks-main","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-challenge"},"references":["https://github.com/cbartens/bkit/issues/1400",".bkit/templates/scripts/prettier/bkit-insert-ignore.mjs",".bkit/templates/scripts/secrets/bkit-secrets.mjs","scripts/prettier/bkit-insert-ignore.mjs","scripts/secrets/bkit-secrets.mjs"],"category":"correctness","severity":"LOW","summary":"bkit-insert-ignore.mjs and bkit-secrets.mjs exit 0 without running when they are called through a symlinked folder with `--preserve-symlinks-main`","description":"Their start checks resolve only the called path, `fs.realpathSync(process.argv[1])`, and compare it with `import.meta.url`. With `--preserve-symlinks-main`, Node keeps the link path in `import.meta.url`, so the two differ and the main part is skipped. Without that option both scripts run. #1400 changed the 17 other start checks and left these two out on purpose.","remediation":"Resolve both sides, as the other start checks do: `fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))`.","status":"OPEN"}
+{"schema":3,"ts":1798778329365,"firstTs":1798622507907,"updates":3,"kind":"failure","key":"gate-changed-test-file-ends-before-its-last-tests","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-tests-red"},"references":["https://github.com/cbartens/bkit/issues/1316","https://github.com/cbartens/bkit/issues/1400","scripts/gate/bkit-gate-changed.test.mjs","scripts/ci/bkit-test-limits.mjs","docs/plans/202701/logs/1400-gate-scripts-symlink/build-tests-green-1-2.md","docs/plans/202701/logs/1400-gate-scripts-symlink/build-tests-red-2-1.md"],"category":"testing","severity":"LOW","summary":"Three runs of scripts/gate/bkit-gate-changed.test.mjs reported without their last tests, so bkit listed those tests as not run","description":"Seen in the #1316 build on 2026-12-30 (`bkit tests green`, group 2, attempt 7) and in the #1400 build on 2027-01-01 (`bkit tests green`, group 1, attempt 2), both in a cloud container. The #1316 run ended after 114 seconds without its last planned tests. The #1400 run ended after 124 seconds and reported 34 tests, 34 passed and 0 failed, while the file holds 35; only the last test was missing. Each time the same file, unchanged, then passed in full on its own (28 of 28 in 118 seconds, 35 of 35 in 123 seconds). The limit of 180 seconds was not reached. The cause is not proven. `--test-force-exit` is the candidate: a comment in scripts/harvest/bkit-harvest.test.mjs says it ends a run between two awaited top-level tests, and that file keeps one root test open to avoid it. A third run, `bkit tests red` for group 2 of #1400 on 2027-01-01, ended after 122 seconds and reported 35 of 38 tests, all passed, with only the file itself failed (exit 1). The three missing tests are red by design, so they most likely ran and their results were lost at the end of the run. The last 11 tests of the file on their own, with the same options, reported in full 8 of 8 times.","remediation":"Find out why the runner ended early, for example by running the file repeatedly with and without `--test-force-exit`. Then make a cut-off run fail as such instead of reporting tests as not run.","status":"OPEN"}
diff --git a/docs/knowledge.jsonl b/docs/knowledge.jsonl
index ddab5bc8b..8a810ff63 100644
--- a/docs/knowledge.jsonl
+++ b/docs/knowledge.jsonl
@@ -229,3 +229,5 @@
 {"schema":3,"ts":1798674996116,"firstTs":1798674996116,"updates":1,"kind":"knowledge","key":"git-show-superproject-silent-when-parent-index-unreadable","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build:tasks"},"references":[".bkit/core/engine/commands/launch.ts"],"status":"ACTIVE","summary":"git rev-parse --show-superproject-working-tree exits 0 with empty output when it cannot list the repo above, not only when there is no superproject","rootCause":"Git treats a failing listing in the parent folder as an unrelated or missing parent repo and reports no superproject.","remediation":"On an empty answer, list the repo found above on disk. If that listing fails, treat the answer as unknown."}
 {"schema":3,"ts":1798739042498,"firstTs":1798739042498,"updates":1,"kind":"knowledge","key":"claude-agent-teams-share-one-shell-folder","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"utility","step":"utility:manual"},"references":[".claude/commands/manage.md"],"status":"ACTIVE","summary":"In a Claude Code CLI agent team, a bare `cd` in one agent's shell also moves the shell folder of the other agents in the same session","rootCause":"All teammates run in one process, and the session keeps one current folder for shell calls. A relative path in another agent's next call then points into the wrong worktree.","remediation":"Start each shell call with `cd {absolute worktree}` in the same call, or use `git -C` and absolute paths. The manager uses a subshell, `( cd X && ... )`, and never a bare `cd`."}
 {"schema":3,"ts":1798773453205,"firstTs":1798773453205,"updates":1,"kind":"knowledge","key":"dogfood-slop-config-template-keeps-bkit-templates-entry-last","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["slop-scan.config.json",".bkit/core/engine/audits/repo/dogfood-templates.test.ts"],"summary":"A new `ignores` entry in the slop-scan template goes above `**/.bkit/templates/**`, or the dogfood-parity test fails","description":"`dogfood-templates.test.ts` rebuilds the repo's `slop-scan.config.json` from `.bkit/templates/slop-scan.config.json` with a text edit that removes the last `ignores` entry, `**/.bkit/templates/**`, together with the comma before it. An entry added after it makes the edit find nothing.","rootCause":"The bkit-only edit matches the exact text `,\\n    \"**/.bkit/templates/**\"\\n`.","remediation":"Add a new `ignores` entry above `**/.bkit/templates/**` in the template, and at the end of `ignores` in the repo's own config.","status":"ACTIVE"}
+{"schema":3,"ts":1798779305550,"firstTs":1798779305550,"updates":1,"kind":"knowledge","key":"vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["scripts/gate/bkit-gate-changed.mjs",".bkit/templates/scripts/ci/bkit-gate-changed.mjs"],"summary":"A Vitest `--reporter` argument replaces the configured reporters, and `vitest list --json` reads a path after it as the output file","description":"A script that adds its own `--reporter` drops every reporter the project configures, including one that fails the run. `vitest list --filesOnly {file} --json` prints the list, but a path placed after `--json` is overwritten with it.","rootCause":"CLI reporters replace `test.reporters`, and `--json` takes an optional output path.","remediation":"Name the configured reporters beside the added one, and keep `--json` the last argument.","status":"ACTIVE"}
+{"schema":3,"ts":1798782134680,"firstTs":1798779305550,"updates":2,"kind":"knowledge","key":"vitest-reporter-flag-replaces-config-and-list-json-takes-an-output-path","repo":"cbartens/bkit","bkit":{"version":"6.4.0"},"by":{"workflow":"build","step":"build-plan-tasks","subagent":"bkit-build-plan-tasks","model":"claude-sonnet-5-6"},"references":["scripts/gate/bkit-gate-changed.mjs",".bkit/templates/scripts/ci/bkit-gate-changed.mjs"],"summary":"A Vitest `--reporter` argument replaces the configured reporters, and `vitest list --json` reads a path after it as the output file","description":"A script that adds its own `--reporter` drops every reporter the project configures, including one that fails the run. `vitest list --filesOnly {file} --json` prints the list, but a path placed after `--json` is overwritten with it.","rootCause":"CLI reporters replace `test.reporters`, and `--json` takes an optional output path.","remediation":"Where the configured reporters must still decide, add no `--reporter`, as the shipped changed-files gate does without a report folder. Keep `--json` the last argument.","status":"ACTIVE"}
diff --git a/docs/testing.md b/docs/testing.md
index 31ebd74eb..06ef42186 100644
--- a/docs/testing.md
+++ b/docs/testing.md
@@ -735,7 +735,7 @@ Manual host-hook compatibility experiments live in [`tests/experiments/hooks/`](
 
 - **Raw Vitest:** `vitest.test-lock.ts` makes heavy root runs queue for the machine-wide `tests` lock in global setup; runs filtered entirely to existing files, watch mode, CI and nested runs with a live owner bypass acquisition. The lock script keeps its 60-second default wait without a TTY and honours an inherited wait budget. When the config loads, `testWorkers` sets `maxWorkers` from an inherited `BKIT_TEST_WORKERS`, else no limit under `CI=true` / `CI=1`, else the `workers` value of `bash scripts/ci/bkit-machine-lock.sh slots`, so the script is the only place that holds the slot rule (for example 4 workers on 10 local cores). The global setup then asks the lock for the same slot count and takes whichever slot is free, so a raw run and a gate hold both slots at once; it waits only while every slot is held. `BKIT_TEST_SLOTS=1` gives one slot at full width.
 - **Time limits:** under `CI` the Vitest per-test and per-hook budgets (`vitest.timeout-budget.ts`) are strict (5s / 10s unit, 30s integration); off CI each is a fixed 6 times that (30s / 60s / 180s), a hang limit with no load reading. A limit a test file sets itself goes through `localLimit(ms)`, including one held in a named constant or set with `vi.setConfig`, so it stays as written under `CI` and is 6 times that off CI; `vitest.setup.ts` records the factor in `BKIT_LIMIT_FACTOR` before it clears `CI`, so a test file still reads the CI factor. The budgets also cap synchronous child calls (`vitest.child-deadline.ts`): a call with no `timeout` gets, from a test body, the test's timeout counted from when the body starts (`beforeEach` time is not taken off it; time the body spent before the call is), and, from a file's own `beforeEach` / `afterEach` hook (read from the hook state Vitest records on the running test, so it holds across an `await`), the test's remaining time but never less than the hook timeout so cleanup is not cut short, and is ended with SIGKILL (unless the caller sets `killSignal`) so a child that ignores SIGTERM cannot outlast it. From a `beforeAll` / `afterAll` hook, the call gets the hook timeout. No child limit reads a hook's own timeout, so a hook given a longer limit of its own, such as `beforeAll(fn, localLimit(120_000))`, passes `timeout` to the child processes it starts. `node --test` runs get `--test-timeout` and `--test-force-exit` from `scripts/ci/bkit-test-limits.mjs`, derived from the integration budget (30s under CI); `pnpm bkit:test:awake` runs its test file through `scripts/ci/bkit-test-file.mjs`, so it gets them too. Bats gets `BATS_TEST_TIMEOUT` from the same source, or from `tests/shell/setup_suite.bash` for `pnpm bkit:test:bats`. A limit kills only the direct child, so a grandchild it started can outlive the run. `patches/bats@1.13.0.patch` fixes two bats 1.13.0 defects: `bats-exec-test` declared the watchdog pid with `declare -r` inside a function, so a failing test could not stop its watchdog and waited out the whole limit; `bin/bats` ran `env` on a path that pnpm's patched-package directory name makes look like an assignment.
-- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage), leaving out each Vitest file that a passing `related` run reported as passed; Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `instructions` also runs for a changed `.agents/rules.md` or installed audit template, and `mirror` for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md` or `DETAILS.md` changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files under the paths `format:tables:check` names in `package.json`, outside `docs/plans`, `docs/audits` and any `skills` folder (`tables`). Runs every stage, and exits 1 when any fails; when `git diff` or `git ls-files` itself fails, it stops before any stage. A Git list that cannot be read in full fails the gate.
+- **Changed files:** `pnpm bkit:gate:changed {file}...` holds the `tests` lock through `scripts/ci/bkit-machine-lock.sh` and passes the file arguments to `scripts/gate/bkit-gate-changed.mjs`, which `bkit tests changed` calls for build and debug agents (its default `--base` is the commit holding the active run's last `step-done` row, so a subagent's own commit and an uncommitted edit list the same files and the previous step's commit is never listed) and `bkit tests run --changed-since=<sha>` calls for the build group gate. It runs eleven stages: the Vitest unit suite when Vitest config, setup or manifest files changed, else `vitest related --run` on the changed files (`unit` / `related`); every test file that names a changed path batched by runner through `runnerCommand` in `scripts/ci/bkit-test-file.mjs` (writing JUnit XML into `$BKIT_TEST_REPORT_DIR` when set) plus the text ceiling test when a changed path or a deletion against `HEAD` is under `.bkit/core/workflows/` or `.bkit/core/prompts/`, or is `.bkit/core/.agents/rules.md` or `scripts/gate/bkit-text-ceiling.json` (a missing ceiling test fails the `named` stage), leaving out each Vitest file that a passing `related` run reported as passed in every project that includes it; Oxlint on changed engine `.ts` (`lint`); Prettier on every changed non-symlink file it formats (`format`); `bkit ci prose` on changed non-symlink `.md` files matching the `bkit:lint:prose` globs in `package.json` (`prose`); `pnpm typecheck` when a `.ts` file changed (`types`); `pnpm bkit:slop:delta` when a code file changed (`slop`); the instructions dry-run (`tools/instructions.ts`, which writes nothing) and `bkit check` when an agent source, template or hook changed (`instructions`, `mirror`; `instructions` also runs for a changed `.agents/rules.md` or installed audit template, and `mirror` for a changed host mirror); `pnpm bkit:graph:check` when an engine `.ts` file, `scripts/harvest/*.{mjs,js,ts}`, `scripts/graphify/bkit-graph-*-rules.json`, `docs/capabilities.md` or `DETAILS.md` changed (`graph`, skipped with a notice when Graphify is not installed); and the markdown table check on changed tracked `.md` files under the paths `format:tables:check` names in `package.json`, outside `docs/plans`, `docs/audits` and any `skills` folder (`tables`). Runs every stage, and exits 1 when any fails; when `git diff` or `git ls-files` itself fails, it stops before any stage. A Git list that cannot be read in full fails the gate.
 - **Test gates:** `bkit:gate:static-unit`, `bkit:gate:static-unit-integration` and `bkit:gate:install-static-unit-build` hold the same `tests` lock for their whole run. A nested gate inherits its parent's live lock owner and runs unlocked.
 - **Text ceiling:** the unit tier and the changed-file gate (`bkit:gate:changed`) run its test, which fails when the word total of one of its three sources differs from `scripts/gate/bkit-text-ceiling.json`: `.bkit/core/workflows/*.md`, `.bkit/core/prompts/*.md`, and `.bkit/core/.agents/rules.md`, the master that installs as `.agents/rules.md`. `pnpm bkit:text:ceiling lower` shrinks the record and needs no reason; `pnpm bkit:text:ceiling update --reason "<why>"` sets every ceiling to the current totals, up or down, and adds a ceiling the record lacks. The first try writes nothing: it prints each source's old ceiling, change and new ceiling, and the command to run after the owner's yes in chat, which adds `--approved` with the new counts (`docs/security.md` § Word ceiling update). In an active managed run, the manager may approve the counts when all the added wording carries out an earlier owner decision, with `--reason` naming that decision, or for an issue's in-scope wording up to 250 words per issue, with `--manager-issue <N>`; any other wording still needs the owner's yes in chat. It refuses when those counts are no longer the current totals. No workflow or hook calls it. It refuses when no total is above its ceiling, naming `lower` when one is below, and names each other worktree of the repository whose total on disk is above that worktree's own record, with a `cd` command to run `update` there, because a raise run in the wrong folder raises nothing. `check` counts the files on disk. Inside a git work tree, `lower` and `update` count the files as staged in the index, so stage text edits with `git add` before `lower`; `lower --worktree` counts the files on disk instead, with no `git add`; they print one note naming each file whose unstaged changes they leave out and one naming each counted file whose staged change is not yet committed, because the record passes `check` only on a commit that carries every staged change they counted (`git commit -- {paths}` leaves out staged files it does not name). They refuse a source whose files are on disk but none staged, and refuse before any count while a counted workflow, prompt or rules file is unmerged, whether or not the record is in conflict. Outside a git work tree, all three commands count the files on disk. A record that the git index holds unmerged is a conflict, whatever the file holds; `check` and `update` refuse it and name `lower`. `lower` refuses a record outside `--root`, and reads the record's three index stages; it refuses when one is missing or holds a ceiling that is not a whole number, or when neither side holds a ceiling for a source. A side without a ceiling for a source, such as a record with no `rules` entry, takes the other side's ceiling, and a merge base without one takes the smaller side's. Each source may hold the smaller of ours + theirs - base and the higher of ours and theirs only when git is in a merge or a rebase (no `REVERT_HEAD` or `CHERRY_PICK_HEAD`) and the conflict's incoming side is that operation's own commit: the record's stage 3 has the object id of the record in `MERGE_HEAD` or `REBASE_HEAD`. Every other conflict (revert, cherry-pick with or without `-n`, `git am`, `git apply -3`, `git stash pop`, `git merge --squash`, `git checkout -m`, any of these while a rebase is paused unless it replays the commit the rebase stopped on, which counts as the rebase's own, or one git does not mark) may hold ours' ceiling less any lowering theirs carries: the smaller of ours and ours + theirs - base. A total at most that number becomes the ceiling; above it, `lower` refuses and leaves the record unchanged. `lower` never stages the record. An owner-approved raise on one side carries through a merge; raises on both sides do not add up, and the owner raises again. Merging a branch whose owner raise already landed through a squash merge, or picking again the commit a paused rebase stopped on, counts that raise again, up to its size, because the three index stages cannot show that one side already landed. Resolve unusual ceiling-record conflicts manually and rerun `check`.
 - **Test files** sit next to the file they test under `.bkit/core/engine/`; tests that read shipped text (workflows, templates, hooks, this repo's own docs and ledgers) sit in `.bkit/core/engine/audits/{workflows,templates,hooks,repo}/`. `tests/` holds automated shell tests in `shell/`, reusable inputs in `fixtures/` and manual research in `experiments/{compression,hooks}/`. Experiments keep reports in `reports/`, illustrations in `assets/` and preserved observations in dated `results/` folders.
diff --git a/scripts/gate/bkit-gate-changed.mjs b/scripts/gate/bkit-gate-changed.mjs
index 6ca030ba0..927f99f4c 100644
--- a/scripts/gate/bkit-gate-changed.mjs
+++ b/scripts/gate/bkit-gate-changed.mjs
@@ -11,7 +11,9 @@
  *                  `$BKIT_TEST_REPORT_DIR` when set); also the text ceiling test when a changed
  *                  path or a deletion against HEAD is under .bkit/core/workflows/ or
  *                  .bkit/core/prompts/, or is the ceiling record (fails the named stage when
- *                  the ceiling test file is missing)
+ *                  the ceiling test file is missing); leaves out a Vitest file that a passing
+ *                  related run reported as passed, unless `vitest list` does not show that every
+ *                  project including it passed it
  *   lint         → oxlint on the changed engine .ts files (writes JUnit XML into `$BKIT_TEST_REPORT_DIR`)
  *   format       → prettier --check on every changed file it knows, symlinks excluded (writes JUnit XML)
  *   prose        → bkit ci prose on changed .md files matching package.json bkit:lint:prose globs, symlinks excluded
@@ -743,13 +745,14 @@ function testsNaming(paths) {
 }
 
 /**
- * Repo-relative test files the Vitest JSON report at `report` shows as passed. A missing or
- * unreadable report shows none, so `named` runs every file.
+ * Repo-relative test files the Vitest JSON report at `report` shows only as passed, each with its
+ * number of passed entries (one per project that ran it). A missing or unreadable report shows
+ * none, so `named` runs every file.
  */
 function passedTestFiles(report) {
   const none = (why) => {
     console.error(`[bkit:gate:changed] related: ${why}, so named leaves no file out`);
-    return new Set();
+    return new Map();
   };
   if (!fs.existsSync(report)) return none("no JSON report");
   let parsed;
@@ -760,11 +763,53 @@ function passedTestFiles(report) {
     return none(`unreadable JSON report (${err.message})`);
   }
   if (!Array.isArray(parsed?.testResults)) return none("the JSON report lists no files");
-  return new Set(
-    parsed.testResults
-      .filter((result) => result?.status === "passed")
-      .map((result) => normalizeRelPath(result.name, ROOT)),
+  const passed = countFiles(
+    parsed.testResults.filter((result) => result?.status === "passed").map((result) => result.name),
   );
+  for (const result of parsed.testResults)
+    if (result?.status !== "passed") passed.delete(normalizeRelPath(result?.name, ROOT));
+  return passed;
+}
+
+/** How often each file occurs in `names`, keyed by repo-relative path. */
+function countFiles(names) {
+  const counts = new Map();
+  for (const name of names) {
+    const file = normalizeRelPath(name, ROOT);
+    counts.set(file, (counts.get(file) ?? 0) + 1);
+  }
+  return counts;
+}
+
+/**
+ * The files of `passed` among `tests` that every project including them passed: the report holds at
+ * least as many passed entries as `vitest list` prints. Without a readable list, none.
+ */
+function passedInEveryProject(tests, passed) {
+  const candidates = tests.filter((f) => passed.has(f));
+  if (candidates.length === 0) return new Set();
+  // `--json` stays last: Vitest reads a path after it as the file to write the list to.
+  const res = spawnSync(bin("vitest"), ["list", "--filesOnly", ...candidates, "--json"], {
+    cwd: ROOT,
+    encoding: "utf-8",
+    maxBuffer: 64 * 1024 * 1024,
+  });
+  let listed;
+  if (res.status === 0) {
+    try {
+      listed = JSON.parse(res.stdout);
+    } catch (err) {
+      if (!(err instanceof SyntaxError)) throw err;
+    }
+  }
+  if (!Array.isArray(listed)) {
+    console.error(
+      "[bkit:gate:changed] related: vitest list failed or is unreadable, so named leaves no file out",
+    );
+    return new Set();
+  }
+  const included = countFiles(listed.map((entry) => entry?.file));
+  return new Set(candidates.filter((f) => passed.get(f) >= included.get(f)));
 }
 
 function runCli() {
@@ -779,7 +824,7 @@ function runCli() {
   const failed = [];
   const stage = stageRecorder(reportDir, failed);
 
-  let passed = new Set();
+  let passed = new Map();
   if (plan.fullVitestUnit) {
     stage(
       "unit",
@@ -822,12 +867,14 @@ function runCli() {
   if (named === null) stage("named", 1);
   else {
     const tests = [...new Set([...named, ...files.filter(isTest), ...ceiling.tests])].sort();
+    // Only Vitest files can be in the `related` report.
+    const done = passedInEveryProject(
+      tests.filter((f) => kindOf(f) === "vitest"),
+      passed,
+    );
     for (const kind of ["vitest", "node", "bats"]) {
       if (kind === "vitest" && plan.fullVitestUnit) continue;
-      // Only Vitest files can be in the `related` report.
-      const batch = tests.filter(
-        (f) => kindOf(f) === kind && !(kind === "vitest" && passed.has(f)),
-      );
+      const batch = tests.filter((f) => kindOf(f) === kind && !done.has(f));
       if (batch.length === 0) continue;
       const spec = runnerCommand(kind, batch, {
         report: reportFor(kind),
diff --git a/scripts/gate/bkit-gate-changed.test.mjs b/scripts/gate/bkit-gate-changed.test.mjs
index 98c1fa395..6ba773646 100644
--- a/scripts/gate/bkit-gate-changed.test.mjs
+++ b/scripts/gate/bkit-gate-changed.test.mjs
@@ -1070,13 +1070,40 @@ test("a test reported by related is left out of named", (t) => {
 
 /**
  * Stands in for every tool of a gate. It logs each call, and on `related` writes the JSON report
- * the gate asked for, as `FAKE_REPORT` says: `full`, `empty`, `truncated` or `missing`.
+ * the gate asked for, as `FAKE_REPORT` says: `full`, `empty`, `truncated` or `missing`. The report
+ * holds one passed entry per name in `FAKE_PASSED` and one failed entry per name in
+ * `FAKE_NOT_PASSED`.
+ *
+ * On `list` it prints one entry for each project that passed each asked file (at least one), plus
+ * one per name in `FAKE_LISTED`. `FAKE_LIST` says how: `full`, `fail` (prints it and exits 1),
+ * `unreadable` (cut short), `silent` (prints nothing) or `empty` (prints no entry).
  */
 const REPORTING_TOOL = [
   'import { appendFileSync, writeFileSync } from "node:fs";',
   'import { resolve } from "node:path";',
   "const args = process.argv.slice(2);",
   'appendFileSync(process.env.FAKE_CALLS, JSON.stringify(args) + "\\n");',
+  "const named = (variable) => JSON.parse(process.env[variable]).map((file) => resolve(file));",
+  'if (args[0] === "list") {',
+  '  const passed = named("FAKE_PASSED");',
+  '  const listed = named("FAKE_LISTED");',
+  "  const count = (list, file) => list.filter((name) => name === file).length;",
+  "  const entries = args",
+  "    .slice(1)",
+  '    .filter((arg) => !arg.startsWith("-"))',
+  "    .map((arg) => resolve(arg))",
+  "    .flatMap((file) =>",
+  "      Array.from(",
+  "        { length: Math.max(1, count(passed, file)) + count(listed, file) },",
+  "        (_, i) => ({ file, projectName: `p${i}` }),",
+  "      ),",
+  "    );",
+  "  const full = JSON.stringify(entries);",
+  "  const mode = process.env.FAKE_LIST;",
+  "  const body = { full, fail: full, unreadable: full.slice(0, -3), silent: '', empty: '[]' };",
+  "  process.stdout.write(body[mode]);",
+  '  process.exit(mode === "fail" ? 1 : 0);',
+  "}",
   'if (args[0] !== "related") process.exit(0);',
   "let report;",
   "args.forEach((arg, i) => {",
@@ -1085,11 +1112,11 @@ const REPORTING_TOOL = [
   "  else if (/^--outputFile(?:\\.json)?$/.test(arg)) report = args[i + 1];",
   "});",
   'if (report && process.env.FAKE_REPORT !== "missing") {',
-  "  const testResults = JSON.parse(process.env.FAKE_PASSED).map((file) => ({",
-  "    name: resolve(file),",
-  '    status: "passed",',
-  '    assertionResults: [{ status: "passed" }],',
-  "  }));",
+  "  const entry = (status) => (name) => ({ name, status, assertionResults: [{ status }] });",
+  "  const testResults = [",
+  '    ...named("FAKE_PASSED").map(entry("passed")),',
+  '    ...named("FAKE_NOT_PASSED").map(entry("failed")),',
+  "  ];",
   "  const full = JSON.stringify({ success: true, testResults });",
   "  const body = { full, empty: '', truncated: full.slice(0, -10) }[process.env.FAKE_REPORT];",
   "  writeFileSync(report, body);",
@@ -1125,7 +1152,15 @@ function reportingGate(t, gateScript, copies, testFiles) {
   const reports = join(logDir, "reports.log");
   const lines = (file) =>
     existsSync(file) ? readFileSync(file, "utf-8").split("\n").filter(Boolean) : [];
-  return ({ passed, report = "full", status = 0, reportDir = false }) => {
+  return ({
+    passed,
+    notPassed = [],
+    listed = [],
+    list = "full",
+    report = "full",
+    status = 0,
+    reportDir = false,
+  }) => {
     rmSync(calls, { force: true });
     rmSync(reports, { force: true });
     const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
@@ -1140,6 +1175,9 @@ function reportingGate(t, gateScript, copies, testFiles) {
         FAKE_CALLS: calls,
         FAKE_REPORTS: reports,
         FAKE_PASSED: JSON.stringify(passed),
+        FAKE_NOT_PASSED: JSON.stringify(notPassed),
+        FAKE_LISTED: JSON.stringify(listed),
+        FAKE_LIST: list,
         FAKE_REPORT: report,
         FAKE_STATUS: String(status),
       },
@@ -1149,6 +1187,7 @@ function reportingGate(t, gateScript, copies, testFiles) {
       status: res.status,
       out: res.stdout + res.stderr,
       related: ran.find((args) => args[0] === "related") ?? [],
+      lists: ran.filter((args) => args[0] === "list"),
       // The files of each `vitest run` and `bats` call of the named stage.
       vitest: ran
         .filter((args) => args[0] === "run")
@@ -1162,8 +1201,10 @@ function reportingGate(t, gateScript, copies, testFiles) {
 /**
  * The cases both gates share. `alpha` and `beta` are Vitest files that name the changed file.
  * `related` keeps the reporters it has without the JSON report, and the report is removed.
+ * `reportDir` says whether the runs that name no report folder of their own get one.
  */
-function assertOnlyReportedFilesAreLeftOut(run) {
+function assertOnlyReportedFilesAreLeftOut(gateRun, { reportDir = false } = {}) {
+  const run = (options) => gateRun({ reportDir, ...options });
   const both = ["alpha.test.ts", "beta.test.ts"];
   const reporters = (args) =>
     args.flatMap((arg, i) => {
@@ -1203,6 +1244,22 @@ const namingTests = {
   "beta.test.ts": "// subject.js\n",
 };
 
+/** The template gate without a report folder names no reporter and leaves no file out. */
+function assertRunsEveryFileWithoutReportFolder(run) {
+  const both = ["alpha.test.ts", "beta.test.ts"];
+  const res = run({ passed: both });
+  const message = `template gate without a report folder: ${res.out}`;
+  assert.equal(res.status, 0, message);
+  assert.equal(res.related[0], "related", message);
+  assert.deepEqual(
+    res.related.filter((arg) => /^--(?:reporter|outputFile)/.test(arg)),
+    [],
+    message,
+  );
+  assert.deepEqual(res.lists, [], message);
+  assert.deepEqual(res.vitest, [both], message);
+}
+
 test("the gate leaves out only what a passing related run reported", (t) => {
   const run = reportingGate(
     t,
@@ -1239,5 +1296,170 @@ test("the template gate leaves out only what a passing related run reported", (t
     [[`.bkit/templates/${script}`, script]],
     namingTests,
   );
-  assertOnlyReportedFilesAreLeftOut(run);
+  assertOnlyReportedFilesAreLeftOut(run, { reportDir: true });
+  assertRunsEveryFileWithoutReportFolder(run);
+});
+
+// ---------------------------------------------------------------------------
+// The project's own reporters and projects still decide: `related` keeps the configured reporters,
+// and a file is left out of `named` only when every project that includes it passed it.
+// ---------------------------------------------------------------------------
+
+/** The two gates, each with the files its copy needs in a scratch repository. */
+const REPO_GATE = {
+  label: "repo gate",
+  script: "scripts/gate/bkit-gate-changed.mjs",
+  copies: [
+    "scripts/gate/bkit-gate-changed.mjs",
+    "scripts/ci/bkit-test-file.mjs",
+    "scripts/ci/bkit-test-limits.mjs",
+    "scripts/ci/bkit-test-powers.mjs",
+    "vitest.timeout-budget.ts",
+  ].map((file) => [file, file]),
+};
+const TEMPLATE_GATE = {
+  label: "template gate",
+  script: "scripts/ci/bkit-gate-changed.mjs",
+  copies: [
+    [".bkit/templates/scripts/ci/bkit-gate-changed.mjs", "scripts/ci/bkit-gate-changed.mjs"],
+  ],
+};
+
+/** Run `gate` on `changed` in a scratch repository that holds `files` and the installed tools. */
+function gateWithInstalledVitest(t, gate, files, changed) {
+  const repo = gitRepo(t, {
+    ".gitignore": "node_modules\n",
+    "package.json": JSON.stringify({ type: "module" }),
+    ...files,
+  });
+  symlinkSync(join(root, "node_modules"), join(repo, "node_modules"));
+  for (const [from, to] of gate.copies) {
+    mkdirSync(join(repo, to, ".."), { recursive: true });
+    copyFileSync(join(root, from), join(repo, to));
+  }
+  const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
+  const res = spawnSync(process.execPath, [gate.script, changed], {
+    cwd: repo,
+    encoding: "utf-8",
+    env: { ...env, BKIT_TEST_REPORT_DIR: "" },
+  });
+  return { status: res.status, out: res.stdout + res.stderr };
+}
+
+test("the template gate keeps the reporters the project configures", (t) => {
+  const res = gateWithInstalledVitest(
+    t,
+    TEMPLATE_GATE,
+    {
+      "vitest.config.mjs":
+        'export default { test: { include: ["**/*.test.ts"], reporters: ["default", "./strict.mjs"] } };\n',
+      // Fails a run in which a test file ran no test, which Vitest itself passes.
+      "strict.mjs": [
+        "export default class {",
+        "  onTestModuleEnd(module) {",
+        '    const ran = [...module.children.allTests()].some((c) => c.result().state !== "skipped");',
+        "    if (ran) return;",
+        '    console.error("strict reporter: a test file ran no test");',
+        "    process.exitCode = 1;",
+        "  }",
+        "}",
+        "",
+      ].join("\n"),
+      "thing.js": "export const thing = 1;\n",
+      "thing.test.ts": [
+        'import { expect, test } from "vitest";',
+        'import { thing } from "./thing.js";',
+        'test.runIf(false)("thing", () => {',
+        "  expect(thing).toBe(1);",
+        "});",
+        "",
+      ].join("\n"),
+    },
+    "thing.js",
+  );
+  assert.equal(res.status, 1, res.out);
+  assert.match(res.out, /strict reporter: a test file ran no test/);
+  assert.match(res.out, /failed:.*related/, res.out);
+});
+
+test("both gates run a file again that one of its projects has not run", (t) => {
+  // `two.test.ts` runs in both projects. It imports `impl.a.js` only in project `a`, so `related`
+  // runs it there alone, and it fails in project `b`.
+  const files = {
+    "vitest.config.mjs": [
+      'import { fileURLToPath } from "node:url";',
+      "const project = (name) => ({",
+      '  resolve: { alias: { "@impl": fileURLToPath(new URL(`./impl.${name}.js`, import.meta.url)) } },',
+      '  test: { name, include: ["two.test.ts"] },',
+      "});",
+      'export default { test: { projects: [project("a"), project("b")] } };',
+      "",
+    ].join("\n"),
+    "impl.a.js": 'export const impl = "a";\n',
+    "impl.b.js": 'export const impl = "b";\n',
+    "two.test.ts": [
+      'import { expect, test } from "vitest";',
+      'import { impl } from "@impl";',
+      "// Holds for impl.a.js only.",
+      'test("two", () => {',
+      '  expect(impl).toBe("a");',
+      "});",
+      "",
+    ].join("\n"),
+  };
+  for (const gate of [REPO_GATE, TEMPLATE_GATE]) {
+    const res = gateWithInstalledVitest(t, gate, files, "impl.a.js");
+    assert.equal(res.status, 1, `${gate.label}: ${res.out}`);
+    assert.match(res.out, /failed:.*named/, `${gate.label}: ${res.out}`);
+  }
+});
+
+test("both gates leave a file out only when every project passed it", (t) => {
+  const both = ["alpha.test.ts", "beta.test.ts"];
+  const alpha = ["alpha.test.ts"];
+  for (const gate of [REPO_GATE, TEMPLATE_GATE]) {
+    const gateRun = reportingGate(t, gate.script, gate.copies, namingTests);
+    // The template gate leaves a file out only with a report folder.
+    const run = (options) => gateRun({ ...options, reportDir: gate === TEMPLATE_GATE });
+    const check = (label, options, ran) => {
+      const res = run(options);
+      const message = `${gate.label}, ${label}: ${res.out}`;
+      assert.equal(res.status, 0, message);
+      assert.deepEqual(res.vitest, ran, message);
+      return res;
+    };
+
+    check("fewer passed entries than listed", { passed: both, listed: alpha }, [alpha]);
+    check("an entry that is not passed", { passed: both, notPassed: alpha }, [alpha]);
+
+    for (const [label, passed] of [
+      ["one project", both],
+      ["two projects", [...both, ...both]],
+    ]) {
+      const res = check(`passed in ${label}`, { passed }, []);
+      assert.equal(res.lists.length, 1, `${gate.label}: ${res.out}`);
+      const [args] = res.lists;
+      assert.ok(args.includes("--filesOnly"), args.join(" "));
+      // Vitest reads a path after `--json` as the file to write the list to.
+      assert.equal(args.at(-1), "--json", args.join(" "));
+    }
+
+    for (const list of ["fail", "unreadable", "silent"]) {
+      const res = check(`list ${list}`, { passed: both, list }, [both]);
+      assert.match(res.out, /leaves (no file|nothing) out/, `${gate.label}, list ${list}`);
+    }
+    check("an empty list", { passed: both, list: "empty" }, [both]);
+
+    for (const [label, options] of [
+      ["nothing passed", { passed: [] }],
+      ["related failed", { passed: both, status: 1 }],
+      ["no report", { passed: both, report: "missing" }],
+    ]) {
+      const res = run(options);
+      assert.deepEqual(res.vitest, [both], `${gate.label}, ${label}: ${res.out}`);
+      assert.deepEqual(res.lists, [], `${gate.label}, ${label}: no file can be left out`);
+    }
+
+    if (gate === TEMPLATE_GATE) assertRunsEveryFileWithoutReportFolder(gateRun);
+  }
 });
